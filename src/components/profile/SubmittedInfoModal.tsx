import React from 'react';
import {
  X,
  User,
  MapPin,
  Sprout,
  Image,
  Printer,
  CheckCircle2,
  Edit3,
  FileText,
  Layers,
  Truck,
  Droplets,
  Wrench,
  Zap,
} from 'lucide-react';
import { FullFarmerRecord } from '../../types';

interface SubmittedInfoModalProps {
  farmer: FullFarmerRecord;
  onClose: () => void;
  onEdit: () => void;
}

export const SubmittedInfoModal: React.FC<SubmittedInfoModalProps> = ({
  farmer,
  onClose,
  onEdit,
}) => {
  const { profile, farmInfo, uploadedFiles, status, createdAt, readinessLevel, readinessScore } = farmer;

  const handlePrint = () => window.print();

  const getReadinessColor = () => {
    if (readinessScore >= 80) return 'bg-green-600 text-white';
    if (readinessScore >= 50) return 'bg-blue-600 text-white';
    return 'bg-red-500 text-white';
  };

  const getConditionBadge = (condition: string) => {
    const c = condition.toLowerCase();
    if (c === 'good' || c === 'operational') return 'bg-green-100 text-green-800 border-green-200';
    if (c === 'fair' || c === 'needs repair') return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    return 'bg-red-100 text-red-800 border-red-200';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm overflow-y-auto animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full overflow-hidden border border-green-200 my-8 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-green-800 text-white p-5 sm:p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white/10 flex items-center justify-center"><FileText className="w-6 h-6 text-emerald-300" /></div>
            <div><h2 className="text-lg sm:text-xl font-bold">Submitted Farmer Registration</h2><p className="text-xs text-green-200">Soweto Market Supplier Development Programme</p></div>
          </div>
          <button onClick={onClose} className="text-green-200 hover:text-white p-2 rounded-xl hover:bg-green-700/60 transition"><X className="w-6 h-6" /></button>
        </div>

        {/* Scrollable Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1 text-gray-800">
          
          {/* Readiness & Status */}
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Zap className="w-5 h-5 text-emerald-700" />
              <div>
                <h3 className="font-bold text-sm text-green-950">Readiness Rating</h3>
                <p className="text-xs text-gray-600">Readiness Level: <strong>{readinessLevel}</strong></p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className={`${getReadinessColor()} font-bold px-3 py-1 rounded-full text-xs shadow-sm`}>{readinessScore}%</span>
              <span className="text-xs bg-emerald-700 text-white font-bold px-3 py-1 rounded-full self-start sm:self-center">{status}</span>
            </div>
          </div>

          {/* 1. Personal Information */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 border-b border-gray-200 pb-2"><User className="w-5 h-5 text-green-700" /><h3 className="font-bold text-gray-900">Personal Information</h3></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-2xl">
              <div><span className="text-xs text-gray-500 block">Full Name</span><p className="font-bold">{profile.firstName} {profile.lastName}</p></div>
              <div><span className="text-xs text-gray-500 block">ID or Passport</span><p className="font-semibold">{profile.idPassportNumber || 'Not provided (Optional)'}</p></div>
              <div><span className="text-xs text-gray-500 block">Gender & DOB</span><p className="font-semibold">{profile.gender} • {profile.dateOfBirth}</p></div>
              <div><span className="text-xs text-gray-500 block">Mobile & Email</span><p className="font-semibold">{profile.mobileNumber} • {profile.emailAddress}</p></div>
            </div>
          </div>

          {/* 2. Location */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 border-b border-gray-200 pb-2"><MapPin className="w-5 h-5 text-green-700" /><h3 className="font-bold text-gray-900">Farm Location & Address</h3></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-2xl">
              <div><span className="text-xs text-gray-500 block">Province & Municipality</span><p className="font-bold">{profile.province} • {profile.municipality}</p></div>
              <div><span className="text-xs text-gray-500 block">Ward</span><p className="font-semibold">{profile.ward || 'Not specified'}</p></div>
              <div className="sm:col-span-2"><span className="text-xs text-gray-500 block">Physical Address</span><p className="font-semibold">{profile.physicalAddress || 'None entered'}</p></div>
            </div>
          </div>

          {/* 3. Farming Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 border-b border-gray-200 pb-2"><Sprout className="w-5 h-5 text-green-700" /><h3 className="font-bold text-gray-900">Farming Operations & Production</h3></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-2xl">
              <div><span className="text-xs text-gray-500 block">Farm Name & Type</span><p className="font-bold">{farmInfo.farmName} • <span className="text-green-700">{farmInfo.farmType}</span></p></div>
              <div><span className="text-xs text-gray-500 block">Farming Method</span><p className="font-bold">{farmInfo.farmingMethod}</p></div>
              <div className="sm:col-span-2"><span className="text-xs text-gray-500 block">Produce Types Grown</span><div className="flex flex-wrap gap-1.5 mt-1">{farmInfo.produceType.map((prod, idx) => (<span key={idx} className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-1 rounded-lg">{prod}</span>))}</div></div>
              <div><span className="text-xs text-gray-500 block">Experience & Workforce</span><p className="font-semibold">{farmInfo.yearsExperience} Years • {farmInfo.numberOfEmployees} Employees</p></div>
              <div><span className="text-xs text-gray-500 block">Est. Monthly Production</span><p className="font-bold">{farmInfo.estimatedMonthlyProduction}</p></div>
              <div className="sm:col-span-2"><span className="text-xs text-gray-500 block">Markets & Certifications</span><p className="font-semibold">{farmInfo.marketsCurrentlySupplying} • <span className="text-emerald-700">{farmInfo.certifications || 'No certifications listed'}</span></p></div>
              <div className="sm:col-span-2">
                <span className="text-xs text-gray-500 block">DWS Registration</span>
                <p className="font-semibold">
                  {farmInfo.waterDepartmentRegistrationStatus || 'Not specified'}
                  {farmInfo.waterDepartmentRegistrationNumber &&
                    ` • Registration no. ${farmInfo.waterDepartmentRegistrationNumber}`}
                  {farmInfo.waterUseAuthorizationNumber &&
                    ` • Water use authorisation ${farmInfo.waterUseAuthorizationNumber}`}
                </p>
              </div>
            </div>
          </div>

          {/* 4. Uploads */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 border-b border-gray-200 pb-2"><Image className="w-5 h-5 text-green-700" /><h3 className="font-bold text-gray-900">Uploaded Files</h3></div>
            {uploadedFiles.length > 0 ? (<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{uploadedFiles.map((file) => (<div key={file.id} className="p-3 bg-gray-50 border border-gray-200 rounded-2xl flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-green-100 text-green-700 flex items-center justify-center font-bold text-xs">{file.fileType === 'profile_photo' ? 'PRO' : 'FARM'}</div><div className="overflow-hidden"><p className="font-semibold text-xs text-gray-900 truncate">{file.fileName}</p><p className="text-[10px] text-gray-500">{file.storagePath ? 'Stored in private Supabase storage' : 'Storage location unavailable'}</p></div></div>))}</div>) : (<p className="text-xs text-gray-500 italic">No optional photos uploaded.</p>)}
          </div>

          {/* 5. Farm Operations (The 5 New Sections - Improved Presentation) */}
          <div className="space-y-4 pt-2 border-t border-gray-200">
            <h3 className="font-bold text-gray-900 text-base flex items-center gap-2"><FileText className="w-5 h-5 text-green-700" /> Farm Operations & Infrastructure</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { 
                  title: 'Fixed Structures', icon: Layers, items: farmInfo.fixedStructures, 
                  render: (item: any) => <span className="flex justify-between py-1.5 border-b border-gray-100 last:border-0 text-sm"><span className="font-medium">{item.type} <span className="text-gray-400 font-normal">(x{item.quantity})</span></span><span className={`text-xs px-2 py-0.5 rounded-full border ${getConditionBadge(item.condition)}`}>{item.condition}</span></span>
                },
                { 
                  title: 'Machinery & Vehicles', icon: Truck, items: farmInfo.machineryVehicles,
                  render: (item: any) => <span className="flex justify-between py-1.5 border-b border-gray-100 last:border-0 text-sm"><span className="font-medium">{item.brand} {item.type} <span className="text-gray-400 font-normal">(x{item.quantity})</span></span><span className={`text-xs px-2 py-0.5 rounded-full border ${getConditionBadge(item.condition)}`}>{item.condition}</span></span>
                },
                { 
                  title: 'Irrigation Systems', icon: Droplets, items: farmInfo.irrigationSystems,
                  render: (item: any) => <span className="flex justify-between py-1.5 border-b border-gray-100 last:border-0 text-sm"><span className="font-medium">{item.type} <span className="text-gray-400 font-normal">({item.areaCovered})</span></span><span className={`text-xs px-2 py-0.5 rounded-full border ${getConditionBadge(item.status)}`}>{item.status}</span></span>
                },
                { 
                  title: 'Water Infrastructure', icon: Wrench, items: farmInfo.waterInfrastructure,
                  render: (item: any) => <span className="flex justify-between py-1.5 border-b border-gray-100 last:border-0 text-sm"><span className="font-medium">{item.type} <span className="text-gray-400 font-normal">(x{item.quantity})</span></span><span className={`text-xs px-2 py-0.5 rounded-full border ${getConditionBadge(item.status)}`}>{item.status}</span></span>
                },
              ].map((section, idx) => (
                <div key={idx} className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm flex flex-col">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-2">
                    <div className="flex items-center gap-2"><section.icon className="w-4 h-4 text-green-700" /><span className="text-sm font-bold text-gray-800">{section.title}</span></div>
                    <span className="text-xs bg-gray-100 text-gray-600 font-bold px-2 py-0.5 rounded-full">{section.items?.length || 0}</span>
                  </div>
                  <div className="flex-1">
                    {section.items?.length > 0 ? section.items.map((item: any, i: number) => <div key={i}>{section.render(item)}</div>) : <p className="text-xs text-gray-400 italic py-2">No items listed.</p>}
                  </div>
                </div>
              ))}
            </div>

            {/* Implements is a wider card since it's the 5th one */}
            <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-2">
                <div className="flex items-center gap-2"><Zap className="w-4 h-4 text-green-700" /><span className="text-sm font-bold text-gray-800">Implements & Equipment</span></div>
                <span className="text-xs bg-gray-100 text-gray-600 font-bold px-2 py-0.5 rounded-full">{farmInfo.implementsEquipment?.length || 0}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {farmInfo.implementsEquipment?.length > 0 ? farmInfo.implementsEquipment.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-2 bg-gray-50 rounded-xl border border-gray-200">
                    <span className="font-medium text-sm">{item.type} <span className="text-gray-400 font-normal">(x{item.quantity})</span></span>
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${getConditionBadge(item.condition)}`}>{item.condition}</span>
                  </div>
                )) : <p className="text-xs text-gray-400 italic py-2">No items listed.</p>}
              </div>
            </div>

          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 bg-gray-50 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-gray-500">Registered on: {new Date(createdAt).toLocaleDateString()}</span>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button onClick={handlePrint} className="flex-1 sm:flex-none bg-white hover:bg-gray-100 text-gray-800 border border-gray-300 font-bold py-2.5 px-4 rounded-xl text-xs transition flex items-center justify-center gap-1.5"><Printer className="w-4 h-4" /><span>Print / PDF</span></button>
            <button onClick={onEdit} className="flex-1 sm:flex-none bg-green-700 hover:bg-green-800 text-white font-bold py-2.5 px-5 rounded-xl text-xs transition flex items-center justify-center gap-1.5"><Edit3 className="w-4 h-4" /><span>Edit Profile</span></button>
          </div>
        </div>
      </div>
    </div>
  );
};