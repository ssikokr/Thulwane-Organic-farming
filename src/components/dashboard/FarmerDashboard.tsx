import React, { useState } from 'react';
import { Sprout, UserCheck, Bell, HelpCircle, CheckCircle2, AlertTriangle, Edit3, Eye, ShieldCheck, Layers, Truck, Droplets, Zap, Wrench } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SubmittedInfoModal } from '../profile/SubmittedInfoModal';

export const FarmerDashboard: React.FC = () => {
  const { currentUser, announcements, faqs, coordinators, setActiveView } = useApp();
  const [showSubmittedInfoModal, setShowSubmittedInfoModal] = useState(false);

  if (!currentUser) return <div className="p-6 text-center"><p className="text-gray-600">Please log in to view your dashboard.</p></div>;

  const { profile, farmInfo, registrationProgress, status, readinessScore, readinessLevel } = currentUser;
  const readinessColor = readinessScore >= 80
    ? 'green'
    : readinessScore >= 50
      ? 'blue'
      : 'red';
  const profileStatus = status === 'Under Review'
    ? 'Under review'
    : registrationProgress === 100
      ? 'Complete'
      : `In progress (${registrationProgress}%)`;

  const getReadinessColor = () => {
    if (readinessColor === 'green') return 'bg-green-600 text-white border-green-700';
    if (readinessColor === 'blue') return 'bg-blue-600 text-white border-blue-700';
    return 'bg-red-500 text-white border-red-600';
  };

  return (
    <div className="space-y-6">
      {/* Welcome & Stats Banner */}
      <div className="bg-gradient-to-r from-green-800 via-green-700 to-green-800 text-white rounded-3xl p-5 sm:p-7 shadow-lg border border-green-600/40 relative overflow-hidden">
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div><h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Welcome, {profile.firstName} {profile.lastName}!</h1></div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl px-3 py-1.5 flex items-center gap-2 border border-white/20">
              <ShieldCheck className="w-4 h-4 text-emerald-300" />
              <span className="text-xs font-bold text-white">
                Account: {currentUser.user.isVerified ? 'Email confirmed' : 'Email confirmation needed'}
              </span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl px-3 py-1.5 flex items-center gap-2 border border-white/20">
              <UserCheck className="w-4 h-4 text-emerald-300" />
              <span className="text-xs font-bold text-white">Profile: {profileStatus}</span>
            </div>
            <div className={`${getReadinessColor()} rounded-xl px-3 py-1.5 flex items-center gap-2 border shadow-sm`}>
              <Zap className="w-4 h-4" />
              <span className="text-xs font-bold">Readiness estimate: {readinessLevel} ({readinessScore}%)</span>
            </div>
          </div>
        </div>
        <p className="relative z-10 mt-3 max-w-3xl text-xs text-green-100">
          Email confirmation is for account access. Profile status shows whether your information is complete or under review. The readiness estimate is not an approval decision.
        </p>
        <div className="absolute -right-6 -bottom-6 opacity-10 pointer-events-none"><Sprout className="w-56 h-56 text-white" /></div>
      </div>

      {/* Readiness Note & Completion */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-3xl p-5 sm:p-6 shadow-md border border-gray-200 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${readinessColor === 'green' ? 'bg-emerald-100 text-emerald-700' : readinessColor === 'blue' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'}`}>
                {readinessColor === 'green' ? <ShieldCheck className="w-7 h-7" /> : <AlertTriangle className="w-7 h-7" />}
              </div>
              <div><h2 className="text-lg font-bold text-gray-900">Profile Readiness</h2></div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setActiveView('register')} className="bg-green-700 hover:bg-green-800 text-white font-bold py-2.5 px-4 rounded-xl text-sm flex items-center gap-2"><Edit3 className="w-4 h-4" /><span>Update Profile</span></button>
              <button onClick={() => setShowSubmittedInfoModal(true)} className="bg-green-100 hover:bg-green-200 text-green-900 font-bold py-2.5 px-4 rounded-xl text-sm flex items-center gap-1.5"><Eye className="w-4 h-4" /><span>View Submitted Info</span></button>
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-sm font-semibold"><span className="text-gray-700">Profile Readiness</span><span className={`${readinessColor === 'green' ? 'text-emerald-700' : readinessColor === 'blue' ? 'text-blue-700' : 'text-red-700'} font-extrabold`}>{readinessScore}%</span></div>
            <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden"><div className={`h-full transition-all duration-500 rounded-full ${readinessColor === 'green' ? 'bg-green-600' : readinessColor === 'blue' ? 'bg-blue-600' : 'bg-red-500'}`} style={{ width: `${readinessScore}%` }} /></div>
            <p className="text-[10px] text-gray-400 mt-1 italic">*This rating is only an assessment tool and does not determine acceptance into the programme.</p>
          </div>
        </div>

        {/* Infrastructure Stats Cards */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-md border border-gray-200 flex flex-col justify-between">
           <div className="space-y-2">
             <div className="flex items-center gap-2"><Layers className="w-4 h-4 text-green-700" /><span className="text-sm font-bold text-gray-800">Fixed Structures: <span className="text-gray-600 font-normal">{farmInfo.fixedStructures?.length || 0}</span></span></div>
             <div className="flex items-center gap-2"><Truck className="w-4 h-4 text-green-700" /><span className="text-sm font-bold text-gray-800">Machinery/Vehicles: <span className="text-gray-600 font-normal">{farmInfo.machineryVehicles?.length || 0}</span></span></div>
             <div className="flex items-center gap-2"><Droplets className="w-4 h-4 text-green-700" /><span className="text-sm font-bold text-gray-800">Irrigation Systems: <span className="text-gray-600 font-normal">{farmInfo.irrigationSystems?.length || 0}</span></span></div>
             <div className="flex items-center gap-2"><Wrench className="w-4 h-4 text-green-700" /><span className="text-sm font-bold text-gray-800">Implements: <span className="text-gray-600 font-normal">{farmInfo.implementsEquipment?.length || 0}</span></span></div>
           </div>
           <button onClick={() => setActiveView('register')} className="mt-4 w-full bg-green-100 hover:bg-green-200 text-green-800 border border-green-200 font-bold py-2.5 px-4 rounded-xl text-xs transition flex items-center justify-center gap-1.5"><Edit3 className="w-4 h-4" /><span>Manage Farm Operations</span></button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sidebar / Quick Cards */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-md border border-gray-200 space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3"><div className="flex items-center gap-2"><UserCheck className="w-5 h-5 text-green-700" /><h3 className="font-bold text-gray-900">Farmer Summary</h3></div></div>
          <div className="space-y-3 text-sm">
            <div><span className="text-xs text-gray-500 block">Farm Name</span><p className="font-bold text-gray-900 text-base">{farmInfo.farmName}</p></div>
            <div className="grid grid-cols-2 gap-2"><div><span className="text-xs text-gray-500 block">Province</span><p className="font-medium text-gray-800">{profile.province}</p></div><div><span className="text-xs text-gray-500 block">Municipality</span><p className="font-medium text-gray-800 truncate">{profile.municipality.replace('Metropolitan Municipality', 'Metro')}</p></div></div>
            <div><span className="text-xs text-gray-500 block">Produce Types</span><div className="flex flex-wrap gap-1.5 mt-1">{farmInfo.produceType.map((prod, idx) => (<span key={idx} className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-1 rounded-lg">{prod}</span>))}</div></div>
          </div>
        </div>

        {/* Announcements feed */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-md border border-gray-200">
            <div className="flex items-center justify-between mb-4"><div className="flex items-center gap-2"><Bell className="w-5 h-5 text-green-700" /><h3 className="font-bold text-gray-900 text-lg">Latest Programme Announcements</h3></div><button onClick={() => setActiveView('announcements')} className="text-xs font-semibold text-green-700 hover:text-green-800 flex items-center gap-1"><span>View All</span></button></div>
            <div className="space-y-3">{announcements.slice(0, 2).map((item) => (<div key={item.id} className="p-4 rounded-2xl bg-green-50/70 border border-green-200/80"><div className="flex items-center justify-between mb-1"><span className="text-[11px] bg-green-700 text-white font-bold px-2 py-0.5 rounded-md">{item.category}</span><span className="text-xs text-gray-500">{item.date}</span></div><h4 className="font-bold text-gray-900 text-sm sm:text-base mt-1">{item.title}</h4><p className="text-xs text-gray-600 mt-1 line-clamp-2">{item.summary}</p></div>))}</div>
          </div>
        </div>
      </div>

      {showSubmittedInfoModal && <SubmittedInfoModal farmer={currentUser} onClose={() => setShowSubmittedInfoModal(false)} onEdit={() => { setShowSubmittedInfoModal(false); setActiveView('register'); }} />}
    </div>
  );
};