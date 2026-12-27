import type { APIRoute } from 'astro';
import { absoluteUrl } from '../lib/site';

const AI_BOTS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'Bingbot',
  'Googlebot',
  'Amazonbot',
  'anthropic-ai',
  'Bytespider',
  'CCBot',
  'meta-externalagent',
];

export const GET: APIRoute = () => {
  const body = [
    '# Ameer Ali portfolio. Search engines and AI crawlers are welcome.',
    '',
    'User-agent: *',
    'Allow: /',
    '',
    ...AI_BOTS.flatMap((bot) => [`User-agent: ${bot}`, 'Allow: /', '']),
    `Sitemap: ${absoluteUrl('/sitemap.xml')}`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
