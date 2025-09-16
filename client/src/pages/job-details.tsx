import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { ApplicationForm } from "@/components/application-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { MapPin, DollarSign, Clock, Building2, Calendar, ArrowLeft } from "lucide-react";
import type { Job } from "@shared/schema";
import { hubspotTrackPageView } from "@/lib/hubspot";
import { Link } from "wouter";

export default function JobDetails() {
  const { t } = useTranslation();
  const [match, params] = useRoute("/jobs/:id");
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showApplicationForm, setShowApplicationForm] = useState(false);

  useEffect(() => {
    hubspotTrackPageView();
  }, []);

  const { data: job, isLoading, error } = useQuery<Job>({
    queryKey: ['/api/jobs', params?.id],
    queryFn: async () => {
      if (!params?.id) throw new Error('No job ID provided');
      const response = await fetch(`/api/jobs/${params.id}`);
      if (!response.ok) throw new Error('Failed to fetch job details');
      return response.json();
    },
    enabled: !!params?.id,
  });

  const handleApplyJob = () => {
    if (job) {
      setSelectedJob(job);
      setShowApplicationForm(true);
    }
  };

  if (!match) {
    return <div>Job not found</div>;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="pt-6 text-center">
              <h1 className="text-2xl font-bold text-gray-800 mb-4">Job Not Found</h1>
              <p className="text-gray-600 mb-4">
                The job you're looking for doesn't exist or has been removed.
              </p>
              <Link href="/jobs">
                <Button>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Jobs
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Skeleton className="h-8 w-32 mb-4" />
            <Skeleton className="h-12 w-3/4 mb-4" />
            <Skeleton className="h-6 w-1/2" />
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-6">
                  <Skeleton className="h-6 w-1/3 mb-4" />
                  <div className="space-y-2">
                    {[...Array(10)].map((_, i) => (
                      <Skeleton key={i} className="h-4 w-full" />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div>
              <Card>
                <CardContent className="p-6">
                  <Skeleton className="h-6 w-1/2 mb-4" />
                  <div className="space-y-4">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="flex items-center">
                        <Skeleton className="h-4 w-4 mr-3" />
                        <Skeleton className="h-4 w-3/4" />
                      </div>
                    ))}
                  </div>
                  <Skeleton className="h-12 w-full mt-6" />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!job) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white py-8 border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/jobs">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Jobs
            </Button>
          </Link>
          
          <div className="flex flex-wrap items-start justify-between">
            <div className="flex-1 min-w-0">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">{job.title}</h1>
              <p className="text-xl text-gray-600 mb-4">{job.company}</p>
              
              <div className="flex flex-wrap gap-2">
                {job.isFeatured && (
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                    Featured
                  </Badge>
                )}
                {job.isUrgent && (
                  <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                    Urgent
                  </Badge>
                )}
                {new Date(job.createdAt || 0).getTime() > Date.now() - 7 * 24 * 60 * 60 * 1000 && (
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    New
                  </Badge>
                )}
                <Badge variant="outline">{job.industry}</Badge>
              </div>
            </div>
            
            <Button 
              onClick={handleApplyJob}
              size="lg"
              className="bg-cirrus-blue hover:bg-cirrus-dark-blue mt-4 sm:mt-0"
            >
              {t('jobs.applyNow')}
            </Button>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">Job Description</h2>
                  <div className="prose max-w-none">
                    <p className="text-gray-700 whitespace-pre-line">
                      {job.description || 'No description available for this position.'}
                    </p>
                  </div>
                  
                  {job.requirements && (
                    <>
                      <h3 className="text-lg font-semibold text-gray-800 mt-8 mb-4">Requirements</h3>
                      <div className="prose max-w-none">
                        <p className="text-gray-700 whitespace-pre-line">{job.requirements}</p>
                      </div>
                    </>
                  )}
                  
                  {job.benefits && (
                    <>
                      <h3 className="text-lg font-semibold text-gray-800 mt-8 mb-4">Benefits</h3>
                      <div className="prose max-w-none">
                        <p className="text-gray-700 whitespace-pre-line">{job.benefits}</p>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>
            
            {/* Sidebar */}
            <div>
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Job Details</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <MapPin className="h-5 w-5 text-gray-400 mr-3" />
                      <div>
                        <p className="text-sm text-gray-500">Location</p>
                        <p className="font-medium">{job.location}, {job.country}</p>
                      </div>
                    </div>
                    
                    {job.salaryRange && (
                      <div className="flex items-center">
                        <DollarSign className="h-5 w-5 text-gray-400 mr-3" />
                        <div>
                          <p className="text-sm text-gray-500">{t('jobs.salaryRange')}</p>
                          <p className="font-medium">{job.salaryRange}</p>
                        </div>
                      </div>
                    )}
                    
                    <div className="flex items-center">
                      <Clock className="h-5 w-5 text-gray-400 mr-3" />
                      <div>
                        <p className="text-sm text-gray-500">{t('jobs.jobType')}</p>
                        <p className="font-medium capitalize">{job.jobType}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <Building2 className="h-5 w-5 text-gray-400 mr-3" />
                      <div>
                        <p className="text-sm text-gray-500">Industry</p>
                        <p className="font-medium capitalize">{job.industry}</p>
                      </div>
                    </div>
                    
                    {job.experienceLevel && (
                      <div className="flex items-center">
                        <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                        <div>
                          <p className="text-sm text-gray-500">{t('jobs.experience')}</p>
                          <p className="font-medium capitalize">{job.experienceLevel}</p>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <Button 
                    onClick={handleApplyJob}
                    className="w-full mt-6 bg-cirrus-blue hover:bg-cirrus-dark-blue"
                  >
                    {t('jobs.applyNow')}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form Modal */}
      <ApplicationForm 
        job={selectedJob}
        open={showApplicationForm}
        onClose={() => setShowApplicationForm(false)}
      />
    </div>
  );
}
