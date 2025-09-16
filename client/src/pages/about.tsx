import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Heart, Star, Users, Globe, Award } from "lucide-react";
import { hubspotTrackPageView } from "@/lib/hubspot";
import { Link } from "wouter";

export default function About() {
  const { t } = useTranslation();

  useEffect(() => {
    hubspotTrackPageView();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-cirrus-blue text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Cirrus Global Inc</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Meet an experienced recruitment agency founded in family values, honesty, care and professionalism.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Cirrus Global Inc was founded with a simple yet powerful mission: to transform lives by connecting talented Filipinos with outstanding career opportunities overseas. We understand that moving to work in another country is one of life's biggest decisions, and we're here to guide you every step of the way.
                </p>
                <p>
                  Our team of experienced recruitment professionals has been helping Filipino workers achieve their dreams of working abroad for over a decade. We specialize in placements across Australia and New Zealand, working with trusted employers who value the skills, dedication, and work ethic that Filipino professionals bring.
                </p>
                <p>
                  What sets us apart is our commitment to personal service. We don't just find you a job – we build lasting relationships, provide ongoing support, and ensure that both our candidates and clients achieve long-term success.
                </p>
              </div>
            </div>
            
            <div>
              <img
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=600"
                alt="Cirrus Global team in modern office"
                className="rounded-xl shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">The principles that guide everything we do</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="bg-cirrus-light-blue p-4 rounded-lg inline-block mb-4">
                  <Shield className="text-cirrus-blue h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{t('about.values.trust')}</h3>
                <p className="text-gray-600 mb-2">{t('about.values.trustDesc')}</p>
                <p className="text-gray-600">
                  We are fully licensed and compliant with all POEA and DMW regulations, ensuring your safety and security throughout the recruitment process.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center">
                <div className="bg-cirrus-light-blue p-4 rounded-lg inline-block mb-4">
                  <Heart className="text-cirrus-blue h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{t('about.values.care')}</h3>
                <p className="text-gray-600 mb-2">{t('about.values.careDesc')}</p>
                <p className="text-gray-600">
                  From initial consultation to settlement overseas, we provide personalized support and guidance to ensure your success.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center">
                <div className="bg-cirrus-light-blue p-4 rounded-lg inline-block mb-4">
                  <Star className="text-cirrus-blue h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{t('about.values.excellence')}</h3>
                <p className="text-gray-600 mb-2">{t('about.values.excellenceDesc')}</p>
                <p className="text-gray-600">
                  We focus on perfect job matching, ensuring that both candidates and employers find the right fit for long-term success.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Why Choose Cirrus Global?</h2>
            <p className="text-xl text-gray-600">Here's what makes us the preferred recruitment partner</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="flex items-start">
              <div className="bg-cirrus-light-blue p-3 rounded-lg mr-4 flex-shrink-0">
                <Users className="text-cirrus-blue h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Experienced Team</h4>
                <p className="text-gray-600">Our recruitment consultants have years of experience in overseas placement and understand the unique challenges and opportunities.</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="bg-cirrus-light-blue p-3 rounded-lg mr-4 flex-shrink-0">
                <Globe className="text-cirrus-blue h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Global Network</h4>
                <p className="text-gray-600">Strong relationships with employers across Australia and New Zealand ensure access to the best opportunities.</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="bg-cirrus-light-blue p-3 rounded-lg mr-4 flex-shrink-0">
                <Award className="text-cirrus-blue h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Proven Success</h4>
                <p className="text-gray-600">Over 500 successful placements and countless satisfied candidates who have built rewarding careers overseas.</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="bg-cirrus-light-blue p-3 rounded-lg mr-4 flex-shrink-0">
                <Shield className="text-cirrus-blue h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Comprehensive Support</h4>
                <p className="text-gray-600">From visa assistance to pre-departure orientation and post-arrival support, we're with you every step of the way.</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="bg-cirrus-light-blue p-3 rounded-lg mr-4 flex-shrink-0">
                <Heart className="text-cirrus-blue h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Family Values</h4>
                <p className="text-gray-600">We treat every candidate like family, understanding the personal impact of overseas employment decisions.</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="bg-cirrus-light-blue p-3 rounded-lg mr-4 flex-shrink-0">
                <Star className="text-cirrus-blue h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Quality Focus</h4>
                <p className="text-gray-600">We prioritize quality over quantity, ensuring each placement is carefully matched for long-term success.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="py-16 bg-cirrus-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Our Commitment to You</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            We are committed to providing transparent, ethical, and professional recruitment services. 
            Your success is our success, and we're here to support you in achieving your career goals overseas.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">500+</div>
              <div className="text-blue-100">Successful Placements</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">10+</div>
              <div className="text-blue-100">Years of Experience</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">2</div>
              <div className="text-blue-100">Countries Served</div>
            </div>
          </div>
          
          <div className="mt-8">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-cirrus-blue hover:bg-gray-100">
                Get in Touch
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
