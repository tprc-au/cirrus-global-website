import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { JobSearch } from "@/components/job-search";
import { JobCard } from "@/components/job-card";
import { ApplicationForm } from "@/components/application-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { Job } from "@shared/schema";
import { hubspotTrackPageView } from "@/lib/hubspot";

export default function Jobs() {
  const { t } = useTranslation();
  const [location] = useLocation();
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [filters, setFilters] = useState({
    search: "",
    industry: "",
    country: "",
  });

  useEffect(() => {
    hubspotTrackPageView();
    
    // Parse URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    setFilters({
      search: urlParams.get('search') || '',
      industry: urlParams.get('industry') || '',
      country: urlParams.get('country') || '',
    });
  }, [location]);

  const { data: jobs = [], isLoading, error } = useQuery<Job[]>({
    queryKey: ['/api/jobs', filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (filters.search) params.set('search', filters.search);
      if (filters.industry) params.set('industry', filters.industry);
      if (filters.country) params.set('country', filters.country);
      
      const response = await fetch(`/api/jobs?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch jobs');
      return response.json();
    },
  });

  const handleApplyJob = (job: Job) => {
    setSelectedJob(job);
    setShowApplicationForm(true);
  };

  const handleSearch = (newFilters: { position: string; industry: string; country: string }) => {
    const searchFilters = {
      search: newFilters.position,
      industry: newFilters.industry,
      country: newFilters.country,
    };
    setFilters(searchFilters);
    
    // Update URL
    const params = new URLSearchParams();
    if (searchFilters.search) params.set('search', searchFilters.search);
    if (searchFilters.industry) params.set('industry', searchFilters.industry);
    if (searchFilters.country) params.set('country', searchFilters.country);
    
    window.history.pushState({}, '', `/jobs?${params.toString()}`);
  };

  const clearFilters = () => {
    setFilters({ search: "", industry: "", country: "" });
    window.history.pushState({}, '', '/jobs');
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="pt-6 text-center">
              <h1 className="text-2xl font-bold text-gray-800 mb-4">Unable to Load Jobs</h1>
              <p className="text-gray-600 mb-4">
                We're having trouble connecting to our job database. Please check your internet connection and try again.
              </p>
              <Button onClick={() => window.location.reload()}>
                Try Again
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-cirrus-blue text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">Find Your Dream Job Overseas</h1>
            <p className="text-xl text-blue-100">Explore exciting career opportunities in Australia and New Zealand</p>
          </div>
          
          <div className="max-w-4xl mx-auto text-gray-800">
            <JobSearch onSearch={handleSearch} />
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters Summary */}
          <div className="mb-8">
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <h2 className="text-2xl font-bold text-gray-800">
                {isLoading ? 'Loading jobs...' : `${jobs.length} Job${jobs.length !== 1 ? 's' : ''} Found`}
              </h2>
              {(filters.search || filters.industry || filters.country) && (
                <Button variant="outline" onClick={clearFilters}>
                  Clear Filters
                </Button>
              )}
            </div>
            
            {(filters.search || filters.industry || filters.country) && (
              <div className="flex flex-wrap gap-2">
                {filters.search && (
                  <span className="bg-cirrus-blue text-white px-3 py-1 rounded-full text-sm">
                    Search: {filters.search}
                  </span>
                )}
                {filters.industry && (
                  <span className="bg-cirrus-blue text-white px-3 py-1 rounded-full text-sm">
                    Industry: {filters.industry}
                  </span>
                )}
                {filters.country && (
                  <span className="bg-cirrus-blue text-white px-3 py-1 rounded-full text-sm">
                    Country: {filters.country}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Job Listings */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <Skeleton className="h-12 w-12 rounded-lg" />
                      <Skeleton className="h-6 w-16" />
                    </div>
                    <Skeleton className="h-6 w-3/4 mb-2" />
                    <Skeleton className="h-4 w-1/2 mb-4" />
                    <div className="space-y-2 mb-4">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                    </div>
                    <Skeleton className="h-10 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : jobs.length === 0 ? (
            <Card>
              <CardContent className="pt-6 text-center">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">No Jobs Found</h3>
                <p className="text-gray-600 mb-4">
                  We couldn't find any jobs matching your criteria. Try adjusting your search filters.
                </p>
                <Button onClick={clearFilters}>
                  View All Jobs
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {jobs.map((job) => (
                <JobCard key={job.id} job={job} onApply={handleApplyJob} />
              ))}
            </div>
          )}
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
