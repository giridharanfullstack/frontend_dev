import React, { useState } from 'react';
import { PageHeader } from '../../ui/page-header';
import { toast } from 'sonner@2.0.3';
import { CheckCircle } from 'lucide-react';

import { MOCK_APPROVALS, COMPLIANCE_SCORES, MOCK_AUDIT_LOGS } from './compliance/mockData';
import { ApprovalRequest } from './compliance/types';
import { KPICards } from './compliance/KPICards';
import { ApprovalQueueTable } from './compliance/ApprovalQueueTable';
import { RequestDetailDrawer } from './compliance/RequestDetailDrawer';
import { ComplianceOverviewSheet } from './compliance/ComplianceOverviewSheet';
import { AuditLogSheet } from './compliance/AuditLogSheet';
import { ApproveDialog, RejectDialog } from './compliance/ActionDialogs';

export function ComplianceApprovals() {
  // State
  const [requests, setRequests] = useState<ApprovalRequest[]>(MOCK_APPROVALS);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  
  // Filter State
  const [tabFilter, setTabFilter] = useState('Pending'); // All, Pending, Approved, Rejected, Expired
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [riskFilter, setRiskFilter] = useState('all');

  // Dialog/Sheet State
  const [detailRequest, setDetailRequest] = useState<ApprovalRequest | null>(null);
  const [approveRequest, setApproveRequest] = useState<ApprovalRequest | null>(null);
  const [rejectRequest, setRejectRequest] = useState<ApprovalRequest | null>(null);
  const [isComplianceOpen, setIsComplianceOpen] = useState(false);
  const [isAuditLogOpen, setIsAuditLogOpen] = useState(false);

  // Derived Data
  const filteredRequests = useMemo(() => {
    return requests.filter(req => {
      // Tab
      if (tabFilter !== 'All' && req.status !== tabFilter) return false;
      // Search
      if (searchQuery) {
          const q = searchQuery.toLowerCase();
          if (!req.title.toLowerCase().includes(q) && !req.id.includes(q)) return false;
      }
      // Type
      if (typeFilter !== 'all' && req.type !== typeFilter) return false;
      // Risk
      if (riskFilter !== 'all' && req.riskLevel !== riskFilter) return false;

      return true;
    });
  }, [requests, tabFilter, searchQuery, typeFilter, riskFilter]);

  const pendingCount = requests.filter(r => r.status === 'Pending').length;
  const complianceScore = Math.round(COMPLIANCE_SCORES.reduce((acc, curr) => acc + (curr.score * (curr.weight / 100)), 0));
  const auditsPassed = MOCK_AUDIT_LOGS.filter(l => l.result === 'Pass').length + 20; // +20 mock base

  // Handlers
  const handleSelect = (id: string, checked: boolean) => {
      const newSet = new Set(selectedIds);
      if (checked) newSet.add(id);
      else newSet.delete(id);
      setSelectedIds(newSet);
  };

  const handleSelectAll = (checked: boolean) => {
      if (checked) {
          setSelectedIds(new Set(filteredRequests.map(r => r.id)));
      } else {
          setSelectedIds(new Set());
      }
  };

  const handleApprove = (note?: string) => {
      if (!approveRequest) return;
      
      setRequests(prev => prev.map(r => r.id === approveRequest.id ? { ...r, status: 'Approved' } : r));
      toast.success("Request Approved", {
          description: `${approveRequest.title} has been approved.`
      });
      setApproveRequest(null);
      if (detailRequest?.id === approveRequest.id) setDetailRequest(null);
  };

  const handleReject = (reason: string) => {
      if (!rejectRequest) return;

      setRequests(prev => prev.map(r => r.id === rejectRequest.id ? { ...r, status: 'Rejected' } : r));
      toast.success("Request Rejected", {
          description: "Requester has been notified with your reason."
      });
      setRejectRequest(null);
      if (detailRequest?.id === rejectRequest.id) setDetailRequest(null);
  };

  const handleBulkAction = (action: 'approve' | 'reject') => {
      if (selectedIds.size === 0) return;

      // In a real app, we would validate risks here
      if (action === 'approve') {
          setRequests(prev => prev.map(r => selectedIds.has(r.id) ? { ...r, status: 'Approved' } : r));
          toast.success(`Approved ${selectedIds.size} requests`);
      } else {
           // For bulk reject, typically we'd ask for a common reason, skipping for simplicity
          setRequests(prev => prev.map(r => selectedIds.has(r.id) ? { ...r, status: 'Rejected' } : r));
          toast.success(`Rejected ${selectedIds.size} requests`);
      }
      setSelectedIds(new Set());
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Compliance Approvals"
        subtitle="Product compliance and certification"
        actions={
          <button 
            onClick={() => toast.info('Bulk approve')}
            className="px-4 py-2 bg-[#16A34A] text-white font-medium rounded-lg hover:bg-[#15803D] flex items-center gap-2"
          >
            <CheckCircle size={16} />
            Approve Selected
          </button>
        }
      />

      {/* KPI Cards */}
      <KPICards 
        pendingCount={pendingCount}
        complianceScore={complianceScore}
        auditsPassed={auditsPassed}
        onPendingClick={() => setTabFilter('Pending')}
        onScoreClick={() => setIsComplianceOpen(true)}
        onAuditsClick={() => setIsAuditLogOpen(true)}
      />

      {/* Filters & Actions */}
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-end">
            <Tabs value={tabFilter} onValueChange={setTabFilter} className="w-[400px]">
                <TabsList>
                    <TabsTrigger value="Pending">Pending</TabsTrigger>
                    <TabsTrigger value="Approved">Approved</TabsTrigger>
                    <TabsTrigger value="Rejected">Rejected</TabsTrigger>
                    <TabsTrigger value="All">All</TabsTrigger>
                </TabsList>
            </Tabs>
            
            {selectedIds.size > 0 && (
                <div className="flex items-center gap-2 animate-in fade-in slide-in-from-right-2">
                    <span className="text-sm font-medium text-gray-600">{selectedIds.size} selected</span>
                    <Button size="sm" onClick={() => handleBulkAction('approve')} className="bg-green-600 hover:bg-green-700 text-white">
                        Approve Selected
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleBulkAction('reject')} className="text-red-600 border-red-200 hover:bg-red-50">
                        Reject Selected
                    </Button>
                </div>
            )}
        </div>

        <div className="flex gap-3 items-center">
            <div className="relative w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                <Input 
                    placeholder="Search by ID or Title..." 
                    className="pl-9 bg-white" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-[160px] bg-white">
                    <SelectValue placeholder="Request Type" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="Price Change">Price Change</SelectItem>
                    <SelectItem value="New Campaign">New Campaign</SelectItem>
                    <SelectItem value="Zone Change">Zone Change</SelectItem>
                    <SelectItem value="Policy Override">Policy Override</SelectItem>
                </SelectContent>
            </Select>
             <Select value={riskFilter} onValueChange={setRiskFilter}>
                <SelectTrigger className="w-[140px] bg-white">
                    <SelectValue placeholder="Risk Level" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All Risks</SelectItem>
                    <SelectItem value="Low">Low Risk</SelectItem>
                    <SelectItem value="Medium">Medium Risk</SelectItem>
                    <SelectItem value="High">High Risk</SelectItem>
                </SelectContent>
            </Select>
            <Button variant="ghost" size="icon" className="ml-auto text-gray-500">
                <Filter size={18} />
            </Button>
        </div>
      </div>

      {/* Main Table */}
      <ApprovalQueueTable 
        requests={filteredRequests}
        selectedIds={selectedIds}
        onSelect={handleSelect}
        onSelectAll={handleSelectAll}
        onApprove={setApproveRequest}
        onReject={setRejectRequest}
        onRowClick={setDetailRequest}
      />

      {/* Drawers & Dialogs */}
      <RequestDetailDrawer 
        request={detailRequest}
        onClose={() => setDetailRequest(null)}
        onApprove={setApproveRequest}
        onReject={setRejectRequest}
      />

      <ApproveDialog 
        request={approveRequest}
        onClose={() => setApproveRequest(null)}
        onConfirm={handleApprove}
      />

      <RejectDialog 
        request={rejectRequest}
        onClose={() => setRejectRequest(null)}
        onConfirm={handleReject}
      />

      <ComplianceOverviewSheet 
        isOpen={isComplianceOpen}
        onClose={() => setIsComplianceOpen(false)}
      />

      <AuditLogSheet 
        isOpen={isAuditLogOpen}
        onClose={() => setIsAuditLogOpen(false)}
      />

    </div>
  );
}