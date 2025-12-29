import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { CalendarIcon, ChevronRight, Check, AlertCircle, Upload, Search, X } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

interface CampaignWizardProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const STEPS = [
  { id: 'basics', label: 'Basic Details' },
  { id: 'time', label: 'Time & Scope' },
  { id: 'skus', label: 'Target SKUs' },
  { id: 'pricing', label: 'Pricing & Rules' },
  { id: 'eligibility', label: 'Eligibility' },
  { id: 'approval', label: 'Approval' },
  { id: 'review', label: 'Review' },
];

export function CampaignWizard({ open, onOpenChange }: CampaignWizardProps) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    description: '',
    owner: 'Alice L.',
    startDate: new Date(),
    endDate: new Date(),
    region: 'North America',
    zones: [] as string[],
    skus: [] as string[],
    discountType: 'percentage',
    discountValue: '',
    minOrderValue: '',
    approvers: ['Pricing Manager', 'Regional Head']
  });

  const handleNext = () => {
    if (step < STEPS.length - 1) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const renderStepContent = () => {
    switch (step) {
      case 0: // Basic Details
        return (
          <div className="space-y-4 py-4">
            <div className="grid w-full gap-2">
              <Label htmlFor="name">Campaign Name</Label>
              <Input 
                id="name" 
                placeholder="e.g., Summer Sale 2024" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="grid w-full gap-2">
              <Label htmlFor="type">Campaign Type</Label>
              <Select 
                value={formData.type} 
                onValueChange={(val) => setFormData({...formData, type: val})}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="discount">Discount</SelectItem>
                  <SelectItem value="bundle">Bundle</SelectItem>
                  <SelectItem value="flash">Flash Sale</SelectItem>
                  <SelectItem value="loyalty">Loyalty Boost</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid w-full gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea 
                id="description" 
                placeholder="Internal notes about this campaign..."
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
              />
            </div>
            <div className="grid w-full gap-2">
              <Label htmlFor="owner">Owner</Label>
              <Input id="owner" value={formData.owner} disabled />
            </div>
          </div>
        );
      
      case 1: // Time & Scope
        return (
          <div className="space-y-6 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Start Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.startDate ? format(formData.startDate, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={formData.startDate}
                      onSelect={(date) => date && setFormData({...formData, startDate: date})}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="space-y-2">
                <Label>End Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.endDate ? format(formData.endDate, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={formData.endDate}
                      onSelect={(date) => date && setFormData({...formData, endDate: date})}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            <div className="space-y-2">
                <Label>Target Region</Label>
                <Select 
                    value={formData.region} 
                    onValueChange={(val) => setFormData({...formData, region: val})}
                >
                    <SelectTrigger>
                        <SelectValue placeholder="Select region" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="North America">North America</SelectItem>
                        <SelectItem value="Europe">Europe</SelectItem>
                        <SelectItem value="APAC">APAC</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-md flex gap-3 items-start">
                <AlertCircle className="h-5 w-5 text-yellow-600 shrink-0 mt-0.5" />
                <div>
                    <h4 className="text-sm font-semibold text-yellow-800">Conflict Warning</h4>
                    <p className="text-xs text-yellow-700 mt-1">
                        Campaign overlaps with "Spring Clearance" in North East Zone for similar categories.
                    </p>
                </div>
            </div>
          </div>
        );

      case 2: // Target SKUs
        return (
          <div className="space-y-4 py-4">
            <div className="flex items-center space-x-2">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                <Input className="pl-9" placeholder="Search SKUs or Categories..." />
              </div>
              <Button variant="outline" size="icon">
                <Upload className="h-4 w-4" />
              </Button>
            </div>

            <div className="border rounded-md">
                <div className="p-3 bg-gray-50 border-b font-medium text-xs text-gray-500">Selected SKUs</div>
                <ScrollArea className="h-[200px] p-2">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-md group">
                            <div className="flex items-center gap-3">
                                <div className="h-8 w-8 bg-gray-200 rounded-md" />
                                <div>
                                    <p className="text-sm font-medium">Premium Cola 2L</p>
                                    <p className="text-xs text-gray-500">Bev-00{i}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="text-right text-xs">
                                    <p>Stock: 2.4k</p>
                                    <p className="text-gray-500">Fcst: 500/day</p>
                                </div>
                                <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100">
                                    <X className="h-3 w-3" />
                                </Button>
                            </div>
                        </div>
                    ))}
                </ScrollArea>
            </div>
          </div>
        );

        case 3: // Pricing
            return (
                <div className="space-y-6 py-4">
                     <RadioGroup 
                        value={formData.discountType}
                        onValueChange={(val) => setFormData({...formData, discountType: val})}
                        className="grid grid-cols-2 gap-4"
                     >
                        <div>
                            <RadioGroupItem value="flat" id="flat" className="peer sr-only" />
                            <Label
                                htmlFor="flat"
                                className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                            >
                                <span className="text-lg font-bold">$ Flat</span>
                                <span className="text-xs text-muted-foreground mt-1">Fixed Amount Off</span>
                            </Label>
                        </div>
                        <div>
                            <RadioGroupItem value="percentage" id="percentage" className="peer sr-only" />
                            <Label
                                htmlFor="percentage"
                                className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                            >
                                <span className="text-lg font-bold">% Percent</span>
                                <span className="text-xs text-muted-foreground mt-1">Percentage Off</span>
                            </Label>
                        </div>
                        <div>
                            <RadioGroupItem value="bogo" id="bogo" className="peer sr-only" />
                            <Label
                                htmlFor="bogo"
                                className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                            >
                                <span className="text-lg font-bold">BOGO</span>
                                <span className="text-xs text-muted-foreground mt-1">Buy X Get Y</span>
                            </Label>
                        </div>
                        <div>
                            <RadioGroupItem value="tiered" id="tiered" className="peer sr-only" />
                            <Label
                                htmlFor="tiered"
                                className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                            >
                                <span className="text-lg font-bold">Tiered</span>
                                <span className="text-xs text-muted-foreground mt-1">Volume Discounts</span>
                            </Label>
                        </div>
                     </RadioGroup>

                     <div className="space-y-2">
                        <Label>Discount Value</Label>
                        <div className="relative">
                            <Input 
                                type="number" 
                                placeholder="20" 
                                value={formData.discountValue}
                                onChange={(e) => setFormData({...formData, discountValue: e.target.value})}
                                className="pl-8"
                            />
                            <span className="absolute left-3 top-2.5 text-gray-500 font-bold">
                                {formData.discountType === 'flat' ? '$' : '%'}
                            </span>
                        </div>
                     </div>

                     <div className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="text-sm font-semibold text-blue-900 mb-2">Preview</h4>
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-blue-700">Premium Cola 2L</span>
                            <div className="flex items-center gap-2">
                                <span className="text-gray-400 line-through">$2.50</span>
                                <ChevronRight className="h-3 w-3 text-gray-400" />
                                <span className="font-bold text-blue-900">$2.00</span>
                            </div>
                        </div>
                     </div>
                </div>
            )

        case 6: // Review
            return (
                <div className="space-y-6 py-4">
                    <div className="bg-gray-50 p-4 rounded-lg space-y-4">
                        <div className="flex justify-between">
                            <span className="text-sm text-gray-500">Campaign Name</span>
                            <span className="text-sm font-medium">{formData.name || 'Untitled'}</span>
                        </div>
                         <div className="flex justify-between">
                            <span className="text-sm text-gray-500">Type</span>
                            <span className="text-sm font-medium capitalize">{formData.type || '-'}</span>
                        </div>
                         <div className="flex justify-between">
                            <span className="text-sm text-gray-500">Duration</span>
                            <span className="text-sm font-medium">14 Days</span>
                        </div>
                         <div className="flex justify-between">
                            <span className="text-sm text-gray-500">Target SKUs</span>
                            <span className="text-sm font-medium">3 SKUs</span>
                        </div>
                         <div className="flex justify-between">
                            <span className="text-sm text-gray-500">Discount</span>
                            <span className="text-sm font-medium">{formData.discountValue}% Off</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        <div className="p-3 border rounded-lg text-center">
                            <p className="text-xs text-gray-500 mb-1">Proj. Uplift</p>
                            <p className="text-lg font-bold text-green-600">+12%</p>
                        </div>
                        <div className="p-3 border rounded-lg text-center">
                            <p className="text-xs text-gray-500 mb-1">Margin Impact</p>
                            <p className="text-lg font-bold text-orange-600">-5.2%</p>
                        </div>
                        <div className="p-3 border rounded-lg text-center">
                            <p className="text-xs text-gray-500 mb-1">Breakeven</p>
                            <p className="text-lg font-bold text-gray-900">Day 4</p>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label>Approval Chain</Label>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                             <Badge variant="outline" className="bg-gray-100">Pricing Manager</Badge>
                             <ChevronRight className="h-4 w-4" />
                             <Badge variant="outline" className="bg-gray-100">Regional Head</Badge>
                        </div>
                    </div>
                </div>
            );
        
      default:
        return <div className="py-12 text-center text-gray-500">Step content under construction</div>;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl h-[90vh] flex flex-col p-0 gap-0">
        <DialogHeader className="p-6 pb-2">
          <DialogTitle>Launch Campaign</DialogTitle>
          <DialogDescription>
            Create a new promotion campaign by following the steps below.
          </DialogDescription>
        </DialogHeader>

        {/* Progress Steps */}
        <div className="px-6 py-4 bg-gray-50/50 border-b">
            <div className="flex justify-between relative">
                {/* Connector Line */}
                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -z-10 -translate-y-1/2" />
                
                {STEPS.map((s, i) => {
                    const isActive = i === step;
                    const isCompleted = i < step;

                    return (
                        <div key={s.id} className="flex flex-col items-center gap-2 bg-white px-2 z-10">
                            <div className={cn(
                                "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors border-2",
                                isActive ? "border-[#7C3AED] bg-[#7C3AED] text-white" : 
                                isCompleted ? "border-[#7C3AED] bg-white text-[#7C3AED]" : 
                                "border-gray-200 bg-white text-gray-400"
                            )}>
                                {isCompleted ? <Check className="h-4 w-4" /> : i + 1}
                            </div>
                            <span className={cn(
                                "text-[10px] font-medium uppercase tracking-wide",
                                isActive ? "text-[#7C3AED]" : "text-gray-400"
                            )}>{s.label}</span>
                        </div>
                    );
                })}
            </div>
        </div>

        <ScrollArea className="flex-1 p-6">
            {renderStepContent()}
        </ScrollArea>

        <DialogFooter className="p-6 border-t bg-gray-50/50">
            <Button variant="outline" onClick={handleBack} disabled={step === 0}>
                Back
            </Button>
            {step === STEPS.length - 1 ? (
                <div className="flex gap-2">
                    <Button variant="outline">Save as Draft</Button>
                    <Button className="bg-[#7C3AED] hover:bg-[#6D28D9]" onClick={() => onOpenChange(false)}>
                        Submit for Approval
                    </Button>
                </div>
            ) : (
                <Button className="bg-[#7C3AED] hover:bg-[#6D28D9]" onClick={handleNext}>
                    Next Step
                </Button>
            )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
