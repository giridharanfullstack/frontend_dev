import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../../ui/dialog";
import { Button } from "../../../ui/button";
import { Input } from "../../../ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../../ui/table";
import { Badge } from "../../../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../ui/select";
import { Checkbox } from "../../../ui/checkbox";
import { Download, Wand2, AlertTriangle, Check, X } from "lucide-react";
import { toast } from "sonner";

interface MarginRiskViewProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MarginRiskView({ open, onOpenChange }: MarginRiskViewProps) {
  const [selectedSkus, setSelectedSkus] = useState<string[]>([]);
  
  // Mock data
  const risks = [
    { id: '1', name: 'Organic Bananas', code: 'FRT-BAN-001', base: 1.20, sell: 1.50, cost: 1.45, margin: 3.3, competitor: 1.48, status: 'Critical' },
    { id: '2', name: 'Whole Milk 2L', code: 'DAI-MIL-002', base: 3.50, sell: 3.80, cost: 3.60, margin: 5.2, competitor: 3.75, status: 'Warning' },
    { id: '3', name: 'Sourdough Bread', code: 'BAK-BRE-005', base: 4.00, sell: 4.50, cost: 4.20, margin: 6.6, competitor: 4.40, status: 'Warning' },
  ];

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedSkus(risks.map(r => r.id));
    } else {
      setSelectedSkus([]);
    }
  };

  const handleSelect = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedSkus([...selectedSkus, id]);
    } else {
      setSelectedSkus(selectedSkus.filter(s => s !== id));
    }
  };

  const handleSmartFix = () => {
    toast.success(`Smart recommendations applied to ${selectedSkus.length} SKUs`);
    setSelectedSkus([]);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[90vw] h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <AlertTriangle className="text-red-500" /> Margin Risk SKUs
          </DialogTitle>
          <DialogDescription>
            Identify and fix SKUs falling below minimum margin thresholds.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4 flex-1 overflow-hidden">
            {/* Filters */}
            <div className="flex flex-wrap gap-4 p-4 bg-slate-50 rounded-lg border">
                <Select>
                    <SelectTrigger className="w-[180px]"><SelectValue placeholder="Category" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="produce">Produce</SelectItem>
                        <SelectItem value="dairy">Dairy</SelectItem>
                        <SelectItem value="bakery">Bakery</SelectItem>
                    </SelectContent>
                </Select>
                 <Select>
                    <SelectTrigger className="w-[180px]"><SelectValue placeholder="Margin Bucket" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="critical">&lt; 5% (Critical)</SelectItem>
                        <SelectItem value="warning">5-10% (Warning)</SelectItem>
                    </SelectContent>
                </Select>
                 <Select>
                    <SelectTrigger className="w-[180px]"><SelectValue placeholder="Region" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Regions</SelectItem>
                        <SelectItem value="east">East Coast</SelectItem>
                    </SelectContent>
                </Select>
                
                <div className="ml-auto flex gap-2">
                    <Button variant="outline" size="sm">
                        <Download size={16} className="mr-2" /> Export
                    </Button>
                    <Button 
                        size="sm" 
                        className="bg-purple-600 hover:bg-purple-700"
                        disabled={selectedSkus.length === 0}
                        onClick={handleSmartFix}
                    >
                        <Wand2 size={16} className="mr-2" /> Smart Fix ({selectedSkus.length})
                    </Button>
                </div>
            </div>

            {/* Table */}
            <div className="border rounded-md overflow-auto flex-1">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[50px]">
                                <Checkbox 
                                    checked={selectedSkus.length === risks.length && risks.length > 0}
                                    onCheckedChange={handleSelectAll}
                                />
                            </TableHead>
                            <TableHead>SKU Details</TableHead>
                            <TableHead>Cost</TableHead>
                            <TableHead>Current Sell</TableHead>
                            <TableHead>Margin %</TableHead>
                            <TableHead>Competitor</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {risks.map((sku) => (
                            <TableRow key={sku.id}>
                                <TableCell>
                                    <Checkbox 
                                        checked={selectedSkus.includes(sku.id)}
                                        onCheckedChange={(c) => handleSelect(sku.id, c as boolean)}
                                    />
                                </TableCell>
                                <TableCell>
                                    <div>
                                        <p className="font-medium text-slate-900">{sku.name}</p>
                                        <p className="text-xs text-slate-500">{sku.code}</p>
                                    </div>
                                </TableCell>
                                <TableCell>${sku.cost.toFixed(2)}</TableCell>
                                <TableCell className="font-bold">${sku.sell.toFixed(2)}</TableCell>
                                <TableCell className={sku.margin < 5 ? "text-red-600 font-bold" : "text-amber-600 font-bold"}>
                                    {sku.margin.toFixed(1)}%
                                </TableCell>
                                <TableCell>${sku.competitor.toFixed(2)}</TableCell>
                                <TableCell>
                                    <Badge variant={sku.status === 'Critical' ? "destructive" : "secondary"}>
                                        {sku.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className="flex justify-end gap-2">
                                        <Button size="sm" variant="outline">Adjust</Button>
                                        <Button size="sm" variant="ghost" title="Mark Reviewed"><Check size={16} /></Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
