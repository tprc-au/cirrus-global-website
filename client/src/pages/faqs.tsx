import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageCircle, Phone, Mail } from "lucide-react";
import { hubspotTrackPageView } from "@/lib/hubspot";
import { Link } from "wouter";

export default function FAQs() {
  const { t } = useTranslation();

  useEffect(() => {
    hubspotTrackPageView();
  }, []);

  const faqCategories = [
    {
      category: "General Questions",
      faqs: [
        {
          question: "What is Cirrus Global Inc?",
          answer: "Cirrus Global Inc is a licensed overseas recruitment agency based in the Philippines, specializing in connecting talented Filipino workers with employment opportunities in Australia and New Zealand. We are fully licensed by the Department of Migrant Workers (DMW) with license number DMW-245-LB-01242024-R."
        },
        {
          question: "Is Cirrus Global a legitimate recruitment agency?",
          answer: "Yes, we are fully licensed and regulated by the Philippine Department of Migrant Workers (DMW) and comply with all Philippine overseas employment laws. Our license number is DMW-245-LB-01242024-R, which you can verify with the DMW."
        },
        {
          question: "What industries do you specialize in?",
          answer: "We specialize in multiple industries including hospitality (chefs, hotel staff), mechanical and automotive (mechanics, technicians), professional services (managers, specialists), and trades (construction workers, electricians, plumbers). We match candidates based on their skills and experience."
        },
        {
          question: "Do you charge fees to job seekers?",
          answer: "We operate ethically and transparently. Any fees charged are clearly disclosed upfront and comply with Philippine regulations. We never charge hidden fees or ask for payments before securing employment."
        }
      ]
    },
    {
      category: "Application Process",
      faqs: [
        {
          question: "How do I apply for jobs through Cirrus Global?",
          answer: "You can apply through our website by browsing available positions and submitting your application online. Alternatively, visit our office for a consultation. We'll assess your qualifications and match you with suitable opportunities."
        },
        {
          question: "What documents do I need to prepare?",
          answer: "Typically, you'll need: updated CV/resume, passport, educational certificates, work experience certificates, professional licenses (if applicable), medical certificates, police clearance, and other documents specific to your target country and position."
        },
        {
          question: "How long does the recruitment process take?",
          answer: "The timeline varies depending on the position and visa requirements. Generally, it takes 3-6 months from application to deployment. We keep you informed throughout the process and provide regular updates on your application status."
        },
        {
          question: "Can I apply for multiple positions?",
          answer: "Yes, you can apply for multiple positions that match your qualifications and interests. We'll help identify the opportunities that best align with your career goals and increase your chances of successful placement."
        }
      ]
    },
    {
      category: "Working in Australia",
      faqs: [
        {
          question: "What types of visas are available for Filipino workers?",
          answer: "Common visa types include Temporary Skill Shortage (TSS) visa, Employer Nomination Scheme (ENS), Regional Sponsored Migration Scheme (RSMS), and Working Holiday visas. The appropriate visa depends on your skills, age, and the specific job opportunity."
        },
        {
          question: "Do I need to speak perfect English?",
          answer: "While fluent English is beneficial, requirements vary by position. Many employers value Filipino workers for their strong work ethic and adaptability. We provide language support and training to help improve your English skills if needed."
        },
        {
          question: "What are the typical salary ranges in Australia?",
          answer: "Salaries vary by industry and location, but Australia offers competitive wages. For example: trades workers (AUD $60,000-$90,000), hospitality (AUD $50,000-$70,000), professionals (AUD $70,000-$120,000+). All positions include superannuation and other benefits."
        },
        {
          question: "Can I bring my family to Australia?",
          answer: "Yes, many visa types allow you to include your spouse and dependent children. Family members can also work and study in Australia. We provide guidance on family migration requirements and support throughout the process."
        }
      ]
    },
    {
      category: "Living in Australia",
      faqs: [
        {
          question: "What support do you provide after I arrive in Australia?",
          answer: "We provide comprehensive post-arrival support including airport pickup, initial accommodation assistance, bank account setup, tax file number application, orientation to Australian workplace culture, and ongoing support during your settling-in period."
        },
        {
          question: "How expensive is living in Australia?",
          answer: "While Australia has a higher cost of living than the Philippines, salaries are proportionally higher. Major expenses include rent (AUD $200-500/week), food (AUD $80-150/week), and transport (AUD $30-50/week). Most of our candidates find they can save money while enjoying a better lifestyle."
        },
        {
          question: "Is healthcare available for overseas workers?",
          answer: "Yes, Australia has excellent healthcare. Temporary residents have access to basic healthcare services, and permanent residents are covered by Medicare (universal healthcare). We help you understand and access appropriate healthcare options."
        },
        {
          question: "How can I stay connected with family in the Philippines?",
          answer: "Australia has excellent internet and phone connectivity. Video calls, messaging apps, and social media make it easy to stay in touch. Flight connections to the Philippines are regular, and many workers visit home annually."
        }
      ]
    },
    {
      category: "Legal and Compliance",
      faqs: [
        {
          question: "What are my rights as a worker in Australia?",
          answer: "Australia has strong employment laws protecting all workers including minimum wage, maximum working hours, overtime pay, annual leave, sick leave, and workplace safety. All workers are covered by Fair Work Australia regulations regardless of visa status."
        },
        {
          question: "What if I have problems with my employer?",
          answer: "We maintain ongoing relationships with our partner employers and provide continued support. If issues arise, we work to resolve them quickly. Australia also has strong worker protection agencies like Fair Work Australia that can assist."
        },
        {
          question: "Can I change employers in Australia?",
          answer: "This depends on your visa type. Some visas are tied to specific employers, while others allow more flexibility. We'll explain your options and help with any necessary visa variations or transfers if permitted."
        },
        {
          question: "What happens if I want to return to the Philippines?",
          answer: "You can return anytime, though visa conditions may affect re-entry. We help with exit procedures and can assist if you want to pursue future opportunities. Many workers successfully return and later come back to Australia for additional contracts."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Frequently Asked Questions</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Get answers to common questions about working overseas and our recruitment process.
            Can't find what you're looking for? Contact us directly.
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {faqCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-12">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">{category.category}</h2>
              <Accordion type="single" collapsible className="space-y-4">
                {category.faqs.map((faq, faqIndex) => (
                  <AccordionItem 
                    key={faqIndex} 
                    value={`${categoryIndex}-${faqIndex}`}
                    className="bg-white rounded-lg shadow-sm border"
                  >
                    <AccordionTrigger className="px-6 py-4 text-left font-semibold text-gray-800 hover:text-cirrus-blue">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-4 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </section>

      {/* Contact for More Questions */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8 text-center">
              <MessageCircle className="h-12 w-12 text-cirrus-blue mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Still have questions?</h2>
              <p className="text-gray-600 mb-6">
                Our experienced recruitment consultants are here to help. Contact us for personalized answers 
                to your specific questions about working overseas.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="flex items-center justify-center space-x-2 text-gray-600">
                  <Phone className="h-5 w-5" />
                  <span>+63 2 8XXX XXXX</span>
                </div>
                <div className="flex items-center justify-center space-x-2 text-gray-600">
                  <Mail className="h-5 w-5" />
                  <span>jobs@cirrusrecruitment.com</span>
                </div>
                <div className="flex items-center justify-center space-x-2 text-gray-600">
                  <MessageCircle className="h-5 w-5" />
                  <span>Live Chat Available</span>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <Button size="lg" className="btn-cirrus">
                    Contact Us
                  </Button>
                </Link>
                <Link href="/jobs">
                  <Button size="lg" variant="outline">
                    Browse Jobs
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Quick Tips */}
      <section className="py-16 bg-cirrus-light-blue">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Quick Tips for Success</h2>
            <p className="text-xl text-gray-600">Essential advice for your overseas employment journey</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="bg-cirrus-blue text-white rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  1
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Prepare Documents Early</h3>
                <p className="text-gray-600 text-sm">Start gathering required documents as soon as possible to avoid delays.</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center">
                <div className="bg-cirrus-blue text-white rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  2
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Improve Your English</h3>
                <p className="text-gray-600 text-sm">Strong English skills increase your job opportunities and success abroad.</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center">
                <div className="bg-cirrus-blue text-white rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  3
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Research Your Destination</h3>
                <p className="text-gray-600 text-sm">Learn about the culture, weather, and lifestyle of your target country.</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center">
                <div className="bg-cirrus-blue text-white rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  4
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Stay Patient & Positive</h3>
                <p className="text-gray-600 text-sm">The process takes time, but the rewards of working overseas are worth it.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
