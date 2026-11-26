export type Gender = 'Male' | 'Female' | 'Other' | 'Prefer not to say';

// Added "Shade Net / Protected Cultivation"
export type FarmingMethod =
  | 'Open Field'
  | 'Greenhouse'
  | 'Shade Net / Protected Cultivation'
  | 'Hydroponics'
  | 'Mixed';

export type FarmType =
  | 'Vegetable Farming'
  | 'Fruit Farming'
  | 'Poultry & Livestock'
  | 'Herbs & Microgreens'
  | 'Grain & Field Crops'
  | 'Mixed Farming';

export interface FarmerUser {
  id: string;
  email: string;
  mobile: string;
  isVerified: boolean;
  createdAt: string;
}

export interface FarmerProfile {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  idPassportNumber?: string;
  gender: Gender;
  dateOfBirth: string;
  mobileNumber: string;
  emailAddress: string;
  province: string;
  municipality: string;
  ward?: string;
  physicalAddress: string;
  updatedAt: string;
}

// --- NEW INTERFACES ---

export interface DeRiskingPartner {
  id: string;
  partnerName: string;
  partnerType: 'Technical' | 'Training' | 'Water/Infrastructure' | 'Market Access' | 'Financial' | 'Certification';
  description?: string;
  commitment?: string;
  contactPerson?: string;
  contactEmail?: string;
}

export interface GovernmentSupport {
  id: string;
  department: string;
  supportType: 'Borehole' | 'Equipment' | 'Training' | 'Funding' | 'Land' | 'Other';
  description: string;
  value?: string;
  status: 'Committed' | 'Approved' | 'Delivered' | 'In Progress';
}

export interface CertificationStatus {
  id: string;
  certificationName: string;
  certificationBody?: string;
  status: 'Certified' | 'In Progress' | 'Applied' | 'Pending' | 'Not Yet Applied';
  dateObtained?: string;
  expiryDate?: string;
  notes?: string;
}

// --- UPDATED FarmInformation ---

export interface FarmInformation {
  id: string;
  farmerProfileId: string;
  farmName: string;
  farmType: FarmType;
  produceType: string[];
  yearsExperience: number;
  numberOfEmployees: number;
  projectedEmployees?: number; // NEW
  estimatedMonthlyProduction: string;
  farmingMethod: FarmingMethod;
  marketsCurrentlySupplying: string;
  certifications?: CertificationStatus[]; // NEW (replaces string)
  waterDepartmentRegistrationStatus?: 'Yes' | 'No';
  waterDepartmentRegistrationNumber?: string;
  waterUseAuthorizationNumber?: string;
  updatedAt: string;
  fixedStructures: FixedStructure[];
  machineryVehicles: MachineryVehicle[];
  irrigationSystems: IrrigationSystem[];
  waterInfrastructure: WaterInfrastructure[];
  implementsEquipment: ImplementEquipment[];
  otherAssets: OtherFarmAssets;
  deRiskingPartners?: DeRiskingPartner[]; // NEW
  governmentSupport?: GovernmentSupport[]; // NEW
}

// --- UPDATED OtherFarmAssets ---

export interface OtherFarmAssets {
  hasDipTank: boolean;
  dipTankType?: 'Communal/Public' | 'Private';
  dipTankSize?: 'Small Tank' | 'Large Tank';
  govtSupport: string[];
  govtSupportOther?: string;
  otherAssets: string[];
  otherAssetsOther?: string;
  // NEW FIELDS
  sweatEquityDescription?: string;
  landTenureStatus?: 'Owned' | 'Leased' | 'Communal' | 'Pending' | 'Other';
  landTenureDocument?: string;
}

// --- EXISTING INTERFACES (unchanged) ---

export interface FixedStructure {
  id: string;
  type: string;
  quantity: number;
  size: string;
  condition: string;
  notes?: string;
}

export interface MachineryVehicle {
  id: string;
  type: string;
  brand: string;
  model?: string;
  quantity: number;
  ownership: 'Owned' | 'Hired' | 'Shared';
  condition: string;
}

export interface IrrigationSystem {
  id: string;
  type: string;
  areaCovered: string;
  waterSource: string;
  status: string;
}

export interface WaterInfrastructure {
  id: string;
  type: string;
  quantity: number;
  capacity?: string;
  status: string;
}

export interface ImplementEquipment {
  id: string;
  type: string;
  quantity: number;
  condition: string;
}

export interface UploadedFile {
  id: string;
  farmerProfileId: string;
  fileType: 'profile_photo' | 'farm_photo' | 'certification';
  fileName: string;
  url: string;
  storagePath?: string;
  uploadedAt: string;
  sizeBytes: number;
}

export interface FullFarmerRecord {
  id: string;
  user: FarmerUser;
  profile: FarmerProfile;
  farmInfo: FarmInformation;
  uploadedFiles: UploadedFile[];
  status: 'Registered' | 'Pending Verification' | 'Under Review';
  registrationProgress: number;
  createdAt: string;
  updatedAt: string;
  readinessScore: number;
  readinessLevel: string;
}

export interface Announcement {
  id: string;
  title: string;
  summary: string;
  content: string;
  date: string;
  category: 'Workshop' | 'Grant & Funding' | 'Logistics' | 'General';
  isPinned?: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Registration' | 'Data Privacy & Security' | 'Market Access';
}

export interface CoordinatorContact {
  id: string;
  name: string;
  role: string;
  phone: string;
  whatsapp: string;
  email: string;
  region: string;
}

export type AppView = 'dashboard' | 'register' | 'profile_view' | 'announcements' | 'faq' | 'support';