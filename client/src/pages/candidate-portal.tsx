import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  User, 
  Briefcase, 
  FileText, 
  Settings, 
  LogIn, 
  Eye,
  Calendar,
  MapPin,
  Phone,
  Mail,
  CheckCircle,
  Clock,
  XCircle,
  AlertCircle
} from "lucide-react";
import { hubspotTrackPageView } from "@/lib/hubspot";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

export default function CandidatePortal() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [candidateData, setCandidateData] = useState<any>(null);

  useEffect(() => {
    hubspotTrackPageView();
  }, []);

  const membershipMutation = useMutation({
    mutationFn: async (email: string) => {
      const response = await fetch(`/api/membership/${email}`);
      if (!response.ok) throw new Error('Failed to check membership');
      return response.json();
    },
    onSuccess: (data) => {
      if (data.isCandidate) {
        setIsLoggedIn(true);
        setCandidateData(data);
        toast({
          title: "Welcome back!",
          description: "Successfully logged into your candidate portal.",
        });
      } else {
        toast({
          title: "Account not found",
          description: "No candidate account found with this email address.",
          variant: "destructive",
        });
      }
    },
    onError: (error: any) => {
      toast({
        title: "Login failed",
        description: error.message || "Failed to log in. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      membershipMutation.mutate(email);
    }
  };

  const mockApplications = [
    {
      id: "1",
      jobTitle: "Heavy Diesel Mechanic",
      company: "Mining Corporation Australia",
      location: "Western Australia",
      appliedDate: "2024-01-15",
      status: "reviewing",
      salary: "AUD $85,000 - $95,000"
    },
    {
      id: "2", 
      jobTitle: "Executive Chef",
      company: "Resort Hotel Group",
      location: "Queensland",
      appliedDate: "2024-01-10",
      status: "shortlisted",
      salary: "AUD $75,000 - $85,000"
    },
    {
      id: "3",
      jobTitle: "Construction Supervisor",
      company: "Building Solutions Ltd",
      location: "New South Wales",
      appliedDate: "2024-01-08",
      status: "interview_scheduled",
      salary: "AUD $90,000 - $110,000"
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case "reviewing":
        return <Eye className="h-4 w-4 text-blue-500" />;
      case "shortlisted":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "interview_scheduled":
        return <Calendar className="h-4 w-4 text-purple-500" />;
      case "rejected":
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return <AlertCircle className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "pending":
        return "Pending";
      case "reviewing":
        return "Under Review";
      case "shortlisted":
        return "Shortlisted";
      case "interview_scheduled":
        return "Interview Scheduled";
      case "rejected":
        return "Not Selected";
      default:
        return "Unknown";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "reviewing":
        return "bg-blue-100 text-blue-800";
      case "shortlisted":
        return "bg-green-100 text-green-800";
      case "interview_scheduled":
        return "bg-purple-100 text-purple-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="hero-gradient text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Candidate Portal</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Access your personalized dashboard to track job applications, view opportunities, 
              and manage your overseas employment journey.
            </p>
          </div>
        </section>

        {/* Login Form */}
        <section className="py-16">
          <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-center flex items-center justify-center">
                  <LogIn className="mr-2 h-6 w-6" />
                  Portal Access
                </CardTitle>
                <p className="text-gray-600 text-center">
                  Enter your email address to access your candidate portal
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full btn-cirrus"
                    disabled={membershipMutation.isPending}
                  >
                    {membershipMutation.isPending ? 'Checking...' : 'Access Portal'}
                  </Button>
                </form>
                
                <div className="mt-6 text-center text-sm text-gray-600">
                  <p>Don't have an account yet?</p>
                  <Link href="/jobs" className="text-cirrus-blue hover:underline">
                    Apply for a job to create your candidate profile
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Portal Features</h2>
              <p className="text-xl text-gray-600">Everything you need to manage your career journey</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="text-center">
                <CardContent className="p-6">
                  <Briefcase className="h-12 w-12 text-cirrus-blue mx-auto mb-4" />
                  <h3 className="font-semibold text-lg text-gray-800 mb-2">Application Tracking</h3>
                  <p className="text-gray-600">Monitor the status of all your job applications in real-time</p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="p-6">
                  <FileText className="h-12 w-12 text-cirrus-blue mx-auto mb-4" />
                  <h3 className="font-semibold text-lg text-gray-800 mb-2">Document Management</h3>
                  <p className="text-gray-600">Upload and manage your resume, certifications, and documents</p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="p-6">
                  <User className="h-12 w-12 text-cirrus-blue mx-auto mb-4" />
                  <h3 className="font-semibold text-lg text-gray-800 mb-2">Profile Management</h3>
                  <p className="text-gray-600">Keep your profile updated and receive personalized job matches</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white shadow-sm py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Welcome back!</h1>
              <p className="text-gray-600">Manage your applications and profile</p>
            </div>
            <Button
              variant="outline"
              onClick={() => {
                setIsLoggedIn(false);
                setCandidateData(null);
                setEmail("");
              }}
            >
              <LogIn className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </section>

      {/* Dashboard Content */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="applications" className="space-y-8">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="applications" className="flex items-center">
                <Briefcase className="mr-2 h-4 w-4" />
                Applications
              </TabsTrigger>
              <TabsTrigger value="profile" className="flex items-center">
                <User className="mr-2 h-4 w-4" />
                Profile
              </TabsTrigger>
              <TabsTrigger value="documents" className="flex items-center">
                <FileText className="mr-2 h-4 w-4" />
                Documents
              </TabsTrigger>
              <TabsTrigger value="settings" className="flex items-center">
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </TabsTrigger>
            </TabsList>

            <TabsContent value="applications" className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">My Applications</h2>
                <Link href="/jobs">
                  <Button className="btn-cirrus">
                    Browse More Jobs
                  </Button>
                </Link>
              </div>
              
              <div className="grid grid-cols-1 gap-6">
                {mockApplications.map((application) => (
                  <Card key={application.id}>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-gray-800 mb-2">
                            {application.jobTitle}
                          </h3>
                          <p className="text-gray-600 mb-2">{application.company}</p>
                          <div className="flex items-center text-sm text-gray-600 space-x-4">
                            <div className="flex items-center">
                              <MapPin className="h-4 w-4 mr-1" />
                              {application.location}
                            </div>
                            <div className="flex items-center">
                              <Calendar className="h-4 w-4 mr-1" />
                              Applied: {new Date(application.appliedDate).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge className={`mb-2 ${getStatusColor(application.status)}`}>
                            <div className="flex items-center">
                              {getStatusIcon(application.status)}
                              <span className="ml-1">{getStatusText(application.status)}</span>
                            </div>
                          </Badge>
                          <p className="text-sm font-medium text-gray-700">{application.salary}</p>
                        </div>
                      </div>
                      
                      <div className="flex space-x-3">
                        <Button variant="outline" size="sm">
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </Button>
                        {application.status === "interview_scheduled" && (
                          <Button size="sm" className="btn-cirrus">
                            <Calendar className="mr-2 h-4 w-4" />
                            View Interview Details
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="profile" className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-800">My Profile</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Personal Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center">
                      <User className="h-5 w-5 text-gray-400 mr-3" />
                      <div>
                        <p className="font-medium">John Dela Cruz</p>
                        <p className="text-sm text-gray-600">Candidate ID: CG-2024-001</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Mail className="h-5 w-5 text-gray-400 mr-3" />
                      <p>{email}</p>
                    </div>
                    <div className="flex items-center">
                      <Phone className="h-5 w-5 text-gray-400 mr-3" />
                      <p>+63 XXX XXX XXXX</p>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-5 w-5 text-gray-400 mr-3" />
                      <p>Manila, Philippines</p>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Career Preferences</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="font-medium text-gray-700">Preferred Countries</p>
                      <p className="text-gray-600">Australia, New Zealand</p>
                    </div>
                    <div>
                      <p className="font-medium text-gray-700">Industries of Interest</p>
                      <p className="text-gray-600">Mechanical & Automotive, Construction</p>
                    </div>
                    <div>
                      <p className="font-medium text-gray-700">Experience Level</p>
                      <p className="text-gray-600">5-10 years</p>
                    </div>
                    <div>
                      <p className="font-medium text-gray-700">Availability</p>
                      <p className="text-gray-600">Immediately available</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <Button className="btn-cirrus">
                <Settings className="mr-2 h-4 w-4" />
                Edit Profile
              </Button>
            </TabsContent>

            <TabsContent value="documents" className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-800">Document Center</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card>
                  <CardContent className="p-6 text-center">
                    <FileText className="h-12 w-12 text-cirrus-blue mx-auto mb-4" />
                    <h3 className="font-semibold text-gray-800 mb-2">Resume/CV</h3>
                    <p className="text-sm text-gray-600 mb-4">Last updated: Jan 15, 2024</p>
                    <div className="space-y-2">
                      <Button variant="outline" size="sm" className="w-full">
                        <Eye className="mr-2 h-4 w-4" />
                        View
                      </Button>
                      <Button size="sm" className="w-full btn-cirrus">
                        Update
                      </Button>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-6 text-center">
                    <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="font-semibold text-gray-800 mb-2">Certifications</h3>
                    <p className="text-sm text-gray-600 mb-4">No documents uploaded</p>
                    <Button size="sm" className="w-full btn-cirrus">
                      Upload
                    </Button>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-6 text-center">
                    <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="font-semibold text-gray-800 mb-2">Passport Copy</h3>
                    <p className="text-sm text-gray-600 mb-4">No documents uploaded</p>
                    <Button size="sm" className="w-full btn-cirrus">
                      Upload
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-800">Account Settings</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Notification Preferences</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>Email notifications for new jobs</span>
                      <input type="checkbox" defaultChecked className="h-4 w-4 text-cirrus-blue" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Application status updates</span>
                      <input type="checkbox" defaultChecked className="h-4 w-4 text-cirrus-blue" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Interview reminders</span>
                      <input type="checkbox" defaultChecked className="h-4 w-4 text-cirrus-blue" />
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Privacy Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>Profile visible to employers</span>
                      <input type="checkbox" defaultChecked className="h-4 w-4 text-cirrus-blue" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Allow direct contact from employers</span>
                      <input type="checkbox" defaultChecked className="h-4 w-4 text-cirrus-blue" />
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <Button className="btn-cirrus">
                Save Settings
              </Button>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
}
