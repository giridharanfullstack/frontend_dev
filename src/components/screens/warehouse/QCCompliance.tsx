import React, { useState } from 'react';
import { ClipboardCheck, Thermometer, ShieldCheck, AlertTriangle, X, Download, Plus, Search, CheckCircle, FileText, Activity, Beaker, TrendingUp, Clock, User } from 'lucide-react';
import { PageHeader } from '../../ui/page-header';
import { EmptyState } from '../../ui/ux-components';
import { toast } from 'sonner@2.0.3';

interface Rejection {
  id: string;
  batch: string;
  reason: string;
  items: number;
  timestamp: string;
  inspector: string;
  severity: 'critical' | 'high' | 'medium';
}

interface Check {
  id: string;
  name: string;
  completed: boolean;
  timestamp?: string;
  inspector?: string;
  category: string;
}

interface QCInspection {
  id: string;
  inspectionId: string;
  batchId: string;
  productName: string;
  inspector: string;
  date: string;
  status: 'passed' | 'failed' | 'pending';
  score: number;
  itemsInspected: number;
  defectsFound: number;
}

interface TemperatureLog {
  id: string;
  zone: string;
  temperature: number;
  humidity: number;
  timestamp: string;
  status: 'normal' | 'warning' | 'critical';
}

interface ComplianceDoc {
  id: string;
  docId: string;
  docName: string;
  type: string;
  issuedDate: string;
  expiryDate: string;
  status: 'valid' | 'expiring-soon' | 'expired';
}

interface SampleTest {
  id: string;
  sampleId: string;
  batchId: string;
  productName: string;
  testType: string;
  result: 'pass' | 'fail' | 'pending';
  testedBy: string;
  date: string;
}

export function QCCompliance() {
  const [activeTab, setActiveTab] = useState<'overview' | 'inspections' | 'temperature' | 'compliance-docs' | 'sampling' | 'rejections'>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [showRejectionModal, setShowRejectionModal] = useState(false);
  const [showInspectionModal, setShowInspectionModal] = useState(false);
  const [showTempLogModal, setShowTempLogModal] = useState(false);
  const [showSampleModal, setShowSampleModal] = useState(false);
  
  const [rejections, setRejections] = useState<Rejection[]>([
    { id: '1', batch: 'BTH-9921', reason: 'Temperature breach', items: 45, timestamp: '2h ago', inspector: 'Sarah M.', severity: 'critical' },
    { id: '2', batch: 'BTH-8822', reason: 'Damaged packaging', items: 12, timestamp: '4h ago', inspector: 'Mike T.', severity: 'medium' },
    { id: '3', batch: 'BTH-7711', reason: 'Expiry date issue', items: 28, timestamp: '1 day ago', inspector: 'Emma K.', severity: 'high' },
  ]);

  const [checks, setChecks] = useState<Check[]>([
    { id: '1', name: 'Morning Hygiene Check', completed: true, timestamp: '08:00 AM', inspector: 'John D.', category: 'Hygiene' },
    { id: '2', name: 'Cold Storage Temp Monitoring', completed: true, timestamp: '09:30 AM', inspector: 'Sarah M.', category: 'Temperature' },
    { id: '3', name: 'Pest Control Inspection', completed: false, category: 'Safety' },
    { id: '4', name: 'Equipment Calibration', completed: false, category: 'Equipment' },
    { id: '5', name: 'Waste Disposal Compliance', completed: true, timestamp: '10:15 AM', inspector: 'Mike T.', category: 'Waste' },
    { id: '6', name: 'HACCP Documentation Review', completed: false, category: 'Documentation' },
  ]);

  const [inspections, setInspections] = useState<QCInspection[]>([
    { id: '1', inspectionId: 'INS-2401', batchId: 'BTH-9921', productName: 'Organic Granola Bar', inspector: 'Sarah M.', date: '2024-12-22', status: 'passed', score: 95, itemsInspected: 100, defectsFound: 2 },
    { id: '2', inspectionId: 'INS-2402', batchId: 'BTH-8822', productName: 'Almond Butter', inspector: 'Mike T.', date: '2024-12-22', status: 'failed', score: 68, itemsInspected: 50, defectsFound: 8 },
    { id: '3', inspectionId: 'INS-2403', batchId: 'BTH-7711', productName: 'Protein Shake Mix', inspector: 'Emma K.', date: '2024-12-22', status: 'pending', score: 0, itemsInspected: 0, defectsFound: 0 },
    { id: '4', inspectionId: 'INS-2404', batchId: 'BTH-6655', productName: 'Energy Bar Pack', inspector: 'John D.', date: '2024-12-21', status: 'passed', score: 98, itemsInspected: 150, defectsFound: 1 },
  ]);

  const [temperatureLogs, setTemperatureLogs] = useState<TemperatureLog[]>([
    { id: '1', zone: 'Cold Storage A', temperature: 4.2, humidity: 65, timestamp: '10:00 AM', status: 'normal' },
    { id: '2', zone: 'Cold Storage B', temperature: 3.8, humidity: 68, timestamp: '10:00 AM', status: 'normal' },
    { id: '3', zone: 'Freezer Zone 1', temperature: -18.5, humidity: 45, timestamp: '10:00 AM', status: 'normal' },
    { id: '4', zone: 'Dry Storage', temperature: 22.3, humidity: 55, timestamp: '10:00 AM', status: 'warning' },
  ]);

  const [complianceDocs, setComplianceDocs] = useState<ComplianceDoc[]>([
    { id: '1', docId: 'FSSAI-2024-001', docName: 'FSSAI License', type: 'License', issuedDate: '2024-01-15', expiryDate: '2025-01-14', status: 'valid' },
    { id: '2', docId: 'ISO-2024-002', docName: 'ISO 22000 Certificate', type: 'Certificate', issuedDate: '2024-03-10', expiryDate: '2025-03-09', status: 'expiring-soon' },
    { id: '3', docId: 'HACCP-2024-003', docName: 'HACCP Certification', type: 'Certificate', issuedDate: '2024-02-20', expiryDate: '2025-02-19', status: 'valid' },
    { id: '4', docId: 'FIRE-2023-004', docName: 'Fire Safety Certificate', type: 'Certificate', issuedDate: '2023-11-05', expiryDate: '2024-11-04', status: 'expired' },
  ]);

  const [sampleTests, setSampleTests] = useState<SampleTest[]>([
    { id: '1', sampleId: 'SMP-5001', batchId: 'BTH-9921', productName: 'Organic Granola Bar', testType: 'Microbiological', result: 'pass', testedBy: 'Lab Tech A', date: '2024-12-22' },
    { id: '2', sampleId: 'SMP-5002', batchId: 'BTH-8822', productName: 'Almond Butter', testType: 'Chemical Analysis', result: 'pending', testedBy: 'Lab Tech B', date: '2024-12-22' },
    { id: '3', sampleId: 'SMP-5003', batchId: 'BTH-7711', productName: 'Protein Shake Mix', testType: 'Allergen Testing', result: 'pass', testedBy: 'Lab Tech A', date: '2024-12-21' },
    { id: '4', sampleId: 'SMP-5004', batchId: 'BTH-6655', productName: 'Energy Bar Pack', testType: 'Nutritional Analysis', result: 'fail', testedBy: 'Lab Tech C', date: '2024-12-21' },
  ]);

  const [newRejection, setNewRejection] = useState({
    batch: '',
    reason: '',
    items: '',
    severity: 'medium' as 'critical' | 'high' | 'medium',
  });

  const [newInspection, setNewInspection] = useState({
    batchId: '',
    productName: '',
    itemsInspected: '',
    defectsFound: '',
  });

  const [newTempLog, setNewTempLog] = useState({
    zone: '',
    temperature: '',
    humidity: '',
  });

  const [newSample, setNewSample] = useState({
    batchId: '',
    productName: '',
    testType: '',
  });

  const createRejection = () => {
    if (newRejection.batch && newRejection.reason) {
      const rejection: Rejection = {
        id: Date.now().toString(),
        batch: newRejection.batch,
        reason: newRejection.reason,
        items: parseInt(newRejection.items) || 0,
        timestamp: 'Just now',
        inspector: 'Current User',
        severity: newRejection.severity,
      };
      setRejections([rejection, ...rejections]);
      setNewRejection({ batch: '', reason: '', items: '', severity: 'medium' });
      setShowRejectionModal(false);
    }
  };

  const createInspection = () => {
    if (newInspection.batchId && newInspection.productName) {
      const itemsInspected = parseInt(newInspection.itemsInspected) || 0;
      const defectsFound = parseInt(newInspection.defectsFound) || 0;
      const score = itemsInspected > 0 ? Math.round(((itemsInspected - defectsFound) / itemsInspected) * 100) : 0;
      
      const inspection: QCInspection = {
        id: Date.now().toString(),
        inspectionId: `INS-${Math.floor(Math.random() * 10000)}`,
        batchId: newInspection.batchId,
        productName: newInspection.productName,
        inspector: 'Current User',
        date: new Date().toISOString().split('T')[0],
        status: score >= 80 ? 'passed' : 'failed',
        score,
        itemsInspected,
        defectsFound,
      };
      setInspections([inspection, ...inspections]);
      setNewInspection({ batchId: '', productName: '', itemsInspected: '', defectsFound: '' });
      setShowInspectionModal(false);
    }
  };

  const createTempLog = () => {
    if (newTempLog.zone && newTempLog.temperature) {
      const temp = parseFloat(newTempLog.temperature);
      let status: 'normal' | 'warning' | 'critical' = 'normal';
      
      if (newTempLog.zone.includes('Cold Storage') && (temp < 2 || temp > 8)) {
        status = temp < 0 || temp > 10 ? 'critical' : 'warning';
      } else if (newTempLog.zone.includes('Freezer') && temp > -15) {
        status = 'critical';
      }
      
      const log: TemperatureLog = {
        id: Date.now().toString(),
        zone: newTempLog.zone,
        temperature: temp,
        humidity: parseInt(newTempLog.humidity) || 0,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status,
      };
      setTemperatureLogs([log, ...temperatureLogs]);
      setNewTempLog({ zone: '', temperature: '', humidity: '' });
      setShowTempLogModal(false);
    }
  };

  const createSample = () => {
    if (newSample.batchId && newSample.testType) {
      const sample: SampleTest = {
        id: Date.now().toString(),
        sampleId: `SMP-${Math.floor(Math.random() * 10000)}`,
        batchId: newSample.batchId,
        productName: newSample.productName,
        testType: newSample.testType,
        result: 'pending',
        testedBy: 'Current User',
        date: new Date().toISOString().split('T')[0],
      };
      setSampleTests([sample, ...sampleTests]);
      setNewSample({ batchId: '', productName: '', testType: '' });
      setShowSampleModal(false);
    }
  };

  const toggleCheck = (id: string) => {
    setChecks(checks.map(c => 
      c.id === id ? { 
        ...c, 
        completed: !c.completed, 
        timestamp: !c.completed ? new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : undefined,
        inspector: !c.completed ? 'Current User' : undefined
      } : c
    ));
  };

  const updateInspectionStatus = (id: string, status: 'passed' | 'failed' | 'pending') => {
    setInspections(inspections.map(i => 
      i.id === id ? { ...i, status } : i
    ));
  };

  const updateSampleResult = (id: string, result: 'pass' | 'fail' | 'pending') => {
    setSampleTests(sampleTests.map(s => 
      s.id === id ? { ...s, result } : s
    ));
  };

  const exportData = () => {
    const today = new Date().toISOString().split('T')[0];
    let csvData: any[] = [];

    if (activeTab === 'inspections') {
      csvData = [
        ['QC Inspections Report', `Date: ${today}`],
        [''],
        ['Inspection ID', 'Batch ID', 'Product', 'Inspector', 'Date', 'Status', 'Score', 'Items Inspected', 'Defects Found'],
        ...inspections.map(i => [i.inspectionId, i.batchId, i.productName, i.inspector, i.date, i.status, i.score, i.itemsInspected, i.defectsFound]),
      ];
    } else if (activeTab === 'temperature') {
      csvData = [
        ['Temperature Logs Report', `Date: ${today}`],
        [''],
        ['Zone', 'Temperature (°C)', 'Humidity (%)', 'Timestamp', 'Status'],
        ...temperatureLogs.map(t => [t.zone, t.temperature, t.humidity, t.timestamp, t.status]),
      ];
    } else if (activeTab === 'compliance-docs') {
      csvData = [
        ['Compliance Documents Report', `Date: ${today}`],
        [''],
        ['Doc ID', 'Document Name', 'Type', 'Issued Date', 'Expiry Date', 'Status'],
        ...complianceDocs.map(d => [d.docId, d.docName, d.type, d.issuedDate, d.expiryDate, d.status]),
      ];
    } else if (activeTab === 'sampling') {
      csvData = [
        ['Sample Testing Report', `Date: ${today}`],
        [''],
        ['Sample ID', 'Batch ID', 'Product', 'Test Type', 'Result', 'Tested By', 'Date'],
        ...sampleTests.map(s => [s.sampleId, s.batchId, s.productName, s.testType, s.result, s.testedBy, s.date]),
      ];
    } else if (activeTab === 'rejections') {
      csvData = [
        ['Rejections Report', `Date: ${today}`],
        [''],
        ['Batch', 'Reason', 'Items', 'Severity', 'Inspector', 'Timestamp'],
        ...rejections.map(r => [r.batch, r.reason, r.items, r.severity, r.inspector, r.timestamp]),
      ];
    } else {
      csvData = [
        ['QC & Compliance Report', `Date: ${today}`],
        [''],
        ['Summary Metrics'],
        ['Items Scanned', '156'],
        ['Pass Rate', '98%'],
        ['Cold Chain Avg Temp', '4.2°C'],
        ['Rejections', rejections.length.toString()],
        [''],
        ['Compliance Checklist'],
        ['Check Name', 'Status', 'Category', 'Inspector', 'Timestamp'],
        ...checks.map(c => [c.name, c.completed ? 'Completed' : 'Pending', c.category, c.inspector || 'N/A', c.timestamp || 'N/A']),
      ];
    }
    
    const csv = csvData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `qc-compliance-${activeTab}-${today}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const filteredInspections = inspections.filter(i =>
    i.inspectionId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    i.batchId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    i.productName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredTempLogs = temperatureLogs.filter(t =>
    t.zone.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredDocs = complianceDocs.filter(d =>
    d.docId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.docName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredSamples = sampleTests.filter(s =>
    s.sampleId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.batchId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.productName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredRejections = rejections.filter(r =>
    r.batch.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.reason.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const passRate = inspections.length > 0 
    ? Math.round((inspections.filter(i => i.status === 'passed').length / inspections.length) * 100) 
    : 98;

  const avgTemp = temperatureLogs.length > 0
    ? (temperatureLogs.reduce((sum, t) => sum + t.temperature, 0) / temperatureLogs.length).toFixed(1)
    : '4.2';

  const completedChecks = checks.filter(c => c.completed).length;
  const totalChecks = checks.length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Quality Control & Compliance"
        subtitle="Inspection protocols, temperature monitoring, and regulatory documentation"
        actions={[
          <button 
            key="export"
            onClick={exportData}
            className="px-4 py-2 bg-white border border-[#E2E8F0] text-[#1E293B] font-medium rounded-lg hover:bg-[#F8FAFC] flex items-center gap-2"
          >
            <Download size={16} />
            Export
          </button>,
          activeTab === 'overview' && (
            <button 
              key="rejection"
              onClick={() => setShowRejectionModal(true)}
              className="px-4 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 flex items-center gap-2"
            >
              <AlertTriangle size={16} />
              Log Rejection
            </button>
          ),
          activeTab === 'inspections' && (
            <button 
              key="inspection"
              onClick={() => setShowInspectionModal(true)}
              className="px-4 py-2 bg-[#0891b2] text-white font-medium rounded-lg hover:bg-[#06b6d4] flex items-center gap-2"
            >
              <Plus size={16} />
              New Inspection
            </button>
          ),
          activeTab === 'temperature' && (
            <button 
              key="temp"
              onClick={() => setShowTempLogModal(true)}
              className="px-4 py-2 bg-[#0891b2] text-white font-medium rounded-lg hover:bg-[#06b6d4] flex items-center gap-2"
            >
              <Plus size={16} />
              Log Temperature
            </button>
          ),
          activeTab === 'sampling' && (
            <button 
              key="sample"
              onClick={() => setShowSampleModal(true)}
              className="px-4 py-2 bg-[#0891b2] text-white font-medium rounded-lg hover:bg-[#06b6d4] flex items-center gap-2"
            >
              <Plus size={16} />
              New Sample
            </button>
          )
        ]}
      />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><ClipboardCheck size={18} /></div>
            <span className="text-sm font-bold text-[#64748B]">Inspections</span>
          </div>
          <p className="text-2xl font-bold text-[#1E293B]">{inspections.length}</p>
          <p className="text-xs text-green-600 font-bold">{passRate}% Pass Rate</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-cyan-50 text-cyan-600 rounded-lg"><Thermometer size={18} /></div>
            <span className="text-sm font-bold text-[#64748B]">Avg Temp</span>
          </div>
          <p className="text-2xl font-bold text-[#1E293B]">{avgTemp}°C</p>
          <p className="text-xs text-green-600 font-bold">Within Range</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-purple-50 text-purple-600 rounded-lg"><ShieldCheck size={18} /></div>
            <span className="text-sm font-bold text-[#64748B]">Compliance</span>
          </div>
          <p className="text-2xl font-bold text-[#1E293B]">{completedChecks}/{totalChecks}</p>
          <p className="text-xs text-[#64748B]">Checks Done</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg"><Beaker size={18} /></div>
            <span className="text-sm font-bold text-[#64748B]">Samples</span>
          </div>
          <p className="text-2xl font-bold text-[#1E293B]">{sampleTests.filter(s => s.result === 'pending').length}</p>
          <p className="text-xs text-[#64748B]">Pending Tests</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-red-50 text-red-600 rounded-lg"><AlertTriangle size={18} /></div>
            <span className="text-sm font-bold text-[#64748B]">Rejections</span>
          </div>
          <p className="text-2xl font-bold text-red-600">{rejections.length}</p>
          <p className="text-xs text-[#64748B]">This Week</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[#E2E8F0] overflow-x-auto">
        <button
          onClick={() => { setActiveTab('overview'); setSearchTerm(''); }}
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'overview' ? 'border-[#0891b2] text-[#0891b2]' : 'border-transparent text-[#64748B] hover:text-[#1E293B]'
          }`}
        >
          Overview
        </button>
        <button
          onClick={() => { setActiveTab('inspections'); setSearchTerm(''); }}
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'inspections' ? 'border-[#0891b2] text-[#0891b2]' : 'border-transparent text-[#64748B] hover:text-[#1E293B]'
          }`}
        >
          QC Inspections
        </button>
        <button
          onClick={() => { setActiveTab('temperature'); setSearchTerm(''); }}
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'temperature' ? 'border-[#0891b2] text-[#0891b2]' : 'border-transparent text-[#64748B] hover:text-[#1E293B]'
          }`}
        >
          Temperature Logs
        </button>
        <button
          onClick={() => { setActiveTab('compliance-docs'); setSearchTerm(''); }}
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'compliance-docs' ? 'border-[#0891b2] text-[#0891b2]' : 'border-transparent text-[#64748B] hover:text-[#1E293B]'
          }`}
        >
          Compliance Docs
        </button>
        <button
          onClick={() => { setActiveTab('sampling'); setSearchTerm(''); }}
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'sampling' ? 'border-[#0891b2] text-[#0891b2]' : 'border-transparent text-[#64748B] hover:text-[#1E293B]'
          }`}
        >
          Sample Testing
        </button>
        <button
          onClick={() => { setActiveTab('rejections'); setSearchTerm(''); }}
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'rejections' ? 'border-[#0891b2] text-[#0891b2]' : 'border-transparent text-[#64748B] hover:text-[#1E293B]'
          }`}
        >
          Rejections
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-sm">
            <div className="p-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
              <h3 className="font-bold text-[#1E293B]">Compliance Checklist (FSSAI/ISO/HACCP)</h3>
            </div>
            <div className="divide-y divide-[#E2E8F0] max-h-[500px] overflow-y-auto">
              {checks.map(check => (
                <div key={check.id} className="p-4 flex items-center justify-between hover:bg-[#F8FAFC]">
                  <div className="flex items-center gap-3">
                    <div className={`p-1.5 rounded-full ${check.completed ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'}`}>
                      <ShieldCheck size={16} />
                    </div>
                    <div>
                      <span className="text-sm font-medium text-[#1E293B] block">{check.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-[#64748B]">{check.category}</span>
                        {check.timestamp && (
                          <>
                            <span className="text-xs text-[#94A3B8]">•</span>
                            <span className="text-xs text-[#64748B]">{check.timestamp} by {check.inspector}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleCheck(check.id)}
                    className={`px-3 py-1 text-xs font-bold rounded ${
                      check.completed 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                    }`}
                  >
                    {check.completed ? 'Done' : 'Mark Complete'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-sm">
            <div className="p-4 border-b border-[#E2E8F0] bg-[#F8FAFC] flex justify-between items-center">
              <h3 className="font-bold text-[#1E293B]">Recent Rejections</h3>
              <button 
                onClick={() => setShowRejectionModal(true)}
                className="text-xs text-red-600 hover:underline font-medium"
              >
                + New
              </button>
            </div>
            <div className="divide-y divide-[#E2E8F0] max-h-[500px] overflow-y-auto">
              {rejections.slice(0, 5).map(rej => (
                <div key={rej.id} className="p-4 hover:bg-[#F8FAFC]">
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-bold text-[#1E293B]">{rej.batch}</span>
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      rej.severity === 'critical' ? 'bg-red-100 text-red-700' :
                      rej.severity === 'high' ? 'bg-orange-100 text-orange-700' :
                      'bg-amber-100 text-amber-700'
                    }`}>
                      {rej.severity.charAt(0).toUpperCase() + rej.severity.slice(1)}
                    </span>
                  </div>
                  <p className="text-sm text-red-600 mb-1">{rej.reason}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-[#64748B]">{rej.items} items rejected</p>
                    <p className="text-xs text-[#94A3B8]">{rej.timestamp} • {rej.inspector}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* QC Inspections Tab */}
      {activeTab === 'inspections' && (
        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
              <input 
                type="text"
                placeholder="Search inspection, batch, or product..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-[#E2E8F0] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#F8FAFC] text-[#64748B] font-medium border-b border-[#E2E8F0]">
                <tr>
                  <th className="px-6 py-3">Inspection ID</th>
                  <th className="px-6 py-3">Batch ID</th>
                  <th className="px-6 py-3">Product</th>
                  <th className="px-6 py-3">Inspector</th>
                  <th className="px-6 py-3">Date</th>
                  <th className="px-6 py-3">Score</th>
                  <th className="px-6 py-3">Items/Defects</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {filteredInspections.map(inspection => (
                  <tr key={inspection.id} className="hover:bg-[#F8FAFC]">
                    <td className="px-6 py-4 font-mono text-[#475569]">{inspection.inspectionId}</td>
                    <td className="px-6 py-4 font-mono text-xs text-[#64748B]">{inspection.batchId}</td>
                    <td className="px-6 py-4 font-medium text-[#1E293B]">{inspection.productName}</td>
                    <td className="px-6 py-4 text-[#64748B]">{inspection.inspector}</td>
                    <td className="px-6 py-4 text-[#64748B]">{inspection.date}</td>
                    <td className="px-6 py-4">
                      <span className={`font-bold ${
                        inspection.score >= 90 ? 'text-green-600' :
                        inspection.score >= 70 ? 'text-amber-600' :
                        'text-red-600'
                      }`}>
                        {inspection.score}%
                      </span>
                    </td>
                    <td className="px-6 py-4 text-[#64748B]">{inspection.itemsInspected} / {inspection.defectsFound}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        inspection.status === 'passed' ? 'bg-[#D1FAE5] text-[#065F46]' :
                        inspection.status === 'failed' ? 'bg-[#FEE2E2] text-[#991B1B]' :
                        'bg-[#F1F5F9] text-[#64748B]'
                      }`}>
                        {inspection.status.charAt(0).toUpperCase() + inspection.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-[#0891b2] hover:underline text-xs font-bold">
                        View Report
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Temperature Logs Tab */}
      {activeTab === 'temperature' && (
        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
              <input 
                type="text"
                placeholder="Search zone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-[#E2E8F0] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#F8FAFC] text-[#64748B] font-medium border-b border-[#E2E8F0]">
                <tr>
                  <th className="px-6 py-3">Zone</th>
                  <th className="px-6 py-3">Temperature</th>
                  <th className="px-6 py-3">Humidity</th>
                  <th className="px-6 py-3">Timestamp</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {filteredTempLogs.map(log => (
                  <tr key={log.id} className="hover:bg-[#F8FAFC]">
                    <td className="px-6 py-4 font-medium text-[#1E293B]">{log.zone}</td>
                    <td className="px-6 py-4">
                      <span className={`font-bold ${
                        log.status === 'normal' ? 'text-green-600' :
                        log.status === 'warning' ? 'text-amber-600' :
                        'text-red-600'
                      }`}>
                        {log.temperature}°C
                      </span>
                    </td>
                    <td className="px-6 py-4 text-[#64748B]">{log.humidity}%</td>
                    <td className="px-6 py-4 text-[#64748B]">{log.timestamp}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        log.status === 'normal' ? 'bg-[#D1FAE5] text-[#065F46]' :
                        log.status === 'warning' ? 'bg-[#FEF3C7] text-[#92400E]' :
                        'bg-[#FEE2E2] text-[#991B1B]'
                      }`}>
                        {log.status.charAt(0).toUpperCase() + log.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-[#0891b2] hover:underline text-xs font-bold">
                        View Chart
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Compliance Docs Tab */}
      {activeTab === 'compliance-docs' && (
        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
              <input 
                type="text"
                placeholder="Search document..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-[#E2E8F0] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#F8FAFC] text-[#64748B] font-medium border-b border-[#E2E8F0]">
                <tr>
                  <th className="px-6 py-3">Document ID</th>
                  <th className="px-6 py-3">Document Name</th>
                  <th className="px-6 py-3">Type</th>
                  <th className="px-6 py-3">Issued Date</th>
                  <th className="px-6 py-3">Expiry Date</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {filteredDocs.map(doc => (
                  <tr key={doc.id} className="hover:bg-[#F8FAFC]">
                    <td className="px-6 py-4 font-mono text-xs text-[#475569]">{doc.docId}</td>
                    <td className="px-6 py-4 font-medium text-[#1E293B]">{doc.docName}</td>
                    <td className="px-6 py-4 text-[#64748B]">{doc.type}</td>
                    <td className="px-6 py-4 text-[#64748B]">{doc.issuedDate}</td>
                    <td className="px-6 py-4 text-[#64748B]">{doc.expiryDate}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        doc.status === 'valid' ? 'bg-[#D1FAE5] text-[#065F46]' :
                        doc.status === 'expiring-soon' ? 'bg-[#FEF3C7] text-[#92400E]' :
                        'bg-[#FEE2E2] text-[#991B1B]'
                      }`}>
                        {doc.status === 'expiring-soon' ? 'Expiring Soon' :
                         doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-[#0891b2] hover:underline text-xs font-bold">
                        View Document
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Sample Testing Tab */}
      {activeTab === 'sampling' && (
        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
              <input 
                type="text"
                placeholder="Search sample, batch, or product..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-[#E2E8F0] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#F8FAFC] text-[#64748B] font-medium border-b border-[#E2E8F0]">
                <tr>
                  <th className="px-6 py-3">Sample ID</th>
                  <th className="px-6 py-3">Batch ID</th>
                  <th className="px-6 py-3">Product</th>
                  <th className="px-6 py-3">Test Type</th>
                  <th className="px-6 py-3">Tested By</th>
                  <th className="px-6 py-3">Date</th>
                  <th className="px-6 py-3">Result</th>
                  <th className="px-6 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {filteredSamples.map(sample => (
                  <tr key={sample.id} className="hover:bg-[#F8FAFC]">
                    <td className="px-6 py-4 font-mono text-[#475569]">{sample.sampleId}</td>
                    <td className="px-6 py-4 font-mono text-xs text-[#64748B]">{sample.batchId}</td>
                    <td className="px-6 py-4 font-medium text-[#1E293B]">{sample.productName}</td>
                    <td className="px-6 py-4 text-[#64748B]">{sample.testType}</td>
                    <td className="px-6 py-4 text-[#64748B]">{sample.testedBy}</td>
                    <td className="px-6 py-4 text-[#64748B]">{sample.date}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        sample.result === 'pass' ? 'bg-[#D1FAE5] text-[#065F46]' :
                        sample.result === 'fail' ? 'bg-[#FEE2E2] text-[#991B1B]' :
                        'bg-[#F1F5F9] text-[#64748B]'
                      }`}>
                        {sample.result.charAt(0).toUpperCase() + sample.result.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {sample.result === 'pending' ? (
                        <button 
                          onClick={() => updateSampleResult(sample.id, 'pass')}
                          className="text-[#0891b2] hover:underline text-xs font-bold"
                        >
                          Update Result
                        </button>
                      ) : (
                        <button className="text-[#0891b2] hover:underline text-xs font-bold">
                          View Report
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Rejections Tab */}
      {activeTab === 'rejections' && (
        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold text-[#1E293B]">Quality Rejections Log</h3>
              <button 
                onClick={() => setShowRejectionModal(true)}
                className="text-xs text-red-600 hover:underline font-medium"
              >
                + Log Rejection
              </button>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
              <input 
                type="text"
                placeholder="Search batch or reason..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-[#E2E8F0] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
              />
            </div>
          </div>
          <div className="divide-y divide-[#E2E8F0]">
            {filteredRejections.map(rej => (
              <div key={rej.id} className="p-6 hover:bg-[#F8FAFC]">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-bold text-[#1E293B] mb-1">{rej.batch}</h4>
                    <p className="text-sm text-red-600 mb-2">{rej.reason}</p>
                  </div>
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    rej.severity === 'critical' ? 'bg-red-100 text-red-700' :
                    rej.severity === 'high' ? 'bg-orange-100 text-orange-700' :
                    'bg-amber-100 text-amber-700'
                  }`}>
                    {rej.severity.charAt(0).toUpperCase() + rej.severity.slice(1)} Priority
                  </span>
                </div>
                <div className="flex items-center gap-6 text-sm text-[#64748B]">
                  <div className="flex items-center gap-1">
                    <AlertTriangle size={14} />
                    <span>{rej.items} items rejected</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <User size={14} />
                    <span>{rej.inspector}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    <span>{rej.timestamp}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Rejection Modal */}
      {showRejectionModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
            <div className="p-6 border-b border-[#E2E8F0] flex justify-between items-center">
              <h3 className="font-bold text-lg text-[#1E293B]">Log Batch Rejection</h3>
              <button onClick={() => setShowRejectionModal(false)} className="text-[#64748B] hover:text-[#1E293B]">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Batch Number</label>
                <input 
                  type="text"
                  placeholder="BTH-XXXX"
                  value={newRejection.batch}
                  onChange={(e) => setNewRejection({...newRejection, batch: e.target.value})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Rejection Reason</label>
                <select 
                  value={newRejection.reason}
                  onChange={(e) => setNewRejection({...newRejection, reason: e.target.value})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <option value="">Select reason</option>
                  <option>Temperature breach</option>
                  <option>Damaged packaging</option>
                  <option>Expiry date issue</option>
                  <option>Quality defect</option>
                  <option>Contamination risk</option>
                  <option>Incorrect labeling</option>
                  <option>Failed microbiological test</option>
                  <option>Foreign material found</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Severity</label>
                <select 
                  value={newRejection.severity}
                  onChange={(e) => setNewRejection({...newRejection, severity: e.target.value as 'critical' | 'high' | 'medium'})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Number of Items</label>
                <input 
                  type="number"
                  placeholder="0"
                  value={newRejection.items}
                  onChange={(e) => setNewRejection({...newRejection, items: e.target.value})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>
            </div>
            <div className="p-6 border-t border-[#E2E8F0] flex gap-3 justify-end">
              <button 
                onClick={() => setShowRejectionModal(false)}
                className="px-4 py-2 bg-white border border-[#E2E8F0] text-[#1E293B] font-medium rounded-lg hover:bg-[#F8FAFC]"
              >
                Cancel
              </button>
              <button 
                onClick={createRejection}
                className="px-4 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700"
              >
                Log Rejection
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Inspection Modal */}
      {showInspectionModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
            <div className="p-6 border-b border-[#E2E8F0] flex justify-between items-center">
              <h3 className="font-bold text-lg text-[#1E293B]">New QC Inspection</h3>
              <button onClick={() => setShowInspectionModal(false)} className="text-[#64748B] hover:text-[#1E293B]">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Batch ID</label>
                <input 
                  type="text"
                  placeholder="BTH-XXXX"
                  value={newInspection.batchId}
                  onChange={(e) => setNewInspection({...newInspection, batchId: e.target.value})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Product Name</label>
                <input 
                  type="text"
                  placeholder="Enter product name"
                  value={newInspection.productName}
                  onChange={(e) => setNewInspection({...newInspection, productName: e.target.value})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Items Inspected</label>
                <input 
                  type="number"
                  placeholder="0"
                  value={newInspection.itemsInspected}
                  onChange={(e) => setNewInspection({...newInspection, itemsInspected: e.target.value})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Defects Found</label>
                <input 
                  type="number"
                  placeholder="0"
                  value={newInspection.defectsFound}
                  onChange={(e) => setNewInspection({...newInspection, defectsFound: e.target.value})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                />
              </div>
            </div>
            <div className="p-6 border-t border-[#E2E8F0] flex gap-3 justify-end">
              <button 
                onClick={() => setShowInspectionModal(false)}
                className="px-4 py-2 bg-white border border-[#E2E8F0] text-[#1E293B] font-medium rounded-lg hover:bg-[#F8FAFC]"
              >
                Cancel
              </button>
              <button 
                onClick={createInspection}
                className="px-4 py-2 bg-[#0891b2] text-white font-medium rounded-lg hover:bg-[#06b6d4]"
              >
                Create Inspection
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Temperature Log Modal */}
      {showTempLogModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
            <div className="p-6 border-b border-[#E2E8F0] flex justify-between items-center">
              <h3 className="font-bold text-lg text-[#1E293B]">Log Temperature Reading</h3>
              <button onClick={() => setShowTempLogModal(false)} className="text-[#64748B] hover:text-[#1E293B]">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Zone</label>
                <select 
                  value={newTempLog.zone}
                  onChange={(e) => setNewTempLog({...newTempLog, zone: e.target.value})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                >
                  <option value="">Select zone</option>
                  <option>Cold Storage A</option>
                  <option>Cold Storage B</option>
                  <option>Freezer Zone 1</option>
                  <option>Freezer Zone 2</option>
                  <option>Dry Storage</option>
                  <option>Loading Dock</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Temperature (°C)</label>
                <input 
                  type="number"
                  step="0.1"
                  placeholder="0.0"
                  value={newTempLog.temperature}
                  onChange={(e) => setNewTempLog({...newTempLog, temperature: e.target.value})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Humidity (%)</label>
                <input 
                  type="number"
                  placeholder="0"
                  value={newTempLog.humidity}
                  onChange={(e) => setNewTempLog({...newTempLog, humidity: e.target.value})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                />
              </div>
            </div>
            <div className="p-6 border-t border-[#E2E8F0] flex gap-3 justify-end">
              <button 
                onClick={() => setShowTempLogModal(false)}
                className="px-4 py-2 bg-white border border-[#E2E8F0] text-[#1E293B] font-medium rounded-lg hover:bg-[#F8FAFC]"
              >
                Cancel
              </button>
              <button 
                onClick={createTempLog}
                className="px-4 py-2 bg-[#0891b2] text-white font-medium rounded-lg hover:bg-[#06b6d4]"
              >
                Log Reading
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sample Test Modal */}
      {showSampleModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
            <div className="p-6 border-b border-[#E2E8F0] flex justify-between items-center">
              <h3 className="font-bold text-lg text-[#1E293B]">Create Sample Test</h3>
              <button onClick={() => setShowSampleModal(false)} className="text-[#64748B] hover:text-[#1E293B]">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Batch ID</label>
                <input 
                  type="text"
                  placeholder="BTH-XXXX"
                  value={newSample.batchId}
                  onChange={(e) => setNewSample({...newSample, batchId: e.target.value})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Product Name</label>
                <input 
                  type="text"
                  placeholder="Enter product name"
                  value={newSample.productName}
                  onChange={(e) => setNewSample({...newSample, productName: e.target.value})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Test Type</label>
                <select 
                  value={newSample.testType}
                  onChange={(e) => setNewSample({...newSample, testType: e.target.value})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                >
                  <option value="">Select test type</option>
                  <option>Microbiological</option>
                  <option>Chemical Analysis</option>
                  <option>Allergen Testing</option>
                  <option>Nutritional Analysis</option>
                  <option>Heavy Metals</option>
                  <option>Pesticide Residue</option>
                </select>
              </div>
            </div>
            <div className="p-6 border-t border-[#E2E8F0] flex gap-3 justify-end">
              <button 
                onClick={() => setShowSampleModal(false)}
                className="px-4 py-2 bg-white border border-[#E2E8F0] text-[#1E293B] font-medium rounded-lg hover:bg-[#F8FAFC]"
              >
                Cancel
              </button>
              <button 
                onClick={createSample}
                className="px-4 py-2 bg-[#0891b2] text-white font-medium rounded-lg hover:bg-[#06b6d4]"
              >
                Create Sample
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
