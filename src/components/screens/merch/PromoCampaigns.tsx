import React, { useState } from 'react';
import { PageHeader } from '../../ui/page-header';
import { toast } from 'sonner@2.0.3';
import { Plus, MoreHorizontal, Megaphone, AlertCircle, User, Clock, Calendar, Tag, ArrowUpRight } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { CampaignWizard } from "./components/CampaignWizard";
import { CampaignDrawer } from "./components/CampaignDrawer";
import { Separator } from "@/components/ui/separator";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

// Mock Data
const CAMPAIGNS = [
  {
    id: 1,
    name: "Summer Sale",
    tagline: "Flat 20% Off",
    status: "Active",
    period: "Jun 1 - Jun 30",
    target: "Beverages, Ice Cream",
    scope: "Global",
    owner: { name: "Sarah M.", initial: "SM" },
    kpi: { label: "Revenue Uplift", value: "+18.5%", trend: "up" },
    alerts: [],
    type: "Discount"
  },
  {
    id: 2,
    name: "Back to School",
    tagline: "Bundle Deal",
    status: "Pending Review",
    period: "Aug 15 - Sep 10",
    target: "Stationery, Snacks",
    scope: "North America",
    owner: { name: "Mike R.", initial: "MR" },
    kpi: { label: "Expected Uplift", value: "+12%", trend: "neutral" },
    pendingDetails: {
        waitingOn: "Pricing Manager",
        sla: "Due in 8h"
    },
    type: "Bundle"
  },
  {
    id: 3,
    name: "Weekend Flash",
    tagline: "BOGO Free",
    status: "Scheduled",
    period: "Next Saturday",
    target: "Bakery Items",
    scope: "Local (NY)",
    owner: { name: "Alice L.", initial: "AL" },
    kpi: { label: "Expected Uplift", value: "+25%", trend: "up" },
    alerts: [],
    type: "Flash"
  },
  {
    id: 4,
    name: "Winter Clearance",
    tagline: "Up to 50% Off",
    status: "Draft",
    period: "TBD",
    target: "Winter Wear",
    scope: "Europe",
    owner: { name: "Sarah M.", initial: "SM" },
    kpi: null,
    alerts: [],
    type: "Clearance"
  },
  {
    id: 5,
    name: "Loyalty Boost",
    tagline: "2x Points",
    status: "Active",
    period: "Jul 1 - Jul 7",
    target: "All Items",
    scope: "Global",
    owner: { name: "John D.", initial: "JD" },
    kpi: { label: "Revenue Uplift", value: "+5.2%", trend: "down" },
    alerts: ["Underperforming"],
    type: "Loyalty"
  }
];

interface PromoCampaignsProps {
    searchQuery?: string;
    region?: string;
    scope?: 'Global' | 'Local';
    onNavigate?: (tab: string) => void;
}

export function PromoCampaigns({ searchQuery = '', region = 'North America', scope = 'Global', onNavigate }: PromoCampaignsProps) {
  const [activeTab, setActiveTab] = useState("all");
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<any>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const handleCampaignClick = (campaign: any) => {
    setSelectedCampaign(campaign);
    setIsDrawerOpen(true);
  };

  const filteredCampaigns = CAMPAIGNS.filter(c => {
    // 1. Tab Filter
    if (activeTab === "all" && c.status === "Archived") return false;
    if (activeTab === "pending" && !["Pending Review", "Pending Compliance", "Pending Pricing"].includes(c.status)) return false;
    if (activeTab === "drafts" && c.status !== "Draft") return false;
    if (activeTab === "archived" && !["Archived", "Ended"].includes(c.status)) return false;

    // 2. Search Filter (Name, SKU/Target, Owner)
    if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchName = c.name.toLowerCase().includes(query);
        const matchTarget = c.target.toLowerCase().includes(query);
        const matchOwner = c.owner.name.toLowerCase().includes(query);
        if (!matchName && !matchTarget && !matchOwner) return false;
    }

    // 3. Region Filter
    // Assumption: Region selector filters based on campaign scope or explicit region match.
    // If campaign scope is "Global", it should show for all regions? Or maybe just "Global" campaigns show when Global is toggled?
    // Prompt says: "Region selector filters all campaigns to the chosen region."
    // Prompt also says: "Global/Local toggle switches dataset and highlights the active mode."
    
    // Logic:
    // If Scope is Global, show Global campaigns.
    // If Scope is Local, show campaigns matching the selected Region (or Local scope).
    
    if (scope === 'Global') {
        if (c.scope !== 'Global') return false;
    } else {
        // Local Scope
        // Show campaigns that are NOT global AND match the selected region (or generally local if region not specified in data)
        if (c.scope === 'Global') return false;
        // Simple string match for mock data (e.g., "North America" matches "North America" or "Local (NY)")
        // For this mock, let's just show all non-global if in Local mode, unless specific match logic needed.
        // Let's make it strict for "North America" vs "Europe"
        if (region === 'North America' && c.scope.includes('Europe')) return false;
        if (region === 'Europe' && c.scope.includes('North America')) return false;
    }

    return true;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
        case 'Active': return 'bg-green-100 text-green-700 border-green-200';
        case 'Pending Review': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
        case 'Scheduled': return 'bg-blue-100 text-blue-700 border-blue-200';
        case 'Draft': return 'bg-gray-100 text-gray-700 border-gray-200';
        case 'Paused': return 'bg-orange-100 text-orange-700 border-orange-200';
        default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Promotional Campaigns"
        subtitle="Discount campaigns and special offers"
        actions={
          <button 
            onClick={() => toast.info('Create campaign')}
            className="px-4 py-2 bg-[#16A34A] text-white font-medium rounded-lg hover:bg-[#15803D] flex items-center gap-2"
          >
            <Plus size={16} />
            Create Campaign
          </button>
        }
      />

      <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="w-full justify-start h-auto p-0 bg-transparent border-b rounded-none space-x-6">
          <TabsTrigger value="all" className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#7C3AED] data-[state=active]:text-[#7C3AED] px-0 py-3">All Campaigns</TabsTrigger>
          <TabsTrigger value="pending" className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#7C3AED] data-[state=active]:text-[#7C3AED] px-0 py-3">
            Pending Approval
            {CAMPAIGNS.filter(c => c.status === 'Pending Review').length > 0 && (
                <span className="ml-2 bg-yellow-100 text-yellow-700 text-[10px] px-1.5 py-0.5 rounded-full">
                    {CAMPAIGNS.filter(c => c.status === 'Pending Review').length}
                </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="drafts" className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#7C3AED] data-[state=active]:text-[#7C3AED] px-0 py-3">Drafts</TabsTrigger>
          <TabsTrigger value="archived" className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#7C3AED] data-[state=active]:text-[#7C3AED] px-0 py-3">Archived</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
            {filteredCampaigns.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-xl border border-dashed">
                    <Megaphone className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900">No campaigns found</h3>
                    <p className="text-gray-500 mb-6">Get started by creating a new campaign.</p>
                    <Button onClick={() => setIsWizardOpen(true)} variant="outline">Launch Campaign</Button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredCampaigns.map((campaign) => (
                        <Card key={campaign.id} className="hover:shadow-md transition-shadow cursor-pointer group" onClick={() => handleCampaignClick(campaign)}>
                            <CardHeader className="p-5 pb-0">
                                <div className="flex justify-between items-start mb-4">
                                    <Badge className={`${getStatusColor(campaign.status)} hover:${getStatusColor(campaign.status)} px-2.5 py-0.5 text-[10px] uppercase tracking-wide border font-bold shadow-none`}>
                                        {campaign.status}
                                    </Badge>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <MoreHorizontal size={16} />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onNavigate?.('catalog'); }}>
                                                View SKUs in Catalog
                                            </DropdownMenuItem>
                                            <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onNavigate?.('pricing'); }}>
                                                Open Pricing Rules
                                            </DropdownMenuItem>
                                            <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onNavigate?.('analytics'); }}>
                                                View Analytics
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>
                                <div className="flex gap-4">
                                    <div className={`p-3 rounded-xl shrink-0 ${
                                        campaign.status === 'Active' ? 'bg-[#F3E8FF] text-[#7C3AED]' : 
                                        campaign.status === 'Pending Review' ? 'bg-yellow-50 text-yellow-600' : 
                                        'bg-gray-100 text-gray-500'
                                    }`}>
                                        <Megaphone size={20} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-[#212121] leading-tight group-hover:text-[#7C3AED] transition-colors">{campaign.name}</h3>
                                        <p className="text-sm text-[#757575] mt-1">{campaign.tagline}</p>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="p-5">
                                {/* Alert Banner for Active Campaigns */}
                                {campaign.alerts && campaign.alerts.includes("Underperforming") && (
                                    <div className="mb-4 bg-red-50 border border-red-100 rounded-lg p-2.5 flex items-start gap-2.5">
                                        <AlertCircle size={14} className="text-red-600 mt-0.5 shrink-0" />
                                        <div>
                                            <p className="text-xs font-bold text-red-700">Underperforming</p>
                                            <p className="text-[10px] text-red-600 leading-tight mt-0.5">Uplift 5% below target. Consider adjusting audience.</p>
                                        </div>
                                    </div>
                                )}

                                {/* Pending Approval specific view */}
                                {campaign.status === 'Pending Review' && campaign.pendingDetails && (
                                    <div className="mb-4 bg-yellow-50 border border-yellow-100 rounded-lg p-3 space-y-2">
                                        <div className="flex items-center justify-between text-xs">
                                            <span className="text-yellow-700 font-medium flex items-center gap-1.5">
                                                <User size={12} />
                                                Waiting on: {campaign.pendingDetails.waitingOn}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-1.5 text-xs text-yellow-600">
                                            <Clock size={12} />
                                            {campaign.pendingDetails.sla}
                                        </div>
                                    </div>
                                )}

                                <div className="space-y-3">
                                    <div className="flex items-center gap-2.5 text-sm text-[#616161]">
                                        <Calendar size={14} className="text-gray-400" />
                                        <span>{campaign.period}</span>
                                    </div>
                                    <div className="flex items-center gap-2.5 text-sm text-[#616161]">
                                        <Tag size={14} className="text-gray-400" />
                                        <span className="truncate">{campaign.target}</span>
                                    </div>
                                </div>

                                <Separator className="my-4" />

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Avatar className="h-6 w-6">
                                            <AvatarFallback className="text-[10px] bg-[#F3E8FF] text-[#7C3AED]">{campaign.owner.initial}</AvatarFallback>
                                        </Avatar>
                                        <span className="text-xs text-[#757575]">{campaign.owner.name}</span>
                                    </div>
                                    
                                    {campaign.kpi && (
                                        <div className="text-right">
                                            <p className="text-[10px] text-[#757575] uppercase tracking-wide">{campaign.kpi.label}</p>
                                            <div className="flex items-center justify-end gap-1">
                                                <span className={`text-sm font-bold ${
                                                    campaign.kpi.trend === 'up' ? 'text-green-600' : 
                                                    campaign.kpi.trend === 'down' ? 'text-red-600' : 'text-gray-900'
                                                }`}>
                                                    {campaign.kpi.value}
                                                </span>
                                                {campaign.kpi.trend === 'up' && <ArrowUpRight size={12} className="text-green-600" />}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                            <CardFooter className="p-3 bg-gray-50 border-t flex gap-2">
                                {campaign.status === 'Active' || campaign.status === 'Scheduled' ? (
                                    <Button className="w-full h-8 text-xs bg-white text-[#7C3AED] border border-[#E9D5FF] hover:bg-[#F3E8FF]" onClick={(e) => { e.stopPropagation(); /* Manage handler */ }}>
                                        Manage
                                    </Button>
                                ) : campaign.status === 'Pending Review' ? (
                                    <div className="flex w-full gap-2">
                                        <Button className="flex-1 h-8 text-xs bg-[#212121] hover:bg-gray-800" onClick={(e) => { e.stopPropagation(); /* Approve handler */ }}>
                                            Review
                                        </Button>
                                    </div>
                                ) : (
                                    <Button className="w-full h-8 text-xs bg-white text-[#212121] border border-gray-200 hover:bg-gray-50" onClick={(e) => { e.stopPropagation(); /* Edit handler */ }}>
                                        Edit
                                    </Button>
                                )}
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            )}
        </TabsContent>
      </Tabs>

      <CampaignWizard open={isWizardOpen} onOpenChange={setIsWizardOpen} />
      <CampaignDrawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen} campaign={selectedCampaign} />
    </div>
  );
}