import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { SKU_DATA, SKU_CHART_DATA } from './mockData';
import { Package, TrendingDown, AlertCircle } from 'lucide-react';

export function SkuSalesReport() {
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
                <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="produce">Produce</SelectItem>
                <SelectItem value="dairy">Dairy</SelectItem>
                <SelectItem value="beverages">Beverages</SelectItem>
            </SelectContent>
        </Select>
        <div className="flex items-center space-x-2 ml-auto">
            <Switch id="promo-only" />
            <Label htmlFor="promo-only">Show only promo-linked SKUs</Label>
        </div>
      </div>

       {/* KPI Strip */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 shrink-0">
          <div className="bg-white p-4 rounded-lg border shadow-sm">
             <div className="flex justify-between items-start mb-2">
                 <p className="text-sm font-medium text-gray-500">Total Units Sold</p>
                 <Package className="h-4 w-4 text-blue-600" />
             </div>
             <p className="text-2xl font-bold">12,450</p>
          </div>
          <div className="bg-white p-4 rounded-lg border shadow-sm">
             <div className="flex justify-between items-start mb-2">
                 <p className="text-sm font-medium text-gray-500">Total GMV</p>
                 <span className="text-sm font-bold text-gray-400">$</span>
             </div>
             <p className="text-2xl font-bold">$84,320</p>
          </div>
           <div className="bg-white p-4 rounded-lg border shadow-sm">
             <div className="flex justify-between items-start mb-2">
                 <p className="text-sm font-medium text-gray-500">Active SKUs</p>
                 <span className="text-xs px-2 py-0.5 rounded bg-green-100 text-green-700">Healthy</span>
             </div>
             <p className="text-2xl font-bold">452</p>
          </div>
           <div className="bg-white p-4 rounded-lg border shadow-sm">
             <div className="flex justify-between items-start mb-2">
                 <p className="text-sm font-medium text-gray-500">Top 20% Conc.</p>
                 <AlertCircle className="h-4 w-4 text-yellow-500" />
             </div>
             <p className="text-2xl font-bold">68%</p>
             <div className="text-xs text-gray-500 mt-1">of sales from top SKUs</div>
          </div>
      </div>

      {/* Main Chart */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 min-h-[300px]">
          <div className="md:col-span-2 bg-white p-4 rounded-lg border shadow-sm flex flex-col">
               <div className="flex justify-between items-center mb-4">
                  <h3 className="text-sm font-semibold">Top 10 SKUs by Units Sold</h3>
               </div>
               <div className="flex-1">
                   <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={SKU_CHART_DATA} layout="vertical" margin={{ left: 40 }}>
                            <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                            <XAxis type="number" hide />
                            <YAxis dataKey="name" type="category" width={80} tick={{fontSize: 12}} interval={0} />
                            <Tooltip cursor={{fill: '#f3f4f6'}} />
                            <Bar dataKey="units" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20} name="Units Sold" />
                        </BarChart>
                   </ResponsiveContainer>
               </div>
          </div>
          <div className="bg-white p-4 rounded-lg border shadow-sm">
              <h3 className="text-sm font-semibold mb-4 text-red-600 flex items-center gap-2">
                  <TrendingDown className="h-4 w-4" /> Slow Movers
              </h3>
              <div className="space-y-4">
                  {[
                      { name: 'Spicy Salsa', days: 45 },
                      { name: 'Oat Milk vanilla', days: 38 },
                      { name: 'Canned Peas', days: 32 },
                      { name: 'Tofu Firm', days: 28 },
                  ].map((item, i) => (
                      <div key={i} className="flex justify-between items-center p-2 rounded bg-red-50">
                          <span className="text-sm font-medium text-gray-700">{item.name}</span>
                          <span className="text-xs font-bold text-red-600">{item.days} days cover</span>
                      </div>
                  ))}
              </div>
          </div>
      </div>

       {/* Data Table */}
       <div className="bg-white rounded-lg border shadow-sm overflow-hidden shrink-0">
          <Table>
              <TableHeader>
                  <TableRow>
                      <TableHead>SKU Name</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead className="text-right">Units Sold</TableHead>
                      <TableHead className="text-right">Revenue</TableHead>
                      <TableHead className="text-right">Margin</TableHead>
                      <TableHead className="text-right">Stock</TableHead>
                      <TableHead className="text-right">Days Cover</TableHead>
                  </TableRow>
              </TableHeader>
              <TableBody>
                  {SKU_DATA.map((sku) => (
                      <TableRow key={sku.id} className="cursor-pointer hover:bg-gray-50">
                          <TableCell>
                              <div className="font-medium text-blue-600">{sku.name}</div>
                              <div className="text-xs text-gray-400">{sku.code}</div>
                          </TableCell>
                          <TableCell>{sku.category}</TableCell>
                          <TableCell className="text-right">{sku.unitsSold}</TableCell>
                          <TableCell className="text-right">${sku.revenue.toLocaleString()}</TableCell>
                          <TableCell className="text-right">{sku.margin}%</TableCell>
                          <TableCell className="text-right">{sku.stock}</TableCell>
                          <TableCell className="text-right">
                              <Badge variant={sku.daysCover > 30 ? 'destructive' : sku.daysCover < 3 ? 'secondary' : 'outline'}>
                                  {sku.daysCover} days
                              </Badge>
                          </TableCell>
                      </TableRow>
                  ))}
              </TableBody>
          </Table>
      </div>
    </div>
  );
}
