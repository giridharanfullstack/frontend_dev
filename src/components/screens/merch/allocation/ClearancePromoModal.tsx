import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Megaphone } from "lucide-react";

interface ClearancePromoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  alert: any;
}

export function ClearancePromoModal({ open, onOpenChange, alert }: ClearancePromoModalProps) {
  if (!alert) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Megaphone className="h-5 w-5" /> Create Clearance Promo
          </DialogTitle>
          <DialogDescription>
             Clear expiring stock for <strong>{alert.sku}</strong> (Batch #{alert.batch})
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 space-y-4">
             <div className="space-y-2">
                <Label>Campaign Name</Label>
                <Input defaultValue={`Clearance: ${alert.sku}`} />
             </div>
             <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <Label>Discount %</Label>
                    <Input type="number" defaultValue="50" />
                 </div>
                 <div className="space-y-2">
                    <Label>Duration (Days)</Label>
                    <Input type="number" defaultValue="3" />
                 </div>
             </div>
             <div className="p-3 bg-yellow-50 text-yellow-800 rounded-md text-sm border border-yellow-100">
                <p><strong>Recommendation:</strong> Run for 3 days at 50% off to clear 400 units before expiry.</p>
             </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button className="bg-[#7C3AED] hover:bg-[#6D28D9]" onClick={() => onOpenChange(false)}>Launch Campaign</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
