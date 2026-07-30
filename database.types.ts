export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      validation_reports: {
        Row: {
          id: string;
          created_at: string;
          user_id: string | null;
          idea: string;
          industry: string;
          region: string;
          target_stage: string;
          overall_score: number;
          verdict: string;
          report_json: Json;
          is_starred: boolean;
        };
        Insert: {
          id?: string;
          created_at?: string;
          user_id?: string | null;
          idea: string;
          industry: string;
          region: string;
          target_stage: string;
          overall_score: number;
          verdict: string;
          report_json: Json;
          is_starred?: boolean;
        };
        Update: {
          id?: string;
          created_at?: string;
          user_id?: string | null;
          idea?: string;
          industry?: string;
          region?: string;
          target_stage?: string;
          overall_score?: number;
          verdict?: string;
          report_json?: Json;
          is_starred?: boolean;
        };
      };
      profiles: {
        Row: {
          id: string;
          updated_at: string | null;
          email: string;
          full_name: string | null;
          avatar_url: string | null;
        };
        Insert: {
          id: string;
          updated_at?: string | null;
          email: string;
          full_name?: string | null;
          avatar_url?: string | null;
        };
        Update: {
          id?: string;
          updated_at?: string | null;
          email?: string;
          full_name?: string | null;
          avatar_url?: string | null;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
}
