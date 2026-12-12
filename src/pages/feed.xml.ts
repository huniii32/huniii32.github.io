import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getPosts, postUrl } from '../lib/blog';
import { siteConfig } from '../config';

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  return rss({
    title: siteConfig.title,
    description: siteConfig.description,
    site: new URL(siteConfig.siteUrl),
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      lastUpdatedDate: post.data.updated,
      description: post.data.description,
      link: postUrl(post),
    })),
    customData: '<language>ko-KR</language>',
  });
};
