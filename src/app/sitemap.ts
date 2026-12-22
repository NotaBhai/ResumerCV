import { MetadataRoute } from 'next';
import { sampleResumes } from '@/data/sampleResumes';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.resumer.cv';
  const now = new Date();

  // Core static pages (priority 1.0 home, 0.9 for core tools)
  const corePages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/free-resume-builder`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/free-ats-scanner`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/roast-my-resume`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/ats-friendly-resume-templates`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
  ];

  // Trust, informational & legal pages required for search & AdSense compliance
  const trustAndLegalPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/privacy-policy`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/terms-of-service`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/cookie-policy`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/disclaimer`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
  ];

  // Dynamic role template pages
  const templatePages: MetadataRoute.Sitemap = sampleResumes.map((resume) => ({
    url: `${baseUrl}/ats-friendly-resume-templates/${resume.id}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...corePages, ...templatePages, ...trustAndLegalPages];
}
