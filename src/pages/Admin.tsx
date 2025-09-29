import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Calendar, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  FileText, 
  Users, 
  TrendingUp, 
  Mail,
  Settings,
  Shield,
  Building2,
  Briefcase
} from 'lucide-react';

interface ComplianceDocument {
  id: string;
  filename: string;
  category: string;
  deadline: string;
  status: 'overdue' | 'due-soon' | 'ok';
  daysRemaining: number;
  assignedTeam: string;
  acknowledged: boolean;
}

interface SystemStats {
  totalDocuments: number;
  processedToday: number;
  pendingProcessing: number;
  complianceAlerts: number;
  ocrAccuracy: number;
  aiConfidence: number;
}

const mockComplianceDocs: ComplianceDocument[] = [
  {
    id: '1',
    filename: 'Fire_Safety_Audit_2024.pdf',
    category: 'Safety',
    deadline: '2024-01-25',
    status: 'due-soon',
    daysRemaining: 5,
    assignedTeam: 'Safety Team',
    acknowledged: false
  },
  {
    id: '2',
    filename: 'Environmental_Clearance.pdf',
    category: 'Legal',
    deadline: '2024-01-20',
    status: 'overdue',
    daysRemaining: -2,
    assignedTeam: 'Legal Team',
    acknowledged: true
  },
  {
    id: '3',
    filename: 'Quality_Standards_Review.pdf',
    category: 'Engineering',
    deadline: '2024-02-15',
    status: 'ok',
    daysRemaining: 25,
    assignedTeam: 'Engineering Team',
    acknowledged: true
  },
  {
    id: '4',
    filename: 'Vendor_Compliance_Check.pdf',
    category: 'Procurement',
    deadline: '2024-01-30',
    status: 'due-soon',
    daysRemaining: 8,
    assignedTeam: 'Procurement Team',
    acknowledged: false
  }
];

const mockStats: SystemStats = {
  totalDocuments: 247,
  processedToday: 12,
  pendingProcessing: 5,
  complianceAlerts: 7,
  ocrAccuracy: 94.5,
  aiConfidence: 87.2
};

const AdminPage = () => {
  const [complianceDocs] = useState<ComplianceDocument[]>(mockComplianceDocs);
  const [stats] = useState<SystemStats>(mockStats);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'overdue': return 'destructive';
      case 'due-soon': return 'warning';
      case 'ok': return 'success';
      default: return 'secondary';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'overdue': return <AlertTriangle className="h-4 w-4" />;
      case 'due-soon': return <Clock className="h-4 w-4" />;
      case 'ok': return <CheckCircle className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Safety': return <Shield className="h-4 w-4" />;
      case 'Engineering': return <Building2 className="h-4 w-4" />;
      case 'Legal': return <FileText className="h-4 w-4" />;
      case 'Procurement': return <Briefcase className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const sendNotification = (docId: string) => {
    console.log(`Sending email notification for document ${docId}`);
    // Placeholder for email notification
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">
            Monitor system performance, compliance deadlines, and team activities.
          </p>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="compliance">Compliance</TabsTrigger>
            <TabsTrigger value="teams">Teams</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* System Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <Card className="shadow-elegant">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Total Docs</p>
                      <p className="text-xl font-bold">{stats.totalDocuments}</p>
                    </div>
                    <FileText className="h-6 w-6 text-primary" />
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-elegant">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Processed Today</p>
                      <p className="text-xl font-bold text-success">{stats.processedToday}</p>
                    </div>
                    <TrendingUp className="h-6 w-6 text-success" />
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-elegant">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Pending</p>
                      <p className="text-xl font-bold text-warning">{stats.pendingProcessing}</p>
                    </div>
                    <Clock className="h-6 w-6 text-warning" />
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-elegant">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Compliance Alerts</p>
                      <p className="text-xl font-bold text-destructive">{stats.complianceAlerts}</p>
                    </div>
                    <AlertTriangle className="h-6 w-6 text-destructive" />
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-elegant">
                <CardContent className="p-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">OCR Accuracy</p>
                    <p className="text-xl font-bold mb-2">{stats.ocrAccuracy}%</p>
                    <Progress value={stats.ocrAccuracy} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-elegant">
                <CardContent className="p-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">AI Confidence</p>
                    <p className="text-xl font-bold mb-2">{stats.aiConfidence}%</p>
                    <Progress value={stats.aiConfidence} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card className="shadow-elegant">
              <CardHeader>
                <CardTitle>Recent System Activity</CardTitle>
                <CardDescription>Latest document processing and compliance updates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-success-light">
                    <CheckCircle className="h-5 w-5 text-success" />
                    <div className="flex-1">
                      <p className="font-medium">Safety_Protocol_2024.pdf processed successfully</p>
                      <p className="text-sm text-muted-foreground">OCR completed, AI summary generated</p>
                    </div>
                    <span className="text-sm text-muted-foreground">2 min ago</span>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-warning-light">
                    <AlertTriangle className="h-5 w-5 text-warning" />
                    <div className="flex-1">
                      <p className="font-medium">Compliance deadline approaching</p>
                      <p className="text-sm text-muted-foreground">Fire_Safety_Audit_2024.pdf due in 5 days</p>
                    </div>
                    <span className="text-sm text-muted-foreground">1 hour ago</span>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-primary-light">
                    <Users className="h-5 w-5 text-primary" />
                    <div className="flex-1">
                      <p className="font-medium">Engineering team acknowledged document</p>
                      <p className="text-sm text-muted-foreground">Quality_Standards_Review.pdf</p>
                    </div>
                    <span className="text-sm text-muted-foreground">3 hours ago</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="compliance" className="space-y-6">
            <Card className="shadow-elegant">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Compliance Dashboard
                </CardTitle>
                <CardDescription>
                  Monitor documents with compliance deadlines and their status
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {complianceDocs.map((doc) => (
                    <div key={doc.id} className="flex items-center gap-4 p-4 rounded-lg border bg-card">
                      <div className="flex items-center gap-2">
                        {getCategoryIcon(doc.category)}
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{doc.filename}</p>
                          <p className="text-sm text-muted-foreground">
                            Assigned to: {doc.assignedTeam}
                          </p>
                        </div>
                      </div>
                      
                      <div className="text-center">
                        <p className="text-sm font-medium">Deadline</p>
                        <p className="text-sm text-muted-foreground">{formatDate(doc.deadline)}</p>
                      </div>
                      
                      <div className="text-center">
                        <p className="text-sm font-medium">
                          {doc.daysRemaining >= 0 ? `${doc.daysRemaining} days left` : `${Math.abs(doc.daysRemaining)} days overdue`}
                        </p>
                      </div>
                      
                      <Badge variant={getStatusColor(doc.status) as any} className="flex items-center gap-1">
                        {getStatusIcon(doc.status)}
                        {doc.status.replace('-', ' ')}
                      </Badge>
                      
                      <div className="flex items-center gap-2">
                        {doc.acknowledged ? (
                          <Badge variant="outline" className="bg-success-light text-success">
                            Acknowledged
                          </Badge>
                        ) : (
                          <Badge variant="outline">
                            Pending
                          </Badge>
                        )}
                        
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => sendNotification(doc.id)}
                        >
                          <Mail className="h-4 w-4 mr-1" />
                          Notify
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="teams" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {['Safety Team', 'Engineering Team', 'HR Team', 'Procurement Team'].map((team) => (
                <Card key={team} className="shadow-elegant">
                  <CardHeader>
                    <CardTitle className="text-lg">{team}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Active Documents</span>
                        <span className="font-medium">12</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Pending Reviews</span>
                        <span className="font-medium">3</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Compliance Items</span>
                        <span className="font-medium">2</span>
                      </div>
                      <Button variant="outline" size="sm" className="w-full mt-4">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card className="shadow-elegant">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  System Settings
                </CardTitle>
                <CardDescription>
                  Configure system preferences and integrations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-medium mb-4">OCR Configuration</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span>Tesseract.js OCR</span>
                        <Badge variant="outline" className="bg-success-light text-success">Active</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>OpenAI Fallback</span>
                        <Badge variant="outline" className="bg-success-light text-success">Configured</Badge>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-medium mb-4">AI Integration</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span>OpenAI API</span>
                        <Badge variant="outline" className="bg-success-light text-success">Connected</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Language Detection</span>
                        <Badge variant="outline" className="bg-success-light text-success">Enabled</Badge>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-medium mb-4">Notifications</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span>Email Notifications</span>
                        <Badge variant="outline" className="bg-warning-light text-warning">Placeholder</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Compliance Alerts</span>
                        <Badge variant="outline" className="bg-success-light text-success">Active</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminPage;