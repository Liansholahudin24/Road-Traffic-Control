
import React, { useState, useEffect, useCallback } from 'react';
import { TEAM_MEMBERS as INITIAL_TEAM, SHIFTS } from './constants';
import { UserRole, AttendanceRecord, ShiftType, BreakAssignment, ShiftSubstitution, TeamMember } from './types';
import { getShiftForDate, formatDate } from './utils/scheduleUtils';
import Dashboard from './components/Dashboard';
import Sidebar from './components/Sidebar';
import ScheduleView from './components/ScheduleView';
import AttendanceView from './components/AttendanceView';
import AdminView from './components/AdminView';
import BreaksView from './components/BreaksView';
import SummaryView from './components/SummaryView';
import ProfileView from './components/ProfileView';

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'schedule' | 'breaks' | 'attendance' | 'summary' | 'profiles' | 'admin'>('dashboard');
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [breaks, setBreaks] = useState<BreakAssignment[]>([]);
  const [substitutions, setSubstitutions] = useState<ShiftSubstitution[]>([]);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');

  useEffect(() => {
    const savedTeam = localStorage.getItem('team_members_data');
    if (savedTeam) {
      setTeam(JSON.parse(savedTeam));
    } else {
      setTeam(INITIAL_TEAM);
    }

    const savedAttendance = localStorage.getItem('attendance_records');
    if (savedAttendance) setAttendance(JSON.parse(savedAttendance));
    
    const savedBreaks = localStorage.getItem('break_assignments');
    if (savedBreaks) setBreaks(JSON.parse(savedBreaks));

    const savedSubs = localStorage.getItem('shift_substitutions');
    if (savedSubs) setSubstitutions(JSON.parse(savedSubs));
    
    const savedSession = localStorage.getItem('team_session');
    if (savedSession) {
      try { setRole(JSON.parse(savedSession)); } catch (e) { localStorage.removeItem('team_session'); }
    }
  }, []);

  useEffect(() => { localStorage.setItem('team_members_data', JSON.stringify(team)); }, [team]);
  useEffect(() => { localStorage.setItem('attendance_records', JSON.stringify(attendance)); }, [attendance]);
  useEffect(() => { localStorage.setItem('break_assignments', JSON.stringify(breaks)); }, [breaks]);
  useEffect(() => { localStorage.setItem('shift_substitutions', JSON.stringify(substitutions)); }, [substitutions]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const inputUser = loginForm.username.trim();
    const inputPass = loginForm.password.trim();
    const member = team.find(m => m.username === inputUser && m.password === inputPass);

    if (member) {
      const userRole: UserRole = { type: member.role === 'ADMIN' ? 'ADMIN' : 'USER', memberId: member.id };
      setRole(userRole);
      localStorage.setItem('team_session', JSON.stringify(userRole));
      setActiveTab('dashboard');
    } else {
      setLoginError('Username atau Password salah.');
    }
  };

  const handleLogout = () => {
    setRole(null);
    localStorage.removeItem('team_session');
    setActiveTab('dashboard');
    setLoginForm({ username: '', password: '' });
  };

  const updateTeamMember = (updatedMember: TeamMember) => {
    setTeam(prev => prev.map(m => m.id === updatedMember.id ? updatedMember : m));
  };

  const addSubstitution = (sub: ShiftSubstitution) => setSubstitutions(prev => [...prev, sub]);
  const deleteSubstitution = (id: string) => setSubstitutions(prev => prev.filter(s => s.id !== id));

  const currentUser = role?.memberId ? team.find(m => m.id === role.memberId) : null;

  if (!role) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-lg w-full">
          <div className="text-center mb-8">
            <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl shadow-blue-500/20">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
            </div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight">TeamHub Access</h1>
            <p className="text-slate-500 mt-2 text-sm font-medium">Monitoring Kehadiran & Shifting Tim</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-5">
            {loginError && <div className="bg-rose-50 border border-rose-100 text-rose-600 px-4 py-3 rounded-xl text-xs font-bold">{loginError}</div>}
            <div className="space-y-1.5"><label className="text-[10px] font-black text-slate-400 uppercase">Username</label>
              <input type="text" required value={loginForm.username} onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm font-semibold focus:border-blue-500 outline-none" />
            </div>
            <div className="space-y-1.5"><label className="text-[10px] font-black text-slate-400 uppercase">Password</label>
              <input type="password" required value={loginForm.password} onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm font-semibold focus:border-blue-500 outline-none" />
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white font-black py-4 rounded-2xl shadow-xl shadow-blue-500/20">SIGN IN</button>
          </form>
          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Petunjuk: admin / password123</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} role={role.type} onLogout={handleLogout} userName={currentUser?.name || 'Administrator'} usernameHandle={currentUser?.username} />
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        {activeTab === 'dashboard' && <Dashboard attendance={attendance} team={team} role={role} substitutions={substitutions} />}
        {activeTab === 'schedule' && <ScheduleView team={team} substitutions={substitutions} attendance={attendance} />}
        {activeTab === 'breaks' && <BreaksView team={team} role={role} breaks={breaks} onUpdateBreaks={(b) => setBreaks(b)} substitutions={substitutions} />}
        {activeTab === 'attendance' && <AttendanceView attendance={attendance} onAdd={(a) => setAttendance(prev => [...prev, a])} team={team} role={role} substitutions={substitutions} />}
        {activeTab === 'summary' && <SummaryView attendance={attendance} team={team} />}
        {activeTab === 'profiles' && <ProfileView team={team} role={role} onUpdateMember={updateTeamMember} attendance={attendance} />}
        {activeTab === 'admin' && role.type === 'ADMIN' && (
          <AdminView 
            attendance={attendance} 
            onDelete={(id) => setAttendance(prev => prev.filter(a => a.id !== id))} 
            onUpdate={(u) => setAttendance(prev => prev.map(a => a.id === u.id ? u : a))} 
            team={team} 
            substitutions={substitutions}
            onAddSub={addSubstitution}
            onDeleteSub={deleteSubstitution}
          />
        )}
      </main>
    </div>
  );
};

export default App;
