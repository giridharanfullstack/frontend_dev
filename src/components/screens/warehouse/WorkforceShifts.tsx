import React, { useState } from 'react';
import { Users, Clock, Zap, UserCheck, X, Download, Search, Plus, Calendar, TrendingUp, Award, AlertCircle, CheckCircle2, XCircle, Coffee } from 'lucide-react';
import { PageHeader } from '../../ui/page-header';
import { EmptyState } from '../../ui/ux-components';
import { toast } from 'sonner@2.0.3';

interface Staff {
  id: string;
  name: string;
  role: string;
  shift: 'morning' | 'afternoon' | 'night';
  status: 'active' | 'break' | 'offline';
  productivity: number;
  email: string;
  phone: string;
  joinDate: string;
  hourlyRate: number;
}

interface ShiftSchedule {
  id: string;
  date: string;
  shift: 'morning' | 'afternoon' | 'night';
  staffAssigned: string[];
  requiredStaff: number;
  status: 'full' | 'understaffed' | 'overstaffed';
}

interface Attendance {
  id: string;
  staffId: string;
  staffName: string;
  date: string;
  checkIn: string;
  checkOut: string;
  status: 'present' | 'late' | 'absent' | 'half-day';
  hoursWorked: number;
}

interface Performance {
  id: string;
  staffId: string;
  staffName: string;
  role: string;
  weeklyTarget: number;
  weeklyActual: number;
  accuracy: number;
  avgSpeed: number;
  rating: number;
}

interface LeaveRequest {
  id: string;
  staffId: string;
  staffName: string;
  leaveType: 'sick' | 'casual' | 'emergency' | 'vacation';
  startDate: string;
  endDate: string;
  days: number;
  status: 'pending' | 'approved' | 'rejected';
  reason: string;
}

interface Training {
  id: string;
  trainingId: string;
  title: string;
  type: string;
  date: string;
  duration: string;
  instructor: string;
  enrolled: number;
  capacity: number;
  status: 'scheduled' | 'in-progress' | 'completed';
}

export function WorkforceShifts() {
  const [activeTab, setActiveTab] = useState<'overview' | 'schedule' | 'attendance' | 'performance' | 'leave-requests' | 'training'>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [showRosterModal, setShowRosterModal] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showAttendanceModal, setShowAttendanceModal] = useState(false);
  const [showLeaveModal, setShowLeaveModal] = useState(false);
  const [showTrainingModal, setShowTrainingModal] = useState(false);
  
  const [staff, setStaff] = useState<Staff[]>([
    { id: '1', name: 'John Smith', role: 'Picker', shift: 'morning', status: 'active', productivity: 95, email: 'john.s@warehouse.com', phone: '+1-555-0101', joinDate: '2023-01-15', hourlyRate: 18 },
    { id: '2', name: 'Sarah Johnson', role: 'Packer', shift: 'morning', status: 'active', productivity: 88, email: 'sarah.j@warehouse.com', phone: '+1-555-0102', joinDate: '2023-03-20', hourlyRate: 17 },
    { id: '3', name: 'Mike Davis', role: 'Forklift Operator', shift: 'morning', status: 'break', productivity: 92, email: 'mike.d@warehouse.com', phone: '+1-555-0103', joinDate: '2022-11-10', hourlyRate: 22 },
    { id: '4', name: 'Emma Wilson', role: 'QC Inspector', shift: 'morning', status: 'active', productivity: 97, email: 'emma.w@warehouse.com', phone: '+1-555-0104', joinDate: '2023-05-08', hourlyRate: 20 },
    { id: '5', name: 'David Brown', role: 'Picker', shift: 'afternoon', status: 'offline', productivity: 85, email: 'david.b@warehouse.com', phone: '+1-555-0105', joinDate: '2023-07-12', hourlyRate: 18 },
    { id: '6', name: 'Lisa Anderson', role: 'Supervisor', shift: 'morning', status: 'active', productivity: 100, email: 'lisa.a@warehouse.com', phone: '+1-555-0106', joinDate: '2022-08-05', hourlyRate: 28 },
  ]);

  const [schedules, setSchedules] = useState<ShiftSchedule[]>([
    { id: '1', date: '2024-12-23', shift: 'morning', staffAssigned: ['1', '2', '3', '4', '6'], requiredStaff: 6, status: 'understaffed' },
    { id: '2', date: '2024-12-23', shift: 'afternoon', staffAssigned: ['5'], requiredStaff: 5, status: 'understaffed' },
    { id: '3', date: '2024-12-23', shift: 'night', staffAssigned: [], requiredStaff: 3, status: 'understaffed' },
    { id: '4', date: '2024-12-24', shift: 'morning', staffAssigned: ['1', '2', '4', '6'], requiredStaff: 4, status: 'full' },
  ]);

  const [attendance, setAttendance] = useState<Attendance[]>([
    { id: '1', staffId: '1', staffName: 'John Smith', date: '2024-12-22', checkIn: '06:00 AM', checkOut: '02:15 PM', status: 'present', hoursWorked: 8.25 },
    { id: '2', staffId: '2', staffName: 'Sarah Johnson', date: '2024-12-22', checkIn: '06:15 AM', checkOut: '02:00 PM', status: 'late', hoursWorked: 7.75 },
    { id: '3', staffId: '3', staffName: 'Mike Davis', date: '2024-12-22', checkIn: '05:55 AM', checkOut: '02:10 PM', status: 'present', hoursWorked: 8.25 },
    { id: '4', staffId: '4', staffName: 'Emma Wilson', date: '2024-12-22', checkIn: '06:00 AM', checkOut: '11:00 AM', status: 'half-day', hoursWorked: 5 },
    { id: '5', staffId: '5', staffName: 'David Brown', date: '2024-12-22', checkIn: '-', checkOut: '-', status: 'absent', hoursWorked: 0 },
  ]);

  const [performance, setPerformance] = useState<Performance[]>([
    { id: '1', staffId: '1', staffName: 'John Smith', role: 'Picker', weeklyTarget: 400, weeklyActual: 425, accuracy: 98, avgSpeed: 53, rating: 4.8 },
    { id: '2', staffId: '2', staffName: 'Sarah Johnson', role: 'Packer', weeklyTarget: 350, weeklyActual: 340, accuracy: 96, avgSpeed: 48, rating: 4.5 },
    { id: '3', staffId: '3', staffName: 'Mike Davis', role: 'Forklift Operator', weeklyTarget: 300, weeklyActual: 310, accuracy: 99, avgSpeed: 52, rating: 4.7 },
    { id: '4', staffId: '4', staffName: 'Emma Wilson', role: 'QC Inspector', weeklyTarget: 200, weeklyActual: 215, accuracy: 100, avgSpeed: 54, rating: 5.0 },
  ]);

  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([
    { id: '1', staffId: '2', staffName: 'Sarah Johnson', leaveType: 'sick', startDate: '2024-12-23', endDate: '2024-12-23', days: 1, status: 'pending', reason: 'Fever' },
    { id: '2', staffId: '5', staffName: 'David Brown', leaveType: 'vacation', startDate: '2024-12-25', endDate: '2024-12-27', days: 3, status: 'approved', reason: 'Family trip' },
    { id: '3', staffId: '3', staffName: 'Mike Davis', leaveType: 'casual', startDate: '2024-12-24', endDate: '2024-12-24', days: 1, status: 'pending', reason: 'Personal work' },
  ]);

  const [trainings, setTrainings] = useState<Training[]>([
    { id: '1', trainingId: 'TRN-2401', title: 'Forklift Safety Certification', type: 'Safety', date: '2024-12-28', duration: '4 hours', instructor: 'Michael Chen', enrolled: 8, capacity: 10, status: 'scheduled' },
    { id: '2', trainingId: 'TRN-2402', title: 'Quality Control Standards', type: 'Quality', date: '2024-12-26', duration: '3 hours', instructor: 'Lisa Anderson', enrolled: 12, capacity: 15, status: 'in-progress' },
    { id: '3', trainingId: 'TRN-2403', title: 'Warehouse Management System', type: 'Technical', date: '2024-12-20', duration: '6 hours', instructor: 'David Park', enrolled: 15, capacity: 15, status: 'completed' },
  ]);

  const [newStaff, setNewStaff] = useState({
    name: '',
    role: '',
    shift: 'morning' as const,
    email: '',
    phone: '',
    hourlyRate: '',
  });

  const [newSchedule, setNewSchedule] = useState({
    date: '',
    shift: 'morning' as 'morning' | 'afternoon' | 'night',
    requiredStaff: '',
  });

  const [newAttendance, setNewAttendance] = useState({
    staffId: '',
    date: '',
    checkIn: '',
    checkOut: '',
  });

  const [newLeave, setNewLeave] = useState({
    staffId: '',
    leaveType: 'casual' as 'sick' | 'casual' | 'emergency' | 'vacation',
    startDate: '',
    endDate: '',
    reason: '',
  });

  const [newTraining, setNewTraining] = useState({
    title: '',
    type: '',
    date: '',
    duration: '',
    instructor: '',
    capacity: '',
  });

  const addStaff = () => {
    if (newStaff.name && newStaff.role) {
      const member: Staff = {
        id: Date.now().toString(),
        name: newStaff.name,
        role: newStaff.role,
        shift: newStaff.shift,
        status: 'offline',
        productivity: 0,
        email: newStaff.email,
        phone: newStaff.phone,
        joinDate: new Date().toISOString().split('T')[0],
        hourlyRate: parseFloat(newStaff.hourlyRate) || 18,
      };
      setStaff([...staff, member]);
      setNewStaff({ name: '', role: '', shift: 'morning', email: '', phone: '', hourlyRate: '' });
      setShowRosterModal(false);
    }
  };

  const createSchedule = () => {
    if (newSchedule.date && newSchedule.requiredStaff) {
      const schedule: ShiftSchedule = {
        id: Date.now().toString(),
        date: newSchedule.date,
        shift: newSchedule.shift,
        staffAssigned: [],
        requiredStaff: parseInt(newSchedule.requiredStaff),
        status: 'understaffed',
      };
      setSchedules([...schedules, schedule]);
      setNewSchedule({ date: '', shift: 'morning', requiredStaff: '' });
      setShowScheduleModal(false);
    }
  };

  const logAttendance = () => {
    if (newAttendance.staffId && newAttendance.date) {
      const staffMember = staff.find(s => s.id === newAttendance.staffId);
      const checkInTime = new Date(`2000-01-01 ${newAttendance.checkIn}`);
      const checkOutTime = new Date(`2000-01-01 ${newAttendance.checkOut}`);
      const hoursWorked = (checkOutTime.getTime() - checkInTime.getTime()) / (1000 * 60 * 60);
      
      let status: 'present' | 'late' | 'absent' | 'half-day' = 'present';
      if (hoursWorked < 4) status = 'half-day';
      else if (checkInTime.getHours() > 6) status = 'late';
      
      const record: Attendance = {
        id: Date.now().toString(),
        staffId: newAttendance.staffId,
        staffName: staffMember?.name || 'Unknown',
        date: newAttendance.date,
        checkIn: newAttendance.checkIn,
        checkOut: newAttendance.checkOut,
        status,
        hoursWorked: Math.round(hoursWorked * 100) / 100,
      };
      setAttendance([record, ...attendance]);
      setNewAttendance({ staffId: '', date: '', checkIn: '', checkOut: '' });
      setShowAttendanceModal(false);
    }
  };

  const createLeaveRequest = () => {
    if (newLeave.staffId && newLeave.startDate && newLeave.endDate) {
      const staffMember = staff.find(s => s.id === newLeave.staffId);
      const start = new Date(newLeave.startDate);
      const end = new Date(newLeave.endDate);
      const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
      
      const leave: LeaveRequest = {
        id: Date.now().toString(),
        staffId: newLeave.staffId,
        staffName: staffMember?.name || 'Unknown',
        leaveType: newLeave.leaveType,
        startDate: newLeave.startDate,
        endDate: newLeave.endDate,
        days,
        status: 'pending',
        reason: newLeave.reason,
      };
      setLeaveRequests([leave, ...leaveRequests]);
      setNewLeave({ staffId: '', leaveType: 'casual', startDate: '', endDate: '', reason: '' });
      setShowLeaveModal(false);
    }
  };

  const createTraining = () => {
    if (newTraining.title && newTraining.date) {
      const training: Training = {
        id: Date.now().toString(),
        trainingId: `TRN-${Math.floor(Math.random() * 10000)}`,
        title: newTraining.title,
        type: newTraining.type,
        date: newTraining.date,
        duration: newTraining.duration,
        instructor: newTraining.instructor,
        enrolled: 0,
        capacity: parseInt(newTraining.capacity) || 10,
        status: 'scheduled',
      };
      setTrainings([training, ...trainings]);
      setNewTraining({ title: '', type: '', date: '', duration: '', instructor: '', capacity: '' });
      setShowTrainingModal(false);
    }
  };

  const updateLeaveStatus = (id: string, status: 'approved' | 'rejected') => {
    setLeaveRequests(leaveRequests.map(l => 
      l.id === id ? { ...l, status } : l
    ));
  };

  const updateStaffStatus = (id: string, status: 'active' | 'break' | 'offline') => {
    setStaff(staff.map(s => 
      s.id === id ? { ...s, status } : s
    ));
  };

  const exportData = () => {
    const today = new Date().toISOString().split('T')[0];
    let csvData: any[] = [];

    if (activeTab === 'schedule') {
      csvData = [
        ['Shift Schedule Report', `Date: ${today}`],
        [''],
        ['Date', 'Shift', 'Required Staff', 'Assigned Staff', 'Status'],
        ...schedules.map(s => [s.date, s.shift, s.requiredStaff, s.staffAssigned.length, s.status]),
      ];
    } else if (activeTab === 'attendance') {
      csvData = [
        ['Attendance Report', `Date: ${today}`],
        [''],
        ['Staff Name', 'Date', 'Check In', 'Check Out', 'Hours Worked', 'Status'],
        ...attendance.map(a => [a.staffName, a.date, a.checkIn, a.checkOut, a.hoursWorked, a.status]),
      ];
    } else if (activeTab === 'performance') {
      csvData = [
        ['Performance Report', `Date: ${today}`],
        [''],
        ['Staff Name', 'Role', 'Weekly Target', 'Weekly Actual', 'Accuracy %', 'Avg Speed', 'Rating'],
        ...performance.map(p => [p.staffName, p.role, p.weeklyTarget, p.weeklyActual, p.accuracy, p.avgSpeed, p.rating]),
      ];
    } else if (activeTab === 'leave-requests') {
      csvData = [
        ['Leave Requests Report', `Date: ${today}`],
        [''],
        ['Staff Name', 'Leave Type', 'Start Date', 'End Date', 'Days', 'Status', 'Reason'],
        ...leaveRequests.map(l => [l.staffName, l.leaveType, l.startDate, l.endDate, l.days, l.status, l.reason]),
      ];
    } else if (activeTab === 'training') {
      csvData = [
        ['Training Programs Report', `Date: ${today}`],
        [''],
        ['Training ID', 'Title', 'Type', 'Date', 'Duration', 'Instructor', 'Enrolled/Capacity', 'Status'],
        ...trainings.map(t => [t.trainingId, t.title, t.type, t.date, t.duration, t.instructor, `${t.enrolled}/${t.capacity}`, t.status]),
      ];
    } else {
      csvData = [
        ['Workforce & Shifts Report', `Date: ${today}`],
        [''],
        ['Summary Metrics'],
        ['Total Staff', staff.length.toString()],
        ['Active Staff', staff.filter(s => s.status === 'active').length.toString()],
        ['Avg Productivity', `${Math.round(staff.reduce((sum, s) => sum + s.productivity, 0) / staff.length)} UPH`],
        [''],
        ['Staff Details'],
        ['Name', 'Role', 'Shift', 'Status', 'Productivity (UPH)', 'Email', 'Phone', 'Join Date', 'Hourly Rate'],
        ...staff.map(s => [s.name, s.role, s.shift, s.status, s.productivity.toString(), s.email, s.phone, s.joinDate, `$${s.hourlyRate}`]),
      ];
    }
    
    const csv = csvData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `workforce-${activeTab}-${today}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const filteredStaff = staff.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredSchedules = schedules.filter(s =>
    s.date.includes(searchTerm) || s.shift.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredAttendance = attendance.filter(a =>
    a.staffName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.date.includes(searchTerm)
  );

  const filteredPerformance = performance.filter(p =>
    p.staffName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredLeaves = leaveRequests.filter(l =>
    l.staffName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredTrainings = trainings.filter(t =>
    t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeStaff = staff.filter(s => s.status === 'active').length;
  const avgProductivity = Math.round(staff.reduce((sum, s) => sum + s.productivity, 0) / staff.length);
  const attendanceRate = attendance.length > 0 
    ? Math.round((attendance.filter(a => a.status === 'present' || a.status === 'late').length / attendance.length) * 100) 
    : 96;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Workforce & Shifts"
        subtitle="Shift rostering, staff performance, and labor productivity"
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
              key="staff"
              onClick={() => setShowRosterModal(true)}
              className="px-4 py-2 bg-[#0891b2] text-white font-medium rounded-lg hover:bg-[#06b6d4] flex items-center gap-2"
            >
              <Plus size={16} />
              Add Staff
            </button>
          ),
          activeTab === 'schedule' && (
            <button 
              key="schedule"
              onClick={() => setShowScheduleModal(true)}
              className="px-4 py-2 bg-[#0891b2] text-white font-medium rounded-lg hover:bg-[#06b6d4] flex items-center gap-2"
            >
              <Plus size={16} />
              Create Schedule
            </button>
          ),
          activeTab === 'attendance' && (
            <button 
              key="attendance"
              onClick={() => setShowAttendanceModal(true)}
              className="px-4 py-2 bg-[#0891b2] text-white font-medium rounded-lg hover:bg-[#06b6d4] flex items-center gap-2"
            >
              <Plus size={16} />
              Log Attendance
            </button>
          ),
          activeTab === 'leave-requests' && (
            <button 
              key="leave"
              onClick={() => setShowLeaveModal(true)}
              className="px-4 py-2 bg-[#0891b2] text-white font-medium rounded-lg hover:bg-[#06b6d4] flex items-center gap-2"
            >
              <Plus size={16} />
              New Request
            </button>
          ),
          activeTab === 'training' && (
            <button 
              key="training"
              onClick={() => setShowTrainingModal(true)}
              className="px-4 py-2 bg-[#0891b2] text-white font-medium rounded-lg hover:bg-[#06b6d4] flex items-center gap-2"
            >
              <Plus size={16} />
              Add Training
            </button>
          )
        ]}
      />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Users size={18} /></div>
            <span className="text-sm font-bold text-[#64748B]">Total Staff</span>
          </div>
          <p className="text-2xl font-bold text-[#1E293B]">{staff.length}</p>
          <p className="text-xs text-green-600 font-bold">{activeStaff} Active</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-purple-50 text-purple-600 rounded-lg"><Clock size={18} /></div>
            <span className="text-sm font-bold text-[#64748B]">Shifts</span>
          </div>
          <p className="text-2xl font-bold text-[#1E293B]">{schedules.length}</p>
          <p className="text-xs text-[#64748B]">Scheduled</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-cyan-50 text-cyan-600 rounded-lg"><Zap size={18} /></div>
            <span className="text-sm font-bold text-[#64748B]">Productivity</span>
          </div>
          <p className="text-2xl font-bold text-[#1E293B]">{avgProductivity}</p>
          <p className="text-xs text-green-600 font-bold">UPH Average</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-green-50 text-green-600 rounded-lg"><UserCheck size={18} /></div>
            <span className="text-sm font-bold text-[#64748B]">Attendance</span>
          </div>
          <p className="text-2xl font-bold text-[#1E293B]">{attendanceRate}%</p>
          <p className="text-xs text-[#64748B]">This Week</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-[#E2E8F0] shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg"><Calendar size={18} /></div>
            <span className="text-sm font-bold text-[#64748B]">Leave Requests</span>
          </div>
          <p className="text-2xl font-bold text-[#1E293B]">{leaveRequests.filter(l => l.status === 'pending').length}</p>
          <p className="text-xs text-[#64748B]">Pending</p>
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
          onClick={() => { setActiveTab('schedule'); setSearchTerm(''); }}
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'schedule' ? 'border-[#0891b2] text-[#0891b2]' : 'border-transparent text-[#64748B] hover:text-[#1E293B]'
          }`}
        >
          Shift Schedule
        </button>
        <button
          onClick={() => { setActiveTab('attendance'); setSearchTerm(''); }}
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'attendance' ? 'border-[#0891b2] text-[#0891b2]' : 'border-transparent text-[#64748B] hover:text-[#1E293B]'
          }`}
        >
          Attendance
        </button>
        <button
          onClick={() => { setActiveTab('performance'); setSearchTerm(''); }}
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'performance' ? 'border-[#0891b2] text-[#0891b2]' : 'border-transparent text-[#64748B] hover:text-[#1E293B]'
          }`}
        >
          Performance
        </button>
        <button
          onClick={() => { setActiveTab('leave-requests'); setSearchTerm(''); }}
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'leave-requests' ? 'border-[#0891b2] text-[#0891b2]' : 'border-transparent text-[#64748B] hover:text-[#1E293B]'
          }`}
        >
          Leave Requests
        </button>
        <button
          onClick={() => { setActiveTab('training'); setSearchTerm(''); }}
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'training' ? 'border-[#0891b2] text-[#0891b2]' : 'border-transparent text-[#64748B] hover:text-[#1E293B]'
          }`}
        >
          Training
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
            <h3 className="font-bold text-[#1E293B] mb-3">Current Shift Roster</h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
              <input 
                type="text"
                placeholder="Search staff by name or role..."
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
                  <th className="px-6 py-3">Name</th>
                  <th className="px-6 py-3">Role</th>
                  <th className="px-6 py-3">Shift</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Productivity</th>
                  <th className="px-6 py-3">Contact</th>
                  <th className="px-6 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {filteredStaff.map(member => (
                  <tr key={member.id} className="hover:bg-[#F8FAFC]">
                    <td className="px-6 py-4 font-medium text-[#1E293B]">{member.name}</td>
                    <td className="px-6 py-4 text-[#64748B]">{member.role}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        member.shift === 'morning' ? 'bg-blue-100 text-blue-700' :
                        member.shift === 'afternoon' ? 'bg-amber-100 text-amber-700' :
                        'bg-purple-100 text-purple-700'
                      }`}>
                        {member.shift.charAt(0).toUpperCase() + member.shift.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        member.status === 'active' ? 'bg-green-100 text-green-700' :
                        member.status === 'break' ? 'bg-amber-100 text-amber-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {member.status.charAt(0).toUpperCase() + member.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden max-w-[100px]">
                          <div 
                            className={`h-full ${member.productivity >= 90 ? 'bg-green-500' : member.productivity >= 70 ? 'bg-amber-500' : 'bg-red-500'}`}
                            style={{ width: `${member.productivity}%` }}
                          />
                        </div>
                        <span className="text-xs font-mono text-[#64748B] min-w-[40px]">{member.productivity}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-xs text-[#64748B]">
                        <p>{member.email}</p>
                        <p>{member.phone}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-[#0891b2] hover:underline text-xs font-bold">
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Shift Schedule Tab */}
      {activeTab === 'schedule' && (
        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
              <input 
                type="text"
                placeholder="Search by date or shift..."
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
                  <th className="px-6 py-3">Date</th>
                  <th className="px-6 py-3">Shift</th>
                  <th className="px-6 py-3">Required Staff</th>
                  <th className="px-6 py-3">Assigned Staff</th>
                  <th className="px-6 py-3">Coverage</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {filteredSchedules.map(schedule => {
                  const coverage = Math.round((schedule.staffAssigned.length / schedule.requiredStaff) * 100);
                  return (
                    <tr key={schedule.id} className="hover:bg-[#F8FAFC]">
                      <td className="px-6 py-4 font-medium text-[#1E293B]">{schedule.date}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          schedule.shift === 'morning' ? 'bg-blue-100 text-blue-700' :
                          schedule.shift === 'afternoon' ? 'bg-amber-100 text-amber-700' :
                          'bg-purple-100 text-purple-700'
                        }`}>
                          {schedule.shift.charAt(0).toUpperCase() + schedule.shift.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-[#64748B]">{schedule.requiredStaff}</td>
                      <td className="px-6 py-4 font-medium text-[#1E293B]">{schedule.staffAssigned.length}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-24 bg-[#E2E8F0] rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${
                                coverage >= 100 ? 'bg-green-500' :
                                coverage >= 80 ? 'bg-amber-500' :
                                'bg-red-500'
                              }`}
                              style={{ width: `${Math.min(coverage, 100)}%` }}
                            ></div>
                          </div>
                          <span className="text-xs font-medium text-[#64748B]">{coverage}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          schedule.status === 'full' ? 'bg-[#D1FAE5] text-[#065F46]' :
                          schedule.status === 'overstaffed' ? 'bg-[#E0F2FE] text-[#0284C7]' :
                          'bg-[#FEE2E2] text-[#991B1B]'
                        }`}>
                          {schedule.status === 'understaffed' ? 'Understaffed' :
                           schedule.status === 'overstaffed' ? 'Overstaffed' :
                           'Full'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-[#0891b2] hover:underline text-xs font-bold">
                          Assign Staff
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Attendance Tab */}
      {activeTab === 'attendance' && (
        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
              <input 
                type="text"
                placeholder="Search by staff name or date..."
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
                  <th className="px-6 py-3">Staff Name</th>
                  <th className="px-6 py-3">Date</th>
                  <th className="px-6 py-3">Check In</th>
                  <th className="px-6 py-3">Check Out</th>
                  <th className="px-6 py-3">Hours Worked</th>
                  <th className="px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {filteredAttendance.map(record => (
                  <tr key={record.id} className="hover:bg-[#F8FAFC]">
                    <td className="px-6 py-4 font-medium text-[#1E293B]">{record.staffName}</td>
                    <td className="px-6 py-4 text-[#64748B]">{record.date}</td>
                    <td className="px-6 py-4 text-[#64748B]">{record.checkIn}</td>
                    <td className="px-6 py-4 text-[#64748B]">{record.checkOut}</td>
                    <td className="px-6 py-4 font-medium text-[#1E293B]">{record.hoursWorked}h</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        record.status === 'present' ? 'bg-[#D1FAE5] text-[#065F46]' :
                        record.status === 'late' ? 'bg-[#FEF3C7] text-[#92400E]' :
                        record.status === 'half-day' ? 'bg-[#E0F2FE] text-[#0284C7]' :
                        'bg-[#FEE2E2] text-[#991B1B]'
                      }`}>
                        {record.status === 'half-day' ? 'Half Day' :
                         record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Performance Tab */}
      {activeTab === 'performance' && (
        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
              <input 
                type="text"
                placeholder="Search by staff name or role..."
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
                  <th className="px-6 py-3">Staff Name</th>
                  <th className="px-6 py-3">Role</th>
                  <th className="px-6 py-3">Weekly Target</th>
                  <th className="px-6 py-3">Weekly Actual</th>
                  <th className="px-6 py-3">Achievement</th>
                  <th className="px-6 py-3">Accuracy</th>
                  <th className="px-6 py-3">Avg Speed</th>
                  <th className="px-6 py-3">Rating</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {filteredPerformance.map(perf => {
                  const achievement = Math.round((perf.weeklyActual / perf.weeklyTarget) * 100);
                  return (
                    <tr key={perf.id} className="hover:bg-[#F8FAFC]">
                      <td className="px-6 py-4 font-medium text-[#1E293B]">{perf.staffName}</td>
                      <td className="px-6 py-4 text-[#64748B]">{perf.role}</td>
                      <td className="px-6 py-4 text-[#64748B]">{perf.weeklyTarget}</td>
                      <td className="px-6 py-4 font-medium text-[#1E293B]">{perf.weeklyActual}</td>
                      <td className="px-6 py-4">
                        <span className={`font-bold ${
                          achievement >= 100 ? 'text-green-600' :
                          achievement >= 80 ? 'text-amber-600' :
                          'text-red-600'
                        }`}>
                          {achievement}%
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-medium text-[#1E293B]">{perf.accuracy}%</span>
                      </td>
                      <td className="px-6 py-4 text-[#64748B]">{perf.avgSpeed} UPH</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1">
                          <Award size={14} className="text-amber-500" />
                          <span className="font-bold text-[#1E293B]">{perf.rating}</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Leave Requests Tab */}
      {activeTab === 'leave-requests' && (
        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
              <input 
                type="text"
                placeholder="Search by staff name..."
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
                  <th className="px-6 py-3">Staff Name</th>
                  <th className="px-6 py-3">Leave Type</th>
                  <th className="px-6 py-3">Start Date</th>
                  <th className="px-6 py-3">End Date</th>
                  <th className="px-6 py-3">Days</th>
                  <th className="px-6 py-3">Reason</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {filteredLeaves.map(leave => (
                  <tr key={leave.id} className="hover:bg-[#F8FAFC]">
                    <td className="px-6 py-4 font-medium text-[#1E293B]">{leave.staffName}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        leave.leaveType === 'sick' ? 'bg-red-100 text-red-700' :
                        leave.leaveType === 'casual' ? 'bg-blue-100 text-blue-700' :
                        leave.leaveType === 'emergency' ? 'bg-orange-100 text-orange-700' :
                        'bg-purple-100 text-purple-700'
                      }`}>
                        {leave.leaveType.charAt(0).toUpperCase() + leave.leaveType.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-[#64748B]">{leave.startDate}</td>
                    <td className="px-6 py-4 text-[#64748B]">{leave.endDate}</td>
                    <td className="px-6 py-4 font-medium text-[#1E293B]">{leave.days}</td>
                    <td className="px-6 py-4 text-[#64748B]">{leave.reason}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        leave.status === 'approved' ? 'bg-[#D1FAE5] text-[#065F46]' :
                        leave.status === 'rejected' ? 'bg-[#FEE2E2] text-[#991B1B]' :
                        'bg-[#F1F5F9] text-[#64748B]'
                      }`}>
                        {leave.status.charAt(0).toUpperCase() + leave.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {leave.status === 'pending' && (
                        <div className="flex items-center gap-2 justify-end">
                          <button 
                            onClick={() => updateLeaveStatus(leave.id, 'approved')}
                            className="text-green-600 hover:underline text-xs font-bold"
                          >
                            Approve
                          </button>
                          <button 
                            onClick={() => updateLeaveStatus(leave.id, 'rejected')}
                            className="text-red-600 hover:underline text-xs font-bold"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Training Tab */}
      {activeTab === 'training' && (
        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
              <input 
                type="text"
                placeholder="Search training programs..."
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
                  <th className="px-6 py-3">Training ID</th>
                  <th className="px-6 py-3">Title</th>
                  <th className="px-6 py-3">Type</th>
                  <th className="px-6 py-3">Date</th>
                  <th className="px-6 py-3">Duration</th>
                  <th className="px-6 py-3">Instructor</th>
                  <th className="px-6 py-3">Enrollment</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {filteredTrainings.map(training => {
                  const enrollmentRate = Math.round((training.enrolled / training.capacity) * 100);
                  return (
                    <tr key={training.id} className="hover:bg-[#F8FAFC]">
                      <td className="px-6 py-4 font-mono text-xs text-[#475569]">{training.trainingId}</td>
                      <td className="px-6 py-4 font-medium text-[#1E293B]">{training.title}</td>
                      <td className="px-6 py-4 text-[#64748B]">{training.type}</td>
                      <td className="px-6 py-4 text-[#64748B]">{training.date}</td>
                      <td className="px-6 py-4 text-[#64748B]">{training.duration}</td>
                      <td className="px-6 py-4 text-[#64748B]">{training.instructor}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-[#1E293B]">{training.enrolled}/{training.capacity}</span>
                          <span className={`text-xs ${enrollmentRate >= 80 ? 'text-green-600' : 'text-amber-600'}`}>
                            ({enrollmentRate}%)
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          training.status === 'completed' ? 'bg-[#D1FAE5] text-[#065F46]' :
                          training.status === 'in-progress' ? 'bg-[#E0F2FE] text-[#0284C7]' :
                          'bg-[#F1F5F9] text-[#64748B]'
                        }`}>
                          {training.status === 'in-progress' ? 'In Progress' :
                           training.status.charAt(0).toUpperCase() + training.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-[#0891b2] hover:underline text-xs font-bold">
                          View Details
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Staff Modal */}
      {showRosterModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
            <div className="p-6 border-b border-[#E2E8F0] flex justify-between items-center">
              <h3 className="font-bold text-lg text-[#1E293B]">Add New Staff Member</h3>
              <button onClick={() => setShowRosterModal(false)} className="text-[#64748B] hover:text-[#1E293B]">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Full Name</label>
                <input 
                  type="text"
                  placeholder="Enter name"
                  value={newStaff.name}
                  onChange={(e) => setNewStaff({...newStaff, name: e.target.value})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Email</label>
                <input 
                  type="email"
                  placeholder="email@warehouse.com"
                  value={newStaff.email}
                  onChange={(e) => setNewStaff({...newStaff, email: e.target.value})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Phone</label>
                <input 
                  type="tel"
                  placeholder="+1-555-0000"
                  value={newStaff.phone}
                  onChange={(e) => setNewStaff({...newStaff, phone: e.target.value})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Role</label>
                <select 
                  value={newStaff.role}
                  onChange={(e) => setNewStaff({...newStaff, role: e.target.value})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                >
                  <option value="">Select role</option>
                  <option>Picker</option>
                  <option>Packer</option>
                  <option>Forklift Operator</option>
                  <option>QC Inspector</option>
                  <option>Supervisor</option>
                  <option>Warehouse Manager</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Shift</label>
                <select 
                  value={newStaff.shift}
                  onChange={(e) => setNewStaff({...newStaff, shift: e.target.value as any})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                >
                  <option value="morning">Morning (6AM - 2PM)</option>
                  <option value="afternoon">Afternoon (2PM - 10PM)</option>
                  <option value="night">Night (10PM - 6AM)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Hourly Rate ($)</label>
                <input 
                  type="number"
                  placeholder="18.00"
                  value={newStaff.hourlyRate}
                  onChange={(e) => setNewStaff({...newStaff, hourlyRate: e.target.value})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                />
              </div>
            </div>
            <div className="p-6 border-t border-[#E2E8F0] flex gap-3 justify-end">
              <button 
                onClick={() => setShowRosterModal(false)}
                className="px-4 py-2 bg-white border border-[#E2E8F0] text-[#1E293B] font-medium rounded-lg hover:bg-[#F8FAFC]"
              >
                Cancel
              </button>
              <button 
                onClick={addStaff}
                className="px-4 py-2 bg-[#0891b2] text-white font-medium rounded-lg hover:bg-[#06b6d4]"
              >
                Add Staff
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Schedule Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
            <div className="p-6 border-b border-[#E2E8F0] flex justify-between items-center">
              <h3 className="font-bold text-lg text-[#1E293B]">Create Shift Schedule</h3>
              <button onClick={() => setShowScheduleModal(false)} className="text-[#64748B] hover:text-[#1E293B]">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Date</label>
                <input 
                  type="date"
                  value={newSchedule.date}
                  onChange={(e) => setNewSchedule({...newSchedule, date: e.target.value})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Shift</label>
                <select 
                  value={newSchedule.shift}
                  onChange={(e) => setNewSchedule({...newSchedule, shift: e.target.value as any})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                >
                  <option value="morning">Morning (6AM - 2PM)</option>
                  <option value="afternoon">Afternoon (2PM - 10PM)</option>
                  <option value="night">Night (10PM - 6AM)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Required Staff</label>
                <input 
                  type="number"
                  placeholder="5"
                  value={newSchedule.requiredStaff}
                  onChange={(e) => setNewSchedule({...newSchedule, requiredStaff: e.target.value})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                />
              </div>
            </div>
            <div className="p-6 border-t border-[#E2E8F0] flex gap-3 justify-end">
              <button 
                onClick={() => setShowScheduleModal(false)}
                className="px-4 py-2 bg-white border border-[#E2E8F0] text-[#1E293B] font-medium rounded-lg hover:bg-[#F8FAFC]"
              >
                Cancel
              </button>
              <button 
                onClick={createSchedule}
                className="px-4 py-2 bg-[#0891b2] text-white font-medium rounded-lg hover:bg-[#06b6d4]"
              >
                Create Schedule
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Log Attendance Modal */}
      {showAttendanceModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
            <div className="p-6 border-b border-[#E2E8F0] flex justify-between items-center">
              <h3 className="font-bold text-lg text-[#1E293B]">Log Attendance</h3>
              <button onClick={() => setShowAttendanceModal(false)} className="text-[#64748B] hover:text-[#1E293B]">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Staff Member</label>
                <select 
                  value={newAttendance.staffId}
                  onChange={(e) => setNewAttendance({...newAttendance, staffId: e.target.value})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                >
                  <option value="">Select staff</option>
                  {staff.map(s => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Date</label>
                <input 
                  type="date"
                  value={newAttendance.date}
                  onChange={(e) => setNewAttendance({...newAttendance, date: e.target.value})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-[#1E293B] mb-2">Check In</label>
                  <input 
                    type="time"
                    value={newAttendance.checkIn}
                    onChange={(e) => setNewAttendance({...newAttendance, checkIn: e.target.value})}
                    className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1E293B] mb-2">Check Out</label>
                  <input 
                    type="time"
                    value={newAttendance.checkOut}
                    onChange={(e) => setNewAttendance({...newAttendance, checkOut: e.target.value})}
                    className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                  />
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-[#E2E8F0] flex gap-3 justify-end">
              <button 
                onClick={() => setShowAttendanceModal(false)}
                className="px-4 py-2 bg-white border border-[#E2E8F0] text-[#1E293B] font-medium rounded-lg hover:bg-[#F8FAFC]"
              >
                Cancel
              </button>
              <button 
                onClick={logAttendance}
                className="px-4 py-2 bg-[#0891b2] text-white font-medium rounded-lg hover:bg-[#06b6d4]"
              >
                Log Attendance
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Leave Request Modal */}
      {showLeaveModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
            <div className="p-6 border-b border-[#E2E8F0] flex justify-between items-center">
              <h3 className="font-bold text-lg text-[#1E293B]">New Leave Request</h3>
              <button onClick={() => setShowLeaveModal(false)} className="text-[#64748B] hover:text-[#1E293B]">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Staff Member</label>
                <select 
                  value={newLeave.staffId}
                  onChange={(e) => setNewLeave({...newLeave, staffId: e.target.value})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                >
                  <option value="">Select staff</option>
                  {staff.map(s => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Leave Type</label>
                <select 
                  value={newLeave.leaveType}
                  onChange={(e) => setNewLeave({...newLeave, leaveType: e.target.value as any})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                >
                  <option value="casual">Casual Leave</option>
                  <option value="sick">Sick Leave</option>
                  <option value="emergency">Emergency Leave</option>
                  <option value="vacation">Vacation</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-[#1E293B] mb-2">Start Date</label>
                  <input 
                    type="date"
                    value={newLeave.startDate}
                    onChange={(e) => setNewLeave({...newLeave, startDate: e.target.value})}
                    className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1E293B] mb-2">End Date</label>
                  <input 
                    type="date"
                    value={newLeave.endDate}
                    onChange={(e) => setNewLeave({...newLeave, endDate: e.target.value})}
                    className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Reason</label>
                <textarea 
                  value={newLeave.reason}
                  onChange={(e) => setNewLeave({...newLeave, reason: e.target.value})}
                  placeholder="Enter reason for leave..."
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2] resize-none"
                  rows={3}
                />
              </div>
            </div>
            <div className="p-6 border-t border-[#E2E8F0] flex gap-3 justify-end">
              <button 
                onClick={() => setShowLeaveModal(false)}
                className="px-4 py-2 bg-white border border-[#E2E8F0] text-[#1E293B] font-medium rounded-lg hover:bg-[#F8FAFC]"
              >
                Cancel
              </button>
              <button 
                onClick={createLeaveRequest}
                className="px-4 py-2 bg-[#0891b2] text-white font-medium rounded-lg hover:bg-[#06b6d4]"
              >
                Submit Request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Training Modal */}
      {showTrainingModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
            <div className="p-6 border-b border-[#E2E8F0] flex justify-between items-center">
              <h3 className="font-bold text-lg text-[#1E293B]">Add Training Program</h3>
              <button onClick={() => setShowTrainingModal(false)} className="text-[#64748B] hover:text-[#1E293B]">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Training Title</label>
                <input 
                  type="text"
                  placeholder="Enter training title"
                  value={newTraining.title}
                  onChange={(e) => setNewTraining({...newTraining, title: e.target.value})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Type</label>
                <select 
                  value={newTraining.type}
                  onChange={(e) => setNewTraining({...newTraining, type: e.target.value})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                >
                  <option value="">Select type</option>
                  <option>Safety</option>
                  <option>Quality</option>
                  <option>Technical</option>
                  <option>Operational</option>
                  <option>Leadership</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-[#1E293B] mb-2">Date</label>
                  <input 
                    type="date"
                    value={newTraining.date}
                    onChange={(e) => setNewTraining({...newTraining, date: e.target.value})}
                    className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1E293B] mb-2">Duration</label>
                  <input 
                    type="text"
                    placeholder="4 hours"
                    value={newTraining.duration}
                    onChange={(e) => setNewTraining({...newTraining, duration: e.target.value})}
                    className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Instructor</label>
                <input 
                  type="text"
                  placeholder="Instructor name"
                  value={newTraining.instructor}
                  onChange={(e) => setNewTraining({...newTraining, instructor: e.target.value})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Capacity</label>
                <input 
                  type="number"
                  placeholder="10"
                  value={newTraining.capacity}
                  onChange={(e) => setNewTraining({...newTraining, capacity: e.target.value})}
                  className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891b2]"
                />
              </div>
            </div>
            <div className="p-6 border-t border-[#E2E8F0] flex gap-3 justify-end">
              <button 
                onClick={() => setShowTrainingModal(false)}
                className="px-4 py-2 bg-white border border-[#E2E8F0] text-[#1E293B] font-medium rounded-lg hover:bg-[#F8FAFC]"
              >
                Cancel
              </button>
              <button 
                onClick={createTraining}
                className="px-4 py-2 bg-[#0891b2] text-white font-medium rounded-lg hover:bg-[#06b6d4]"
              >
                Add Training
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
