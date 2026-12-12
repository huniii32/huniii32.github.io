import { getCollection, type CollectionEntry } from 'astro:content';

export const categories = [
  {
    slug: 'ai-research',
    name: 'AI Research',
    description: 'AI 모델 아키텍처 논문 리뷰와 월간 연구 흐름을 정리합니다.',
  },
  {
    slug: 'ai-tools',
    name: 'AI Tools',
    description: '직접 써 본 AI 스킬, 플러그인, MCP 사용기를 기록합니다.',
  },
  {
    slug: 'insurtech',
    name: 'Insurtech',
    description: '공개 자료를 바탕으로 보험 산업과 인슈어테크 흐름을 살펴봅니다.',
  },
  {
    slug: 'baseball',
    name: 'Baseball Data',
    description: '두산 베어스 중심으로 KBO 공개 데이터를 분석합니다.',
  },
] as const;

export async function getPosts(): Promise<CollectionEntry<'posts'>[]> {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id),
  );
}

export function postUrl(post: CollectionEntry<'posts'>): string {
  return `/${post.id}/`;
}
