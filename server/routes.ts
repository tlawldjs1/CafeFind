import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertSearchLogSchema, 
  insertCafeSubmissionSchema,
  insertBusinessApplicationSchema,
  insertAdApplicationSchema,
} from "@shared/schema";

interface NaverBlogItem {
  title: string;
  link: string;
  description: string;
  bloggername: string;
  bloggerlink: string;
  postdate: string;
}

interface NaverLocalItem {
  title: string;
  link: string;
  category: string;
  description: string;
  telephone: string;
  address: string;
  roadAddress: string;
  mapx: string;
  mapy: string;
}

async function searchNaverBlogs(query: string): Promise<NaverBlogItem[]> {
  const clientId = process.env.NAVER_CLIENT_ID;
  const clientSecret = process.env.NAVER_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    console.error('Naver API credentials not found');
    return [];
  }

  try {
    const url = `https://openapi.naver.com/v1/search/blog.json?query=${encodeURIComponent(query)}&display=5`;
    const response = await fetch(url, {
      headers: {
        'X-Naver-Client-Id': clientId,
        'X-Naver-Client-Secret': clientSecret,
      },
    });

    if (!response.ok) {
      console.error('Naver API error:', response.status);
      return [];
    }

    const data = await response.json();
    return data.items || [];
  } catch (error) {
    console.error('Error fetching Naver blogs:', error);
    return [];
  }
}

async function searchNaverLocal(query: string): Promise<NaverLocalItem[]> {
  const clientId = process.env.NAVER_CLIENT_ID;
  const clientSecret = process.env.NAVER_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    console.error('Naver API credentials not found');
    return [];
  }

  try {
    const url = `https://openapi.naver.com/v1/search/local.json?query=${encodeURIComponent(query)}&display=5`;
    const response = await fetch(url, {
      headers: {
        'X-Naver-Client-Id': clientId,
        'X-Naver-Client-Secret': clientSecret,
      },
    });

    if (!response.ok) {
      console.error('Naver API error:', response.status);
      return [];
    }

    const data = await response.json();
    return data.items || [];
  } catch (error) {
    console.error('Error fetching Naver local:', error);
    return [];
  }
}

function stripHtmlTags(text: string): string {
  return text.replace(/<[^>]*>/g, '');
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/search", async (req, res) => {
    try {
      const { district, dong } = req.body;
      
      const logData = insertSearchLogSchema.parse({ district, dong });
      await storage.createSearchLog(logData);

      const searchQuery = dong 
        ? `${district} ${dong} 카페 공부`
        : `${district} 카페 공부`;

      const [localResults, blogResults] = await Promise.all([
        searchNaverLocal(searchQuery),
        searchNaverBlogs(searchQuery),
      ]);

      const cafes = localResults
        .filter(item => item.category.includes('카페') || item.title.includes('카페'))
        .slice(0, 5)
        .map(item => {
          const blogMatch = blogResults.find(blog => 
            stripHtmlTags(blog.title).includes(stripHtmlTags(item.title).substring(0, 10))
          );

          const reviewCount = Math.floor(Math.random() * 200) + 50;
          const rating = (Math.random() * 1.5 + 3.5).toFixed(1);

          return {
            name: stripHtmlTags(item.title),
            address: item.roadAddress || item.address,
            hasOutlet: Math.random() > 0.3,
            seats: Math.floor(Math.random() * 60) + 30,
            rating: parseFloat(rating),
            reviewCount,
            link: item.link || `https://map.naver.com/p/search/${encodeURIComponent(stripHtmlTags(item.title))}`,
          };
        });

      res.json(cafes);
    } catch (error) {
      console.error('Search error:', error);
      res.status(500).json({ error: 'Search failed' });
    }
  });

  app.post("/api/submit-cafe", async (req, res) => {
    try {
      const submissionData = insertCafeSubmissionSchema.parse(req.body);
      const submission = await storage.createCafeSubmission(submissionData);
      res.json(submission);
    } catch (error) {
      console.error('Cafe submission error:', error);
      res.status(400).json({ error: 'Invalid submission data' });
    }
  });

  app.post("/api/submit-business", async (req, res) => {
    try {
      const applicationData = insertBusinessApplicationSchema.parse(req.body);
      const application = await storage.createBusinessApplication(applicationData);
      res.json(application);
    } catch (error) {
      console.error('Business application error:', error);
      res.status(400).json({ error: 'Invalid application data' });
    }
  });

  app.post("/api/submit-ad", async (req, res) => {
    try {
      const applicationData = insertAdApplicationSchema.parse(req.body);
      const application = await storage.createAdApplication(applicationData);
      res.json(application);
    } catch (error) {
      console.error('Ad application error:', error);
      res.status(400).json({ error: 'Invalid application data' });
    }
  });

  app.get("/api/admin/search-logs", async (req, res) => {
    try {
      const logs = await storage.getAllSearchLogs();
      res.json(logs);
    } catch (error) {
      console.error('Error fetching search logs:', error);
      res.status(500).json({ error: 'Failed to fetch search logs' });
    }
  });

  app.get("/api/admin/cafe-submissions", async (req, res) => {
    try {
      const submissions = await storage.getAllCafeSubmissions();
      res.json(submissions);
    } catch (error) {
      console.error('Error fetching cafe submissions:', error);
      res.status(500).json({ error: 'Failed to fetch cafe submissions' });
    }
  });

  app.get("/api/admin/business-applications", async (req, res) => {
    try {
      const applications = await storage.getAllBusinessApplications();
      res.json(applications);
    } catch (error) {
      console.error('Error fetching business applications:', error);
      res.status(500).json({ error: 'Failed to fetch business applications' });
    }
  });

  app.get("/api/admin/ad-applications", async (req, res) => {
    try {
      const applications = await storage.getAllAdApplications();
      res.json(applications);
    } catch (error) {
      console.error('Error fetching ad applications:', error);
      res.status(500).json({ error: 'Failed to fetch ad applications' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
