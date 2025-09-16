import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      navigation: {
        home: 'Home',
        jobs: 'Find Jobs',
        about: 'About',
        resources: 'Resources',
        contact: 'Contact',
        candidatePortal: 'Candidate Portal'
      },
      hero: {
        title: 'Welcome to your no.1 overseas recruitment agency in the Philippines.',
        subtitle: 'We transform lives by connecting great talent with great job opportunities.'
      },
      search: {
        position: 'Position',
        industry: 'Industry',
        location: 'Location',
        searchJobs: 'Search Jobs',
        allIndustries: 'All Industries',
        allCountries: 'All Countries'
      },
      cta: {
        findJob: 'Find a Job Overseas',
        hireTalent: 'Hire Talent'
      },
      stats: {
        activeJobs: 'Active Jobs',
        placements: 'Successful Placements',
        countries: 'Countries',
        experience: 'Years Experience'
      },
      about: {
        title: 'Who we are?',
        description: 'Meet an experienced recruitment agency founded in family values, honesty, care and professionalism.',
        values: {
          trust: 'Trusted & Reliable',
          trustDesc: 'Licensed by POEA and DMW',
          care: 'Personal Care',
          careDesc: 'We support you throughout your journey',
          excellence: 'Excellence',
          excellenceDesc: 'Quality placements that last'
        }
      },
      jobs: {
        title: 'Recently Posted Jobs',
        subtitle: 'Discover your next career opportunity',
        viewAll: 'View All Jobs',
        applyNow: 'Apply Now',
        salaryRange: 'Salary Range',
        jobType: 'Job Type',
        experience: 'Experience Level'
      },
      application: {
        title: 'Apply for Position',
        firstName: 'First Name',
        lastName: 'Last Name',
        email: 'Email Address',
        phone: 'Phone Number',
        position: 'Position Applied For',
        experience: 'Years of Experience',
        cv: 'Upload Resume/CV',
        coverLetter: 'Cover Letter',
        consent: 'I consent to the processing of my personal data for recruitment purposes',
        submit: 'Submit Application',
        cancel: 'Cancel'
      },
      newsletter: {
        title: 'Stay Updated with New Opportunities',
        subtitle: 'Be the first to know about new job openings and recruitment updates',
        placeholder: 'Enter your email address',
        subscribe: 'Subscribe'
      },
      footer: {
        description: 'Your trusted partner for overseas employment opportunities in Australia and New Zealand.',
        candidates: 'For Candidates',
        employers: 'For Employers',
        contactInfo: 'Contact Information',
        findJobs: 'Find Jobs',
        candidatePortal: 'Candidate Portal',
        resources: 'Resources',
        successStories: 'Success Stories',
        hireTalent: 'Hire Talent',
        about: 'About Us',
        contact: 'Contact',
        news: 'News',
        email: 'jobs@cirrusrecruitment.com',
        phone: '+63 2 8XXX XXXX',
        address: 'Philippines',
        copyright: '© Cirrus Global 2024. All rights reserved.',
        privacy: 'Privacy Policy',
        terms: 'Terms & Conditions',
        license: 'DMW-245-LB-01242024-R'
      }
    }
  },
  tl: {
    translation: {
      navigation: {
        home: 'Tahanan',
        jobs: 'Maghanap ng Trabaho',
        about: 'Tungkol sa Amin',
        resources: 'Mga Mapagkukunan',
        contact: 'Makipag-ugnayan',
        candidatePortal: 'Candidate Portal'
      },
      hero: {
        title: 'Maligayang pagdating sa inyong no.1 overseas recruitment agency sa Pilipinas.',
        subtitle: 'Binabago namin ang buhay sa pamamagitan ng pagkonekta ng mahusay na talento sa magagandang oportunidad sa trabaho.'
      },
      search: {
        position: 'Posisyon',
        industry: 'Industriya',
        location: 'Lokasyon',
        searchJobs: 'Maghanap ng Trabaho',
        allIndustries: 'Lahat ng Industriya',
        allCountries: 'Lahat ng Bansa'
      },
      cta: {
        findJob: 'Maghanap ng Trabaho sa Ibang Bansa',
        hireTalent: 'Mag-hire ng Talento'
      },
      stats: {
        activeJobs: 'Aktibong Trabaho',
        placements: 'Matagumpay na Pagkakalagay',
        countries: 'Mga Bansa',
        experience: 'Taong Karanasan'
      },
      about: {
        title: 'Sino kami?',
        description: 'Makilala ang isang karanasang recruitment agency na naitatag sa mga pamilyang pagpapahalaga, katapatan, pag-aalaga at propesyonalismo.',
        values: {
          trust: 'Mapagkakatiwalaan',
          trustDesc: 'May lisensya ng POEA at DMW',
          care: 'Personal na Pag-aalaga',
          careDesc: 'Sinusuportahan ka namin sa buong paglalakbay mo',
          excellence: 'Kahusayan',
          excellenceDesc: 'Mga kalidad na pagkakalagay na tumatagal'
        }
      },
      jobs: {
        title: 'Mga Bagong Nai-post na Trabaho',
        subtitle: 'Tuklasin ang inyong susunod na career opportunity',
        viewAll: 'Tingnan Lahat ng Trabaho',
        applyNow: 'Mag-apply Ngayon',
        salaryRange: 'Saklaw ng Sahod',
        jobType: 'Uri ng Trabaho',
        experience: 'Antas ng Karanasan'
      },
      application: {
        title: 'Mag-apply para sa Posisyon',
        firstName: 'Unang Pangalan',
        lastName: 'Apelyido',
        email: 'Email Address',
        phone: 'Numero ng Telepono',
        position: 'Posisyong Ina-apply',
        experience: 'Taon ng Karanasan',
        cv: 'I-upload ang Resume/CV',
        coverLetter: 'Cover Letter',
        consent: 'Sumasang-ayon ako sa pagpoproseso ng aking personal na data para sa layuning recruitment',
        submit: 'Isumite ang Application',
        cancel: 'Kanselahin'
      },
      newsletter: {
        title: 'Manatiling Updated sa mga Bagong Oportunidad',
        subtitle: 'Maging una sa pagkakaalam tungkol sa mga bagong job opening at recruitment updates',
        placeholder: 'Ilagay ang inyong email address',
        subscribe: 'Mag-subscribe'
      },
      footer: {
        description: 'Ang inyong mapagkakatiwalaang kasosyo para sa mga oportunidad sa trabaho sa ibang bansa sa Australia at New Zealand.',
        candidates: 'Para sa mga Kandidato',
        employers: 'Para sa mga Employer',
        contactInfo: 'Impormasyon sa Pakikipag-ugnayan',
        findJobs: 'Maghanap ng Trabaho',
        candidatePortal: 'Candidate Portal',
        resources: 'Mga Mapagkukunan',
        successStories: 'Mga Success Stories',
        hireTalent: 'Mag-hire ng Talento',
        about: 'Tungkol sa Amin',
        contact: 'Makipag-ugnayan',
        news: 'Balita',
        email: 'jobs@cirrusrecruitment.com',
        phone: '+63 2 8XXX XXXX',
        address: 'Pilipinas',
        copyright: '© Cirrus Global 2024. Lahat ng karapatan ay nakalaan.',
        privacy: 'Privacy Policy',
        terms: 'Mga Tuntunin at Kondisyon',
        license: 'DMW-245-LB-01242024-R'
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
