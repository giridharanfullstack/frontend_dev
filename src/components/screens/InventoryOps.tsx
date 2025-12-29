import React, { useState } from 'react';
import { 
  Search, Filter, AlertTriangle, ArrowUp, ArrowDown, Package, 
  LayoutGrid, List, Plus, Minus, History, BarChart3, 
  MapPin, AlertCircle, CheckCircle2, RefreshCw, Thermometer,
  Calendar, ChevronRight, X, FileText, Scan, Zap,
  MoreVertical, Pencil, Trash2, Tag, Box
} from 'lucide-react';
import { cn } from "../../lib/utils";
import { toast } from "sonner@2.0.3";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { PageHeader } from '../ui/page-header';
import { EmptyState, LoadingState, InlineNotification } from '../ui/ux-components';
import { DeleteConfirmation } from '../ui/confirmation-dialog';

export function InventoryOps() {
  const [activeTab, setActiveTab] = useState<'live' | 'stock' | 'adjust' | 'count'>('live');
  const [deleteDialog, setDeleteDialog] = useState({ open: false, id: '', name: '' });

  const handleDelete = (id: string, name: string) => {
    setDeleteDialog({ open: true, id, name });
  };

  const confirmDelete = () => {
    toast.success(`Removed ${deleteDialog.name} from inventory`);
    setDeleteDialog({ open: false, id: '', name: '' });
  };

  return (
    <div className="space-y-6">
      {/* Page Header with Breadcrumbs */}
      <PageHeader
        title="Inventory Management"
        subtitle="Real-time stock tracking, shelf mapping, and cycle counts."
        actions={
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#E0E0E0] rounded-lg text-sm font-bold text-[#616161] hover:bg-[#F5F5F5]">
              <History size={16} /> Audit Log
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#212121] text-white rounded-lg text-sm font-bold hover:bg-[#333] shadow-md">
              <Scan size={16} /> Scan Item
            </button>
          </div>
        }
      />

      {/* Navigation Tabs */}
      <div className="flex items-center gap-1 border-b border-[#E0E0E0] overflow-x-auto">
        <TabButton id="live" label="Live Shelf View" icon={LayoutGrid} active={activeTab} onClick={setActiveTab} />
        <TabButton id="stock" label="Stock Levels" icon={Package} active={activeTab} onClick={setActiveTab} />
        <TabButton id="adjust" label="Adjustments" icon={RefreshCw} active={activeTab} onClick={setActiveTab} />
        <TabButton id="count" label="Cycle Count" icon={BarChart3} active={activeTab} onClick={setActiveTab} />
      </div>

      {/* Tab Content */}
      <div className="min-h-[600px]">
        {activeTab === 'live' && <LiveShelfView />}
        {activeTab === 'stock' && <StockLevels onDelete={handleDelete} />}
        {activeTab === 'adjust' && <InventoryAdjustments />}
        {activeTab === 'count' && <CycleCount />}
      </div>

      {/* Delete Confirmation Dialog */}
      <DeleteConfirmation
        open={deleteDialog.open}
        onOpenChange={(open) => setDeleteDialog({ ...deleteDialog, open })}
        itemName={deleteDialog.name}
        onConfirm={confirmDelete}
      />
    </div>
  );
}

function TabButton({ id, label, icon: Icon, active, onClick }: any) {
  return (
    <button
      onClick={() => onClick(id)}
      className={cn(
        "flex items-center gap-2 px-5 py-3 text-sm font-bold transition-all border-b-2 whitespace-nowrap",
        active === id 
          ? "border-[#1677FF] text-[#1677FF] bg-[#F0F7FF]" 
          : "border-transparent text-[#616161] hover:text-[#212121] hover:bg-[#F5F5F5]"
      )}
    >
      <Icon size={16} />
      {label}
    </button>
  );
}

// --- Sub-Components ---

function LiveShelfView() {
  const aisles = ['A', 'B', 'C', 'D', 'E', 'F'];
  
  return (
    <div className="space-y-6">
      {/* Alerts Bar */}
      <div className="flex gap-4 overflow-x-auto pb-2">
        <div className="flex items-center gap-2 px-4 py-2 bg-[#FEF2F2] border border-[#FECACA] rounded-lg text-[#B91C1C] text-sm font-bold">
           <AlertTriangle size={16} /> 3 Empty Shelves
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-[#FFF7ED] border border-[#FFEDD5] rounded-lg text-[#C2410C] text-sm font-bold">
           <MapPin size={16} /> 5 Misplaced Items
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-[#FEFCE8] border border-[#FEF08A] rounded-lg text-[#A16207] text-sm font-bold">
           <AlertCircle size={16} /> 2 Damaged Goods Reports
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 h-[600px]">
        {/* Map Visualization */}
        <div className="col-span-12 lg:col-span-8 bg-white border border-[#E0E0E0] rounded-xl shadow-sm flex flex-col">
          <div className="p-4 border-b border-[#E0E0E0] flex justify-between items-center bg-[#FAFAFA]">
             <h3 className="font-bold text-[#212121]">Store Map: Zone 1 (Ambient)</h3>
             <div className="flex items-center gap-2 text-xs">
                <span className="flex items-center gap-1"><div className="w-3 h-3 bg-[#E6F7FF] border border-[#91CAFF] rounded-sm"/> Normal</span>
                <span className="flex items-center gap-1"><div className="w-3 h-3 bg-[#FEE2E2] border border-[#FCA5A5] rounded-sm"/> Empty/Critical</span>
                <span className="flex items-center gap-1"><div className="w-3 h-3 bg-[#FEF3C7] border border-[#FCD34D] rounded-sm"/> Misplaced</span>
             </div>
          </div>
          <div className="flex-1 p-6 bg-[#F5F5F5] overflow-y-auto">
             <div className="grid grid-cols-3 gap-6">
               {aisles.map(aisle => (
                 <div key={aisle} className="flex flex-col gap-2">
                    <div className="text-center font-bold text-[#757575] mb-1">Aisle {aisle}</div>
                    {[1, 2, 3, 4, 5].map(shelf => {
                       const isCritical = (aisle === 'B' && shelf === 2) || (aisle === 'D' && shelf === 4);
                       const isMisplaced = (aisle === 'A' && shelf === 3);
                       
                       return (
                         <div 
                           key={shelf} 
                           className={cn(
                             "h-16 rounded-lg border-2 flex items-center justify-center relative cursor-pointer hover:shadow-md transition-all group",
                             isCritical ? "bg-[#FEF2F2] border-[#FCA5A5]" : 
                             isMisplaced ? "bg-[#FFFBEB] border-[#FCD34D]" : "bg-white border-[#E0E0E0]"
                           )}
                         >
                            <span className="text-xs font-mono font-bold text-[#9E9E9E] absolute top-1 left-1">{aisle}-{shelf}</span>
                            
                            {/* Hover Tooltip */}
                            <div className="opacity-0 group-hover:opacity-100 absolute z-10 bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-[#212121] text-white p-3 rounded-lg shadow-xl pointer-events-none transition-opacity">
                               <div className="text-xs font-bold mb-1">{aisle}-{shelf} Contents:</div>
                               <div className="text-xs mb-1">Items: <span className="text-[#4ADE80]">Various</span></div>
                               {isCritical && <div className="text-xs text-[#EF4444] font-bold"><AlertTriangle size={10} className="inline"/> Critical Low Stock</div>}
                               {isMisplaced && <div className="text-xs text-[#FACC15] font-bold"><MapPin size={10} className="inline"/> Unknown Item Detected</div>}
                            </div>

                            {isCritical && <AlertTriangle size={20} className="text-[#EF4444]" />}
                            {isMisplaced && <MapPin size={20} className="text-[#D97706]" />}
                         </div>
                       )
                    })}
                 </div>
               ))}
             </div>
          </div>
        </div>

        {/* Selected Shelf Details */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
           <div className="bg-white p-5 rounded-xl border border-[#E0E0E0] shadow-sm flex-1">
              <div className="flex justify-between items-start mb-4">
                 <div>
                    <h3 className="text-lg font-bold text-[#212121]">Shelf B-02</h3>
                    <p className="text-sm text-[#757575]">Bakery Section</p>
                 </div>
                 <span className="px-2 py-1 bg-[#FEE2E2] text-[#EF4444] rounded text-xs font-bold uppercase">Critical</span>
              </div>
              
              <div className="space-y-4">
                 <div className="p-3 border border-[#E0E0E0] rounded-lg bg-[#FAFAFA]">
                    <div className="text-xs text-[#757575] uppercase font-bold mb-2">Assigned SKUs</div>
                    <div className="flex items-center justify-between mb-2">
                       <span className="text-sm font-medium">Sourdough Bread</span>
                       <span className="text-sm font-bold text-[#EF4444]">0 Stock</span>
                    </div>
                    <div className="flex items-center justify-between">
                       <span className="text-sm font-medium">Bagels (6pk)</span>
                       <span className="text-sm font-bold text-[#212121]">12 Stock</span>
                    </div>
                 </div>

                 <div className="p-3 border border-[#FCD34D] bg-[#FFFBEB] rounded-lg">
                    <div className="flex items-center gap-2 mb-1 text-[#B45309] font-bold text-sm">
                       <AlertTriangle size={16} /> Issue Detected
                    </div>
                    <p className="text-xs text-[#92400E]">
                       Physical count mismatch. Expected 5, found 0.
                    </p>
                    <button 
                      onClick={() => toast.success("Restock task created for Shelf B-02 (Sourdough Bread)")}
                      className="mt-2 w-full py-1.5 bg-white border border-[#FCD34D] text-[#B45309] text-xs font-bold rounded hover:bg-[#FFF7ED]"
                    >
                       Create Restock Task
                    </button>
                 </div>

                 <div className="p-3 border border-[#E0E0E0] rounded-lg bg-white">
                    <div className="text-xs text-[#757575] uppercase font-bold mb-2">Recent Activity</div>
                    <div className="space-y-2">
                       <div className="flex justify-between text-xs">
                          <span className="text-[#616161]">Picked 2x Sourdough</span>
                          <span className="text-[#9E9E9E]">10m ago</span>
                       </div>
                       <div className="flex justify-between text-xs">
                          <span className="text-[#616161]">Stock Check (Mike R.)</span>
                          <span className="text-[#9E9E9E]">25m ago</span>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

function StockLevels({ onDelete }: { onDelete: (id: string, name: string) => void }) {
  const stockData = [
    { id: 'SKU-1001', name: 'Organic Bananas', category: 'Produce', stock: 142, status: 'Fast Mover', trend: 'up' },
    { id: 'SKU-1002', name: 'Whole Milk 1L', category: 'Dairy', stock: 12, status: 'Near Expiry', trend: 'down' },
    { id: 'SKU-1003', name: 'Avocados (Large)', category: 'Produce', stock: 0, status: 'Out of Stock', trend: 'stable' },
    { id: 'SKU-1004', name: 'Sourdough Bread', category: 'Bakery', stock: 5, status: 'Slow Mover', trend: 'down' },
    { id: 'SKU-1005', name: 'Greek Yogurt', category: 'Dairy', stock: 85, status: 'Fast Mover', trend: 'up' },
    { id: 'SKU-1006', name: 'Canned Beans', category: 'Pantry', stock: 240, status: 'Overstocked', trend: 'stable' },
  ];

  const handleUpdateStock = (item: any) => {
    toast.success(`Updating stock level for ${item.name}`);
  };

  const handleEditDetails = (item: any) => {
    toast.info(`Editing details for ${item.name}`);
  };

  const handleChangeStatus = (item: any, status: string) => {
    toast.success(`Changed status of ${item.name} to ${status}`);
  };

  const handleDeleteItem = (item: any) => {
    onDelete(item.id, item.name);
  };

  return (
    <div className="space-y-6">
       {/* Filters */}
       <div className="flex flex-wrap items-center gap-3 bg-white p-4 rounded-xl border border-[#E0E0E0] shadow-sm">
          <div className="relative flex-1 min-w-[200px]">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9E9E9E]" size={16} />
             <input 
               type="text" 
               placeholder="Search SKU..." 
               className="w-full pl-9 pr-4 py-2 text-sm border border-[#E0E0E0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1677FF]" 
             />
          </div>
          <div className="flex gap-2">
             <select className="px-3 py-2 text-sm border border-[#E0E0E0] rounded-lg bg-[#F9FAFB] font-medium text-[#616161]">
                <option>All Categories</option>
                <option>Produce</option>
                <option>Dairy</option>
                <option>Bakery</option>
             </select>
             <select className="px-3 py-2 text-sm border border-[#E0E0E0] rounded-lg bg-[#F9FAFB] font-medium text-[#616161]">
                <option>Status: All</option>
                <option>Fast Movers</option>
                <option>Slow Movers</option>
                <option>Out of Stock</option>
                <option>Near Expiry</option>
             </select>
          </div>
       </div>

       <div className="bg-white border border-[#E0E0E0] rounded-xl shadow-sm overflow-hidden">
          <table className="w-full text-left text-sm">
             <thead className="bg-[#FAFAFA] text-[#757575] border-b border-[#E0E0E0]">
                <tr>
                   <th className="px-6 py-4 font-medium">Product</th>
                   <th className="px-6 py-4 font-medium">Category</th>
                   <th className="px-6 py-4 font-medium">Stock Level</th>
                   <th className="px-6 py-4 font-medium">Velocity</th>
                   <th className="px-6 py-4 font-medium">Status Tag</th>
                   <th className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
             </thead>
             <tbody className="divide-y divide-[#F0F0F0]">
                {stockData.map(item => (
                   <tr key={item.id} className="hover:bg-[#F8F8F8] transition-colors">
                      <td className="px-6 py-4">
                         <div className="font-bold text-[#212121]">{item.name}</div>
                         <div className="text-xs text-[#9E9E9E]">{item.id}</div>
                      </td>
                      <td className="px-6 py-4 text-[#616161]">{item.category}</td>
                      <td className="px-6 py-4">
                         <div className="font-bold text-[#212121]">{item.stock}</div>
                      </td>
                      <td className="px-6 py-4">
                         {item.trend === 'up' && <span className="text-[#22C55E] flex items-center gap-1 font-bold text-xs"><Zap size={12}/> High</span>}
                         {item.trend === 'down' && <span className="text-[#EF4444] flex items-center gap-1 font-bold text-xs"><ArrowDown size={12}/> Low</span>}
                         {item.trend === 'stable' && <span className="text-[#616161] flex items-center gap-1 font-bold text-xs">Stable</span>}
                      </td>
                      <td className="px-6 py-4">
                         <span className={cn(
                           "px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wide",
                           item.status === 'Fast Mover' ? "bg-[#DCFCE7] text-[#16A34A]" :
                           item.status === 'Slow Mover' ? "bg-[#F3E8FF] text-[#7E22CE]" :
                           item.status === 'Out of Stock' ? "bg-[#FEE2E2] text-[#EF4444]" :
                           item.status === 'Near Expiry' ? "bg-[#FEF3C7] text-[#D97706]" :
                           "bg-[#E0E7FF] text-[#4338CA]"
                         )}>
                            {item.status}
                         </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                         <DropdownMenu>
                           <DropdownMenuTrigger asChild>
                             <button className="text-[#1677FF] font-bold text-xs hover:underline flex items-center justify-end gap-1 ml-auto">
                               Manage
                               <MoreVertical size={14} />
                             </button>
                           </DropdownMenuTrigger>
                           <DropdownMenuContent align="end" className="w-48">
                             <DropdownMenuLabel>Manage Item</DropdownMenuLabel>
                             <DropdownMenuSeparator />
                             <DropdownMenuItem onClick={() => handleUpdateStock(item)}>
                               <Box className="mr-2 h-4 w-4" /> Update Stock
                             </DropdownMenuItem>
                             <DropdownMenuItem onClick={() => handleEditDetails(item)}>
                               <Pencil className="mr-2 h-4 w-4" /> Edit Details
                             </DropdownMenuItem>
                             <DropdownMenuItem>
                               <Tag className="mr-2 h-4 w-4" /> Change Status
                             </DropdownMenuItem>
                             <DropdownMenuSeparator />
                             <DropdownMenuItem 
                               className="text-red-600 focus:text-red-600 focus:bg-red-50"
                               onClick={() => handleDeleteItem(item)}
                             >
                               <Trash2 className="mr-2 h-4 w-4" /> Remove Item
                             </DropdownMenuItem>
                           </DropdownMenuContent>
                         </DropdownMenu>
                      </td>
                   </tr>
                ))}
             </tbody>
          </table>
       </div>
    </div>
  );
}

function InventoryAdjustments() {
  const [mode, setMode] = useState<'add' | 'remove' | 'damage'>('add');

  return (
    <div className="grid grid-cols-12 gap-6">
       <div className="col-span-12 md:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-xl border border-[#E0E0E0] shadow-sm">
             <h3 className="text-lg font-bold text-[#212121] mb-6">Quick Adjustment</h3>
             
             <div className="flex gap-2 mb-6">
                <button 
                   onClick={() => setMode('add')}
                   className={cn("flex-1 py-2 rounded-lg text-sm font-bold border transition-colors", mode === 'add' ? "bg-[#DCFCE7] border-[#86EFAC] text-[#15803D]" : "bg-white border-[#E0E0E0] text-[#616161]")}
                >
                   + Add Stock
                </button>
                <button 
                   onClick={() => setMode('remove')}
                   className={cn("flex-1 py-2 rounded-lg text-sm font-bold border transition-colors", mode === 'remove' ? "bg-[#FEE2E2] border-[#FCA5A5] text-[#B91C1C]" : "bg-white border-[#E0E0E0] text-[#616161]")}
                >
                   - Remove
                </button>
                <button 
                   onClick={() => setMode('damage')}
                   className={cn("flex-1 py-2 rounded-lg text-sm font-bold border transition-colors", mode === 'damage' ? "bg-[#FFF7ED] border-[#FDBA74] text-[#C2410C]" : "bg-white border-[#E0E0E0] text-[#616161]")}
                >
                   Damaged
                </button>
             </div>

             <div className="space-y-4">
                <div>
                   <label className="block text-xs font-bold text-[#616161] mb-1">SKU / Product Name</label>
                   <div className="relative">
                      <Scan className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9E9E9E]" size={16} />
                      <input type="text" placeholder="Scan or type SKU..." className="w-full p-2 border border-[#E0E0E0] rounded-lg text-sm" />
                   </div>
                </div>
                <div>
                   <label className="block text-xs font-bold text-[#616161] mb-1">Quantity</label>
                   <input type="number" placeholder="0" className="w-full p-2 border border-[#E0E0E0] rounded-lg text-sm" />
                </div>
                <div>
                   <label className="block text-xs font-bold text-[#616161] mb-1">Reason Code</label>
                   <select className="w-full p-2 border border-[#E0E0E0] rounded-lg text-sm bg-white">
                      <option>Restock</option>
                      <option>Return</option>
                      <option>Inventory Audit</option>
                   </select>
                </div>
                
                <button className={cn(
                  "w-full py-3 rounded-lg text-white font-bold mt-4 shadow-md transition-colors",
                  mode === 'add' ? "bg-[#22C55E] hover:bg-[#16A34A]" : 
                  mode === 'remove' ? "bg-[#EF4444] hover:bg-[#DC2626]" : "bg-[#F97316] hover:bg-[#EA580C]"
                )}>
                   Confirm Adjustment
                </button>
             </div>
          </div>
       </div>

       <div className="col-span-12 md:col-span-7">
          <div className="bg-white rounded-xl border border-[#E0E0E0] shadow-sm overflow-hidden flex flex-col h-full">
             <div className="p-4 border-b border-[#E0E0E0] bg-[#FAFAFA]">
                <h3 className="font-bold text-[#212121]">Adjustment History (Audit Trail)</h3>
             </div>
             <div className="flex-1 overflow-y-auto">
                <table className="w-full text-left text-sm">
                   <thead className="bg-[#FAFAFA] text-[#757575] border-b border-[#E0E0E0] sticky top-0">
                      <tr>
                         <th className="px-4 py-3 font-medium">Time</th>
                         <th className="px-4 py-3 font-medium">SKU</th>
                         <th className="px-4 py-3 font-medium">Action</th>
                         <th className="px-4 py-3 font-medium">User</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-[#F0F0F0]">
                      {[
                        { time: '10:42 AM', sku: 'SKU-1002', action: 'remove', qty: 2, user: 'Mike R.', reason: 'Damaged' },
                        { time: '09:15 AM', sku: 'SKU-1005', action: 'add', qty: 40, user: 'Sarah L.', reason: 'Restock' },
                        { time: '08:30 AM', sku: 'SKU-9921', action: 'adjust', qty: -1, user: 'Admin', reason: 'Audit' },
                        { time: 'Yesterday', sku: 'SKU-3321', action: 'add', qty: 120, user: 'System', reason: 'PO Receive' },
                      ].map((log, i) => (
                         <tr key={i} className="hover:bg-[#F9FAFB]">
                            <td className="px-4 py-3 text-[#616161]">{log.time}</td>
                            <td className="px-4 py-3 font-medium">{log.sku}</td>
                            <td className="px-4 py-3">
                               <span className={cn(
                                 "text-xs font-bold px-2 py-0.5 rounded uppercase",
                                 log.action === 'add' ? "bg-[#F0FDF4] text-[#16A34A]" : 
                                 log.action === 'remove' ? "bg-[#FEE2E2] text-[#EF4444]" : "bg-[#F3F4F6] text-[#4B5563]"
                               )}>
                                  {log.action === 'add' ? '+' : ''}{log.qty} ({log.reason})
                               </span>
                            </td>
                            <td className="px-4 py-3 text-[#616161]">{log.user}</td>
                         </tr>
                      ))}
                   </tbody>
                </table>
             </div>
          </div>
       </div>
    </div>
  );
}

function CycleCount() {
  return (
    <div className="space-y-6">
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-[#E0E0E0] shadow-sm">
             <div className="flex justify-between items-start mb-4">
                <div>
                   <h4 className="text-[#757575] font-bold uppercase text-xs tracking-wider">Daily Count Progress</h4>
                   <h2 className="text-3xl font-bold text-[#212121] mt-1">82%</h2>
                </div>
                <div className="p-2 bg-[#F0FDF4] text-[#16A34A] rounded-lg">
                   <CheckCircle2 size={24} />
                </div>
             </div>
             <div className="w-full bg-[#F5F5F5] h-2 rounded-full overflow-hidden mb-2">
                <div className="bg-[#16A34A] w-[82%] h-full rounded-full" />
             </div>
             <p className="text-xs text-[#616161]">420/512 items counted today</p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-[#E0E0E0] shadow-sm">
             <div className="flex justify-between items-start mb-4">
                <div>
                   <h4 className="text-[#757575] font-bold uppercase text-xs tracking-wider">Accuracy Rate</h4>
                   <h2 className="text-3xl font-bold text-[#212121] mt-1">98.5%</h2>
                </div>
                <div className="p-2 bg-[#F0F9FF] text-[#1677FF] rounded-lg">
                   <TargetIcon size={24} />
                </div>
             </div>
             <div className="w-full bg-[#F5F5F5] h-2 rounded-full overflow-hidden mb-2">
                <div className="bg-[#1677FF] w-[98.5%] h-full rounded-full" />
             </div>
             <p className="text-xs text-[#616161]">Target: 99.0%</p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-[#E0E0E0] shadow-sm">
             <div className="flex justify-between items-start mb-4">
                <div>
                   <h4 className="text-[#757575] font-bold uppercase text-xs tracking-wider">Variance Value</h4>
                   <h2 className="text-3xl font-bold text-[#EF4444] mt-1">-₹240</h2>
                </div>
                <div className="p-2 bg-[#FEF2F2] text-[#EF4444] rounded-lg">
                   <AlertTriangle size={24} />
                </div>
             </div>
             <p className="text-xs text-[#616161] mt-4">12 items missing, 4 extra found</p>
          </div>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-[#E0E0E0] shadow-sm p-6">
             <h3 className="font-bold text-[#212121] mb-4">Inaccuracy Heatmap</h3>
             <div className="aspect-video bg-[#FAFAFA] rounded-lg border border-[#E0E0E0] relative flex items-center justify-center p-4">
                {/* Mock Heatmap Grid */}
                <div className="grid grid-cols-6 grid-rows-4 gap-1 w-full h-full">
                   {[...Array(24)].map((_, i) => {
                      // Simulate some hotspots
                      const isHot = [5, 12, 18].includes(i);
                      const isWarm = [4, 11, 19].includes(i);
                      return (
                        <div 
                          key={i} 
                          className={cn(
                            "rounded flex items-center justify-center text-[10px] font-bold text-white/50 hover:opacity-80 transition-opacity cursor-pointer",
                            isHot ? "bg-[#EF4444]" : isWarm ? "bg-[#F59E0B]" : "bg-[#22C55E]"
                          )}
                        >
                           {isHot ? 'High' : ''}
                        </div>
                      )
                   })}
                </div>
             </div>
             <div className="flex items-center gap-4 mt-4 text-xs">
                <div className="flex items-center gap-1"><div className="w-3 h-3 bg-[#EF4444] rounded"/> High Variance</div>
                <div className="flex items-center gap-1"><div className="w-3 h-3 bg-[#F59E0B] rounded"/> Medium Variance</div>
                <div className="flex items-center gap-1"><div className="w-3 h-3 bg-[#22C55E] rounded"/> Accurate</div>
             </div>
          </div>

          <div className="bg-white rounded-xl border border-[#E0E0E0] shadow-sm flex flex-col">
             <div className="p-4 border-b border-[#E0E0E0] flex justify-between items-center">
                <h3 className="font-bold text-[#212121]">Variance Report</h3>
                <button className="text-[#1677FF] text-xs font-bold hover:underline">Download PDF</button>
             </div>
             <div className="flex-1 overflow-y-auto">
                <table className="w-full text-left text-sm">
                   <thead className="bg-[#FAFAFA] text-[#757575] border-b border-[#E0E0E0]">
                      <tr>
                         <th className="px-4 py-2 font-medium">SKU</th>
                         <th className="px-4 py-2 font-medium">Expected</th>
                         <th className="px-4 py-2 font-medium">Counted</th>
                         <th className="px-4 py-2 font-medium">Diff</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-[#F0F0F0]">
                      {[
                        { sku: 'SKU-9921', exp: 45, act: 42, diff: -3 },
                        { sku: 'SKU-1002', exp: 12, act: 12, diff: 0 },
                        { sku: 'SKU-3822', exp: 100, act: 105, diff: +5 },
                        { sku: 'SKU-4481', exp: 8, act: 0, diff: -8 },
                      ].map((row, i) => (
                         <tr key={i} className="hover:bg-[#F9FAFB]">
                            <td className="px-4 py-2 font-medium text-[#212121]">{row.sku}</td>
                            <td className="px-4 py-2 text-[#616161]">{row.exp}</td>
                            <td className="px-4 py-2 text-[#616161]">{row.act}</td>
                            <td className={cn(
                              "px-4 py-2 font-bold",
                              row.diff < 0 ? "text-[#EF4444]" : row.diff > 0 ? "text-[#D97706]" : "text-[#22C55E]"
                            )}>
                               {row.diff > 0 ? '+' : ''}{row.diff}
                            </td>
                         </tr>
                      ))}
                   </tbody>
                </table>
             </div>
          </div>
       </div>
    </div>
  );
}

function TargetIcon({ size }: { size: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}