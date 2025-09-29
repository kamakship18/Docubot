import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, Filter, FileText, Calendar, User, AlertTriangle, Loader2 } from 'lucide-react';
import { useDocuments } from '@/hooks/useDocuments';
import { useNavigate } from 'react-router-dom';

const DashboardPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const { documents, loading, error } = useDocuments();
  const navigate = useNavigate();

  // Filter and search documents
  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doc.summary?.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesFilter = selectedFilter === 'all' || doc.classification === selectedFilter;
    
    return matchesSearch && matchesFilter;
  });

  const getClassificationBadge = (classification: string) => {
    const variants = {
      general_notice: 'default',
      compliance_alert: 'destructive', 
      technical_report: 'secondary',
      finance: 'outline',
      hr_policy: 'secondary'
    } as const;

    const labels = {
      general_notice: 'General Notice',
      compliance_alert: '🚨 Compliance Alert', 
      technical_report: 'Technical Report',
      finance: 'Finance',
      hr_policy: 'HR Policy'
    } as const;

    return (
      <Badge variant={variants[classification] || 'default'} className="text-xs">
        {labels[classification] || classification}
      </Badge>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Document Dashboard</h1>
          <p className="text-muted-foreground">
            AI-powered document processing and classification system for KMRL operations.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-elegant">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Documents</p>
                  <p className="text-3xl font-bold">{documents.length}</p>
                </div>
                <FileText className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-elegant">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Processed</p>
                  <p className="text-3xl font-bold text-success">
                    {documents.filter(d => d.processing_status === 'completed').length}
                  </p>
                </div>
                <div className="h-8 w-8 rounded-full bg-success/20 flex items-center justify-center">
                  <div className="h-4 w-4 rounded-full bg-success" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-elegant">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Processing</p>
                  <p className="text-3xl font-bold text-warning">
                    {documents.filter(d => d.processing_status === 'processing' || d.processing_status === 'pending').length}
                  </p>
                </div>
                <div className="h-8 w-8 rounded-full bg-warning/20 flex items-center justify-center">
                  <Loader2 className="h-4 w-4 text-warning animate-spin" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-elegant">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Compliance Alerts</p>
                  <p className="text-3xl font-bold text-destructive">
                    {documents.filter(d => d.classification === 'compliance_alert').length}
                  </p>
                </div>
                <AlertTriangle className="h-8 w-8 text-destructive" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="shadow-elegant mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search documents by title or summary..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button 
                variant="outline" 
                onClick={() => navigate('/admin/compliance')}
                className="flex items-center gap-2"
              >
                <AlertTriangle className="h-4 w-4" />
                View Compliance Alerts
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Category Filters */}
        <div className="flex gap-2 mb-6 flex-wrap">
          <Button 
            variant={selectedFilter === 'all' ? 'default' : 'outline'}
            onClick={() => setSelectedFilter('all')}
            size="sm"
          >
            All Documents ({documents.length})
          </Button>
          <Button 
            variant={selectedFilter === 'compliance_alert' ? 'default' : 'outline'}
            onClick={() => setSelectedFilter('compliance_alert')}
            size="sm"
          >
            🚨 Compliance ({documents.filter(d => d.classification === 'compliance_alert').length})
          </Button>
          <Button 
            variant={selectedFilter === 'technical_report' ? 'default' : 'outline'} 
            onClick={() => setSelectedFilter('technical_report')}
            size="sm"
          >
            Technical ({documents.filter(d => d.classification === 'technical_report').length})
          </Button>
          <Button 
            variant={selectedFilter === 'finance' ? 'default' : 'outline'}
            onClick={() => setSelectedFilter('finance')}
            size="sm"
          >
            Finance ({documents.filter(d => d.classification === 'finance').length})
          </Button>
          <Button 
            variant={selectedFilter === 'hr_policy' ? 'default' : 'outline'}
            onClick={() => setSelectedFilter('hr_policy')}
            size="sm"
          >
            HR ({documents.filter(d => d.classification === 'hr_policy').length})
          </Button>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin" />
            <span className="ml-2">Loading documents...</span>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-12">
            <AlertTriangle className="h-12 w-12 mx-auto text-destructive mb-4" />
            <p className="text-destructive mb-4">Error loading documents: {error}</p>
            <Button onClick={() => window.location.reload()}>
              Try Again
            </Button>
          </div>
        )}

        {/* Document Cards */}
        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDocuments.map((doc) => (
              <Card key={doc.id} className="shadow-elegant hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-lg font-semibold leading-tight">
                      {doc.title}
                    </CardTitle>
                    {doc.classification && getClassificationBadge(doc.classification)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {/* Processing Status */}
                    {doc.processing_status !== 'completed' && (
                      <div className="flex items-center gap-2 text-sm">
                        {doc.processing_status === 'processing' && (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        )}
                        <span className="capitalize text-primary">
                          {doc.processing_status}
                        </span>
                      </div>
                    )}

                    {/* Summary */}
                    {doc.summary && doc.summary.length > 0 ? (
                      <div className="space-y-1">
                        {doc.summary.map((point, index) => (
                          <p key={index} className="text-sm text-muted-foreground">
                            • {point}
                          </p>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground italic">
                        {doc.processing_status === 'completed' ? 'No summary available' : 'Processing...'}
                      </p>
                    )}
                    
                    {/* Metadata */}
                    <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2 border-t">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(doc.upload_date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <FileText className="h-3 w-3" />
                        {doc.filename}
                      </div>
                    </div>
                    
                    {/* Language indicator */}
                    {doc.language === 'malayalam' && (
                      <Badge variant="outline" className="text-xs">
                        മലയാളം
                      </Badge>
                    )}
                    
                    {/* Action Button */}
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full mt-3"
                      onClick={() => navigate(`/docs/${doc.id}`)}
                      disabled={doc.processing_status !== 'completed'}
                    >
                      <FileText className="h-4 w-4 mr-2" />
                      View Full Text
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredDocuments.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-4">
              {documents.length === 0 ? 'No documents uploaded yet' : 'No documents match your search'}
            </p>
            <Button onClick={() => navigate('/upload')}>
              Upload Your First Document
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;