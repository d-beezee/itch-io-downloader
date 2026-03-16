import axios from 'axios';
import * as cheerio from 'cheerio';

export async function fetchPageHtml(url: string): Promise<string> {
  try {
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
      timeout: 10000,
    });
    return response.data;
  } catch (error) {
    console.error(`Failed to fetch ${url}:`, error);
    throw error;
  }
}

export function searchInHtml(html: string, terms: string[]): string[] {
  const $ = cheerio.load(html);
  const bodyText = $.root().text().toLowerCase();
  
  const foundTerms: string[] = [];
  
  for (const term of terms) {
    if (bodyText.includes(term.toLowerCase())) {
      foundTerms.push(term);
    }
  }
  
  return foundTerms;
}

export async function hasCommunityCopies(url: string): Promise<boolean> {
  try {
    const html = await fetchPageHtml(url);
    const $ = cheerio.load(html);
    
    const rewards = $('.rewards');
    
    if (rewards.length === 0) return false;
    
    const rewardsHtml = rewards.html();
    if (!rewardsHtml) return false;
    
    // Se il testo "All copies claimed!" è presente, non ci sono più copie disponibili
    if (rewardsHtml.includes('All copies claimed!')) return false;
    
    return true;
  } catch (error) {
    console.error(`Failed to check community copies for ${url}:`, error);
    return false;
  }
}
