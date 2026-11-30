import React, { useEffect, useState } from 'react';
import {
  User,
  MapPin,
  Sprout,
  Image as ImageIcon,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Upload,
  Trash2,
  ShieldCheck,
  AlertCircle,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Plus,
  FileText,
  Landmark,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { supabase } from '../../lib/supabase';
import {
  Gender,
  FarmingMethod,
  FarmType,
  UploadedFile,
  FixedStructure,
  MachineryVehicle,
  IrrigationSystem,
  WaterInfrastructure,
  ImplementEquipment,
  DeRiskingPartner,
  GovernmentSupport,
  CertificationStatus,
} from '../../types';
import { COMMON_PRODUCE_OPTIONS } from '../../data/seedData';

const SOUTH_AFRICAN_PROVINCES = [
  'Eastern Cape',
  'Free State',
  'Gauteng',
  'KwaZulu-Natal',
  'Limpopo',
  'Mpumalanga',
  'Northern Cape',
  'North West',
  'Western Cape',
];

export const FarmerRegistrationWizard: React.FC = () => {
  const { currentUser, saveOrUpdateFarmerProfile, setActiveView } = useApp();
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [highestStepReached, setHighestStepReached] = useState(
    currentUser?.registrationProgress === 100 ? 5 : 1
  );
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [expandedOpSection, setExpandedOpSection] = useState<string | null>('fixedStructures');
  const [opSectionError, setOpSectionError] = useState<string | null>(null);
  const [stepError, setStepError] = useState('');
  const [saveError, setSaveError] = useState('');
  const [saving, setSaving] = useState(false);
  const [isOnline, setIsOnline] = useState(() => navigator.onLine);
  const [lastSavedAt, setLastSavedAt] = useState(currentUser?.updatedAt || '');

  // 1. Personal Info
  const [firstName, setFirstName] = useState(currentUser?.profile.firstName || '');
  const [lastName, setLastName] = useState(currentUser?.profile.lastName || '');
  const [idPassportNumber, setIdPassportNumber] = useState(currentUser?.profile.idPassportNumber || '');
  const [gender, setGender] = useState<Gender>(currentUser?.profile.gender || 'Male');
  const [dateOfBirth, setDateOfBirth] = useState(currentUser?.profile.dateOfBirth || '');
  const [mobileNumber, setMobileNumber] = useState(currentUser?.profile.mobileNumber || '');
  const [emailAddress, setEmailAddress] = useState(currentUser?.profile.emailAddress || '');

  // 2. Location
  const [province, setProvince] = useState(currentUser?.profile.province || 'Gauteng');
  const [municipality, setMunicipality] = useState(
    currentUser?.profile.municipality || 'City of Johannesburg Metropolitan Municipality'
  );
  const [ward, setWard] = useState(currentUser?.profile.ward || '');
  const [physicalAddress, setPhysicalAddress] = useState(currentUser?.profile.physicalAddress || '');

  // 3. Farm Info
  const [farmName, setFarmName] = useState(currentUser?.farmInfo.farmName || '');
  const [farmType, setFarmType] = useState<FarmType>(currentUser?.farmInfo.farmType || 'Vegetable Farming');
  const [produceTypes, setProduceTypes] = useState<string[]>(currentUser?.farmInfo.produceType || []);
  const [customProduceInput, setCustomProduceInput] = useState('');
  const [yearsExperience, setYearsExperience] = useState<number>(currentUser?.farmInfo.yearsExperience ?? 0);
  const [numberOfEmployees, setNumberOfEmployees] = useState<number>(currentUser?.farmInfo.numberOfEmployees ?? 0);
  const [projectedEmployees, setProjectedEmployees] = useState<number | undefined>(
    currentUser?.farmInfo.projectedEmployees
  );
  const [estimatedMonthlyProduction, setEstimatedMonthlyProduction] = useState(
    currentUser?.farmInfo.estimatedMonthlyProduction || ''
  );
  const [farmingMethod, setFarmingMethod] = useState<FarmingMethod>(
    currentUser?.farmInfo.farmingMethod || 'Open Field'
  );
  const [marketsCurrentlySupplying, setMarketsCurrentlySupplying] = useState(
    currentUser?.farmInfo.marketsCurrentlySupplying || ''
  );
  const [certifications, setCertifications] = useState<CertificationStatus[]>(
    currentUser?.farmInfo.certifications || []
  );
  const [waterDepartmentRegistrationStatus, setWaterDepartmentRegistrationStatus] = useState<
    'Yes' | 'No' | ''
  >(currentUser?.farmInfo.waterDepartmentRegistrationStatus || '');
  const [waterDepartmentRegistrationNumber, setWaterDepartmentRegistrationNumber] = useState(
    currentUser?.farmInfo.waterDepartmentRegistrationNumber || ''
  );
  const [waterUseAuthorizationNumber, setWaterUseAuthorizationNumber] = useState(
    currentUser?.farmInfo.waterUseAuthorizationNumber || ''
  );

  // 4. Uploads
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>(currentUser?.uploadedFiles || []);
  const [uploadingType, setUploadingType] = useState<'profile_photo' | 'farm_photo' | null>(null);
  const [uploadError, setUploadError] = useState('');
  const [pendingUpload, setPendingUpload] = useState<{
    fileType: 'profile_photo' | 'farm_photo';
    file: File;
  } | null>(null);

  // 5. Expanded Farm Operations
  const [fixedStructures, setFixedStructures] = useState<FixedStructure[]>(
    currentUser?.farmInfo.fixedStructures || []
  );
  const [machineryVehicles, setMachineryVehicles] = useState<MachineryVehicle[]>(
    currentUser?.farmInfo.machineryVehicles || []
  );
  const [irrigationSystems, setIrrigationSystems] = useState<IrrigationSystem[]>(
    currentUser?.farmInfo.irrigationSystems || []
  );
  const [waterInfrastructure, setWaterInfrastructure] = useState<WaterInfrastructure[]>(
    currentUser?.farmInfo.waterInfrastructure || []
  );
  const [implementsEquipment, setImplementsEquipment] = useState<ImplementEquipment[]>(
    currentUser?.farmInfo.implementsEquipment || []
  );

  // NEW: De‑risking Partners & Government Support
  const [deRiskingPartners, setDeRiskingPartners] = useState<DeRiskingPartner[]>(
    currentUser?.farmInfo.deRiskingPartners || []
  );
  const [governmentSupport, setGovernmentSupport] = useState<GovernmentSupport[]>(
    currentUser?.farmInfo.governmentSupport || []
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // --- Handlers for new arrays ---
  const addDeRiskingPartner = () => {
    setDeRiskingPartners((prev) => [
      ...prev,
      {
        id: `drp-${Date.now()}`,
        partnerName: '',
        partnerType: 'Technical',
        description: '',
        commitment: '',
      },
    ]);
  };
  const removeDeRiskingPartner = (idx: number) => {
    setDeRiskingPartners((prev) => prev.filter((_, i) => i !== idx));
  };
  const updateDeRiskingPartner = (idx: number, key: keyof DeRiskingPartner, value: any) => {
    setDeRiskingPartners((prev) => prev.map((p, i) => (i === idx ? { ...p, [key]: value } : p)));
  };

  const addGovernmentSupport = () => {
    setGovernmentSupport((prev) => [
      ...prev,
      {
        id: `gs-${Date.now()}`,
        department: '',
        supportType: 'Borehole',
        description: '',
        value: '',
        status: 'Committed',
      },
    ]);
  };
  const removeGovernmentSupport = (idx: number) => {
    setGovernmentSupport((prev) => prev.filter((_, i) => i !== idx));
  };
  const updateGovernmentSupport = (idx: number, key: keyof GovernmentSupport, value: any) => {
    setGovernmentSupport((prev) => prev.map((s, i) => (i === idx ? { ...s, [key]: value } : s)));
  };

  const addCertification = () => {
    setCertifications((prev) => [
      ...prev,
      {
        id: `cert-${Date.now()}`,
        certificationName: '',
        certificationBody: '',
        status: 'Not Yet Applied',
      },
    ]);
  };
  const removeCertification = (idx: number) => {
    setCertifications((prev) => prev.filter((_, i) => i !== idx));
  };
  const updateCertification = (idx: number, key: keyof CertificationStatus, value: any) => {
    setCertifications((prev) => prev.map((c, i) => (i === idx ? { ...c, [key]: value } : c)));
  };

  // --- Existing handlers ---
  const handleRemoveItem = <T,>(setter: React.Dispatch<React.SetStateAction<T[]>>, id: string) => {
    setter((prev) => prev.filter((item) => (item as any).id !== id));
  };

  const uploadPhoto = async (fileType: 'profile_photo' | 'farm_photo', file: File) => {
    setUploadError('');
    if (!currentUser || !supabase) {
      setUploadError('Sign in and configure Supabase before uploading photos.');
      return;
    }
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setUploadError('Choose a JPG, PNG, or WebP image.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadError('Photos must be 5 MB or smaller.');
      return;
    }

    setPendingUpload({ fileType, file });
    setUploadingType(fileType);
    try {
      const safeFileName = file.name.replace(/[^A-Za-z0-9._-]/g, '_');
      const storagePath = `${currentUser.user.id}/${crypto.randomUUID()}-${safeFileName}`;
      const { error } = await supabase.storage
        .from('farmer-uploads')
        .upload(storagePath, file, { contentType: file.type, upsert: false });
      if (error) throw error;

      const newFile: UploadedFile = {
        id: crypto.randomUUID(),
        farmerProfileId: currentUser.user.id,
        fileType,
        fileName: file.name,
        url: '',
        storagePath,
        uploadedAt: new Date().toISOString(),
        sizeBytes: file.size,
      };
      setUploadedFiles((prev) => [...prev, newFile]);
      setPendingUpload(null);
    } catch (error) {
      setUploadError(
        `Photo upload failed: ${error instanceof Error ? error.message : 'Please try again.'} Your selected photo is kept on this page.`
      );
    } finally {
      setUploadingType(null);
    }
  };

  const handleFileSelected = (fileType: 'profile_photo' | 'farm_photo', e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (file) void uploadPhoto(fileType, file);
  };

  const retryPhotoUpload = () => {
    if (pendingUpload) void uploadPhoto(pendingUpload.fileType, pendingUpload.file);
  };

  const toggleProduceType = (item: string) => {
    if (produceTypes.includes(item)) {
      setProduceTypes(produceTypes.filter((p) => p !== item));
    } else {
      setProduceTypes([...produceTypes, item]);
    }
  };

  const handleAddCustomProduce = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && customProduceInput.trim()) {
      e.preventDefault();
      if (!produceTypes.includes(customProduceInput.trim())) {
        setProduceTypes([...produceTypes, customProduceInput.trim()]);
      }
      setCustomProduceInput('');
    }
  };

  const handleRemoveFile = async (id: string) => {
    const file = uploadedFiles.find((item) => item.id === id);
    if (file?.storagePath) {
      if (!supabase) {
        setUploadError('Supabase is not configured; photo was not removed.');
        return;
      }
      try {
        const { error } = await supabase.storage.from('farmer-uploads').remove([file.storagePath]);
        if (error) throw error;
      } catch (error) {
        setUploadError(`Could not remove photo: ${error instanceof Error ? error.message : 'Please try again.'}`);
        return;
      }
    }
    setUploadedFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const validateCurrentStep = () => {
    const missingFields: string[] = [];

    if (currentStep === 1) {
      if (!firstName.trim()) missingFields.push('first name');
      if (!lastName.trim()) missingFields.push('last name');
      if (!dateOfBirth) missingFields.push('date of birth');
      if (!mobileNumber.trim()) missingFields.push('mobile phone number');
      if (!emailAddress.trim()) missingFields.push('email address');
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress.trim())) {
        missingFields.push('a valid email address');
      }
    } else if (currentStep === 2) {
      if (!province) missingFields.push('province');
      if (!municipality.trim()) missingFields.push('municipality or district');
      if (!physicalAddress.trim()) missingFields.push('farm or plot address');
    } else if (currentStep === 3) {
      if (!farmName.trim()) missingFields.push('farm name');
      if (produceTypes.length === 0) missingFields.push('at least one produce type');
      if (!estimatedMonthlyProduction.trim()) missingFields.push('estimated monthly production');
      if (!marketsCurrentlySupplying.trim()) missingFields.push('markets currently supplying');
    }

    if (missingFields.length > 0) {
      setStepError(`Please complete: ${missingFields.join(', ')}.`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return false;
    }

    setStepError('');
    return true;
  };

  const handleSaveAndContinue = async () => {
    setOpSectionError(null);
    setStepError('');
    setSaveError('');

    if (!validateCurrentStep()) return;

    if (currentStep === 5) {
      const filledCount = [
        fixedStructures,
        machineryVehicles,
        irrigationSystems,
        waterInfrastructure,
        implementsEquipment,
      ].filter((arr) => arr.length > 0).length;

      if (filledCount < 3) {
        setOpSectionError(
          'Please fill in at least 3 out of the 5 operation sections (e.g., Fixed Structures, Vehicles, and Water) before continuing.'
        );
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
    }

    setSaving(true);
    try {
      await saveOrUpdateFarmerProfile(
        {
        firstName,
        lastName,
        idPassportNumber,
        gender,
        dateOfBirth,
        mobileNumber,
        emailAddress,
        province,
        municipality,
        ward,
        physicalAddress,
        },
        {
        farmName,
        farmType,
        produceType: produceTypes,
        yearsExperience,
        numberOfEmployees,
        projectedEmployees,
        estimatedMonthlyProduction,
        farmingMethod,
        marketsCurrentlySupplying,
        certifications,
        waterDepartmentRegistrationStatus: waterDepartmentRegistrationStatus || undefined,
        waterDepartmentRegistrationNumber,
        waterUseAuthorizationNumber,
        fixedStructures,
        machineryVehicles,
        irrigationSystems,
        waterInfrastructure,
        implementsEquipment,
        deRiskingPartners,
        governmentSupport,
        },
        uploadedFiles
      );
      setLastSavedAt(new Date().toISOString());
      if (currentStep < 5) {
        setHighestStepReached((highest) => Math.max(highest, currentStep + 1));
        setCurrentStep(currentStep + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setShowSuccessToast(true);
        setTimeout(() => {
          setShowSuccessToast(false);
          setActiveView('dashboard');
        }, 2000);
      }
    } catch (error) {
      setSaveError(
        `Could not save your answers: ${error instanceof Error ? error.message : 'Please try again.'} Your answers are still on this page. Reconnect if needed, then select “Retry Save”.`
      );
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setSaving(false);
    }
  };

  // ===================== RENDER =====================
  const steps = [
    { number: 1, title: 'Personal Info', icon: User },
    { number: 2, title: 'Location', icon: MapPin },
    { number: 3, title: 'Farm Info', icon: Sprout },
    { number: 4, title: 'Photos', icon: ImageIcon },
    { number: 5, title: 'Operations', icon: FileText },
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Stepper Header */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 shadow-md border border-gray-200">
        <div className="mb-4 space-y-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
            <p className="text-sm font-bold text-gray-900" aria-live="polite">
              Section {currentStep} of {steps.length}: {steps[currentStep - 1].title}
            </p>
            <p className="text-xs text-gray-500">
              {lastSavedAt
                ? `Last saved to your account: ${new Date(lastSavedAt).toLocaleString()}`
                : 'Your answers are saved to your account when you select “Save & Continue”.'}
            </p>
          </div>
          <div
            className="h-2 w-full overflow-hidden rounded-full bg-gray-100"
            role="progressbar"
            aria-label="Registration sections completed"
            aria-valuemin={0}
            aria-valuemax={steps.length}
            aria-valuenow={currentStep - 1}
          >
            <div
              className="h-full rounded-full bg-green-600 transition-all"
              style={{ width: `${((currentStep - 1) / steps.length) * 100}%` }}
            />
          </div>
          <p className="text-xs text-gray-500">
            Complete one section at a time. Fields marked * are required. You can return to a section you have already reached.
          </p>
        </div>
        {!isOnline && (
          <div role="status" className="mb-4 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
            Your internet connection is unavailable. Answers on this page are kept for now. Keep this page open, reconnect, then retry saving or uploading.
          </div>
        )}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-4">
          {steps.map((step) => {
            const Icon = step.icon;
            const isActive = currentStep === step.number;
            const isCompleted = step.number < currentStep || step.number < highestStepReached;
            const isLocked = step.number > highestStepReached;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => {
                  setStepError('');
                  setCurrentStep(step.number);
                }}
                disabled={isLocked}
                aria-current={isActive ? 'step' : undefined}
                title={isLocked ? 'Save the previous section to continue.' : undefined}
                className={`p-3 sm:p-4 rounded-2xl flex items-center gap-3 transition-all text-left border-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                  isActive
                    ? 'bg-green-700 text-white border-green-700 shadow-md'
                    : isCompleted
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                    : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-gray-300'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : isCompleted
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                </div>
                <div className="overflow-hidden">
                  <span className="text-[10px] uppercase font-bold tracking-wider block opacity-80">
                    Step {step.number}
                  </span>
                  <p className="font-bold text-xs sm:text-sm truncate">{step.title}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {stepError && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">
          {stepError}
        </div>
      )}

      {/* Step 1: Personal */}
      {currentStep === 1 && (
        <div className="bg-white rounded-3xl p-5 sm:p-8 shadow-md border border-gray-200 space-y-5 animate-fade-in">
          <div className="border-b border-gray-100 pb-3">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <User className="w-5 h-5 text-green-700" />
              <span>1. Personal Information</span>
            </h2>
            <p className="text-xs text-gray-500">Please enter your legal name and contact details. Fields marked * are needed to continue. ID or Passport Number is optional.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">First Name *</label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="e.g. Sipho"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 text-sm outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Last Name *</label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="e.g. Mokoena"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 text-sm outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">ID or Passport Number (Optional)</label>
              <input
                type="text"
                value={idPassportNumber}
                onChange={(e) => setIdPassportNumber(e.target.value)}
                placeholder="13-digit SA ID or Passport"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 text-sm outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Gender *</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as Gender)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 text-sm outline-none bg-white"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Date of Birth *</label>
              <input
                type="date"
                value={dateOfBirth}
                onChange={(e) => setDateOfBirth(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 text-sm outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Mobile Phone Number *</label>
              <input
                type="text"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                placeholder="+27 82 555 0192"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 text-sm outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-gray-700 mb-1">Email Address *</label>
              <input
                type="email"
                value={emailAddress}
                onChange={(e) => setEmailAddress(e.target.value)}
                placeholder="name@example.co.za"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 text-sm outline-none"
              />
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Location */}
      {currentStep === 2 && (
        <div className="bg-white rounded-3xl p-5 sm:p-8 shadow-md border border-gray-200 space-y-5 animate-fade-in">
          <div className="border-b border-gray-100 pb-3">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-green-700" />
              <span>2. Farm Location & Address</span>
            </h2>
            <p className="text-xs text-gray-500">Where is your farm or plot located? This helps programme coordinators plan logistics.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Province *</label>
              <select
                value={SOUTH_AFRICAN_PROVINCES.includes(province) ? province : ''}
                onChange={(e) => setProvince(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 text-sm outline-none bg-white"
              >
                <option value="">Select a province...</option>
                {SOUTH_AFRICAN_PROVINCES.map((prov) => (
                  <option key={prov} value={prov}>
                    {prov}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Municipality / District *</label>
              <input
                type="text"
                value={municipality}
                onChange={(e) => setMunicipality(e.target.value)}
                placeholder="e.g. City of Johannesburg Metropolitan Municipality"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 text-sm outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Ward Number (Optional)</label>
              <input
                type="text"
                value={ward}
                onChange={(e) => setWard(e.target.value)}
                placeholder="e.g. Ward 33 (Soweto) or Ward 4 (Orange Farm)"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 text-sm outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-gray-700 mb-1">Physical Address of Farm or Plot *</label>
              <textarea
                rows={2}
                value={physicalAddress}
                onChange={(e) => setPhysicalAddress(e.target.value)}
                placeholder="Street address, plot number, or landmark description"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 text-sm outline-none"
              />
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Farm Info */}
      {currentStep === 3 && (
        <div className="bg-white rounded-3xl p-5 sm:p-8 shadow-md border border-gray-200 space-y-5 animate-fade-in">
          <div className="border-b border-gray-100 pb-3">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <Sprout className="w-5 h-5 text-green-700" />
              <span>3. Farming Operations & Produce</span>
            </h2>
            <p className="text-xs text-gray-500">Tell us what you grow, your farming methods, and your monthly production capacity.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Farm Name *</label>
              <input
                type="text"
                value={farmName}
                onChange={(e) => setFarmName(e.target.value)}
                placeholder="e.g. Soweto Green Leaf Hydroponics"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 text-sm outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Primary Farm Type *</label>
              <select
                value={farmType}
                onChange={(e) => setFarmType(e.target.value as FarmType)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 text-sm outline-none bg-white"
              >
                <option value="Vegetable Farming">Vegetable Farming</option>
                <option value="Fruit Farming">Fruit Farming</option>
                <option value="Poultry & Livestock">Poultry & Livestock</option>
                <option value="Herbs & Microgreens">Herbs & Microgreens</option>
                <option value="Grain & Field Crops">Grain & Field Crops</option>
                <option value="Mixed Farming">Mixed Farming</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Farming Method *</label>
              <select
                value={farmingMethod}
                onChange={(e) => setFarmingMethod(e.target.value as FarmingMethod)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 text-sm outline-none bg-white"
              >
                <option value="Open Field">Open Field (Traditional)</option>
                <option value="Greenhouse">Greenhouse Tunnels</option>
                <option value="Shade Net / Protected Cultivation">Shade Net / Protected Cultivation</option>
                <option value="Hydroponics">Hydroponics / Aquaponics</option>
                <option value="Mixed">Mixed Methods</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Years of Farming Experience *</label>
              <input
                type="number"
                min={0}
                value={yearsExperience}
                onChange={(e) => setYearsExperience(Number(e.target.value))}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 text-sm outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Number of Employees (Current) *</label>
              <input
                type="number"
                min={0}
                value={numberOfEmployees}
                onChange={(e) => setNumberOfEmployees(Number(e.target.value))}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 text-sm outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Projected Employees (Future)</label>
              <input
                type="number"
                min={0}
                value={projectedEmployees ?? ''}
                onChange={(e) => setProjectedEmployees(e.target.value ? parseInt(e.target.value) : undefined)}
                placeholder="e.g., 15"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 text-sm outline-none"
              />
              <p className="text-[10px] text-gray-400 mt-1">Number of jobs you plan to create in the next 12 months.</p>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-gray-700 mb-1">Estimated Monthly Production *</label>
              <input
                type="text"
                value={estimatedMonthlyProduction}
                onChange={(e) => setEstimatedMonthlyProduction(e.target.value)}
                placeholder="e.g. 1,800 kg per month or 500 bunches/day"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 text-sm outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-gray-700 mb-1">Produce Types Grown (Select all that apply) *</label>
              <div className="flex flex-wrap gap-2 mt-2">
                {COMMON_PRODUCE_OPTIONS.map((prod) => {
                  const isSelected = produceTypes.includes(prod);
                  return (
                    <button
                      key={prod}
                      type="button"
                      onClick={() => toggleProduceType(prod)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                        isSelected
                          ? 'bg-green-700 text-white border-green-700 shadow-sm'
                          : 'bg-gray-50 text-gray-700 border-gray-300 hover:bg-gray-100'
                      }`}
                    >
                      {prod}
                    </button>
                  );
                })}
              </div>
              <div className="mt-3">
                <input
                  type="text"
                  value={customProduceInput}
                  onChange={(e) => setCustomProduceInput(e.target.value)}
                  onKeyDown={handleAddCustomProduce}
                  placeholder="Type other produce and press Enter to add..."
                  className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-green-600 outline-none"
                />
              </div>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-gray-700 mb-1">Markets Currently Supplying *</label>
              <input
                type="text"
                value={marketsCurrentlySupplying}
                onChange={(e) => setMarketsCurrentlySupplying(e.target.value)}
                placeholder="e.g. Soweto local vendors, informal markets, schools, bulk buyers"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 text-sm outline-none"
              />
            </div>

            {/* Certifications (Array) */}
            <div className="sm:col-span-2 border-t border-gray-100 pt-4 mt-2">
              <h4 className="font-bold text-gray-800 text-sm mb-2">Certifications & Standards</h4>
              {certifications.map((cert, idx) => (
                <div key={cert.id} className="flex flex-wrap items-end gap-3 p-3 bg-gray-50 rounded-xl border border-gray-200 mb-2">
                  <div className="flex-1 min-w-[120px]">
                    <label className="block text-[10px] font-bold text-gray-600">Name</label>
                    <input
                      type="text"
                      value={cert.certificationName}
                      onChange={(e) => updateCertification(idx, 'certificationName', e.target.value)}
                      placeholder="e.g., Organic"
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 text-xs"
                    />
                  </div>
                  <div className="flex-1 min-w-[100px]">
                    <label className="block text-[10px] font-bold text-gray-600">Body</label>
                    <input
                      type="text"
                      value={cert.certificationBody || ''}
                      onChange={(e) => updateCertification(idx, 'certificationBody', e.target.value)}
                      placeholder="SIZA"
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 text-xs"
                    />
                  </div>
                  <div className="flex-1 min-w-[120px]">
                    <label className="block text-[10px] font-bold text-gray-600">Status</label>
                    <select
                      value={cert.status}
                      onChange={(e) => updateCertification(idx, 'status', e.target.value as any)}
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 text-xs bg-white"
                    >
                      <option value="Certified">Certified ✓</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Applied">Applied</option>
                      <option value="Pending">Pending</option>
                      <option value="Not Yet Applied">Not Yet Applied</option>
                    </select>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeCertification(idx)}
                    className="text-red-500 hover:text-red-700 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={addCertification}
                className="text-green-700 hover:text-green-800 font-bold text-xs flex items-center gap-1"
              >
                <Plus className="w-4 h-4" /> Add Certification
              </button>
            </div>
            <section className="sm:col-span-2 border-t border-gray-100 pt-4 mt-2 space-y-3">
              <h4 className="font-bold text-gray-800 text-sm flex items-center gap-2">
                <Landmark className="w-4 h-4 text-green-700" />
                Department of Water and Sanitation Registration
              </h4>
              <p className="text-xs text-gray-600">
                Are you registered with the Department of Water and Sanitation (DWS)?
              </p>
              <div className="flex flex-wrap gap-4">
                {(['Yes', 'No'] as const).map((answer) => (
                  <label key={answer} className="flex items-center gap-2 text-xs font-medium text-gray-700">
                    <input
                      type="radio"
                      name="waterDepartmentRegistration"
                      value={answer}
                      checked={waterDepartmentRegistrationStatus === answer}
                      onChange={() => {
                        setWaterDepartmentRegistrationStatus(answer);
                        if (answer === 'No') {
                          setWaterDepartmentRegistrationNumber('');
                          setWaterUseAuthorizationNumber('');
                        }
                      }}
                      className="w-4 h-4 text-green-600"
                    />
                    {answer}
                  </label>
                ))}
              </div>
              {waterDepartmentRegistrationStatus === 'No' && (
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-950">
                  <p className="font-semibold">
                    Please register with the Department of Water and Sanitation if your farming activities require it.
                  </p>
                  <a
                    href="https://www.dws.gov.za/"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex font-bold text-green-800 underline hover:text-green-900"
                  >
                    Visit the Department of Water and Sanitation website
                  </a>
                </div>
              )}
              {waterDepartmentRegistrationStatus === 'Yes' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl border border-green-200 bg-green-50/50 p-4">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-gray-700">
                      DWS registration number
                    </label>
                    <input
                      type="text"
                      value={waterDepartmentRegistrationNumber}
                      onChange={(e) => setWaterDepartmentRegistrationNumber(e.target.value)}
                      placeholder="Enter your registration number"
                      className="w-full rounded-xl border border-gray-300 px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-green-600"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-gray-700">
                      Water use licence / authorisation reference
                    </label>
                    <input
                      type="text"
                      value={waterUseAuthorizationNumber}
                      onChange={(e) => setWaterUseAuthorizationNumber(e.target.value)}
                      placeholder="Enter your licence or authorisation reference"
                      className="w-full rounded-xl border border-gray-300 px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-green-600"
                    />
                  </div>
                  <p className="sm:col-span-2 text-[10px] text-gray-600">
                    Enter registration references only. Do not enter your DWS account password.
                  </p>
                </div>
              )}
            </section>
          </div>
        </div>
      )}

      {/* Step 4: Photos */}
      {currentStep === 4 && (
        <div className="bg-white rounded-3xl p-5 sm:p-8 shadow-md border border-gray-200 space-y-5 animate-fade-in">
          <div className="border-b border-gray-100 pb-3">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-green-700" />
              <span>4. Optional Photos</span>
            </h2>
            <p className="text-xs text-gray-500">Upload a profile photo or pictures of your farm, tunnels, or produce. This helps us get to know you better.</p>
          </div>

          {uploadError && (
            <div role="alert" className="p-3 bg-amber-50 border border-amber-200 text-amber-900 text-xs rounded-xl space-y-2">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{uploadError}</span>
              </div>
              {pendingUpload && (
                <button
                  type="button"
                  onClick={retryPhotoUpload}
                  disabled={!isOnline || uploadingType !== null}
                  className="rounded-lg bg-amber-800 px-3 py-2 font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {uploadingType ? 'Uploading…' : isOnline ? 'Retry photo upload' : 'Reconnect to retry upload'}
                </button>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 border-2 border-dashed border-green-300 rounded-2xl bg-green-50/40 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-green-100 text-green-800 flex items-center justify-center mx-auto">
                <Upload className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-sm">Profile Photo</h3>
                <p className="text-xs text-gray-500 mt-0.5">Optional headshot. JPG, PNG, or WebP; 5 MB maximum.</p>
              </div>
              <label className="inline-block bg-green-700 hover:bg-green-800 text-white font-bold py-2 px-4 rounded-xl text-xs transition cursor-pointer">
                {uploadingType === 'profile_photo' ? 'Uploading…' : '+ Upload Profile Photo'}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  disabled={uploadingType !== null}
                  onChange={(e) => handleFileSelected('profile_photo', e)}
                />
              </label>
            </div>

            <div className="p-5 border-2 border-dashed border-green-300 rounded-2xl bg-green-50/40 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-green-100 text-green-800 flex items-center justify-center mx-auto">
                <Upload className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-sm">Farm / Tunnel Photos</h3>
                <p className="text-xs text-gray-500 mt-0.5">Optional farm pictures. JPG, PNG, or WebP; 5 MB maximum.</p>
              </div>
              <label className="inline-block bg-green-700 hover:bg-green-800 text-white font-bold py-2 px-4 rounded-xl text-xs transition cursor-pointer">
                {uploadingType === 'farm_photo' ? 'Uploading…' : '+ Upload Farm Photo'}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  disabled={uploadingType !== null}
                  onChange={(e) => handleFileSelected('farm_photo', e)}
                />
              </label>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider">Uploaded Photos ({uploadedFiles.length})</h4>
            {uploadedFiles.length === 0 ? (
              <p className="text-xs text-gray-500 italic p-3 bg-gray-50 rounded-xl">No photos uploaded yet. You can skip this step or add them later.</p>
            ) : (
              <div className="space-y-2">
                {uploadedFiles.map((file) => (
                  <div
                    key={file.id}
                    className="p-3.5 bg-gray-50 border border-gray-200 rounded-2xl flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="w-10 h-10 rounded-xl bg-green-100 text-green-800 flex items-center justify-center font-bold text-xs flex-shrink-0">
                        {file.fileType === 'profile_photo' ? 'PRO' : 'FARM'}
                      </div>
                      <div className="overflow-hidden">
                        <p className="font-bold text-xs text-gray-900 truncate">{file.fileName}</p>
                        <p className="text-[10px] text-gray-500">Uploaded successfully</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveFile(file.id)}
                      className="text-red-500 hover:text-red-700 p-2 rounded-lg hover:bg-red-50 transition"
                      title="Remove file"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Step 5: Farm Operations */}
      {currentStep === 5 && (
        <div className="bg-white rounded-3xl p-5 sm:p-8 shadow-md border border-gray-200 space-y-6 animate-fade-in">
          <div className="border-b border-gray-100 pb-3">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-green-700" />
              <span>5. Farm Operations & Infrastructure</span>
            </h2>
            <p className="text-xs text-gray-500">Tell us about your farm's structures, machinery, water, and equipment. Click the + button to add multiple items.</p>
          </div>

          {opSectionError && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-xs rounded-xl flex items-center gap-2 animate-fade-in">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{opSectionError}</span>
            </div>
          )}

          <div className="space-y-4">
            {/* 1. Fixed Structures */}
            <OperationAccordion
              title="Fixed Structures"
              isOpen={expandedOpSection === 'fixedStructures'}
              toggle={() => setExpandedOpSection(expandedOpSection === 'fixedStructures' ? null : 'fixedStructures')}
              items={fixedStructures}
              renderItem={(item, idx) => (
                <div key={item.id} className="p-3 bg-gray-50 rounded-xl border border-gray-200 text-sm space-y-2">
                  <div className="flex justify-between font-bold">
                    <span>{item.type}</span>
                    <button onClick={() => handleRemoveItem(setFixedStructures, item.id)} className="text-red-500 p-1">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex gap-2 text-xs text-gray-600 flex-wrap">
                    <span>Qty: {item.quantity}</span>
                    <span>Size: {item.size}</span>
                    <span>Condition: {item.condition}</span>
                  </div>
                  {item.notes && <div className="text-xs text-gray-500 italic">Note: {item.notes}</div>}
                </div>
              )}
            >
              <div className="pt-4 border-t border-gray-200 mt-4 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <select id="fsType" className="px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white">
                    <option value="Greenhouse">Greenhouse</option>
                    <option value="Packhouse">Packhouse</option>
                    <option value="Storage Shed">Storage Shed</option>
                    <option value="Cold Room">Cold Room</option>
                    <option value="Livestock Shelter">Livestock Shelter</option>
                    <option value="Worker Accommodation">Worker Accommodation</option>
                    <option value="Office">Office</option>
                    <option value="Fencing">Fencing</option>
                    <option value="Other">Other</option>
                  </select>
                  <input id="fsQty" type="number" placeholder="Quantity" defaultValue="1" className="px-3 py-2 rounded-xl border border-gray-300 text-xs" />
                  <select id="fsCond" className="px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white">
                    <option value="Good">Good</option>
                    <option value="Fair">Fair</option>
                    <option value="Needs Repair">Needs Repair</option>
                  </select>
                </div>
                <div className="flex gap-3">
                  <input id="fsSize" type="text" placeholder="Size (e.g. 10m x 5m)" className="flex-1 px-3 py-2 rounded-xl border border-gray-300 text-xs" />
                  <input id="fsNotes" type="text" placeholder="Notes (Optional)" className="flex-1 px-3 py-2 rounded-xl border border-gray-300 text-xs" />
                </div>
                <button
                  onClick={() => {
                    const type = (document.getElementById('fsType') as HTMLSelectElement).value;
                    const qty = parseInt((document.getElementById('fsQty') as HTMLInputElement).value) || 1;
                    const cond = (document.getElementById('fsCond') as HTMLSelectElement).value;
                    const size = (document.getElementById('fsSize') as HTMLInputElement).value || 'Not Specified';
                    const notes = (document.getElementById('fsNotes') as HTMLInputElement).value || '';
                    setFixedStructures(prev => [...prev, { id: `fs-${Date.now()}`, type, quantity: qty, size, condition: cond, notes }]);
                    (document.getElementById('fsQty') as HTMLInputElement).value = '1';
                    (document.getElementById('fsSize') as HTMLInputElement).value = '';
                    (document.getElementById('fsNotes') as HTMLInputElement).value = '';
                  }}
                  className="w-full flex items-center justify-center gap-1.5 bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-xl text-xs transition shadow-sm"
                >
                  <Plus className="w-4 h-4" /> Add This Structure
                </button>
              </div>
            </OperationAccordion>

            {/* 2. Machinery & Vehicles */}
            <OperationAccordion
              title="Machinery & Vehicles"
              isOpen={expandedOpSection === 'machineryVehicles'}
              toggle={() => setExpandedOpSection(expandedOpSection === 'machineryVehicles' ? null : 'machineryVehicles')}
              items={machineryVehicles}
              renderItem={(item, idx) => (
                <div key={item.id} className="p-3 bg-gray-50 rounded-xl border border-gray-200 text-sm space-y-2">
                  <div className="flex justify-between font-bold">
                    <span>
                      {item.brand} {item.type}
                    </span>
                    <button onClick={() => handleRemoveItem(setMachineryVehicles, item.id)} className="text-red-500 p-1">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex gap-2 text-xs text-gray-600 flex-wrap">
                    <span>Qty: {item.quantity}</span>
                    <span>Status: {item.ownership}</span>
                    <span>Condition: {item.condition}</span>
                  </div>
                </div>
              )}
            >
              <div className="pt-4 border-t border-gray-200 mt-4 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <select id="mvType" className="px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white">
                    <option value="Tractor">Tractor</option>
                    <option value="Combine Harvester">Combine Harvester</option>
                    <option value="Truck">Truck</option>
                    <option value="Light Delivery Vehicle/Bakkie">Light Delivery Vehicle/Bakkie</option>
                    <option value="Other">Other</option>
                  </select>
                  <input id="mvBrand" type="text" placeholder="Brand" className="px-3 py-2 rounded-xl border border-gray-300 text-xs" />
                  <input id="mvModel" type="text" placeholder="Model (Optional)" className="px-3 py-2 rounded-xl border border-gray-300 text-xs" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <input id="mvQty" type="number" placeholder="Quantity" defaultValue="1" className="px-3 py-2 rounded-xl border border-gray-300 text-xs" />
                  <select id="mvOwn" className="px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white">
                    <option value="Owned">Owned</option>
                    <option value="Hired">Hired</option>
                    <option value="Shared">Shared</option>
                  </select>
                  <select id="mvCond" className="px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white">
                    <option value="Good">Good</option>
                    <option value="Fair">Fair</option>
                    <option value="Needs Repair">Needs Repair</option>
                  </select>
                </div>
                <button
                  onClick={() => {
                    const type = (document.getElementById('mvType') as HTMLSelectElement).value;
                    const brand = (document.getElementById('mvBrand') as HTMLInputElement).value || 'Unknown';
                    const model = (document.getElementById('mvModel') as HTMLInputElement).value || undefined;
                    const qty = parseInt((document.getElementById('mvQty') as HTMLInputElement).value) || 1;
                    const ownership = (document.getElementById('mvOwn') as HTMLSelectElement).value as 'Owned' | 'Hired' | 'Shared';
                    const cond = (document.getElementById('mvCond') as HTMLSelectElement).value;
                    setMachineryVehicles(prev => [...prev, { id: `mv-${Date.now()}`, type, brand, model, quantity: qty, ownership, condition: cond }]);
                    (document.getElementById('mvBrand') as HTMLInputElement).value = '';
                    (document.getElementById('mvModel') as HTMLInputElement).value = '';
                    (document.getElementById('mvQty') as HTMLInputElement).value = '1';
                  }}
                  className="w-full flex items-center justify-center gap-1.5 bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-xl text-xs transition shadow-sm"
                >
                  <Plus className="w-4 h-4" /> Add This Vehicle
                </button>
              </div>
            </OperationAccordion>

            {/* 3. Irrigation Systems */}
            <OperationAccordion
              title="Irrigation Systems"
              isOpen={expandedOpSection === 'irrigationSystems'}
              toggle={() => setExpandedOpSection(expandedOpSection === 'irrigationSystems' ? null : 'irrigationSystems')}
              items={irrigationSystems}
              renderItem={(item, idx) => (
                <div key={item.id} className="p-3 bg-gray-50 rounded-xl border border-gray-200 text-sm space-y-2">
                  <div className="flex justify-between font-bold">
                    <span>{item.type}</span>
                    <button onClick={() => handleRemoveItem(setIrrigationSystems, item.id)} className="text-red-500 p-1">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex gap-2 text-xs text-gray-600 flex-wrap">
                    <span>Area: {item.areaCovered}</span>
                    <span>Source: {item.waterSource}</span>
                    <span>Status: {item.status}</span>
                  </div>
                </div>
              )}
            >
              <div className="pt-4 border-t border-gray-200 mt-4 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <select id="isType" className="px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white">
                    <option value="Drip/Micro Irrigation">Drip/Micro Irrigation</option>
                    <option value="Sprinkler Irrigation">Sprinkler Irrigation</option>
                    <option value="Centre Pivots">Centre Pivots</option>
                    <option value="Furrow Irrigation">Furrow Irrigation</option>
                    <option value="Flood Irrigation">Flood Irrigation</option>
                    <option value="Other">Other</option>
                  </select>
                  <input id="isArea" type="text" placeholder="Area Covered (e.g. 100 sq m)" className="px-3 py-2 rounded-xl border border-gray-300 text-xs" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input id="isSource" type="text" placeholder="Water Source (e.g. Borehole)" className="px-3 py-2 rounded-xl border border-gray-300 text-xs" />
                  <select id="isStatus" className="px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white">
                    <option value="Operational">Operational</option>
                    <option value="Needs Repair">Needs Repair</option>
                    <option value="Non-Functional">Non-Functional</option>
                  </select>
                </div>
                <button
                  onClick={() => {
                    const type = (document.getElementById('isType') as HTMLSelectElement).value;
                    const area = (document.getElementById('isArea') as HTMLInputElement).value || 'Not specified';
                    const source = (document.getElementById('isSource') as HTMLInputElement).value || 'Not specified';
                    const status = (document.getElementById('isStatus') as HTMLSelectElement).value;
                    setIrrigationSystems(prev => [...prev, { id: `is-${Date.now()}`, type, areaCovered: area, waterSource: source, status }]);
                    (document.getElementById('isArea') as HTMLInputElement).value = '';
                    (document.getElementById('isSource') as HTMLInputElement).value = '';
                  }}
                  className="w-full flex items-center justify-center gap-1.5 bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-xl text-xs transition shadow-sm"
                >
                  <Plus className="w-4 h-4" /> Add This Irrigation System
                </button>
              </div>
            </OperationAccordion>

            {/* 4. Water Infrastructure */}
            <OperationAccordion
              title="Water Infrastructure"
              isOpen={expandedOpSection === 'waterInfrastructure'}
              toggle={() => setExpandedOpSection(expandedOpSection === 'waterInfrastructure' ? null : 'waterInfrastructure')}
              items={waterInfrastructure}
              renderItem={(item, idx) => (
                <div key={item.id} className="p-3 bg-gray-50 rounded-xl border border-gray-200 text-sm space-y-2">
                  <div className="flex justify-between font-bold">
                    <span>{item.type}</span>
                    <button onClick={() => handleRemoveItem(setWaterInfrastructure, item.id)} className="text-red-500 p-1">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex gap-2 text-xs text-gray-600 flex-wrap">
                    <span>Qty: {item.quantity}</span>
                    {item.capacity && <span>Capacity: {item.capacity}</span>}
                    <span>Status: {item.status}</span>
                  </div>
                </div>
              )}
            >
              <div className="pt-4 border-t border-gray-200 mt-4 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <select id="wiType" className="px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white">
                    <option value="River">River</option>
                    <option value="Dams (Catchment Areas)">Dams (Catchment Areas)</option>
                    <option value="Canal">Canal</option>
                    <option value="Boreholes/Windmills">Boreholes/Windmills</option>
                    <option value="Other">Other</option>
                  </select>
                  <input id="wiQty" type="number" placeholder="Quantity" defaultValue="1" className="px-3 py-2 rounded-xl border border-gray-300 text-xs" />
                  <input id="wiCap" type="text" placeholder="Capacity (Optional)" className="px-3 py-2 rounded-xl border border-gray-300 text-xs" />
                </div>
                <select id="wiStatus" className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white">
                  <option value="Operational">Operational</option>
                  <option value="Needs Repair">Needs Repair</option>
                  <option value="Non-Functional">Non-Functional</option>
                </select>
                <button
                  onClick={() => {
                    const type = (document.getElementById('wiType') as HTMLSelectElement).value;
                    const qty = parseInt((document.getElementById('wiQty') as HTMLInputElement).value) || 1;
                    const cap = (document.getElementById('wiCap') as HTMLInputElement).value || undefined;
                    const status = (document.getElementById('wiStatus') as HTMLSelectElement).value;
                    setWaterInfrastructure(prev => [...prev, { id: `wi-${Date.now()}`, type, quantity: qty, capacity: cap, status }]);
                    (document.getElementById('wiQty') as HTMLInputElement).value = '1';
                    (document.getElementById('wiCap') as HTMLInputElement).value = '';
                  }}
                  className="w-full flex items-center justify-center gap-1.5 bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-xl text-xs transition shadow-sm"
                >
                  <Plus className="w-4 h-4" /> Add This Infrastructure
                </button>
              </div>
            </OperationAccordion>

            {/* 5. Implements & Equipment */}
            <OperationAccordion
              title="Implements & Equipment"
              isOpen={expandedOpSection === 'implementsEquipment'}
              toggle={() => setExpandedOpSection(expandedOpSection === 'implementsEquipment' ? null : 'implementsEquipment')}
              items={implementsEquipment}
              renderItem={(item, idx) => (
                <div key={item.id} className="p-3 bg-gray-50 rounded-xl border border-gray-200 text-sm space-y-2">
                  <div className="flex justify-between font-bold">
                    <span>{item.type}</span>
                    <button onClick={() => handleRemoveItem(setImplementsEquipment, item.id)} className="text-red-500 p-1">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex gap-2 text-xs text-gray-600 flex-wrap">
                    <span>Qty: {item.quantity}</span>
                    <span>Condition: {item.condition}</span>
                  </div>
                </div>
              )}
            >
              <div className="pt-4 border-t border-gray-200 mt-4 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <select id="ieType" className="px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white">
                    <option value="Plough">Plough</option>
                    <option value="Planter">Planter</option>
                    <option value="Tiller">Tiller</option>
                    <option value="Gander Tools">Gander Tools</option>
                    <option value="Trailer">Trailer</option>
                    <option value="Other">Other</option>
                  </select>
                  <input id="ieQty" type="number" placeholder="Quantity" defaultValue="1" className="px-3 py-2 rounded-xl border border-gray-300 text-xs" />
                  <select id="ieCond" className="px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white">
                    <option value="Good">Good</option>
                    <option value="Fair">Fair</option>
                    <option value="Needs Repair">Needs Repair</option>
                  </select>
                </div>
                <button
                  onClick={() => {
                    const type = (document.getElementById('ieType') as HTMLSelectElement).value;
                    const qty = parseInt((document.getElementById('ieQty') as HTMLInputElement).value) || 1;
                    const cond = (document.getElementById('ieCond') as HTMLSelectElement).value;
                    setImplementsEquipment(prev => [...prev, { id: `ie-${Date.now()}`, type, quantity: qty, condition: cond }]);
                    (document.getElementById('ieQty') as HTMLInputElement).value = '1';
                  }}
                  className="w-full flex items-center justify-center gap-1.5 bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-xl text-xs transition shadow-sm"
                >
                  <Plus className="w-4 h-4" /> Add This Implement
                </button>
              </div>
            </OperationAccordion>

            {/* === 7. DE‑RISKING PARTNERS (NEW) === */}
            <div className="border border-gray-200 rounded-2xl bg-white shadow-sm overflow-hidden">
              <button
                onClick={() => setExpandedOpSection(expandedOpSection === 'deRisking' ? null : 'deRisking')}
                className="w-full p-4 flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition"
              >
                <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
                  <span className="bg-green-100 text-green-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {deRiskingPartners.length}
                  </span>{' '}
                  De‑Risking Partners
                </h3>
                {expandedOpSection === 'deRisking' ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
              </button>
              {expandedOpSection === 'deRisking' && (
                <div className="p-4 space-y-3 bg-white">
                  {deRiskingPartners.map((partner, idx) => (
                    <div key={partner.id} className="p-3 bg-gray-50 rounded-xl border border-gray-200 space-y-2">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex flex-wrap gap-2">
                            <input
                              type="text"
                              placeholder="Partner Name"
                              value={partner.partnerName}
                              onChange={(e) => updateDeRiskingPartner(idx, 'partnerName', e.target.value)}
                              className="px-2 py-1 border border-gray-300 rounded text-xs flex-1 min-w-[150px]"
                            />
                            <select
                              value={partner.partnerType}
                              onChange={(e) => updateDeRiskingPartner(idx, 'partnerType', e.target.value as any)}
                              className="px-2 py-1 border border-gray-300 rounded text-xs bg-white"
                            >
                              <option value="Technical">Technical</option>
                              <option value="Training">Training</option>
                              <option value="Water/Infrastructure">Water / Infrastructure</option>
                              <option value="Market Access">Market Access</option>
                              <option value="Financial">Financial</option>
                              <option value="Certification">Certification</option>
                            </select>
                          </div>
                          <input
                            type="text"
                            placeholder="Description"
                            value={partner.description || ''}
                            onChange={(e) => updateDeRiskingPartner(idx, 'description', e.target.value)}
                            className="w-full mt-1 px-2 py-1 border border-gray-300 rounded text-xs"
                          />
                          <input
                            type="text"
                            placeholder="Commitment (e.g., free seed + training)"
                            value={partner.commitment || ''}
                            onChange={(e) => updateDeRiskingPartner(idx, 'commitment', e.target.value)}
                            className="w-full mt-1 px-2 py-1 border border-gray-300 rounded text-xs"
                          />
                        </div>
                        <button onClick={() => removeDeRiskingPartner(idx)} className="text-red-500 p-1">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                  <button
                    onClick={addDeRiskingPartner}
                    className="w-full flex items-center justify-center gap-1.5 bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-xl text-xs transition shadow-sm"
                  >
                    <Plus className="w-4 h-4" /> Add Partner
                  </button>
                </div>
              )}
            </div>

            {/* === 8. GOVERNMENT SUPPORT (STRUCTURED) === */}
            <div className="border border-gray-200 rounded-2xl bg-white shadow-sm overflow-hidden">
              <button
                onClick={() => setExpandedOpSection(expandedOpSection === 'govSupport' ? null : 'govSupport')}
                className="w-full p-4 flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition"
              >
                <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
                  <span className="bg-green-100 text-green-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {governmentSupport.length}
                  </span>{' '}
                  Government Support (Structured)
                </h3>
                {expandedOpSection === 'govSupport' ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
              </button>
              {expandedOpSection === 'govSupport' && (
                <div className="p-4 space-y-3 bg-white">
                  {governmentSupport.map((support, idx) => (
                    <div key={support.id} className="p-3 bg-gray-50 rounded-xl border border-gray-200 space-y-2">
                      <div className="flex flex-wrap gap-2">
                        <input
                          type="text"
                          placeholder="Department (e.g., NWDARD)"
                          value={support.department}
                          onChange={(e) => updateGovernmentSupport(idx, 'department', e.target.value)}
                          className="px-2 py-1 border border-gray-300 rounded text-xs flex-1 min-w-[120px]"
                        />
                        <select
                          value={support.supportType}
                          onChange={(e) => updateGovernmentSupport(idx, 'supportType', e.target.value as any)}
                          className="px-2 py-1 border border-gray-300 rounded text-xs bg-white"
                        >
                          <option value="Borehole">Borehole</option>
                          <option value="Equipment">Equipment</option>
                          <option value="Training">Training</option>
                          <option value="Funding">Funding</option>
                          <option value="Land">Land</option>
                          <option value="Other">Other</option>
                        </select>
                        <select
                          value={support.status}
                          onChange={(e) => updateGovernmentSupport(idx, 'status', e.target.value as any)}
                          className="px-2 py-1 border border-gray-300 rounded text-xs bg-white"
                        >
                          <option value="Committed">Committed</option>
                          <option value="Approved">Approved</option>
                          <option value="Delivered">Delivered</option>
                          <option value="In Progress">In Progress</option>
                        </select>
                      </div>
                      <input
                        type="text"
                        placeholder="Description & value (e.g., Borehole drilling – R200,000)"
                        value={support.description}
                        onChange={(e) => updateGovernmentSupport(idx, 'description', e.target.value)}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-xs"
                      />
                      <button onClick={() => removeGovernmentSupport(idx)} className="text-red-500 text-xs">Remove</button>
                    </div>
                  ))}
                  <button
                    onClick={addGovernmentSupport}
                    className="w-full flex items-center justify-center gap-1.5 bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-xl text-xs transition shadow-sm"
                  >
                    <Plus className="w-4 h-4" /> Add Government Support
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation Buttons */}
      {saveError && (
        <div role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800">
          {saveError}
        </div>
      )}
      <div className="bg-white rounded-3xl p-4 sm:p-6 shadow-md border border-gray-200 flex items-center justify-between mt-6">
        <button
          onClick={() => {
            if (currentStep > 1) {
              setCurrentStep(currentStep - 1);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
              setActiveView('dashboard');
            }
          }}
          className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-3 px-5 rounded-xl text-sm transition flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{currentStep === 1 ? 'Back to Dashboard' : 'Previous Step'}</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handleSaveAndContinue}
            disabled={saving || uploadingType !== null}
            className="bg-green-700 hover:bg-green-800 disabled:cursor-wait disabled:opacity-60 text-white font-bold py-3.5 px-7 rounded-xl shadow-md transition flex items-center gap-2 text-sm sm:text-base"
          >
            <span>
              {saving
                ? 'Saving…'
                : saveError
                  ? 'Retry Save'
                  : currentStep < 5
                    ? 'Save & Continue'
                    : 'Submit & Finish Registration'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Success Toast */}
      {showSuccessToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-green-800 text-white p-4 rounded-2xl shadow-2xl border border-green-600 flex items-center gap-3 animate-fade-in">
          <CheckCircle2 className="w-6 h-6 text-emerald-300" />
          <div>
            <h4 className="font-bold text-sm">Registration Saved Successfully!</h4>
            <p className="text-xs text-green-200">Your farmer profile is ready for evaluation.</p>
          </div>
        </div>
      )}
    </div>
  );
};

// Helper Component
const OperationAccordion = ({
  title,
  isOpen,
  toggle,
  children,
  items,
  renderItem,
}: {
  title: string;
  isOpen: boolean;
  toggle: () => void;
  children?: React.ReactNode;
  items: any[];
  renderItem: (item: any, idx: number) => React.ReactNode;
}) => (
  <div className="border border-gray-200 rounded-2xl bg-white shadow-sm overflow-hidden">
    <button
      onClick={toggle}
      className="w-full p-4 flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition"
    >
      <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
        <span className="bg-green-100 text-green-800 text-[10px] font-bold px-2 py-0.5 rounded-full">{items.length}</span>{' '}
        {title}
      </h3>
      {isOpen ? <ChevronUp className="w-5 h-5 text-gray-500" /> : <ChevronDown className="w-5 h-5 text-gray-500" />}
    </button>
    {isOpen && (
      <div className="p-4 space-y-3 bg-white">
        {items.length > 0 ? (
          items.map(renderItem)
        ) : (
          <p className="text-xs text-gray-500 italic text-center">No items added yet. Fill in the form below to add one.</p>
        )}
        {children}
      </div>
    )}
  </div>
);