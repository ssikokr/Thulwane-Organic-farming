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
  const {
    profile,
    farmInfo,
    uploadedFiles,
    status,
    registrationProgress,
    createdAt,
    updatedAt,
    readinessLevel,
    readinessScore,
  } = farmer;

  const handlePrint = () => window.print();
  const profileStatus = status === 'Under Review'
    ? 'Under review'
    : registrationProgress === 100
      ? 'Complete'
      : `In progress (${registrationProgress}%)`;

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

  const missingInformation = [
    {
      section: 'Personal information',
      items: [
        !profile.firstName?.trim() && 'First name',
        !profile.lastName?.trim() && 'Last name',
        !profile.dateOfBirth?.trim() && 'Date of birth',
        !profile.mobileNumber?.trim() && 'Mobile phone number',
        !profile.emailAddress?.trim() && 'Email address',
        !profile.idPassportNumber?.trim() && 'ID or passport number (optional)',
      ].filter((item): item is string => Boolean(item)),
    },
    {
      section: 'Farm location',
      items: [
        !profile.province?.trim() && 'Province',
        !profile.municipality?.trim() && 'Municipality or district',
        !profile.physicalAddress?.trim() && 'Farm or plot address',
        !profile.ward?.trim() && 'Ward number (optional)',
      ].filter((item): item is string => Boolean(item)),
    },
    {
      section: 'Farm and production',
      items: [
        !farmInfo.farmName?.trim() && 'Farm name',
        !farmInfo.farmType && 'Primary farm type',
        !farmInfo.farmingMethod && 'Farming method',
        !(farmInfo.produceType?.length) && 'Produce types',
        !farmInfo.estimatedMonthlyProduction?.trim() && 'Estimated monthly production',
        !farmInfo.marketsCurrentlySupplying?.trim() && 'Markets currently supplying',
        farmInfo.projectedEmployees === undefined && 'Projected employees (optional)',
        farmInfo.certifications?.some((certification) => !certification.certificationName?.trim()) &&
          'Certification name for one or more entries',
      ].filter((item): item is string => Boolean(item)),
    },
    {
      section: 'Additional information',
      items: [
        !farmInfo.certifications?.length && 'Certifications (optional)',
        !farmInfo.waterDepartmentRegistrationStatus && 'DWS registration status',
        farmInfo.waterDepartmentRegistrationStatus === 'Yes' &&
          !farmInfo.waterDepartmentRegistrationNumber?.trim() &&
          'DWS registration number',
        farmInfo.waterDepartmentRegistrationStatus === 'Yes' &&
          !farmInfo.waterUseAuthorizationNumber?.trim() &&
          'Water-use authorisation reference',
        !uploadedFiles.some((file) => file.fileType === 'profile_photo' || file.fileType === 'farm_photo') &&
          'Profile or farm photos (optional)',
        !farmInfo.deRiskingPartners?.length && 'Support partners (optional)',
        farmInfo.deRiskingPartners?.some((partner) => !partner.partnerName?.trim()) &&
          'Partner name for one or more entries',
        !farmInfo.governmentSupport?.length && 'Government support details (optional)',
        farmInfo.governmentSupport?.some((support) => !support.department?.trim() || !support.description?.trim()) &&
          'Department or description for one or more support entries',
      ].filter((item): item is string => Boolean(item)),
    },
    {
      section: 'Farm operations and infrastructure',
      items: [
        !farmInfo.fixedStructures?.length && 'Fixed structures',
        !farmInfo.machineryVehicles?.length && 'Machinery and vehicles',
        !farmInfo.irrigationSystems?.length && 'Irrigation systems',
        !farmInfo.waterInfrastructure?.length && 'Water infrastructure',
        !farmInfo.implementsEquipment?.length && 'Implements and equipment',
      ].filter((item): item is string => Boolean(item)),
    },
  ].filter((group) => group.items.length > 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm overflow-y-auto animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full overflow-hidden border border-green-200 my-8 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-green-800 text-white p-5 sm:p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white/10 flex items-center justify-center"><FileText className="w-6 h-6 text-emerald-300" /></div>
            <div><h2 className="text-lg sm:text-xl font-bold">Submitted Farmer Registration</h2><p className="text-xs text-green-200">Thulwane Organic Farming</p></div>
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
                <p className="text-xs text-gray-600">
                  {readinessLevel}. This is an assessment, not an approval decision.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className={`${getReadinessColor()} font-bold px-3 py-1 rounded-full text-xs shadow-sm`}>{readinessScore}%</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <p className="rounded-lg bg-white/80 px-3 py-2">
                <strong>Account:</strong> {farmer.user.isVerified ? 'Email confirmed' : 'Email confirmation needed'}
              </p>
              <p className="rounded-lg bg-white/80 px-3 py-2">
                <strong>Profile:</strong> {profileStatus}
              </p>
              <p className="sm:col-span-2 text-gray-600">
                Email confirmation gives access to your account. Profile status shows completion or programme review.
                Last updated: {new Date(updatedAt).toLocaleString()}.
              </p>
            </div>
          </div>

          {/* 1. Personal Information */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 border-b border-gray-200 pb-2"><User className="w-5 h-5 text-green-700" /><h3 className="font-bold text-gray-900">Personal Information</h3></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-2xl">
              <div><span className="text-xs text-gray-500 block">First Name</span><p className="font-bold">{profile.firstName || 'Not provided'}</p></div>
              <div><span className="text-xs text-gray-500 block">Last Name</span><p className="font-bold">{profile.lastName || 'Not provided'}</p></div>
              <div><span className="text-xs text-gray-500 block">ID or Passport</span><p className="font-semibold">{profile.idPassportNumber || 'Not provided (Optional)'}</p></div>
              <div><span className="text-xs text-gray-500 block">Gender</span><p className="font-semibold">{profile.gender || 'Not provided'}</p></div>
              <div><span className="text-xs text-gray-500 block">Date of Birth</span><p className="font-semibold">{profile.dateOfBirth || 'Not provided'}</p></div>
              <div><span className="text-xs text-gray-500 block">Mobile Phone Number</span><p className="font-semibold">{profile.mobileNumber || 'Not provided'}</p></div>
              <div><span className="text-xs text-gray-500 block">Email Address</span><p className="font-semibold break-all">{profile.emailAddress || 'Not provided'}</p></div>
            </div>
          </div>

          {/* 2. Location */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 border-b border-gray-200 pb-2"><MapPin className="w-5 h-5 text-green-700" /><h3 className="font-bold text-gray-900">Farm Location & Address</h3></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-2xl">
              <div><span className="text-xs text-gray-500 block">Province</span><p className="font-bold">{profile.province || 'Not provided'}</p></div>
              <div><span className="text-xs text-gray-500 block">Municipality / District</span><p className="font-semibold">{profile.municipality || 'Not provided'}</p></div>
              <div><span className="text-xs text-gray-500 block">Ward</span><p className="font-semibold">{profile.ward || 'Not provided (Optional)'}</p></div>
              <div className="sm:col-span-2"><span className="text-xs text-gray-500 block">Physical Address of Farm or Plot</span><p className="font-semibold">{profile.physicalAddress || 'Not provided'}</p></div>
            </div>
          </div>

          {/* 3. Farming Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 border-b border-gray-200 pb-2"><Sprout className="w-5 h-5 text-green-700" /><h3 className="font-bold text-gray-900">Farming Operations & Production</h3></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-2xl">
              <div><span className="text-xs text-gray-500 block">Farm Name</span><p className="font-bold">{farmInfo.farmName || 'Not provided'}</p></div>
              <div><span className="text-xs text-gray-500 block">Primary Farm Type</span><p className="font-bold text-green-700">{farmInfo.farmType || 'Not provided'}</p></div>
              <div><span className="text-xs text-gray-500 block">Farming Method</span><p className="font-bold">{farmInfo.farmingMethod || 'Not provided'}</p></div>
              <div><span className="text-xs text-gray-500 block">Years of Farming Experience</span><p className="font-semibold">{farmInfo.yearsExperience} years</p></div>
              <div><span className="text-xs text-gray-500 block">Current Employees</span><p className="font-semibold">{farmInfo.numberOfEmployees}</p></div>
              <div><span className="text-xs text-gray-500 block">Projected Employees</span><p className="font-semibold">{farmInfo.projectedEmployees ?? 'Not provided (Optional)'}</p></div>
              <div><span className="text-xs text-gray-500 block">Estimated Monthly Production</span><p className="font-bold">{farmInfo.estimatedMonthlyProduction || 'Not provided'}</p></div>
              <div><span className="text-xs text-gray-500 block">Markets Currently Supplying</span><p className="font-semibold">{farmInfo.marketsCurrentlySupplying || 'Not provided'}</p></div>
              <div className="sm:col-span-2">
                <span className="text-xs text-gray-500 block">Produce Types Grown</span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {farmInfo.produceType?.length
                    ? farmInfo.produceType.map((prod, idx) => (
                        <span key={idx} className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-1 rounded-lg">{prod}</span>
                      ))
                    : <span className="text-sm text-gray-500">Not provided</span>}
                </div>
              </div>
              <div className="sm:col-span-2">
                <span className="text-xs text-gray-500 block">Certifications & Standards</span>
                <div className="mt-1 space-y-1">
                  {farmInfo.certifications?.length
                    ? farmInfo.certifications.map((certification) => (
                        <p key={certification.id} className="text-sm font-semibold">
                          {certification.certificationName || 'Unnamed certification'}
                          {certification.certificationBody && ` — ${certification.certificationBody}`}
                          {` (${certification.status})`}
                        </p>
                      ))
                    : <p className="text-sm text-gray-500">None provided (Optional)</p>}
                </div>
              </div>
              <div className="sm:col-span-2">
                <span className="text-xs text-gray-500 block">Department of Water and Sanitation Registration</span>
                <p className="font-semibold">
                  Status: {farmInfo.waterDepartmentRegistrationStatus || 'Not answered'}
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
            {uploadedFiles.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {uploadedFiles.map((file) => (
                  <div key={file.id} className="p-3 bg-gray-50 border border-gray-200 rounded-2xl flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-green-100 text-green-700 flex items-center justify-center font-bold text-[10px]">
                      {file.fileType === 'profile_photo' ? 'PROFILE' : file.fileType === 'farm_photo' ? 'FARM' : 'CERT'}
                    </div>
                    <div className="overflow-hidden">
                      <p className="font-semibold text-xs text-gray-900 truncate">{file.fileName}</p>
                      <p className="text-[10px] text-gray-500">
                        {file.storagePath ? 'Private photo storage' : 'Storage location unavailable'}
                        {' • '}{Math.max(1, Math.round(file.sizeBytes / 1024))} KB
                        {' • Uploaded '}{new Date(file.uploadedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-500 italic">No optional photos uploaded.</p>
            )}
          </div>

          {/* 5. Farm Operations (The 5 New Sections - Improved Presentation) */}
          <div className="space-y-4 pt-2 border-t border-gray-200">
            <h3 className="font-bold text-gray-900 text-base flex items-center gap-2"><FileText className="w-5 h-5 text-green-700" /> Farm Operations & Infrastructure</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { 
                  title: 'Fixed Structures', icon: Layers, items: farmInfo.fixedStructures, 
                  render: (item: any) => <div className="py-1.5 border-b border-gray-100 last:border-0 text-sm"><div className="flex justify-between gap-2"><span className="font-medium">{item.type} (x{item.quantity})</span><span className={`text-xs px-2 py-0.5 rounded-full border ${getConditionBadge(item.condition)}`}>{item.condition}</span></div><p className="text-xs text-gray-500">Size: {item.size || 'Not specified'}{item.notes && ` • Notes: ${item.notes}`}</p></div>
                },
                { 
                  title: 'Machinery & Vehicles', icon: Truck, items: farmInfo.machineryVehicles,
                  render: (item: any) => <div className="py-1.5 border-b border-gray-100 last:border-0 text-sm"><div className="flex justify-between gap-2"><span className="font-medium">{item.brand} {item.type} {item.model && `(${item.model})`} (x{item.quantity})</span><span className={`text-xs px-2 py-0.5 rounded-full border ${getConditionBadge(item.condition)}`}>{item.condition}</span></div><p className="text-xs text-gray-500">Ownership: {item.ownership}</p></div>
                },
                { 
                  title: 'Irrigation Systems', icon: Droplets, items: farmInfo.irrigationSystems,
                  render: (item: any) => <div className="py-1.5 border-b border-gray-100 last:border-0 text-sm"><div className="flex justify-between gap-2"><span className="font-medium">{item.type} ({item.areaCovered})</span><span className={`text-xs px-2 py-0.5 rounded-full border ${getConditionBadge(item.status)}`}>{item.status}</span></div><p className="text-xs text-gray-500">Water source: {item.waterSource}</p></div>
                },
                { 
                  title: 'Water Infrastructure', icon: Wrench, items: farmInfo.waterInfrastructure,
                  render: (item: any) => <div className="py-1.5 border-b border-gray-100 last:border-0 text-sm"><div className="flex justify-between gap-2"><span className="font-medium">{item.type} (x{item.quantity})</span><span className={`text-xs px-2 py-0.5 rounded-full border ${getConditionBadge(item.status)}`}>{item.status}</span></div>{item.capacity && <p className="text-xs text-gray-500">Capacity: {item.capacity}</p>}</div>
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
                <h4 className="font-bold text-sm text-gray-800 border-b border-gray-100 pb-2 mb-2">
                  Support and De-risking Partners
                </h4>
                {farmInfo.deRiskingPartners?.length ? (
                  <div className="space-y-3">
                    {farmInfo.deRiskingPartners.map((partner) => (
                      <div key={partner.id} className="text-sm">
                        <p className="font-semibold">{partner.partnerName || 'Partner name not provided'}</p>
                        <p className="text-xs text-gray-600">{partner.partnerType}</p>
                        {partner.description && <p className="text-xs text-gray-600">{partner.description}</p>}
                        {partner.commitment && <p className="text-xs text-gray-600">Support: {partner.commitment}</p>}
                        {partner.contactPerson && <p className="text-xs text-gray-600">Contact: {partner.contactPerson}</p>}
                        {partner.contactEmail && <p className="text-xs text-gray-600 break-all">Email: {partner.contactEmail}</p>}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-gray-500">No support partners listed.</p>
                )}
              </div>
              <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
                <h4 className="font-bold text-sm text-gray-800 border-b border-gray-100 pb-2 mb-2">
                  Government Support
                </h4>
                {farmInfo.governmentSupport?.length ? (
                  <div className="space-y-3">
                    {farmInfo.governmentSupport.map((support) => (
                      <div key={support.id} className="text-sm">
                        <p className="font-semibold">{support.department || 'Department not provided'} — {support.supportType}</p>
                        <p className="text-xs text-gray-600">{support.description}</p>
                        {support.value && <p className="text-xs text-gray-600">Value: {support.value}</p>}
                        <p className="text-xs text-gray-600">Status: {support.status}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-gray-500">No government support listed.</p>
                )}
              </div>
            </div>

          </div>

          <section className="rounded-2xl border border-red-300 bg-red-50 p-4 sm:p-5 space-y-3">
            <div className="flex items-start gap-2 text-red-800">
              <FileText className="w-5 h-5 flex-shrink-0" />
              <div>
                <h3 className="font-bold">Information not yet submitted</h3>
                <p className="text-xs mt-1">
                  Review the items below. Optional items are marked and may be left blank.
                </p>
              </div>
            </div>
            {missingInformation.length > 0 ? (
              <div className="space-y-3 text-sm text-red-800">
                {missingInformation.map((group) => (
                  <div key={group.section}>
                    <h4 className="font-bold">{group.section}</h4>
                    <ul className="list-disc pl-5">
                      {group.items.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm font-semibold text-red-800">No missing information was detected.</p>
            )}
          </section>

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