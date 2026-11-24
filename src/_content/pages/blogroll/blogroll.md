---
title: "Blogroll"
# Populates the `meta description` for a page
summary: "A list of blogs, newsletters and great content I've come across over the years and enjoy visiting whenever I get the chance."
# Populates the opening / `lead` text on a page
lead:
  - A list of blogs, newsletters and great content I've come across over the years and enjoy visiting whenever I get the chance.

bodyClass: "blogroll"

tags: "page" # This `page` tag is here so that the service worker picks them up. These pages are picked up in the `mainnav` or `footernav` loops

date: 2026-09-29T16:11:04.180Z
---

<ul role="list" class="blogroll__list | auto-grid | no-list">
{# Shuffle the generated order of these blogroll entries... #}
{% set shuffled_blogs = blogData | shuffle %}
{% for blog in shuffled_blogs -%}
  <li>
    <article class="card card--stacked">
      <div class="card__content">
        <header class="card__header">
          <h2 class="card__title">
            {#- The blog's icon, saved at build time (see `blogroll.11tydata.js`). Decorative: the name is next to it. #}
            {%- if blog.favicon %}
            <picture>
              <source type="image/webp" srcset="{{ blog.favicon.webp[0].url }}">
              <img alt="" src="{{ blog.favicon.png[0].url }}" width="24" height="24" loading="lazy" decoding="async">
            </picture>
            {%- endif %}
            <a href="{{ blog.url }}">
              {{- blog.name -}}
            </a>
          </h2>
          <small><em>{{ blog.cleansedUrl }}</em></small>
        </header>
        {%- if blog.description %}
        <div class="card__body">
          <p>{{ blog.description | safe }}</p>
        </div>
        {%- endif %}
      </div>
    </article>
  </li>
{% endfor -%}
</ul>
