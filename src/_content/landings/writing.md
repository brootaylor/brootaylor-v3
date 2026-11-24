---
title: "Writing"
# Populates the `meta description` for a page
summary: "My thoughts, musings and offerings on a variety of subjects. Some web-tech related, some philosophical, some of a spiritual nature and some just me trying to process something as honestly as I can."
# Populates the opening / `lead` text on a page
lead:
  - "My thoughts, musings and <em>'offerings'</em> on a variety of subjects. Some web-tech related, some philosophical, some of a spiritual nature and some just me trying to process something as honestly as I can."
bodyClass: "writing-home"

permalink: "{% if pagination.pageNumber > 0 %}/writing/{{ pagination.pageNumber + 1 }}/index.html{% else %}/writing.html{% endif %}"

pagination:
  data: collections.postWriting # This data is called using the `postWriting.js` collection script
  size: 15
  alias: writings

date: 2024-03-05T16:59:00
---

{# List of writing posts #}
<ul role="list" class="writing__list | no-list | flow">
{% for writing in writings %}
  <li class="writing__list-item">
    <article class="writing__summary | flow">
      <h2><a href="{{ writing.url }}">{{ writing.data.title | safe }}</a></h2>
      <time datetime="{{ writing.date | dateTime }}">{{ writing.date | dateTimeReadable("d LLLL y, ") }}{{ writing.date | dateTimeReadable("t") | lower }}</time>
      {%- if writing.data.lead -%}
        {% for paragraph in writing.data.lead %}
					<p>{{ paragraph | safe }}</p>
				{%- endfor %}
      {%- else%}
        <p>{{ writing.data.summary | safe }}</p>
      {%- endif %}
    </article>
  </li>
{% endfor -%}
</ul>

{# "Older" / "Newer" links (see the partial for details) #}
{% set postType = "writing" %}{% include "components/units/pagination/pagination.njk" %}
