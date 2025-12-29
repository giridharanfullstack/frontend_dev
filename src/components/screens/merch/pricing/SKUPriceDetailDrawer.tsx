import React from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "../../../ui/sheet";
import { Button } from "../../../ui/button";
import { Input } from "../../../ui/input";
import { Label } from "../../../ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../ui/tabs";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Badge } from "../../../ui/badge";
import { Separator } from "../../../ui/separator";
import { ArrowUpRight, ArrowDownRight, TrendingUp, DollarSign } from "lucide-react";

interface SKUPriceDetailDrawerProps {
  sku: any | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SKUPriceDetailDrawer({ sku, open, onOpenChange }: SKUPriceDetailDrawerProps) {
  if (!sku) return null;

  const data = [
    { date: 'Jan', price: 12.00, competitor: 12.50 },
    { date: 'Feb', price: 12.00, competitor: 12.20 },
    { date: 'Mar', price: 12.50, competitor: 12.50 },
    { date: 'Apr', price: 12.50, competitor: 12.80 },
    { date: 'May', price: 13.00, competitor: 13.00 },
    { date: 'Jun', price: 14.50, competitor: 14.00 },
    { date: 'Jul', price: 14.99, competitor: 14.20 },
  ];

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[400px] sm:w-[600px] overflow-y-auto">
        <SheetHeader className="mb-6">
          <SheetTitle className="flex flex-col gap-1">
            <span className="text-2xl">{sku.name}</span>
            <span className="text-sm font-normal text-slate-500">{sku.code}</span>
          </SheetTitle>
          <div className="flex gap-2 mt-2">
            <Badge variant="outline">Beverages</Badge>
            <Badge variant="secondary">Primary Region: East</Badge>
          </div>
        </SheetHeader>

        <div className="space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 rounded-lg border">
                    <p className="text-sm text-slate-500">Current Margin</p>
                    <div className="flex items-end gap-2">
                        <span className="text-2xl font-bold text-green-600">16.6%</span>
                        <span className="text-xs text-green-600 flex items-center mb-1"><ArrowUpRight size={12} /> 2%</span>
                    </div>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg border">
                    <p className="text-sm text-slate-500">vs Competitor</p>
                    <div className="flex items-end gap-2">
                        <span className="text-2xl font-bold text-slate-900">-$0.21</span>
                        <span className="text-xs text-slate-500 mb-1">Cheaper</span>
                    </div>
                </div>
            </div>

            {/* Edit Section */}
            <div className="space-y-4 p-4 border rounded-lg bg-white shadow-sm">
                <h3 className="font-semibold flex items-center gap-2"><DollarSign size={16} /> Price Configuration</h3>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label>Base Price</Label>
                        <div className="relative">
                             <span className="absolute left-3 top-2.5 text-slate-500">$</span>
                             <Input className="pl-6" defaultValue="12.50" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label>Selling Price</Label>
                        <div className="relative">
                             <span className="absolute left-3 top-2.5 text-slate-500">$</span>
                             <Input className="pl-6 font-bold" defaultValue="14.99" />
                        </div>
                    </div>
                </div>
                <div className="flex justify-between items-center text-sm pt-2">
                    <span className="text-slate-500">Cost: $10.50</span>
                    <Button size="sm" className="bg-purple-600 hover:bg-purple-700">Update Price</Button>
                </div>
            </div>

            {/* Analytics Tab */}
            <Tabs defaultValue="history">
                <TabsList className="w-full">
                    <TabsTrigger value="history" className="flex-1">Price History</TabsTrigger>
                    <TabsTrigger value="breakdown" className="flex-1">Regional Breakdown</TabsTrigger>
                </TabsList>
                <TabsContent value="history" className="h-[300px] mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E0E0E0" />
                            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} tickFormatter={(v) => `$${v}`} />
                            <Tooltip 
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Line type="monotone" dataKey="price" stroke="#7C3AED" strokeWidth={2} dot={{r: 4, fill: '#7C3AED'}} activeDot={{r: 6}} name="Selling Price" />
                            <Line type="monotone" dataKey="competitor" stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Competitor Avg" />
                        </LineChart>
                    </ResponsiveContainer>
                </TabsContent>
                <TabsContent value="breakdown">
                    <div className="space-y-3 mt-4">
                        <div className="flex justify-between items-center p-3 bg-slate-50 rounded">
                            <span>East Coast</span>
                            <span className="font-bold">$14.99</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-50 rounded">
                            <span>West Coast</span>
                            <span className="font-bold">$15.50</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-50 rounded">
                            <span>Central</span>
                            <span className="font-bold">$14.50</span>
                        </div>
                    </div>
                </TabsContent>
            </Tabs>

            <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                <h4 className="font-medium text-amber-900 mb-1 flex items-center gap-2">
                    <TrendingUp size={16} /> Competitive Insight
                </h4>
                <p className="text-sm text-amber-800">
                    Competitor X has lowered their price by $0.30 in the last week. Consider matching to maintain market share.
                </p>
            </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
