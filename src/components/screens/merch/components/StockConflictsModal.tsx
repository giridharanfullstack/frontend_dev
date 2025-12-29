import React from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription
} from "../../../ui/dialog";
import { Button } from "../../../ui/button";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "../../../ui/table";
import { Badge } from "../../../ui/badge";
import { AlertTriangle, ArrowRightLeft, Pause, Percent } from "lucide-react";

interface StockConflictsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function StockConflictsModal({ isOpen, onClose }: StockConflictsModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[900px]">
        <DialogHeader>
          <div className="flex items-center gap-3">
             <div className="bg-red-100 p-2 rounded-full">
                <AlertTriangle className="text-red-600" size={24} />
             </div>
             <div>
                <DialogTitle className="text-xl font-bold">Stock vs Promo Conflicts</DialogTitle>
                <DialogDescription>
                    Detected inventory risks for active and upcoming promotions.
                </DialogDescription>
             </div>
          </div>
        </DialogHeader>

        <div className="border rounded-lg overflow-hidden mt-2">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead>SKU</TableHead>
                <TableHead>Campaign</TableHead>
                <TableHead>Store/Region</TableHead>
                <TableHead className="text-right">Stock On-hand</TableHead>
                <TableHead className="text-right">Forecast</TableHead>
                <TableHead>Risk Level</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { sku: "Sparkling Water Lemon 12pk", campaign: "Summer Bundle", region: "North East", stock: 120, forecast: 450, risk: "High" },
                { sku: "Org. Avocados 3pk", campaign: "Flash Sale", region: "West Coast", stock: 45, forecast: 120, risk: "Critical" },
                { sku: "Prem. Coffee Beans", campaign: "Loyalty Bonus", region: "All Regions", stock: 500, forecast: 550, risk: "Medium" },
              ].map((item, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium text-xs">{item.sku}</TableCell>
                  <TableCell className="text-xs">{item.campaign}</TableCell>
                  <TableCell className="text-xs">{item.region}</TableCell>
                  <TableCell className="text-right text-xs font-mono">{item.stock}</TableCell>
                  <TableCell className="text-right text-xs font-mono">{item.forecast}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`
                        ${item.risk === 'Critical' ? 'bg-red-100 text-red-800 border-red-200' : 
                          item.risk === 'High' ? 'bg-orange-100 text-orange-800 border-orange-200' : 
                          'bg-yellow-100 text-yellow-800 border-yellow-200'}
                    `}>
                        {item.risk}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-red-600" title="Pause Promo">
                            <Pause size={14} />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-blue-600" title="Reduce Discount">
                            <Percent size={14} />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-green-600" title="Reallocate Stock">
                            <ArrowRightLeft size={14} />
                        </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        
        <div className="bg-yellow-50 border border-yellow-100 rounded-lg p-3 text-xs text-yellow-800 flex items-start gap-2">
            <AlertTriangle size={14} className="mt-0.5" />
            <p><strong>Recommendation:</strong> For critical risks, pause the promotion immediately or initiate an emergency stock transfer from nearby warehouses.</p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
