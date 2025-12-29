import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CAMPAIGN_DATA, CAMPAIGN_CHART_DATA } from './mockData';
import { TrendingUp, TrendingDown, DollarSign, ShoppingBag, Percent } from 'lucide-react';

export function CampaignPerformance() {
  return (
    <div className="space-y-6 h-full flex flex-col">
      {/* Filters */}
      <div className="flex flex-wrap gap-3 pb-4 border-b">
        <Select defaultValue="30days">
            <SelectTrigger className="w-[150px] bg-white">
                <SelectValue placeholder="Date Range" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="7days">Last 7 Days</SelectItem>
                <SelectItem value="30days">Last 30 Days</SelectItem>
                <SelectItem value="90days">Last Quarter</SelectItem>
            </SelectContent>
        </Select>
         <Select defaultValue="all">
            <SelectTrigger className="w-[180px] bg-white">
                <SelectValue placeholder="Campaign Type" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="discount">Discount</SelectItem>
                <SelectItem value="bundle">Bundle</SelectItem>
                <SelectItem value="flash">Flash Sale</SelectItem>
            </SelectContent>
        </Select>
        <Button variant="outline" className="ml-auto">Save Preset</Button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 shrink-0">
          <div className="bg-white p-4 rounded-lg border shadow-sm">
             <div className="flex justify-between items-start mb-2">
                 <p className="text-sm font-medium text-gray-500">Total Promo Revenue</p>
                 <DollarSign className="h-4 w-4 text-green-600" />
             </div>
             <p className="text-2xl font-bold">$128,450</p>
             <div className="flex items-center text-xs text-green-600 mt-1">
                 <TrendingUp className="h-3 w-3 mr-1" /> +12.5% vs baseline
             </div>
          </div>
          <div className="bg-white p-4 rounded-lg border shadow-sm">
             <div className="flex justify-between items-start mb-2">
                 <p className="text-sm font-medium text-gray-500">Avg Uplift</p>
                 <TrendingUp className="h-4 w-4 text-blue-600" />
             </div>
             <p className="text-2xl font-bold">18.2%</p>
             <div className="flex items-center text-xs text-green-600 mt-1">
                 <TrendingUp className="h-3 w-3 mr-1" /> +2.1%
             </div>
          </div>
          <div className="bg-white p-4 rounded-lg border shadow-sm">
             <div className="flex justify-between items-start mb-2">
                 <p className="text-sm font-medium text-gray-500">Avg Discount Depth</p>
                 <Percent className="h-4 w-4 text-orange-600" />
             </div>
             <p className="text-2xl font-bold">14.5%</p>
             <div className="text-xs text-gray-500 mt-1">Target: &lt;15%</div>
          </div>
          <div className="bg-white p-4 rounded-lg border shadow-sm">
             <div className="flex justify-between items-start mb-2">
                 <p className="text-sm font-medium text-gray-500">Total Redemptions</p>
                 <ShoppingBag className="h-4 w-4 text-purple-600" />
             </div>
             <p className="text-2xl font-bold">4,520</p>
             <div className="text-xs text-gray-500 mt-1">Across 12 campaigns</div>
          </div>
      </div>

      {/* Main Chart */}
      <div className="bg-white p-4 rounded-lg border shadow-sm flex-1 min-h-[300px]">
          <h3 className="text-sm font-semibold mb-4">Revenue & Uplift Trend</h3>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={CAMPAIGN_CHART_DATA}>
                <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                     <linearGradient id="colorUplift" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="revenue" stroke="#10b981" fillOpacity={1} fill="url(#colorRev)" name="Revenue ($)" />
                <Area type="monotone" dataKey="uplift" stroke="#3b82f6" fillOpacity={1} fill="url(#colorUplift)" name="Uplift (%)" />
            </AreaChart>
          </ResponsiveContainer>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-lg border shadow-sm overflow-hidden shrink-0">
          <Table>
              <TableHeader>
                  <TableRow>
                      <TableHead>Campaign Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Revenue</TableHead>
                      <TableHead className="text-right">Uplift</TableHead>
                      <TableHead className="text-right">ROI</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
              </TableHeader>
              <TableBody>
                  {CAMPAIGN_DATA.map((campaign) => (
                      <TableRow key={campaign.id} className="cursor-pointer hover:bg-gray-50">
                          <TableCell className="font-medium text-blue-600">{campaign.name}</TableCell>
                          <TableCell>{campaign.type}</TableCell>
                          <TableCell>
                              <Badge variant={campaign.status === 'Active' ? 'default' : 'secondary'} className={campaign.status === 'Ended' ? 'bg-gray-200 text-gray-700' : ''}>
                                  {campaign.status}
                              </Badge>
                          </TableCell>
                          <TableCell className="text-right">${campaign.revenue.toLocaleString()}</TableCell>
                          <TableCell className="text-right text-green-600">+{campaign.uplift}%</TableCell>
                          <TableCell className="text-right">{campaign.roi}x</TableCell>
                          <TableCell className="text-right">
                              <Button variant="ghost" size="sm">Details</Button>
                          </TableCell>
                      </TableRow>
                  ))}
              </TableBody>
          </Table>
      </div>
    </div>
  );
}
