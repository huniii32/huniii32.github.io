---
title: "AI Tools"
permalink: /ai-tools/
toc_sticky: true
layout: single
---

---
## 🧰 **AI Tools**

> 직접 써 본 AI 스킬·플러그인·MCP를 어떤 상황에 썼고, 무엇이 좋았고 무엇이 아쉬웠는지 기록합니다.

- **Review** — 도구 하나를 실제 작업에 써 본 사용기
- **Workflow** — 여러 도구를 묶어 일하는 방식

### <span style='background-color: #E5EBF7;'> **전체 글** </span>
{% assign posts = site.categories['ai-tools'] %}
{% if posts and posts.size > 0 %}
{% for post in posts %}- [{{ post.title }}]({{ post.url | relative_url }}) <small>{{ post.date | date: "%Y-%m-%d" }}</small>
{% endfor %}
{% else %}
> 준비 중입니다. 첫 글이 올라오면 여기에 목록이 쌓입니다.
{% endif %}
