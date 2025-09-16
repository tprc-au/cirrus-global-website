import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertJobSchema, insertApplicationSchema, insertNewsletterSchema, insertContactSchema } from "@shared/schema";
import { z } from "zod";

const HUBSPOT_API_KEY = process.env.HUBSPOT_API_KEY || process.env.HUBSPOT_PRIVATE_APP_TOKEN || "";
const HUBSPOT_PORTAL_ID = process.env.HUBSPOT_PORTAL_ID || "";

// HubSpot API helper functions
async function hubspotRequest(endpoint: string, options: RequestInit = {}) {
  const response = await fetch(`https://api.hubapi.com${endpoint}`, {
    ...options,
    headers: {
      'Authorization': `Bearer ${HUBSPOT_API_KEY}`,
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`HubSpot API error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

async function syncJobsFromHubSpot() {
  if (!HUBSPOT_API_KEY || !HUBSPOT_PORTAL_ID) {
    console.log('HubSpot credentials not configured. Skipping job sync. Will use sample data instead.');
    await createSampleJobs();
    return;
  }

  try {
    // Fetch jobs from HubSpot custom objects
    const hubspotJobs = await hubspotRequest('/crm/v3/objects/jobs?properties=title,company,location,country,industry,job_type,salary_range,description,requirements,is_active,is_featured,is_urgent,experience_level');
    
    for (const hubspotJob of hubspotJobs.results || []) {
      const jobData = {
        hubspotJobId: hubspotJob.id,
        title: hubspotJob.properties.title || '',
        company: hubspotJob.properties.company || '',
        location: hubspotJob.properties.location || '',
        country: hubspotJob.properties.country || '',
        industry: hubspotJob.properties.industry || '',
        jobType: hubspotJob.properties.job_type || 'full-time',
        salaryRange: hubspotJob.properties.salary_range || '',
        description: hubspotJob.properties.description || '',
        requirements: hubspotJob.properties.requirements || '',
        isActive: hubspotJob.properties.is_active === 'true',
        isFeatured: hubspotJob.properties.is_featured === 'true',
        isUrgent: hubspotJob.properties.is_urgent === 'true',
        experienceLevel: hubspotJob.properties.experience_level || '',
      };

      await storage.createJob(jobData);
    }
  } catch (error) {
    console.error('Error syncing jobs from HubSpot:', error);
    console.log('Falling back to sample jobs');
    await createSampleJobs();
  }
}

async function createSampleJobs() {
  const sampleJobs = [
    {
      title: "Heavy Diesel Mechanic",
      company: "Mining Corporation Australia",
      location: "Perth, Western Australia", 
      country: "Australia",
      industry: "Mechanical & Automotive",
      jobType: "full-time",
      salaryRange: "AUD $85,000 - $95,000",
      description: "Join our team as a Heavy Diesel Mechanic in the mining industry. Maintain and repair heavy machinery and equipment in a dynamic environment.",
      requirements: "Trade qualification in Heavy Diesel Mechanics, minimum 5 years experience, willingness to work FIFO roster.",
      isActive: true,
      isFeatured: true,
      isUrgent: false,
      experienceLevel: "mid",
      benefits: "Competitive salary, FIFO arrangement, comprehensive health insurance"
    },
    {
      title: "Executive Chef", 
      company: "Resort Hotel Group",
      location: "Gold Coast, Queensland",
      country: "Australia", 
      industry: "Hospitality & Tourism",
      jobType: "full-time",
      salaryRange: "AUD $75,000 - $85,000",
      description: "Lead our kitchen team at a prestigious resort. Create exceptional dining experiences for our international guests.",
      requirements: "Culinary degree, 8+ years experience, fine dining expertise, leadership skills.",
      isActive: true,
      isFeatured: false,
      isUrgent: true,
      experienceLevel: "senior",
      benefits: "Visa sponsorship, accommodation allowance, career development opportunities"
    },
    {
      title: "Construction Supervisor",
      company: "Building Solutions Ltd", 
      location: "Sydney, New South Wales",
      country: "Australia",
      industry: "Construction & Trades", 
      jobType: "full-time",
      salaryRange: "AUD $90,000 - $110,000",
      description: "Supervise construction projects from start to finish. Ensure quality, safety, and timely completion of residential developments.",
      requirements: "Construction management qualification, 10+ years experience, strong leadership and communication skills.",
      isActive: true,
      isFeatured: true,
      isUrgent: false,
      experienceLevel: "senior",
      benefits: "Performance bonuses, company vehicle, professional development"
    }
  ];

  for (const jobData of sampleJobs) {
    await storage.createJob(jobData);
  }
  console.log(`Created ${sampleJobs.length} sample jobs`);
}

async function submitApplicationToHubSpot(application: any, jobTitle: string) {
  if (!HUBSPOT_API_KEY || !HUBSPOT_PORTAL_ID) {
    console.log('HubSpot not configured. Application saved locally only.');
    return null;
  }

  try {
    // Create or update contact in HubSpot
    const contactData = {
      properties: {
        email: application.email,
        firstname: application.firstName,
        lastname: application.lastName,
        phone: application.phone,
        lifecyclestage: 'lead',
        lead_source: 'Job Application'
      }
    };

    const contact = await hubspotRequest('/crm/v3/objects/contacts', {
      method: 'POST',
      body: JSON.stringify(contactData),
    });

    // Submit to HubSpot form
    const formData = {
      fields: [
        { name: 'email', value: application.email },
        { name: 'firstname', value: application.firstName },
        { name: 'lastname', value: application.lastName },
        { name: 'phone', value: application.phone },
        { name: 'position_applied', value: jobTitle },
        { name: 'years_experience', value: application.yearsExperience },
        { name: 'cover_letter', value: application.coverLetter || '' },
      ],
      context: {
        pageUri: 'https://cirrusrecruitment.com.ph/jobs',
        pageName: 'Job Application'
      }
    };

    const formSubmission = await hubspotRequest(`/submissions/v3/integration/submit/${HUBSPOT_PORTAL_ID}/job-application-form`, {
      method: 'POST',
      body: JSON.stringify(formData),
    });

    return {
      contactId: contact.id,
      submissionId: formSubmission.inlineMessage
    };
  } catch (error) {
    console.error('Error submitting to HubSpot:', error);
    return null;
  }
}

async function subscribeToNewsletter(email: string) {
  try {
    const contactData = {
      properties: {
        email: email,
        lifecyclestage: 'subscriber',
        lead_source: 'Newsletter Signup'
      }
    };

    const contact = await hubspotRequest('/crm/v3/objects/contacts', {
      method: 'POST',
      body: JSON.stringify(contactData),
    });

    return contact.id;
  } catch (error) {
    console.error('Error subscribing to newsletter:', error);
    return null;
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Sync jobs from HubSpot on startup
  await syncJobsFromHubSpot();

  // Jobs endpoints
  app.get('/api/jobs', async (req, res) => {
    try {
      const { industry, country, search, featured } = req.query;
      const filters = {
        industry: industry as string,
        country: country as string,
        search: search as string,
        featured: featured === 'true'
      };
      
      const jobs = await storage.getJobs(filters);
      res.json(jobs);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch jobs' });
    }
  });

  app.get('/api/jobs/:id', async (req, res) => {
    try {
      const job = await storage.getJob(req.params.id);
      if (!job) {
        return res.status(404).json({ message: 'Job not found' });
      }
      res.json(job);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch job' });
    }
  });

  // Job applications
  app.post('/api/applications', async (req, res) => {
    try {
      const validatedData = insertApplicationSchema.parse(req.body);
      
      // Get job details for HubSpot submission
      const job = await storage.getJob(validatedData.jobId || '');
      const jobTitle = job?.title || 'Unknown Position';
      
      // Submit to HubSpot
      const hubspotResult = await submitApplicationToHubSpot(validatedData, jobTitle);
      
      // Save application locally
      const application = await storage.createApplication(validatedData);
      
      res.json(application);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: 'Invalid application data', errors: error.errors });
      }
      console.error('Application submission error:', error);
      res.status(500).json({ message: 'Failed to submit application' });
    }
  });

  // Newsletter subscription
  app.post('/api/newsletter', async (req, res) => {
    try {
      const validatedData = insertNewsletterSchema.parse(req.body);
      
      // Check if already subscribed
      const existing = await storage.getNewsletter(validatedData.email);
      if (existing) {
        return res.status(400).json({ message: 'Email already subscribed' });
      }
      
      // Subscribe to HubSpot
      const hubspotContactId = await subscribeToNewsletter(validatedData.email);
      
      // Save subscription locally
      const newsletter = await storage.createNewsletter(validatedData);
      
      res.json({ message: 'Successfully subscribed to newsletter' });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: 'Invalid email', errors: error.errors });
      }
      console.error('Newsletter subscription error:', error);
      res.status(500).json({ message: 'Failed to subscribe to newsletter' });
    }
  });

  // Contact form
  app.post('/api/contact', async (req, res) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      
      // Submit to HubSpot
      const contactData = {
        properties: {
          email: validatedData.email,
          firstname: validatedData.firstName,
          lastname: validatedData.lastName,
          phone: validatedData.phone || '',
          company: validatedData.company || '',
          message: validatedData.message,
          subject: validatedData.subject || '',
          lifecyclestage: 'lead',
          lead_source: 'Contact Form'
        }
      };

      await hubspotRequest('/crm/v3/objects/contacts', {
        method: 'POST',
        body: JSON.stringify(contactData),
      });
      
      // Save contact locally
      const contact = await storage.createContact(validatedData);
      
      res.json({ message: 'Contact form submitted successfully' });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: 'Invalid contact data', errors: error.errors });
      }
      console.error('Contact form error:', error);
      res.status(500).json({ message: 'Failed to submit contact form' });
    }
  });

  // HubSpot membership check
  app.get('/api/membership/:email', async (req, res) => {
    try {
      const { email } = req.params;
      
      // Check HubSpot membership status
      const contact = await hubspotRequest(`/crm/v3/objects/contacts/search`, {
        method: 'POST',
        body: JSON.stringify({
          filterGroups: [{
            filters: [{
              propertyName: 'email',
              operator: 'EQ',
              value: email
            }]
          }]
        }),
      });

      if (contact.results?.length > 0) {
        const contactData = contact.results[0];
        res.json({
          isCandidate: true,
          contactId: contactData.id,
          membershipStatus: contactData.properties.lifecyclestage || 'lead'
        });
      } else {
        res.json({ isCandidate: false });
      }
    } catch (error) {
      console.error('Membership check error:', error);
      res.status(500).json({ message: 'Failed to check membership status' });
    }
  });

  // Sync jobs from HubSpot
  app.post('/api/sync-jobs', async (req, res) => {
    try {
      await syncJobsFromHubSpot();
      res.json({ message: 'Jobs synced successfully' });
    } catch (error) {
      console.error('Job sync error:', error);
      res.status(500).json({ message: 'Failed to sync jobs' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
