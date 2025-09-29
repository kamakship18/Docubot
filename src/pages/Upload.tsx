import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { Upload, FileText, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate } from 'react-router-dom';

interface FileMetadata {
  name: string;
  size: number;
  type: string;
  uploadProgress: number;
  status: 'pending' | 'uploading' | 'processing' | 'completed' | 'error';
  processingStage?: string;
}

const UploadPage = () => {
  const [files, setFiles] = useState<FileMetadata[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    processFiles(droppedFiles);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      processFiles(selectedFiles);
    }
  };

  const processFiles = async (selectedFiles: File[]) => {
    const newFiles: FileMetadata[] = selectedFiles.map(file => ({
      name: file.name,
      size: file.size,
      type: file.type,
      uploadProgress: 0,
      status: 'pending'
    }));

    setFiles(prev => [...prev, ...newFiles]);

    // Process each file
    for (let i = 0; i < newFiles.length; i++) {
      const fileIndex = files.length + i;
      await uploadAndProcessFile(selectedFiles[i], fileIndex);
    }
  };

  const uploadAndProcessFile = async (file: File, fileIndex: number) => {
    try {
      // Update status to uploading
      setFiles(prev => prev.map((f, idx) => 
        idx === fileIndex ? { ...f, status: 'uploading' } : f
      ));

      // Check if user is authenticated
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        toast({
          title: "Authentication Required",
          description: "Please sign in to upload documents.",
          variant: "destructive"
        });
        return;
      }

      // Create file path
      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}/${Date.now()}.${fileExt}`;

      // Upload file to Supabase Storage
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('documents')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      // Update progress
      setFiles(prev => prev.map((f, idx) => 
        idx === fileIndex ? { ...f, uploadProgress: 50 } : f
      ));

      // Save document metadata to database
      const { data: docData, error: docError } = await supabase
        .from('documents')
        .insert({
          user_id: user.id,
          title: file.name.split('.')[0],
          filename: file.name,
          file_path: fileName,
          processing_status: 'pending'
        })
        .select()
        .single();

      if (docError) throw docError;

      // Update progress
      setFiles(prev => prev.map((f, idx) => 
        idx === fileIndex ? { 
          ...f, 
          uploadProgress: 100, 
          status: 'processing',
          processingStage: 'Extracting text...'
        } : f
      ));

      // Start AI processing
      const stages = [
        'Extracting text...',
        'Detecting language...',
        'Translating...',
        'Summarizing...',
        'Classifying...'
      ];

      for (let i = 0; i < stages.length; i++) {
        setFiles(prev => prev.map((f, idx) => 
          idx === fileIndex ? { ...f, processingStage: stages[i] } : f
        ));
        await new Promise(resolve => setTimeout(resolve, 1000));
      }

      // Call processing function
      const { data: processResult, error: processError } = await supabase.functions
        .invoke('process-document', {
          body: { documentId: docData.id }
        });

      if (processError) throw processError;

      // Update to completed
      setFiles(prev => prev.map((f, idx) => 
        idx === fileIndex ? { 
          ...f, 
          status: 'completed', 
          processingStage: 'Complete!' 
        } : f
      ));

      toast({
        title: "Processing Complete",
        description: `${file.name} has been processed and classified as ${processResult.classification?.replace('_', ' ')}.`,
      });

      // Navigate to dashboard after a delay
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);

    } catch (error) {
      console.error('Upload error:', error);
      setFiles(prev => prev.map((f, idx) => 
        idx === fileIndex ? { ...f, status: 'error' } : f
      ));

      toast({
        title: "Upload Failed",
        description: error.message || "Failed to upload and process file.",
        variant: "destructive"
      });
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-success" />;
      case 'error':
        return <AlertCircle className="h-5 w-5 text-destructive" />;
      case 'processing':
        return <Loader2 className="h-5 w-5 text-primary animate-spin" />;
      case 'uploading':
        return <Loader2 className="h-5 w-5 text-primary animate-spin" />;
      default:
        return <FileText className="h-5 w-5 text-muted-foreground" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Upload Documents</h1>
          <p className="text-muted-foreground">
            Upload your documents for OCR processing, AI summarization, and compliance tracking.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Area */}
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5" />
                File Upload
              </CardTitle>
              <CardDescription>
                Drag and drop files or click to select. Supports PDF, images, and documents.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-smooth cursor-pointer ${
                  isDragOver 
                    ? 'border-primary bg-primary-light' 
                    : 'border-muted-foreground hover:border-primary hover:bg-muted'
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => document.getElementById('file-input')?.click()}
              >
                <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-lg font-medium mb-2">Drop files here or click to browse</p>
                <p className="text-sm text-muted-foreground mb-4">
                  Maximum file size: 50MB per file
                </p>
                <Button variant="outline">
                  Select Files
                </Button>
                <input
                  id="file-input"
                  type="file"
                  multiple
                  className="hidden"
                  onChange={handleFileSelect}
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.gif"
                />
              </div>
            </CardContent>
          </Card>

          {/* File List */}
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle>Upload Queue</CardTitle>
              <CardDescription>
                {files.length === 0 ? 'No files selected' : `${files.length} file(s) in queue`}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {files.map((file, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 rounded-lg border bg-card">
                    {getStatusIcon(file.status)}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{file.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {formatFileSize(file.size)} • {file.type || 'Unknown type'}
                      </p>
                      {(file.status === 'uploading' || file.status === 'processing') && (
                        <>
                          <Progress value={file.uploadProgress} className="h-2 mt-2" />
                          {file.processingStage && (
                            <p className="text-xs text-primary mt-1">{file.processingStage}</p>
                          )}
                        </>
                      )}
                    </div>
                    <div className="text-sm font-medium">
                      {file.status === 'completed' && (
                        <span className="text-success">Complete</span>
                      )}
                      {file.status === 'uploading' && (
                        <span className="text-primary">{Math.round(file.uploadProgress)}%</span>
                      )}
                      {file.status === 'processing' && (
                        <span className="text-primary">Processing</span>
                      )}
                      {file.status === 'pending' && (
                        <span className="text-muted-foreground">Pending</span>
                      )}
                      {file.status === 'error' && (
                        <span className="text-destructive">Error</span>
                      )}
                    </div>
                  </div>
                ))}
                
                {files.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <FileText className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p>No files uploaded yet</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default UploadPage;