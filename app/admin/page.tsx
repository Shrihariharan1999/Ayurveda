'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Lock, Search, Calendar, User, MapPin, Mail, 
  Phone, Clock, LogOut, ClipboardList, ShoppingBag, 
  Filter, Sparkles, RefreshCw, ChevronRight, CheckCircle2,
  ShieldCheck, ArrowLeft, HeartPulse, UserCheck, BookOpen
} from 'lucide-react';

interface Appointment {
  id: number;
  name: string;
  email?: string;
  age?: string;
  locality?: string;
  phone: string;
  service: string;
  doctor: string;
  date: string;
  time: string;
  notes: string;
  created_at: string;
}

interface Order {
  id: number;
  customer_name: string;
  email: string;
  phone: string;
  products: string;
  total: number;
  status: string;
  created_at: string;
}

export default function AdminPage() {
  const [passcode, setPasscode] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'appointments' | 'orders' | 'patients'>('appointments');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatientPhone, setSelectedPatientPhone] = useState<string | null>(null);

  // Load passcode from sessionStorage if exists
  useEffect(() => {
    const savedPasscode = sessionStorage.getItem('admin_passcode');
    if (savedPasscode) {
      verifyPasscode(savedPasscode);
    }
  }, []);

  const verifyPasscode = async (codeToVerify: string) => {
    setIsVerifying(true);
    setAuthError('');
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: codeToVerify }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setIsAuthenticated(true);
        setPasscode(codeToVerify);
        sessionStorage.setItem('admin_passcode', codeToVerify);
        fetchDashboardData(codeToVerify);
      } else {
        setAuthError(data.error || 'Invalid passcode');
        sessionStorage.removeItem('admin_passcode');
      }
    } catch (err) {
      setAuthError('Authentication server error');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    verifyPasscode(passcode);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('admin_passcode');
    setIsAuthenticated(false);
    setPasscode('');
    setAppointments([]);
    setOrders([]);
  };

  const fetchDashboardData = async (activeCode: string) => {
    setIsLoading(true);
    try {
      const [appointmentsRes, ordersRes] = await Promise.all([
        fetch('/api/admin/appointments', {
          headers: { 'x-admin-passcode': activeCode }
        }),
        fetch('/api/admin/orders', {
          headers: { 'x-admin-passcode': activeCode }
        }),
      ]);

      if (appointmentsRes.ok) {
        const appointmentsData = await appointmentsRes.json();
        setAppointments(appointmentsData);
      }
      if (ordersRes.ok) {
        const ordersData = await ordersRes.json();
        setOrders(ordersData);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Grouping appointments to construct unique patient profiles & medical history
  const patientsMap = new Map<string, {
    name: string;
    phone: string;
    age: string;
    locality: string;
    email: string;
    visits: Appointment[];
  }>();

  appointments.forEach((apt) => {
    const key = apt.phone.trim();
    if (!patientsMap.has(key)) {
      patientsMap.set(key, {
        name: apt.name,
        phone: apt.phone,
        age: apt.age || 'N/A',
        locality: apt.locality || 'N/A',
        email: apt.email || 'N/A',
        visits: [],
      });
    }
    patientsMap.get(key)!.visits.push(apt);
  });

  const uniquePatients = Array.from(patientsMap.values());

  // Filters based on search query
  const filteredAppointments = appointments.filter(apt => 
    apt.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    apt.phone.includes(searchQuery) ||
    apt.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (apt.locality && apt.locality.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const filteredOrders = orders.filter(ord => 
    ord.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ord.phone.includes(searchQuery) ||
    ord.products.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredPatients = uniquePatients.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.phone.includes(searchQuery) ||
    p.locality.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedPatient = selectedPatientPhone ? patientsMap.get(selectedPatientPhone) : null;

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#122410] px-4 py-16 relative overflow-hidden">
        {/* Abstract leafy glow backgrounds */}
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#c79a3f]/10 blur-[120px]" />

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[32px] shadow-2xl relative z-10 space-y-8"
        >
          <div className="text-center space-y-3">
            <div className="h-16 w-16 rounded-3xl bg-[#c79a3f]/10 border border-[#c79a3f]/20 flex items-center justify-center mx-auto text-[#ebd7b0]">
              <Lock className="h-7 w-7" />
            </div>
            <h1 className="text-2xl font-black heading-font text-white tracking-wide">Secure Admin Console</h1>
            <p className="text-sm text-[#dfd7c5]/80">Please enter your master passcode to access clinic history, patient records, and orders.</p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#ebd7b0]">Admin Passcode</label>
              <input
                type="password"
                required
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3.5 text-white placeholder-white/30 text-sm focus:border-[#c79a3f] focus:outline-none focus:ring-1 focus:ring-[#c79a3f] transition-all text-center tracking-widest"
              />
            </div>

            {authError && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-2xl bg-red-950/40 border border-red-500/20 p-3 text-center text-xs font-semibold text-red-300"
              >
                {authError}
              </motion.div>
            )}

            <button
              type="submit"
              disabled={isVerifying}
              className="w-full flex items-center justify-center gap-2 rounded-full bg-[#c79a3f] px-6 py-4 text-[#122410] font-black text-sm hover:bg-[#d5ad4d] hover:-translate-y-0.5 transition-all shadow-lg active:translate-y-0"
            >
              {isVerifying ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  Verifying Credentials...
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  Unlock Console
                </>
              )}
            </button>
          </form>

          <div className="pt-4 border-t border-white/5 text-center">
            <span className="text-[10px] text-white/30 uppercase tracking-widest">Amudham Ayush & Research Center Security</span>
          </div>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#fbf9f4] text-[#172912] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Header Row */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between bg-white rounded-3xl p-6 border border-[#c79a3f]/10 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-2xl bg-[#faf6eb] border border-[#c79a3f]/20 flex items-center justify-center text-[#b08b40]">
              <HeartPulse className="h-6 w-6" />
            </div>
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-[#b08b40]">Secure Portal</span>
              <h1 className="text-xl md:text-2xl font-black heading-font text-[#122410]">Amudham Management Desk</h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button 
              onClick={() => fetchDashboardData(passcode)}
              className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2.5 text-xs font-bold hover:bg-gray-100 transition"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-full bg-red-50 text-red-700 px-4 py-2.5 text-xs font-bold border border-red-100 hover:bg-red-100 transition"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock Desk
            </button>
          </div>
        </div>

        {/* Analytics Grid */}
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="bg-white rounded-3xl p-6 border border-[#c79a3f]/15 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#736a56]">Total Bookings</span>
              <div className="h-8 w-8 rounded-xl bg-green-50 text-green-700 flex items-center justify-center">
                <ClipboardList className="h-4 w-4" />
              </div>
            </div>
            <p className="text-3xl font-black heading-font text-[#122410]">{appointments.length}</p>
            <p className="text-[10px] text-gray-400">All registered patient visits</p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#c79a3f]/15 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#736a56]">Patient Profiles</span>
              <div className="h-8 w-8 rounded-xl bg-amber-50 text-[#b08b40] flex items-center justify-center">
                <UserCheck className="h-4 w-4" />
              </div>
            </div>
            <p className="text-3xl font-black heading-font text-[#122410]">{uniquePatients.length}</p>
            <p className="text-[10px] text-gray-400">Unique medical case histories</p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#c79a3f]/15 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#736a56]">Store Orders</span>
              <div className="h-8 w-8 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                <ShoppingBag className="h-4 w-4" />
              </div>
            </div>
            <p className="text-3xl font-black heading-font text-[#122410]">{orders.length}</p>
            <p className="text-[10px] text-gray-400">Total herbal store transactions</p>
          </div>
        </div>

        {/* Dashboard Tabs & Actions */}
        <div className="bg-white rounded-[32px] border border-[#c79a3f]/10 shadow-sm overflow-hidden">
          
          {/* Tab Navigation header */}
          <div className="flex flex-col sm:flex-row border-b justify-between items-stretch sm:items-center px-6 py-4 gap-4 bg-gray-50/50">
            <div className="flex gap-2 p-1 bg-gray-100 rounded-2xl self-start">
              <button
                onClick={() => { setActiveTab('appointments'); setSelectedPatientPhone(null); }}
                className={`flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'appointments'
                    ? 'bg-[#122410] text-white shadow'
                    : 'text-[#736a56] hover:text-[#122410]'
                }`}
              >
                <ClipboardList className="h-3.5 w-3.5" />
                Bookings ({appointments.length})
              </button>
              <button
                onClick={() => { setActiveTab('patients'); }}
                className={`flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'patients'
                    ? 'bg-[#122410] text-white shadow'
                    : 'text-[#736a56] hover:text-[#122410]'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                Patient History ({uniquePatients.length})
              </button>
              <button
                onClick={() => { setActiveTab('orders'); setSelectedPatientPhone(null); }}
                className={`flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'orders'
                    ? 'bg-[#122410] text-white shadow'
                    : 'text-[#736a56] hover:text-[#122410]'
                }`}
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                Orders ({orders.length})
              </button>
            </div>

            {/* Search filter input */}
            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder={
                  activeTab === 'appointments' ? "Search by name, phone, locality..." :
                  activeTab === 'patients' ? "Search patient records..." : "Search orders..."
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-gray-200 text-xs focus:border-[#c79a3f] focus:outline-none transition bg-white"
              />
            </div>
          </div>

          <div className="p-6">
            <AnimatePresence mode="wait">
              
              {/* TAB 1: APPOINTMENTS */}
              {activeTab === 'appointments' && (
                <motion.div 
                  key="appointments"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4"
                >
                  <h2 className="text-lg font-bold text-[#122410] font-serif">Recent Appointment Registrations</h2>
                  
                  {filteredAppointments.length === 0 ? (
                    <div className="text-center py-12 text-gray-400 text-xs">No matching bookings found.</div>
                  ) : (
                    <div className="overflow-x-auto border border-gray-100 rounded-2xl">
                      <table className="min-w-full divide-y divide-gray-150">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-[#736a56]">Patient Details</th>
                            <th className="px-6 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-[#736a56]">Required Service</th>
                            <th className="px-6 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-[#736a56]">Doctor</th>
                            <th className="px-6 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-[#736a56]">Preferred Slot</th>
                            <th className="px-6 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-[#736a56]">Quick Access</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-100 text-xs text-[#172912]">
                          {filteredAppointments.map((apt) => (
                            <tr key={apt.id} className="hover:bg-gray-50 transition-colors">
                              <td className="px-6 py-4 space-y-1">
                                <p className="font-bold text-sm text-[#122410]">{apt.name}</p>
                                <div className="flex flex-col gap-0.5 text-gray-500">
                                  <span className="flex items-center gap-1"><User className="h-3 w-3" /> Age: {apt.age || 'N/A'}</span>
                                  <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {apt.locality || 'Locality: N/A'}</span>
                                  <span className="flex items-center gap-1"><Phone className="h-3 w-3" /> {apt.phone}</span>
                                </div>
                              </td>
                              <td className="px-6 py-4">
                                <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 font-semibold text-emerald-800 border border-emerald-150">
                                  {apt.service}
                                </span>
                              </td>
                              <td className="px-6 py-4 font-medium text-gray-700">{apt.doctor}</td>
                              <td className="px-6 py-4 space-y-1">
                                <span className="flex items-center gap-1 text-gray-700"><Calendar className="h-3.5 w-3.5 text-[#b08b40]" /> {apt.date}</span>
                                <span className="flex items-center gap-1 text-gray-500"><Clock className="h-3.5 w-3.5" /> {apt.time}</span>
                              </td>
                              <td className="px-6 py-4">
                                <button 
                                  onClick={() => {
                                    setSelectedPatientPhone(apt.phone.trim());
                                    setActiveTab('patients');
                                  }}
                                  className="inline-flex items-center gap-1 font-bold text-[#b08b40] hover:text-[#122410] transition"
                                >
                                  View History <ChevronRight className="h-3.5 w-3.5" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </motion.div>
              )}

              {/* TAB 2: PATIENT MEDICAL HISTORY AND PROFILES */}
              {activeTab === 'patients' && (
                <motion.div 
                  key="patients"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="grid gap-8 lg:grid-cols-[0.4fr,0.6fr]"
                >
                  {/* Left Patient Index */}
                  <div className="space-y-4">
                    <h2 className="text-lg font-bold text-[#122410] font-serif">Patient Registry</h2>
                    
                    {filteredPatients.length === 0 ? (
                      <div className="text-center py-8 text-gray-400 text-xs">No registered patients.</div>
                    ) : (
                      <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
                        {filteredPatients.map((patient) => (
                          <button
                            key={patient.phone}
                            onClick={() => setSelectedPatientPhone(patient.phone)}
                            className={`w-full text-left p-4 rounded-2xl border transition-all flex justify-between items-center ${
                              selectedPatientPhone === patient.phone
                                ? 'bg-[#faf6eb] border-[#c79a3f]/40 shadow-sm'
                                : 'bg-white border-gray-150 hover:bg-gray-50'
                            }`}
                          >
                            <div className="space-y-1">
                              <p className="font-bold text-sm text-[#122410]">{patient.name}</p>
                              <p className="text-xs text-gray-500">{patient.phone}</p>
                              <span className="inline-block text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md">
                                {patient.visits.length} Visit{patient.visits.length > 1 ? 's' : ''}
                              </span>
                            </div>
                            <ChevronRight className={`h-4 w-4 text-gray-400 transition ${selectedPatientPhone === patient.phone ? 'rotate-90' : ''}`} />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right Patient Visit Logs Profile Detail */}
                  <div className="bg-gray-50/50 rounded-3xl p-6 border border-gray-100 min-h-[400px] flex flex-col">
                    {selectedPatient ? (
                      <div className="space-y-6 flex-1 flex flex-col">
                        
                        {/* Profile Summary Card */}
                        <div className="bg-white rounded-2xl p-5 border border-gray-150 shadow-sm space-y-4">
                          <div className="flex justify-between items-start border-b border-gray-100 pb-3">
                            <div>
                              <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded uppercase tracking-wider">Patient Card</span>
                              <h3 className="text-xl font-bold text-[#122410] font-serif pt-1">{selectedPatient.name}</h3>
                            </div>
                            <div className="text-right text-xs text-gray-400">
                              Visits Count: <span className="font-bold text-[#122410]">{selectedPatient.visits.length}</span>
                            </div>
                          </div>

                          <div className="grid gap-4 grid-cols-2 text-xs">
                            <div className="space-y-0.5">
                              <p className="text-gray-400">Age</p>
                              <p className="font-semibold text-gray-800">{selectedPatient.age}</p>
                            </div>
                            <div className="space-y-0.5">
                              <p className="text-gray-400">Locality / Area</p>
                              <p className="font-semibold text-gray-800">{selectedPatient.locality}</p>
                            </div>
                            <div className="space-y-0.5">
                              <p className="text-gray-400">Primary Phone</p>
                              <p className="font-semibold text-gray-800">{selectedPatient.phone}</p>
                            </div>
                            <div className="space-y-0.5">
                              <p className="text-gray-400">Email Reference</p>
                              <p className="font-semibold text-gray-800">{selectedPatient.email}</p>
                            </div>
                          </div>
                        </div>

                        {/* Chronological Visits History timeline */}
                        <div className="space-y-4 flex-1">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-[#736a56]">Consultation & Treatment Logs</h4>
                          
                          <div className="space-y-4 relative pl-4 border-l border-[#c79a3f]/20">
                            {selectedPatient.visits.map((visit, index) => (
                              <div key={visit.id} className="relative space-y-2 bg-white p-4 rounded-xl border border-gray-150 shadow-sm">
                                {/* Bullet indicator on the timeline */}
                                <div className="absolute left-[-21px] top-[18px] h-2.5 w-2.5 rounded-full bg-[#c79a3f] border-2 border-white" />
                                
                                <div className="flex flex-wrap justify-between items-center gap-2">
                                  <span className="font-bold text-xs text-emerald-800 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded">
                                    {visit.service}
                                  </span>
                                  <span className="text-[10px] text-gray-400">
                                    {new Date(visit.created_at || visit.date).toLocaleDateString()}
                                  </span>
                                </div>

                                <div className="grid gap-2 grid-cols-2 text-xs text-gray-600 pt-1">
                                  <p><span className="font-medium text-gray-400">Doctor:</span> {visit.doctor}</p>
                                  <p><span className="font-medium text-gray-400">Preferred Slot:</span> {visit.date} ({visit.time})</p>
                                </div>

                                {visit.notes && (
                                  <div className="bg-gray-50 rounded-lg p-3 text-xs text-gray-600 italic border-l-2 border-gray-300">
                                    &ldquo;{visit.notes}&rdquo;
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-3">
                        <div className="h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                          <Search className="h-5 w-5" />
                        </div>
                        <p className="text-xs text-gray-500 font-medium">Select a patient from the index registry registry to inspect their diagnostics details and medical log histories.</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* TAB 3: ORDERS */}
              {activeTab === 'orders' && (
                <motion.div 
                  key="orders"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4"
                >
                  <h2 className="text-lg font-bold text-[#122410] font-serif">Ayu herbal Store Orders</h2>
                  
                  {filteredOrders.length === 0 ? (
                    <div className="text-center py-12 text-gray-400 text-xs">No store transactions found.</div>
                  ) : (
                    <div className="overflow-x-auto border border-gray-100 rounded-2xl">
                      <table className="min-w-full divide-y divide-gray-150">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-[#736a56]">Customer</th>
                            <th className="px-6 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-[#736a56]">Ordered Products</th>
                            <th className="px-6 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-[#736a56]">Amount</th>
                            <th className="px-6 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-[#736a56]">Status</th>
                            <th className="px-6 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-[#736a56]">Transaction Date</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-100 text-xs text-[#172912]">
                          {filteredOrders.map((ord) => (
                            <tr key={ord.id} className="hover:bg-gray-50 transition-colors">
                              <td className="px-6 py-4 space-y-1">
                                <p className="font-bold text-sm text-[#122410]">{ord.customer_name}</p>
                                <div className="text-gray-500 flex flex-col">
                                  <span>{ord.email}</span>
                                  <span>{ord.phone}</span>
                                </div>
                              </td>
                              <td className="px-6 py-4 font-medium text-gray-700 max-w-xs truncate">{ord.products}</td>
                              <td className="px-6 py-4 font-black text-sm text-[#122410]">₹{ord.total}</td>
                              <td className="px-6 py-4">
                                <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold border ${
                                  ord.status === 'pending' 
                                    ? 'bg-yellow-50 text-yellow-800 border-yellow-200' 
                                    : 'bg-green-50 text-green-800 border-green-200'
                                }`}>
                                  {ord.status}
                                </span>
                              </td>
                              <td className="px-6 py-4 text-gray-500">
                                {new Date(ord.created_at).toLocaleDateString()}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </div>

      </div>
    </main>
  );
}