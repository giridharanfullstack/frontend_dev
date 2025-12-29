import React, { useState, useEffect } from 'react';
import { PageHeader } from '../../ui/page-header';
import { toast } from 'sonner@2.0.3';
import { Upload } from 'lucide-react';
import { Button } from "../../ui/button";

import { InvoiceStatusCards } from './InvoiceStatusCards';
import { InvoiceListPanel } from './InvoiceListPanel';
import { InvoiceDetailsDrawer } from './InvoiceDetailsDrawer';
import { InvoiceFormModal } from './InvoiceFormModal';

import { 
    InvoiceSummary, 
    Invoice, 
    InvoiceStatus,
    fetchInvoiceSummary, 
    fetchInvoices 
} from './invoicingApi';

export function BillingInvoicing() {
  // --- State ---
  const [summary, setSummary] = useState<InvoiceSummary | null>(null);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  
  const [activeStatus, setActiveStatus] = useState<InvoiceStatus | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isListLoading, setIsListLoading] = useState(false);

  // Filter state
  const [searchTerm, setSearchTerm] = useState('');

  // Modals / Drawers
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [detailsDrawerOpen, setDetailsDrawerOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);

  // --- Data Fetching ---

  const loadSummary = async () => {
      try {
          const data = await fetchInvoiceSummary();
          setSummary(data);
      } catch (e) {
          console.error(e);
          toast.error("Failed to load summary");
      }
  };

  const loadInvoices = async (status: InvoiceStatus | null, search: string = '') => {
      if (!status) return;
      setIsListLoading(true);
      try {
          const data = await fetchInvoices(status, search);
          setInvoices(data);
      } catch (e) {
          toast.error("Failed to load invoices");
      } finally {
          setIsListLoading(false);
      }
  };

  // Initial load
  useEffect(() => {
      const init = async () => {
          setIsLoading(true);
          await loadSummary();
          setIsLoading(false);
      };
      init();
  }, []);

  // Update list when status changes
  useEffect(() => {
      if (activeStatus) {
          loadInvoices(activeStatus, searchTerm);
      } else {
          setInvoices([]);
      }
  }, [activeStatus]);

  // Handle Search Debounce (Mocked simplified)
  useEffect(() => {
      if (activeStatus) {
          const timer = setTimeout(() => {
              loadInvoices(activeStatus, searchTerm);
          }, 300);
          return () => clearTimeout(timer);
      }
  }, [searchTerm]);

  const handleStatusSelect = (status: InvoiceStatus) => {
      if (activeStatus === status) {
           // Optional: deselect if clicking same? For now, just keep it.
           return; 
      }
      setActiveStatus(status);
      setSearchTerm(''); // Reset search when changing category
  };

  const handleRefresh = async () => {
      await Promise.all([
          loadSummary(),
          activeStatus ? loadInvoices(activeStatus, searchTerm) : Promise.resolve()
      ]);
  };

  const handleViewInvoice = (inv: Invoice) => {
      setSelectedInvoice(inv);
      setDetailsDrawerOpen(true);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Billing & Invoicing"
        subtitle="Manage vendor invoices and billing"
        actions={
          <button 
            onClick={() => setShowUploadModal(true)}
            className="px-4 py-2 bg-[#16A34A] text-white font-medium rounded-lg hover:bg-[#15803D] flex items-center gap-2"
          >
            <Upload size={16} />
            Upload Invoice
          </button>
        }
      />

      <InvoiceStatusCards 
          summary={summary} 
          isLoading={isLoading} 
          activeStatus={activeStatus}
          onStatusSelect={handleStatusSelect}
      />

      <InvoiceListPanel 
          invoices={invoices}
          isLoading={isListLoading}
          activeStatus={activeStatus}
          onViewInvoice={handleViewInvoice}
          onRefresh={handleRefresh}
          onSearch={setSearchTerm}
      />

      <InvoiceFormModal 
          open={createModalOpen} 
          onClose={() => setCreateModalOpen(false)}
          onSuccess={handleRefresh}
      />

      <InvoiceDetailsDrawer 
          invoice={selectedInvoice}
          open={detailsDrawerOpen}
          onClose={() => setDetailsDrawerOpen(false)}
          onUpdate={handleRefresh} // Refresh parent list to reflect changes (e.g. paid status)
      />
    </div>
  );
}