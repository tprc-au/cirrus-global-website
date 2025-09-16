import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Quote, Star, MapPin, Briefcase } from "lucide-react";
import { hubspotTrackPageView } from "@/lib/hubspot";
import { Link } from "wouter";

export default function SuccessStories() {
  const { t } = useTranslation();

  useEffect(() => {
    hubspotTrackPageView();
  }, []);

  const videoTestimonials = [
    {
      id: "christopher-bailon",
      name: "Christopher Bailon",
      position: "HD Mechanic",
      location: "Western Australia",
      thumbnail: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400",
      quote: "The opportunities in Australia are endless!",
      description: "Christopher shares his journey from the Philippines to becoming a successful heavy diesel mechanic in Australia's mining industry."
    },
    {
      id: "charlee-alaba",
      name: "Charlee Jay Alaba",
      position: "Motor Mechanic",
      location: "Queensland",
      thumbnail: "https://images.unsplash.com/photo-1559386484-97dfc0e15539?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400",
      quote: "Cirrus helped me find my dream job in Australia.",
      description: "Follow Charlee's journey from automotive mechanic in the Philippines to a thriving career in Australian automotive industry."
    },
    {
      id: "more-opportunities",
      name: "Various Success Stories",
      position: "Multiple Positions",
      location: "Australia & New Zealand",
      thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400",
      quote: "Discover more inspiring success stories.",
      description: "Watch compilation of success stories from various Filipino professionals who found their dream careers through Cirrus Global."
    }
  ];

  const writtenTestimonials = [
    {
      name: "Maria Rodriguez",
      position: "Hotel Manager",
      location: "Queensland, Australia",
      company: "5-Star Resort",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b2b9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&h=150",
      quote: "Cirrus Global made my dream of working in Australia a reality. Their professional team guided me through every step of the process. Now I'm managing a beautiful resort in Queensland and my family has joined me. The work-life balance here is incredible!",
      yearDeployed: "2022",
      salary: "AUD $85,000",
      rating: 5
    },
    {
      name: "Juan Santos",
      position: "Electrical Technician",
      location: "Perth, Australia",
      company: "Mining Corporation",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&h=150",
      quote: "The team at Cirrus was incredibly supportive throughout my journey. They helped me prepare for interviews and provided all the necessary guidance. I'm now working in Perth's mining industry and loving every moment! The salary is amazing and I'm saving so much.",
      yearDeployed: "2023",
      salary: "AUD $95,000",
      rating: 5
    },
    {
      name: "Anna Patricia Cruz",
      position: "Registered Nurse",
      location: "Melbourne, Australia",
      company: "Private Hospital",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&h=150",
      quote: "Moving to Australia as a nurse was the best decision I ever made. Cirrus Global handled everything professionally and I felt supported every step of the way. The healthcare system here is amazing, and my career has flourished beyond my expectations.",
      yearDeployed: "2021",
      salary: "AUD $78,000",
      rating: 5
    },
    {
      name: "Roberto Martinez",
      position: "Executive Chef",
      location: "Sydney, Australia",
      company: "Fine Dining Restaurant",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&h=150",
      quote: "From a small restaurant in Manila to a high-end establishment in Sydney - Cirrus Global made it possible. The culinary scene here is incredible and I've learned so much. My family and I are now permanent residents and couldn't be happier.",
      yearDeployed: "2020",
      salary: "AUD $88,000",
      rating: 5
    },
    {
      name: "Michelle Gonzales",
      position: "Construction Project Manager",
      location: "Brisbane, Australia",
      company: "Construction Group",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&h=150",
      quote: "As a female in construction, I was worried about opportunities abroad. Cirrus Global found me the perfect role where I'm valued and respected. I'm now managing major projects in Brisbane and earning more than I ever imagined possible.",
      yearDeployed: "2023",
      salary: "AUD $105,000",
      rating: 5
    },
    {
      name: "David Reyes",
      position: "IT Specialist",
      location: "Auckland, New Zealand",
      company: "Tech Company",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=150&h=150",
      quote: "New Zealand's tech scene is booming and Cirrus Global connected me with an innovative company in Auckland. The work culture here prioritizes innovation and work-life balance. I've grown professionally and personally since moving here.",
      yearDeployed: "2022",
      salary: "NZD $85,000",
      rating: 5
    }
  ];

  const industries = [
    {
      name: "Healthcare",
      count: 45,
      icon: "🏥",
      description: "Nurses, doctors, healthcare assistants"
    },
    {
      name: "Hospitality",
      count: 89,
      icon: "🏨",
      description: "Chefs, hotel managers, restaurant staff"
    },
    {
      name: "Construction",
      count: 67,
      icon: "🏗️",
      description: "Project managers, tradespeople, supervisors"
    },
    {
      name: "Mining & Resources",
      count: 34,
      icon: "⛏️",
      description: "Heavy diesel mechanics, operators, engineers"
    },
    {
      name: "Professional Services",
      count: 56,
      icon: "💼",
      description: "Accountants, IT specialists, consultants"
    },
    {
      name: "Manufacturing",
      count: 23,
      icon: "🏭",
      description: "Production managers, quality controllers, technicians"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Success Stories</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
            Real stories from Filipino professionals who transformed their careers and lives 
            by working overseas through Cirrus Global.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/jobs">
              <Button size="lg" className="bg-white text-cirrus-blue hover:bg-gray-100">
                Start Your Journey
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-cirrus-blue">
                Talk to a Consultant
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Success Statistics */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-cirrus-blue mb-2">500+</div>
              <div className="text-gray-600">Successful Placements</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-cirrus-blue mb-2">95%</div>
              <div className="text-gray-600">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-cirrus-blue mb-2">10+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-cirrus-blue mb-2">2</div>
              <div className="text-gray-600">Countries Served</div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Video Testimonials</h2>
            <p className="text-xl text-gray-600">Hear directly from our successful candidates</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {videoTestimonials.map((video) => (
              <Card key={video.id} className="card-hover">
                <CardContent className="p-0">
                  <div className="relative">
                    <img
                      src={video.thumbnail}
                      alt={`${video.name} - ${video.position}`}
                      className="w-full h-64 object-cover rounded-t-lg"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                      <Button 
                        size="lg" 
                        className="bg-white bg-opacity-90 text-cirrus-blue hover:bg-opacity-100 rounded-full p-4"
                      >
                        <Play className="h-6 w-6" />
                      </Button>
                    </div>
                    <Badge className="absolute top-4 left-4 bg-cirrus-blue">Video Story</Badge>
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-lg mb-2">{video.name}</h3>
                    <div className="flex items-center text-sm text-gray-600 mb-2">
                      <Briefcase className="h-4 w-4 mr-1" />
                      <span className="mr-3">{video.position}</span>
                      <MapPin className="h-4 w-4 mr-1" />
                      <span>{video.location}</span>
                    </div>
                    <p className="text-gray-700 italic mb-3">"{video.quote}"</p>
                    <p className="text-sm text-gray-600">{video.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Written Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Client Testimonials</h2>
            <p className="text-xl text-gray-600">Read detailed experiences from our successful placements</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {writtenTestimonials.map((testimonial, index) => (
              <Card key={index} className="card-hover">
                <CardContent className="p-6">
                  <div className="flex items-start mb-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover mr-4"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-gray-800">{testimonial.name}</h3>
                      <p className="text-cirrus-blue font-medium">{testimonial.position}</p>
                      <div className="flex items-center text-sm text-gray-600 mt-1">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span>{testimonial.location}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex text-yellow-400 mb-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                      <p className="text-xs text-gray-500">Deployed {testimonial.yearDeployed}</p>
                    </div>
                  </div>
                  
                  <Quote className="text-cirrus-blue h-6 w-6 mb-2" />
                  <p className="text-gray-700 italic mb-4">{testimonial.quote}</p>
                  
                  <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                    <div>
                      <span className="text-sm text-gray-500">Company: </span>
                      <span className="font-medium">{testimonial.company}</span>
                    </div>
                    <Badge variant="outline" className="text-green-700 border-green-700">
                      {testimonial.salary}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Success Across Industries</h2>
            <p className="text-xl text-gray-600">Our successful placements span multiple sectors</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry, index) => (
              <Card key={index} className="text-center card-hover">
                <CardContent className="p-6">
                  <div className="text-4xl mb-3">{industry.icon}</div>
                  <h3 className="font-semibold text-lg text-gray-800 mb-2">{industry.name}</h3>
                  <p className="text-sm text-gray-600 mb-3">{industry.description}</p>
                  <Badge variant="secondary" className="bg-cirrus-blue text-white">
                    {industry.count} Successful Placements
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-cirrus-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Write Your Success Story?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Join hundreds of successful Filipino professionals who have transformed their careers 
            through overseas employment. Your journey to success starts here.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/jobs">
              <Button size="lg" className="bg-white text-cirrus-blue hover:bg-gray-100">
                <Briefcase className="mr-2 h-5 w-5" />
                Browse Available Jobs
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-cirrus-blue">
                Schedule a Consultation
              </Button>
            </Link>
          </div>
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-2xl font-bold mb-2">Free Consultation</div>
              <div className="text-blue-100">No obligation career assessment</div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-2">Proven Track Record</div>
              <div className="text-blue-100">500+ successful placements</div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-2">End-to-End Support</div>
              <div className="text-blue-100">From application to settlement</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
