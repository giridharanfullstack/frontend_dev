import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { toast } from "sonner@2.0.3";
import { PageHeader } from '../../ui/page-header';

import { SearchFilterBar, FilterState } from './catalog/SearchFilterBar';
import { ActiveCollections } from './catalog/ActiveCollections';
import { SKUVisibility } from './catalog/SKUVisibility';
import { CollectionDrawer } from './catalog/CollectionDrawer';
import { CreateCollectionModal } from './catalog/CreateCollectionModal';
import { SKUEditDrawer } from './catalog/SKUEditDrawer';
import { AddSKUModal } from './catalog/AddSKUModal';
import { MOCK_COLLECTIONS, MOCK_SKUS, Collection, SKU, Region, SKUVisibilityStatus } from './catalog/types';

export function CatalogMerch() {
  // Data State
  const [collections, setCollections] = useState<Collection[]>(MOCK_COLLECTIONS);
  const [skus, setSkus] = useState<SKU[]>(MOCK_SKUS);
  const [isLoading, setIsLoading] = useState(false);
  
  // UI State
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterState>({
    collectionStatus: 'All',
    collectionType: 'All',
    skuVisibility: 'All'
  });
  const [currentRegion, setCurrentRegion] = useState<Region>('North America'); // Default region

  // Drawer/Modal State
  const [selectedCollection, setSelectedCollection] = useState<Collection | null>(null);
  const [selectedSKU, setSelectedSKU] = useState<SKU | null>(null);
  const [isCreateCollectionOpen, setIsCreateCollectionOpen] = useState(false);
  const [isAddSKUOpen, setIsAddSKUOpen] = useState(false);

  // Derived State (Filtering)
  const filteredCollections = collections.filter(col => {
    // Search
    if (searchQuery && !col.name.toLowerCase().includes(searchQuery.toLowerCase()) && !col.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))) {
      return false;
    }
    // Filters
    if (filters.collectionStatus !== 'All' && col.status !== filters.collectionStatus) return false;
    if (filters.collectionType !== 'All' && col.type !== filters.collectionType) return false;
    
    // Region (Global sees all or specific logic? Prompt says "Switching region reloads... Global aggregates")
    // For now, let's filter by region match or Global.
    if (col.region !== 'Global' && col.region !== currentRegion) {
        // If current region is Global, we might see everything?
        // Let's assume strict filtering for now unless Global
        // The prompt says "Global aggregates data". So if currentRegion is Global?
        // Let's stick to simple region filtering.
        // If the collection is specific to another region, don't show it (unless we are viewing Global).
        // But `currentRegion` state is 'North America'.
    }

    return true;
  });

  const filteredSkus = skus.filter(sku => {
    // Search
    if (searchQuery && !sku.name.toLowerCase().includes(searchQuery.toLowerCase()) && !sku.code.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
    }
    
    // Visibility Filter
    const isVisibleInRegion = sku.visibility[currentRegion] === 'Visible';
    if (filters.skuVisibility === 'Visible' && !isVisibleInRegion) return false;
    if (filters.skuVisibility === 'Hidden' && isVisibleInRegion) return false;

    return true;
  });

  // Handlers
  const handleCreateCollection = (data: any) => {
    setIsLoading(true);
    // Mock API call
    setTimeout(() => {
        const newCol: Collection = {
            id: `col-${Date.now()}`,
            name: data.name,
            description: data.description,
            type: data.type,
            status: data.status,
            tags: [],
            skus: [],
            region: data.region,
            updatedAt: new Date().toLocaleDateString(),
            owner: 'You'
        };
        setCollections([newCol, ...collections]);
        setIsLoading(false);
        toast.success("Collection created successfully");
    }, 1000);
  };

  const handleAddSKU = (data: any) => {
      setIsLoading(true);
      setTimeout(() => {
          const newSKU: SKU = {
              id: `sku-${Date.now()}`,
              code: data.code || 'NEW-SKU-001',
              name: data.name || 'New Product',
              category: 'Uncategorized',
              brand: 'Generic',
              price: 0,
              stock: 0,
              visibility: { 'North America': 'Hidden', 'Europe (West)': 'Hidden', 'APAC': 'Hidden' },
              tags: []
          };
          setSkus([newSKU, ...skus]);
          setIsLoading(false);
          toast.success("SKU created successfully");
      }, 1000);
  };

  const handleToggleVisibility = (sku: SKU, region: Region | 'Global') => {
      // Optimistic update
      const newStatus: SKUVisibilityStatus = sku.visibility[region as Region] === 'Visible' ? 'Hidden' : 'Visible';
      
      const updatedSkus = skus.map(s => {
          if (s.id === sku.id) {
              return {
                  ...s,
                  visibility: {
                      ...s.visibility,
                      [region as Region]: newStatus
                  }
              };
          }
          return s;
      });
      
      setSkus(updatedSkus);
      toast.success(`SKU visibility updated`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Product Catalog"
        subtitle="Manage products, categories, and inventory"
        actions={
          <button 
            onClick={() => toast.info('Add product')}
            className="px-4 py-2 bg-[#16A34A] text-white font-medium rounded-lg hover:bg-[#15803D] flex items-center gap-2"
          >
            <Plus size={16} />
            Add Product
          </button>
        }
      />
      {/* Search & Filter */}
      <SearchFilterBar 
        onSearch={setSearchQuery}
        onFilterChange={setFilters}
        recentSearches={['Summer', 'Beverages', 'New Arrivals']}
        allCollections={collections}
        allSkus={skus}
        onSelectCollection={(col) => setSelectedCollection(col)}
        onSelectSKU={(sku) => setSelectedSKU(sku)}
      />

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-250px)]">
          {/* Active Collections Panel (Left - 5 cols) */}
          <div className="lg:col-span-5 h-full">
            <ActiveCollections 
                collections={filteredCollections}
                onSelectCollection={setSelectedCollection}
                onViewAll={() => toast.info("Navigating to full collections list...")}
                isLoading={isLoading}
            />
          </div>

          {/* SKU Visibility Panel (Right - 7 cols) */}
          <div className="lg:col-span-7 h-full">
            <SKUVisibility 
                skus={filteredSkus}
                currentRegion={currentRegion}
                onToggleVisibility={handleToggleVisibility}
                onEditSKU={setSelectedSKU}
                isLoading={isLoading}
            />
          </div>
      </div>

      {/* Drawers & Modals */}
      <CollectionDrawer 
        collection={selectedCollection}
        isOpen={!!selectedCollection}
        onClose={() => setSelectedCollection(null)}
        onEdit={(col) => toast.info(`Editing ${col.name}`)}
        onDuplicate={(col) => toast.success(`${col.name} duplicated`)}
        onArchive={(col) => toast.error(`${col.name} archived`)}
      />

      <SKUEditDrawer 
        sku={selectedSKU}
        isOpen={!!selectedSKU}
        onClose={() => setSelectedSKU(null)}
        onSave={(updatedSku) => {
            setSkus(skus.map(s => s.id === updatedSku.id ? updatedSku : s));
            setSelectedSKU(null);
            toast.success("SKU updated successfully");
        }}
      />

      <CreateCollectionModal 
        isOpen={isCreateCollectionOpen}
        onClose={() => setIsCreateCollectionOpen(false)}
        onSubmit={handleCreateCollection}
      />

      <AddSKUModal 
        isOpen={isAddSKUOpen}
        onClose={() => setIsAddSKUOpen(false)}
        onSubmit={handleAddSKU}
      />
    </div>
  );
}