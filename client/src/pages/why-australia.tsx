import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  DollarSign, 
  Heart, 
  Globe, 
  GraduationCap, 
  Home, 
  Users, 
  Sun, 
  Shield,
  MapPin,
  Award
} from "lucide-react";
import { hubspotTrackPageView } from "@/lib/hubspot";
import { Link } from "wouter";

export default function WhyAustralia() {
  const { t } = useTranslation();

  useEffect(() => {
    hubspotTrackPageView();
  }, []);

  const benefits = [
    {
      icon: DollarSign,
      title: "High Salaries & Strong Economy",
      description: "Australia offers some of the highest wages globally, with a strong economy and excellent job security. The minimum wage is among the world's highest.",
      stats: "Average salary: AUD $80,000+ annually"
    },
    {
      icon: Heart,
      title: "Excellent Healthcare System",
      description: "Medicare provides universal healthcare coverage, ensuring quality medical care for all residents and their families.",
      stats: "Universal healthcare coverage"
    },
    {
      icon: GraduationCap,
      title: "World-Class Education",
      description: "Australia has one of the world's best education systems, with excellent schools and universities for your children's future.",
      stats: "8 universities in global top 100"
    },
    {
      icon: Sun,
      title: "Beautiful Climate & Lifestyle",
      description: "Enjoy a relaxed outdoor lifestyle with beautiful beaches, national parks, and a generally sunny climate year-round.",
      stats: "300+ days of sunshine annually"
    },
    {
      icon: Users,
      title: "Multicultural Society",
      description: "Australia is a welcoming, diverse nation where Filipinos are well-integrated and respected members of the community.",
      stats: "Over 300,000 Filipino-Australians"
    },
    {
      icon: Shield,
      title: "Safe & Stable Environment",
      description: "Australia consistently ranks as one of the world's safest countries with low crime rates and political stability.",
      stats: "Top 10 safest countries globally"
    }
  ];

  const workRights = [
    "Full working rights with proper visa sponsorship",
    "Fair work conditions protected by Australian law",
    "Superannuation (retirement savings) contributions",
    "Annual leave and sick leave entitlements",
    "Work-life balance culture",
    "Career progression opportunities"
  ];

  const pathwaySteps = [
    {
      step: "1",
      title: "Job Matching",
      description: "We match your skills with suitable employers in Australia"
    },
    {
      step: "2",
      title: "Visa Application",
      description: "Complete visa application process with our guidance"
    },
    {
      step: "3",
      title: "Pre-Departure",
      description: "Orientation and preparation for your move to Australia"
    },
    {
      step: "4",
      title: "Arrival Support",
      description: "Ongoing support to help you settle in your new home"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Why Work in Australia?</h1>
              <p className="text-xl text-blue-100 mb-8">
                Discover the incredible opportunities, lifestyle, and benefits that await you in Australia. 
                Join thousands of Filipinos who have built successful careers and happy lives Down Under.
              </p>
              <Link href="/jobs">
                <Button size="lg" className="bg-white text-cirrus-blue hover:bg-gray-100">
                  <MapPin className="mr-2 h-5 w-5" />
                  View Australian Jobs
                </Button>
              </Link>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=600"
                alt="Sydney Opera House and harbor representing Australia's opportunities"
                className="rounded-xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Key Benefits of Working in Australia</h2>
            <p className="text-xl text-gray-600">Everything you need to know about the Australian advantage</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <Card key={index} className="card-hover">
                  <CardContent className="p-6">
                    <div className="bg-cirrus-light-blue p-3 rounded-lg inline-block mb-4">
                      <IconComponent className="text-cirrus-blue h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">{benefit.title}</h3>
                    <p className="text-gray-600 mb-3">{benefit.description}</p>
                    <p className="text-sm font-semibold text-cirrus-blue">{benefit.stats}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Work Rights & Benefits */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Your Rights as a Worker</h2>
              <p className="text-lg text-gray-600 mb-6">
                Australia has strong employment laws that protect all workers, ensuring fair treatment, 
                competitive wages, and excellent working conditions.
              </p>
              <ul className="space-y-3">
                {workRights.map((right, index) => (
                  <li key={index} className="flex items-start">
                    <Shield className="text-cirrus-blue h-5 w-5 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{right}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1454391304352-2bf4678b1a7a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=600"
                alt="Professional working environment in Australia"
                className="rounded-xl shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Popular Destinations</h2>
            <p className="text-xl text-gray-600">Explore the major cities where our candidates work</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="card-hover">
              <CardContent className="p-0">
                <img
                  src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=200"
                  alt="Sydney skyline"
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2">Sydney, NSW</h3>
                  <p className="text-gray-600 text-sm">Australia's largest city, global business hub</p>
                </div>
              </CardContent>
            </Card>
            
            <Card className="card-hover">
              <CardContent className="p-0">
                <img
                  src="https://images.unsplash.com/photo-1545044846-351ba102b6d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=200"
                  alt="Melbourne cityscape"
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2">Melbourne, VIC</h3>
                  <p className="text-gray-600 text-sm">Cultural capital, excellent food and coffee scene</p>
                </div>
              </CardContent>
            </Card>
            
            <Card className="card-hover">
              <CardContent className="p-0">
                <img
                  src="https://images.unsplash.com/photo-1519409419937-c1c9f4e1b3eb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=200"
                  alt="Brisbane river and city"
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2">Brisbane, QLD</h3>
                  <p className="text-gray-600 text-sm">Sunny weather, close to Gold Coast beaches</p>
                </div>
              </CardContent>
            </Card>
            
            <Card className="card-hover">
              <CardContent className="p-0">
                <img
                  src="https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=200"
                  alt="Perth city and Swan River"
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2">Perth, WA</h3>
                  <p className="text-gray-600 text-sm">Mining hub, beautiful beaches, relaxed lifestyle</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pathway to Australia */}
      <section className="py-16 bg-cirrus-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Your Pathway to Australia</h2>
            <p className="text-xl text-blue-100">We guide you through every step of the journey</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {pathwaySteps.map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-white text-cirrus-blue rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-blue-100">{item.description}</p>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-cirrus-blue hover:bg-gray-100">
                Start Your Journey Today
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Filipino Community */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=600"
                alt="Filipino community celebration in Australia"
                className="rounded-xl shadow-lg w-full h-auto"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Join a Thriving Filipino Community</h2>
              <p className="text-lg text-gray-600 mb-6">
                Australia is home to over 300,000 Filipino-Australians who have successfully integrated 
                into Australian society while maintaining their cultural identity.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <Users className="text-cirrus-blue h-5 w-5 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Active Filipino communities in every major city</span>
                </li>
                <li className="flex items-start">
                  <Home className="text-cirrus-blue h-5 w-5 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Filipino restaurants, stores, and cultural centers</span>
                </li>
                <li className="flex items-start">
                  <Award className="text-cirrus-blue h-5 w-5 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Filipino-Australians in leadership positions across industries</span>
                </li>
                <li className="flex items-start">
                  <Globe className="text-cirrus-blue h-5 w-5 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Easy travel back to Philippines for visits</span>
                </li>
              </ul>
              <Link href="/success-stories">
                <Button className="btn-cirrus">
                  Read Success Stories
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
