import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, LineChart, Line } from 'recharts';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { REGIONAL_DATA, REGIONAL_CHART_DATA } from './mockData';
import { MapPin, TrendingUp, Users } from 'lucide-react';

export function RegionalInsights() {
  return (
    <div className="space-y-6 h-full flex flex-col">
       {/* Filters */}
       <div className="flex flex-wrap items-center gap-4 pb-4 border-b">
        <Select defaultValue="30days">
            <SelectTrigger className="w-[150px] bg-white">
                <SelectValue placeholder="Date Range" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="7days">Last 7 Days</SelectItem>
                <SelectItem value="30days">Last 30 Days</SelectItem>
            </SelectContent>
        </Select>
         <Select defaultValue="all">
            <SelectTrigger className="w-[150px] bg-white">
                <SelectValue placeholder="Store Type" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="flagship">Flagship</SelectItem>
                <SelectItem value="darkstore">Dark Store</SelectItem>
            </SelectContent>
        </Select>
        <div className="flex items-center space-x-2 ml-auto">
             <Button variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-primary/10">
                 View Promo Heatmap
             </Button>
        </div>
      </div>

       {/* KPI Strip */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 shrink-0">
          <div className="bg-white p-4 rounded-lg border shadow-sm">
             <div className="flex justify-between items-start mb-2">
                 <p className="text-sm font-medium text-gray-500">Top Region</p>
                 <MapPin className="h-4 w-4 text-primary" />
             </div>
             <p className="text-xl font-bold truncate">Downtown Core</p>
             <div className="text-xs text-green-600 mt-1">$125k Revenue</div>
          </div>
          <div className="bg-white p-4 rounded-lg border shadow-sm">
             <div className="flex justify-between items-start mb-2">
                 <p className="text-sm font-medium text-gray-500">Highest Uplift</p>
                 <TrendingUp className="h-4 w-4 text-green-600" />
             </div>
             <p className="text-xl font-bold">Eastside</p>
             <div className="text-xs text-green-600 mt-1">+18.5% Uplift</div>
          </div>
           <div className="bg-white p-4 rounded-lg border shadow-sm">
             <div className="flex justify-between items-start mb-2">
                 <p className="text-sm font-medium text-gray-500">Avg AOV</p>
                 <span className="text-sm font-bold text-gray-400">$</span>
             </div>
             <p className="text-2xl font-bold">$28.45</p>
          </div>
           <div className="bg-white p-4 rounded-lg border shadow-sm">
             <div className="flex justify-between items-start mb-2">
                 <p className="text-sm font-medium text-gray-500">Active Customers</p>
                 <Users className="h-4 w-4 text-purple-600" />
             </div>
             <p className="text-2xl font-bold">12.5k</p>
             <div className="text-xs text-gray-500 mt-1">Across all zones</div>
          </div>
      </div>

      {/* Main Chart */}
      <div className="bg-white p-4 rounded-lg border shadow-sm flex-1 min-h-[300px]">
          <h3 className="text-sm font-semibold mb-4">Revenue & Uplift by Region</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={REGIONAL_CHART_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Legend />
                <Bar dataKey="revenue" fill="#3b82f6" name="Revenue ($)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="uplift" fill="#10b981" name="Promo Uplift ($)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
      </div>

       {/* Data Table */}
       <div className="bg-white rounded-lg border shadow-sm overflow-hidden shrink-0">
          <Table>
              <TableHeader>
                  <TableRow>
                      <TableHead>Region/Zone</TableHead>
                      <TableHead className="text-right">Revenue</TableHead>
                      <TableHead className="text-right">Orders</TableHead>
                      <TableHead className="text-right">AOV</TableHead>
                      <TableHead className="text-right">Redemption Rate</TableHead>
                      <TableHead className="text-right">New vs Returning</TableHead>
                  </TableRow>
              </TableHeader>
              <TableBody>
                  {REGIONAL_DATA.map((region) => (
                      <TableRow key={region.id} className="cursor-pointer hover:bg-gray-50">
                          <TableCell className="font-medium text-blue-600">{region.name}</TableCell>
                          <TableCell className="text-right">${region.revenue.toLocaleString()}</TableCell>
                          <TableCell className="text-right">{region.orders.toLocaleString()}</TableCell>
                          <TableCell className="text-right">${region.aov}</TableCell>
                          <TableCell className="text-right">{region.redemptionRate}%</TableCell>
                          <TableCell className="text-right text-xs">
                              <span className="text-green-600">{region.newCustomers} New</span> / <span className="text-gray-500">{region.returningCustomers} Ret</span>
                          </TableCell>
                      </TableRow>
                  ))}
              </TableBody>
          </Table>
      </div>
    </div>
  );
}
