import React, { useState, useMemo } from 'react';
import { MapPin, Filter, X } from 'lucide-react';
import { Button } from "../../../../ui/button";
import { Zone, Store } from './types';
import { MOCK_ZONES, MOCK_STORES } from './mockData';
import { ZoneControls } from './ZoneControls';
import { MapArea } from './MapArea';
import { KPICards } from './KPICards';
import { ZoneDetailDrawer } from './ZoneDetailDrawer';
import { AddZoneWizard } from './AddZoneWizard';
import { ActiveZonesModal, StoreCoverageModal } from './GeofenceModals';
import { Switch } from "../../../../ui/switch";
import { Label } from "../../../../ui/label";

export function GeofenceTargeting() {
  const [zones, setZones] = useState<Zone[]>(MOCK_ZONES);
  const [stores, setStores] = useState<Store[]>(MOCK_STORES);
  
  // UI State
  const [selectedZone, setSelectedZone] = useState<Zone | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [isZoneListOpen, setIsZoneListOpen] = useState(false);
  const [isStoreCoverageOpen, setIsStoreCoverageOpen] = useState(false);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [showHeatmapPanel, setShowHeatmapPanel] = useState(false);

  // Actions
  const handleToggleVisibility = (id: string) => {
    setZones(zones.map(z => z.id === id ? { ...z, isVisible: !z.isVisible } : z));
  };

  const handleZoneClick = (zone: Zone) => {
    setSelectedZone(zone);
    setIsDrawerOpen(true);
  };

  const handleStoreClick = (store: Store) => {
    // For now just console log or basic alert, as tooltip is handled in MapArea
    console.log("Clicked store", store.name);
  };

  const handleAddZone = (newZone: Zone) => {
    setZones([...zones, newZone]);
    // Optionally focus on it
    setSelectedZone(newZone);
    setIsDrawerOpen(true);
  };

  const handleEditZone = (zone: Zone) => {
      // In a real app this would open the wizard with pre-filled data
      // For now we just open the drawer
      setSelectedZone(zone);
      setIsDrawerOpen(true);
  };

  const handleArchiveZone = (zone: Zone) => {
      if (confirm(`Are you sure you want to archive ${zone.name}?`)) {
          setZones(zones.filter(z => z.id !== zone.id));
          setIsDrawerOpen(false);
      }
  };

  const handleHeatmapToggle = () => {
      const newState = !showHeatmap;
      setShowHeatmap(newState);
      setShowHeatmapPanel(newState);
  };

  const kpiStats = useMemo(() => ({
    activeZones: zones.filter(z => z.status === 'Active').length,
    totalArea: zones.reduce((acc, z) => acc + (z.areaSqKm || 0), 0),
    storesFullyCovered: stores.filter(s => s.serviceStatus === 'Full').length,
    storesTotal: stores.length,
    topPromoZone: 'Downtown Core'
  }), [zones, stores]);

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col gap-6">
      {/* Header */}
      <div className="flex justify-between items-center shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-[#212121]">Geofence & Targeting</h1>
          <p className="text-[#757575] text-sm">Manage serviceable areas, exclusion zones, and location-based promotions</p>
        </div>
        <div className="flex items-center gap-4">
             <div className="flex items-center space-x-2 bg-white px-3 py-2 rounded-lg border border-gray-200">
                <Switch id="heatmap-mode" checked={showHeatmap} onCheckedChange={handleHeatmapToggle} />
                <Label htmlFor="heatmap-mode" className="text-sm font-medium">Promo Heatmap</Label>
             </div>
             <Button onClick={() => setIsWizardOpen(true)} className="bg-[#212121] hover:bg-black">
                <MapPin className="mr-2 h-4 w-4" /> Add Zone
            </Button>
        </div>
      </div>

      {/* Main Content: Map & Controls */}
      <div className="flex-1 min-h-0 bg-white rounded-xl border border-[#E0E0E0] shadow-sm relative overflow-hidden flex flex-col">
          {/* Map */}
          <div className="flex-1 relative">
             <MapArea 
                zones={zones} 
                stores={stores} 
                onZoneClick={handleZoneClick}
                onStoreClick={handleStoreClick}
                showHeatmap={showHeatmap}
             />
             
             {/* Map Controls Overlay */}
             <ZoneControls 
                zones={zones} 
                onToggleVisibility={handleToggleVisibility} 
                onZoneClick={handleZoneClick}
                onEditZone={handleEditZone}
                onArchiveZone={handleArchiveZone}
             />

             {/* Heatmap Panel Overlay */}
             {showHeatmapPanel && (
                 <div className="absolute top-4 right-4 w-80 bg-white rounded-lg shadow-xl border border-gray-200 p-4 animate-in slide-in-from-right-10">
                     <div className="flex justify-between items-start mb-4">
                         <div>
                            <h3 className="font-bold text-gray-900">Heatmap Details</h3>
                            <p className="text-xs text-gray-500">Last 30 Days • All Campaigns</p>
                         </div>
                         <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setShowHeatmapPanel(false)}>
                             <X className="h-4 w-4" />
                         </Button>
                     </div>
                     
                     <div className="space-y-4">
                         <div>
                             <div className="flex justify-between text-sm mb-1">
                                 <span>Downtown Core</span>
                                 <span className="font-bold text-green-600">$12.4k</span>
                             </div>
                             <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                 <div className="h-full bg-red-500 w-[85%]" />
                             </div>
                         </div>
                          <div>
                             <div className="flex justify-between text-sm mb-1">
                                 <span>West End</span>
                                 <span className="font-bold text-green-600">$8.2k</span>
                             </div>
                             <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                 <div className="h-full bg-orange-400 w-[65%]" />
                             </div>
                         </div>
                          <div>
                             <div className="flex justify-between text-sm mb-1">
                                 <span>North Hills</span>
                                 <span className="font-bold text-green-600">$3.1k</span>
                             </div>
                             <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                 <div className="h-full bg-yellow-400 w-[25%]" />
                             </div>
                         </div>

                         <div className="pt-4 border-t">
                            <h4 className="text-xs font-semibold text-gray-500 mb-2">METRIC</h4>
                            <div className="flex gap-2">
                                <Button size="sm" variant="secondary" className="h-7 text-xs">Revenue</Button>
                                <Button size="sm" variant="ghost" className="h-7 text-xs">Redemptions</Button>
                                <Button size="sm" variant="ghost" className="h-7 text-xs">Orders</Button>
                            </div>
                         </div>
                     </div>
                 </div>
             )}
          </div>
      </div>

      {/* KPI Cards */}
      <div className="shrink-0">
          <KPICards 
            stats={kpiStats} 
            onViewActiveZones={() => setIsZoneListOpen(true)}
            onViewStoresCovered={() => setIsStoreCoverageOpen(true)}
            onViewHeatmap={() => { setShowHeatmap(true); setShowHeatmapPanel(true); }}
          />
      </div>

      {/* Modals & Drawers */}
      <ZoneDetailDrawer 
        zone={selectedZone} 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
        onEdit={() => alert("Edit mode not implemented in this demo")}
        onArchive={handleArchiveZone}
      />

      <AddZoneWizard 
        isOpen={isWizardOpen} 
        onClose={() => setIsWizardOpen(false)} 
        onSave={handleAddZone}
        existingZones={zones}
      />

      <ActiveZonesModal 
        isOpen={isZoneListOpen} 
        onClose={() => setIsZoneListOpen(false)}
        zones={zones}
        onEditZone={handleEditZone}
        onViewOnMap={(zone) => { setIsZoneListOpen(false); handleZoneClick(zone); }}
      />

      <StoreCoverageModal 
        isOpen={isStoreCoverageOpen}
        onClose={() => setIsStoreCoverageOpen(false)}
        stores={stores}
      />
    </div>
  );
}
