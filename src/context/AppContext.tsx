import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  FullFarmerRecord,
  Announcement,
  FAQItem,
  CoordinatorContact,
  AppView,
  FarmInformation,
  FarmerProfile,
  UploadedFile,
} from '../types';
import {
  INITIAL_ANNOUNCEMENTS,
  INITIAL_FAQS,
  INITIAL_COORDINATORS,
} from '../data/seedData';
import { supabase, supabaseConfigurationError } from '../lib/supabase';

interface FarmerRecordRow {
  user_id: string;
  email: string;
  mobile: string;
  first_name: string;
  last_name: string;
  province: string;
  municipality: string;
  farm_name: string;
  profile: FarmerProfile;
  farm_info: FarmInformation;
  uploaded_files: UploadedFile[];
  status: FullFarmerRecord['status'];
  registration_progress: number;
  readiness_score: number;
  readiness_level: string;
  created_at: string;
  updated_at: string;
}

interface AuthUserDetails {
  id: string;
  email?: string;
  email_confirmed_at?: string | null;
}

interface AppContextType {
  activeView: AppView;
  setActiveView: (view: AppView) => void;
  currentUser: FullFarmerRecord | null;
  authLoading: boolean;
  appError: string;
  backendConfigured: boolean;
  isPasswordRecovery: boolean;
  announcements: Announcement[];
  faqs: FAQItem[];
  coordinators: CoordinatorContact[];
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (
    email: string,
    password: string,
    mobile: string,
    firstName: string,
    lastName: string
  ) => Promise<boolean>;
  logoutUser: () => Promise<void>;
  requestPasswordReset: (email: string) => Promise<void>;
  updatePassword: (password: string) => Promise<void>;
  saveOrUpdateFarmerProfile: (
    profileData: Partial<FullFarmerRecord['profile']>,
    farmInfoData: Partial<FullFarmerRecord['farmInfo']>,
    uploadedFiles: FullFarmerRecord['uploadedFiles']
  ) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const createEmptyFarmInfo = (id: string): FarmInformation => ({
  id,
  farmerProfileId: id,
  farmName: '',
  farmType: 'Vegetable Farming',
  produceType: [],
  yearsExperience: 0,
  numberOfEmployees: 0,
  estimatedMonthlyProduction: '',
  farmingMethod: 'Open Field',
  marketsCurrentlySupplying: '',
  certifications: [],
  updatedAt: new Date().toISOString(),
  fixedStructures: [],
  machineryVehicles: [],
  irrigationSystems: [],
  waterInfrastructure: [],
  implementsEquipment: [],
  otherAssets: {
    hasDipTank: false,
    govtSupport: [],
    otherAssets: [],
  },
  deRiskingPartners: [],
  governmentSupport: [],
});

const createEmptyProfile = (id: string, email: string, mobile: string): FarmerProfile => ({
  id,
  userId: id,
  firstName: '',
  lastName: '',
  gender: 'Prefer not to say',
  dateOfBirth: '',
  mobileNumber: mobile,
  emailAddress: email,
  province: 'Gauteng',
  municipality: 'City of Johannesburg Metropolitan Municipality',
  physicalAddress: '',
  updatedAt: new Date().toISOString(),
});

const mapFarmerRecord = (row: FarmerRecordRow, authUser: AuthUserDetails): FullFarmerRecord => {
  const profile = {
    ...createEmptyProfile(row.user_id, row.email, row.mobile),
    ...row.profile,
    id: row.user_id,
    userId: row.user_id,
    firstName: row.first_name || row.profile.firstName,
    lastName: row.last_name || row.profile.lastName,
    mobileNumber: row.mobile || row.profile.mobileNumber,
    province: row.province || row.profile.province,
    municipality: row.municipality || row.profile.municipality,
  };
  const defaultFarmInfo = createEmptyFarmInfo(row.user_id);
  const farmInfo = {
    ...defaultFarmInfo,
    ...row.farm_info,
    id: row.user_id,
    farmerProfileId: row.user_id,
    produceType: row.farm_info.produceType || [],
    certifications: row.farm_info.certifications || [],
    fixedStructures: row.farm_info.fixedStructures || [],
    machineryVehicles: row.farm_info.machineryVehicles || [],
    irrigationSystems: row.farm_info.irrigationSystems || [],
    waterInfrastructure: row.farm_info.waterInfrastructure || [],
    implementsEquipment: row.farm_info.implementsEquipment || [],
    otherAssets: {
      ...defaultFarmInfo.otherAssets,
      ...(row.farm_info.otherAssets || {}),
    },
    deRiskingPartners: row.farm_info.deRiskingPartners || [],
    governmentSupport: row.farm_info.governmentSupport || [],
  };

  return {
    id: row.user_id,
    user: {
      id: authUser.id,
      email: row.email,
      mobile: row.mobile,
      isVerified: Boolean(authUser.email_confirmed_at),
      createdAt: row.created_at,
    },
    profile,
    farmInfo,
    uploadedFiles: row.uploaded_files || [],
    status: row.status,
    registrationProgress: row.registration_progress,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    readinessScore: row.readiness_score,
    readinessLevel: row.readiness_level,
  };
};

const errorMessage = (error: unknown) =>
  error instanceof Error ? error.message : 'An unexpected error occurred.';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeView, setActiveView] = useState<AppView>('dashboard');
  const [currentUser, setCurrentUser] = useState<FullFarmerRecord | null>(null);
  const [authLoading, setAuthLoading] = useState(Boolean(supabase));
  const [appError, setAppError] = useState('');
  const [isPasswordRecovery, setIsPasswordRecovery] = useState(false);
  const [announcements] = useState<Announcement[]>(INITIAL_ANNOUNCEMENTS);
  const [faqs] = useState<FAQItem[]>(INITIAL_FAQS);
  const [coordinators] = useState<CoordinatorContact[]>(INITIAL_COORDINATORS);

  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      setAppError(supabaseConfigurationError || 'Supabase is not configured.');
      return;
    }

    let active = true;
    let loadRequest = 0;

    const loadFarmerRecord = async (authUser: AuthUserDetails) => {
      const request = ++loadRequest;
      setAuthLoading(true);
      setAppError('');

      try {
        const { data, error } = await supabase
          .from('farmer_records')
          .select('*')
          .eq('user_id', authUser.id)
          .maybeSingle();

        if (error) throw error;
        if (!data) {
          throw new Error('Your account has no farmer profile. Please contact the programme administrator.');
        }

        if (active && request === loadRequest) {
          const farmer = mapFarmerRecord(data, authUser);
          setCurrentUser(farmer);
          setActiveView(farmer.registrationProgress < 100 ? 'register' : 'dashboard');
          setAuthLoading(false);
        }
      } catch (error) {
        if (active && request === loadRequest) {
          setCurrentUser(null);
          setAppError(`Could not load your farmer profile: ${errorMessage(error)}`);
          setAuthLoading(false);
        }
      }
    };

    const clearSession = () => {
      loadRequest++;
      setCurrentUser(null);
      setAuthLoading(false);
      setAppError('');
      setIsPasswordRecovery(false);
    };

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'INITIAL_SESSION') return;
      if (event === 'PASSWORD_RECOVERY') setIsPasswordRecovery(true);
      if (event === 'SIGNED_OUT' || !session) {
        clearSession();
        return;
      }
      void loadFarmerRecord(session.user);
    });

    void supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (error) throw error;
        if (data.session) return loadFarmerRecord(data.session.user);
        if (active) setAuthLoading(false);
      })
      .catch((error: unknown) => {
        if (active) {
          setAppError(`Could not restore your sign-in session: ${errorMessage(error)}`);
          setAuthLoading(false);
        }
      });

    return () => {
      active = false;
      loadRequest++;
      subscription.unsubscribe();
    };
  }, []);

  const requireSupabase = () => {
    if (!supabase) {
      throw new Error(supabaseConfigurationError || 'Supabase is not configured.');
    }
    return supabase;
  };

  const signIn = async (email: string, password: string) => {
    const client = requireSupabase();
    const { error } = await client.auth.signInWithPassword({ email, password });
    if (error) throw error;
    setAppError('');
  };

  const signUp = async (
    email: string,
    password: string,
    mobile: string,
    firstName: string,
    lastName: string
  ) => {
    const client = requireSupabase();
    const { data, error } = await client.auth.signUp({
      email,
      password,
      options: {
        data: { mobile, first_name: firstName, last_name: lastName },
      },
    });
    if (error) throw error;
    const needsEmailConfirmation = !data.session;
    if (data.session) {
      const { error: signOutError } = await client.auth.signOut({ scope: 'local' });
      if (signOutError) {
        throw new Error(`Account created, but automatic sign-out failed: ${signOutError.message}`);
      }
    }
    setAppError('');
    return needsEmailConfirmation;
  };

  const logoutUser = async () => {
    const client = requireSupabase();
    try {
      const { error } = await client.auth.signOut();
      if (error) throw error;
      setActiveView('dashboard');
    } catch (error) {
      setAppError(`Could not sign out: ${errorMessage(error)}`);
    }
  };

  const requestPasswordReset = async (email: string) => {
    const client = requireSupabase();
    const { error } = await client.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin,
    });
    if (error) throw error;
  };

  const updatePassword = async (password: string) => {
    const client = requireSupabase();
    const { error } = await client.auth.updateUser({ password });
    if (error) throw error;
    setIsPasswordRecovery(false);
    setActiveView('dashboard');
  };

  const saveOrUpdateFarmerProfile = async (
    profileData: Partial<FullFarmerRecord['profile']>,
    farmInfoData: Partial<FullFarmerRecord['farmInfo']>,
    uploadedFiles: UploadedFile[]
  ) => {
    const client = requireSupabase();
    if (!currentUser) throw new Error('Sign in before saving your farmer profile.');

    const updatedProfile = {
      ...currentUser.profile,
      ...profileData,
      updatedAt: new Date().toISOString(),
    };
    const updatedFarmInfo: FarmInformation = {
      ...currentUser.farmInfo,
      ...farmInfoData,
      otherAssets: {
        ...currentUser.farmInfo.otherAssets,
        ...(farmInfoData.otherAssets || {}),
      },
      certifications: farmInfoData.certifications ?? currentUser.farmInfo.certifications ?? [],
      deRiskingPartners: farmInfoData.deRiskingPartners ?? currentUser.farmInfo.deRiskingPartners ?? [],
      governmentSupport: farmInfoData.governmentSupport ?? currentUser.farmInfo.governmentSupport ?? [],
      projectedEmployees: farmInfoData.projectedEmployees ?? currentUser.farmInfo.projectedEmployees,
      updatedAt: new Date().toISOString(),
    };

    let completedFields = 0;
    const totalFields = 12;
    if (updatedProfile.firstName && updatedProfile.lastName) completedFields++;
    if (updatedProfile.mobileNumber) completedFields++;
    if (updatedProfile.emailAddress) completedFields++;
    if (updatedProfile.province) completedFields++;
    if (updatedProfile.municipality) completedFields++;
    if (updatedProfile.physicalAddress) completedFields++;
    if (updatedFarmInfo.farmName) completedFields++;
    if (updatedFarmInfo.farmType) completedFields++;
    if (updatedFarmInfo.produceType.length > 0) completedFields++;
    if (updatedFarmInfo.estimatedMonthlyProduction) completedFields++;
    if (updatedFarmInfo.farmingMethod) completedFields++;
    if (updatedFarmInfo.marketsCurrentlySupplying) completedFields++;

    let readinessScore = 0;
    if (updatedProfile.idPassportNumber) readinessScore += 5;
    if (updatedProfile.dateOfBirth) readinessScore += 5;
    if (updatedFarmInfo.farmName) readinessScore += 3;
    if (updatedFarmInfo.produceType.length > 0) readinessScore += 3;
    if (updatedFarmInfo.yearsExperience > 0) readinessScore += 3;
    if (
      updatedFarmInfo.numberOfEmployees > 0 ||
      (updatedFarmInfo.projectedEmployees !== undefined && updatedFarmInfo.projectedEmployees > 0)
    ) readinessScore += 3;
    if (updatedFarmInfo.marketsCurrentlySupplying) readinessScore += 3;
    if (updatedFarmInfo.fixedStructures.length > 0) readinessScore += 8;
    if (updatedFarmInfo.waterInfrastructure.length > 0) readinessScore += 8;
    if (updatedFarmInfo.irrigationSystems.length > 0) readinessScore += 5;
    if (updatedFarmInfo.machineryVehicles.length > 0) readinessScore += 2;
    if (updatedFarmInfo.implementsEquipment.length > 0) readinessScore += 2;
    if (updatedFarmInfo.deRiskingPartners && updatedFarmInfo.deRiskingPartners.length > 0) readinessScore += 10;
    if (updatedFarmInfo.governmentSupport && updatedFarmInfo.governmentSupport.length > 0) readinessScore += 8;
    if (updatedFarmInfo.certifications && updatedFarmInfo.certifications.length > 0) readinessScore += 7;
    if (uploadedFiles.length > 0) readinessScore += 10;

    const boundedScore = Math.min(100, Math.max(0, readinessScore));
    const readinessLevel =
      boundedScore >= 80
        ? 'High Readiness'
        : boundedScore >= 60
          ? 'Good Readiness'
          : boundedScore >= 40
            ? 'Moderate Readiness'
            : 'Needs Improvement';

    const { data, error } = await client
      .from('farmer_records')
      .update({
        mobile: updatedProfile.mobileNumber,
        first_name: updatedProfile.firstName,
        last_name: updatedProfile.lastName,
        province: updatedProfile.province,
        municipality: updatedProfile.municipality,
        farm_name: updatedFarmInfo.farmName,
        profile: updatedProfile,
        farm_info: updatedFarmInfo,
        uploaded_files: uploadedFiles,
        registration_progress: Math.min(100, Math.round((completedFields / totalFields) * 100)),
        readiness_score: boundedScore,
        readiness_level: readinessLevel,
      })
      .eq('user_id', currentUser.user.id)
      .select('*')
      .single();

    if (error) throw error;
    setCurrentUser(mapFarmerRecord(data, {
      id: currentUser.user.id,
      email: data.email,
      email_confirmed_at: currentUser.user.isVerified ? data.created_at : null,
    }));
  };

  return (
    <AppContext.Provider
      value={{
        activeView,
        setActiveView,
        currentUser,
        authLoading,
        appError,
        backendConfigured: Boolean(supabase),
        isPasswordRecovery,
        announcements,
        faqs,
        coordinators,
        signIn,
        signUp,
        logoutUser,
        requestPasswordReset,
        updatePassword,
        saveOrUpdateFarmerProfile,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
