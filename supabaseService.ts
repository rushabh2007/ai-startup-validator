import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { ValidationReport } from '../types';

export const SupabaseService = {
  async getReports() {
    if (!isSupabaseConfigured) return { data: null, error: new Error('Supabase not configured') };
    return await supabase
      .from('validation_reports')
      .select('*')
      .order('created_at', { ascending: false });
  },

  async saveReport(report: ValidationReport, userId?: string) {
    if (!isSupabaseConfigured) return { data: null, error: new Error('Supabase not configured') };
    return await (supabase.from('validation_reports') as any).insert({
      id: report.id,
      user_id: userId || null,
      idea: report.idea,
      industry: report.industry,
      region: report.region,
      target_stage: report.targetStage,
      overall_score: report.startupScore.overallScore,
      verdict: report.startupScore.verdict,
      report_json: report,
    });
  },

  async deleteReport(id: string) {
    if (!isSupabaseConfigured) return { data: null, error: new Error('Supabase not configured') };
    return await supabase.from('validation_reports').delete().eq('id', id);
  },
};
