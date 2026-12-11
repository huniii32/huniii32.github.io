---
title: "Insurtech"
permalink: /insurtech/
toc_sticky: true
layout: single
---

---
## 🏦 **Insurtech**

> 보험 산업과 인슈어테크 기업의 흐름을 공개 자료로 조사하고, 업계가 어디로 가는지 정리합니다.

- **Company** — 국내외 인슈어테크 기업 사례 분석
- **Trend** — 규제·AI 심사·청구 자동화 등 산업 흐름

### <span style='background-color: #E5EBF7;'> **전체 글** </span>
{% assign posts = site.categories['insurtech'] %}
{% if posts and posts.size > 0 %}
{% for post in posts %}- [{{ post.title }}]({{ post.url | relative_url }}) <small>{{ post.date | date: "%Y-%m-%d" }}</small>
{% endfor %}
{% else %}
> 준비 중입니다. 첫 글이 올라오면 여기에 목록이 쌓입니다.
{% endif %}
