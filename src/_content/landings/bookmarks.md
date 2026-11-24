---
title: "Bookmarks"
# Populates the `meta description` for a page
summary: "Links to a fairly broad spectrum of articles, videos, websites, web tools and resources I've enjoyed and found interesting - (technical and non-technical)."
# Populates the opening / `lead` text on a page
lead:
  - "Links to a fairly broad spectrum of articles, videos, websites, web tools and resources I've enjoyed and found interesting &mdash; <em>(technical and non-technical)</em>."

bodyClass: "bookmarks-home"

permalink: "{% if pagination.pageNumber > 0 %}/bookmarks/{{ pagination.pageNumber + 1 }}/index.html{% else %}/bookmarks.html{% endif %}"

pagination:
  data: collections.postBookmarks # This data is called using the `postBookmarks.js` collection script
  size: 15
  alias: bookmarks

date: 2024-09-03T17:40:00
---

{# List of bookmark posts #}
<ul role="list" class="bookmarks__list | no-list | flow">
{% for bookmark in bookmarks -%}
  <li class="bookmarks__list-item">
    <article class="bookmarks__summary | flow">
      <h2>
        <a href="{{ bookmark.url }}">
        {{- bookmark.data.title | safe }}
        {#- Checks whether a `bookmarkAuthor` value has been entered. If so, then the `h2` heading is updated... -#}
        {% if bookmark.data.bookmarkAuthor %}<span class="visually-hidden"> &mdash; written by</span><i aria-hidden="true"> &rarr;</i> <em>{{ bookmark.data.bookmarkAuthor | safe }}</em>{% endif -%}
        </a>
      </h2>
      <time datetime="{{ bookmark.date | dateTime }}">{{ bookmark.date | dateTimeReadable("d LLLL y, ") }}{{ bookmark.date | dateTimeReadable("t") | lower }}</time>
      <div class="bookmarks__original"><span class="visually-hidden">Original source can be viewed at</span> <i aria-hidden="true">&rarr;</i> <a href="{{ bookmark.data.bookmarkExternal }}">{{ bookmark.data.bookmarkLabel }}</a></div>
    </article>
  </li>
{% endfor -%}
</ul>

{# "Older" / "Newer" links (see the partial for details) #}
{% set postType = "bookmark" %}{% include "components/units/pagination/pagination.njk" %}
