import React, { useState, useEffect } from 'react';
import { 
  Globe, Power, Clock, Users, Package, TrendingUp, AlertTriangle,
  Activity, PauseCircle, PlayCircle, Download, BarChart3, RefreshCw,
  AlertOctagon, ShoppingBag, Zap, Bell, Map, Thermometer,
  Maximize2, ArrowRight, CheckCircle, Phone, Send, MessageSquare,
  Settings, Sun, CloudRain, Wind, CloudSnow
} from 'lucide-react';
import { PageHeader } from '../../ui/page-header';
import { toast } from 'sonner@2.0.3';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Zone,
  Incident,
  Exception,
  LiveMetrics,
  fetchLiveMetrics,
  fetchZones,
  fetchIncidents,
  fetchExceptions,
  resolveException
} from './citywideControlApi';
import { ZoneDetailModal } from './modals/ZoneDetailModal';
import { IncidentDetailModal } from './modals/IncidentDetailModal';
import { SurgeControlModal } from './modals/SurgeControlModal';
import { DispatchEngineModal } from './modals/DispatchEngineModal';
import { AnalyticsModal } from './modals/AnalyticsModal';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface QuickAction {
  id: string;
  label: string;
  icon: any;
  action: () => void;
  variant: 'default' | 'destructive' | 'outline';
}

export function CitywideControl() {
  const [metrics, setMetrics] = useState<LiveMetrics | null>(null);
  const [zones, setZones] = useState<Zone[]>([]);
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [exceptions, setExceptions] = useState<Exception[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  
  // Feature states
  const [weatherMode, setWeatherMode] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [fullscreenZone, setFullscreenZone] = useState<Zone | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [zoneFilter, setZoneFilter] = useState<string>('all');
  const [incidentFilter, setIncidentFilter] = useState<string>('all');
  
  // Modal states
  const [selectedZoneId, setSelectedZoneId] = useState<string | null>(null);
  const [selectedIncidentId, setSelectedIncidentId] = useState<string | null>(null);
  const [selectedExceptionId, setSelectedExceptionId] = useState<string | null>(null);
  const [showSurgeControl, setShowSurgeControl] = useState(false);
  const [showDispatchEngine, setShowDispatchEngine] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [showEmergencyDialog, setShowEmergencyDialog] = useState(false);
  const [emergencyAction, setEmergencyAction] = useState<string>('');

  // Weather simulation
  const [weatherCondition, setWeatherCondition] = useState<'clear' | 'rain' | 'storm' | 'snow'>('clear');

  useEffect(() => {
    loadAllData();
    
    if (autoRefresh) {
      const interval = setInterval(() => {
        loadAllData();
      }, 3000); // Refresh every 3 seconds
      
      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  const loadAllData = async () => {
    try {
      const [metricsData, zonesData, incidentsData, exceptionsData] = await Promise.all([
        fetchLiveMetrics(),
        fetchZones(),
        fetchIncidents(),
        fetchExceptions()
      ]);
      
      setMetrics(metricsData);
      setZones(zonesData);
      setIncidents(incidentsData);
      setExceptions(exceptionsData);
      setLoading(false);
    } catch (error) {
      console.error('Failed to load data:', error);
      toast.error('Failed to load control room data');
      setLoading(false);
    }
  };

  const handleResolveException = async (exceptionId: string, action: string) => {
    try {
      await resolveException(exceptionId);
      toast.success('Exception resolved successfully');
      loadAllData();
    } catch (error) {
      toast.error('Failed to resolve exception');
    }
  };

  const handleEmergencyAction = (action: string) => {
    setEmergencyAction(action);
    setShowEmergencyDialog(true);
  };

  const confirmEmergencyAction = () => {
    toast.success(`Emergency action "${emergencyAction}" executed`);
    setShowEmergencyDialog(false);
    loadAllData();
  };

  const handleBroadcastMessage = () => {
    const message = prompt('Enter broadcast message to all zones:');
    if (message) {
      toast.success(`Broadcast sent: "${message}"`);
    }
  };

  const handleWeatherToggle = () => {
    const newMode = !weatherMode;
    setWeatherMode(newMode);
    if (newMode) {
      toast.info('Weather overlay activated');
    }
  };

  const exportData = () => {
    const timestamp = new Date().toISOString();
    const data = {
      metrics,
      zones,
      incidents,
      exceptions,
      exportedAt: timestamp
    };
    
    const csv = `Control Room Export - ${timestamp}\n\n` +
      `Total Orders: ${metrics?.totalOrders || 0}\n` +
      `Active Riders: ${metrics?.activeRiders || 0}\n` +
      `Active Zones: ${zones.filter(z => z.status !== 'offline').length}\n` +
      `Critical Incidents: ${incidents.filter(i => i.severity === 'critical').length}\n`;
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `control-room-${timestamp}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    toast.success('Control room data exported');
  };

  const quickActions: QuickAction[] = [
    {
      id: 'surge',
      label: 'Surge Control',
      icon: Power,
      action: () => setShowSurgeControl(true),
      variant: 'default'
    },
    {
      id: 'dispatch',
      label: 'Dispatch Engine',
      icon: Settings,
      action: () => setShowDispatchEngine(true),
      variant: 'default'
    },
    {
      id: 'broadcast',
      label: 'Broadcast',
      icon: Send,
      action: handleBroadcastMessage,
      variant: 'outline'
    },
    {
      id: 'emergency',
      label: 'Emergency Stop',
      icon: AlertTriangle,
      action: () => handleEmergencyAction('Emergency Stop All Operations'),
      variant: 'destructive'
    }
  ];

  const getZoneStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'bg-rose-500';
      case 'warning': return 'bg-amber-500';
      case 'surge': return 'bg-orange-500';
      case 'offline': return 'bg-gray-500';
      default: return 'bg-emerald-500';
    }
  };

  const getZoneStatusGradient = (status: string) => {
    switch (status) {
      case 'critical': return 'from-rose-100 to-rose-200 border-rose-300';
      case 'warning': return 'from-amber-100 to-amber-200 border-amber-300';
      case 'surge': return 'from-orange-100 to-orange-200 border-orange-300';
      case 'offline': return 'from-gray-100 to-gray-200 border-gray-300';
      default: return 'from-emerald-100 to-emerald-200 border-emerald-300';
    }
  };

  const getIncidentSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-rose-600 bg-rose-50';
      case 'warning': return 'text-amber-600 bg-amber-50';
      default: return 'text-emerald-600 bg-emerald-50';
    }
  };

  const getExceptionTypeColor = (type: string) => {
    switch (type) {
      case 'rto_risk':
      case 'payment_failed':
        return 'bg-rose-100 text-rose-700 border-rose-300';
      case 'pickup_delay':
      case 'delivery_delay':
        return 'bg-amber-100 text-amber-700 border-amber-300';
      default:
        return 'bg-orange-100 text-orange-700 border-orange-300';
    }
  };

  const formatTimeAgo = (timestamp: string) => {
    const now = Date.now();
    const past = new Date(timestamp).getTime();
    const diffSeconds = Math.floor((now - past) / 1000);
    
    if (diffSeconds < 60) return `${diffSeconds}s ago`;
    const diffMinutes = Math.floor(diffSeconds / 60);
    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    const diffHours = Math.floor(diffMinutes / 60);
    return `${diffHours}h ago`;
  };

  const getWeatherIcon = () => {
    switch (weatherCondition) {
      case 'clear': return Sun;
      case 'rain': return CloudRain;
      case 'storm': return Wind;
      case 'snow': return CloudSnow;
      default: return Sun;
    }
  };

  const WeatherIcon = getWeatherIcon();

  const filteredZones = zones.filter(zone => {
    const matchesSearch = zone?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ?? true;
    const matchesFilter = zoneFilter === 'all' || zone?.status === zoneFilter;
    return matchesSearch && matchesFilter;
  });

  const filteredIncidents = incidents.filter(incident => {
    const matchesFilter = incidentFilter === 'all' || incident?.severity === incidentFilter;
    return matchesFilter;
  });

  const criticalExceptions = exceptions.filter(e => 
    e.type === 'rto_risk' || e.type === 'payment_failed'
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title={
          <div className="flex items-center gap-3">
            Citywide Control Room
            {autoRefresh && (
              <span className="flex items-center gap-1.5 text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">
                <Activity size={12} className="animate-pulse" />
                Live
              </span>
            )}
          </div>
        }
        subtitle={
          <div className="flex items-center gap-2">
            Real-time operations monitoring and incident management
            {weatherMode && (
              <span className="flex items-center gap-1 text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">
                <WeatherIcon size={12} />
                {weatherCondition}
              </span>
            )}
          </div>
        }
        actions={
          <div className="flex gap-2 flex-wrap">
          <Button 
            variant={autoRefresh ? "default" : "outline"}
            size="sm"
            onClick={() => setAutoRefresh(!autoRefresh)}
          >
            {autoRefresh ? <PauseCircle size={16} /> : <PlayCircle size={16} />}
            <span className="ml-2">{autoRefresh ? 'Pause' : 'Resume'}</span>
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={handleWeatherToggle}
          >
            <WeatherIcon size={16} className="mr-2" />
            Weather
          </Button>
          <Button variant="outline" size="sm" onClick={exportData}>
            <Download size={16} className="mr-2" />
            Export
          </Button>
          <Button variant="outline" size="sm" onClick={() => setShowAnalytics(true)}>
            <BarChart3 size={16} className="mr-2" />
            Analytics
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={loadAllData}
            disabled={loading}
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          </Button>
          </div>
        }
      />

      {/* Critical Alerts Banner */}
      {criticalExceptions.length > 0 && (
        <div className="bg-rose-50 border-l-4 border-rose-500 p-4 rounded-lg">
          <div className="flex items-start gap-3">
            <AlertOctagon size={20} className="text-rose-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="font-bold text-rose-900">Critical Exceptions Detected</h3>
              <p className="text-sm text-rose-700 mt-1">
                {criticalExceptions.length} order{criticalExceptions.length > 1 ? 's' : ''} require immediate attention
              </p>
              <div className="flex gap-2 mt-3">
                <Button size="sm" variant="outline" onClick={() => setActiveTab('exceptions')}>
                  View All
                </Button>
                <Button size="sm" variant="default">
                  Auto-Assign Actions
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        {quickActions.map(action => {
          const Icon = action.icon;
          return (
            <Button
              key={action.id}
              variant={action.variant}
              className="h-auto py-4 justify-start"
              onClick={action.action}
            >
              <div className="flex items-center gap-3 w-full">
                <div className={`p-2 rounded-lg ${
                  action.variant === 'destructive' ? 'bg-rose-700' : 
                  action.variant === 'outline' ? 'bg-gray-100' : 
                  'bg-white/20'
                }`}>
                  <Icon size={20} />
                </div>
                <span className="font-medium">{action.label}</span>
              </div>
            </Button>
          );
        })}
      </div>

      {/* Metrics Grid */}
      {metrics && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-xl shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <ShoppingBag size={24} className="opacity-80" />
              <TrendingUp size={16} />
            </div>
            <div className="text-3xl font-bold">{metrics.totalOrders}</div>
            <div className="text-sm opacity-90 mt-1">Total Orders</div>
            <div className="text-xs opacity-75 mt-2">+{metrics.ordersGrowth}% vs yesterday</div>
          </div>

          <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white p-6 rounded-xl shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <Users size={24} className="opacity-80" />
              <Activity size={16} />
            </div>
            <div className="text-3xl font-bold">{metrics.activeRiders}</div>
            <div className="text-sm opacity-90 mt-1">Active Riders</div>
            <div className="text-xs opacity-75 mt-2">{metrics.onlineRiders} online</div>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-xl shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <Clock size={24} className="opacity-80" />
              <Zap size={16} />
            </div>
            <div className="text-3xl font-bold">{metrics.avgDeliveryTime}m</div>
            <div className="text-sm opacity-90 mt-1">Avg Delivery</div>
            <div className="text-xs opacity-75 mt-2">Target: 15m</div>
          </div>

          <div className="bg-gradient-to-br from-amber-500 to-amber-600 text-white p-6 rounded-xl shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <AlertTriangle size={24} className="opacity-80" />
              <Bell size={16} className={exceptions.length > 0 ? 'animate-pulse' : ''} />
            </div>
            <div className="text-3xl font-bold">{exceptions.length}</div>
            <div className="text-sm opacity-90 mt-1">Active Exceptions</div>
            <div className="text-xs opacity-75 mt-2">{criticalExceptions.length} critical</div>
          </div>

          <div className="bg-gradient-to-br from-rose-500 to-rose-600 text-white p-6 rounded-xl shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <Map size={24} className="opacity-80" />
              <Thermometer size={16} />
            </div>
            <div className="text-3xl font-bold">{zones.filter(z => z.status !== 'offline').length}</div>
            <div className="text-sm opacity-90 mt-1">Active Zones</div>
            <div className="text-xs opacity-75 mt-2">{zones.filter(z => z.status === 'critical').length} need attention</div>
          </div>
        </div>
      )}

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">
            <Map size={16} className="mr-2" />
            Zone Overview
          </TabsTrigger>
          <TabsTrigger value="incidents">
            <AlertTriangle size={16} className="mr-2" />
            Incidents
            {incidents.filter(i => i.status === 'active').length > 0 && (
              <Badge variant="destructive" className="ml-2">
                {incidents.filter(i => i.status === 'active').length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="exceptions">
            <AlertOctagon size={16} className="mr-2" />
            Exceptions
            {exceptions.length > 0 && (
              <Badge variant="destructive" className="ml-2">
                {exceptions.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="communication">
            <MessageSquare size={16} className="mr-2" />
            Communication
          </TabsTrigger>
        </TabsList>

        {/* Zone Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <div className="flex gap-3">
            <Input
              placeholder="Search zones..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-xs"
            />
            <Select value={zoneFilter} onValueChange={setZoneFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Filter" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Zones</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="warning">Warning</SelectItem>
                <SelectItem value="surge">Surge</SelectItem>
                <SelectItem value="offline">Offline</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredZones.map((zone) => (
              <div
                key={zone.id}
                className={`bg-gradient-to-br ${getZoneStatusGradient(zone.status)} border p-5 rounded-xl cursor-pointer hover:shadow-lg transition-all`}
                onClick={() => setSelectedZoneId(zone.id)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-lg text-[#18181b]">{zone.name}</h3>
                    <p className="text-sm text-[#52525b]">{zone.area}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${getZoneStatusColor(zone.status)} animate-pulse`}></div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        setFullscreenZone(zone);
                      }}
                    >
                      <Maximize2 size={14} />
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-3">
                  <div className="bg-white/80 backdrop-blur p-2 rounded-lg">
                    <div className="text-2xl font-bold text-[#18181b]">{zone.activeOrders}</div>
                    <div className="text-xs text-[#71717a]">Orders</div>
                  </div>
                  <div className="bg-white/80 backdrop-blur p-2 rounded-lg">
                    <div className="text-2xl font-bold text-[#18181b]">{zone.activeRiders}</div>
                    <div className="text-xs text-[#71717a]">Riders</div>
                  </div>
                  <div className="bg-white/80 backdrop-blur p-2 rounded-lg">
                    <div className="text-2xl font-bold text-[#18181b]">{zone.avgETA}m</div>
                    <div className="text-xs text-[#71717a]">ETA</div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <Badge className={getZoneStatusColor(zone.status) + ' text-white'}>
                    {zone.status.toUpperCase()}
                  </Badge>
                  <Button size="sm" variant="outline" className="bg-white/80 hover:bg-white">
                    Manage <ArrowRight size={14} className="ml-1" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* Incidents Tab */}
        <TabsContent value="incidents" className="space-y-4">
          <div className="flex gap-3">
            <Select value={incidentFilter} onValueChange={setIncidentFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Filter" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Incidents</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="warning">Warning</SelectItem>
                <SelectItem value="info">Info</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            {filteredIncidents.map((incident) => (
              <div
                key={incident.id}
                className={`border rounded-lg p-4 cursor-pointer hover:shadow-md transition-all ${getIncidentSeverityColor(incident.severity)}`}
                onClick={() => setSelectedIncidentId(incident.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Badge className={getIncidentSeverityColor(incident.severity)}>
                        {incident.severity.toUpperCase()}
                      </Badge>
                      <span className="text-xs text-[#71717a]">{formatTimeAgo(incident.timestamp)}</span>
                    </div>
                    <h3 className="font-bold text-[#18181b] mb-1">{incident.title}</h3>
                    <p className="text-sm text-[#71717a]">{incident.description}</p>
                    <div className="flex items-center gap-4 mt-3 text-sm">
                      <span className="text-[#52525b]">Zone: <strong>{incident.zoneName}</strong></span>
                      <span className="text-[#52525b]">Affected: <strong>{incident.affectedOrders} orders</strong></span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {incident.status === 'active' ? (
                      <Button size="sm" variant="outline">
                        Resolve
                      </Button>
                    ) : (
                      <CheckCircle size={20} className="text-emerald-600" />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* Exceptions Tab */}
        <TabsContent value="exceptions" className="space-y-4">
          <div className="space-y-3">
            {exceptions.map((exception) => (
              <div
                key={exception.id}
                className={`border-2 rounded-lg p-4 ${getExceptionTypeColor(exception.type)}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Badge className={getExceptionTypeColor(exception.type)}>
                        {exception.type.replace('_', ' ').toUpperCase()}
                      </Badge>
                      <span className="text-xs text-[#71717a]">{formatTimeAgo(exception.timestamp)}</span>
                    </div>
                    <h3 className="font-bold text-[#18181b] mb-1">Order #{exception.orderId}</h3>
                    <p className="text-sm text-[#71717a] mb-3">{exception.details}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <span>Zone: <strong>{exception.zoneName}</strong></span>
                      <span>Customer: <strong>{exception.customerName}</strong></span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Button 
                      size="sm" 
                      onClick={() => handleResolveException(exception.id, 'reassign')}
                    >
                      Reassign Rider
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleResolveException(exception.id, 'contact')}
                    >
                      <Phone size={14} className="mr-2" />
                      Contact
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleResolveException(exception.id, 'cancel')}
                    >
                      Cancel Order
                    </Button>
                  </div>
                </div>
              </div>
            ))}
            
            {exceptions.length === 0 && (
              <div className="text-center py-12 bg-white rounded-lg border border-dashed">
                <CheckCircle size={48} className="mx-auto text-emerald-500 mb-3" />
                <h3 className="font-bold text-[#18181b] mb-1">All Clear!</h3>
                <p className="text-[#71717a]">No active exceptions at this time</p>
              </div>
            )}
          </div>
        </TabsContent>

        {/* Communication Tab */}
        <TabsContent value="communication" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white border rounded-lg p-6">
              <h3 className="font-bold text-[#18181b] mb-4 flex items-center gap-2">
                <Send size={18} />
                Broadcast Message
              </h3>
              <textarea
                className="w-full border rounded-lg p-3 mb-3 min-h-[120px]"
                placeholder="Type your message to broadcast to all zones..."
              />
              <div className="flex gap-2">
                <Button className="flex-1" onClick={handleBroadcastMessage}>
                  <Send size={16} className="mr-2" />
                  Send to All Zones
                </Button>
              </div>
            </div>

            <div className="bg-white border rounded-lg p-6">
              <h3 className="font-bold text-[#18181b] mb-4 flex items-center gap-2">
                <Phone size={18} />
                Quick Contacts
              </h3>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <Phone size={16} className="mr-2" />
                  Emergency Services
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Users size={16} className="mr-2" />
                  Zone Managers
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <MessageSquare size={16} className="mr-2" />
                  Support Team
                </Button>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Modals */}
      <ZoneDetailModal
        zoneId={selectedZoneId}
        open={selectedZoneId !== null}
        onClose={() => setSelectedZoneId(null)}
      />

      <IncidentDetailModal
        incidentId={selectedIncidentId}
        open={selectedIncidentId !== null}
        onClose={() => setSelectedIncidentId(null)}
      />

      <SurgeControlModal
        open={showSurgeControl}
        onClose={() => setShowSurgeControl(false)}
      />

      <DispatchEngineModal
        open={showDispatchEngine}
        onClose={() => setShowDispatchEngine(false)}
      />

      <AnalyticsModal
        open={showAnalytics}
        onClose={() => setShowAnalytics(false)}
      />

      {/* Emergency Action Confirmation */}
      <AlertDialog open={showEmergencyDialog} onOpenChange={setShowEmergencyDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 text-rose-600">
              <AlertOctagon size={24} />
              Confirm Emergency Action
            </AlertDialogTitle>
            <AlertDialogDescription>
              You are about to execute: <strong>{emergencyAction}</strong>
              <br /><br />
              This action will affect all active operations. Are you sure you want to proceed?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={confirmEmergencyAction}
              className="bg-rose-600 hover:bg-rose-700"
            >
              Confirm Emergency Action
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}