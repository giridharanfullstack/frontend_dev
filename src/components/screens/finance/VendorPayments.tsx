import React, { useState, useEffect, useCallback } from 'react';
import { Plus, FileText } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { PageHeader } from '../../ui/page-header';
import { exportToCSV } from '../../../utils/csvExport';

import { PayablesSummaryCards } from './PayablesSummaryCards';
import { VendorInvoicesFilters } from './VendorInvoicesFilters';
import { VendorInvoicesTable } from './VendorInvoicesTable';
import { InvoiceDetailsDrawer } from './InvoiceDetailsDrawer';
import { UploadInvoiceModal } from './UploadInvoiceModal';
import { NewPaymentModal } from './NewPaymentModal';

import { 
    VendorInvoice, 
    VendorPayablesSummary, 
    VendorInvoiceFilter, 
    Vendor,
    fetchPayablesSummary,
    fetchVendorInvoices,
    fetchVendorInvoiceDetails,
    fetchVendors,
    approveInvoice,
    markInvoicePaid,
    rejectInvoice
} from './payablesApi';

export function VendorPayments() {
  // --- State ---
  const [summary, setSummary] = useState<VendorPayablesSummary | null>(null);
  const [invoices, setInvoices] = useState<VendorInvoice[]>([]);
  const [vendors, setVendors] = useState<Vendor[]>([]);
  
  const [isLoadingSummary, setIsLoadingSummary] = useState(true);
  const [isLoadingInvoices, setIsLoadingInvoices] = useState(true);
  
  const [filters, setFilters] = useState<VendorInvoiceFilter>({
      page: 1,
      pageSize: 10,
      status: undefined,
      vendorId: undefined,
      dateFrom: undefined,
      dateTo: undefined
  });

  // Modals
  const [selectedInvoice, setSelectedInvoice] = useState<VendorInvoice | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [isNewPaymentOpen, setIsNewPaymentOpen] = useState(false);

  // --- Data Fetching ---
  const loadSummary = async () => {
      try {
          const data = await fetchPayablesSummary();
          setSummary(data);
      } catch (e) {
          console.error("Failed to load summary", e);
      } finally {
          setIsLoadingSummary(false);
      }
  };

  const loadVendors = async () => {
      try {
          const data = await fetchVendors();
          setVendors(data);
      } catch (e) {
          console.error("Failed to load vendors", e);
      }
  };

  const loadInvoices = React.useCallback(async () => {
      setIsLoadingInvoices(true);
      try {
          const result = await fetchVendorInvoices(filters);
          setInvoices(result.data);
      } catch (e) {
          toast.error("Failed to load invoices");
      } finally {
          setIsLoadingInvoices(false);
      }
  }, [filters]);

  useEffect(() => {
      loadSummary();
      loadVendors();
  }, []);

  useEffect(() => {
      loadInvoices();
  }, [loadInvoices]);

  // --- Handlers ---
  const handleSummaryFilterClick = (filterType: string) => {
      if (filterType === 'outstanding') {
           // Complex logic to filter multiple statuses not supported by simple filter object yet
           // defaulting to pending approval for now or just clearing status
           setFilters(prev => ({ ...prev, status: undefined, page: 1 }));
      } else {
           setFilters(prev => ({ ...prev, status: filterType, page: 1 }));
      }
  };

  const handleApprove = async (id: string) => {
      try {
          await approveInvoice(id);
          toast.success("Invoice approved");
          loadInvoices();
          loadSummary();
      } catch (e) {
          toast.error("Failed to approve invoice");
      }
  };

  const handleMarkPaid = async (id: string) => {
      try {
          await markInvoicePaid(id);
          toast.success("Invoice marked as paid");
          loadInvoices();
          loadSummary();
      } catch (e) {
          toast.error("Failed to mark as paid");
      }
  };

  const handleReject = async (invoice: VendorInvoice) => {
       // Since rejection requires a reason, we open the details drawer which has the reject flow
       setSelectedInvoice(invoice);
       setDetailsOpen(true);
  };

  const handleViewDetails = async (invoice: VendorInvoice) => {
      setSelectedInvoice(invoice);
      setDetailsOpen(true);
      try {
          const detailed = await fetchVendorInvoiceDetails(invoice.id);
          setSelectedInvoice(detailed);
      } catch (e) {
          // Silent fail, keep basic info
      }
  };

  const handleSchedule = (invoice: VendorInvoice) => {
      // In a real app, this might open a specific scheduler
      // For now, we'll prompt to open the new payment modal
      toast.info("Opening payment workflow...");
      setPaymentOpen(true);
  };

  const handleExport = () => {
      try {
          const today = new Date().toISOString().split('T')[0];
          const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false });
          
          // Prepare CSV data
          const csvData: (string | number)[][] = [
              ['Vendor Payments Report', `Date: ${today}`, `Time: ${timestamp}`],
              [''],
              ['Summary'],
              ['Total Outstanding', summary?.totalOutstanding || 0],
              ['Pending Approval', summary?.pendingApproval || 0],
              ['Approved', summary?.approved || 0],
              ['Paid', summary?.paid || 0],
              ['Overdue', summary?.overdue || 0],
              [''],
              ['Invoice Details'],
              ['Invoice Number', 'Vendor', 'Amount', 'Status', 'Due Date', 'Invoice Date', 'PO Number'],
              ...invoices.map(inv => [
                  inv.invoiceNumber || inv.id,
                  vendors.find(v => v.id === inv.vendorId)?.name || 'Unknown',
                  inv.amount || 0,
                  inv.status || 'Unknown',
                  inv.dueDate || 'N/A',
                  inv.invoiceDate || 'N/A',
                  inv.poNumber || 'N/A'
              ]),
              [''],
              ['Filter Applied'],
              ['Status', filters.status || 'All'],
              ['Vendor', filters.vendorId ? vendors.find(v => v.id === filters.vendorId)?.name || filters.vendorId : 'All'],
              ['Date From', filters.dateFrom || 'N/A'],
              ['Date To', filters.dateTo || 'N/A'],
          ];

          exportToCSV(csvData, `vendor-payments-${today}-${timestamp.replace(/:/g, '-')}`);
          toast.success("Export completed successfully");
      } catch (error) {
          toast.error("Failed to export data");
          console.error('Export error:', error);
      }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Vendor Payments"
        subtitle="Payables and vendor payment processing"
        actions={
          <button 
            onClick={() => setIsNewPaymentOpen(true)}
            className="px-4 py-2 bg-[#16A34A] text-white font-medium rounded-lg hover:bg-[#15803D] flex items-center gap-2"
          >
            <Plus size={16} />
            New Payment
          </button>
        }
      />

      <PayablesSummaryCards 
        summary={summary} 
        isLoading={isLoadingSummary} 
        onFilterClick={handleSummaryFilterClick}
      />

      <div className="bg-white border border-[#E0E0E0] rounded-xl overflow-hidden shadow-sm p-4">
        <VendorInvoicesFilters 
            filters={filters} 
            vendors={vendors}
            onFilterChange={setFilters}
            onExport={handleExport}
        />
        
        <VendorInvoicesTable 
            data={invoices} 
            isLoading={isLoadingInvoices}
            onApprove={handleApprove}
            onMarkPaid={handleMarkPaid}
            onReject={handleReject}
            onSchedule={handleSchedule}
            onViewDetails={handleViewDetails}
        />
      </div>

      <InvoiceDetailsDrawer 
        invoice={selectedInvoice}
        open={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        onUpdate={() => {
            loadInvoices();
            loadSummary();
        }}
      />

      <UploadInvoiceModal 
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        onSuccess={() => {
            loadInvoices();
            loadSummary();
        }}
        vendors={vendors}
      />

      <NewPaymentModal 
        open={paymentOpen}
        onClose={() => setPaymentOpen(false)}
        onSuccess={() => {
            loadInvoices();
            loadSummary();
        }}
        vendors={vendors}
      />

      <NewPaymentModal 
        open={isNewPaymentOpen}
        onClose={() => setIsNewPaymentOpen(false)}
        onSuccess={() => {
            loadInvoices();
            loadSummary();
        }}
        vendors={vendors}
      />
    </div>
  );
}