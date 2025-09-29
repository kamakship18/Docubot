import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { 
  ArrowLeft,
  FileText, 
  Calendar, 
  User, 
  Tag, 
  Languages, 
  Eye, 
  Download, 
  Share2,
  CheckCircle,
  Clock,
  AlertTriangle,
  Shield,
  Building2,
  Users,
  Briefcase,
  FileImage,
  Database,
  Zap
} from 'lucide-react';

interface DocumentData {
  id: string;
  title: string;
  filename: string;
  file_path: string;
  user_id: string;
  upload_date: string;
  created_at: string;
  updated_at: string;
  original_text: string | null;
  translated_text: string | null;
  summary: string[] | null;
  classification: string | null;
  language: string | null;
  processing_status: 'pending' | 'processing' | 'completed' | 'failed';
}

interface DocumentProcessorProps {
  documentId: string;
}

const DocumentProcessor = ({ documentId }: DocumentProcessorProps) => {
  const [document, setDocument] = useState<DocumentData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    fetchDocument();
  }, [documentId]);

  const fetchDocument = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from('documents')
        .select('*')
        .eq('id', documentId)
        .single();

      if (fetchError) {
        if (fetchError.code === 'PGRST116') {
          setError('Document not found');
        } else {
          throw fetchError;
        }
        return;
      }

      setDocument(data as DocumentData);
    } catch (err) {
      console.error('Error fetching document:', err);
      setError('Failed to load document');
      toast({
        title: "Error",
        description: "Failed to load document details.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'default';
      case 'processing': return 'secondary';
      case 'pending': return 'outline';
      case 'failed': return 'destructive';
      default: return 'outline';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      case 'processing': return <Clock className="h-4 w-4" />;
      case 'pending': return <FileText className="h-4 w-4" />;
      case 'failed': return <AlertTriangle className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getCategoryIcon = (category: string | null) => {
    switch (category) {
      case 'compliance_alert': return <Shield className="h-4 w-4" />;
      case 'technical_report': return <Building2 className="h-4 w-4" />;
      case 'hr_policy': return <Users className="h-4 w-4" />;
      case 'finance': return <Briefcase className="h-4 w-4" />;
      case 'general_notice': return <FileText className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getFileSize = async () => {
    if (!document) return 'Unknown';
    
    try {
      const { data, error } = await supabase.storage
        .from('documents')
        .list('', { search: document.file_path });
      
      if (error || !data || data.length === 0) return 'Unknown';
      
      const file = data.find(f => document.file_path.includes(f.name));
      if (file && file.metadata) {
        const bytes = file.metadata.size || 0;
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
      }
      return 'Unknown';
    } catch (err) {
      return 'Unknown';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1 space-y-6">
              <Card>
                <CardHeader>
                  <Skeleton className="h-6 w-48" />
                </CardHeader>
                <CardContent className="space-y-4">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                </CardContent>
              </Card>
            </div>
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-6">
                  <Skeleton className="h-80 w-full" />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !document) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle className="text-center">Document Not Found</CardTitle>
            <CardDescription className="text-center">
              {error || 'The requested document could not be found.'}
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button onClick={() => navigate('/dashboard')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Enhanced Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => navigate('/dashboard')}
            className="transition-smooth hover:shadow-elegant"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Dashboard
          </Button>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              {getCategoryIcon(document.classification)}
              <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                {document.title}
              </h1>
            </div>
            <p className="text-muted-foreground">
              {document.filename} • ID: {document.id.slice(0, 8)}...
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="transition-smooth">
              <Eye className="h-4 w-4 mr-2" />
              Preview
            </Button>
            <Button variant="outline" size="sm" className="transition-smooth">
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
            <Button variant="outline" size="sm" className="transition-smooth">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Enhanced Document Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Status & Basic Info */}
            <Card className="shadow-elegant border-0 bg-gradient-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  Document Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-background/50">
                  <span className="text-sm font-medium">Processing Status</span>
                  <Badge variant={getStatusColor(document.processing_status)} className="flex items-center gap-1">
                    {getStatusIcon(document.processing_status)}
                    {document.processing_status.charAt(0).toUpperCase() + document.processing_status.slice(1)}
                  </Badge>
                </div>
                
                {document.classification && (
                  <div className="flex items-center justify-between p-3 rounded-lg bg-background/50">
                    <span className="text-sm font-medium">Category</span>
                    <Badge variant="outline" className="flex items-center gap-1">
                      {getCategoryIcon(document.classification)}
                      {document.classification.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </Badge>
                  </div>
                )}
                
                {document.language && (
                  <div className="flex items-center justify-between p-3 rounded-lg bg-background/50">
                    <span className="text-sm font-medium">Language</span>
                    <Badge variant="outline" className="flex items-center gap-1">
                      <Languages className="h-3 w-3" />
                      {document.language.charAt(0).toUpperCase() + document.language.slice(1)}
                    </Badge>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* File Metadata */}
            <Card className="shadow-elegant border-0 bg-gradient-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <FileImage className="h-5 w-5" />
                  File Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="font-medium">Uploaded</div>
                      <div className="text-muted-foreground">{formatDate(document.upload_date)}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 text-sm">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="font-medium">Filename</div>
                      <div className="text-muted-foreground break-all">{document.filename}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="font-medium">User ID</div>
                      <div className="text-muted-foreground font-mono">{document.user_id.slice(0, 8)}...</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Processing Insights */}
            {document.processing_status === 'completed' && (
              <Card className="shadow-elegant border-0 bg-gradient-card">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Zap className="h-5 w-5" />
                    AI Insights
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-primary-light rounded-lg text-center">
                      <div className="text-2xl font-bold text-primary">
                        {document.original_text ? document.original_text.split(' ').length : '0'}
                      </div>
                      <div className="text-xs text-muted-foreground">Words Extracted</div>
                    </div>
                    <div className="p-3 bg-secondary-light rounded-lg text-center">
                      <div className="text-2xl font-bold text-secondary">
                        {document.summary ? document.summary.length : '0'}
                      </div>
                      <div className="text-xs text-muted-foreground">Key Points</div>
                    </div>
                  </div>
                  
                  {document.translated_text && (
                    <div className="p-3 bg-accent-light rounded-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <Languages className="h-4 w-4 text-accent" />
                        <span className="font-medium text-accent">Translation Available</span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Document has been translated from {document.language}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Enhanced Main Content */}
          <div className="lg:col-span-2">
            <Card className="shadow-elegant border-0 bg-gradient-card min-h-[600px]">
              <CardContent className="p-0">
                <Tabs defaultValue="summary" className="w-full">
                  <div className="px-6 pt-6">
                    <TabsList className="grid w-full grid-cols-3 bg-background/50">
                      <TabsTrigger value="summary" className="transition-smooth">AI Analysis</TabsTrigger>
                      <TabsTrigger value="ocr" className="transition-smooth">Extracted Text</TabsTrigger>
                      <TabsTrigger value="metadata" className="transition-smooth">Details</TabsTrigger>
                    </TabsList>
                  </div>

                  <TabsContent value="summary" className="p-6">
                    {document.processing_status === 'completed' && document.summary ? (
                      <div className="space-y-6">
                        <div className="p-4 bg-primary-light rounded-lg border-l-4 border-primary">
                          <h3 className="text-lg font-semibold mb-3 text-primary">AI-Generated Summary</h3>
                          <ul className="space-y-3">
                            {document.summary.map((point, index) => (
                              <li key={index} className="flex items-start gap-3">
                                <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                                <span className="text-foreground leading-relaxed">{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {document.translated_text && (
                          <>
                            <Separator />
                            <div className="p-4 bg-secondary-light rounded-lg border-l-4 border-secondary">
                              <h3 className="text-lg font-semibold mb-3 text-secondary">Translation Summary</h3>
                              <p className="text-foreground leading-relaxed">
                                This document was originally in {document.language} and has been automatically translated to English for analysis.
                              </p>
                            </div>
                          </>
                        )}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <div className="mb-4">
                          {document.processing_status === 'processing' ? (
                            <Clock className="h-12 w-12 mx-auto text-muted-foreground animate-spin" />
                          ) : document.processing_status === 'failed' ? (
                            <AlertTriangle className="h-12 w-12 mx-auto text-destructive" />
                          ) : (
                            <FileText className="h-12 w-12 mx-auto text-muted-foreground" />
                          )}
                        </div>
                        <h3 className="text-lg font-semibold mb-2">
                          {document.processing_status === 'processing' ? 'Processing Document...' : 
                           document.processing_status === 'failed' ? 'Processing Failed' : 
                           'Processing Pending'}
                        </h3>
                        <p className="text-muted-foreground">
                          {document.processing_status === 'processing' 
                            ? 'AI is analyzing your document. This may take a few moments.'
                            : document.processing_status === 'failed'
                            ? 'Document processing encountered an error. Please try re-uploading.'
                            : 'Document is queued for processing.'
                          }
                        </p>
                      </div>
                    )}
                  </TabsContent>

                  <TabsContent value="ocr" className="p-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <FileText className="h-5 w-5" />
                        Extracted Content
                      </h3>
                      {document.original_text ? (
                        <div className="bg-muted/50 rounded-lg p-6 border">
                          <pre className="whitespace-pre-wrap text-sm leading-relaxed font-mono text-foreground">
                            {document.original_text}
                          </pre>
                        </div>
                      ) : (
                        <div className="text-center py-12 text-muted-foreground">
                          <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                          <p>No text content extracted yet.</p>
                        </div>
                      )}
                      
                      {document.translated_text && (
                        <div className="mt-6">
                          <h4 className="text-md font-semibold mb-3 flex items-center gap-2">
                            <Languages className="h-4 w-4" />
                            Translated Content (English)
                          </h4>
                          <div className="bg-secondary-light/50 rounded-lg p-6 border">
                            <pre className="whitespace-pre-wrap text-sm leading-relaxed font-mono text-foreground">
                              {document.translated_text}
                            </pre>
                          </div>
                        </div>
                      )}
                    </div>
                  </TabsContent>

                  <TabsContent value="metadata" className="p-6">
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-lg font-semibold mb-4">Technical Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="p-4 bg-background/50 rounded-lg">
                            <div className="text-sm text-muted-foreground">Document ID</div>
                            <div className="font-mono text-sm break-all">{document.id}</div>
                          </div>
                          <div className="p-4 bg-background/50 rounded-lg">
                            <div className="text-sm text-muted-foreground">File Path</div>
                            <div className="font-mono text-sm break-all">{document.file_path}</div>
                          </div>
                          <div className="p-4 bg-background/50 rounded-lg">
                            <div className="text-sm text-muted-foreground">Created</div>
                            <div className="text-sm">{formatDate(document.created_at)}</div>
                          </div>
                          <div className="p-4 bg-background/50 rounded-lg">
                            <div className="text-sm text-muted-foreground">Last Updated</div>
                            <div className="text-sm">{formatDate(document.updated_at)}</div>
                          </div>
                        </div>
                      </div>

                      {document.processing_status === 'completed' && (
                        <div>
                          <h3 className="text-lg font-semibold mb-4">Processing Results</h3>
                          <div className="space-y-4">
                            <div className="p-4 bg-success-light rounded-lg">
                              <div className="flex items-center gap-2 mb-2">
                                <CheckCircle className="h-5 w-5 text-success" />
                                <span className="font-medium">Processing Completed Successfully</span>
                              </div>
                              <div className="text-sm text-muted-foreground">
                                Document has been fully processed and analyzed by AI
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                              <div className="p-3 bg-primary-light rounded-lg">
                                <div className="text-lg font-bold text-primary">
                                  {document.language === 'malayalam' ? '2' : '1'}
                                </div>
                                <div className="text-sm text-muted-foreground">Languages Processed</div>
                              </div>
                              <div className="p-3 bg-secondary-light rounded-lg">
                                <div className="text-lg font-bold text-secondary">
                                  {document.classification ? '100%' : '0%'}
                                </div>
                                <div className="text-sm text-muted-foreground">Classification Confidence</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentProcessor;