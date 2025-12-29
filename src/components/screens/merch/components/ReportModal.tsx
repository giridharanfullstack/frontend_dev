import React from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription
} from "../../../ui/dialog";
import { Button } from "../../../ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../ui/select";
import { Download, Calendar, Mail, FileText } from "lucide-react";

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ReportModal({ isOpen, onClose }: ReportModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[900px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex justify-between items-start">
            <div>
              <DialogTitle className="text-xl font-bold">Merchandising Performance Report</DialogTitle>
              <DialogDescription>
                Detailed performance analysis for the selected period.
              </DialogDescription>
            </div>
            <div className="flex gap-2">
                <Button variant="outline" size="sm" className="gap-2">
                    <Mail size={14} />
                    Schedule Email
                </Button>
                <Button className="bg-[#7C3AED] hover:bg-[#6D28D9] gap-2" size="sm">
                    <FileText size={14} />
                    Download PDF
                </Button>
            </div>
          </div>
        </DialogHeader>

        {/* Filters */}
        <div className="grid grid-cols-4 gap-3 bg-gray-50 p-4 rounded-lg border border-gray-100">
            <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-gray-500">Date Range</label>
                <Select defaultValue="last-30">
                    <SelectTrigger className="bg-white h-8 text-xs">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="last-7">Last 7 Days</SelectItem>
                        <SelectItem value="last-30">Last 30 Days</SelectItem>
                        <SelectItem value="this-quarter">This Quarter</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-gray-500">Region</label>
                <Select defaultValue="na">
                    <SelectTrigger className="bg-white h-8 text-xs">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="na">North America</SelectItem>
                        <SelectItem value="eu">Europe</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-gray-500">Channel</label>
                <Select defaultValue="all">
                    <SelectTrigger className="bg-white h-8 text-xs">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">Online & Offline</SelectItem>
                        <SelectItem value="online">Online Only</SelectItem>
                        <SelectItem value="store">In-Store Only</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-gray-500">Campaign Type</label>
                <Select defaultValue="all">
                    <SelectTrigger className="bg-white h-8 text-xs">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="promo">Promotions</SelectItem>
                        <SelectItem value="clearance">Clearance</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>

        {/* Summary KPIs */}
        <div className="grid grid-cols-4 gap-4 mt-2">
            <div className="p-4 border rounded-xl bg-white shadow-sm">
                <div className="text-sm text-gray-500 mb-1">Total Revenue (Promo)</div>
                <div className="text-2xl font-bold text-[#212121]">$1.2M</div>
                <div className="text-xs text-green-600 font-medium">+14% vs prev</div>
            </div>
            <div className="p-4 border rounded-xl bg-white shadow-sm">
                <div className="text-sm text-gray-500 mb-1">Total Uplift</div>
                <div className="text-2xl font-bold text-[#212121]">+22.5%</div>
                <div className="text-xs text-green-600 font-medium">+2.1% vs prev</div>
            </div>
            <div className="p-4 border rounded-xl bg-white shadow-sm">
                <div className="text-sm text-gray-500 mb-1">Active Campaigns</div>
                <div className="text-2xl font-bold text-[#212121]">14</div>
                <div className="text-xs text-gray-500 font-medium">Across 3 regions</div>
            </div>
            <div className="p-4 border rounded-xl bg-white shadow-sm">
                <div className="text-sm text-gray-500 mb-1">Avg. Discount Depth</div>
                <div className="text-2xl font-bold text-[#212121]">18%</div>
                <div className="text-xs text-orange-600 font-medium">+1.5% vs target</div>
            </div>
        </div>

        {/* Sections */}
        <div className="space-y-6 mt-4">
            <div>
                <h3 className="font-bold text-lg mb-3">Campaign Performance</h3>
                <div className="border rounded-lg overflow-hidden">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="px-4 py-2 font-medium text-gray-600">Campaign</th>
                                <th className="px-4 py-2 font-medium text-gray-600 text-right">Revenue</th>
                                <th className="px-4 py-2 font-medium text-gray-600 text-right">Uplift</th>
                                <th className="px-4 py-2 font-medium text-gray-600 text-right">ROI</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            <tr>
                                <td className="px-4 py-2">Summer Essentials</td>
                                <td className="px-4 py-2 text-right">$450k</td>
                                <td className="px-4 py-2 text-right text-green-600">+18%</td>
                                <td className="px-4 py-2 text-right">3.2x</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-2">Flash Sale: Bev</td>
                                <td className="px-4 py-2 text-right">$120k</td>
                                <td className="px-4 py-2 text-right text-green-600">+42%</td>
                                <td className="px-4 py-2 text-right">4.5x</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
