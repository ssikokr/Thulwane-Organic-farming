import type { FarmInformation, FarmerProfile, UploadedFile } from '../types';

export interface Database {
  public: {
    Tables: {
      farmer_records: {
        Row: {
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
          status: 'Registered' | 'Pending Verification' | 'Under Review';
          registration_progress: number;
          readiness_score: number;
          readiness_level: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          email: string;
          mobile?: string;
          first_name?: string;
          last_name?: string;
          province?: string;
          municipality?: string;
          farm_name?: string;
          profile?: FarmerProfile;
          farm_info?: FarmInformation;
          uploaded_files?: UploadedFile[];
          status?: 'Registered' | 'Pending Verification' | 'Under Review';
          registration_progress?: number;
          readiness_score?: number;
          readiness_level?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          email?: string;
          mobile?: string;
          first_name?: string;
          last_name?: string;
          province?: string;
          municipality?: string;
          farm_name?: string;
          profile?: FarmerProfile;
          farm_info?: FarmInformation;
          uploaded_files?: UploadedFile[];
          registration_progress?: number;
          readiness_score?: number;
          readiness_level?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
