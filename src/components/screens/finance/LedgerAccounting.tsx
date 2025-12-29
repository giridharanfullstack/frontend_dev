import React, { useState, useEffect } from 'react';
import { PageHeader } from '../../ui/page-header';
import { toast } from 'sonner@2.0.3';
import { Plus } from 'lucide-react';
import { Button } from "../../ui/button";

import { LedgerSummaryCards } from './LedgerSummaryCards';
import { RecentLedgerTable } from './RecentLedgerTable';
import { NewJournalEntryModal } from './NewJournalEntryModal';
import { LedgerEntryDrawer } from './LedgerEntryDrawer';

import { 
    LedgerSummary, 
    LedgerEntry, 
    AccountOption,
    fetchAccountingSummary, 
    fetchLedgerEntries,
    fetchAccounts 
} from './accountingApi';

export function LedgerAccounting() {
  // --- State ---
  const [summary, setSummary] = useState<LedgerSummary | null>(null);
  const [entries, setEntries] = useState<LedgerEntry[]>([]);
  const [accounts, setAccounts] = useState<AccountOption[]>([]);
  
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Modals / Drawers
  const [newJournalOpen, setNewJournalOpen] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<LedgerEntry | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  // Filter State (Simple client-side filtering for mock)
  const [activeFilter, setActiveFilter] = useState<'all' | 'receivables' | 'payables'>('all');

  // --- Data Fetching ---
  const loadData = async () => {
      setIsLoading(true);
      try {
          const [sumData, entData, accData] = await Promise.all([
              fetchAccountingSummary(),
              fetchLedgerEntries(),
              fetchAccounts()
          ]);
          setSummary(sumData);
          setEntries(entData);
          setAccounts(accData);
      } catch (e) {
          toast.error("Failed to load ledger data");
      } finally {
          setIsLoading(false);
      }
  };

  useEffect(() => {
      loadData();
  }, []);

  const refreshData = async () => {
      setIsRefreshing(true);
      try {
          const [sumData, entData] = await Promise.all([
              fetchAccountingSummary(),
              fetchLedgerEntries()
          ]);
          setSummary(sumData);
          setEntries(entData);
      } finally {
          setIsRefreshing(false);
      }
  };

  // --- Filtering Logic ---
  const getFilteredEntries = () => {
      if (activeFilter === 'all') return entries;
      if (activeFilter === 'receivables') {
          return entries.filter(e => e.accountCode.startsWith('11')); // Mock logic for AR
      }
      if (activeFilter === 'payables') {
          return entries.filter(e => e.accountCode.startsWith('2')); // Mock logic for AP
      }
      return entries;
  };

  // --- Handlers ---
  const handleEntryClick = (entry: LedgerEntry) => {
      setSelectedEntry(entry);
      setDetailsOpen(true);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Ledger & Accounting"
        subtitle="General ledger and journal entries"
        actions={
          <button 
            onClick={() => setShowNewJournalModal(true)}
            className="px-4 py-2 bg-[#16A34A] text-white font-medium rounded-lg hover:bg-[#15803D] flex items-center gap-2"
          >
            <Plus size={16} />
            New Journal Entry
          </button>
        }
      />

      <LedgerSummaryCards 
          summary={summary} 
          isLoading={isLoading} 
          onFilter={setActiveFilter}
      />

      <RecentLedgerTable 
          entries={getFilteredEntries()} 
          isLoading={isLoading || isRefreshing}
          onEntryClick={handleEntryClick}
      />

      <NewJournalEntryModal 
          open={newJournalOpen} 
          onClose={() => setNewJournalOpen(false)}
          onSuccess={refreshData}
          accounts={accounts}
      />

      <LedgerEntryDrawer 
          entry={selectedEntry} 
          open={detailsOpen} 
          onClose={() => setDetailsOpen(false)}
      />
    </div>
  );
}