import React, { useState, useEffect, useCallback } from 'react';
import { PageHeader } from '../../ui/page-header';
import { toast } from 'sonner@2.0.3';
import { Filter } from 'lucide-react';
import { CustomerPaymentsFilters } from './CustomerPaymentsFilters';
import { CustomerPaymentsTable } from './CustomerPaymentsTable';
import { PaymentDetailsDrawer } from './PaymentDetailsDrawer';
import { RetryPaymentModal } from './RetryPaymentModal';
import { 
    CustomerPayment, 
    CustomerPaymentFilter, 
    fetchCustomerPayments, 
    fetchCustomerPaymentDetails,
    retryCustomerPayment
} from './customerPaymentsApi';

export function CustomerPayments() {
  // Filters State
  const [filters, setFilters] = useState<CustomerPaymentFilter>({
      page: 1,
      pageSize: 10,
      query: '',
      status: undefined
  });

  // Data State
  const [payments, setPayments] = useState<CustomerPayment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);

  // Modal/Drawer State
  const [selectedPayment, setSelectedPayment] = useState<CustomerPayment | null>(null);
  const [retryPayment, setRetryPayment] = useState<CustomerPayment | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [retryOpen, setRetryOpen] = useState(false);

  // Fetch Data
  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
        const result = await fetchCustomerPayments(filters);
        setPayments(result.data);
        setTotalCount(result.total);
    } catch (error) {
        toast.error("Failed to load payments");
    } finally {
        setIsLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Handlers
  const handleViewDetails = async (payment: CustomerPayment) => {
    // Optimistically show current data, then fetch full details if needed
    // In our mock, fetchCustomerPaymentDetails just returns the item from array, 
    // but in real app it might fetch more fields.
    setSelectedPayment(payment);
    setDetailsOpen(true);
    
    try {
        const fullDetails = await fetchCustomerPaymentDetails(payment.id);
        setSelectedPayment(fullDetails);
    } catch (e) {
        toast.error("Failed to fetch full details");
    }
  };

  const handleRetryClick = (payment: CustomerPayment) => {
      setRetryPayment(payment);
      setRetryOpen(true);
  };

  const handleRetryConfirm = async (id: string, amount: number) => {
      try {
          const updated = await retryCustomerPayment(id, amount);
          toast.success("Payment retry initiated successfully");
          
          // Update local state
          setPayments(prev => prev.map(p => p.id === id ? updated : p));
          if (selectedPayment?.id === id) {
              setSelectedPayment(updated);
          }
      } catch (e) {
          toast.error("Failed to retry payment");
          throw e; // Let modal handle error state
      }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Payments"
        subtitle="Incoming payments and transaction history"
        actions={
          <button 
            onClick={() => toast.info('Opening payment filters...')}
            className="px-4 py-2 bg-white border border-[#E0E0E0] text-[#212121] font-medium rounded-lg hover:bg-[#F5F5F5] flex items-center gap-2"
          >
            <Filter size={16} />
            Filters
          </button>
        }
      />

      <CustomerPaymentsFilters 
        filters={filters} 
        onFilterChange={setFilters} 
      />

      <CustomerPaymentsTable 
        data={payments} 
        isLoading={isLoading} 
        onViewDetails={handleViewDetails}
        onRetry={handleRetryClick}
      />

      <PaymentDetailsDrawer 
        payment={selectedPayment} 
        open={detailsOpen}
        onClose={() => setDetailsOpen(false)} 
      />

      <RetryPaymentModal
        payment={retryPayment}
        open={retryOpen}
        onClose={() => setRetryOpen(false)}
        onConfirm={handleRetryConfirm}
      />
    </div>
  );
}