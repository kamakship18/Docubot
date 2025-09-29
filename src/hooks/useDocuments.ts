import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface Document {
  id: string;
  title: string;
  filename: string;
  file_path: string;
  original_text: string | null;
  translated_text: string | null;
  summary: string[] | null;
  classification: 'general_notice' | 'compliance_alert' | 'technical_report' | 'finance' | 'hr_policy' | null;
  language: 'english' | 'malayalam' | 'mixed' | null;
  processing_status: 'pending' | 'processing' | 'completed' | 'failed';
  upload_date: string;
  created_at: string;
  updated_at: string;
}

export interface Alert {
  id: string;
  document_id: string;
  deadline: string | null;
  status: 'pending' | 'acknowledged';
  created_at: string;
  updated_at: string;
  documents?: Document;
}

export const useDocuments = () => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDocuments = async () => {
    try {
      const { data, error } = await supabase
        .from('documents')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setDocuments(data as Document[] || []);
    } catch (err) {
      console.error('Error fetching documents:', err);
      setError(err.message);
    }
  };

  const fetchAlerts = async () => {
    try {
      const { data, error } = await supabase
        .from('alerts')
        .select(`
          *,
          documents (*)
        `)
        .order('deadline', { ascending: true });

      if (error) throw error;
      setAlerts(data as Alert[] || []);
    } catch (err) {
      console.error('Error fetching alerts:', err);
      setError(err.message);
    }
  };

  const acknowledgeAlert = async (alertId: string) => {
    try {
      const { error } = await supabase
        .from('alerts')
        .update({ status: 'acknowledged' })
        .eq('id', alertId);

      if (error) throw error;
      
      // Update local state
      setAlerts(prev => prev.map(alert => 
        alert.id === alertId ? { ...alert, status: 'acknowledged' } : alert
      ));
    } catch (err) {
      console.error('Error acknowledging alert:', err);
      throw err;
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchDocuments(), fetchAlerts()]);
      setLoading(false);
    };

    loadData();

    // Set up real-time subscriptions
    const documentsSubscription = supabase
      .channel('documents-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'documents'
        },
        () => {
          fetchDocuments();
        }
      )
      .subscribe();

    const alertsSubscription = supabase
      .channel('alerts-changes')  
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'alerts'
        },
        () => {
          fetchAlerts();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(documentsSubscription);
      supabase.removeChannel(alertsSubscription);
    };
  }, []);

  return {
    documents,
    alerts,
    loading,
    error,
    acknowledgeAlert,
    refetch: () => {
      fetchDocuments();
      fetchAlerts();
    }
  };
};