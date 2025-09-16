import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { JobSearch } from "@/components/job-search";
import { JobCard } from "@/components/job-card";
import { ApplicationForm } from "@/components/application-form";
import { Button } from "@/components/ui/button";
import { Briefcase, Users, Shield, Heart, Star } from "lucide-react";
import type { Job } from "@shared/schema";
import { hubspotTrackPageView } from "@/lib/hubspot";

export default function Home() {
  const { t } = useTranslation();
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showApplicationForm, setShowApplicationForm] = useState(false);

  useEffect(() => {
    hubspotTrackPageView();
  }, []);

  const { data: featuredJobs = [], isLoading } = useQuery<Job[]>({
    queryKey: ['/api/jobs'],
    queryFn: async () => {
      const response = await fetch('/api/jobs?featured=true');
      if (!response.ok) throw new Error('Failed to fetch jobs');
      return response.json();
    },
  });

  const handleApplyJob = (job: Job) => {
    setSelectedJob(job);
    setShowApplicationForm(true);
  };

  const handleSearch = (filters: { position: string; industry: string; country: string }) => {
    const params = new URLSearchParams();
    if (filters.position) params.set('search', filters.position);
    if (filters.industry) params.set('industry', filters.industry);
    if (filters.country) params.set('country', filters.country);
    
    window.location.href = `/jobs?${params.toString()}`;
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Welcome to your <span className="text-yellow-300">no.1</span> overseas recruitment agency in the Philippines.
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto">
              We transform lives by connecting <span className="font-semibold">great talent</span> with <span className="font-semibold">great job opportunities.</span>
            </p>
            
            <div className="max-w-4xl mx-auto text-gray-800 mb-8">
              <JobSearch onSearch={handleSearch} />
            </div>
            
            <div className="mt-8 space-y-4 md:space-y-0 md:space-x-4 md:flex md:justify-center">
              <Link href="/jobs">
                <Button 
                  size="lg" 
                  className="font-semibold shadow-lg"
                  style={{
                    backgroundColor: '#ffffff',
                    color: '#0066CC',
                    border: '2px solid #ffffff'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#f3f4f6';
                    e.currentTarget.style.color = '#0066CC';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#ffffff';
                    e.currentTarget.style.color = '#0066CC';
                  }}
                >
                  <Briefcase className="mr-2 h-5 w-5" />
                  {t('cta.findJob')}
                </Button>
              </Link>
              <Link href="/hire-talent">
                <Button 
                  size="lg" 
                  className="font-semibold shadow-lg"
                  style={{
                    backgroundColor: 'transparent',
                    color: '#ffffff',
                    border: '2px solid #ffffff'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#ffffff';
                    e.currentTarget.style.color = '#0066CC';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = '#ffffff';
                  }}
                >
                  <Users className="mr-2 h-5 w-5" />
                  {t('cta.hireTalent')}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-cirrus-blue mb-2">{featuredJobs.length || 0}</div>
              <div className="text-gray-600">{t('stats.activeJobs')}</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-cirrus-blue mb-2">500+</div>
              <div className="text-gray-600">{t('stats.placements')}</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-cirrus-blue mb-2">2</div>
              <div className="text-gray-600">{t('stats.countries')}</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-cirrus-blue mb-2">10+</div>
              <div className="text-gray-600">{t('stats.experience')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">{t('jobs.title')}</h2>
            <p className="text-xl text-gray-600">{t('jobs.subtitle')}</p>
          </div>
          
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl shadow-md p-6 animate-pulse">
                  <div className="h-20 bg-gray-200 rounded mb-4"></div>
                  <div className="h-6 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded mb-4"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-200 rounded"></div>
                    <div className="h-4 bg-gray-200 rounded"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {featuredJobs.slice(0, 3).map((job) => (
                <JobCard key={job.id} job={job} onApply={handleApplyJob} />
              ))}
            </div>
          )}
          
          <div className="text-center">
            <Link href="/jobs">
              <Button size="lg" className="bg-cirrus-blue hover:bg-cirrus-dark-blue">
                {t('jobs.viewAll')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">{t('about.title')}</h2>
              <p className="text-lg text-gray-600 mb-6">
                {t('about.description')}
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <div className="bg-cirrus-light-blue p-2 rounded-lg mr-4">
                    <Shield className="text-cirrus-blue h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">{t('about.values.trust')}</h4>
                    <p className="text-gray-600">{t('about.values.trustDesc')}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="bg-cirrus-light-blue p-2 rounded-lg mr-4">
                    <Heart className="text-cirrus-blue h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">{t('about.values.care')}</h4>
                    <p className="text-gray-600">{t('about.values.careDesc')}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="bg-cirrus-light-blue p-2 rounded-lg mr-4">
                    <Star className="text-cirrus-blue h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">{t('about.values.excellence')}</h4>
                    <p className="text-gray-600">{t('about.values.excellenceDesc')}</p>
                  </div>
                </div>
              </div>
              <Link href="/about">
                <Button className="bg-cirrus-blue hover:bg-cirrus-dark-blue">
                  Learn More
                </Button>
              </Link>
            </div>
            
            <div>
              <img
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=600"
                alt="Cirrus Global team members in a modern office setting"
                className="rounded-xl shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Resources & Support</h2>
            <p className="text-xl text-gray-600">Everything you need to succeed in your overseas career</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link href="/why-australia">
              <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6 text-center cursor-pointer">
                <img
                  src="https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=200"
                  alt="Sydney Opera House and harbor showcasing Australia's opportunities"
                  className="rounded-lg mb-4 w-full h-48 object-cover"
                />
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Why Work in Australia?</h3>
                <p className="text-gray-600 mb-4">Discover the benefits, lifestyle, and career opportunities that await you in Australia.</p>
                <span className="text-cirrus-blue font-medium hover:underline">Learn More →</span>
              </div>
            </Link>
            
            <Link href="/faqs">
              <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6 text-center cursor-pointer">
                <div className="bg-cirrus-light-blue p-4 rounded-lg inline-block mb-4">
                  <i className="fas fa-question-circle text-cirrus-blue text-3xl"></i>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Frequently Asked Questions</h3>
                <p className="text-gray-600 mb-4">Get answers to common questions about working overseas and the recruitment process.</p>
                <span className="text-cirrus-blue font-medium hover:underline">Learn More →</span>
              </div>
            </Link>
            
            <Link href="/success-stories">
              <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6 text-center cursor-pointer">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=200"
                  alt="Successful Filipino professional in overseas workplace setting"
                  className="rounded-lg mb-4 w-full h-48 object-cover"
                />
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Success Stories</h3>
                <p className="text-gray-600 mb-4">Read inspiring stories from our successful candidates who found their dream jobs overseas.</p>
                <span className="text-cirrus-blue font-medium hover:underline">Learn More →</span>
              </div>
            </Link>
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
