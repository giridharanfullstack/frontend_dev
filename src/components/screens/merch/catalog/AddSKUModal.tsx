import React, { useState } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter,
  DialogDescription
} from "../../../ui/dialog";
import { Button } from "../../../ui/button";
import { Input } from "../../../ui/input";
import { Label } from "../../../ui/label";
import { ChevronRight, Upload, Check } from 'lucide-react';

interface AddSKUModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
}

const STEPS = [
  'Basics',
  'Attributes',
  'Pricing',
  'Media',
  'Visibility'
];

export function AddSKUModal({ isOpen, onClose, onSubmit }: AddSKUModalProps) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<any>({});

  const handleNext = () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      onSubmit(data);
      onClose();
      setStep(0);
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[600px] min-h-[500px] flex flex-col">
        <DialogHeader>
          <DialogTitle>Add New SKU</DialogTitle>
          <DialogDescription className="sr-only">
            Add a new SKU to the catalog by following the steps.
          </DialogDescription>
           {/* Progress Bar */}
           <div className="flex items-center gap-1 mt-4">
             {STEPS.map((s, i) => (
                <div key={i} className="flex-1 h-1 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full ${i <= step ? 'bg-[#7C3AED]' : 'bg-transparent'} transition-all`} />
                </div>
             ))}
          </div>
          <div className="text-xs text-[#757575] font-medium mt-1">Step {step + 1}: {STEPS[step]}</div>
        </DialogHeader>

        <div className="flex-1 py-4">
             {step === 0 && (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                    <div className="space-y-2">
                        <Label>SKU Code</Label>
                        <Input placeholder="e.g. FRT-AVO-002" onChange={e => setData({...data, code: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                        <Label>Product Name</Label>
                        <Input placeholder="e.g. Organic Avocados" onChange={e => setData({...data, name: e.target.value})} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Category</Label>
                            <Input placeholder="Select category..." />
                        </div>
                        <div className="space-y-2">
                            <Label>Brand</Label>
                            <Input placeholder="Select brand..." />
                        </div>
                    </div>
                </div>
             )}

             {step === 1 && (
                 <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                     <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Pack Size</Label>
                            <Input placeholder="e.g. 2pk" />
                        </div>
                        <div className="space-y-2">
                            <Label>Weight/Volume</Label>
                            <Input placeholder="e.g. 500g" />
                        </div>
                    </div>
                 </div>
             )}

             {step === 2 && (
                 <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Base Price ($)</Label>
                            <Input type="number" placeholder="0.00" />
                        </div>
                        <div className="space-y-2">
                            <Label>Initial Stock</Label>
                            <Input type="number" placeholder="0" />
                        </div>
                    </div>
                 </div>
             )}
             
             {step === 3 && (
                 <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                     <div className="h-40 bg-gray-50 border-2 border-dashed border-gray-200 rounded-lg flex flex-col items-center justify-center text-gray-400">
                        <Upload size={24} className="mb-2" />
                        <span className="text-sm">Upload Product Images</span>
                     </div>
                 </div>
             )}

             {step === 4 && (
                 <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300 text-center pt-8">
                     <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                         <Check className="text-green-600" size={32} />
                     </div>
                     <h4 className="font-bold text-lg text-gray-900">Ready to Add SKU</h4>
                     <p className="text-gray-500">Review details before submitting.</p>
                 </div>
             )}
        </div>

        <DialogFooter>
            <Button variant="outline" onClick={handleBack} disabled={step === 0}>Back</Button>
            <Button onClick={handleNext} className="bg-[#7C3AED] hover:bg-[#6D28D9]">
                {step === STEPS.length - 1 ? 'Add SKU' : (
                    <>Next <ChevronRight size={16} className="ml-1" /></>
                )}
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
