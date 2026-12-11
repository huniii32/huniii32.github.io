---
title: "AI Research"
permalink: /ai-research/
toc_sticky: true
layout: single
---

---
## 🧠 **AI Research**

> AI 모델 아키텍처 논문을 읽고 수식·실험 결과를 예시로 풀어 정리합니다. 한 달 단위로 연구 흐름도 짚습니다.

- **Paper Review** — 논문 한 편을 구조·수식·실험·적용 순서로 해부
- **Trend** — 그 달에 나온 아키텍처 흐름(MoE, 긴 문맥, 추론 효율 등) 정리

### <span style='background-color: #E5EBF7;'> **전체 글** </span>
{% assign posts = site.categories['ai-research'] %}
{% if posts and posts.size > 0 %}
{% for post in posts %}- [{{ post.title }}]({{ post.url | relative_url }}) <small>{{ post.date | date: "%Y-%m-%d" }}</small>
{% endfor %}
{% else %}
> 준비 중입니다. 첫 글이 올라오면 여기에 목록이 쌓입니다.
{% endif %}
