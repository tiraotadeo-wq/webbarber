import React, { useState } from 'react';
import { Language, TRANSLATIONS } from '../config/translations';
import { db } from '../lib/database/db';
import { BUSINESS_CONFIG } from '../config/business';
import { Appointment, Customer, Professional, Service, Product, WalkIn } from '../types';
import {
  LayoutDashboard,
  Calendar,
  Users,
  UserCheck,
  Scissors,
  ShoppingBag,
  Tag,
  Bot,
  Zap,
  Settings,
  X,
  Plus,
  Trash2,
  Edit2,
  CheckCircle,
  AlertTriangle,
  Clock,
  TrendingUp,
  DollarSign,
  PhoneCall,
  Search,
  MessageSquare,
  Sparkles,
  ShieldCheck,
  RefreshCw,
  Eye
} from 'lucide-react';

interface AdminPlatformProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const AdminPlatform: React.FC<AdminPlatformProps> = ({ isOpen, onClose, lang }) => {
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBarberFilter, setSelectedBarberFilter] = useState('all');
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [automationTriggeredMsg, setAutomationTriggeredMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const t = TRANSLATIONS[lang];
  const analytics = db.getAnalytics();
  const appointments = db.getAppointments();
  const walkins = db.getWalkIns();
  const customers = db.getCustomers();
  const professionals = db.getProfessionals();
  const services = db.getServices();
  const products = db.getProducts();
  const coupons = db.getCoupons();
  const aiConversations = db.getAIConversations();
  const automations = db.getAutomations();

  const handleUpdateAppointmentStatus = (id: string, status: Appointment['status']) => {
    db.updateAppointmentStatus(id, status);
    setRefreshTrigger(prev => prev + 1);
  };

  const handleUpdateWalkInStatus = (id: string, status: WalkIn['status']) => {
    db.updateWalkInStatus(id, status);
    setRefreshTrigger(prev => prev + 1);
  };

  const handleTriggerAutomation = (name: string) => {
    setAutomationTriggeredMsg(`Dispatched real-time trigger for "${name}" to 12 scheduled clients.`);
    setTimeout(() => setAutomationTriggeredMsg(null), 4000);
  };

  const handleHandoff = (convId: string) => {
    db.requestHumanHandoff(convId, 'Manual Takeover by Admin');
    setRefreshTrigger(prev => prev + 1);
  };

  const filteredAppointments = appointments.filter(a => {
    const matchesSearch = a.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) || a.customer_phone.includes(searchQuery);
    const matchesBarber = selectedBarberFilter === 'all' || a.professional_id === selectedBarberFilter;
    return matchesSearch && matchesBarber;
  });

  const filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.phone.includes(searchQuery)
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/90 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-7xl bg-[#0d0d0d] border border-[#262626] rounded-3xl shadow-2xl flex flex-col h-[94vh] overflow-hidden">
        
        {/* Top Navbar */}
        <div className="px-6 py-4 bg-[#141414] border-b border-[#222] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl gold-gradient flex items-center justify-center text-black font-black">
              <ShieldCheck className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-white text-base sm:text-lg uppercase tracking-wider font-serif">
                  El o Ella OS
                </h3>
                <span className="bg-gold-400/20 text-gold-400 border border-gold-400/40 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                  Admin Console
                </span>
              </div>
              <p className="text-[11px] text-neutral-400">
                4705 Walmsley Blvd, Richmond, VA · (804) 440-5800
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Live System Online
            </span>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-[#1f1f1f] hover:bg-[#2a2a2a] text-neutral-300 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Layout with Sidebar & Content */}
        <div className="flex flex-1 overflow-hidden">
          
          {/* Sidebar Tabs */}
          <div className="w-20 sm:w-64 bg-[#111111] border-r border-[#1f1f1f] p-3 space-y-1 overflow-y-auto flex flex-col justify-between">
            <div className="space-y-1">
              {[
                { key: 'overview', label: t.admin.tabs.overview, icon: LayoutDashboard },
                { key: 'appointments', label: t.admin.tabs.appointments, icon: Calendar, badge: appointments.length },
                { key: 'walkins', label: t.admin.tabs.walkins, icon: Users, badge: walkins.filter(w => w.status === 'waiting' || w.status === 'in_chair').length },
                { key: 'customers', label: t.admin.tabs.customers, icon: UserCheck },
                { key: 'professionals', label: t.admin.tabs.professionals, icon: Scissors },
                { key: 'services', label: t.admin.tabs.services, icon: Tag },
                { key: 'products', label: t.admin.tabs.products, icon: ShoppingBag },
                { key: 'coupons', label: t.admin.tabs.coupons, icon: Tag },
                { key: 'ai_logs', label: t.admin.tabs.ai_logs, icon: Bot, badge: aiConversations.filter(c => c.human_handoff_requested).length },
                { key: 'automations', label: t.admin.tabs.automations, icon: Zap },
                { key: 'settings', label: t.admin.tabs.settings, icon: Settings }
              ].map(item => {
                const Icon = item.icon;
                const isActive = activeTab === item.key;

                return (
                  <button
                    key={item.key}
                    onClick={() => setActiveTab(item.key)}
                    className={`w-full p-3 rounded-2xl flex items-center justify-between text-xs font-bold transition-all ${
                      isActive
                        ? 'bg-gold-400 text-black shadow-lg shadow-gold-400/10 font-extrabold'
                        : 'text-neutral-400 hover:text-white hover:bg-[#181818]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4 flex-shrink-0" />
                      <span className="hidden sm:inline">{item.label}</span>
                    </div>
                    {item.badge !== undefined && item.badge > 0 && (
                      <span className={`hidden sm:inline px-2 py-0.5 rounded-full text-[10px] font-mono ${isActive ? 'bg-black text-gold-400' : 'bg-[#222] text-neutral-300'}`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="p-3 bg-[#161616] border border-[#222] rounded-2xl hidden sm:block text-[11px] text-neutral-400">
              <p className="font-semibold text-neutral-200">Database Source</p>
              <p className="text-[10px] text-neutral-500 font-mono mt-0.5">PostgreSQL / Supabase Ready</p>
            </div>
          </div>

          {/* Main Content Workspace */}
          <div className="flex-1 bg-[#090909] p-4 sm:p-7 overflow-y-auto">
            
            {/* Automation notification banner */}
            {automationTriggeredMsg && (
              <div className="mb-5 p-4 bg-emerald-500/15 border border-emerald-500/30 rounded-2xl text-emerald-400 text-xs font-bold flex items-center gap-2 animate-fadeIn">
                <CheckCircle className="w-4 h-4" />
                <span>{automationTriggeredMsg}</span>
              </div>
            )}

            {/* TAB: OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-7">
                
                {/* Metric Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  <div className="p-5 bg-[#121212] border border-[#222] rounded-2xl">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 flex items-center justify-between">
                      <span>{t.admin.metrics.today_revenue}</span>
                      <DollarSign className="w-4 h-4 text-gold-400" />
                    </span>
                    <p className="text-3xl font-black text-white font-serif mt-2">${analytics.today_revenue}</p>
                    <p className="text-[11px] text-emerald-400 font-semibold mt-1">↑ +14% vs last week</p>
                  </div>

                  <div className="p-5 bg-[#121212] border border-[#222] rounded-2xl">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 flex items-center justify-between">
                      <span>{t.admin.metrics.appointments_today}</span>
                      <Calendar className="w-4 h-4 text-gold-400" />
                    </span>
                    <p className="text-3xl font-black text-white font-serif mt-2">{analytics.total_appointments}</p>
                    <p className="text-[11px] text-neutral-400 mt-1">4 completed, 2 upcoming</p>
                  </div>

                  <div className="p-5 bg-[#121212] border border-[#222] rounded-2xl">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 flex items-center justify-between">
                      <span>{t.admin.metrics.walkins_active}</span>
                      <Users className="w-4 h-4 text-emerald-400" />
                    </span>
                    <p className="text-3xl font-black text-white font-serif mt-2">{analytics.walkins_waiting}</p>
                    <p className="text-[11px] text-gold-400 mt-1">~20m current wait</p>
                  </div>

                  <div className="p-5 bg-[#121212] border border-[#222] rounded-2xl">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 flex items-center justify-between">
                      <span>{t.admin.metrics.ai_booked}</span>
                      <Bot className="w-4 h-4 text-gold-400" />
                    </span>
                    <p className="text-3xl font-black text-white font-serif mt-2">{analytics.ai_bookings_share}%</p>
                    <p className="text-[11px] text-neutral-400 mt-1">24/7 AI Receptionist</p>
                  </div>
                </div>

                {/* Live Chair Status & Barbers */}
                <div className="p-6 bg-[#121212] border border-[#222] rounded-2xl">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
                    <Scissors className="w-4 h-4 text-gold-400" />
                    <span>Master Staff & Chair Status</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {professionals.map(p => (
                      <div key={p.id} className="p-4 bg-[#181818] border border-[#282828] rounded-xl flex items-center gap-3">
                        <img src={p.photo} alt={p.name} className="w-12 h-12 rounded-xl object-cover" />
                        <div>
                          <p className="font-bold text-sm text-white">{p.name}</p>
                          <p className="text-xs text-neutral-400">{p.title}</p>
                          <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 font-semibold mt-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Active Today
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* TAB: APPOINTMENTS */}
            {activeTab === 'appointments' && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="relative w-full sm:w-80">
                    <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search client or phone..."
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      className="w-full bg-[#141414] border border-[#282828] rounded-xl pl-9 pr-4 py-2.5 text-xs text-white focus:border-gold-400 focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <select
                      value={selectedBarberFilter}
                      onChange={e => setSelectedBarberFilter(e.target.value)}
                      className="bg-[#141414] border border-[#282828] rounded-xl px-3 py-2 text-xs text-white focus:border-gold-400 focus:outline-none"
                    >
                      <option value="all">All Specialists</option>
                      {professionals.map(p => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="bg-[#121212] border border-[#222] rounded-2xl overflow-hidden shadow-xl">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#181818] border-b border-[#222] text-neutral-400 uppercase font-semibold">
                        <tr>
                          <th className="p-4">Customer</th>
                          <th className="p-4">Service</th>
                          <th className="p-4">Specialist</th>
                          <th className="p-4">Date & Time</th>
                          <th className="p-4">Amount</th>
                          <th className="p-4">Status</th>
                          <th className="p-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#1c1c1c] text-neutral-300">
                        {filteredAppointments.map(apt => (
                          <tr key={apt.id} className="hover:bg-[#161616]">
                            <td className="p-4 font-bold text-white">
                              {apt.customer_name}
                              <span className="block text-[11px] text-neutral-500 font-mono">{apt.customer_phone}</span>
                            </td>
                            <td className="p-4">{apt.service_name}</td>
                            <td className="p-4 font-semibold text-neutral-200">{apt.professional_name}</td>
                            <td className="p-4 font-mono">
                              {apt.start_time.split('T')[0]} @ {apt.start_time.split('T')[1].substring(0, 5)}
                            </td>
                            <td className="p-4 font-mono font-bold text-gold-400">
                              ${apt.total_amount}
                              <span className="block text-[10px] text-neutral-500 font-normal">($10 dep paid)</span>
                            </td>
                            <td className="p-4">
                              <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                                apt.status === 'confirmed' ? 'bg-blue-500/15 text-blue-400 border border-blue-500/30' :
                                apt.status === 'completed' ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' :
                                apt.status === 'cancelled' ? 'bg-rose-500/15 text-rose-400 border border-rose-500/30' :
                                'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                              }`}>
                                {apt.status}
                              </span>
                            </td>
                            <td className="p-4 text-right">
                              <div className="inline-flex gap-1.5">
                                <button
                                  onClick={() => handleUpdateAppointmentStatus(apt.id, 'completed')}
                                  title="Mark Completed"
                                  className="p-1.5 bg-[#1f1f1f] hover:bg-emerald-600 hover:text-white rounded-lg text-neutral-400 transition"
                                >
                                  <CheckCircle className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleUpdateAppointmentStatus(apt.id, 'cancelled')}
                                  title="Cancel Appointment"
                                  className="p-1.5 bg-[#1f1f1f] hover:bg-rose-600 hover:text-white rounded-lg text-neutral-400 transition"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: WALK-IN QUEUE */}
            {activeTab === 'walkins' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-white">Live Walk-in Chair Queue</h4>
                </div>

                <div className="grid gap-3">
                  {walkins.map(w => (
                    <div key={w.id} className="p-4 bg-[#141414] border border-[#242424] rounded-2xl flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white text-sm">{w.customer_name}</span>
                          <span className="text-xs text-neutral-400">({w.customer_phone})</span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            w.status === 'in_chair' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                          }`}>
                            {w.status}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-400 mt-1">{w.service_name} • Arrived at {w.arrival_time}</p>
                      </div>

                      <div className="flex gap-2">
                        {w.status === 'waiting' && (
                          <button
                            onClick={() => handleUpdateWalkInStatus(w.id, 'in_chair')}
                            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl"
                          >
                            Seat in Chair
                          </button>
                        )}
                        {w.status === 'in_chair' && (
                          <button
                            onClick={() => handleUpdateWalkInStatus(w.id, 'completed')}
                            className="px-3 py-1.5 bg-gold-400 text-black font-bold text-xs rounded-xl"
                          >
                            Complete Visit
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: CUSTOMER CRM */}
            {activeTab === 'customers' && (
              <div className="space-y-4">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search CRM customers..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-full bg-[#141414] border border-[#282828] rounded-xl pl-9 pr-4 py-2.5 text-xs text-white focus:border-gold-400 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredCustomers.map(cust => (
                    <div key={cust.id} className="p-5 bg-[#121212] border border-[#222] rounded-2xl space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <h5 className="font-bold text-white text-base">{cust.name}</h5>
                          <p className="text-xs text-neutral-400 font-mono">{cust.phone}</p>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-gold-400/20 text-gold-400 border border-gold-400/30">
                          {cust.vip_level}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-center p-3 bg-[#181818] rounded-xl text-xs">
                        <div>
                          <span className="text-[10px] text-neutral-500 uppercase">Visits</span>
                          <p className="font-bold text-white">{cust.total_visits}</p>
                        </div>
                        <div>
                          <span className="text-[10px] text-neutral-500 uppercase">Spent</span>
                          <p className="font-bold text-gold-400">${cust.total_spent}</p>
                        </div>
                        <div>
                          <span className="text-[10px] text-neutral-500 uppercase">Points</span>
                          <p className="font-bold text-white">{cust.loyalty_points}</p>
                        </div>
                      </div>

                      {cust.notes && (
                        <p className="text-[11px] text-neutral-400 bg-[#161616] p-2.5 rounded-lg italic">
                          "{cust.notes}"
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: AI LOGS & RECEPTIONIST */}
            {activeTab === 'ai_logs' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-white">AI Concierge Conversation & Tool Logs</h4>
                    <p className="text-xs text-neutral-400">Inspect real-time AI tool executions, availability calculations, and client handoffs.</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {aiConversations.map(conv => (
                    <div key={conv.id} className="p-5 bg-[#121212] border border-[#242424] rounded-2xl space-y-3">
                      <div className="flex justify-between items-center border-b border-[#1c1c1c] pb-3">
                        <div className="flex items-center gap-2">
                          <Bot className="w-4 h-4 text-gold-400" />
                          <span className="font-bold text-white text-xs">{conv.customer_name} ({conv.customer_phone})</span>
                          <span className="text-[10px] text-neutral-500 font-mono">Channel: {conv.channel}</span>
                        </div>
                        {conv.human_handoff_requested && (
                          <span className="px-2.5 py-0.5 bg-rose-500/20 text-rose-400 border border-rose-500/30 text-[10px] font-bold rounded-full uppercase">
                            Handoff Requested
                          </span>
                        )}
                      </div>

                      {/* Tool Calls Executed Badge */}
                      {conv.tools_executed.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {conv.tools_executed.map((tool, i) => (
                            <span key={i} className="text-[10px] font-mono bg-black/60 border border-gold-400/20 text-gold-300 px-2.5 py-1 rounded-lg flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                              <span>{tool}()</span>
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Message Thread Preview */}
                      <div className="space-y-2 max-h-40 overflow-y-auto p-3 bg-[#0a0a0a] rounded-xl text-xs">
                        {conv.messages.map((m, i) => (
                          <div key={i} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <span className={`p-2.5 rounded-xl max-w-sm ${m.sender === 'user' ? 'bg-gold-400 text-black font-semibold' : 'bg-[#181818] text-neutral-300'}`}>
                              {m.text}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="flex justify-end gap-2 pt-2">
                        <button
                          onClick={() => handleHandoff(conv.id)}
                          className="px-4 py-1.5 bg-[#1f1f1f] hover:bg-gold-400 text-neutral-200 hover:text-black font-bold text-xs rounded-xl transition"
                        >
                          Manual Takeover
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: AUTOMATIONS */}
            {activeTab === 'automations' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-white">Automated SMS & Email Triggers</h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {automations.map(auto => (
                    <div key={auto.id} className="p-5 bg-[#121212] border border-[#222] rounded-2xl flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex justify-between items-center">
                          <h5 className="font-bold text-white text-sm">{auto.name}</h5>
                          <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 text-[10px] font-bold rounded-full uppercase">
                            {auto.channel}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-400 mt-2 font-mono bg-[#181818] p-3 rounded-xl">
                          "{auto.template}"
                        </p>
                      </div>

                      <button
                        onClick={() => handleTriggerAutomation(auto.name)}
                        className="w-full py-2.5 bg-[#1c1c1c] hover:bg-gold-400 text-neutral-200 hover:text-black font-bold text-xs uppercase tracking-wider rounded-xl transition flex items-center justify-center gap-2"
                      >
                        <Zap className="w-4 h-4 text-gold-400" />
                        <span>Simulate Trigger Dispatch</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: SETTINGS & CONFIG */}
            {activeTab === 'settings' && (
              <div className="space-y-6 text-xs text-neutral-300">
                <div className="p-6 bg-[#121212] border border-[#242424] rounded-2xl space-y-4">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-white">Location & Core Settings</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-neutral-400 uppercase mb-1">Business Name</label>
                      <input type="text" readOnly value={BUSINESS_CONFIG.name} className="w-full bg-[#0a0a0a] border border-[#282828] rounded-xl p-3 text-white" />
                    </div>
                    <div>
                      <label className="block text-neutral-400 uppercase mb-1">Address</label>
                      <input type="text" readOnly value={BUSINESS_CONFIG.full_address} className="w-full bg-[#0a0a0a] border border-[#282828] rounded-xl p-3 text-white" />
                    </div>
                    <div>
                      <label className="block text-neutral-400 uppercase mb-1">Phone</label>
                      <input type="text" readOnly value={BUSINESS_CONFIG.phone} className="w-full bg-[#0a0a0a] border border-[#282828] rounded-xl p-3 text-white" />
                    </div>
                    <div>
                      <label className="block text-neutral-400 uppercase mb-1">Deposit Rate</label>
                      <input type="text" readOnly value="$10.00 Fixed Deposit" className="w-full bg-[#0a0a0a] border border-[#282828] rounded-xl p-3 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
