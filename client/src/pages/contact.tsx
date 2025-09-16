import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { insertContactSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle, 
  Send,
  Building,
  Globe,
  Calendar
} from "lucide-react";
import { hubspotTrackPageView } from "@/lib/hubspot";
import { Link } from "wouter";
import { z } from "zod";

const contactFormSchema = insertContactSchema.extend({
  subject: z.string().min(1, "Please select a subject")
});

export default function Contact() {
  const { t } = useTranslation();
  const { toast } = useToast();

  useEffect(() => {
    hubspotTrackPageView();
  }, []);

  const form = useForm<z.infer<typeof contactFormSchema>>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      company: "",
      subject: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: z.infer<typeof contactFormSchema>) => {
      const response = await apiRequest('POST', '/api/contact', data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Message Sent Successfully",
        description: "Thank you for contacting us. We'll get back to you within 24 hours.",
      });
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Message Failed to Send",
        description: error.message || "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: z.infer<typeof contactFormSchema>) => {
    contactMutation.mutate(data);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["+63 2 8XXX XXXX", "Manila Office"],
      description: "Call us during business hours"
    },
    {
      icon: Mail,
      title: "Email",
      details: ["jobs@cirrusrecruitment.com", "24/7 Response"],
      description: "Send us an email anytime"
    },
    {
      icon: MapPin,
      title: "Office Location",
      details: ["Manila, Philippines", "By Appointment"],
      description: "Visit us for consultation"
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Mon-Fri: 9:00 AM - 6:00 PM", "Sat: 9:00 AM - 12:00 PM"],
      description: "Philippine Standard Time"
    }
  ];

  const services = [
    {
      icon: Globe,
      title: "Job Placement Services",
      description: "Find your perfect overseas opportunity with our expert matching service",
      features: ["Skills Assessment", "Job Matching", "Application Support"]
    },
    {
      icon: Building,
      title: "Employer Services",
      description: "Connect with talented Filipino professionals for your overseas operations",
      features: ["Talent Sourcing", "Screening & Interviews", "Visa Support"]
    },
    {
      icon: MessageCircle,
      title: "Consultation Services",
      description: "Get expert advice on overseas employment and career planning",
      features: ["Career Assessment", "Market Insights", "Visa Guidance"]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Ready to start your overseas career journey? Get in touch with our experienced 
            recruitment consultants for personalized guidance and support.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => {
              const IconComponent = info.icon;
              return (
                <Card key={index} className="text-center card-hover">
                  <CardContent className="p-6">
                    <div className="bg-cirrus-light-blue p-3 rounded-lg inline-block mb-4">
                      <IconComponent className="text-cirrus-blue h-6 w-6" />
                    </div>
                    <h3 className="font-semibold text-lg text-gray-800 mb-2">{info.title}</h3>
                    <div className="space-y-1 mb-2">
                      {info.details.map((detail, i) => (
                        <p key={i} className="text-gray-700 font-medium">{detail}</p>
                      ))}
                    </div>
                    <p className="text-sm text-gray-600">{info.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form & Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl text-gray-800">Send us a Message</CardTitle>
                  <p className="text-gray-600">
                    Fill out the form below and we'll get back to you within 24 hours.
                  </p>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="firstName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>First Name *</FormLabel>
                              <FormControl>
                                <Input {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="lastName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Last Name *</FormLabel>
                              <FormControl>
                                <Input {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email Address *</FormLabel>
                              <FormControl>
                                <Input type="email" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone Number</FormLabel>
                              <FormControl>
                                <Input type="tel" {...field} value={field.value || ""} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      
                      <FormField
                        control={form.control}
                        name="company"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Company (Optional)</FormLabel>
                            <FormControl>
                              <Input {...field} value={field.value || ""} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="subject"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Subject *</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select inquiry type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="job-seeker">Job Seeker Inquiry</SelectItem>
                                <SelectItem value="employer">Employer Services</SelectItem>
                                <SelectItem value="consultation">Career Consultation</SelectItem>
                                <SelectItem value="visa-guidance">Visa Guidance</SelectItem>
                                <SelectItem value="general">General Information</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Message *</FormLabel>
                            <FormControl>
                              <Textarea 
                                {...field} 
                                rows={6}
                                placeholder="Please provide details about your inquiry..."
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <Button 
                        type="submit" 
                        className="w-full btn-cirrus"
                        disabled={contactMutation.isPending}
                      >
                        <Send className="mr-2 h-4 w-4" />
                        {contactMutation.isPending ? 'Sending...' : 'Send Message'}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>
            
            {/* Services */}
            <div>
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Services</h2>
                <p className="text-lg text-gray-600">
                  We offer comprehensive recruitment and consultation services for both 
                  job seekers and employers.
                </p>
              </div>
              
              <div className="space-y-6">
                {services.map((service, index) => {
                  const IconComponent = service.icon;
                  return (
                    <Card key={index} className="card-hover">
                      <CardContent className="p-6">
                        <div className="flex items-start">
                          <div className="bg-cirrus-light-blue p-3 rounded-lg mr-4 flex-shrink-0">
                            <IconComponent className="text-cirrus-blue h-6 w-6" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg text-gray-800 mb-2">
                              {service.title}
                            </h3>
                            <p className="text-gray-600 mb-3">{service.description}</p>
                            <ul className="space-y-1">
                              {service.features.map((feature, i) => (
                                <li key={i} className="text-sm text-gray-600 flex items-center">
                                  <div className="w-1.5 h-1.5 bg-cirrus-blue rounded-full mr-2"></div>
                                  {feature}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
              
              <Card className="mt-8 bg-cirrus-light-blue border-cirrus-blue">
                <CardContent className="p-6 text-center">
                  <Calendar className="h-8 w-8 text-cirrus-blue mx-auto mb-3" />
                  <h3 className="font-semibold text-lg text-gray-800 mb-2">
                    Schedule a Free Consultation
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Book a one-on-one consultation with our recruitment experts to discuss 
                    your career goals and opportunities.
                  </p>
                  <Button className="btn-cirrus">
                    <Calendar className="mr-2 h-4 w-4" />
                    Book Consultation
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Quick Links */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Have Questions?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Check out our frequently asked questions or explore our resources.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/faqs">
              <Button size="lg" variant="outline" className="border-cirrus-blue text-cirrus-blue hover:bg-cirrus-blue hover:text-white">
                <MessageCircle className="mr-2 h-5 w-5" />
                View FAQs
              </Button>
            </Link>
            <Link href="/why-australia">
              <Button size="lg" variant="outline" className="border-cirrus-blue text-cirrus-blue hover:bg-cirrus-blue hover:text-white">
                <Globe className="mr-2 h-5 w-5" />
                Why Australia?
              </Button>
            </Link>
            <Link href="/success-stories">
              <Button size="lg" variant="outline" className="border-cirrus-blue text-cirrus-blue hover:bg-cirrus-blue hover:text-white">
                Success Stories
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* License Information */}
      <section className="py-8 bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-300">
            Licensed by the Department of Migrant Workers (DMW) | License No: DMW-245-LB-01242024-R
          </p>
        </div>
      </section>
    </div>
  );
}
