import React, { useState } from 'react';
import { PageHeader } from '../../ui/page-header';
import { toast } from 'sonner@2.0.3';
import { Plus, Map, Navigation, MapPin } from 'lucide-react';

export function GeofenceTargeting() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Geofence Targeting"
        subtitle="Location-based product availability"
        actions={
          <button 
            onClick={() => toast.info('Create geofence')}
            className="px-4 py-2 bg-[#16A34A] text-white font-medium rounded-lg hover:bg-[#15803D] flex items-center gap-2"
          >
            <Plus size={16} />
            Create Zone
          </button>
        }
      />
      <div className="bg-white rounded-xl border border-[#E0E0E0] shadow-sm overflow-hidden h-[500px] relative flex items-center justify-center bg-gray-100">
          <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/-74.006,40.7128,12,0/1000x500@2x?access_token=pk.eyJ1IjoiZXhhbXBsZSIsImEiOiJja2xsYnF4bmMwMm5yMnBwN3R3bTJ4a2s5In0.example')] bg-cover bg-center opacity-50 flex flex-col items-center justify-center">
              <Map size={48} className="text-gray-400 mb-2" />
              <p className="text-gray-500 font-medium">Interactive Map View Placeholder</p>
          </div>
          
          {/* Overlay Controls */}
          <div className="absolute top-4 left-4 bg-white p-4 rounded-lg shadow-lg border border-[#E0E0E0] w-64">
              <h3 className="font-bold text-[#212121] mb-3 text-sm">Zone Controls</h3>
              <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2">
                          <span className="w-3 h-3 rounded-full bg-green-500"></span>
                          Downtown Core
                      </span>
                      <input type="checkbox" checked readOnly className="accent-[#7C3AED]" />
                  </div>
                  <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2">
                          <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                          West End
                      </span>
                      <input type="checkbox" checked readOnly className="accent-[#7C3AED]" />
                  </div>
                  <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2">
                          <span className="w-3 h-3 rounded-full bg-red-500"></span>
                          Exclusion Zone A
                      </span>
                      <input type="checkbox" checked readOnly className="accent-[#7C3AED]" />
                  </div>
              </div>
          </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm">
              <h3 className="font-bold text-[#212121] mb-2 flex items-center gap-2">
                  <Navigation size={18} className="text-[#7C3AED]" /> Active Zones
              </h3>
              <p className="text-3xl font-bold text-[#212121]">12</p>
              <p className="text-xs text-[#757575]">covering 45 sq km</p>
          </div>
           <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm">
              <h3 className="font-bold text-[#212121] mb-2 flex items-center gap-2">
                  <MapPin size={18} className="text-green-600" /> Stores Covered
              </h3>
              <p className="text-3xl font-bold text-[#212121]">8</p>
              <p className="text-xs text-[#757575]">fully serviceable</p>
          </div>
           <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm">
              <h3 className="font-bold text-[#212121] mb-2 flex items-center gap-2">
                  <Map size={18} className="text-blue-600" /> Promo Heatmap
              </h3>
              <p className="text-sm text-[#757575] mb-2">High redemption in Downtown Core.</p>
              <button className="text-xs font-bold text-[#7C3AED] hover:underline">View Heatmap Details</button>
          </div>
      </div>
    </div>
  );
}