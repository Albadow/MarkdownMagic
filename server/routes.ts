import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import axios from "axios";
import * as cheerio from "cheerio";
import TurndownService from "turndown";
import { z } from "zod";

const convertUrlSchema = z.object({
  url: z.string().url("Invalid URL format"),
});

export async function registerRoutes(app: Express): Promise<Server> {
  // URL to Markdown conversion endpoint
  app.post("/api/convert", async (req, res) => {
    try {
      const { url } = convertUrlSchema.parse(req.body);
      
      // Fetch the webpage
      const response = await axios.get(url, {
        timeout: 10000,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
      });
      
      if (!response.data) {
        return res.status(400).json({ error: "No content found at the provided URL" });
      }

      // Parse HTML and extract main content
      const $ = cheerio.load(response.data);
      
      // Remove unwanted elements
      $('script, style, nav, header, footer, aside, .ads, .advertisement, .sidebar, .menu, .navigation, .social-share, .comments').remove();
      
      // Try to find the main content area
      let content = '';
      const contentSelectors = [
        'article',
        'main', 
        '.content',
        '.post-content',
        '.entry-content', 
        '.article-content',
        '#content',
        '.main-content'
      ];
      
      for (const selector of contentSelectors) {
        const element = $(selector);
        if (element.length > 0 && element.text().trim().length > 100) {
          content = element.html() || '';
          break;
        }
      }
      
      // Fallback to body if no main content found
      if (!content) {
        $('head, nav, header, footer, aside').remove();
        content = $('body').html() || response.data;
      }
      
      // Convert HTML to Markdown
      const turndownService = new TurndownService({
        headingStyle: 'atx',
        bulletListMarker: '-',
        codeBlockStyle: 'fenced',
        fence: '```',
        emDelimiter: '*',
        strongDelimiter: '**',
        linkStyle: 'inlined',
        linkReferenceStyle: 'full'
      });
      
      // Custom rules for better conversion
      turndownService.addRule('removeEmpty', {
        filter: (node) => {
          return node.textContent?.trim() === '' && !['img', 'br', 'hr'].includes(node.nodeName.toLowerCase());
        },
        replacement: () => ''
      });
      
      const markdown = turndownService.turndown(content);
      
      // Clean up the markdown
      const cleanMarkdown = markdown
        .replace(/\n{3,}/g, '\n\n') // Replace multiple newlines with double newlines
        .replace(/^\s+|\s+$/g, '') // Trim whitespace
        .replace(/\[([^\]]*)\]\(\)/g, '$1') // Remove empty links
        .trim();
      
      if (!cleanMarkdown || cleanMarkdown.length < 50) {
        return res.status(400).json({ error: "Unable to extract meaningful content from the webpage" });
      }
      
      // Add metadata header
      const finalMarkdown = `# ${$('title').text() || 'Converted Content'}

> Source: [${url}](${url})  
> Converted on: ${new Date().toLocaleDateString()}

${cleanMarkdown}`;

      res.json({ 
        markdown: finalMarkdown,
        title: $('title').text() || 'Converted Content',
        url: url
      });
      
    } catch (error) {
      console.error('Conversion error:', error);
      
      if (axios.isAxiosError(error)) {
        if (error.code === 'ENOTFOUND') {
          return res.status(400).json({ error: "Website not found. Please check the URL." });
        }
        if (error.response?.status === 404) {
          return res.status(400).json({ error: "Page not found (404). Please check the URL." });
        }
        if (error.code === 'ECONNABORTED') {
          return res.status(400).json({ error: "Request timeout. The website took too long to respond." });
        }
        return res.status(400).json({ error: "Unable to access the website. Please check the URL." });
      }
      
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors[0].message });
      }
      
      res.status(500).json({ error: "Internal server error during conversion" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
