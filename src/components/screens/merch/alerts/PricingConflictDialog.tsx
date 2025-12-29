import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Alert } from './types';
import { toast } from 'sonner@2.0.3';

interface PricingConflictDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onResolve: () => void;
  alert: Alert;
}

export function PricingConflictDialog({ isOpen, onClose, onResolve, alert }: PricingConflictDialogProps) {
  const [resolutionType, setResolutionType] = useState('adjust');
  const [marginAdjustment, setMarginAdjustment] = useState(10); // Dummy value for slider

  const handleConfirm = () => {
    toast.success("Pricing conflict resolved", {
      description: "Campaign parameters have been updated successfully."
    });
    onResolve();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Resolve Pricing Conflict</DialogTitle>
          <DialogDescription>
            Two campaigns are applying discounts to the same SKU simultaneously.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-4 my-4 p-4 bg-gray-50 rounded-lg">
          <div className="border p-3 rounded bg-white">
            <div className="font-semibold">Campaign A</div>
            <div className="text-sm text-gray-500">Summer Sale</div>
            <div className="text-sm font-medium text-red-600 mt-1">-20% Discount</div>
            <div className="text-xs text-gray-400 mt-2">Priority: High</div>
          </div>
          <div className="border p-3 rounded bg-white">
            <div className="font-semibold">Campaign B</div>
            <div className="text-sm text-gray-500">Dairy Promo</div>
            <div className="text-sm font-medium text-red-600 mt-1">-15% Discount</div>
            <div className="text-xs text-gray-400 mt-2">Priority: Medium</div>
          </div>
          <div className="col-span-2 text-center text-sm font-medium text-red-700 bg-red-100 p-2 rounded">
            Combined Impact: -35% (Below -30% margin threshold)
          </div>
        </div>

        <div className="space-y-4">
          <Label>Resolution Strategy</Label>
          <RadioGroup value={resolutionType} onValueChange={setResolutionType}>
            <div className="flex items-center space-x-2 border p-3 rounded hover:bg-gray-50 cursor-pointer">
              <RadioGroupItem value="keep_a" id="keep_a" />
              <Label htmlFor="keep_a" className="cursor-pointer flex-1">
                Keep only Campaign A
                <p className="text-xs text-gray-500 font-normal">Disables Campaign B for this SKU. Margin: +15%</p>
              </Label>
            </div>
            <div className="flex items-center space-x-2 border p-3 rounded hover:bg-gray-50 cursor-pointer">
              <RadioGroupItem value="keep_b" id="keep_b" />
              <Label htmlFor="keep_b" className="cursor-pointer flex-1">
                Keep only Campaign B
                <p className="text-xs text-gray-500 font-normal">Disables Campaign A for this SKU. Margin: +20%</p>
              </Label>
            </div>
            <div className="flex items-center space-x-2 border p-3 rounded hover:bg-gray-50 cursor-pointer">
              <RadioGroupItem value="adjust" id="adjust" />
              <Label htmlFor="adjust" className="cursor-pointer flex-1">
                Adjust Discount Values
                <p className="text-xs text-gray-500 font-normal">Manually set a combined cap.</p>
              </Label>
            </div>
          </RadioGroup>

          {resolutionType === 'adjust' && (
            <div className="space-y-3 p-4 border rounded-lg bg-gray-50">
              <div className="flex justify-between">
                <Label>Max Combined Discount</Label>
                <span className="text-sm font-bold">{marginAdjustment}%</span>
              </div>
              <Slider
                value={[marginAdjustment]}
                onValueChange={(vals) => setMarginAdjustment(vals[0])}
                max={35}
                min={5}
                step={1}
              />
              <p className="text-xs text-gray-500 text-right">Projected Margin: {40 - marginAdjustment}%</p>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleConfirm}>Apply Resolution</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
