---
title: "Photos"
# Populates the `meta description` for a page
summary: "Some photos I've taken along the way."
bodyClass: "photos-home"

permalink: "{% if pagination.pageNumber > 0 %}/photos/{{ pagination.pageNumber + 1 }}/index.html{% else %}/photos.html{% endif %}"

pagination:
  data: collections.postPhotos # This data is called using the `postPhotos.js` collection script
  size: 25
  alias: photos

date: 2023-06-08T17:37:00
---

{# List of photo posts #}
<ul role="list" class="photos__list | auto-grid | no-list">
{% for photo in photos -%}
  <li class="photos__list-item">
    <h2 class="visually-hidden">{{ photo.data.title }}</h2>
    <a href="{{ photo.url }}">
      <picture>
        <source type="image/webp" srcset="{{ photo.data.image.srcWebp }}">
        <source type="image/jpeg" srcset="{{ photo.data.image.srcJpg }}">
        <img src="{{ photo.data.image.srcJpg }}"
          alt="{{ photo.data.image.alt | imageAlt }}"
          width="{{ photo.data.image.width }}"
          height="{{ photo.data.image.height }}"
          class="obj-fit"
          {%- if photo.data.image.lazyLoad %}
            loading="lazy"
            decoding="async"
          {% endif %}>
      </picture>
      {#- Posts with several photos: an icon for sighted visitors, and the same information as text for screen
          readers (it becomes part of the link's name, after the alt text) -#}
      {%- if photo.data.image.multiple %}
        {% include "components/core/icons/svg_inline/icon--photos.njk" -%}
        <span class="visually-hidden">{{ photo.data.image.multiple.amount }} photos in this post</span>
      {%- endif %}
    </a>
  </li>
{% endfor -%}
</ul>

{# "Older" / "Newer" links (see the partial for details) #}
{% set postType = "photo" %}{% include "components/units/pagination/pagination.njk" %}
