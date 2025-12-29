import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Truck } from "lucide-react";

interface AllocateStockModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  alert: any;
}

export function AllocateStockModal({ open, onOpenChange, alert }: AllocateStockModalProps) {
  const [selectedSources, setSelectedSources] = useState<Record<string, boolean>>({ 'central': true });
  const [quantities, setQuantities] = useState<Record<string, number>>({ 'central': 50 });

  if (!alert) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Truck className="h-5 w-5" /> Allocate Stock
          </DialogTitle>
          <DialogDescription>
             Replenish <strong>{alert.sku}</strong> for <strong>{alert.location}</strong>
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 space-y-4">
             <div className="bg-red-50 p-3 rounded-md border border-red-100 text-sm flex justify-between items-center">
                <span className="text-red-800">Current Stock: <strong>12 units</strong></span>
                <span className="text-red-800">Safety Target: <strong>50 units</strong></span>
             </div>

             <div className="space-y-3">
                <Label>Select Source Location(s)</Label>
                <div className="border rounded-md overflow-hidden">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-gray-50">
                                <TableHead className="w-[30px]"></TableHead>
                                <TableHead>Source</TableHead>
                                <TableHead className="text-right">Avail.</TableHead>
                                <TableHead className="text-right w-[80px]">Qty</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            <TableRow>
                                <TableCell>
                                    <Checkbox 
                                        checked={selectedSources['central']} 
                                        onCheckedChange={(c) => setSelectedSources({...selectedSources, 'central': !!c})}
                                    />
                                </TableCell>
                                <TableCell className="font-medium">Central Warehouse</TableCell>
                                <TableCell className="text-right text-gray-500">2,400</TableCell>
                                <TableCell>
                                    <Input 
                                        className="h-7 w-16 text-right px-1" 
                                        value={quantities['central']} 
                                        onChange={(e) => setQuantities({...quantities, 'central': parseInt(e.target.value) || 0})}
                                        disabled={!selectedSources['central']}
                                    />
                                </TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>
                                    <Checkbox 
                                        checked={selectedSources['south']} 
                                        onCheckedChange={(c) => setSelectedSources({...selectedSources, 'south': !!c})}
                                    />
                                </TableCell>
                                <TableCell className="font-medium">South Hub</TableCell>
                                <TableCell className="text-right text-gray-500">450</TableCell>
                                <TableCell>
                                    <Input 
                                        className="h-7 w-16 text-right px-1" 
                                        value={quantities['south'] || ''} 
                                        onChange={(e) => setQuantities({...quantities, 'south': parseInt(e.target.value) || 0})}
                                        disabled={!selectedSources['south']}
                                    />
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </div>
             </div>

             <div className="flex justify-between items-center pt-2">
                <span className="text-sm font-medium text-gray-500">Total to Transfer:</span>
                <span className="text-lg font-bold text-[#7C3AED]">
                    {Object.keys(selectedSources).reduce((acc, key) => selectedSources[key] ? acc + (quantities[key] || 0) : acc, 0)} units
                </span>
             </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button className="bg-[#7C3AED] hover:bg-[#6D28D9]" onClick={() => onOpenChange(false)}>Confirm Transfer</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
