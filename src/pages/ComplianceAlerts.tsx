import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Calendar, FileText, CheckCircle, Clock, Loader2 } from 'lucide-react';
import { useDocuments } from '@/hooks/useDocuments';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';

const ComplianceAlertsPage = () => {
  const { alerts, loading, error, acknowledgeAlert } = useDocuments();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [acknowledgingId, setAcknowledgingId] = useState<string | null>(null);

  const handleAcknowledge = async (alertId: string) => {
    try {
      setAcknowledgingId(alertId);
      await acknowledgeAlert(alertId);
      toast({
        title: "Alert Acknowledged",
        description: "The compliance alert has been marked as acknowledged.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to acknowledge alert. Please try again.",
        variant: "destructive"
      });
    } finally {
      setAcknowledgingId(null);
    }
  };

  const getDaysUntilDeadline = (deadline: string) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getDeadlineStatus = (deadline: string) => {
    const daysUntil = getDaysUntilDeadline(deadline);
    
    if (daysUntil < 0) {
      return { status: 'overdue', color: 'text-destructive', bgColor: 'bg-destructive/10' };
    } else if (daysUntil <= 7) {
      return { status: 'due-soon', color: 'text-orange-600', bgColor: 'bg-orange-100' };
    } else {
      return { status: 'ok', color: 'text-green-600', bgColor: 'bg-green-100' };
    }
  };

  const formatDeadlineText = (deadline: string) => {
    const daysUntil = getDaysUntilDeadline(deadline);
    
    if (daysUntil < 0) {
      return `Overdue by ${Math.abs(daysUntil)} day(s)`;
    } else if (daysUntil === 0) {
      return 'Due today';
    } else if (daysUntil === 1) {
      return 'Due tomorrow';
    } else {
      return `Due in ${daysUntil} day(s)`;
    }
  };

  const pendingAlerts = alerts.filter(alert => alert.status === 'pending');
  const acknowledgedAlerts = alerts.filter(alert => alert.status === 'acknowledged');

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin" />
            <span className="ml-2">Loading compliance alerts...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <AlertTriangle className="h-12 w-12 mx-auto text-destructive mb-4" />
            <p className="text-destructive mb-4">Error loading alerts: {error}</p>
            <Button onClick={() => window.location.reload()}>
              Try Again
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Compliance Alerts</h1>
          <p className="text-muted-foreground">
            Monitor compliance deadlines and regulatory requirements for KMRL operations.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">Total Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{alerts.length}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">Pending Action</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-600">{pendingAlerts.length}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">Acknowledged</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">{acknowledgedAlerts.length}</div>
            </CardContent>
          </Card>
        </div>

        {/* Pending Alerts */}
        {pendingAlerts.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-orange-600" />
              Pending Compliance Alerts ({pendingAlerts.length})
            </h2>
            
            <div className="space-y-4">
              {pendingAlerts.map((alert) => {
                const deadlineStatus = alert.deadline ? getDeadlineStatus(alert.deadline) : null;
                
                return (
                  <Card key={alert.id} className="shadow-elegant border-l-4 border-l-orange-500">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="space-y-2">
                          <CardTitle className="text-lg">
                            {alert.documents?.title || 'Document Title'}
                          </CardTitle>
                          <CardDescription className="flex items-center gap-2">
                            <FileText className="h-4 w-4" />
                            {alert.documents?.filename}
                          </CardDescription>
                        </div>
                        
                        {alert.deadline && deadlineStatus && (
                          <div className={`px-3 py-1 rounded-full text-sm font-semibold ${deadlineStatus.bgColor} ${deadlineStatus.color}`}>
                            <Clock className="h-4 w-4 inline mr-1" />
                            {formatDeadlineText(alert.deadline)}
                          </div>
                        )}
                      </div>
                    </CardHeader>
                    
                    <CardContent>
                      <div className="space-y-4">
                        {/* Document Summary */}
                        {alert.documents?.summary && alert.documents.summary.length > 0 && (
                          <div className="space-y-1">
                            {alert.documents.summary.map((point, index) => (
                              <p key={index} className="text-sm text-muted-foreground">
                                • {point}
                              </p>
                            ))}
                          </div>
                        )}
                        
                        {/* Deadline Info */}
                        {alert.deadline && (
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            Compliance Deadline: {new Date(alert.deadline).toLocaleDateString()}
                          </div>
                        )}
                        
                        {/* Actions */}
                        <div className="flex gap-2 pt-2">
                          <Button
                            onClick={() => handleAcknowledge(alert.id)}
                            disabled={acknowledgingId === alert.id}
                            size="sm"
                          >
                            {acknowledgingId === alert.id ? (
                              <>
                                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                                Acknowledging...
                              </>
                            ) : (
                              <>
                                <CheckCircle className="h-4 w-4 mr-2" />
                                Acknowledge
                              </>
                            )}
                          </Button>
                          
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => navigate(`/docs/${alert.document_id}`)}
                          >
                            <FileText className="h-4 w-4 mr-2" />
                            View Document
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* Acknowledged Alerts */}
        {acknowledgedAlerts.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              Acknowledged Alerts ({acknowledgedAlerts.length})
            </h2>
            
            <div className="space-y-4">
              {acknowledgedAlerts.map((alert) => (
                <Card key={alert.id} className="shadow-elegant border-l-4 border-l-green-500 opacity-75">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <CardTitle className="text-lg flex items-center gap-2">
                          {alert.documents?.title || 'Document Title'}
                          <Badge variant="secondary" className="text-xs">
                            Acknowledged
                          </Badge>
                        </CardTitle>
                        <CardDescription className="flex items-center gap-2">
                          <FileText className="h-4 w-4" />
                          {alert.documents?.filename}
                        </CardDescription>
                      </div>
                      
                      {alert.deadline && (
                        <div className="text-sm text-muted-foreground">
                          Deadline: {new Date(alert.deadline).toLocaleDateString()}
                        </div>
                      )}
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="flex justify-end">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => navigate(`/docs/${alert.document_id}`)}
                      >
                        <FileText className="h-4 w-4 mr-2" />
                        View Document
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {alerts.length === 0 && (
          <div className="text-center py-12">
            <AlertTriangle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-4">No compliance alerts found</p>
            <Button onClick={() => navigate('/upload')}>
              Upload Documents
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ComplianceAlertsPage;