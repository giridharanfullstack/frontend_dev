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
import { Textarea } from "../../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../ui/select";
import { CollectionType, Region } from './types';
import { Check, ChevronRight, Upload, Calendar as CalendarIcon } from 'lucide-react';

interface CreateCollectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
}

const STEPS = [
  'Basics',
  'Add SKUs',
  'Media',
  'Visibility',
  'Review'
];

export function CreateCollectionModal({ isOpen, onClose, onSubmit }: CreateCollectionModalProps) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    name: '',
    description: '',
    type: 'Seasonal' as CollectionType,
    region: 'North America' as Region,
    skus: [] as string[],
    media: null,
    status: 'Draft'
  });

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
          <DialogTitle>Create New Collection</DialogTitle>
          <DialogDescription className="sr-only">
            Create a new collection by following the steps.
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
                        <Label>Collection Name</Label>
                        <Input 
                            placeholder="e.g. Summer Essentials" 
                            value={data.name} 
                            onChange={(e) => setData({...data, name: e.target.value})} 
                        />
                    </div>
                    <div className="space-y-2">
                        <Label>Description</Label>
                        <Textarea 
                            placeholder="Describe this collection..." 
                            value={data.description} 
                            onChange={(e) => setData({...data, description: e.target.value})}
                        />
                    </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Type</Label>
                            <Select 
                                value={data.type} 
                                onValueChange={(val: CollectionType) => setData({...data, type: val})}
                            >
                                <SelectTrigger><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Seasonal">Seasonal</SelectItem>
                                    <SelectItem value="Thematic">Thematic</SelectItem>
                                    <SelectItem value="Bundle/Combo">Bundle/Combo</SelectItem>
                                    <SelectItem value="Brand">Brand</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label>Region Scope</Label>
                            <Select 
                                value={data.region} 
                                onValueChange={(val: Region) => setData({...data, region: val})}
                            >
                                <SelectTrigger><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="North America">North America</SelectItem>
                                    <SelectItem value="Europe (West)">Europe (West)</SelectItem>
                                    <SelectItem value="APAC">APAC</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </div>
            )}

            {step === 1 && (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300 text-center py-8">
                    <div className="p-8 border-2 border-dashed border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                        <p className="text-sm font-medium text-gray-900">Click to Select SKUs</p>
                        <p className="text-xs text-gray-500">Opens the SKU picker (Mock)</p>
                    </div>
                    <p className="text-xs text-gray-400">0 SKUs selected</p>
                </div>
            )}
            
            {step === 2 && (
                 <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                     <div className="h-40 bg-gray-50 border-2 border-dashed border-gray-200 rounded-lg flex flex-col items-center justify-center text-gray-400">
                        <Upload size={24} className="mb-2" />
                        <span className="text-sm">Upload Cover Image</span>
                     </div>
                 </div>
            )}

            {step === 3 && (
                 <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                      <div className="space-y-2">
                            <Label>Status</Label>
                            <Select 
                                value={data.status} 
                                onValueChange={(val: string) => setData({...data, status: val as any})}
                            >
                                <SelectTrigger><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Draft">Draft</SelectItem>
                                    <SelectItem value="Live">Live</SelectItem>
                                    <SelectItem value="Scheduled">Scheduled</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label>Schedule Start (Optional)</Label>
                            <div className="relative">
                                <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                <Input className="pl-9" placeholder="Select date..." />
                            </div>
                        </div>
                 </div>
            )}

             {step === 4 && (
                 <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                     <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                        <h4 className="font-bold text-gray-900">{data.name || 'Untitled Collection'}</h4>
                        <p className="text-sm text-gray-600">{data.description || 'No description provided'}</p>
                        <div className="flex gap-2 text-xs">
                             <span className="px-2 py-1 bg-white border rounded">{data.type}</span>
                             <span className="px-2 py-1 bg-white border rounded">{data.region}</span>
                             <span className="px-2 py-1 bg-white border rounded">{data.status}</span>
                        </div>
                     </div>
                     <p className="text-sm text-gray-500 text-center">Ready to create?</p>
                 </div>
            )}
        </div>

        <DialogFooter className="flex justify-between sm:justify-between w-full">
            <Button variant="outline" onClick={handleBack} disabled={step === 0}>
                Back
            </Button>
            <Button onClick={handleNext} className="bg-[#7C3AED] hover:bg-[#6D28D9]">
                {step === STEPS.length - 1 ? 'Create Collection' : (
                    <>Next <ChevronRight size={16} className="ml-1" /></>
                )}
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
