import { useState, useEffect } from 'react';
import { ValidationHistoryItem, ValidationReport } from '../types';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';

const LOCAL_STORAGE_KEY = 'validator_history_v1';

export function useSupabaseData(initialReports: ValidationHistoryItem[]) {
  const { user } = useAuth();
  const [history, setHistory] = useState<ValidationHistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error loading local storage history:', e);
    }
    return initialReports;
  });

  const [isSyncing, setIsSyncing] = useState(false);

  // Sync to local storage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(history));
    } catch (e) {
      console.error('Error saving local storage history:', e);
    }
  }, [history]);

  // Sync with Supabase on boot if user is authenticated and Supabase is configured
  useEffect(() => {
    async function fetchFromSupabase() {
      if (!isSupabaseConfigured || !user) return;
      setIsSyncing(true);
      try {
        const { data, error } = await supabase
          .from('validation_reports')
          .select('*')
          .order('created_at', { ascending: false });

        if (!error && data && Array.isArray(data) && data.length > 0) {
          const remoteItems: ValidationHistoryItem[] = data.map((row: any) => ({
            id: row.id,
            timestamp: row.created_at,
            idea: row.idea,
            industry: row.industry,
            score: row.overall_score,
            verdict: row.verdict,
            report: row.report_json as unknown as ValidationReport,
            isStarred: row.is_starred ?? false,
          }));
          setHistory(remoteItems);
        }
      } catch (err) {
        console.warn('Supabase sync warning:', err);
      } finally {
        setIsSyncing(false);
      }
    }

    fetchFromSupabase();
  }, [user]);

  const addReport = async (report: ValidationReport) => {
    const newItem: ValidationHistoryItem = {
      id: report.id,
      timestamp: report.timestamp,
      idea: report.idea,
      industry: report.industry,
      score: report.startupScore.overallScore,
      verdict: report.startupScore.verdict,
      report,
      isStarred: false,
    };

    setHistory((prev) => [newItem, ...prev]);

    if (isSupabaseConfigured && user) {
      try {
        await (supabase.from('validation_reports') as any).insert({
          id: report.id,
          user_id: user.id,
          idea: report.idea,
          industry: report.industry,
          region: report.region,
          target_stage: report.targetStage,
          overall_score: report.startupScore.overallScore,
          verdict: report.startupScore.verdict,
          report_json: report,
          is_starred: false,
        });
      } catch (e) {
        console.error('Error inserting into Supabase:', e);
      }
    }
  };

  const deleteReport = async (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
    if (isSupabaseConfigured && user) {
      try {
        await supabase.from('validation_reports').delete().eq('id', id);
      } catch (e) {
        console.error('Error deleting from Supabase:', e);
      }
    }
  };

  const toggleStar = async (id: string) => {
    setHistory((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isStarred: !item.isStarred } : item
      )
    );
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  };

  return {
    history,
    isSyncing,
    addReport,
    deleteReport,
    toggleStar,
    clearHistory,
    setHistory,
  };
}
