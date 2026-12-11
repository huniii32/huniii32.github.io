---
title: "Baseball Data"
permalink: /baseball/
toc_sticky: true
layout: single
---

---
## ⚾ **Baseball Data**

> 두산 베어스를 중심으로 KBO 공개 기록을 분석합니다.

- **Team** — 두산 베어스 시즌·선수 분석
- **Method** — 세이버메트릭스 지표와 분석 방법

### <span style='background-color: #E5EBF7;'> **전체 글** </span>
{% assign posts = site.categories['baseball'] %}
{% if posts and posts.size > 0 %}
{% for post in posts %}- [{{ post.title }}]({{ post.url | relative_url }}) <small>{{ post.date | date: "%Y-%m-%d" }}</small>
{% endfor %}
{% else %}
> 준비 중입니다. 첫 글이 올라오면 여기에 목록이 쌓입니다.
{% endif %}
