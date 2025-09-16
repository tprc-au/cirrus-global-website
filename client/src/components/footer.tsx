import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { NewsletterSignup } from "./newsletter-signup";

export function Footer() {
  const { t } = useTranslation();

  return (
    <>
      <NewsletterSignup />
      <footer className="bg-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div>
              <img 
                src="https://lirp.cdn-website.com/8b62365d/dms3rep/multi/opt/CIrrus-Logo-01-1920w.png" 
                alt="Cirrus Global Inc Logo" 
                className="h-8 w-auto mb-4 brightness-0 invert"
              />
              <p className="text-gray-300 mb-4">
                {t('footer.description')}
              </p>
              <div className="text-sm text-gray-400">
                {t('footer.license')}
              </div>
            </div>

            {/* For Candidates */}
            <div>
              <h4 className="text-lg font-semibold mb-4">{t('footer.candidates')}</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/jobs" className="text-gray-300 hover:text-white transition-colors">
                    {t('footer.findJobs')}
                  </Link>
                </li>
                <li>
                  <Link href="/candidate-portal" className="text-gray-300 hover:text-white transition-colors">
                    {t('footer.candidatePortal')}
                  </Link>
                </li>
                <li>
                  <Link href="/why-australia" className="text-gray-300 hover:text-white transition-colors">
                    {t('footer.resources')}
                  </Link>
                </li>
                <li>
                  <Link href="/success-stories" className="text-gray-300 hover:text-white transition-colors">
                    {t('footer.successStories')}
                  </Link>
                </li>
              </ul>
            </div>

            {/* For Employers */}
            <div>
              <h4 className="text-lg font-semibold mb-4">{t('footer.employers')}</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/hire-talent" className="text-gray-300 hover:text-white transition-colors">
                    {t('footer.hireTalent')}
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
                    {t('footer.about')}
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-gray-300 hover:text-white transition-colors">
                    {t('footer.contact')}
                  </Link>
                </li>
                <li>
                  <Link href="/news" className="text-gray-300 hover:text-white transition-colors">
                    {t('footer.news')}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-4">{t('footer.contactInfo')}</h4>
              <div className="space-y-2 text-gray-300">
                <div className="flex items-center">
                  <i className="fas fa-envelope w-5 mr-2"></i>
                  <span>{t('footer.email')}</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-phone w-5 mr-2"></i>
                  <span>{t('footer.phone')}</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-map-marker-alt w-5 mr-2"></i>
                  <span>{t('footer.address')}</span>
                </div>
              </div>

              {/* Social Media */}
              <div className="flex space-x-4 mt-4">
                <a href="https://www.facebook.com/CirrusGlobalInc/" className="text-gray-300 hover:text-white transition-colors">
                  <i className="fab fa-facebook text-xl"></i>
                </a>
                <a href="https://www.linkedin.com/company/cirrus-global-inc-recruitment/" className="text-gray-300 hover:text-white transition-colors">
                  <i className="fab fa-linkedin text-xl"></i>
                </a>
                <a href="https://www.instagram.com/cirrus_global/" className="text-gray-300 hover:text-white transition-colors">
                  <i className="fab fa-instagram text-xl"></i>
                </a>
                <a href="https://www.youtube.com/channel/UCaPhed3TReWe1B_9Z2HJ_2w" className="text-gray-300 hover:text-white transition-colors">
                  <i className="fab fa-youtube text-xl"></i>
                </a>
              </div>
            </div>
          </div>

          <hr className="border-gray-700 my-8" />

          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm">
              {t('footer.copyright')}
            </div>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">
                {t('footer.privacy')}
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">
                {t('footer.terms')}
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
