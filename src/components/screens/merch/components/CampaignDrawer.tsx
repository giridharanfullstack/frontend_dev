import React from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Megaphone, Calendar, Tag, CheckCircle2, User, Clock, AlertTriangle, ArrowUpRight, History } from 'lucide-react';
import { Separator } from "@/components/ui/separator";

interface CampaignDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  campaign: any; // Using any for now, ideally strictly typed
}

export function CampaignDrawer({ open, onOpenChange, campaign }: CampaignDrawerProps) {
  if (!campaign) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[600px] sm:w-[540px] p-0 flex flex-col h-full bg-white">
        <SheetHeader className="p-6 border-b bg-gray-50/50 space-y-4">
            <div className="flex justify-between items-start">
                <div>
                     <Badge 
                        variant="secondary" 
                        className={`mb-3 ${
                            campaign.status === 'Active' ? 'bg-green-100 text-green-700 hover:bg-green-200' :
                            campaign.status === 'Pending Review' ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200' :
                            campaign.status === 'Scheduled' ? 'bg-blue-100 text-blue-700 hover:bg-blue-200' :
                            'bg-gray-100 text-gray-700'
                        }`}
                    >
                        {campaign.status}
                    </Badge>
                    <SheetTitle className="text-2xl font-bold text-[#212121]">{campaign.name}</SheetTitle>
                    <SheetDescription className="text-[#757575]">{campaign.tagline}</SheetDescription>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm">Edit</Button>
                    <Button variant="destructive" size="sm">Pause</Button>
                </div>
            </div>
            
            <div className="flex gap-6 text-sm text-[#616161]">
                <div className="flex items-center gap-2">
                    <Calendar size={14} />
                    <span>{campaign.period}</span>
                </div>
                <div className="flex items-center gap-2">
                    <User size={14} />
                    <span>{campaign.owner.name}</span>
                </div>
                <div className="flex items-center gap-2">
                    <Tag size={14} />
                    <span>{campaign.target}</span>
                </div>
            </div>
        </SheetHeader>

        <div className="flex-1 overflow-hidden flex flex-col">
             <Tabs defaultValue="details" className="h-full flex flex-col">
                <div className="px-6 pt-4 border-b">
                    <TabsList className="bg-transparent h-auto p-0 space-x-6">
                        <TabsTrigger value="details" className="bg-transparent border-b-2 border-transparent data-[state=active]:border-[#7C3AED] data-[state=active]:text-[#7C3AED] rounded-none px-0 pb-3 font-medium">Overview</TabsTrigger>
                        <TabsTrigger value="skus" className="bg-transparent border-b-2 border-transparent data-[state=active]:border-[#7C3AED] data-[state=active]:text-[#7C3AED] rounded-none px-0 pb-3 font-medium">Target SKUs</TabsTrigger>
                        <TabsTrigger value="performance" className="bg-transparent border-b-2 border-transparent data-[state=active]:border-[#7C3AED] data-[state=active]:text-[#7C3AED] rounded-none px-0 pb-3 font-medium">Performance</TabsTrigger>
                        <TabsTrigger value="history" className="bg-transparent border-b-2 border-transparent data-[state=active]:border-[#7C3AED] data-[state=active]:text-[#7C3AED] rounded-none px-0 pb-3 font-medium">Audit Trail</TabsTrigger>
                    </TabsList>
                </div>

                <ScrollArea className="flex-1">
                    <TabsContent value="details" className="p-6 space-y-8">
                         {/* KPI Summary */}
                         <div className="grid grid-cols-3 gap-4">
                            <div className="p-4 bg-[#F3E8FF] rounded-xl border border-[#E9D5FF]">
                                <p className="text-xs text-[#6D28D9] font-medium mb-1">Revenue Uplift</p>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-2xl font-bold text-[#7C3AED]">+18.5%</span>
                                    <ArrowUpRight size={14} className="text-[#7C3AED]" />
                                </div>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                                <p className="text-xs text-gray-500 font-medium mb-1">Redemptions</p>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-2xl font-bold text-gray-900">1,240</span>
                                </div>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                                <p className="text-xs text-gray-500 font-medium mb-1">Margin Hit</p>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-2xl font-bold text-orange-600">-2.1%</span>
                                </div>
                            </div>
                         </div>

                         {/* Config Sections */}
                         <div className="space-y-4">
                            <h3 className="font-semibold text-sm text-[#212121] uppercase tracking-wide">Rules & Constraints</h3>
                            <div className="space-y-3">
                                <div className="flex justify-between p-3 border rounded-lg">
                                    <span className="text-sm text-gray-600">Discount Logic</span>
                                    <span className="text-sm font-medium">Flat 20% Off Base Price</span>
                                </div>
                                <div className="flex justify-between p-3 border rounded-lg">
                                    <span className="text-sm text-gray-600">Minimum Order</span>
                                    <span className="text-sm font-medium">$25.00</span>
                                </div>
                                <div className="flex justify-between p-3 border rounded-lg">
                                    <span className="text-sm text-gray-600">Customer Segment</span>
                                    <span className="text-sm font-medium">Loyalty Tier Gold+</span>
                                </div>
                                <div className="flex justify-between p-3 border rounded-lg">
                                    <span className="text-sm text-gray-600">Stackable</span>
                                    <span className="text-sm font-medium text-red-600">No</span>
                                </div>
                            </div>
                         </div>
                    </TabsContent>

                    <TabsContent value="history" className="p-6">
                        <div className="space-y-6">
                            {[1,2,3].map((i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="mt-1">
                                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center border text-xs font-bold text-gray-600">
                                            SM
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">Status changed to <span className="text-[#7C3AED]">Active</span></p>
                                        <p className="text-xs text-gray-500 mt-1">Approved by Sarah Miller • 2 hours ago</p>
                                        {i === 1 && (
                                            <div className="mt-2 p-3 bg-gray-50 rounded-lg text-sm text-gray-600 italic border-l-4 border-[#7C3AED]">
                                                "Looks good to go. Margin impact is within acceptable range."
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </TabsContent>
                </ScrollArea>
             </Tabs>
        </div>
      </SheetContent>
    </Sheet>
  );
}
