import React, { useState } from 'react';
import { PageHeader } from '../../ui/page-header';
import { toast } from 'sonner@2.0.3';
import { RefreshCw, Megaphone, TrendingUp, Tag, AlertCircle, MoreHorizontal } from 'lucide-react';
import { ActiveCampaignsModal } from './components/ActiveCampaignsModal';
import { PromoUpliftModal } from './components/PromoUpliftModal';
import { StockConflictsModal } from './components/StockConflictsModal';
import { ReportModal } from './components/ReportModal';
import { CampaignAnalyticsModal } from './components/CampaignAnalyticsModal';
import { ExtendCampaignModal } from './components/ExtendCampaignModal';
import { Button } from "../../ui/button";
import { 
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "../../ui/dropdown-menu";

interface MetricCardProps {
  label: string;
  value: string;
  subValue?: string;
  trend?: string;
  trendUp?: boolean;
  icon?: React.ReactNode;
  color?: string;
  onClick?: () => void;
}

function MetricCard({ label, value, subValue, trend, trendUp, icon, color = "purple", onClick }: MetricCardProps) {
  return (
    <div 
        onClick={onClick}
        className={`bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm transition-all hover:shadow-md cursor-pointer group relative overflow-hidden`}
    >
      <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-transparent to-gray-50 opacity-50 rounded-bl-3xl pointer-events-none group-hover:to-gray-100 transition-all" />
      
      <div className="flex justify-between items-start mb-2 relative z-10">
        <span className="text-[#757575] font-medium text-xs uppercase tracking-wider">{label}</span>
        {icon && <div className={`text-${color}-500 p-1.5 bg-${color}-50 rounded-lg group-hover:scale-110 transition-transform`}>{icon}</div>}
      </div>
      <div className="flex items-end gap-2 relative z-10">
        <span className="text-2xl font-bold text-[#212121]">{value}</span>
        {subValue && <span className="text-sm text-[#757575] mb-1">{subValue}</span>}
      </div>
      {trend && (
        <div className={`text-xs font-medium mt-2 flex items-center gap-1 relative z-10 ${trendUp ? 'text-green-600' : 'text-red-600'}`}>
          <span>{trendUp ? '↑' : '↓'}</span>
          <span>{trend}</span>
        </div>
      )}
    </div>
  );
}

interface MerchOverviewProps {
  onNavigate?: (tab: string) => void;
}

interface Campaign {
    id: string;
    name: string;
    type: string;
    status: 'Active' | 'Scheduled' | 'Ending Soon' | 'Expired';
    uplift: string;
    redemption: string;
    startDate: string;
    endDate: string;
}

export function MerchOverview({ onNavigate }: MerchOverviewProps) {
  // Modal States
  const [isActiveCampaignsOpen, setIsActiveCampaignsOpen] = useState(false);
  const [isPromoUpliftOpen, setIsPromoUpliftOpen] = useState(false);
  const [isStockConflictsOpen, setIsStockConflictsOpen] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isCampaignAnalyticsOpen, setIsCampaignAnalyticsOpen] = useState(false);
  const [isExtendOpen, setIsExtendOpen] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<string | undefined>(undefined);

  // Data State
  const [campaigns, setCampaigns] = useState<Campaign[]>([
    { id: '1', name: "Summer Essentials", type: "Bundle", status: "Active", uplift: "+18.5%", redemption: "842 uses", startDate: "Jun 01", endDate: "Aug 31" },
    { id: '2', name: "Flash Sale: Beverages", type: "Flash Sale", status: "Active", uplift: "+42.1%", redemption: "2,105 uses", startDate: "Jul 15", endDate: "Jul 18" },
    { id: '3', name: "New User Discount", type: "Coupon", status: "Ending Soon", uplift: "+12.0%", redemption: "154 uses", startDate: "Jan 01", endDate: "Dec 31" },
    { id: '4', name: "Back to School", type: "Discount", status: "Scheduled", uplift: "-", redemption: "-", startDate: "Aug 15", endDate: "Sep 15" },
    { id: '5', name: "Winter Clearance", type: "Clearance", status: "Expired", uplift: "+5.4%", redemption: "3,200 uses", startDate: "Jan 01", endDate: "Feb 01" },
  ]);

  const handleCampaignAction = (action: string, campaign: Campaign) => {
    switch (action) {
        case 'analytics':
            setSelectedCampaign(campaign.name);
            setIsCampaignAnalyticsOpen(true);
            break;
        case 'extend':
            setSelectedCampaign(campaign.name);
            setIsExtendOpen(true);
            break;
        case 'edit':
            toast.success(`Opening Campaign Builder for "${campaign.name}"...`);
            onNavigate?.('promotions');
            break;
        case 'clone':
            toast.success(`Campaign "${campaign.name}" cloned to drafts.`);
            break;
        case 'detail':
            toast.info(`Viewing details for "${campaign.name}"`);
            break;
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Merch Overview"
        subtitle="Product catalog and merchandising dashboard"
        actions={
          <button 
            onClick={() => toast.info('Quick actions')}
            className="px-4 py-2 bg-white border border-[#E0E0E0] text-[#212121] font-medium rounded-lg hover:bg-[#F5F5F5] flex items-center gap-2"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        }
      />

      {/* Hero Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard 
          label="Active Campaigns" 
          value="14" 
          trend="3 ending soon"
          trendUp={true}
          icon={<Megaphone size={18} />}
          color="purple"
          onClick={() => setIsActiveCampaignsOpen(true)}
        />
        <MetricCard 
          label="Promo Uplift" 
          value="+22%" 
          trend="vs last month"
          trendUp={true}
          icon={<TrendingUp size={18} />}
          color="green"
          onClick={() => setIsPromoUpliftOpen(true)}
        />
        <MetricCard 
          label="Price Changes" 
          value="45" 
          subValue="Pending"
          trend="Needs approval"
          trendUp={false}
          icon={<Tag size={18} />}
          color="blue"
          onClick={() => {
            onNavigate?.('pricing');
            toast.info("Navigating to Pending Price Changes...");
          }}
        />
        <MetricCard 
          label="Stock Conflicts" 
          value="8" 
          trend="High Priority"
          trendUp={false}
          icon={<AlertCircle size={18} />}
          color="red"
          onClick={() => setIsStockConflictsOpen(true)}
        />
      </div>

      {/* Top Performing Campaigns Table */}
      <div className="bg-white border border-[#E0E0E0] rounded-xl overflow-hidden shadow-sm">
        <div className="p-4 border-b border-[#E0E0E0] bg-[#FAFAFA] flex justify-between items-center">
          <div className="flex items-center gap-3">
            <h3 className="font-bold text-[#212121]">Top Performing Campaigns</h3>
            <span className="text-[10px] font-medium px-2 py-0.5 bg-[#F3E8FF] text-[#7E22CE] rounded-full border border-[#7E22CE]/20 flex items-center gap-1" title="Metrics refresh every 5 minutes">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7E22CE] animate-pulse"></span>
                Real-time Data
            </span>
          </div>
          <Button variant="ghost" size="sm" className="text-xs text-[#7C3AED] hover:bg-[#F3E8FF]" onClick={() => setIsActiveCampaignsOpen(true)}>
             View All
          </Button>
        </div>
        
        {campaigns.length === 0 ? (
            <div className="p-12 text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Megaphone className="text-gray-400" size={24} />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-1">No active campaigns yet</h4>
                <p className="text-gray-500 mb-4 text-sm">Create a promotional campaign to see performance here.</p>
                <Button className="bg-[#7C3AED]" onClick={() => onNavigate?.('promotions')}>Create Campaign</Button>
            </div>
        ) : (
            <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
                <thead className="bg-[#F5F7FA] text-[#757575] font-medium border-b border-[#E0E0E0]">
                <tr>
                    <th className="px-6 py-3">Campaign Name</th>
                    <th className="px-6 py-3">Type</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3">Sales Uplift</th>
                    <th className="px-6 py-3">Redemption</th>
                    <th className="px-6 py-3 text-right">Actions</th>
                </tr>
                </thead>
                <tbody className="divide-y divide-[#E0E0E0]">
                {campaigns.map((campaign) => (
                    <tr 
                        key={campaign.id} 
                        className="hover:bg-[#FAFAFA] group transition-colors cursor-pointer"
                        onClick={() => handleCampaignAction('detail', campaign)}
                    >
                        <td className="px-6 py-4 font-medium text-[#212121]">{campaign.name}</td>
                        <td className="px-6 py-4 text-[#616161]">{campaign.type}</td>
                        <td className="px-6 py-4">
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border
                                ${campaign.status === 'Active' ? 'bg-[#DCFCE7] text-[#166534] border-green-200' : 
                                  campaign.status === 'Ending Soon' ? 'bg-[#FEF9C3] text-[#854D0E] border-yellow-200' :
                                  campaign.status === 'Scheduled' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                                  'bg-gray-100 text-gray-600 border-gray-200'}
                            `}>
                            {campaign.status === 'Active' && <span className="w-1.5 h-1.5 rounded-full bg-[#166534] animate-pulse"></span>}
                            {campaign.status}
                            </span>
                        </td>
                        <td className={`px-6 py-4 font-bold ${campaign.uplift.startsWith('+') ? 'text-[#16A34A]' : 'text-[#616161]'}`}>
                            {campaign.uplift}
                        </td>
                        <td className="px-6 py-4 text-[#212121]">{campaign.redemption}</td>
                        <td className="px-6 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                            <div className="flex justify-end items-center gap-2 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                                {campaign.status === 'Active' && (
                                    <Button 
                                        variant="ghost" 
                                        size="sm" 
                                        className="h-8 text-[#7C3AED] hover:text-[#6D28D9] hover:bg-[#F3E8FF] px-2"
                                        onClick={() => handleCampaignAction('analytics', campaign)}
                                    >
                                        Analytics
                                    </Button>
                                )}
                                {campaign.status === 'Ending Soon' && (
                                    <>
                                        <Button 
                                            variant="ghost" 
                                            size="sm" 
                                            className="h-8 text-[#7C3AED] hover:text-[#6D28D9] hover:bg-[#F3E8FF] px-2"
                                            onClick={() => handleCampaignAction('extend', campaign)}
                                        >
                                            Extend
                                        </Button>
                                        <Button 
                                            variant="ghost" 
                                            size="icon" 
                                            className="h-8 w-8 text-gray-400 hover:text-[#7C3AED]"
                                            onClick={() => handleCampaignAction('analytics', campaign)}
                                        >
                                            <TrendingUp size={14} />
                                        </Button>
                                    </>
                                )}
                                {campaign.status === 'Scheduled' && (
                                    <Button 
                                        variant="ghost" 
                                        size="sm" 
                                        className="h-8 text-[#7C3AED] hover:text-[#6D28D9] hover:bg-[#F3E8FF] px-2"
                                        onClick={() => handleCampaignAction('edit', campaign)}
                                    >
                                        Edit
                                    </Button>
                                )}
                                {campaign.status === 'Expired' && (
                                    <Button 
                                        variant="ghost" 
                                        size="sm" 
                                        className="h-8 text-[#7C3AED] hover:text-[#6D28D9] hover:bg-[#F3E8FF] px-2"
                                        onClick={() => handleCampaignAction('clone', campaign)}
                                    >
                                        Clone
                                    </Button>
                                )}
                                
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-gray-600">
                                            <MoreHorizontal size={16} />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                        <DropdownMenuItem onClick={() => handleCampaignAction('detail', campaign)}>View Details</DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem onClick={() => handleCampaignAction('edit', campaign)} disabled={campaign.status === 'Expired'}>Edit Campaign</DropdownMenuItem>
                                        <DropdownMenuItem className="text-red-600">Stop Campaign</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
            </div>
        )}
      </div>

      {/* Modals */}
      <ActiveCampaignsModal 
        isOpen={isActiveCampaignsOpen} 
        onClose={() => setIsActiveCampaignsOpen(false)}
        onCreateCampaign={() => onNavigate?.('promotions')} 
      />
      <PromoUpliftModal 
        isOpen={isPromoUpliftOpen} 
        onClose={() => setIsPromoUpliftOpen(false)} 
      />
      <StockConflictsModal 
        isOpen={isStockConflictsOpen} 
        onClose={() => setIsStockConflictsOpen(false)} 
      />
      <ReportModal 
        isOpen={isReportOpen} 
        onClose={() => setIsReportOpen(false)} 
      />
      <CampaignAnalyticsModal 
        isOpen={isCampaignAnalyticsOpen} 
        onClose={() => setIsCampaignAnalyticsOpen(false)}
        campaignName={selectedCampaign}
      />
      <ExtendCampaignModal
        isOpen={isExtendOpen}
        onClose={() => setIsExtendOpen(false)}
        campaignName={selectedCampaign}
      />

    </div>
  );
}