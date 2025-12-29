import React, { useState, useEffect } from 'react';
import { PageHeader } from '../../ui/page-header';
import { toast } from 'sonner@2.0.3';
import { Play } from 'lucide-react';

import { SettlementSummaryCard } from './SettlementSummaryCard';
import { ReconExceptionsCard } from './ReconExceptionsCard';
import { RunReconciliationModal } from './RunReconciliationModal';
import { ExceptionInvestigationDrawer } from './ExceptionInvestigationDrawer';
import { ResolveExceptionModal } from './ResolveExceptionModal';
import { GatewayDetailDrawer } from './GatewayDetailDrawer';

import {
    SettlementSummaryItem,
    ReconciliationException,
    fetchReconSummary,
    fetchExceptions
} from './reconciliationApi';
import { Button } from '../../ui/button';

export function ReconciliationAudits() {
    // --- State ---
    const [summary, setSummary] = useState<SettlementSummaryItem[]>([]);
    const [exceptions, setExceptions] = useState<ReconciliationException[]>([]);
    
    const [isLoadingSummary, setIsLoadingSummary] = useState(true);
    const [isLoadingExceptions, setIsLoadingExceptions] = useState(true);

    // Modals / Drawers
    const [runModalOpen, setRunModalOpen] = useState(false);
    const [resolveModalOpen, setResolveModalOpen] = useState(false);
    
    const [selectedGateway, setSelectedGateway] = useState<SettlementSummaryItem | null>(null);
    const [gatewayDrawerOpen, setGatewayDrawerOpen] = useState(false);

    const [selectedException, setSelectedException] = useState<ReconciliationException | null>(null);
    const [investigateDrawerOpen, setInvestigateDrawerOpen] = useState(false);

    // --- Data Fetching ---
    const loadData = async () => {
        setIsLoadingSummary(true);
        setIsLoadingExceptions(true);
        try {
            const [sum, exc] = await Promise.all([
                fetchReconSummary(new Date().toISOString()),
                fetchExceptions('open')
            ]);
            setSummary(sum);
            setExceptions(exc);
        } catch (e) {
            toast.error("Failed to load reconciliation data");
        } finally {
            setIsLoadingSummary(false);
            setIsLoadingExceptions(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    // --- Handlers ---
    const handleRunSuccess = () => {
        loadData();
    };

    const handleResolveSuccess = () => {
        loadData(); // Ideally, optimistically update state instead of full reload
    };

    const handleGatewayClick = (item: SettlementSummaryItem) => {
        setSelectedGateway(item);
        setGatewayDrawerOpen(true);
    };

    const handleInvestigateClick = (ex: ReconciliationException) => {
        setSelectedException(ex);
        setInvestigateDrawerOpen(true);
    };

    const handleResolveClick = (ex: ReconciliationException) => {
        setSelectedException(ex);
        setResolveModalOpen(true);
    };

    return (
        <div className="space-y-6">
            <PageHeader
                title="Reconciliation & Audits"
                subtitle="Payment gateway reconciliation and exception management"
                actions={
                    <button 
                        onClick={() => setShowRunReconModal(true)}
                        className="px-4 py-2 bg-[#16A34A] text-white font-medium rounded-lg hover:bg-[#15803D] flex items-center gap-2"
                    >
                        <Play size={16} />
                        Run Reconciliation
                    </button>
                }
            />

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 min-h-0">
                <div className="h-full min-h-[400px]">
                    <SettlementSummaryCard 
                        items={summary}
                        isLoading={isLoadingSummary}
                        onSelectGateway={handleGatewayClick}
                    />
                </div>
                <div className="h-full min-h-[400px]">
                    <ReconExceptionsCard 
                        exceptions={exceptions}
                        isLoading={isLoadingExceptions}
                        onInvestigate={handleInvestigateClick}
                        onResolve={handleResolveClick}
                    />
                </div>
            </div>

            {/* Modals & Drawers */}
            <RunReconciliationModal 
                open={runModalOpen}
                onClose={() => setRunModalOpen(false)}
                onSuccess={handleRunSuccess}
            />

            <GatewayDetailDrawer 
                gateway={selectedGateway}
                open={gatewayDrawerOpen}
                onClose={() => setGatewayDrawerOpen(false)}
                onViewExceptions={() => {
                    // Filter logic could go here if we were implementing real filtering
                }}
            />

            <ExceptionInvestigationDrawer 
                exception={selectedException}
                open={investigateDrawerOpen}
                onClose={() => setInvestigateDrawerOpen(false)}
                onResolve={(ex) => {
                    setInvestigateDrawerOpen(false);
                    handleResolveClick(ex);
                }}
            />

            <ResolveExceptionModal 
                exception={selectedException}
                open={resolveModalOpen}
                onClose={() => setResolveModalOpen(false)}
                onSuccess={handleResolveSuccess}
            />
        </div>
    );
}