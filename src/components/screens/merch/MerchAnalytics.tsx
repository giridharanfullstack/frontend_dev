import React, { useState } from 'react';
import { PageHeader } from '../../ui/page-header';
import { toast } from 'sonner@2.0.3';
import { BarChart3, TrendingUp, Map, Download, ChevronRight, LayoutGrid } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CampaignPerformance } from './analytics/CampaignPerformance';
import { SkuSalesReport } from './analytics/SkuSalesReport';
import { RegionalInsights } from './analytics/RegionalInsights';
import { ExportReportModal } from './analytics/ExportReportModal';

type AnalyticsView = 'campaign' | 'sku' | 'regional' | null;

export function MerchAnalytics() {
  const [activeView, setActiveView] = useState<AnalyticsView>(null);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  // Helper to render the correct component
  const renderActiveView = () => {
    switch (activeView) {
      case 'campaign':
        return <CampaignPerformance />;
      case 'sku':
        return <SkuSalesReport />;
      case 'regional':
        return <RegionalInsights />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full text-center text-gray-500 space-y-4">
            <div className="p-4 bg-gray-50 rounded-full">
              <LayoutGrid className="h-12 w-12 text-gray-300" />
            </div>
            <div>
               <h3 className="text-lg font-medium text-gray-900">Select a metric to view detailed charts</h3>
               <p className="text-sm max-w-sm mx-auto mt-1">Choose one of the tiles above to explore deep analytics regarding campaigns, inventory, or regional performance.</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Merch Analytics"
        subtitle="Product performance and sales insights"
        actions={
          <button 
            onClick={() => setIsExportModalOpen(true)}
            className="px-4 py-2 bg-white border border-[#E0E0E0] text-[#212121] font-medium rounded-lg hover:bg-[#F5F5F5] flex items-center gap-2"
          >
            <Download size={16} />
            Export Report
          </button>
        }
      />

      {/* Tiles Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 shrink-0">
        <Card 
            className={`cursor-pointer transition-all hover:shadow-md ${activeView === 'campaign' ? 'border-primary ring-1 ring-primary' : 'hover:border-gray-300'}`}
            onClick={() => setActiveView('campaign')}
        >
            <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-blue-600" />
                    Campaign Performance
                </CardTitle>
                <CardDescription className="text-xs">ROI analysis, uplift tracking, and redemption rates.</CardDescription>
            </CardHeader>
            <CardContent>
                 <div className="text-sm font-medium text-primary flex items-center group">
                    View Details <ChevronRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" />
                 </div>
            </CardContent>
        </Card>

        <Card 
            className={`cursor-pointer transition-all hover:shadow-md ${activeView === 'sku' ? 'border-primary ring-1 ring-primary' : 'hover:border-gray-300'}`}
            onClick={() => setActiveView('sku')}
        >
            <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-green-600" />
                    SKU Sales Report
                </CardTitle>
                <CardDescription className="text-xs">Top movers, slow inventory, and category mix.</CardDescription>
            </CardHeader>
            <CardContent>
                 <div className="text-sm font-medium text-primary flex items-center group">
                    View Details <ChevronRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" />
                 </div>
            </CardContent>
        </Card>

        <Card 
            className={`cursor-pointer transition-all hover:shadow-md ${activeView === 'regional' ? 'border-primary ring-1 ring-primary' : 'hover:border-gray-300'}`}
            onClick={() => setActiveView('regional')}
        >
            <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold flex items-center gap-2">
                    <Map className="h-5 w-5 text-purple-600" />
                    Regional Insights
                </CardTitle>
                <CardDescription className="text-xs">Zone-wise performance and customer demographics.</CardDescription>
            </CardHeader>
            <CardContent>
                 <div className="text-sm font-medium text-primary flex items-center group">
                    View Details <ChevronRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" />
                 </div>
            </CardContent>
        </Card>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 min-h-0 bg-white rounded-xl border border-[#E0E0E0] shadow-sm p-6 overflow-y-auto">
         {renderActiveView()}
      </div>

      <ExportReportModal isOpen={isExportModalOpen} onClose={() => setIsExportModalOpen(false)} />
    </div>
  );
}