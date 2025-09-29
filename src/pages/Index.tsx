import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Upload, 
  BarChart3, 
  Settings, 
  Zap, 
  Shield, 
  Languages, 
  Brain,
  ArrowRight,
  CheckCircle,
  Clock,
  Users,
  Globe
} from 'lucide-react';

const Index = () => {
  const features = [
    {
      icon: FileText,
      title: 'Smart OCR Processing',
      description: 'Advanced OCR with Tesseract.js and OpenAI fallback for perfect text extraction from any document format.',
      color: 'text-primary'
    },
    {
      icon: Languages,
      title: 'Multilingual Support',
      description: 'Seamlessly process documents in English and Malayalam with automatic language detection.',
      color: 'text-secondary'
    },
    {
      icon: Brain,
      title: 'AI-Powered Analysis',
      description: 'Get executive summaries, detailed breakdowns, and intelligent categorization using advanced AI.',
      color: 'text-accent'
    },
    {
      icon: Shield,
      title: 'Compliance Tracking',
      description: 'Automated deadline extraction and compliance monitoring with team notifications.',
      color: 'text-success'
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Route documents to appropriate teams with acknowledgment tracking and notifications.',
      color: 'text-warning'
    },
    {
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Comprehensive insights into document processing, team performance, and compliance status.',
      color: 'text-destructive'
    }
  ];

  const stats = [
    { number: '10K+', label: 'Documents Processed', icon: FileText },
    { number: '99.2%', label: 'OCR Accuracy', icon: Zap },
    { number: '5 Teams', label: 'Active Departments', icon: Users },
    { number: '24/7', label: 'Processing Uptime', icon: Clock }
  ];

  const quickActions = [
    {
      title: 'Upload Documents',
      description: 'Start by uploading your documents for processing',
      href: '/upload',
      icon: Upload,
      variant: 'hero' as const
    },
    {
      title: 'View Dashboard',
      description: 'Monitor processed documents and team activities',
      href: '/dashboard',
      icon: BarChart3,
      variant: 'default' as const
    },
    {
      title: 'Admin Panel',
      description: 'Manage compliance and system settings',
      href: '/admin',
      icon: Settings,
      variant: 'outline' as const
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="gradient-hero text-white py-24">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="bg-white/10 text-white border-white/20 mb-6">
            <Globe className="h-3 w-3 mr-1" />
            Enterprise Document Management
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            KMRL Document Hub
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Intelligent document processing with multilingual OCR, AI-powered analysis, 
            and automated compliance tracking for modern enterprises.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/upload">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
                <Upload className="h-5 w-5 mr-2" />
                Start Processing
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button size="lg" variant="outline" className="text-lg px-8 py-3 bg-white/10 border-white/20 text-white hover:bg-white/20">
                <BarChart3 className="h-5 w-5 mr-2" />
                View Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <Icon className="h-8 w-8 mx-auto mb-4 text-primary" />
                  <div className="text-3xl font-bold text-foreground mb-2">{stat.number}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Powerful Features for Modern Document Management
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to process, analyze, and manage documents efficiently 
              with AI-powered intelligence.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="shadow-elegant hover:shadow-lg transition-smooth">
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center mb-4`}>
                      <Icon className={`h-6 w-6 ${feature.color}`} />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Actions Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Get Started in Minutes
            </h2>
            <p className="text-xl text-muted-foreground">
              Choose your path to streamlined document management
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Card key={index} className="shadow-elegant hover:shadow-lg transition-smooth">
                  <CardHeader className="text-center pb-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center mx-auto mb-4">
                      <Icon className={`h-8 w-8 text-primary`} />
                    </div>
                    <CardTitle className="text-xl">{action.title}</CardTitle>
                    <CardDescription className="text-base">
                      {action.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <Link to={action.href}>
                      <Button variant={action.variant} className="w-full">
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Flow Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-xl text-muted-foreground">
              Simple, automated document processing in four steps
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Upload', description: 'Drag & drop your documents or click to select files', icon: Upload },
              { step: '02', title: 'Process', description: 'AI extracts text, detects language, and analyzes content', icon: Brain },
              { step: '03', title: 'Categorize', description: 'Smart categorization and compliance deadline detection', icon: Shield },
              { step: '04', title: 'Collaborate', description: 'Route to teams, track acknowledgments, get insights', icon: Users }
            ].map((process, index) => {
              const Icon = process.icon;
              return (
                <div key={index} className="text-center relative">
                  {index < 3 && (
                    <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-primary to-transparent -translate-x-1/2 z-0" />
                  )}
                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg">
                      {process.step}
                    </div>
                    <Icon className="h-8 w-8 mx-auto mb-4 text-primary" />
                    <h3 className="text-xl font-semibold mb-2">{process.title}</h3>
                    <p className="text-muted-foreground">{process.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Ready to Transform Your Document Workflow?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join forward-thinking organizations using KMRL Doc Hub for intelligent 
            document management and compliance tracking.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/upload">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
                <Upload className="h-5 w-5 mr-2" />
                Upload Your First Document
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button size="lg" variant="outline" className="text-lg px-8 py-3 bg-white/10 border-white/20 text-white hover:bg-white/20">
                <BarChart3 className="h-5 w-5 mr-2" />
                Explore Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;