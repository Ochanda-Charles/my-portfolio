import { useEffect } from 'react';
import { SITE_URL } from './sections';

export const HOME_TITLE =
  'Ochanda Charles Otieno — Full Stack Developer & Community Builder';
export const HOME_DESCRIPTION =
  'Ochanda Charles Otieno is a Full Stack Developer and community builder specializing in React, TypeScript, Next.js, AI, and Web3. Explore projects like NeuroContent, Ultrashine, and Kifaru.';

function setMeta(selector: string, attribute: 'content' | 'href', value: string) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attribute, value);
}

interface PageMeta {
  title: string;
  description: string;
  /**
   * Section pages repeat content that also lives on "/", so they canonicalise
   * there. Only the home page is canonical to itself.
   */
  canonical?: string;
}

export function usePageMeta({ title, description, canonical = `${SITE_URL}/` }: PageMeta) {
  useEffect(() => {
    document.title = title;
    setMeta('meta[name="title"]', 'content', title);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[name="twitter:title"]', 'content', title);

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[name="twitter:description"]', 'content', description);

    setMeta('link[rel="canonical"]', 'href', canonical);
    setMeta('meta[property="og:url"]', 'content', canonical);
  }, [title, description, canonical]);
}
