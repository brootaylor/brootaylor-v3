---
title: "Notes"
# Populates the `meta description` for a page
summary: "Quick notes, quotes, thoughts and ramblings."
# Populates the opening / `lead` text on a page
lead:
  - "Quick notes, quotes, thoughts and ramblings."

bodyClass: "notes-home"

permalink: "{% if pagination.pageNumber > 0 %}/notes/{{ pagination.pageNumber + 1 }}/index.html{% else %}/notes.html{% endif %}"

pagination:
  data: collections.postNotes # This data is called using the `postNotes.js` collection script
  size: 15
  alias: notes

date: 2024-03-05T16:59:00
---

{# List of note posts #}
<ul role="list" class="notes__list | no-list | flow">
{% for note in notes -%}
  <li class="notes__list-item">
    <article class="note__summary">
      <h2 class="visually-hidden">{{ note.data.title }}</h2>
      <a href="{{ note.url }}">
        <time datetime="{{ note.date | dateTime }}">{{ note.date | dateTimeReadable("d LLLL y, ") }}{{ note.date | dateTimeReadable("t") | lower }}</time>
      </a>
      {{ note.templateContent | safe | trim }}
    </article>
  </li>
{% endfor -%}
</ul>

{# "Older" / "Newer" links (see the partial for details) #}
{% set postType = "note" %}{% include "components/units/pagination/pagination.njk" %}
