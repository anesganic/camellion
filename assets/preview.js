(()=>{var Jn={files:{"config/settings_data.json":`{ "current": { "name_case": "lower", "color_ink": "#000000", "color_paper": "#FFFFFF", "color_accent": "#0A22FF", "color_media": "#ffffff", "new_days": 14, "logo_width": 120 } }
`,"config/settings_schema.json":`[
  { "name": "theme_info", "theme_name": "camellion", "theme_version": "1.0.0", "theme_author": "camellion", "theme_documentation_url": "https://help.shopify.com/manual/online-store/themes", "theme_support_url": "https://help.shopify.com" },
  { "name": "Brand", "settings": [
    { "type": "select", "id": "name_case", "label": "Write the name", "options": [ { "value": "lower", "label": "camellion" }, { "value": "upper", "label": "CAMELLION" } ], "default": "lower" },
    { "type": "image_picker", "id": "logo", "label": "Logo", "info": "Optional. Replaces the name in the sidebar and phone header." },
    { "type": "range", "id": "logo_width", "label": "Logo width", "min": 60, "max": 200, "step": 5, "unit": "px", "default": 120 },
    { "type": "image_picker", "id": "favicon", "label": "Browser tab icon", "info": "Square PNG, at least 96 x 96 px. A blue square is used when empty." }
  ] },
  { "name": "Colours", "settings": [
    { "type": "color", "id": "color_ink", "label": "Black", "default": "#000000", "info": "Text, buttons, opening screen and footer." },
    { "type": "color", "id": "color_paper", "label": "White", "default": "#FFFFFF" },
    { "type": "color", "id": "color_accent", "label": "Accent", "default": "#0A22FF", "info": "Small touches only: labels, hovers, selected options." },
    { "type": "color", "id": "color_media", "label": "Behind product photos", "default": "#ffffff" }
  ] },
  { "name": "Product cards", "settings": [
    { "type": "range", "id": "new_days", "label": "Show \\"New\\" for", "min": 0, "max": 60, "step": 1, "unit": "d", "default": 14 }
  ] },
  { "name": "Social media", "settings": [
    { "type": "url", "id": "instagram", "label": "Instagram link" },
    { "type": "url", "id": "tiktok", "label": "TikTok link" },
    { "type": "image_picker", "id": "share_image", "label": "Link preview image", "info": "Shown when someone shares the site. 1200 x 630 px." }
  ] }
]
`,"layout/password.liquid":`<!doctype html>
<html lang="{{ request.locale.iso_code }}">
  <head>
    {% render 'head' %}
    {{ content_for_header }}
  </head>
  <body class="page-password">
    <main id="main">{{ content_for_layout }}</main>
  </body>
</html>
`,"layout/theme.liquid":`<!doctype html>
<html lang="{{ request.locale.iso_code }}">
  <head>
    {% render 'head' %}
    {{ content_for_header }}
  </head>
  <body class="page-{{ request.page_type | handleize }}">
    <a class="skip" href="#main">{{ 'general.skip' | t }}</a>
    {% sections 'header-group' %}
    <main id="main" tabindex="-1">
      {{ content_for_layout }}
    </main>
    {% sections 'footer-group' %}
    <dialog class="drawer drawer--right" id="bag" aria-label="{{ 'cart.title' | t }}">
      {% section 'cart-drawer' %}
    </dialog>
    {% render 'search-dialog' %}
    <div class="toast" id="toast" role="status" aria-live="polite"></div>
    <script>
      window.CL = {
        routes: {
          root: {{ routes.root_url | json }},
          cart: {{ routes.cart_url | json }},
          add: {{ routes.cart_add_url | json }},
          change: {{ routes.cart_change_url | json }},
          suggest: {{ routes.predictive_search_url | json }}
        },
        text: {
          error: {{ 'general.error' | t | json }},
          saved: {{ 'saved.added' | t | json }},
          unsaved: {{ 'saved.removed' | t | json }},
          add: {{ 'product.add' | t | json }},
          adding: {{ 'product.adding' | t | json }},
          inBag: {{ 'product.in_bag' | t | json }}
        }
      };
    <\/script>
  </body>
</html>
`,"locales/de.json":`{
 "general": { "skip": "Zum Inhalt", "menu": "Men\xFC", "close": "Schliessen", "lights_off": "Licht aus", "lights_on": "Licht an", "account": "Konto", "view_all": "Alle ansehen", "shop_all": "Alles ansehen", "page": "Seite {{ number }}", "page_of": "{{ current }} von {{ total }}", "previous": "Zur\xFCck", "next": "Weiter", "pagination": "Seiten", "error": "Das hat nicht geklappt. Bitte versuche es nochmals." },
 "search": { "title": "Suche", "placeholder": "Designer, St\xFCck oder Farbe", "submit": "Suchen", "empty": "Nichts gefunden. Versuche es mit einem Designer oder einer Kategorie.", "see_all": "Alle Ergebnisse" },
 "saved": { "title": "Gemerkt", "save": "Merken", "added": "Gemerkt", "removed": "Nicht mehr gemerkt", "empty": "Du hast dir noch nichts gemerkt. Tippe bei einem St\xFCck auf das Herz." },
 "cart": { "title": "Warenkorb", "empty": "Dein Warenkorb ist leer.", "checkout": "Zur Kasse", "total": "Total", "remove": "Entfernen", "quantity": "Anzahl {{ count }}", "note": "Nachricht an uns", "note_tax_in": "Inkl. MwSt. Versand wird an der Kasse berechnet.", "note_tax_out": "Steuern und Versand werden an der Kasse berechnet.", "not_reserved": "St\xFCcke im Warenkorb sind erst nach dem Kauf reserviert." },
 "product": { "sold": "Verkauft", "new": "Neu", "reduced": "Reduziert", "from": "Ab {{ price }}", "price_was": "Vorher", "price_now": "Jetzt", "photos": "Fotos", "tax_included": "Inkl. MwSt.", "shipping": "Versand wird an der Kasse berechnet.", "shipping_html": "<a href=\\"{{ link }}\\">Versand</a> wird an der Kasse berechnet.", "size_label": "Gr\xF6sse auf Etikett", "fits": "Passt", "condition": "Zustand", "season": "Saison", "material": "Material", "reference": "Referenz", "add": "In den Warenkorb", "adding": "Wird hinzugef\xFCgt\u2026", "in_bag": "Im Warenkorb. Ansehen", "more_from": "Mehr von {{ vendor }}", "ask": "Frage zu diesem St\xFCck", "share": "Teilen", "description": "Beschreibung", "measurements": "Masse", "units": "Einheiten", "measured_flat": "Von Hand flach liegend gemessen. Abweichung bis 1 cm m\xF6glich.", "authenticity": "Echtheit", "shipping_returns": "Versand und R\xFCckgabe", "related": "Das k\xF6nnte dir gefallen" },
 "condition": { "new": "Ungetragen, mit Originaletikett.", "excellent": "Kaum getragen. Keine sichtbaren M\xE4ngel.", "very_good": "Leichte Tragespuren, die man suchen muss.", "good": "Sichtbare Tragespuren. M\xE4ngel sind beschrieben und fotografiert.", "worn": "Starke Tragespuren oder Reparaturen, im Preis ber\xFCcksichtigt." },
 "collection": { "all": "Alle Kollektionen", "count": { "one": "{{ count }} St\xFCck", "other": "{{ count }} St\xFCcke" }, "empty": "Keine passenden St\xFCcke.", "none": "Hier ist gerade nichts." },
 "filters": { "title": "Filter", "sort": "Sortieren", "from": "Von", "to": "Bis", "apply": "St\xFCcke anzeigen", "clear": "Alle l\xF6schen", "remove": "Filter entfernen" },
 "newsletter": { "email": "E-Mail-Adresse", "submit": "Anmelden", "success": "Danke. Du bist auf der Liste.", "note": "Abmeldung jederzeit m\xF6glich." },
 "contact": { "name": "Name", "email": "E-Mail", "piece": "St\xFCck, falls es um eines geht", "message": "Nachricht", "send": "Nachricht senden", "success": "Danke. Deine Nachricht wurde gesendet." },
 "localization": { "country": "Land und W\xE4hrung", "language": "Sprache", "update": "Aktualisieren" },
 "footer": { "legal": "Rechtliches", "follow": "Folgen", "payment": "Zahlungsmittel" },
 "missing": { "title": "Seite nicht gefunden", "text": "Das St\xFCck wurde vielleicht verkauft und entfernt, oder der Link ist falsch." },
 "password": { "enter": "Mit Passwort eintreten", "label": "Passwort", "submit": "Eintreten" },
 "gift": { "code": "Code der Geschenkkarte", "expired": "Diese Geschenkkarte ist abgelaufen.", "expires": "G\xFCltig bis {{ date }}" }
}
`,"locales/en.default.json":`{
 "general": { "skip": "Skip to content", "menu": "Menu", "close": "Close", "lights_off": "Lights off", "lights_on": "Lights on", "account": "Account", "view_all": "View all", "shop_all": "Shop all", "page": "Page {{ number }}", "page_of": "{{ current }} of {{ total }}", "previous": "Previous", "next": "Next", "pagination": "Pages", "error": "That did not work. Please try again." },
 "search": { "title": "Search", "placeholder": "Designer, piece or colour", "submit": "Search", "empty": "Nothing found. Try a designer or a type of piece.", "see_all": "See all results" },
 "saved": { "title": "Saved", "save": "Save", "added": "Saved", "removed": "Removed from saved", "empty": "You have not saved anything yet. Tap the heart on a piece to keep it here." },
 "cart": { "title": "Bag", "empty": "Your bag is empty.", "checkout": "Check out", "total": "Total", "remove": "Remove", "quantity": "Quantity {{ count }}", "note": "Note for us", "note_tax_in": "Tax included. Shipping calculated at checkout.", "note_tax_out": "Taxes and shipping calculated at checkout.", "not_reserved": "Pieces in your bag are not reserved until you check out." },
 "product": { "sold": "Sold", "new": "New", "reduced": "Reduced", "from": "From {{ price }}", "price_was": "Was", "price_now": "Now", "photos": "Photos", "tax_included": "Tax included.", "shipping": "Shipping calculated at checkout.", "shipping_html": "<a href=\\"{{ link }}\\">Shipping</a> calculated at checkout.", "size_label": "Size on label", "fits": "Fits", "condition": "Condition", "season": "Season", "material": "Material", "reference": "Reference", "add": "Add to bag", "adding": "Adding\u2026", "in_bag": "In your bag. View bag", "more_from": "See more from {{ vendor }}", "ask": "Ask about this piece", "share": "Share", "description": "Description", "measurements": "Measurements", "units": "Units", "measured_flat": "Measured by hand with the piece lying flat. Allow 1 cm either way.", "authenticity": "Authenticity", "shipping_returns": "Shipping and returns", "related": "You may also like" },
 "condition": { "new": "Unworn, with original tags.", "excellent": "Worn very little. No visible flaws.", "very_good": "Light signs of wear you have to look for.", "good": "Visible wear. Flaws are listed and photographed.", "worn": "Heavy wear or repairs, priced for it." },
 "collection": { "all": "All collections", "count": { "one": "{{ count }} piece", "other": "{{ count }} pieces" }, "empty": "No pieces match.", "none": "Nothing in here right now." },
 "filters": { "title": "Filter", "sort": "Sort", "from": "From", "to": "To", "apply": "Show pieces", "clear": "Clear all", "remove": "Remove filter" },
 "newsletter": { "email": "Email address", "submit": "Sign up", "success": "Thanks. You are on the list.", "note": "Unsubscribe at any time." },
 "contact": { "name": "Name", "email": "Email", "piece": "Piece, if it is about one", "message": "Message", "send": "Send message", "success": "Thanks. Your message has been sent." },
 "localization": { "country": "Country and currency", "language": "Language", "update": "Update" },
 "footer": { "legal": "Legal", "follow": "Follow", "payment": "Payment methods" },
 "missing": { "title": "Page not found", "text": "The piece may have been sold and taken down, or the link is wrong." },
 "password": { "enter": "Enter with password", "label": "Password", "submit": "Enter" },
 "gift": { "code": "Gift card code", "expired": "This gift card has expired.", "expires": "Valid until {{ date }}" }
}
`,"sections/cart-drawer.liquid":`<div class="bag" data-bag data-count="{{ cart.item_count }}" data-ids="{{ cart.items | map: 'variant_id' | join: ',' }}">
  <div class="drawer__head"><span>{{ 'cart.title' | t }}{% if cart.item_count > 0 %} ({{ cart.item_count }}){% endif %}</span><button type="button" data-close>{{ 'general.close' | t }}</button></div>
  {%- if cart.item_count > 0 -%}
    {% render 'cart-lines' %}
    <form class="bag__foot" action="{{ routes.cart_url }}" method="post">
      {% render 'cart-total' %}
      <p class="small">{{ 'cart.not_reserved' | t }}</p>
      <button class="btn" type="submit" name="checkout">{{ 'cart.checkout' | t }}</button>
    </form>
  {%- else -%}
    <div class="empty"><p>{{ 'cart.empty' | t }}</p><p><a class="link" href="{{ routes.all_products_collection_url }}">{{ 'general.shop_all' | t }}</a></p></div>
  {%- endif -%}
</div>
{% schema %}
{ "name": "Bag drawer", "settings": [] }
{% endschema %}
`,"sections/category-index.liquid":`<section class="block">
  <h2 class="sr">{{ section.settings.title | escape }}</h2>
  <ul class="bigindex" role="list">
    {%- for block in section.blocks -%}
      {%- assign c = block.settings.collection -%}
      <li {{ block.shopify_attributes }}>
        <a href="{% if c != blank %}{{ c.url }}{% else %}{{ routes.all_products_collection_url }}{% endif %}">
          <span>{{ block.settings.title | default: c.title | escape }}</span>
          {%- if c.products_count > 0 -%}<sup>{{ c.products_count }}</sup>{%- endif -%}
        </a>
      </li>
    {%- endfor -%}
  </ul>
</section>
{% schema %}
{
  "name": "Category index",
  "settings": [ { "type": "text", "id": "title", "label": "Title for screen readers", "default": "Shop by category" } ],
  "blocks": [ { "type": "category", "name": "Category", "settings": [ { "type": "collection", "id": "collection", "label": "Collection" }, { "type": "text", "id": "title", "label": "Name", "info": "Collection title when empty." } ] } ],
  "presets": [ { "name": "Category index", "blocks": [ { "type": "category" }, { "type": "category" } ] } ]
}
{% endschema %}
`,"sections/designer-run.liquid":`<section class="block designers-run">
  <div class="block__head">
    <h2>{{ section.settings.title | escape }}</h2>
    {%- if pages['designers'].url != blank -%}<a class="link" href="{{ pages['designers'].url }}">{{ 'general.view_all' | t }}</a>{%- endif -%}
  </div>
  <p class="run">
    {%- for vendor in shop.vendors limit: section.settings.limit -%}
      <a href="{{ vendor | url_for_vendor }}">{{ vendor | escape }}</a>{% unless forloop.last %}, {% endunless %}
    {%- endfor -%}
  </p>
</section>
{% schema %}
{
  "name": "Designers",
  "settings": [
    { "type": "text", "id": "title", "label": "Title", "default": "Designers" },
    { "type": "range", "id": "limit", "label": "Designers to show", "min": 5, "max": 50, "step": 5, "default": 30 }
  ],
  "presets": [ { "name": "Designers" } ]
}
{% endschema %}
`,"sections/featured-collection.liquid":`{%- liquid
  assign source = section.settings.collection
  if source == blank
    assign source = collections.all
  endif
-%}
<section class="block">
  <div class="block__head">
    <h2>{{ section.settings.title | escape }}</h2>
    <a class="link" href="{{ source.url }}">{{ 'general.view_all' | t }}</a>
  </div>
  <ul class="grid" role="list">
    {%- for product in source.products limit: section.settings.limit -%}
      <li>{% render 'product-card', product: product %}</li>
    {%- else -%}
      {%- for i in (1..4) -%}
        <li><div class="card"><div class="card__media">{{ 'product-apparel-2' | placeholder_svg_tag: 'placeholder' }}</div><div class="card__text"><p class="card__top"><strong>Designer</strong></p><h3>SS2005 Colour Material Detail Type</h3></div></div></li>
      {%- endfor -%}
    {%- endfor -%}
  </ul>
</section>
{% schema %}
{
  "name": "Product grid",
  "settings": [
    { "type": "text", "id": "title", "label": "Title", "default": "New arrivals" },
    { "type": "collection", "id": "collection", "label": "Collection", "info": "All products when empty." },
    { "type": "range", "id": "limit", "label": "Pieces to show", "min": 3, "max": 24, "step": 1, "default": 9 }
  ],
  "presets": [ { "name": "Product grid" } ]
}
{% endschema %}
`,"sections/footer-group.json":`{ "type": "footer", "name": "Footer", "sections": { "footer": { "type": "footer", "settings": { "menu": "footer" } } }, "order": ["footer"] }
`,"sections/footer.liquid":`<footer class="foot">
  <div class="foot__grid">
    <div class="foot__news">
      <h2>{{ section.settings.news_title | escape }}</h2>
      <p>{{ section.settings.news_text | escape }}</p>
      {% render 'newsletter', id: 'footer' %}
    </div>
    {%- assign menu = section.settings.menu -%}
    {%- if menu.links != blank -%}
      <nav aria-label="{{ menu.title | escape }}">
        <h2>{{ menu.title | escape }}</h2>
        <ul role="list">{%- for link in menu.links -%}<li><a href="{{ link.url }}">{{ link.title | escape }}</a></li>{%- endfor -%}</ul>
      </nav>
    {%- endif -%}
    {%- if shop.policies.size > 0 -%}
      <nav aria-label="{{ 'footer.legal' | t }}">
        <h2>{{ 'footer.legal' | t }}</h2>
        <ul role="list">{%- for policy in shop.policies -%}<li><a href="{{ policy.url }}">{{ policy.title | escape }}</a></li>{%- endfor -%}</ul>
      </nav>
    {%- endif -%}
    {%- if settings.instagram != blank or settings.tiktok != blank -%}
      <nav aria-label="{{ 'footer.follow' | t }}">
        <h2>{{ 'footer.follow' | t }}</h2>
        <ul role="list">
          {%- if settings.instagram != blank -%}<li><a href="{{ settings.instagram }}" rel="noopener" target="_blank">Instagram</a></li>{%- endif -%}
          {%- if settings.tiktok != blank -%}<li><a href="{{ settings.tiktok }}" rel="noopener" target="_blank">TikTok</a></li>{%- endif -%}
        </ul>
      </nav>
    {%- endif -%}
  </div>
  <p class="foot__disclaimer">{{ section.settings.disclaimer | escape }}</p>
  <div class="foot__base">
    <span>\xA9 {{ 'now' | date: '%Y' }} {{ shop.name | escape }}</span>
    {% render 'localization', id: 'footer' %}
    {%- if shop.enabled_payment_types.size > 0 -%}
      <ul class="pay" role="list" aria-label="{{ 'footer.payment' | t }}">
        {%- for type in shop.enabled_payment_types -%}<li>{{ type | payment_type_svg_tag }}</li>{%- endfor -%}
      </ul>
    {%- endif -%}
  </div>
</footer>
{% schema %}
{
  "name": "Footer",
  "settings": [
    { "type": "text", "id": "news_title", "label": "Newsletter title", "default": "New pieces, first" },
    { "type": "text", "id": "news_text", "label": "Newsletter text", "default": "One email when new pieces go online." },
    { "type": "link_list", "id": "menu", "label": "Help menu", "default": "footer" },
    { "type": "textarea", "id": "disclaimer", "label": "Independent reseller note", "default": "camellion is an independent reseller of pre-owned clothing and is not affiliated with the brands it sells. All trademarks belong to their owners." }
  ]
}
{% endschema %}
`,"sections/header-group.json":`{ "type": "header", "name": "Header", "sections": { "header": { "type": "header", "settings": { "menu": "main-menu" } } }, "order": ["header"] }
`,"sections/header.liquid":`<header>
  <aside class="side" aria-label="{{ 'general.menu' | t }}">
    <div class="side__top">
      <button type="button" class="mark" data-fold aria-expanded="true" aria-controls="side-nav" aria-label="{{ 'general.menu' | t }}">{% render 'logo-animals' %}</button>
      <a class="brand" href="{{ routes.root_url }}">{% render 'brand' %}</a>
    </div>
    <nav id="side-nav">{% render 'nav-list', menu: section.settings.menu %}</nav>
    {%- if section.settings.note != blank -%}
      <p class="side__note">{{ section.settings.note }}</p>
    {%- endif -%}
  </aside>
  <div class="bar">
    <div class="bar__home">
      <button type="button" class="mark" data-open="menu" aria-label="{{ 'general.menu' | t }}">{% render 'logo-animals' %}</button>
      <a class="brand" href="{{ routes.root_url }}">{% render 'brand' %}</a>
    </div>
    <button type="button" class="bar__btn" data-open="menu">{{ 'general.menu' | t }}</button>
    <a class="bar__btn" href="{{ routes.cart_url }}" data-open="bag">{{ 'cart.title' | t }}<span class="count" data-cart-count>{% if cart.item_count > 0 %}{{ cart.item_count }}{% endif %}</span></a>
  </div>
  <dialog class="drawer drawer--menu" id="menu" aria-label="{{ 'general.menu' | t }}">
    <div class="drawer__head"><span>{% render 'brand' %}</span><button type="button" data-close>{{ 'general.close' | t }}</button></div>
    <nav>{% render 'nav-list', menu: section.settings.menu %}</nav>
    {% render 'localization', id: 'menu' %}
  </dialog>
</header>
{% schema %}
{
  "name": "Sidebar menu",
  "settings": [
    { "type": "link_list", "id": "menu", "label": "Menu", "default": "main-menu" },
    { "type": "inline_richtext", "id": "note", "label": "Small note under the menu", "info": "For example: free shipping within Switzerland." }
  ]
}
{% endschema %}
`,"sections/hero.liquid":`<section class="hero hero--{{ section.settings.text_color }}{% if section.settings.animals %} hero--emblem{% endif %}{% if section.settings.big_name %} hero--name{% endif %}" data-hero>
  {%- if section.settings.image != blank -%}
    <picture class="hero__img">
      {%- if section.settings.image_mobile != blank -%}
        <source media="(max-width: 749px)" srcset="{{ section.settings.image_mobile | image_url: width: 900 }}, {{ section.settings.image_mobile | image_url: width: 1500 }} 2x">
      {%- endif -%}
      {{ section.settings.image | image_url: width: 2800 | image_tag: loading: 'eager', fetchpriority: 'high', sizes: '100vw', widths: '750,1100,1600,2200,2800', alt: section.settings.image.alt }}
    </picture>
  {%- endif -%}
  {%- if section.settings.animals -%}
    <a class="emblem" href="{{ section.settings.animals_link | default: routes.all_products_collection_url }}" aria-label="{{ 'general.shop_all' | t }}">{% render 'logo-animals' %}</a>
  {%- endif -%}
  {%- if section.settings.big_name -%}
    {% render 'wordmark' %}
  {%- else -%}
    <h1 class="sr">{{ shop.name | escape }}</h1>
  {%- endif -%}
  <span class="hint" aria-hidden="true"></span>
</section>
<script>document.body.classList.add('at-hero'{% if section.settings.text_color == 'light' %}, 'at-hero-light'{% if section.settings.big_name and section.settings.image == blank %}, 'has-wipe'{% endif %}{% endif %})<\/script>
{% schema %}
{
  "name": "Opening screen",
  "settings": [
    { "type": "checkbox", "id": "animals", "label": "Show the camel and lion large", "default": false },
    { "type": "checkbox", "id": "big_name", "label": "Show the name large", "info": "The small name at the top hides while the large one is on screen.", "default": true },
    { "type": "url", "id": "animals_link", "label": "Logo link", "info": "Opens all pieces when empty." },
    { "type": "image_picker", "id": "image", "label": "Background photo", "info": "Optional. Leave empty for solid black. 2800 px wide or more." },
    { "type": "image_picker", "id": "image_mobile", "label": "Background photo on phones", "info": "Portrait, 1500 px wide." },
    { "type": "select", "id": "text_color", "label": "Text colour", "options": [ { "value": "light", "label": "White" }, { "value": "dark", "label": "Black, for bright photos" } ], "default": "light" }
  ],
  "presets": [ { "name": "Opening screen" } ]
}
{% endschema %}
`,"sections/main-404.liquid":`<header class="pagehead"><h1>{{ 'missing.title' | t }}</h1><p>{{ 'missing.text' | t }}</p>
  <p><a class="link" href="{{ routes.all_products_collection_url }}">{{ 'general.shop_all' | t }}</a></p></header>
{% schema %}
{ "name": "Page not found", "settings": [] }
{% endschema %}
`,"sections/main-article.liquid":`<article>
  <header class="pagehead"><h1>{{ article.title | escape }}</h1><p>{{ article.published_at | time_tag: format: 'date' }}</p></header>
  {%- if article.image -%}<div class="block article__img">{{ article.image | image_url: width: 2000 | image_tag: sizes: '(min-width: 990px) 80vw, 100vw' }}</div>{%- endif -%}
  <div class="prose rte">{{ article.content }}<p><a class="link" href="{{ blog.url }}">{{ blog.title | escape }}</a></p></div>
</article>
<script type="application/ld+json">{{ article | structured_data }}<\/script>
{% schema %}
{ "name": "Article", "settings": [] }
{% endschema %}
`,"sections/main-blog.liquid":`<header class="pagehead"><h1>{{ blog.title | escape }}</h1></header>
{%- paginate blog.articles by 12 -%}
  <ul class="grid grid--shop" role="list">
    {%- for article in blog.articles -%}
      <li><article class="card"><a class="card__link" href="{{ article.url }}">
        {%- if article.image -%}<div class="card__media">{{ article.image | image_url: width: 1000 | image_tag: loading: 'lazy', sizes: '(min-width: 990px) 28vw, 50vw' }}</div>{%- endif -%}
        <div class="card__text"><p>{{ article.published_at | time_tag: format: 'date' }}</p><h3>{{ article.title | escape }}</h3></div></a></article></li>
    {%- endfor -%}
  </ul>
  {% render 'pages', paginate: paginate %}
{%- endpaginate -%}
{% schema %}
{ "name": "Journal", "settings": [] }
{% endschema %}
`,"sections/main-cart.liquid":`<header class="pagehead"><h1>{{ 'cart.title' | t }}</h1></header>
{%- if cart.item_count > 0 -%}
  <div class="cartpage" data-cartpage>
    {% render 'cart-lines' %}
    <form action="{{ routes.cart_url }}" method="post">
      <label for="cart-note">{{ 'cart.note' | t }}</label>
      <textarea id="cart-note" name="note" rows="3">{{ cart.note | escape }}</textarea>
      {% render 'cart-total' %}
      <p class="small">{{ 'cart.not_reserved' | t }}</p>
      <button class="btn" type="submit" name="checkout">{{ 'cart.checkout' | t }}</button>
      {%- if additional_checkout_buttons -%}<div class="express">{{ content_for_additional_checkout_buttons }}</div>{%- endif -%}
    </form>
  </div>
{%- else -%}
  <div class="empty"><p>{{ 'cart.empty' | t }}</p><p><a class="link" href="{{ routes.all_products_collection_url }}">{{ 'general.shop_all' | t }}</a></p></div>
{%- endif -%}
{% schema %}
{ "name": "Bag page", "settings": [] }
{% endschema %}
`,"sections/main-collection.liquid":`<div data-results="{{ section.id }}">
{%- paginate collection.products by section.settings.per_page -%}
  <header class="pagehead">
    <h1>{% if collection.handle == 'all' %}{{ 'general.shop_all' | t }}{% else %}{{ collection.title | escape }}{% endif %}</h1>
    {%- if collection.all_products_count > 0 -%}<p>{{ 'collection.count' | t: count: collection.products_count }}</p>{%- endif -%}
    {%- if collection.description != blank -%}<div class="rte">{{ collection.description }}</div>{%- endif -%}
  </header>
  {%- capture clear -%}{{ collection.url }}?sort_by={{ collection.sort_by }}{%- endcapture -%}
  {%- if collection.all_products_count > 0 -%}{% render 'filters', results: collection, action: collection.url, clear: clear %}{%- endif -%}
  {%- if collection.products.size > 0 -%}
    <ul class="grid grid--shop" role="list">
      {%- for product in collection.products -%}
        {%- liquid
          assign eager = false
          if forloop.index < 4
            assign eager = true
          endif
        -%}
        <li>{% render 'product-card', product: product, eager: eager %}</li>
      {%- endfor -%}
    </ul>
    {% render 'pages', paginate: paginate %}
  {%- elsif collection.all_products_count == 0 -%}
    <div class="empty"><p>{{ 'collection.none' | t }}</p><p><a class="link" href="{{ routes.all_products_collection_url }}">{{ 'general.shop_all' | t }}</a></p></div>
  {%- else -%}
    <div class="empty"><p>{{ 'collection.empty' | t }}</p><p><a class="link" href="{{ clear }}">{{ 'filters.clear' | t }}</a></p></div>
  {%- endif -%}
{%- endpaginate -%}
</div>
{% schema %}
{ "name": "Collection", "settings": [ { "type": "range", "id": "per_page", "label": "Pieces per page", "min": 12, "max": 48, "step": 6, "default": 24 } ] }
{% endschema %}
`,"sections/main-contact.liquid":`<header class="pagehead"><h1>{{ page.title | escape }}</h1></header>
<div class="split">
  <div class="rte">{{ page.content }}
    {%- if section.settings.show_email and shop.email != blank -%}<p><a href="mailto:{{ shop.email }}">{{ shop.email }}</a></p>{%- endif -%}
  </div>
  {%- form 'contact', id: 'contact', class: 'form' -%}
    {%- if form.posted_successfully? -%}<p role="status" class="notice">{{ 'contact.success' | t }}</p>{%- endif -%}
    {%- if form.errors -%}<div role="alert" class="notice">{{ form.errors | default_errors }}</div>{%- endif -%}
    <p><label for="c-name">{{ 'contact.name' | t }}</label><input id="c-name" name="contact[name]" autocomplete="name" value="{{ form.name | escape }}"></p>
    <p><label for="c-email">{{ 'contact.email' | t }}</label><input id="c-email" type="email" name="contact[email]" autocomplete="email" required value="{{ form.email | escape }}"></p>
    <p><label for="c-piece">{{ 'contact.piece' | t }}</label><input id="c-piece" name="contact[piece]" data-from-url="piece"></p>
    <p><label for="c-body">{{ 'contact.message' | t }}</label><textarea id="c-body" name="contact[body]" rows="6" required>{{ form.body | escape }}</textarea></p>
    <button class="btn" type="submit">{{ 'contact.send' | t }}</button>
  {%- endform -%}
</div>
{% schema %}
{ "name": "Contact", "settings": [ { "type": "checkbox", "id": "show_email", "label": "Show store email", "default": true } ] }
{% endschema %}
`,"sections/main-designers.liquid":`<header class="pagehead"><h1>{{ page.title | escape }}</h1></header>
{%- assign letters = '' -%}
{%- for vendor in shop.vendors -%}
  {%- assign letter = vendor | slice: 0 | upcase -%}
  {%- unless letters contains letter -%}{%- assign letters = letters | append: letter | append: '|' -%}{%- endunless -%}
{%- endfor -%}
{%- assign letters = letters | split: '|' -%}
<div class="az">
  {%- for letter in letters -%}
    <section>
      <h2>{{ letter | escape }}</h2>
      <ul role="list">
        {%- for vendor in shop.vendors -%}
          {%- assign first = vendor | slice: 0 | upcase -%}
          {%- if first == letter -%}<li><a href="{{ vendor | url_for_vendor }}">{{ vendor | escape }}</a></li>{%- endif -%}
        {%- endfor -%}
      </ul>
    </section>
  {%- endfor -%}
</div>
{% schema %}
{ "name": "Designers A to Z", "settings": [] }
{% endschema %}
`,"sections/main-faq.liquid":`<header class="pagehead"><h1>{{ page.title | escape }}</h1></header>
<div class="prose">
  {%- if page.content != blank -%}<div class="rte">{{ page.content }}</div>{%- endif -%}
  <div class="folds folds--big">
    {%- for block in section.blocks -%}
      <details {{ block.shopify_attributes }}><summary>{{ block.settings.q | escape }}<span class="plus" aria-hidden="true"></span></summary><div class="rte">{{ block.settings.a }}</div></details>
    {%- endfor -%}
  </div>
</div>
{% schema %}
{
  "name": "Questions",
  "settings": [],
  "blocks": [ { "type": "question", "name": "Question", "settings": [ { "type": "text", "id": "q", "label": "Question", "default": "Question" }, { "type": "richtext", "id": "a", "label": "Answer", "default": "<p>Answer</p>" } ] } ]
}
{% endschema %}
`,"sections/main-list-collections.liquid":`<header class="pagehead"><h1>{{ 'collection.all' | t }}</h1></header>
<section class="block">
  <ul class="bigindex" role="list">
    {%- for c in collections -%}
      {%- if c.products_count > 0 -%}<li><a href="{{ c.url }}"><span>{{ c.title | escape }}</span><sup>{{ c.products_count }}</sup></a></li>{%- endif -%}
    {%- endfor -%}
  </ul>
</section>
{% schema %}
{ "name": "All collections", "settings": [] }
{% endschema %}
`,"sections/main-page.liquid":`<header class="pagehead"><h1>{{ page.title | escape }}</h1></header>
<div class="prose rte">{{ page.content }}</div>
{% schema %}
{ "name": "Page", "settings": [] }
{% endschema %}
`,"sections/main-password.liquid":`<section class="hero hero--light hero--soon">
  <div class="soon">
    <p class="soon__lead">{{ section.settings.text | escape }}</p>
    {% render 'newsletter', id: 'soon' %}
    <details><summary>{{ 'password.enter' | t }}</summary>
      {%- form 'storefront_password', class: 'news' -%}
        <label class="sr" for="pw">{{ 'password.label' | t }}</label>
        <div class="news__row"><input type="password" id="pw" name="password" autocomplete="current-password" placeholder="{{ 'password.label' | t }}"><button type="submit">{{ 'password.submit' | t }}</button></div>
        {%- if form.errors -%}<p role="alert">{{ form.errors | default_errors }}</p>{%- endif -%}
      {%- endform -%}
    </details>
  </div>
  {% render 'wordmark' %}
</section>
{% schema %}
{ "name": "Opening soon", "settings": [ { "type": "text", "id": "text", "label": "Text", "default": "Second-hand designer. Opening soon." } ] }
{% endschema %}
`,"sections/main-product.liquid":`{%- liquid
  assign m = product.metafields.custom
  assign current = product.selected_or_first_available_variant
  assign title = product.title | remove_first: product.vendor | replace: '  ', ' ' | strip
  assign contact = pages['contact'].url
-%}
<div class="product" data-product>
  <div class="gallery-wrap">
    <div class="gallery" data-gallery tabindex="0" role="group" aria-label="{{ 'product.photos' | t }}">
      {%- for media in product.media -%}
        <div class="gallery__item">
          {%- case media.media_type -%}
            {%- when 'image' -%}
              {%- liquid
                assign loading = 'lazy'
                assign priority = 'auto'
                if forloop.first
                  assign loading = 'eager'
                  assign priority = 'high'
                endif
              -%}
              <a href="{{ media | image_url: width: 2400 }}" data-zoom>
                {{ media | image_url: width: 1800 | image_tag: loading: loading, fetchpriority: priority, sizes: '(min-width: 990px) 55vw, 100vw', widths: '400,600,900,1300,1800' }}
              </a>
            {%- when 'video' -%}
              {{ media | video_tag: controls: true, playsinline: true, muted: true, image_size: '1100x' }}
            {%- when 'external_video' -%}
              {{ media | external_video_tag }}
            {%- else -%}
              {{ media | media_tag }}
          {%- endcase -%}
        </div>
      {%- else -%}
        <div class="gallery__item">{{ 'product-apparel-2' | placeholder_svg_tag: 'placeholder' }}</div>
      {%- endfor -%}
    </div>
    {%- if product.media.size > 1 -%}
      <p class="gallery__count" aria-hidden="true"><span data-gallery-now>1</span> / {{ product.media.size }}</p>
    {%- endif -%}
  </div>

  <div class="info">
    <div class="info__stick">
      <p class="info__vendor"><a href="{{ product.vendor | url_for_vendor }}">{{ product.vendor | escape }}</a>
        {%- unless product.available -%}<span>{{ 'product.sold' | t }}</span>{%- endunless -%}</p>
      <h1>{{ title | escape }}</h1>
      <p class="info__price">{% render 'price', product: product %}</p>
      <p class="small">
        {%- if cart.taxes_included -%}{{ 'product.tax_included' | t }} {% endif -%}
        {%- if shop.shipping_policy.body != blank -%}{{ 'product.shipping_html' | t: link: shop.shipping_policy.url }}{%- else -%}{{ 'product.shipping' | t }}{%- endif -%}
      </p>

      <dl class="spec">
        {%- if m.size_label.value != blank -%}<div><dt>{{ 'product.size_label' | t }}</dt><dd>{{ m.size_label.value | escape }}</dd></div>{%- endif -%}
        {%- if m.fits.value != blank -%}<div><dt>{{ 'product.fits' | t }}</dt><dd>{{ m.fits.value | escape }}</dd></div>{%- endif -%}
        {%- if m.condition.value != blank -%}<div><dt>{{ 'product.condition' | t }}</dt><dd><a href="#condition" data-open-details>{{ m.condition.value | escape }}</a></dd></div>{%- endif -%}
        {%- if m.season.value != blank -%}<div><dt>{{ 'product.season' | t }}</dt><dd>{{ m.season.value | escape }}</dd></div>{%- endif -%}
        {%- if m.material.value != blank -%}<div><dt>{{ 'product.material' | t }}</dt><dd>{{ m.material.value | escape }}</dd></div>{%- endif -%}
        {%- if current.sku != blank -%}<div><dt>{{ 'product.reference' | t }}</dt><dd>{{ current.sku | escape }}</dd></div>{%- endif -%}
      </dl>

      {%- form 'product', product, id: 'buy', class: 'buy', data-buy: '' -%}
        {%- if product.has_only_default_variant or product.variants.size == 1 -%}
          <input type="hidden" name="id" value="{{ current.id }}">
        {%- else -%}
          <fieldset class="sizes"><legend>{{ product.options | join: ' / ' | escape }}</legend>
            {%- for variant in product.variants -%}
              <label><input type="radio" name="id" value="{{ variant.id }}"{% if variant.id == current.id %} checked{% endif %}{% unless variant.available %} disabled{% endunless %}><span>{{ variant.title | escape }}</span></label>
            {%- endfor -%}
          </fieldset>
        {%- endif -%}
        {%- if product.available -%}
          <div class="buy__row"><button class="btn" type="submit" name="add">{{ 'product.add' | t }}</button>{% render 'save-button', product: product %}</div>
          {%- if section.settings.express -%}{{ form | payment_button }}{%- endif -%}
        {%- else -%}
          <div class="buy__row"><button class="btn" type="button" disabled>{{ 'product.sold' | t }}</button>{% render 'save-button', product: product %}</div>
          <p><a class="link" href="{{ product.vendor | url_for_vendor }}">{{ 'product.more_from' | t: vendor: product.vendor | escape }}</a></p>
        {%- endif -%}
        <p class="buy__error" role="alert" data-error hidden></p>
      {%- endform -%}
      <div class="info__actions">
        {%- if contact != blank -%}<a class="link" href="{{ contact }}?piece={{ product.title | url_encode }}">{{ 'product.ask' | t }}</a>{%- endif -%}
        <button type="button" class="link" data-share hidden>{{ 'product.share' | t }}</button>
      </div>

      <div class="folds">
        {%- if product.description != blank -%}
          <details open><summary>{{ 'product.description' | t }}<span class="plus" aria-hidden="true"></span></summary><div class="rte">{{ product.description }}</div></details>
        {%- endif -%}
        {%- if m.measurements.value != blank -%}
          <details open><summary>{{ 'product.measurements' | t }}<span class="plus" aria-hidden="true"></span></summary>
            <div class="measure" data-measure>
              <div class="units" role="group" aria-label="{{ 'product.units' | t }}"><button type="button" data-unit="cm" aria-pressed="true">cm</button><button type="button" data-unit="in" aria-pressed="false">in</button></div>
              <table><tbody>
                {%- assign lines = m.measurements.value | newline_to_br | strip_newlines | split: '<br />' -%}
                {%- for line in lines -%}
                  {%- assign pair = line | split: ':' -%}
                  {%- if pair[1] != blank -%}<tr><th scope="row">{{ pair[0] | strip | escape }}</th><td data-cm="{{ pair[1] | replace: 'cm', '' | strip | escape }}">{{ pair[1] | replace: 'cm', '' | strip | escape }} cm</td></tr>{%- endif -%}
                {%- endfor -%}
              </tbody></table>
              <p class="small">{{ 'product.measured_flat' | t }}</p>
            </div>
          </details>
        {%- endif -%}
        <details id="condition"><summary>{{ 'product.condition' | t }}<span class="plus" aria-hidden="true"></span></summary>
          {%- if m.condition_notes.value != blank -%}<p>{{ m.condition_notes.value | escape | newline_to_br }}</p>{%- endif -%}
          <dl class="scale">
            {%- assign grades = 'New with tags|Excellent|Very good|Good|Worn' | split: '|' -%}
            {%- assign grade_keys = 'new|excellent|very_good|good|worn' | split: '|' -%}
            {%- for grade in grades -%}
              {%- assign key = 'condition.' | append: grade_keys[forloop.index0] -%}
              <div{% if m.condition.value == grade %} class="is-on"{% endif %}><dt>{{ grade }}</dt><dd>{{ key | t }}</dd></div>
            {%- endfor -%}
          </dl>
        </details>
        {%- if section.settings.authenticity != blank -%}
          <details><summary>{{ 'product.authenticity' | t }}<span class="plus" aria-hidden="true"></span></summary><div class="rte">{{ section.settings.authenticity }}</div></details>
        {%- endif -%}
        {%- if section.settings.shipping != blank -%}
          <details><summary>{{ 'product.shipping_returns' | t }}<span class="plus" aria-hidden="true"></span></summary><div class="rte">{{ section.settings.shipping }}</div></details>
        {%- endif -%}
      </div>
    </div>
  </div>
  {%- if product.available -%}
    <div class="buybar" data-buybar hidden><span>{% render 'price', product: product %}</span><button class="btn" type="submit" form="buy">{{ 'product.add' | t }}</button>{% render 'save-button', product: product %}</div>
  {%- endif -%}
</div>
<dialog class="zoom" id="zoom" aria-label="{{ 'product.photos' | t }}"><button type="button" data-close>{{ 'general.close' | t }}</button><img src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt="" width="1" height="1"></dialog>
<script type="application/ld+json">{{ product | structured_data }}<\/script>
{% schema %}
{
  "name": "Product",
  "settings": [
    { "type": "checkbox", "id": "express", "label": "Show express buttons (Apple Pay, TWINT, PayPal)", "default": true },
    { "type": "richtext", "id": "authenticity", "label": "Authenticity text", "default": "<p>We check labels, stitching, hardware and materials on every piece before we list it. camellion is an independent reseller and is not affiliated with the brand.</p>" },
    { "type": "richtext", "id": "shipping", "label": "Shipping and returns text", "default": "<p>Shipping costs and delivery times are shown at checkout before you pay.</p>" }
  ]
}
{% endschema %}
`,"sections/main-saved.liquid":`<header class="pagehead"><h1>{{ page.title | escape }}</h1></header>
<ul class="grid grid--shop" role="list" data-saved-list></ul>
<div class="empty" data-saved-empty hidden><p>{{ 'saved.empty' | t }}</p><p><a class="link" href="{{ routes.all_products_collection_url }}">{{ 'general.shop_all' | t }}</a></p></div>
{% schema %}
{ "name": "Saved pieces", "settings": [] }
{% endschema %}
`,"sections/main-search.liquid":`<div data-results="{{ section.id }}">
  <header class="pagehead">
    <h1>{% if search.performed %}\u201C{{ search.terms | escape }}\u201D{% else %}{{ 'search.title' | t }}{% endif %}</h1>
    {%- if search.performed -%}<p>{{ 'collection.count' | t: count: search.results_count }}</p>{%- endif -%}
    <form class="searchline" action="{{ routes.search_url }}" method="get" role="search">
      <label class="sr" for="q-page">{{ 'search.title' | t }}</label>
      <input id="q-page" type="search" name="q" value="{{ search.terms | escape }}" placeholder="{{ 'search.placeholder' | t }}">
      <input type="hidden" name="type" value="product">
      <button type="submit">{{ 'search.submit' | t }}</button>
    </form>
  </header>
  {%- if search.performed -%}
    {%- paginate search.results by 24 -%}
      {%- capture clear -%}{{ routes.search_url }}?q={{ search.terms | url_encode }}&type=product{%- endcapture -%}
      {%- liquid
        assign filtered = false
        for filter in search.filters
          if filter.active_values.size > 0 or filter.min_value.value != nil or filter.max_value.value != nil
            assign filtered = true
          endif
        endfor
      -%}
      {%- if search.results_count > 0 or filtered -%}{% render 'filters', results: search, action: routes.search_url, clear: clear %}{%- endif -%}
      {%- if search.results_count > 0 -%}
        <ul class="grid grid--shop" role="list">
          {%- for item in search.results -%}
            <li>{%- if item.object_type == 'product' -%}{% render 'product-card', product: item %}{%- else -%}<a class="link" href="{{ item.url }}">{{ item.title | escape }}</a>{%- endif -%}</li>
          {%- endfor -%}
        </ul>
        {% render 'pages', paginate: paginate %}
      {%- else -%}
        <div class="empty"><p>{{ 'search.empty' | t }}</p><p><a class="link" href="{{ routes.all_products_collection_url }}">{{ 'general.shop_all' | t }}</a></p></div>
      {%- endif -%}
    {%- endpaginate -%}
  {%- endif -%}
</div>
{% schema %}
{ "name": "Search", "settings": [] }
{% endschema %}
`,"sections/photo-pair.liquid":`<section class="block pair">
  {%- for block in section.blocks -%}
    <figure {{ block.shopify_attributes }}>
      {%- if block.settings.image != blank -%}
        {{ block.settings.image | image_url: width: 1800 | image_tag: loading: 'lazy', sizes: '(min-width: 990px) 42vw, 100vw', widths: '500,900,1300,1800' }}
      {%- else -%}
        {{ 'lifestyle-1' | placeholder_svg_tag: 'placeholder' }}
      {%- endif -%}
      {%- if block.settings.caption != blank -%}<figcaption>{{ block.settings.caption | escape }}</figcaption>{%- endif -%}
    </figure>
  {%- endfor -%}
</section>
{% schema %}
{
  "name": "Photos",
  "max_blocks": 2,
  "blocks": [ { "type": "photo", "name": "Photo", "settings": [ { "type": "image_picker", "id": "image", "label": "Photo" }, { "type": "text", "id": "caption", "label": "Caption" } ] } ],
  "presets": [ { "name": "Photos", "blocks": [ { "type": "photo" }, { "type": "photo" } ] } ]
}
{% endschema %}
`,"sections/predictive-search.liquid":`{%- if predictive_search.performed -%}
  {%- assign found = predictive_search.resources -%}
  {%- if found.products.size > 0 or found.collections.size > 0 -%}
    {%- if found.collections.size > 0 -%}
      <ul class="hits hits--c" role="list">{%- for c in found.collections -%}<li><a href="{{ c.url }}">{{ c.title | escape }}</a></li>{%- endfor -%}</ul>
    {%- endif -%}
    <ul class="hits" role="list">
      {%- for item in found.products -%}
        {%- assign title = item.title | remove_first: item.vendor | replace: '  ', ' ' | strip -%}
        <li><a href="{{ item.url }}">
          <span class="hits__img">{%- if item.featured_image -%}{{ item.featured_image | image_url: width: 160 | image_tag: loading: 'lazy', alt: '' }}{%- endif -%}</span>
          <span><strong>{{ item.vendor | escape }}</strong><br>{{ title | escape }}</span>
          <span>{% if item.available %}{{ item.price | money }}{% else %}{{ 'product.sold' | t }}{% endif %}</span>
        </a></li>
      {%- endfor -%}
    </ul>
    <p><a class="link" href="{{ routes.search_url }}?q={{ predictive_search.terms | url_encode }}&type=product">{{ 'search.see_all' | t }}</a></p>
  {%- else -%}
    <p>{{ 'search.empty' | t }}</p>
  {%- endif -%}
{%- endif -%}
{% schema %}
{ "name": "Search suggestions", "settings": [] }
{% endschema %}
`,"sections/related-products.liquid":`<div data-recommend="{{ routes.product_recommendations_url }}?section_id={{ section.id }}&product_id={{ product.id }}&limit=4&intent=related">
  {%- if recommendations.performed and recommendations.products_count > 0 -%}
    <section class="block">
      <div class="block__head"><h2>{{ 'product.related' | t }}</h2></div>
      <ul class="grid grid--4" role="list">
        {%- for item in recommendations.products -%}<li>{% render 'product-card', product: item, sizes: '(min-width: 990px) 20vw, 50vw' %}</li>{%- endfor -%}
      </ul>
    </section>
  {%- endif -%}
</div>
{% schema %}
{ "name": "Related pieces", "settings": [] }
{% endschema %}
`,"sections/saved-card.liquid":`{%- if product -%}{% render 'product-card', product: product %}{%- endif -%}
{% schema %}
{ "name": "Saved card", "settings": [] }
{% endschema %}
`,"sections/text-columns.liquid":`<section class="block textcols">
  <h2>{{ section.settings.title | escape }}</h2>
  <div class="rte">{{ section.settings.text }}
    {%- if section.settings.link != blank and section.settings.link_label != blank -%}
      <p><a class="link" href="{{ section.settings.link }}">{{ section.settings.link_label | escape }}</a></p>
    {%- endif -%}
  </div>
</section>
{% schema %}
{
  "name": "Text",
  "settings": [
    { "type": "text", "id": "title", "label": "Title", "default": "Title" },
    { "type": "richtext", "id": "text", "label": "Text", "default": "<p>Text</p>" },
    { "type": "text", "id": "link_label", "label": "Link text" },
    { "type": "url", "id": "link", "label": "Link" }
  ],
  "presets": [ { "name": "Text" } ]
}
{% endschema %}
`,"snippets/brand.liquid":`{%- if settings.logo != blank -%}
  {{ settings.logo | image_url: width: 400 | image_tag: alt: shop.name, width: settings.logo_width, height: nil, class: 'brand__img', loading: 'eager' }}
{%- elsif settings.name_case == 'upper' -%}
  CAMELLION
{%- else -%}
  camellion
{%- endif -%}
`,"snippets/cart-lines.liquid":`<ul class="lines" role="list">
  {%- for item in cart.items -%}
    {%- assign title = item.product.title | remove_first: item.product.vendor | replace: '  ', ' ' | strip -%}
    <li class="line">
      <a class="line__img" href="{{ item.url }}" tabindex="-1" aria-hidden="true">
        {%- if item.image -%}{{ item.image | image_url: width: 240 | image_tag: loading: 'lazy', alt: '' }}{%- else -%}{{ 'product-apparel-2' | placeholder_svg_tag: 'placeholder' }}{%- endif -%}
      </a>
      <div class="line__text">
        <strong>{{ item.vendor | escape }}</strong>
        <a href="{{ item.url }}">{{ title | escape }}</a>
        {%- if item.product.metafields.custom.fits.value != blank -%}<span>{{ item.product.metafields.custom.fits.value | escape }}</span>{%- endif -%}
        {%- if item.quantity > 1 -%}<span>{{ 'cart.quantity' | t: count: item.quantity }}</span>{%- endif -%}
        {%- for d in item.line_level_discount_allocations -%}<span>{{ d.discount_application.title | escape }} \u2212{{ d.amount | money }}</span>{%- endfor -%}
      </div>
      <div class="line__end"><span>{{ item.final_line_price | money }}</span><a class="link" href="{{ item.url_to_remove }}" data-remove="{{ item.key }}" aria-label="{{ 'cart.remove' | t }}: {{ item.product.title | escape }}">{{ 'cart.remove' | t }}</a></div>
    </li>
  {%- endfor -%}
</ul>
`,"snippets/cart-total.liquid":`{%- for d in cart.cart_level_discount_applications -%}<p class="total"><span>{{ d.title | escape }}</span><span>\u2212{{ d.total_allocated_amount | money }}</span></p>{%- endfor -%}
<p class="total total--main"><span>{{ 'cart.total' | t }}</span><span>{{ cart.total_price | money_with_currency }}</span></p>
<p class="small">{% if cart.taxes_included %}{{ 'cart.note_tax_in' | t }}{% else %}{{ 'cart.note_tax_out' | t }}{% endif %}</p>
`,"snippets/filters.liquid":`{% doc %}
  Filter panel and sort for collection and search.
  @param {object} results - collection or search
  @param {string} action - form url
  @param {string} clear - url without filters
{% enddoc %}
{%- liquid
  assign active = 0
  for filter in results.filters
    if filter.type == 'price_range'
      if filter.min_value.value != nil or filter.max_value.value != nil
        assign active = active | plus: 1
      endif
    else
      assign active = active | plus: filter.active_values.size
    endif
  endfor
  assign sort_by = results.sort_by | default: results.default_sort_by
-%}
<form class="filters" action="{{ action }}" method="get" data-filters>
  {%- if results.terms -%}<input type="hidden" name="q" value="{{ results.terms | escape }}"><input type="hidden" name="type" value="product">{%- endif -%}
  <div class="filters__bar">
    {%- if results.filters.size > 0 -%}
      <details class="filters__panel" data-keep="filters">
        <summary>{{ 'filters.title' | t }}{% if active > 0 %} ({{ active }}){% endif %}<span class="plus" aria-hidden="true"></span></summary>
        <div class="filters__cols">
          {%- for filter in results.filters -%}
            <fieldset>
              <legend>{{ filter.label | escape }}</legend>
              {%- case filter.type -%}
                {%- when 'price_range' -%}
                  <div class="filters__price">
                    <label>{{ 'filters.from' | t }}<input type="number" inputmode="numeric" min="0" name="{{ filter.min_value.param_name }}" placeholder="0"{% if filter.min_value.value %} value="{{ filter.min_value.value | divided_by: 100.0 }}"{% endif %}></label>
                    <label>{{ 'filters.to' | t }}<input type="number" inputmode="numeric" min="0" name="{{ filter.max_value.param_name }}" placeholder="{{ filter.range_max | divided_by: 100.0 | ceil }}"{% if filter.max_value.value %} value="{{ filter.max_value.value | divided_by: 100.0 }}"{% endif %}></label>
                  </div>
                {%- when 'boolean' -%}
                  <label class="check"><input type="checkbox" name="{{ filter.param_name }}" value="{{ filter.true_value.value }}"{% if filter.true_value.active %} checked{% endif %}><span>{{ filter.true_value.label | escape }}</span></label>
                {%- else -%}
                  <div class="filters__list">
                    {%- for value in filter.values -%}
                      <label class="check"><input type="checkbox" name="{{ value.param_name }}" value="{{ value.value | escape }}"{% if value.active %} checked{% endif %}{% if value.count == 0 and value.active == false %} disabled{% endif %}><span>{{ value.label | escape }} <small>{{ value.count }}</small></span></label>
                    {%- endfor -%}
                  </div>
              {%- endcase -%}
            </fieldset>
          {%- endfor -%}
          <div class="filters__go"><button class="btn" type="submit">{{ 'filters.apply' | t }}</button></div>
        </div>
      </details>
    {%- endif -%}
    <label class="filters__sort"><span>{{ 'filters.sort' | t }}</span>
      <select name="sort_by">
        {%- for option in results.sort_options -%}<option value="{{ option.value }}"{% if option.value == sort_by %} selected{% endif %}>{{ option.name | escape }}</option>{%- endfor -%}
      </select>
    </label>
  </div>
  {%- if active > 0 -%}
    <ul class="chips" role="list">
      {%- for filter in results.filters -%}
        {%- if filter.type == 'price_range' -%}
          {%- if filter.min_value.value != nil or filter.max_value.value != nil -%}
            <li><a href="{{ filter.url_to_remove }}" data-filter-link>{{ filter.min_value.value | default: 0 | money }} \u2013 {{ filter.max_value.value | default: filter.range_max | money }}<span aria-hidden="true"> \xD7</span></a></li>
          {%- endif -%}
        {%- else -%}
          {%- for value in filter.active_values -%}
            <li><a href="{{ value.url_to_remove }}" data-filter-link><span class="sr">{{ 'filters.remove' | t }} </span>{{ value.label | escape }}<span aria-hidden="true"> \xD7</span></a></li>
          {%- endfor -%}
        {%- endif -%}
      {%- endfor -%}
      <li><a class="link" href="{{ clear }}" data-filter-link>{{ 'filters.clear' | t }}</a></li>
    </ul>
  {%- endif -%}
</form>
`,"snippets/head.liquid":`<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="{% if request.page_type == 'index' or request.page_type == 'password' %}{{ settings.color_ink }}{% else %}{{ settings.color_paper }}{% endif %}">
<link rel="canonical" href="{{ canonical_url }}">
{%- if settings.favicon != blank %}
<link rel="icon" type="image/png" href="{{ settings.favicon | image_url: width: 96, height: 96 }}">
{%- else %}
<link rel="icon" type="image/svg+xml" href="{{ 'favicon.svg' | asset_url }}">
{%- endif %}
<title>{{ page_title }}{% if current_tags %} \u2013 {{ current_tags | join: ', ' }}{% endif %}{% if current_page != 1 %} \u2013 {{ 'general.page' | t: number: current_page }}{% endif %}{% unless page_title contains shop.name %} \u2013 {{ shop.name }}{% endunless %}</title>
{%- if page_description %}
<meta name="description" content="{{ page_description | escape }}">
{%- endif %}
{% render 'meta-tags' %}
{{ 'inter-tight.woff2' | asset_url | preload_tag: as: 'font', type: 'font/woff2', crossorigin: 'anonymous' }}
<style>
@font-face{font-family:"Inter Tight";src:url("{{ 'inter-tight.woff2' | asset_url }}") format("woff2");font-weight:100 900;font-display:swap}
@font-face{font-family:"Inter Tight";src:url("{{ 'inter-tight-ext.woff2' | asset_url }}") format("woff2");font-weight:100 900;font-display:swap;unicode-range:U+0100-02BA,U+1E00-1E9F,U+20A0-20C0}
:root{--black:{{ settings.color_ink }};--white:{{ settings.color_paper }};--accent:{{ settings.color_accent }};--accent-flip:rgb({{ 255 | minus: settings.color_accent.red }} {{ 255 | minus: settings.color_accent.green }} {{ 255 | minus: settings.color_accent.blue }});--ink:var(--black);--paper:var(--white);--media:{{ settings.color_media }};--ink-rgb:{{ settings.color_ink.red }} {{ settings.color_ink.green }} {{ settings.color_ink.blue }}}
.night{--ink:var(--white);--paper:var(--black);--ink-rgb:{{ settings.color_paper.red }} {{ settings.color_paper.green }} {{ settings.color_paper.blue }}}
</style>
<script>try{if(localStorage.getItem('camellion-lights')==='off')document.documentElement.classList.add('night')}catch(e){}<\/script>
{{ 'base.css' | asset_url | stylesheet_tag }}
<script src="{{ 'theme.js' | asset_url }}" defer="defer"><\/script>
`,"snippets/localization.liquid":`{% doc %}
  Country and language selectors.
  @param {string} id - unique prefix
{% enddoc %}
{%- if localization.available_countries.size > 1 or localization.available_languages.size > 1 -%}
  {%- assign form_id = 'loc-' | append: id -%}
  {%- form 'localization', id: form_id, class: 'loc' -%}
    {%- if localization.available_countries.size > 1 -%}
      <label for="{{ form_id }}-c" class="sr">{{ 'localization.country' | t }}</label>
      <select id="{{ form_id }}-c" name="country_code" data-autosubmit>
        {%- for country in localization.available_countries -%}
          <option value="{{ country.iso_code }}"{% if country.iso_code == localization.country.iso_code %} selected{% endif %}>{{ country.name }} ({{ country.currency.iso_code }})</option>
        {%- endfor -%}
      </select>
    {%- endif -%}
    {%- if localization.available_languages.size > 1 -%}
      <label for="{{ form_id }}-l" class="sr">{{ 'localization.language' | t }}</label>
      <select id="{{ form_id }}-l" name="locale_code" data-autosubmit>
        {%- for language in localization.available_languages -%}
          <option value="{{ language.iso_code }}"{% if language.iso_code == localization.language.iso_code %} selected{% endif %}>{{ language.endonym_name | capitalize }}</option>
        {%- endfor -%}
      </select>
    {%- endif -%}
    <noscript><button type="submit">{{ 'localization.update' | t }}</button></noscript>
  {%- endform -%}
{%- endif -%}
`,"snippets/logo-animals.liquid":`<svg fill="currentColor" aria-hidden="true" focusable="false" viewBox="0 176.51 2061.85 823.49"><path d="M794.40192,183.26601c-7.15581,11.01316 8.13973,20.22581 5.05011,31.14063c-1.76845,6.24748 -5.98318,12.07885 -8.77985,17.92109c-4.58073,9.56912 -8.05665,19.51412 -10.66519,29.79056c-9.52401,37.52014 -11.91174,77.56237 -29.349,112.73914c-10.72557,21.63704 -27.90375,39.15558 -53.38207,40.01337c-5.26589,0.17729 -10.593,-0.2214 -15.74273,-1.35756c-45.22802,-9.97838 -64.12534,-57.6089 -95.77175,-86.08371c-14.26786,-12.83794 -31.70277,-22.23326 -50.36278,-26.8041c-19.76062,-4.84044 -39.96682,-5.03551 -58.60394,-13.97702c-17.47949,-8.38611 -32.50074,-20.51851 -46.05418,-34.24121c-17.14491,-17.35901 -33.12866,-36.87192 -56.19749,-46.54057c-10.74817,-4.50479 -22.17346,-6.16625 -33.77127,-6.22196c-8.61651,-0.04139 -17.36945,0.65165 -25.71813,2.87257c-50.74848,13.50009 -76.57037,64.10045 -113.93956,96.57747c-7.90945,6.87399 -16.80697,13.08404 -26.13307,17.87072c-8.97073,4.60429 -18.58573,7.84373 -27.68705,12.18165c-8.68005,4.13712 -16.87889,9.23838 -24.58223,14.97994c-16.71887,12.46113 -30.41153,27.89547 -43.62616,43.89189c-15.05373,18.22266 -30.02009,38.45337 -36.86464,61.39213c-5.22606,17.51458 -6.04736,36.08206 -7.25977,54.20965c-0.77059,11.52166 -2.10821,22.98061 -3.29132,34.46547c-2.18996,21.25879 -7.16434,43.07237 -14.88932,63.01407c-3.49057,9.01075 -8.32863,17.29757 -12.11045,26.14799c-2.62792,6.15 -3.46635,12.98967 -4.35194,19.57325c-0.40978,3.04634 -0.94456,6.88655 2.10853,8.68145c3.8855,0.90829 7.31742,-2.21539 10.00672,-4.63294c6.42164,-5.77274 11.93349,-12.60442 16.54004,-19.89576c19.92483,-31.53743 18.05318,-67.51774 19.67235,-103.29575c0.43583,-9.6304 1.20608,-19.17703 2.41629,-28.74164c0.21876,-1.72893 0.39226,-8.4653 2.52796,-9.03375c1.14527,0.87642 1.39178,2.83212 1.71742,4.14385c0.91587,3.68931 1.68777,7.43456 2.3302,11.18083c2.44465,14.25592 3.93048,28.56701 4.91315,42.98513c2.9028,42.59102 -3.77511,87.6498 -22.09653,126.55774c-6.96509,14.79127 -15.1019,29.00229 -23.45252,43.04327c-4.98902,8.38868 -11.40906,17.1545 -14.70089,26.37143c-3.43338,9.61323 -0.48945,20.15029 2.46536,29.47199c3.93311,12.40801 7.82873,24.68903 10.92803,37.34339c6.49591,26.52267 10.21132,54.03519 12.11082,81.26727c0.66936,9.59631 1.36227,19.2093 1.73642,28.82224c0.27882,7.16373 0.03118,14.49271 1.48266,21.54892c1.60872,7.82065 7.61295,12.93324 9.83472,20.24321c2.88305,9.48569 -6.97772,18.93503 -1.79478,28.38533c3.79913,4.91354 10.77804,5.20423 16.51185,5.60188c14.35675,0.99566 28.89053,1.53902 43.2811,1.52945c6.07177,-0.00404 13.86958,0.62447 17.2718,-5.47819c2.3486,-6.46964 -1.65665,-12.71856 -6.36614,-16.956c-9.64516,-8.67838 -22.66266,-12.82086 -31.49433,-22.57113c-8.2178,-9.07255 -10.83406,-21.27505 -13.45649,-32.86495c-2.32575,-10.27875 -4.7649,-20.66537 -5.99955,-31.14503c-4.11232,-34.90491 -6.3689,-71.74431 1.08746,-106.3641c4.56889,-21.21329 12.99208,-41.21144 22.78141,-60.49835c6.09241,-12.00324 12.5278,-23.80564 19.40485,-35.37782c1.35472,-2.27962 4.66691,-10.18504 8.02322,-9.55899c1.93016,1.68186 1.71262,5.16044 1.76157,7.49673c0.13053,6.22987 -0.16926,12.52523 -0.67621,18.73375c-1.32052,16.17216 -3.81846,32.62175 -6.88653,48.55195c-1.78176,9.25135 -5.76811,18.67215 -3.93939,28.21909c2.26829,11.84174 10.57015,21.56338 16.8502,31.49847c8.9815,14.20879 16.93823,29.08193 24.64386,44.01252c10.5566,20.45471 20.36788,41.45498 29.31329,62.66286c3.91591,9.28388 6.67289,19.07977 10.9807,28.1895c3.51861,7.4408 9.60562,13.17277 13.18704,20.43342c4.29679,8.71093 -2.03776,18.56463 4.43973,26.88689c4.43109,4.42019 11.12071,4.65951 17.03759,4.99437c13.4995,0.76399 26.90846,-0.60747 40.39178,-0.84001c5.92689,-0.10222 15.35581,1.68629 19.5689,-3.49969c4.74212,-9.1541 -5.73245,-17.6717 -12.77201,-21.40462c-8.53138,-4.52399 -17.74944,-7.22843 -25.37328,-13.37386c-19.33158,-15.58284 -32.04393,-40.91281 -42.75799,-62.79419c-20.69169,-42.25876 -33.30439,-89.09284 -31.20353,-136.34303c0.91882,-20.66505 5.63186,-40.99667 9.8053,-61.18566c2.97579,-14.39536 5.04932,-29.66544 9.9936,-43.53883c6.08341,-17.06975 16.91667,-32.48638 24.59479,-48.88374c7.15569,-15.28166 12.25071,-31.42343 12.88769,-48.37541c0.16173,-4.30409 -0.03104,-8.61612 0.1454,-12.91638c0.08992,-2.19155 0.19994,-4.61562 2.28733,-5.79491c3.63869,-0.5787 7.39517,2.51361 10.30805,4.331c6.52451,4.07074 13.0627,8.10748 19.74034,11.92459c22.81029,13.03896 47.34516,24.09476 72.87442,30.54887c27.35501,6.91568 54.6753,9.4004 82.65234,12.17631c7.16317,0.71074 14.41261,1.06164 21.53895,2.07611c4.09762,0.58332 8.15287,1.50674 10.85707,4.86102c3.71787,6.68228 -0.04926,17.65497 -1.09008,24.8154c-3.17695,21.85627 -7.78697,43.60436 -12.45264,65.18203c-2.52303,11.66844 -4.99073,23.63339 -9.19853,34.82993c-4.56313,12.14204 -10.72354,23.69288 -12.93357,36.60194c-2.74847,16.05415 -0.37129,32.77642 -1.92563,48.98518c-2.82495,29.45869 -9.52409,59.14235 -16.84159,87.77492c-3.0051,11.75862 -8.33003,24.14731 -7.8842,36.45963c0.28569,7.88993 5.97437,15.56107 4.76451,23.33811c-1.49623,9.61784 -13.10345,18.27425 -7.06865,28.52947c3.9525,4.81766 10.95014,4.58746 16.66725,5.02787c15.25493,1.17514 30.88518,1.6625 46.17074,0.90493c5.94916,-0.29485 13.97617,-0.27846 17.13392,-6.28483c1.60509,-5.02888 -1.06245,-9.81429 -4.37082,-13.52549c-7.22977,-8.11007 -18.45642,-10.11398 -26.06146,-17.43481c-6.93632,-6.67711 -5.35956,-18.30867 -5.02382,-27.06115c1.32981,-34.66744 6.59508,-70.58679 17.94603,-103.43196c6.45563,-18.68004 16.73456,-35.71129 23.15417,-54.32252c3.66246,-10.6179 3.74718,-21.65785 6.2875,-32.47305c3.84687,-16.37772 9.56768,-32.25233 15.54491,-47.95035c6.8314,-17.94131 14.38474,-35.67641 22.49811,-53.07507c1.81509,-3.89236 3.58937,-7.82245 5.55452,-11.64188c0.78393,-1.52364 1.80081,-4.15193 3.782,-4.26772c2.13823,1.22302 2.13643,4.85413 2.31823,7.00833c0.48431,5.73881 0.70067,11.52208 1.01326,17.27317c0.65298,12.01341 0.59763,24.0576 1.00358,36.08076c0.4521,13.38982 1.3628,27.03314 0.05353,40.39623c-1.32063,13.47906 -7.04098,25.95202 -6.47315,39.66785c0.39931,9.64529 3.38098,18.88993 5.92647,28.12912c2.42743,8.81064 4.34989,17.7205 6.11901,26.68365c5.25695,26.63396 7.13734,54.70867 8.33946,81.7921c0.58667,13.21745 -0.58546,27.31823 2.64072,40.23663c1.93665,7.75481 8.58716,14.19043 9.53376,22.04692c1.12714,9.35486 -6.23725,18.23233 -0.52429,27.29703c4.01762,4.74981 10.87631,5.05415 16.67094,5.59146c14.25235,1.32155 28.9959,0.06478 43.27671,-0.47825c6.34696,-0.24134 15.13769,0.57175 18.91091,-5.6527c2.4422,-6.18881 -1.29883,-12.97411 -5.96856,-17.04006c-9.04853,-7.87859 -22.63415,-8.89431 -31.06688,-17.4649c-5.28074,-5.36707 -6.45632,-13.98656 -8.2444,-20.98744c-3.68563,-14.43039 -8.2393,-28.65438 -11.52783,-43.18389c-4.97126,-21.96426 -8.00488,-44.73863 -5.94741,-67.28183c1.62217,-17.77373 6.83647,-34.93837 8.58503,-52.64815c1.61391,-16.34596 -0.81292,-32.68095 0.08748,-49.03658c1.13127,-20.54936 5.58674,-41.09384 9.09577,-61.34008c3.03913,-17.53505 6.49104,-34.97943 9.83708,-52.45752c1.51839,-7.93131 1.60757,-17.91377 6.06408,-24.88181c3.51343,-5.49348 9.73803,-9.39862 14.47888,-13.77545c4.24301,-3.91721 8.29109,-8.038 12.2101,-12.27797c3.84047,-4.15499 7.59895,-8.66646 13.25435,-10.2748c7.65967,-2.17834 16.49919,-0.8494 24.34336,-0.56538c16.9379,0.6133 33.48653,2.23233 50.44221,0.68855c33.21879,-3.02451 64.81417,-16.94412 88.95473,-40.06803c36.96329,-35.40664 56.5765,-87.0599 69.76704,-135.56279c4.26645,-15.68813 8.43153,-31.70531 10.98532,-47.77322c1.23024,-7.74043 1.08657,-18.27395 7.71307,-23.64192c5.19946,-4.21196 12.16327,-5.72081 18.51607,-7.22608c11.20108,-2.65404 22.79084,-3.87098 33.82981,-7.20322c10.45627,-3.15634 20.35406,-9.27237 31.61989,-8.60051c6.24781,0.3726 11.92533,3.25024 18.00851,4.46498c10.40342,2.07744 19.67463,-0.71297 28.20144,-6.64769c3.84449,-2.67578 7.63491,-4.9818 8.80481,-9.83773c2.45926,-10.20769 -3.11722,-19.67549 -8.50219,-27.84347c-6.43005,-9.75318 -12.23581,-19.44069 -21.78722,-26.51571c-9.45751,-7.00546 -20.08723,-11.03167 -31.73316,-12.57544c-10.97982,-1.45547 -22.10345,-0.8072 -33.08876,-2.33283c-6.17114,-0.85704 -12.34813,-1.98563 -18.18998,-4.20174c-8.09675,-3.0715 -15.5753,-7.4552 -24.00645,-9.65521c-9.85524,-2.57161 -20.14758,-1.16271 -29.9839,-3.43195c-6.35161,-1.46531 -12.06371,-6.07106 -18.79037,-5.55469c-7.39978,0.56804 -13.8957,6.74471 -21.35347,5.90029c-8.86573,-1.00384 -18.6639,-7.71684 -26.02863,0.81578z"/><path d="M1203.62677,662.95514c6.1221,2.05985 6.68125,10.08531 8.49041,15.30329c1.59277,4.59387 4.53035,8.74846 7.15717,12.80366c1.04568,1.61429 2.08604,3.23883 3.18793,4.81552c0.62551,0.89504 1.26043,1.80414 2.37864,2.05153c1.30542,-0.03841 2.2912,-1.00635 3.23179,-1.81614c1.5925,-1.37104 3.16701,-2.76376 4.75183,-4.14374c0.8901,-0.77506 2.08386,-2.18633 3.37248,-2.10096c0.74322,0.38431 0.72319,1.30397 0.73104,2.0478c0.0221,2.09499 -0.115,4.17559 0.05549,6.26975c0.45965,5.64577 2.96079,10.79083 5.85869,15.56942c0.96468,1.59073 2.13123,4.25553 4.09029,4.74799c1.31989,0.01406 2.35405,-0.8866 3.35126,-1.65377c1.94333,-1.49504 3.8675,-3.01532 5.80534,-4.5175c0.85647,-0.66392 2.55236,-2.44967 3.74487,-1.84912c0.62446,0.78037 0.34812,1.97588 0.22697,2.88917c-0.29928,2.25621 -0.5889,4.50987 -0.72588,6.78339c-0.43698,7.25257 2.05568,14.19634 5.05167,20.68579c0.81784,1.77148 1.88303,5.41395 3.99771,5.9522c1.13431,-0.01125 2.01154,-0.73218 2.87323,-1.39946c1.52197,-1.1786 2.99985,-2.41361 4.51512,-3.60083c0.72876,-0.57099 1.89578,-1.75389 2.9092,-1.3718c0.74067,0.80768 0.25014,2.34828 0.08717,3.30378c-0.44174,2.58991 -0.88704,5.17614 -1.14841,7.79222c-0.80601,8.06759 1.09001,15.55629 4.08872,22.99837c0.7865,1.9519 1.7185,5.87707 3.7826,6.81653c1.10107,0.15803 1.92808,-0.6001 2.70701,-1.28485c1.31285,-1.15413 2.56695,-2.37449 3.87036,-3.53932c0.72157,-0.64486 1.79482,-1.84408 2.8638,-1.4344c0.84364,0.80605 0.7002,2.31625 0.73671,3.39065c0.08333,2.45217 0.1675,4.89881 0.38734,7.34351c0.78671,8.74846 3.58424,16.60133 7.50568,24.41783c0.86248,1.71915 1.70778,3.4537 2.65389,5.12896c0.52269,0.92551 1.06,1.92592 2.12299,2.27479c2.08553,0.07967 3.17741,-3.20938 5.21806,-2.66928c1.01003,0.68964 1.20272,2.1413 1.44051,3.25743c0.61964,2.90851 0.96115,5.88117 1.05379,8.85249c0.38051,12.20476 -0.57339,24.61517 -3.00801,36.58224c-3.60658,17.72771 -11.96733,33.491 -20.38711,49.31554c-6.37739,11.98598 -12.61929,23.91493 -23.33958,32.64063c-6.50015,5.29075 -13.96245,10.41623 -21.53142,14.0444c-6.40685,3.07111 -13.76049,4.74496 -19.02487,9.78682c-4.96328,4.75349 -11.06904,11.68282 -7.66758,18.93997c0.81497,1.73877 1.99093,3.29445 3.28291,4.70535c1.40563,1.53501 2.96761,3.0038 4.69682,4.16968c4.30003,2.89918 9.66726,3.05593 14.65333,2.47451c6.61068,-0.77087 13.1007,-2.43897 19.78377,-2.49634c8.62915,-0.07407 17.72728,1.55452 26.09254,-1.24555c6.31842,-2.11494 11.70264,-6.45981 16.46168,-10.99752c3.70386,-3.5316 7.14062,-7.18489 9.87759,-11.53342c4.29984,-6.83162 7.36029,-14.32339 11.2091,-21.40006c3.08785,-5.67753 6.83355,-11.03756 10.51805,-16.34016c8.25945,-11.88668 16.8849,-23.78109 26.49931,-34.61806c7.91163,-8.91768 16.64976,-17.02958 24.97408,-25.5495c8.12067,-8.31149 15.18431,-17.35913 22.65449,-26.23209c1.91693,-2.27689 3.84895,-4.54509 5.80846,-6.78548c0.75089,-0.85852 1.59979,-2.0417 2.83368,-2.09891c1.03944,0.29284 1.4797,1.36356 1.88855,2.27665c1.0695,2.38851 1.95804,4.88061 2.73417,7.37844c1.35097,4.34783 2.13574,8.85324 3.03583,13.30925c1.24829,6.17983 2.46442,12.36669 3.49057,18.58798c2.15134,13.04307 2.46347,26.07951 3.39907,39.22828c0.61871,8.69522 1.55435,18.33191 -3.26448,26.1025c-3.69764,5.96262 -10.18892,8.96648 -16.30645,11.83876c-4.77797,2.24333 -9.24469,4.94625 -13.89804,7.41719c-5.67704,3.01453 -11.22207,5.63902 -15.0828,10.99279c-1.86253,2.58282 -4.00405,5.57395 -4.00149,8.89642c0.00442,5.74674 7.50814,10.57168 12.35492,12.16676c8.70806,2.86583 18.25768,-0.58212 27.05313,-1.24133c6.15539,-0.46134 12.21321,0.57059 18.32297,1.12605c5.33859,0.48535 11.0735,0.35713 15.70977,-2.67029c3.98006,-2.59892 6.67422,-6.72622 8.90457,-10.82715c2.43595,-4.47896 4.59664,-9.06194 5.52917,-14.1088c2.18029,-11.79967 -0.63714,-23.78023 -0.33411,-35.64535c0.31794,-12.44879 4.2198,-25.07646 7.8301,-36.90593c2.89262,-9.47796 5.34678,-19.34269 9.17727,-28.49179c2.90546,-6.93968 6.83058,-13.44552 10.80926,-19.81214c3.0632,-4.90168 6.18193,-9.76914 9.14692,-14.73146c1.30572,-2.1853 2.41037,-5.30941 4.6431,-6.69613c1.41718,-0.64179 2.97756,-0.6218 4.5061,-0.67795c2.27574,-0.08359 4.55095,-0.1676 6.82421,-0.30529c8.22046,-0.49789 16.42945,-1.02226 24.63522,-1.73177c23.89324,-2.06592 47.62446,-6.08051 71.21002,-10.34829c8.44668,-1.52841 16.85207,-3.22854 25.25445,-4.98042c2.05707,-0.4289 4.11493,-0.85368 6.17106,-1.28709c1.45661,-0.30703 2.95402,-0.72234 4.39946,-0.1838c2.5502,1.46395 4.09565,5.47474 5.56393,7.92553c4.14824,6.92408 8.0676,13.93243 11.65499,21.16411c5.51592,11.11934 11.34445,22.20051 14.82732,34.16641c6.28576,21.59559 5.23802,46.30561 -4.28966,66.79783c-2.49079,5.35721 -5.82004,10.54534 -10.59554,14.14168c-4.34751,3.27403 -9.59684,5.08426 -14.61337,7.04839c-4.58402,1.79479 -8.88523,4.10152 -13.33895,6.17881c-4.25133,1.98289 -8.74903,3.7725 -12.35206,6.85771c-3.51649,3.01111 -8.18001,8.79841 -7.7175,13.72805c0.49744,5.30188 7.41646,9.77451 11.9804,11.38837c8.6373,3.05424 18.27806,-0.35823 27.03278,-1.09023c10.45039,-0.87377 21.70083,2.99139 31.8503,-0.53443c6.91802,-2.40325 11.5545,-8.45053 16.0223,-13.91646c3.90854,-4.78173 7.2967,-9.80388 10.06606,-15.33247c6.12243,-12.22246 9.74744,-25.54629 16.13887,-37.64466c10.23344,-19.37092 23.42157,-37.01348 33.08369,-56.71168c6.40202,-13.05183 11.57724,-26.67419 18.21138,-39.61705c1.67804,-3.27377 3.46812,-6.48748 5.4383,-9.59528c0.7023,-1.10782 1.45585,-2.65256 2.83622,-2.97419c1.1093,0.06367 1.82694,0.9395 2.52373,1.71854c1.16688,1.30463 2.3154,2.62292 3.51113,3.90173c5.02785,5.37722 10.38424,10.41863 15.58508,15.62458c5.07431,5.0793 10.0611,10.27011 14.29252,16.08802c4.00658,5.50877 7.29967,11.58023 10.38835,17.64043c3.33148,6.5366 6.2832,13.34865 8.07805,20.48138c1.28505,5.10679 1.83518,10.33938 2.23237,15.57944c0.81423,10.74178 0.4026,22.71761 -5.90032,31.92087c-4.31702,6.30354 -11.19819,10.01128 -17.58805,13.85113c-4.80886,2.88978 -9.38924,6.10965 -14.33138,8.77763c-5.95934,3.21712 -10.98828,6.38685 -14.82954,12.10443c-1.2478,1.8573 -2.51967,3.83625 -3.00411,6.05203c-1.31101,5.99644 5.4567,10.73212 10.14551,12.9769c1.10174,0.52746 2.25947,0.93347 3.44601,1.22241c9.0792,2.21087 18.53525,-1.41904 27.63545,-1.75076c9.65734,-0.35203 20.44471,3.14713 29.62301,-1.07013c4.79221,-2.20193 8.46848,-6.28404 11.53468,-10.4645c3.32324,-4.53092 6.34064,-9.26775 8.00504,-14.67465c4.16477,-13.52946 1.46436,-27.94282 2.78905,-41.80292c0.9672,-10.11974 4.67395,-19.24906 8.64289,-28.50644c4.04485,-9.43443 8.3237,-19.15484 8.23437,-29.62063c-0.14399,-16.86877 -11.10359,-30.88393 -19.64399,-44.53644c-4.66369,-7.45528 -8.53329,-15.25211 -12.60979,-23.03227c-4.14531,-7.91148 -8.44179,-15.74726 -12.45369,-23.72796c-4.12131,-8.19835 -8.56499,-16.65352 -10.94798,-25.55466c-2.93767,-10.97301 -3.14451,-22.61181 -3.43865,-33.90197c-0.12321,-4.72909 -0.23711,-9.45488 -0.52462,-14.17774c-0.07599,-1.24818 -0.69761,-3.88211 0.32792,-4.8496c0.60231,-0.1468 1.04186,0.3537 1.4092,0.77481c0.89964,1.03131 1.61827,2.24583 2.31928,3.41614c3.16033,5.27605 5.30671,11.03959 7.24929,16.85202c2.33118,6.97516 4.21733,14.09437 6.7566,21.00126c2.77526,7.54881 6.15546,14.89849 9.13226,22.3729c3.88209,9.74752 7.68301,19.59267 12.68634,28.83612c8.20933,15.16641 17.43483,30.91254 30.01086,42.89553c8.53149,8.12918 18.58139,15.27327 29.3449,20.11057c4.81819,2.16537 10.03041,3.10943 14.86838,5.14581c2.58028,1.08608 4.49962,3.20267 7.14414,4.21964c4.72895,1.81854 10.00806,1.85649 14.97132,2.55448c4.05706,0.57055 7.79141,1.73399 11.58059,3.26664c6.81566,2.7568 13.46886,5.93366 20.46646,8.22304c5.33568,1.74566 10.84707,2.79318 16.36804,3.75405c2.93195,0.51028 5.88028,0.94524 8.82852,1.35015c1.32308,0.18171 2.9637,0.56546 4.0801,-0.36457c0.83746,-1.18275 0.52352,-2.82606 0.40038,-4.18327c-0.22156,-2.44198 -0.44735,-4.88333 -0.66284,-7.3259c-0.10789,-1.22289 -0.35359,-2.60017 0.33564,-3.69135c0.95197,-0.86836 2.31482,-0.57587 3.48305,-0.39792c2.94152,0.44808 5.875,0.96466 8.81054,1.45069c1.06303,0.176 3.41277,0.93535 4.14004,-0.20268c0.26674,-1.80478 -2.43168,-4.25702 -3.46801,-5.55954c-3.91837,-4.9248 -8.12004,-9.68662 -12.90591,-13.78966c-9.49388,-8.13932 -23.16966,-14.72033 -35.88439,-14.28639c-7.92832,0.27059 -15.42697,3.14143 -23.26675,4.00244c-6.05421,0.66491 -12.34466,-1.43935 -18.31107,-0.07597c-1.35895,0.31053 -2.62145,0.86667 -3.72601,1.72248c-1.05707,0.81901 -1.8773,1.78536 -3.23702,2.06962c-2.16766,0.12621 -4.41398,-0.95586 -6.38017,-1.76115c-4.86143,-1.99109 -9.44861,-4.62833 -13.75056,-7.63373c-5.58947,-3.90489 -10.92628,-8.26548 -15.45096,-13.38441c-6.61436,-7.48305 -11.65364,-16.24864 -16.35864,-25.00836c-2.57122,-4.78707 -5.17698,-9.54286 -7.33593,-14.53495c-5.08337,-11.75412 -8.56932,-24.06668 -12.70544,-36.16502c-5.76895,-16.87443 -11.11744,-33.98887 -17.4864,-50.64622c-2.87959,-7.53128 -6.21207,-14.85822 -9.43049,-22.24717c-5.50716,-12.6435 -10.88866,-25.55864 -18.95246,-36.8365c-4.63682,-6.48495 -10.4121,-11.72812 -15.96079,-17.38977c-2.9446,-3.00455 -5.31387,-6.48827 -8.34886,-9.42632c-5.55198,-5.37463 -12.08687,-9.58733 -18.94063,-13.10135c-9.5779,-4.91073 -19.89119,-9.06103 -30.34877,-11.65005c-27.47042,-6.80095 -56.2876,-5.35146 -84.13049,-2.30626c-39.23793,4.29149 -78.49457,11.86582 -118.09384,11.70866c-12.66103,-0.05025 -25.12938,-1.59635 -37.68536,-3.02543c-3.65443,-0.41594 -7.3038,-0.87637 -10.95845,-1.2909c-2.35806,-0.26746 -4.97012,-0.32737 -7.19955,-1.19946c-3.60911,-1.41178 -6.9195,-4.35112 -10.16764,-6.44837c-5.59626,-3.61339 -11.35568,-6.95006 -17.41668,-9.72367c-4.77176,-2.18363 -9.62259,-4.24921 -14.64101,-5.80015c-2.85623,-0.88272 -6.39488,-1.15223 -8.92732,-2.79738c-2.85354,-1.85375 -5.23591,-4.75732 -7.7396,-7.05422c-4.77426,-4.37994 -9.68568,-8.62925 -15.03675,-12.29673c-8.48904,-5.81816 -17.58139,-11.10529 -27.56952,-13.84366c-3.54408,-0.97165 -7.17794,-1.62752 -10.80582,-2.19459c-1.06201,-0.166 -3.36545,-0.13379 -4.08316,-1.06844c0.12981,-0.77321 2.69601,-0.6321 3.2582,-0.65663c2.61849,-0.11427 5.24864,-0.12487 7.86266,-0.32323c0.79163,-0.06007 2.10294,-0.05038 2.40647,-0.95293c-0.15142,-1.24693 -1.78993,-2.16597 -2.69824,-2.86236c-2.9171,-2.2365 -5.87639,-4.43113 -8.89996,-6.5218c-13.15712,-9.0976 -28.8092,-16.42896 -44.88435,-18.04766c-4.88186,-0.49158 -9.79632,-0.5216 -14.69667,-0.42722c-1.1654,0.02245 -4.40118,0.63437 -5.22685,-0.38395c0.03673,-1.05931 2.70365,-1.71333 3.48504,-2.01762c2.93609,-1.14337 5.89114,-2.23918 8.81801,-3.40612c0.86688,-0.34562 2.46394,-0.75636 2.63645,-1.83561c-0.3905,-1.30081 -2.63855,-1.79694 -3.75367,-2.22301c-3.76129,-1.43713 -7.54174,-2.83337 -11.36376,-4.10107c-16.54309,-5.48708 -35.08422,-7.94801 -52.30244,-4.37727c-5.31825,1.10291 -10.51442,2.70038 -15.67744,4.37058c-1.0607,0.34313 -4.12403,1.93738 -5.07424,0.95784c-0.24922,-1.12446 1.28177,-2.46718 1.93224,-3.23635c1.80936,-2.13955 3.64824,-4.25459 5.44742,-6.40271c0.59787,-0.71383 1.79561,-1.81407 1.6433,-2.84013c-0.38435,-0.43532 -1.03717,-0.1892 -1.51491,-0.03199c-1.30136,0.42824 -2.54794,1.062 -3.78681,1.64095c-5.07942,2.37374 -10.13586,4.7853 -15.01796,7.54774c-21.6125,12.22898 -36.6968,32.40024 -51.46804,51.78003c-4.32365,5.67261 -9.0154,11.2884 -12.21435,17.70396c-3.15592,6.32924 -4.46505,13.24345 -9.0791,18.81338c-7.81018,9.42819 -18.44437,16.34561 -25.30159,26.59543c-2.57188,3.84432 -5.3987,8.03518 -5.36403,12.84576c0.04641,6.43982 4.31238,13.01705 8.52221,17.59461c2.1026,2.28626 5.35225,4.40295 6.4577,7.38983c1.07878,2.91484 1.43721,6.14539 2.33427,9.1318c1.34917,4.49151 2.8041,9.10199 5.3455,13.08243c2.70264,4.23297 6.84011,7.68444 11.3522,9.85345c3.63813,1.74889 7.6933,2.74793 11.55001,1.11264c4.36974,-1.85282 8.65924,-6.46753 13.77642,-5.19061z"/></svg>
`,"snippets/meta-tags.liquid":`{%- liquid
  assign og_title = page_title | default: shop.name
  assign og_description = page_description | default: shop.description | default: shop.name
  assign og_image = page_image | default: settings.share_image
  assign og_type = 'website'
  if request.page_type == 'product'
    assign og_type = 'product'
  elsif request.page_type == 'article'
    assign og_type = 'article'
  endif
-%}
<meta property="og:site_name" content="{{ shop.name | escape }}">
<meta property="og:url" content="{{ canonical_url }}">
<meta property="og:title" content="{{ og_title | escape }}">
<meta property="og:type" content="{{ og_type }}">
<meta property="og:description" content="{{ og_description | escape }}">
{%- if og_image %}
<meta property="og:image" content="https:{{ og_image | image_url: width: 1200 }}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="{{ 1200 | divided_by: og_image.aspect_ratio | ceil }}">
{%- endif %}
{%- if request.page_type == 'product' %}
<meta property="og:price:amount" content="{{ product.price | money_without_currency | strip_html }}">
<meta property="og:price:currency" content="{{ cart.currency.iso_code }}">
{%- endif %}
<meta name="twitter:card" content="summary_large_image">
`,"snippets/nav-list.liquid":`{% doc %}
  Sidebar and phone menu contents.
  @param {object} menu - main link list
{% enddoc %}
<ul class="nav" role="list">
  {%- for link in menu.links -%}
    <li>
      {%- if link.links != blank -%}
        <details class="nav__group" name="nav"{% if link.active or link.child_active %} open{% endif %}>
          <summary>{{ link.title | escape }}<span class="plus" aria-hidden="true"></span></summary>
          <ul role="list">
            <li><a href="{{ link.url }}"{% if link.current %} aria-current="page"{% endif %}>{{ 'general.view_all' | t }}</a></li>
            {%- for child in link.links -%}
              <li><a href="{{ child.url }}"{% if child.current %} aria-current="page"{% endif %}>{{ child.title | escape }}</a></li>
            {%- endfor -%}
          </ul>
        </details>
      {%- else -%}
        <a href="{{ link.url }}"{% if link.current %} aria-current="page"{% endif %}>{{ link.title | escape }}</a>
      {%- endif -%}
    </li>
  {%- else -%}
    <li><a href="{{ routes.all_products_collection_url }}">{{ 'general.shop_all' | t }}</a></li>
  {%- endfor -%}
</ul>
<ul class="nav nav--tools" role="list">
  <li><a href="{{ routes.search_url }}" data-open="search">{{ 'search.title' | t }}</a></li>
  {%- if pages['saved'].url != blank -%}
    <li><a href="{{ pages['saved'].url }}">{{ 'saved.title' | t }}<span class="count" data-saved-count></span></a></li>
  {%- endif -%}
  {%- if shop.customer_accounts_enabled -%}
    <li><a href="{{ routes.account_url }}" rel="nofollow">{{ 'general.account' | t }}</a></li>
  {%- endif -%}
  <li><button type="button" data-lights data-on="{{ 'general.lights_on' | t }}" data-off="{{ 'general.lights_off' | t }}">{{ 'general.lights_off' | t }}</button></li>
  <li><a href="{{ routes.cart_url }}" data-open="bag">{{ 'cart.title' | t }}<span class="count" data-cart-count>{% if cart.item_count > 0 %}{{ cart.item_count }}{% endif %}</span></a></li>
</ul>
`,"snippets/newsletter.liquid":`{% doc %}
  @param {string} id
{% enddoc %}
{%- assign form_id = 'news-' | append: id -%}
{%- form 'customer', id: form_id, class: 'news' -%}
  <input type="hidden" name="contact[tags]" value="newsletter">
  {%- if form.posted_successfully? -%}
    <p role="status">{{ 'newsletter.success' | t }}</p>
  {%- else -%}
    <label class="sr" for="{{ form_id }}-email">{{ 'newsletter.email' | t }}</label>
    <div class="news__row">
      <input type="email" id="{{ form_id }}-email" name="contact[email]" placeholder="{{ 'newsletter.email' | t }}" autocomplete="email" required value="{{ form.email }}">
      <button type="submit">{{ 'newsletter.submit' | t }}</button>
    </div>
    {%- if form.errors -%}<p role="alert">{{ form.errors | default_errors }}</p>{%- endif -%}
    <p class="small">{{ 'newsletter.note' | t }}</p>
  {%- endif -%}
{%- endform -%}
`,"snippets/pages.liquid":`{% doc %}
  Pagination links.
  @param {object} paginate
{% enddoc %}
{%- if paginate.pages > 1 -%}
  <nav class="pages" aria-label="{{ 'general.pagination' | t }}">
    {%- if paginate.previous -%}<a href="{{ paginate.previous.url }}" rel="prev">{{ 'general.previous' | t }}</a>{%- else -%}<span></span>{%- endif -%}
    <span>{{ 'general.page_of' | t: current: paginate.current_page, total: paginate.pages }}</span>
    {%- if paginate.next -%}<a href="{{ paginate.next.url }}" rel="next">{{ 'general.next' | t }}</a>{%- else -%}<span></span>{%- endif -%}
  </nav>
{%- endif -%}
`,"snippets/price.liquid":`{% doc %}
  @param {product} product
{% enddoc %}
<span class="price">
  {%- if product.compare_at_price > product.price -%}
    <span class="sr">{{ 'product.price_was' | t }} </span><s>{{ product.compare_at_price | money }}</s> <span class="sr">{{ 'product.price_now' | t }} </span>
  {%- endif -%}
  {%- if product.price_varies -%}{{ 'product.from' | t: price: product.price_min | money }}{%- else -%}{{ product.price | money }}{%- endif -%}
</span>
`,"snippets/product-card.liquid":`{% doc %}
  One piece in a grid.
  @param {product} product
  @param {string} [sizes] - image sizes attribute
  @param {boolean} [eager]
{% enddoc %}
{%- liquid
  assign title = product.title | remove_first: product.vendor | replace: '  ', ' ' | strip
  assign fits = product.metafields.custom.fits.value
  if fits == blank and product.has_only_default_variant == false
    assign fits = product.variants.first.title
  endif
  assign age = 'now' | date: '%s' | minus: 0
  assign born = product.published_at | date: '%s' | plus: 0
  assign age = age | minus: born | divided_by: 86400
  assign flag = ''
  if product.available == false
    assign flag = 'product.sold' | t
  elsif product.compare_at_price > product.price
    assign flag = 'product.reduced' | t
  elsif age < settings.new_days
    assign flag = 'product.new' | t
  endif
  assign img_sizes = sizes | default: '(min-width: 990px) 28vw, 50vw'
  assign loading = 'lazy'
  if eager
    assign loading = 'eager'
  endif
-%}
<article class="card{% unless product.available %} card--sold{% endunless %}">
  <a class="card__link" href="{{ product.url }}">
    <div class="card__media" data-photos tabindex="-1">
      {%- for image in product.images limit: 8 -%}
        {%- if forloop.first -%}
          {{ image | image_url: width: 1000 | image_tag: loading: loading, sizes: img_sizes, widths: '240,360,540,720,1000', alt: image.alt }}
        {%- else -%}
          {{ image | image_url: width: 1000 | image_tag: loading: 'lazy', sizes: img_sizes, widths: '240,360,540,720,1000', alt: '' }}
        {%- endif -%}
      {%- else -%}
        {{ 'product-apparel-2' | placeholder_svg_tag: 'placeholder' }}
      {%- endfor -%}
    </div>
    <div class="card__text">
      <p class="card__top"><strong>{{ product.vendor | escape }}</strong>{% if flag != blank %}<span>{{ flag }}</span>{% endif %}</p>
      <h3>{{ title | escape }}</h3>
      <p class="card__foot"><span>{{ fits | default: product.metafields.custom.size_label.value | escape }}</span>{% render 'price', product: product %}</p>
    </div>
  </a>
  {%- if product.images.size > 1 -%}
    <div class="card__nav" style="--n: {{ product.images.size | at_most: 8 }}" aria-hidden="true">
      <button type="button" class="card__arrow" data-step="-1" tabindex="-1" disabled><svg width="8" height="14" viewBox="0 0 8 14" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M7 1 1 7l6 6"/></svg></button>
      <button type="button" class="card__arrow" data-step="1" tabindex="-1"><svg width="8" height="14" viewBox="0 0 8 14" fill="none" stroke="currentColor" stroke-width="1.4"><path d="m1 1 6 6-6 6"/></svg></button>
      <span class="card__line"></span>
    </div>
  {%- endif -%}
  {% render 'save-button', product: product %}
</article>
`,"snippets/save-button.liquid":`{% doc %}
  @param {product} product
{% enddoc %}
<button type="button" class="save" data-save="{{ product.handle }}" aria-pressed="false" aria-label="{{ 'saved.save' | t }}: {{ product.title | escape }}">
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 20.3 4.3 12.6a4.9 4.9 0 0 1 0-6.9 4.9 4.9 0 0 1 6.9 0l.8.8.8-.8a4.9 4.9 0 0 1 6.9 0 4.9 4.9 0 0 1 0 6.9Z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>
</button>
`,"snippets/search-dialog.liquid":`<dialog class="searchbox" id="search" aria-label="{{ 'search.title' | t }}">
  <form action="{{ routes.search_url }}" method="get" role="search">
    <label class="sr" for="search-input">{{ 'search.title' | t }}</label>
    <input id="search-input" type="search" name="q" placeholder="{{ 'search.placeholder' | t }}" autocomplete="off" enterkeyhint="search" data-predictive>
    <input type="hidden" name="type" value="product">
    <button type="button" data-close>{{ 'general.close' | t }}</button>
  </form>
  <div id="search-results" aria-live="polite"></div>
</dialog>
`,"snippets/wordmark.liquid":`{%- liquid
  assign word = 'camellion'
  assign style = 'lower'
  if settings.name_case == 'upper'
    assign word = 'CAMELLION'
    assign style = 'upper'
  endif
  assign letters = word | split: ''
-%}
<h1 class="wordmark wordmark--{{ style }}" aria-label="{{ shop.name | escape }}">
  <span aria-hidden="true">
    {%- for letter in letters -%}<span class="wordmark__l" data-l="{{ letter }}">{{ letter }}</span>
    {%- endfor -%}
  </span>
</h1>
`,"templates/404.json":`{ "sections": { "main": { "type": "main-404" }, "new": { "type": "featured-collection", "settings": { "title": "New arrivals", "collection": "new-arrivals", "limit": 6 } } }, "order": ["main","new"] }
`,"templates/article.json":`{ "sections": { "main": { "type": "main-article" } }, "order": ["main"] }
`,"templates/blog.json":`{ "sections": { "main": { "type": "main-blog" } }, "order": ["main"] }
`,"templates/cart.json":`{ "sections": { "main": { "type": "main-cart" } }, "order": ["main"] }
`,"templates/collection.json":`{ "sections": { "main": { "type": "main-collection", "settings": { "per_page": 24 } } }, "order": ["main"] }
`,"templates/gift_card.liquid":`{% layout none %}
<!doctype html>
<html lang="{{ request.locale.iso_code }}">
  <head>{% render 'head' %}<meta name="robots" content="noindex">{{ content_for_header }}</head>
  <body class="page-gift">
    <main class="gift" id="main">
      <p>{{ shop.name | escape }}</p>
      <h1>{{ gift_card.balance | money }}</h1>
      <p>{{ 'gift.code' | t }}<br><strong>{{ gift_card.code | format_code }}</strong></p>
      {%- assign expiry = gift_card.expires_on | date: '%d.%m.%Y' -%}
      {%- if gift_card.expired -%}<p>{{ 'gift.expired' | t }}</p>{%- elsif gift_card.expires_on -%}<p>{{ 'gift.expires' | t: date: expiry }}</p>{%- endif -%}
      <p><a class="btn" href="{{ shop.url }}">{{ 'general.shop_all' | t }}</a></p>
    </main>
  </body>
</html>
`,"templates/index.json":`{
  "sections": {
    "hero": { "type": "hero", "settings": { "text_color": "light" } },
    "new": { "type": "featured-collection", "settings": { "title": "New arrivals", "collection": "new-arrivals", "limit": 9 } },
    "index": { "type": "category-index", "blocks": {
      "a": { "type": "category", "settings": { "collection": "outerwear", "title": "Outerwear" } },
      "b": { "type": "category", "settings": { "collection": "tops", "title": "Tops" } },
      "c": { "type": "category", "settings": { "collection": "bottoms", "title": "Bottoms" } },
      "d": { "type": "category", "settings": { "collection": "bags", "title": "Bags" } },
      "e": { "type": "category", "settings": { "collection": "shoes", "title": "Shoes" } },
      "f": { "type": "category", "settings": { "collection": "accessories", "title": "Accessories" } }
    }, "block_order": ["a","b","c","d","e","f"], "settings": { "title": "Shop by category" } },
    "designers": { "type": "designer-run", "settings": { "title": "Designers", "limit": 30 } },
    "about": { "type": "text-columns", "settings": { "title": "Second-hand, one of each", "text": "<p>camellion resells designer clothing, bags and accessories. We list the season when we know it, measure every piece by hand and photograph any flaws.</p>", "link_label": "About camellion", "link": "/pages/about" } }
  },
  "order": ["hero","new","index","designers","about"]
}
`,"templates/list-collections.json":`{ "sections": { "main": { "type": "main-list-collections" } }, "order": ["main"] }
`,"templates/page.contact.json":`{ "sections": { "main": { "type": "main-contact" } }, "order": ["main"] }
`,"templates/page.designers.json":`{ "sections": { "main": { "type": "main-designers" } }, "order": ["main"] }
`,"templates/page.faq.json":`{ "sections": { "main": { "type": "main-faq", "blocks": {
  "a": { "type": "question", "settings": { "q": "Is everything second-hand?", "a": "<p>Yes. Every piece is pre-owned. If something still has its original tags, we say so in the condition.</p>" } },
  "b": { "type": "question", "settings": { "q": "How do I know a piece will fit?", "a": "<p>Go by the measurements, not only the size on the label. Lay a similar piece you own flat, measure it the same way and compare.</p>" } },
  "c": { "type": "question", "settings": { "q": "What does the condition mean?", "a": "<p>We use five grades: New with tags, Excellent, Very good, Good and Worn. Each product page explains the grade and lists any flaws.</p>" } },
  "d": { "type": "question", "settings": { "q": "Can you hold a piece for me?", "a": "<p>There is one of each, and it goes to whoever checks out first. Adding a piece to your bag does not reserve it.</p>" } },
  "e": { "type": "question", "settings": { "q": "Will a sold piece come back?", "a": "<p>Usually not. Sign up to the newsletter to hear when new pieces arrive.</p>" } },
  "f": { "type": "question", "settings": { "q": "Are you connected to the brands?", "a": "<p>No. camellion is an independent reseller and is not affiliated with any brand on this site.</p>" } }
}, "block_order": ["a","b","c","d","e","f"] } }, "order": ["main"] }
`,"templates/page.json":`{ "sections": { "main": { "type": "main-page" } }, "order": ["main"] }
`,"templates/page.saved.json":`{ "sections": { "main": { "type": "main-saved" } }, "order": ["main"] }
`,"templates/password.json":`{ "layout": "password", "sections": { "main": { "type": "main-password", "settings": { "text": "Second-hand designer. Opening soon." } } }, "order": ["main"] }
`,"templates/product.json":`{ "sections": { "main": { "type": "main-product", "settings": { "express": true, "authenticity": "<p>We check labels, stitching, hardware and materials on every piece before we list it. camellion is an independent reseller and is not affiliated with the brand.</p>", "shipping": "<p>Shipping costs and delivery times are shown at checkout before you pay.</p>" } }, "related": { "type": "related-products" } }, "order": ["main", "related"] }
`,"templates/search.json":`{ "sections": { "main": { "type": "main-search" } }, "order": ["main"] }
`},photos:["0-0.webp","0-1.webp","0-2.jpg","0-4.jpg","0-5.webp","0-6.webp","0-8.jpg","1-0.webp","1-2.webp","1-4.webp","1-6.jpg","10-0.webp","10-1.webp","10-3.jpg","10-6.jpg","10-7.jpg","10-8.jpg","11-0.webp","11-1.webp","11-2.jpg","11-3.jpg","11-4.jpg","12-0.webp","12-1.webp","12-2.jpg","12-3.jpg","12-4.jpg","13-0.webp","13-1.jpg","13-2.jpg","13-3.jpg","13-5.jpg","13-9.webp","14-0.webp","14-1.webp","14-2.jpg","14-3.jpg","14-4.jpg","15-0.webp","15-1.webp","15-2.jpg","15-4.jpg","15-6.jpg","15-7.jpg","16-0.webp","16-1.webp","16-2.jpg","16-3.jpg","16-5.jpg","2-0.webp","2-1.webp","2-2.jpg","2-3.jpg","2-4.jpg","3-0.webp","3-1.webp","3-2.webp","3-4.jpg","3-5.jpg","3-6.jpg","4-0.webp","4-1.webp","4-2.jpg","4-3.jpg","4-4.jpg","5-0.webp","5-1.webp","5-2.jpg","5-3.webp","5-5.jpg","5-8.jpg","6-0.webp","6-1.webp","6-3.webp","6-4.jpg","6-5.jpg","6-6.jpg","7-0.webp","7-1.webp","7-2.jpg","7-3.jpg","7-4.jpg","8-0.webp","8-1.webp","8-2.jpg","8-6.jpg","8-7.jpg","9-1.webp","9-2.webp","9-6.webp"],pieces:[{n:8,p:[0,1,2,6,7],vendor:"Saint Laurent",season:"AW2015",title:"AW2015 Saint Laurent Baby Blue Wool Teddy Jacket by Hedi Slimane",type:"Outerwear",who:["Men","Women"],price:1100,colour:"Blue",fits:"Men XS",label:"FR 42 (women\u2019s)",condition:"Very good",notes:"Very light, removable stains on one sleeve.",material:"Wool blend",desc:"Structured wool blend with a smooth feel. White stripes at the shoulders and striped ribbing."},{n:12,p:[0,1,2,3,4],vendor:"Vetements",season:"AW2019",title:"AW2019 Vetements Black Cotton Silk Road Camel Hoodie by Demna Gvasalia",type:"Tops",who:["Men","Women"],price:1400,colour:"Black",fits:"Men S",label:"S",condition:"Good",notes:"Normal signs of wear. The size tag is washed out. The distressing is part of the design.",material:"Cotton",desc:"Neon green camel on the front and back. The front camel glows in the dark. Oversized fit."},{n:5,p:[0,1,3,2,5,8],vendor:"Chanel",season:"",title:"Chanel White Multicolour G35934 Low-Top Trainers by Karl Lagerfeld",type:"Shoes",who:["Women","Men"],price:800,colour:"Multicolour",fits:"EU 41",label:"41",condition:"Very good",notes:"No original box or dust bags.",material:"",desc:"White uppers, lime laces, blue soles and Chanel lettering at the heel. True to size."},{n:0,p:[0,5,1,6,4,2,8],vendor:"Saint Laurent",season:"SS2018",title:"SS2018 Saint Laurent Multicolour Ikat Reversible Teddy Jacket by Anthony Vaccarello",type:"Outerwear",who:["Men"],price:675,colour:"Multicolour",fits:"Men M",label:"50",condition:"Very good",notes:"The neck chain inside has come off.",material:"",desc:"Two jackets in one: a coloured ikat pattern on one side and black and white on the other. Ribbed collar, cuffs and hem. Fits smaller than the label."},{n:7,p:[0,1,2,4,3],vendor:"Saint Laurent",season:"SS2018",title:"SS2018 Saint Laurent Cream Faux Fur Teddy Jacket by Anthony Vaccarello",type:"Outerwear",who:["Women","Men"],price:750,colour:"White",fits:"Men S",label:"IT 42",condition:"Excellent",notes:"Never worn. The pockets are still stitched closed.",material:"Synthetic fur",desc:"Soft faux fur with striped ribbing, a full zip and angled front pockets. Fits larger than the label, closer to IT 44 to 46."},{n:11,p:[0,1,2,3,4],vendor:"Vetements",season:"AW2016",title:"AW2016 Vetements Red Plaid Cotton Time Is Money One-Sleeve Shirt by Demna Gvasalia",type:"Tops",who:["Men"],price:450,colour:"Red",fits:"Men S",label:"S",condition:"Very good",notes:"No flaws.",material:"Cotton",desc:"One long sleeve, one missing on purpose. \u201CTime Is Money\u201D is embroidered at the cuff."},{n:6,p:[0,1,3,4,5,6],vendor:"Maison Margiela",season:"",title:"Maison Margiela White Leather Dirty Wash Replica Sneakers by John Galliano",type:"Shoes",who:["Men","Women"],price:350,colour:"White",fits:"EU 40",label:"40",condition:"Good",notes:"The glue on one sole has come slightly loose in one spot. Minor discolouration on the soles.",material:"",desc:"Painted soles and a worn-in, dusty finish as designed. Comes with the original box. True to size."},{n:2,p:[0,1,2,3,4],vendor:"Vetements",season:"",title:"Vetements Black Hi-Speed Logo Hoodie by Guram Gvasalia",type:"Tops",who:["Men","Women"],price:550,colour:"Black",fits:"Men XS",label:"",condition:"Good",notes:"Minor cracking in the print. The size tag is washed out.",material:"",desc:"Limited edition with prints on the front and back. Oversized fit."},{n:15,p:[0,1,2,4,6,7],vendor:"Saint Laurent",season:"AW2016",title:"AW2016 Saint Laurent Black Bomber Jacket by Hedi Slimane",type:"Outerwear",who:["Women"],price:450,colour:"Black",fits:"Women XS",label:"38",condition:"Good",notes:"One small surface scratch and a light discolouration, shown in the last photo.",material:"",desc:"Classic bomber with shoulder tabs, a zipped sleeve pocket and ribbed trims."},{n:13,p:[0,9,1,3,2,5],vendor:"Balenciaga",season:"",title:"Balenciaga Black Leather Steel Nail Derby Shoes by Nicolas Ghesqui\xE8re",type:"Shoes",who:["Women","Men"],price:250,colour:"Black",fits:"EU 40",label:"40",condition:"Good",notes:"Light creasing from wear.",material:"Leather",desc:"Smooth leather derbies fastened with steel nails. Made in Italy. Comes with the dust bag. Small and narrow fit."},{n:16,p:[0,1,2,5,3],vendor:"Acne Studios",season:"SS2016",title:"SS2016 Acne Studios Orange Wool Jenna Soft Crewneck Sweater by Jonny Johansson",type:"Tops",who:["Women","Men"],price:140,colour:"Orange",fits:"Women M",label:"L",condition:"Good",notes:"Light wear at the elbows, shown in the photos.",material:"Wool",desc:"Soft wool knit. The label says L, but it fits like a women\u2019s M or men\u2019s S."},{n:14,p:[0,1,2,3,4],vendor:"Vetements",season:"",title:"Vetements Pink Unicorn Edition Hoodie by Guram Gvasalia",type:"Tops",who:["Women"],price:340,colour:"Pink",fits:"Women XS",label:"XS",condition:"Good",notes:"Two or three small stains.",material:"",desc:"Unicorn print on the front and back."},{n:3,p:[0,1,2,6,4,5],vendor:"Yeezy",season:"",title:"Yeezy Grey Suede Adidas 750 OG High-Top Sneakers by Ye",type:"Shoes",who:["Men"],price:700,colour:"Grey",fits:"EU 44",label:"44",condition:"Good",notes:"Light discolouration on the outsole. No box, one set of laces.",material:"Suede",desc:"The first Yeezy model with Adidas. Suede upper, strap across the foot and a side zip."},{n:4,p:[0,1,2,3,4],vendor:"Vetements",season:"SS2016",title:"SS2016 Vetements Black Champion Logo Hoodie by Demna Gvasalia",type:"Tops",who:["Men"],price:600,colour:"Black",fits:"Men M",label:"M",condition:"Good",notes:"Light signs of wear.",material:"",desc:"Small embroidered logo on the chest and lettering on the hood. This is the regular fit, not the oversized one."},{n:10,p:[0,1,6,7,3,8],vendor:"Tom Ford",season:"",title:"Tom Ford Grey Wool Silk Tailored Trousers",type:"Bottoms",who:["Men"],price:290,colour:"Grey",fits:"Men M",label:"48 R",condition:"Good",notes:"The hem of one leg is open. It does not show when worn.",material:"Wool and silk",desc:"Made in Switzerland. Fine check, clean cut and adjustable side tabs. True to size."},{n:1,p:[0,2,4,6],vendor:"Yeezy",season:"",title:"Yeezy Beige Moonrock Adidas 950 Boots by Ye",type:"Shoes",who:["Women"],price:500,colour:"Beige",fits:"EU 39",label:"40\u2154",condition:"Very good",notes:"Very little wear on the soles. No box.",material:"",desc:"High lace-up boots with a heavy rubber sole. They run small, closer to EU 38 to 39."},{n:9,p:[2,6,1],vendor:"Supreme",season:"AW2013",title:"AW2013 Supreme Gold Foil Playing Cards",type:"Accessories",who:["Men","Women"],price:200,colour:"Gold",fits:"One size",label:"",condition:"Very good",notes:"Small crack in the plastic case.",material:"",desc:"Complete deck with 52 cards and jokers in a plastic case."}],base:"/camellion",origin:"https://anesganic.github.io"};var U=class{constructor(e,n,i,s,r){this.kind=e,this.input=n,this.begin=i,this.end=s,this.file=r}getText(){return this.input.slice(this.begin,this.end)}getPosition(){let[e,n]=[1,1];for(let i=0;i<this.begin;i++)this.input[i]===`
`?(e++,n=1):n++;return[e,n]}size(){return this.end-this.begin}},Y=class{liquidMethodMissing(e,n){}},z=[0,0,0,0,0,0,0,0,0,20,4,4,4,20,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,20,2,8,0,0,0,0,8,0,0,0,64,0,65,0,0,33,33,33,33,33,33,33,33,33,33,0,0,2,2,2,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0],ps=1,ze=4,Qn=8,ki=16,fs=32,ms=64,gs=128,xi=Uint8Array.from(z);function xn(t){return t>=128?z[t]:xi[t]}function Ge(t){let e=t.charCodeAt(0);return e>=128?!z[e]:!!(xi[e]&ps)}z[160]=z[5760]=z[6158]=z[8192]=z[8193]=z[8194]=z[8195]=z[8196]=z[8197]=z[8198]=z[8199]=z[8200]=z[8201]=z[8202]=z[8232]=z[8233]=z[8239]=z[8287]=z[12288]=ze;z[8220]=z[8221]=gs;function Si(t,e,n){for(;e<n&&xn(t.charCodeAt(e))&fs;)e++;return e}function Ti(t,e=0,n=t.length){let i=e<n&&xn(t.charCodeAt(e))&ms?e+1:e,s=Si(t,i,n);return s>i?s:e}function Oi(t,e=0,n=t.length){let i=Ti(t,e,n);return i===e||i>=n||t[i]!=="."||i+1<n&&t[i+1]==="."?i:Si(t,i+1,n)}var ys=Object.prototype.toString,Zn=String.prototype.toLowerCase,pt=Object.hasOwnProperty;function x(t){return typeof t=="string"}function N(t){return typeof t=="function"}function ue(t){return t&&N(t.then)}function X(t){return typeof t=="object"&&t!==null&&N(t.next)&&N(t.throw)&&N(t.return)}function f(t){return t=v(t),x(t)?t:j(t)?"":M(t)?t.map(e=>f(e)).join(""):String(t)}function Fe(t,e,n){let i=e;for(let s=0;s<n&&i<t.length;s++)i+=t.codePointAt(i)>65535?2:1;return i}function Sn(t){let e=0;for(let n=0;n<t.length;n=Fe(t,n,1))e++;return e}function Ve(t,e,n){if(e<0&&(e=t.length+e),!(n&&!pt.call(t,e)))return t[e]}function Ie(t){return t=v(t),M(t)?t:x(t)&&t.length>0?[t]:_s(t)?Array.from(t):ft(t)?Object.keys(t).map(e=>[e,t[e]]):[]}function R(t){return t=v(t),j(t)?[]:M(t)?t:[t]}function v(t){return t instanceof Y&&N(t.valueOf)?t.valueOf():t}function xt(t){return t=v(t),typeof t=="string"&&(t=t.trim(),Oi(t)!==t.length&&(t=t.slice(0,Ti(t)))),+t||0}function je(t){return typeof t=="number"}function zi(t){return t&&N(t.toLiquid)?zi(t.toLiquid()):t}function j(t){return t==null}function bs(t){return t===void 0}function M(t){return ys.call(t)==="[object Array]"}function Fi(t){return t&&je(t.length)}function Ai(t){if(pt.call(t,"size")||t.size!==void 0)return t.size;if(x(t))return Sn(t);if(M(t))return t.length;if(typeof t=="object")return Object.keys(t).length}function _s(t){return ft(t)&&Symbol.iterator in t}function Xn(t,e){t=t||{};for(let n in t)if(pt.call(t,n)&&e(t[n],n,t)===!1)break;return t}function ws(t){return t[t.length-1]}function ft(t){let e=typeof t;return t!==null&&(e==="object"||e==="function")}function Li(t,e,n=1){let i=[];for(let s=t;s<e;s+=n)i.push(s);return i}function we(t,e,n=" "){return ji(t,e,n,(i,s)=>s+i)}function vs(t,e,n=" "){return ji(t,e,n,(i,s)=>i+s)}function ji(t,e,n,i){t=String(t);let s=e-t.length;return s<=0?t:i(t,n.repeat(s))}function qi(t){return t}function ks(t){return[...t].some(n=>n>="a"&&n<="z")?t.toUpperCase():t.toLowerCase()}function xs(t,e){return t.length>e?t.slice(0,e-3)+"...":t}function Ss(t,e){return j(t)&&j(e)?0:j(t)?1:j(e)||t<e?-1:t>e?1:0}function Ts(t,e){return j(t)&&j(e)?0:j(t)?1:j(e)||(t=Zn.call(t),e=Zn.call(e),t<e)?-1:t>e?1:0}function mt(t){return function(...e){return t.call(this,...e.map(v))}}function K(t){return function(...e){return t.call(this,...e.map(xt))}}function*We(t){let e=new Set;for(let n of t){let i=JSON.stringify(n);e.has(i)||(e.add(i),yield n)}}var Kn="__liquidClass__",re=class extends Error{constructor(e,n){super(typeof e=="string"?e:e.message),this.context="",typeof e!="string"&&Object.defineProperty(this,"originalError",{value:e,enumerable:!1}),Object.defineProperty(this,"token",{value:n,enumerable:!1}),Object.defineProperty(this,Kn,{value:"LiquidError",enumerable:!1})}update(){Object.defineProperty(this,"context",{value:Os(this.token),enumerable:!1}),this.message=zs(this.message,this.token),this.stack=this.message+`
`+this.context+`
`+this.stack,this.originalError&&(this.stack+=`
From `+this.originalError.stack)}static is(e){return e?.[Kn]==="LiquidError"}},St=class extends re{constructor(e,n){super(e,n),this.name="TokenizationError",super.update()}},Tt=class extends re{constructor(e,n){super(e,n),this.name="ParseError",this.message=e.message,super.update()}},Ot=class extends re{constructor(e,n){super(e,n.token),this.name="RenderError",this.message=e.message,super.update()}static is(e){return e.name==="RenderError"}},Je=class extends re{constructor(e){super(e[0],e[0].token),this.errors=e,this.name="LiquidErrors";let n=e.length>1?"s":"";this.message=`${e.length} error${n} found`,super.update()}static is(e){return e.name==="LiquidErrors"}},zt=class extends re{constructor(e,n){super(e,n),this.name="UndefinedVariableError",this.message=e.message,super.update()}},Ft=class extends Error{constructor(e){super(`undefined variable: ${e}`),this.name="InternalUndefinedVariableError",this.variableName=e}},At=class extends Error{constructor(e){super(e),this.name="AssertionError",this.message=e+""}};function Os(t){let[e,n]=t.getPosition(),i=t.input.split(`
`),s=Math.max(e-2,1),r=Math.min(e+3,i.length);return Li(s,r+1).map(l=>{let u=l===e?">> ":"   ",p=we(String(l),String(r).length),c=`${u}${p}| `,b=l===e?`
`+we("^",n+c.length):"";return c+=i[l-1],c+=b,c}).join(`
`)}function zs(t,e){e.file&&(t+=`, file:${e.file}`);let[n,i]=e.getPosition();return t+=`, line:${n}, col:${i}`,t}function E(t,e){if(!t){let n=typeof e=="function"?e():e||`expect ${t} to be true`;throw new At(n)}}function Qe(t,e=`unexpected ${JSON.stringify(t)}`){E(!t,e)}var Ae=class t extends Y{*equals(e){return e instanceof t?!1:(e=yield v(e),x(e)||M(e)?e.length===0:ft(e)?Object.keys(e).length===0:!1)}gt(){return!1}geq(){return!1}lt(){return!1}leq(){return!1}valueOf(){return""}static is(e){return e instanceof t}},Lt=class extends Y{*equals(e){return e instanceof Ae?yield e.equals(this):j(yield v(e))}gt(){return!1}geq(){return!1}lt(){return!1}leq(){return!1}valueOf(){return null}},jt=class t extends Ae{*equals(e){return e===!1||j(yield v(e))?!0:x(e)?/^\s*$/.test(e):yield super.equals(e)}static is(e){return e instanceof t}},Ce=class extends Y{constructor(e,n,i,s=null){super(),this.i=0,this.length=e,this.name=`${i}-${n}`,this.parentloop=s}next(){this.i++}index0(){return this.i}index(){return this.i+1}first(){return this.i===0}last(){return this.i===this.length-1}rindex(){return this.length-this.i}rindex0(){return this.length-this.i-1}valueOf(){return JSON.stringify(this)}},Ze=class{constructor(){this.buffer=""}write(e){this.buffer+=f(e)}},qt=class{constructor(){throw this.buffer="",this.stream=null,new Error("streaming not supported in browser")}},Mt=class{constructor(){this.buffer=""}write(e){e=v(e),typeof e!="string"&&this.buffer===""?this.buffer=e:this.buffer=f(this.buffer)+f(e)}},Xe=class extends Y{constructor(e=()=>""){super(),this.superBlockRender=e}*super(){let e=new Ze;return yield this.superBlockRender(e),e.buffer}};function Z(t){return t&&N(t.equals)&&N(t.gt)&&N(t.geq)&&N(t.lt)&&N(t.leq)}var ei=new Lt,Mi={true:!0,false:!1,nil:ei,null:ei,empty:new Ae,blank:new jt},ti=new WeakMap;function ni(t){let e=ti.get(t);if(e)return e;let n={};for(let[i,s]of Object.entries(t)){let r=n;for(let a=0;a<i.length;a++){let l=i[a];r[l]=r[l]||{},a===i.length-1&&Ge(i[a])&&(r[l].needBoundary=!0),r=r[l]}r.data=s,r.end=!0}return ti.set(t,n),n}var Ke=function(){return Ke=Object.assign||function(e){for(var n,i=1,s=arguments.length;i<s;i++){n=arguments[i];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Ke.apply(this,arguments)};function q(t,e,n,i){function s(r){return r instanceof n?r:new n(function(a){a(r)})}return new(n||(n=Promise))(function(r,a){function l(c){try{p(i.next(c))}catch(b){a(b)}}function u(c){try{p(i.throw(c))}catch(b){a(b)}}function p(c){c.done?r(c.value):s(c.value).then(l,u)}p((i=i.apply(t,e||[])).next())})}function Et(t,e){let n=e||t;return(i,...s)=>i?n(...s):t(...s)}function te(t){return q(this,void 0,void 0,function*(){if(!X(t))return t;let e,n=!1,i="next";do{let s=t[i](e);n=!!s.done,e=s.value,i="next";try{X(e)&&(e=te(e)),ue(e)&&(e=yield e)}catch(r){i="throw",e=r}}while(!n);return e})}function ne(t){if(!X(t))return t;let e,n=!1,i="next";do{let s=t[i](e);if(n=!!s.done,e=s.value,i="next",X(e))try{e=ne(e)}catch(r){i="throw",e=r}}while(!n);return e}var Fs=/%([-_0^#:]+)?(\d+)?([EO])?(.)/;function As(t){return[31,Ls(t)?29:28,31,30,31,30,31,31,30,31,30,31]}function Tn(t){let e=0;for(let n=0;n<t.getMonth();++n)e+=As(t)[n];return e+t.getDate()}function ii(t,e){let n=(t.getDay()-e+7)%7;return String(Math.floor((Tn(t)-1-n+7)/7))}function si(t){let e=n=>((n+Math.floor(n/4)-Math.floor(n/100)+Math.floor(n/400))%7+7)%7;return e(t)===4||e(t-1)===3?53:52}function vt(t){let e=t.getFullYear(),n=Math.floor((Tn(t)-(t.getDay()||7)+10)/7);return n<1?(e-=1,n=si(e)):n>si(e)&&(e+=1,n=1),{year:e,week:n}}function Ls(t){let e=t.getFullYear();return!!((e&3)===0&&(e%100||e%400===0&&e))}function js(t){let e=t.getDate();if([11,12,13].includes(e))return"th";switch(e%10){case 1:return"st";case 2:return"nd";case 3:return"rd";default:return"th"}}function qs(t){return Math.floor(t.getFullYear()/100)}var Ms={C:2,d:2,e:2,g:2,G:4,H:2,I:2,j:3,k:2,l:2,L:3,m:2,M:2,S:2,U:2,V:2,W:2,y:2,Y:4},Es=new Set("aAbBceklpPDFrRT"),Ns={D:"%m/%d/%y",F:"%Y-%m-%d",r:"%I:%M:%S %p",R:"%H:%M",T:"%H:%M:%S"};function ri(t,e){let n=Math.abs(t.getTimezoneOffset()),i=Math.floor(n/60),s=n%60;return(t.getTimezoneOffset()>0?"-":"+")+we(i,2,"0")+(e.flags[":"]?":":"")+we(s,2,"0")}var et={a:t=>t.getShortWeekdayName(),A:t=>t.getLongWeekdayName(),b:t=>t.getShortMonthName(),B:t=>t.getLongMonthName(),c:t=>t.toLocaleString(),C:t=>qs(t),d:t=>t.getDate(),e:t=>t.getDate(),g:t=>(vt(t).year%100+100)%100,G:t=>vt(t).year,H:t=>t.getHours(),I:t=>String(t.getHours()%12||12),j:t=>Tn(t),k:t=>t.getHours(),l:t=>String(t.getHours()%12||12),L:t=>t.getMilliseconds(),m:t=>t.getMonth()+1,M:t=>t.getMinutes(),N:(t,e)=>{var n;let i=Number(e.width)||9,s=we(String(t.getMilliseconds()),3,"0").slice(0,i);return(n=e.memoryLimit)===null||n===void 0||n.use(i-s.length),vs(s,i,"0")},p:t=>t.getHours()<12?"AM":"PM",P:t=>t.getHours()<12?"am":"pm",q:t=>js(t),s:t=>Math.floor(t.dateValue()/1e3),S:t=>t.getSeconds(),u:t=>t.getDay()||7,U:t=>ii(t,0),V:t=>vt(t).week,w:t=>t.getDay(),W:t=>ii(t,1),x:t=>t.toLocaleDateString(),X:t=>t.toLocaleTimeString(),y:t=>(t.getFullYear()%100+100)%100,Y:t=>t.getFullYear(),z:ri,Z:(t,e)=>t.getTimeZoneName()||ri(t,e),t:()=>"	",n:()=>`
`,"%":()=>"%"};et.h=et.b;for(let[t,e]of Object.entries(Ns))et[t]=(n,i)=>Oe(n,e,i.memoryLimit);function Oe(t,e,n){let i="",s=e,r;for(;r=Fs.exec(s);)i+=s.slice(0,r.index),s=s.slice(r.index+r[0].length),i+=Cs(t,r,n);return i+s}function Cs(t,e,n){let[i,s="",r,a,l]=e,u=et[l];if(!u)return i;let p={};for(let O of s)p[O]=!0;let c=String(u(t,{flags:p,width:r,modifier:a,memoryLimit:n})),b=Es.has(l)?" ":"0",k=Number(r)||Ms[l]||0;return p["^"]?c=c.toUpperCase():p["#"]&&(c=ks(c)),p._?b=" ":p[0]&&(b="0"),p["-"]&&(k=0),n?.use(Number(k)-c.length),b==="0"&&c[0]==="-"?"-"+we(c.slice(1),k-1,b):we(c,k,b)}function On(){return typeof Intl<"u"?Intl.DateTimeFormat:void 0}var ai=6e4,$s=/([zZ]|([+-])(\d{2}):?(\d{2}))$/,Ei=["January","February","March","April","May","June","July","August","September","October","November","December"],Rs=Ei.map(t=>t.slice(0,3)),Ni=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],Ps=Ni.map(t=>t.slice(0,3)),Ds=100,Ue=new Map,Vs=100,He=new Map;function oi(t,e){let n=On();if(!n||isNaN(t.getTime()))return t.toLocaleString("en-US",{timeZone:e});let i=Ue.get(e);return i||(i=new n("en-US",{timeZone:e,year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"}),Ue.size>=Ds&&Ue.clear(),Ue.set(e,i)),i.format(t)}var ce=class t{constructor(e,n,i){this.locale=n,this.DateTimeFormat=On(),this.date=new Date(e),this.timezoneFixed=i!==void 0,i===void 0&&(i=this.date.getTimezoneOffset()),this.timezoneOffset=x(i)?t.getTimezoneOffset(i,this.date):i,this.timezoneName=x(i)?i:""}get displayDate(){let e=(this.date.getTimezoneOffset()-this.timezoneOffset)*ai,n=this.date.getTime()+e;return new Date(this.date.getTime()+(new Date(n).getTimezoneOffset()-this.timezoneOffset)*ai)}getTime(){return this.displayDate.getTime()}dateValue(){return this.date.getTime()}getMilliseconds(){return this.displayDate.getMilliseconds()}getSeconds(){return this.displayDate.getSeconds()}getMinutes(){return this.displayDate.getMinutes()}getHours(){return this.displayDate.getHours()}getDay(){return this.displayDate.getDay()}getDate(){return this.displayDate.getDate()}getMonth(){return this.displayDate.getMonth()}getFullYear(){return this.displayDate.getFullYear()}toLocaleString(e,n){return n?.timeZone?this.date.toLocaleString(e,n):this.displayDate.toLocaleString(e,n)}toLocaleTimeString(e){return this.displayDate.toLocaleTimeString(e)}toLocaleDateString(e){return this.displayDate.toLocaleDateString(e)}getTimezoneOffset(){return this.timezoneOffset}getTimeZoneName(){if(this.timezoneFixed)return this.timezoneName;if(this.DateTimeFormat)return this.DateTimeFormat().resolvedOptions().timeZone}getLongMonthName(){var e;return(e=this.format({month:"long"}))!==null&&e!==void 0?e:Ei[this.getMonth()]}getShortMonthName(){var e;return(e=this.format({month:"short"}))!==null&&e!==void 0?e:Rs[this.getMonth()]}getLongWeekdayName(){var e;return(e=this.format({weekday:"long"}))!==null&&e!==void 0?e:Ni[this.displayDate.getDay()]}getShortWeekdayName(){var e;return(e=this.format({weekday:"short"}))!==null&&e!==void 0?e:Ps[this.displayDate.getDay()]}valid(){return!isNaN(this.getTime())}format(e){if(!this.DateTimeFormat)return;let n=`${this.locale}|${JSON.stringify(e)}`,i=He.get(n);return i||(i=this.DateTimeFormat(this.locale,e),He.size>=Vs&&He.clear(),He.set(n,i)),i.format(this.displayDate)}static createDateFixedToTimezone(e,n){let i=e.match($s);if(i&&i[1]==="Z")return new t(+new Date(e),n,0);if(i&&i[2]&&i[3]&&i[4]){let[,,s,r,a]=i,l=(s==="+"?-1:1)*(parseInt(r,10)*60+parseInt(a,10));return new t(+new Date(e),n,l)}return new t(e,n)}static getTimezoneOffset(e,n){let i=oi(n,e),s=oi(n,"UTC"),r=new Date(i);return(+new Date(s)-+r)/(60*1e3)}},Is={now:()=>Date.now()};function Ci(){return typeof global=="object"&&global.performance||typeof window=="object"&&window.performance||Is}var $e=class{constructor(e,n){this.base=0,this.message=`${e} limit exceeded`,this.limit=n}use(e){+e>0&&(E(this.base+ +e<=this.limit,this.message),this.base+=+e)}check(e){+e>0&&E(+e<=this.limit,this.message)}},Nt=class extends $e{check(e){this.limit!==1/0&&super.check(e??Ci().now())}},Re=class extends U{constructor(e,[n,i],s,r,a,l,u,p){super(e,s,r,a,p),this.trimLeft=!1,this.trimRight=!1;let c=s[n]==="-",b=s[i-1]==="-",k=c?n+1:n,O=b?i-1:i;for(;k<O&&z[s.charCodeAt(k)]&ze;)k++;for(;O>k&&z[s.charCodeAt(O-1)]&ze;)O--;this.contentRange=[k,O],this.trimLeft=c||l,this.trimRight=b||u}get content(){return this.input.slice(this.contentRange[0],this.contentRange[1])}},tt=class extends Re{constructor(e,n,i,s,r){let{trimTagLeft:a,trimTagRight:l,tagDelimiterLeft:u,tagDelimiterRight:p}=s,[c,b]=[n+u.length,i-p.length];super(F.Tag,[c,b],e,n,i,a,l,r),this.tokenizer=new H(e,s.operators,r,this.contentRange,s.groupedExpressions),this.name=this.tokenizer.readTagName(),this.tokenizer.assert(this.name,"illegal tag syntax, tag name expected"),this.tokenizer.skipBlank(),this.args=this.tokenizer.input.slice(this.tokenizer.p,this.contentRange[1])}},Ct=class extends Re{constructor(e,n,i,s,r){let{trimOutputLeft:a,trimOutputRight:l,outputDelimiterLeft:u,outputDelimiterRight:p}=s,c=[n+u.length,i-p.length];super(F.Output,c,e,n,i,a,l,r)}},nt=class extends U{constructor(e,n,i,s){super(F.HTML,e,n,i,s),this.input=e,this.begin=n,this.end=i,this.file=s,this.trimLeft=0,this.trimRight=0}getContent(){return this.input.slice(this.begin+this.trimLeft,this.end-this.trimRight)}},$t=class extends U{constructor(e,n,i,s){super(F.Number,e,n,i,s),this.input=e,this.begin=n,this.end=i,this.file=s,this.content=Number(this.getText())}},Me=class extends U{constructor(e,n,i,s){super(F.Word,e,n,i,s),this.input=e,this.begin=n,this.end=i,this.file=s,this.content=this.getText()}},Rt=class extends U{constructor(e,n,i,s){super(F.Literal,e,n,i,s),this.input=e,this.begin=n,this.end=i,this.file=s,this.literal=this.getText(),this.content=Mi[this.literal]}},li={"==":2,"!=":2,">":2,"<":2,">=":2,"<=":2,contains:2,not:1,and:0,or:0},Bs={"==":0,"!=":0,">":0,"<":0,">=":0,"<=":0,contains:0,not:1,and:0,or:0},Pt=class extends U{constructor(e,n,i,s){super(F.Operator,e,n,i,s),this.input=e,this.begin=n,this.end=i,this.file=s,this.operator=this.getText()}getPrecedence(){return this.operator in li?li[this.operator]:1}},it=class extends U{constructor(e,n,i,s,r,a){super(F.PropertyAccess,i,s,r,a),this.variable=e,this.props=n,!e&&n.every(l=>"content"in l&&!(l.content instanceof Y))&&(this.literalPath=n.map(l=>l.content))}},st=class extends U{constructor(e,n,i,s,r,a){super(F.Filter,i,s,r,a),this.name=e,this.args=n}},Dt=class extends U{constructor(e,n,i,s,r,a){super(F.Hash,e,n,i,a),this.input=e,this.begin=n,this.end=i,this.name=s,this.value=r,this.file=a}},Ws=/[\da-fA-F]/,ci=/[0-7]/,di={b:"\b",f:"\f",n:`
`,r:"\r",t:"	",v:"\v"};function ui(t){let e=t.charCodeAt(0);return e>=97?e-87:e>=65?e-55:e-48}function Us(t){let e="";for(let n=1;n<t.length-1;n++){if(t[n]!=="\\"){e+=t[n];continue}if(di[t[n+1]]!==void 0)e+=di[t[++n]];else if(t[n+1]==="u"){let i=0,s=n+2;for(;s<=n+5&&Ws.test(t[s]);)i=i*16+ui(t[s++]);n=s-1,e+=String.fromCharCode(i)}else if(!ci.test(t[n+1]))e+=t[++n];else{let i=n+1,s=0;for(;i<=n+3&&ci.test(t[i]);)s=s*8+ui(t[i++]);n=i-1,e+=String.fromCharCode(s)}}return e}var Vt=class extends U{constructor(e,n,i,s){super(F.Quoted,e,n,i,s),this.input=e,this.begin=n,this.end=i,this.file=s,this.content=Us(this.getText())}},It=class extends U{constructor(e,n,i,s,r,a){super(F.Range,e,n,i,a),this.input=e,this.begin=n,this.end=i,this.lhs=s,this.rhs=r,this.file=a}},Bt=class extends Re{constructor(e,n,i,s,r){super(F.Tag,[n,i],e,n,i,!1,!1,r),this.tokenizer=new H(e,s.operators,r,this.contentRange,s.groupedExpressions),this.name=this.tokenizer.readTagName(),this.tokenizer.assert(this.name,"illegal liquid tag syntax"),this.tokenizer.skipBlank()}get args(){return this.tokenizer.input.slice(this.tokenizer.p,this.contentRange[1])}},rt=class extends U{constructor(e,n,i,s,r,a){super(F.FilteredValue,i,s,r,a),this.initial=e,this.filters=n,this.input=i,this.begin=s,this.end=r,this.file=a}},Wt=class{renderTemplatesToNodeStream(e,n){let i=new qt;return Promise.resolve().then(()=>te(this.renderTemplates(e,n,i))).then(()=>i.end(),s=>i.error(s)),i.stream}*renderTemplates(e,n,i){i||(i=n.opts.keepOutputType?new Mt:new Ze),n.renderLimit.check();let s=[];for(let r of e){n.renderLimit.check();try{let a=yield r.render(n,i);if(a&&i.write(a),n.breakCalled||n.continueCalled)break}catch(a){let l=re.is(a)?a:new Ot(a,r);if(n.opts.catchAllErrors)s.push(l);else throw l}}if(s.length)throw new Je(s);return i.buffer}};function at(t){return M(t)}var Pe=class{constructor(e,n,i){this.token=e,this.name=e.name,this.handler=N(n)?n:N(n?.handler)?n.handler:qi,this.raw=!N(n)&&!!n?.raw,this.args=e.args,this.liquid=i}render(e,n){let i=[e];for(let s=0;s<this.args.length;s++){let r=this.evalArg(s,n);if(ue(r)||X(r))return this.resume(r,i,s,n);this.pushArg(i,s,r)}return this.handler.apply({context:n,token:this.token,liquid:this.liquid},i)}*resume(e,n,i,s){this.pushArg(n,i,yield e);for(let r=i+1;r<this.args.length;r++)this.pushArg(n,r,yield this.evalArg(r,s));return yield this.handler.apply({context:s,token:this.token,liquid:this.liquid},n)}evalArg(e,n){let i=this.args[e];return P(at(i)?i[1]:i,n)}pushArg(e,n,i){let s=this.args[n];e.push(at(s)?[s[0],i]:i)}},ot=class{constructor(e){this.postfix=[...Xs(e)]}evaluate(e,n){if(E(e,"unable to evaluate: context not defined"),this.postfix.length===1)return P(this.postfix[0],e,n);let i=[];for(let s=0;s<this.postfix.length;s++){let r=this.step(this.postfix[s],i,e,n);if(ue(r)||X(r))return this.resume(r,i,s+1,e,n);i.push(r)}return i[0]}*resume(e,n,i,s,r){n.push(yield e);for(let a=i;a<this.postfix.length;a++)n.push(yield this.step(this.postfix[a],n,s,r));return n[0]}step(e,n,i,s){if(!Bi(e))return P(e,i,s);let r=n.pop();if(Bs[e.operator]===1)return i.opts.operators[e.operator](r,i);let a=n.pop();return i.opts.operators[e.operator](a,r,i)}valid(){return!!this.postfix.length}};function P(t,e,n=!1){if(t){if("content"in t)return t.content;if(ut(t))return Gs(t,e,n);if(Wi(t))return Zs(t,e);if(Ln(t))return Hs(t,e,n)}}function*Hs(t,e,n){E(e.liquid,"FilteredValueToken evaluation requires liquid instance in context"),n=n||e.opts.lenientIf&&t.filters.length>0&&t.filters[0].name==="default";let i=yield t.initial.evaluate(e,n);for(let s of t.filters){let r=e.liquid.filters[s.name];E(r||!e.liquid.options.strictFilters,()=>`undefined filter: ${s.name}`),i=yield new Pe(s,r,e.liquid).render(i,e)}return i}function*Ut(t,e,n=!1){return yield v(yield P(t,e,n))}function Gs(t,e,n){if(!t.literalPath)return Ys(t,e,n);try{let i=e._get(t.literalPath);return X(i)?Js(i,t,n):i}catch(i){return zn(i,t,n)}}function*Ys(t,e,n){let i=[];for(let s of t.props)"content"in s&&!(s.content instanceof Y)?i.push(s.content):i.push(yield*Ut(s,e,!1));try{if(t.variable){let s=yield P(t.variable,e,n);return yield e._getFromScope(s,i)}else return yield e._get(i)}catch(s){return zn(s,t,n)}}function*Js(t,e,n){try{return yield t}catch(i){return zn(i,e,n)}}function zn(t,e,n){if(n&&t.name==="InternalUndefinedVariableError")return null;throw new zt(t,e)}function Qs(t){return t.content}function*Zs(t,e){let n=Math.trunc(yield Ut(t.lhs,e)),i=Math.trunc(yield Ut(t.rhs,e));return E(!(Math.abs(n)>Number.MAX_SAFE_INTEGER||Math.abs(i)>Number.MAX_SAFE_INTEGER),"range bounds exceed Number.MAX_SAFE_INTEGER"),e.memoryLimit.use(i-n+1),Li(n,i+1)}function*Xs(t){let e=[];for(let n of t)if(Bi(n)){for(;e.length&&e[e.length-1].getPrecedence()>n.getPrecedence();)yield e.pop();e.push(n)}else yield n;for(;e.length;)yield e.pop()}function ie(t,e){return!gt(t,e)}function gt(t,e){return t=v(t),e.opts.jsTruthy?!t:t===!1||t===void 0||t===null}var Ks={"==":function*(t,e){return yield de(t,e)},"!=":function*(t,e){return!(yield de(t,e))},">":function*(t,e){return Z(t)?yield t.gt(e):Z(e)?yield e.lt(t):(yield v(t))>(yield v(e))},"<":function*(t,e){return Z(t)?yield t.lt(e):Z(e)?yield e.gt(t):(yield v(t))<(yield v(e))},">=":function*(t,e){return Z(t)?yield t.geq(e):Z(e)?yield e.leq(t):(yield v(t))>=(yield v(e))},"<=":function*(t,e){return Z(t)?yield t.leq(e):Z(e)?yield e.geq(t):(yield v(t))<=(yield v(e))},contains:function*(t,e){return t=yield v(t),M(t)?yield $i(t,e):N(t?.indexOf)?t.indexOf(yield v(e))>-1:!1},not:function*(t,e){return gt(yield v(t),e)},and:function*(t,e,n){return ie(yield v(t),n)&&ie(yield v(e),n)},or:function*(t,e,n){return ie(yield v(t),n)||ie(yield v(e),n)}};function*de(t,e){return Z(t)?yield t.equals(e):Z(e)?yield e.equals(t):(t=yield v(t),e=yield v(e),M(t)?M(e)&&(yield er(t,e)):t===e)}function*er(t,e){if(t.length!==e.length)return!1;for(let n=0;n<t.length;n++)if(!(yield de(t[n],e[n])))return!1;return!0}function*$i(t,e){for(let n of t)if(yield de(n,e))return!0;return!1}var Ee=class{constructor(e,n,i,s){this.key=e,this.value=n,this.next=i,this.prev=s}},lt=class{constructor(e,n=0){this.limit=e,this.size=n,this.cache={},this.head=new Ee("HEAD",null,null,null),this.tail=new Ee("TAIL",null,null,null),this.head.next=this.tail,this.tail.prev=this.head}write(e,n){if(this.cache[e])this.cache[e].value=n;else{let i=new Ee(e,n,this.head.next,this.head);this.head.next.prev=i,this.head.next=i,this.cache[e]=i,this.size++,this.ensureLimit()}}read(e){if(!this.cache[e])return;let{value:n}=this.cache[e];return this.remove(e),this.write(e,n),n}remove(e){let n=this.cache[e];n.prev.next=n.next,n.next.prev=n.prev,delete this.cache[e],this.size--}clear(){this.head.next=this.tail,this.tail.prev=this.head,this.size=0,this.cache={}}ensureLimit(){this.size>this.limit&&this.remove(this.tail.prev.key)}};function Ri(t,e){let n=document.createElement("base");n.href=t;let i=document.getElementsByTagName("head")[0];i.insertBefore(n,i.firstChild);let s=document.createElement("a");s.href=e;let r=s.href;return i.removeChild(n),r}function tr(t,e,n){return t.length&&ws(t)!=="/"&&(t+="/"),Ri(t,e).replace(/^(\w+:\/\/[^/]+)(\/[^?]+)/,(s,r,a)=>{let l=a.split("/").pop();return/\.\w+$/.test(l)?s:r+a+n})}function nr(t){return q(this,void 0,void 0,function*(){return new Promise((e,n)=>{let i=new XMLHttpRequest;i.onload=()=>{i.status>=200&&i.status<300?e(i.responseText):n(new Error(i.statusText))},i.onerror=()=>{n(new Error("An error occurred whilst receiving the response."))},i.open("GET",t),i.send()})})}function ir(t){let e=new XMLHttpRequest;if(e.open("GET",t,!1),e.send(),e.status<200||e.status>=300)throw new Error(e.statusText);return e.responseText}function sr(t){return q(this,void 0,void 0,function*(){return!0})}function rr(t){return!0}function ar(t){return Ri(t,".")}var or="/",lr=Object.freeze({__proto__:null,resolve:tr,readFile:nr,readFileSync:ir,exists:sr,existsSync:rr,dirname:ar,sep:or});function Ht(t,e){typeof e=="string"?t.use(e.length):e===null||typeof e=="number"||typeof e=="boolean"?t.use(JSON.stringify(e).length):Array.isArray(e)?t.use(e.length+1):typeof e=="object"&&t.use(2)}function cr(t,e,...n){return t=v(t),M(t)||x(t)?t.length?t:e:t===!1&&new Map(n).get("allow_false")?!1:gt(t,this.context)?e:t}function hi(t,e=0){let n=this.context.memoryLimit;return JSON.stringify(t,(i,s)=>(Ht(n,s),s),e)}function dr(t,e=0){let n=this.context.memoryLimit,i=[];return JSON.stringify(t,function(s,r){if(typeof r!="object"||r===null)return Ht(n,r),r;for(;i.length>0&&i[i.length-1]!==this;)i.pop();return i.includes(r)?(n.use(10),"[Circular]"):(i.push(r),Ht(n,r),r)},e)}function ur(t){return Number(t)}var hr={raw:!0,handler:qi},Pi={default:cr,raw:hr,jsonify:hi,to_integer:ur,json:hi,inspect:dr},Di={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&#34;","'":"&#39;"};function Fn(t){return t=f(t),this.context.memoryLimit.use(t.length),t.replace(/&|<|>|"|'/g,e=>Di[e])}function pr(t){return Fn.call(this,t)}function fr(t){return t=f(t),this.context.memoryLimit.use(t.length),t.replace(/&(?!(?:[a-zA-Z]+|#\d+);)|<|>|"|'/g,e=>Di[e])}function mr(t){let e=f(t);return this.context.memoryLimit.use(e.length),e.replace(/\r?\n/gm,`<br />
`)}function gr(t){let e=f(t);this.context.memoryLimit.use(e.length);let n=new Map([["<script","<\/script>"],["<style","</style>"],["<!--","-->"],["<",">"]]),i="",s=0;for(;s<e.length;){let r=e.indexOf("<",s);if(r<0)return i+e.slice(s);i+=e.slice(s,r);for(let[a,l]of n){if(!e.startsWith(a,r))continue;let u=e.indexOf(l,r+a.length);if(u>=0){s=u+l.length;break}n.delete(a)}if(s<=r)return i+e.slice(r)}return i}var yr=Object.freeze({__proto__:null,escape:Fn,xml_escape:pr,escape_once:fr,newline_to_br:mr,strip_html:gr}),Gt=class{constructor(e){this.mapping=e,this.sep="/"}exists(e){return q(this,void 0,void 0,function*(){return this.existsSync(e)})}existsSync(e){return!j(this.mapping[e])}readFile(e){return q(this,void 0,void 0,function*(){return this.readFileSync(e)})}readFileSync(e){let n=this.mapping[e];if(j(n))throw new Error(`ENOENT: ${e}`);return n}dirname(e){let n=e.split(this.sep);return n.pop(),n.join(this.sep)}resolve(e,n,i){if(n+=i,e===".")return n;let s=e.split(/\/+/);for(let r of n.split(this.sep))r==="."||r===""||(r===".."?(s.length>1||s[0]!=="")&&s.pop():s.push(r));return s.join(this.sep)}},Te={root:["."],layouts:["."],partials:["."],relativeReference:!0,jekyllInclude:!1,keyValueSeparator:":",cache:void 0,extname:"",fs:lr,dynamicPartials:!0,jsTruthy:!1,dateFormat:"%A, %B %-e, %Y at %-l:%M %P %z",locale:"",trimTagRight:!1,trimTagLeft:!1,trimOutputRight:!1,trimOutputLeft:!1,greedy:!0,tagDelimiterLeft:"{%",tagDelimiterRight:"%}",outputDelimiterLeft:"{{",outputDelimiterRight:"}}",preserveTimezones:!1,strictFilters:!1,strictVariables:!1,ownPropertyOnly:!0,lenientIf:!1,globals:{},keepOutputType:!1,operators:Ks,groupedExpressions:!1,memoryLimit:1/0,parseLimit:1/0,renderLimit:1/0};function br(t){var e,n;if(t.hasOwnProperty("root")&&(t.hasOwnProperty("partials")||(t.partials=t.root),t.hasOwnProperty("layouts")||(t.layouts=t.root)),t.hasOwnProperty("cache")){let i;typeof t.cache=="number"?i=t.cache>0?new lt(t.cache):void 0:typeof t.cache=="object"?i=t.cache:i=t.cache?new lt(1024):void 0,t.cache=i}return t=Object.assign(Object.assign(Object.assign({},Te),t.jekyllInclude?{dynamicPartials:!1}:{}),t),(!t.fs.dirname||!t.fs.sep)&&t.relativeReference&&(console.warn("[LiquidJS] `fs.dirname` and `fs.sep` are required for relativeReference, set relativeReference to `false` to suppress this warning"),t.relativeReference=!1),t.root=Ye(t.root),t.partials=Ye(t.partials),t.layouts=Ye(t.layouts),t.outputEscape=t.outputEscape&&_r(t.outputEscape),t.locale||(t.locale=(n=(e=On())===null||e===void 0?void 0:e().resolvedOptions().locale)!==null&&n!==void 0?n:"en-US"),t.templates&&(t.fs=new Gt(t.templates),t.relativeReference=!0,t.root=t.partials=t.layouts="."),t}function _r(t){return t==="escape"?Fn:t==="json"?Pi.json:(E(N(t),"`outputEscape` need to be of type string or function"),t)}function Ye(t){let e=[];return M(t)&&(e=t),x(t)&&(e=[t]),e}function wr(t,e){let n=!1;for(let i=0;i<t.length;i++){let s=t[i];Or(s)&&(!n&&s.trimLeft&&vr(t[i-1],e.greedy),ke(s)&&(s.name==="raw"?n=!0:s.name==="endraw"&&(n=!1)),!n&&s.trimRight&&kr(t[i+1],e.greedy))}}function vr(t,e){if(!t||!An(t))return;let n=e?ze:ki;for(;z[t.input.charCodeAt(t.end-1-t.trimRight)]&n;)t.trimRight++}function kr(t,e){if(!t||!An(t))return;let n=e?ze:ki;for(;z[t.input.charCodeAt(t.begin+t.trimLeft)]&n;)t.trimLeft++;t.input.charAt(t.begin+t.trimLeft)===`
`&&t.trimLeft++}var H=class{constructor(e,n=Te.operators,i,s,r=!1){this.input=e,this.file=i,this.rawBeginAt=-1,this.p=s?s[0]:0,this.N=s?s[1]:e.length,this.opTrie=ni(n),this.literalTrie=ni(Mi),this.groupedExpressions=r}readExpression(){return new ot(this.readExpressionTokens())}*readExpressionTokens(){for(;this.p<this.N;){let e=this.readOperator();if(e){yield e;continue}let n=this.readValue();if(n){yield n;continue}return}}readOperator(){this.skipBlank();let e=this.matchTrie(this.opTrie);if(e!==-1)return new Pt(this.input,this.p,this.p=e,this.file)}matchTrie(e){let n=e,i=this.p,s;for(;n[this.input[i]]&&i<this.N;)n=n[this.input[i++]],n.end&&(s=n);return!s||s.needBoundary&&Ge(this.peek(i-this.p))?-1:i}readFilteredValue(){let e=this.p,n=this.readExpression();this.assert(n.valid(),`invalid value expression: ${this.snapshot()}`);let i=this.readFilters();return new rt(n,i,this.input,e,this.p,this.file)}readFilters(){let e=[];for(;;){let n=this.readFilter();if(!n)return e;e.push(n)}}readFilter(){if(this.skipBlank(),this.end()||this.peek()===")"||this.peek()===",")return null;this.assert(this.read()==="|",'expected "|" before filter');let e=this.readIdentifier();if(!e.size())return this.assert(this.end(),"expected filter name"),null;let n=[];if(this.skipBlank(),this.peek()===":")do{++this.p;let i=this.readFilterArg();i&&n.push(i),this.skipBlank(),this.assert(this.end()||this.peek()===","||this.peek()==="|"||this.peek()===")",()=>`unexpected character ${this.snapshot()}`)}while(this.peek()===",");else if(!(this.peek()==="|"||this.peek()===")"||this.peek()===","||this.end()))throw this.error('expected ":" after filter name');return new st(e.getText(),n,this.input,e.begin,this.p,this.file)}readFilterArg(){let e=this.readValue();if(!e)return;if(this.skipBlank(),this.peek()!==":")return e;++this.p;let n=this.readValue();return[e.getText(),n]}readTopLevelTokens(e=Te){let n=[];for(;this.p<this.N;){let i=this.readTopLevelToken(e);n.push(i)}return wr(n,e),n}readTopLevelToken(e){let{tagDelimiterLeft:n,outputDelimiterLeft:i}=e;return this.rawBeginAt>-1?this.readEndrawOrRawContent(e):this.match(n)?this.readTagToken(e):this.match(i)?this.readOutputToken(e):this.readHTMLToken([n,i])}readHTMLToken(e){let n=this.p;for(;this.p<this.N&&!e.some(i=>this.match(i));)++this.p;return new nt(this.input,n,this.p,this.file)}readTagToken(e){let{file:n,input:i}=this,s=this.p;if(this.readToDelimiter(e.tagDelimiterRight)===-1)throw this.error(`tag ${this.snapshot(s)} not closed`,s);let r=new tt(i,s,this.p,e,n);return r.name==="raw"&&(this.rawBeginAt=s),r}readToDelimiter(e,n=!1){for(this.skipBlank();this.p<this.N;){if(n&&this.peekType()&Qn){this.readQuoted();continue}if(++this.p,this.rmatch(e))return this.p}return-1}readOutputToken(e=Te){let{file:n,input:i}=this,{outputDelimiterRight:s}=e,r=this.p;if(this.readToDelimiter(s,!0)===-1)throw this.error(`output ${this.snapshot(r)} not closed`,r);return new Ct(i,r,this.p,e,n)}readEndrawOrRawContent(e){let{tagDelimiterLeft:n,tagDelimiterRight:i}=e,s=this.p,r=this.readTo(n)-n.length;for(;this.p<this.N;){if(this.peek()==="-"&&this.p++,this.readIdentifier().getText().replace(/-$/,"")!=="endraw"){r=this.readTo(n)-n.length;continue}for(;this.p<=this.N;){if(this.rmatch(i)){let a=this.p;return s===r?(this.rawBeginAt=-1,new tt(this.input,s,a,e,this.file)):(this.p=r,new nt(this.input,s,r,this.file))}if(this.rmatch(n))break;this.p++}}throw this.error(`raw ${this.snapshot(this.rawBeginAt)} not closed`,s)}readLiquidTagTokens(e=Te){let n=[];for(;this.p<this.N;){let i=this.readLiquidTagToken(e);i&&n.push(i)}return n}readLiquidTagToken(e){if(this.skipBlank(),this.end())return;let n=this.p;this.readToDelimiter(`
`);let i=this.p;return new Bt(this.input,n,i,e,this.file)}error(e,n=this.p){return new St(e,new Me(this.input,n,this.N,this.file))}assert(e,n,i){if(!e)throw this.error(typeof n=="function"?n():n,i)}snapshot(e=this.p){return JSON.stringify(xs(this.input.slice(e,this.N),32))}readWord(){return this.readIdentifier()}readIdentifier(){this.skipBlank();let e=this.p;for(;!this.end()&&Ge(this.peek());)++this.p;return new Me(this.input,e,this.p,this.file)}readNonEmptyIdentifier(){let e=this.readIdentifier();return e.size()?e:void 0}readTagName(){return this.skipBlank(),this.input[this.p]==="#"?this.input.slice(this.p,++this.p):this.readIdentifier().getText()}readHashes(e){let n=[];for(;;){let i=this.readHash(e);if(!i)return n;n.push(i)}}readHash(e){this.skipBlank(),this.peek()===","&&++this.p;let n=this.p,i=this.readNonEmptyIdentifier();if(!i)return;let s;this.skipBlank();let r=x(e)?e:e?"=":":";return this.peek()===r&&(++this.p,s=this.readValue()),new Dt(this.input,n,this.p,i,s,this.file)}remaining(){return this.input.slice(this.p,this.N)}advance(e=1){this.p+=e}end(){return this.p>=this.N}read(){return this.input[this.p++]}readTo(e){for(;this.p<this.N;)if(++this.p,this.rmatch(e))return this.p;return-1}readValue(){this.skipBlank();let e=this.p,n=this.readLiteral()||this.readQuoted()||this.readNumber();!n&&this.peek()==="("&&(n=this.readGroupOrRange());let i=this.readProperties(!n);return i.length?new it(n,i,this.input,e,this.p):n}readScopeValue(){this.skipBlank();let e=this.p,n=this.readProperties();if(n.length)return new it(void 0,n,this.input,e,this.p)}readProperties(e=!0){let n=[];for(;;){if(this.peek()==="["){this.p++;let i=this.readValue()||new Me(this.input,this.p,this.p,this.file);this.assert(this.readTo("]")!==-1,"[ not closed"),n.push(i);continue}if(e&&!n.length){let i=this.readNonEmptyIdentifier();if(i){n.push(i);continue}}if(this.peek()==="."&&this.peek(1)!=="."){this.p++;let i=this.readNonEmptyIdentifier();if(!i)break;n.push(i);continue}break}return n}readNumber(){this.skipBlank();let e=Oi(this.input,this.p,this.N)-this.p;if(e&&!(this.peek(e)==="."&&this.peek(e+1)!==".")&&!Ge(this.peek(e))){let n=new $t(this.input,this.p,this.p+e,this.file);return this.advance(e),n}}readLiteral(){this.skipBlank();let e=this.matchTrie(this.literalTrie);if(e===-1)return;let n=new Rt(this.input,this.p,e,this.file);return this.p=e,n}readGroupOrRange(){this.skipBlank();let e=this.p;if(this.peek()!=="(")return;++this.p;let n=this.readValueOrThrow();if(this.skipBlank(),this.peek()==="."&&this.peek(1)==="."){this.p+=2;let i=this.readValueOrThrow();return this.skipBlank(),this.assert(this.read()===")","invalid range syntax"),new It(this.input,e,this.p,n,i,this.file)}if(this.groupedExpressions){let i=new ot([n,...this.readExpressionTokens()]);this.assert(i.valid(),()=>`invalid value expression: ${this.snapshot()}`);let s=this.readFilters();return this.skipBlank(),this.assert(this.read()===")","unbalanced parentheses"),new rt(i,s,this.input,e,this.p,this.file)}throw this.error("invalid range syntax")}readValueOrThrow(){let e=this.readValue();return this.assert(e,()=>`unexpected token ${this.snapshot()}, value expected`),e}readQuoted(){this.skipBlank();let e=this.p;if(!(this.peekType()&Qn))return;++this.p;let n=!1;for(;this.p<this.N&&(++this.p,!(this.input[this.p-1]===this.input[e]&&!n));)n?n=!1:this.input[this.p-1]==="\\"&&(n=!0);return new Vt(this.input,e,this.p,this.file)}*readFileNameTemplate(e){let{outputDelimiterLeft:n}=e,i=[","," ","\r",`
`,"	",n],s=new Set(i);for(;this.p<this.N&&!s.has(this.peek());)yield this.match(n)?this.readOutputToken(e):this.readHTMLToken(i)}match(e){for(let n=0;n<e.length;n++)if(e[n]!==this.input[this.p+n])return!1;return!0}rmatch(e){for(let n=0;n<e.length;n++)if(e[e.length-1-n]!==this.input[this.p-1-n])return!1;return!0}peekType(e=0){return this.p+e>=this.N?0:xn(this.input.charCodeAt(this.p+e))}peek(e=0){return this.p+e>=this.N?"":this.input[this.p+e]}skipBlank(){for(;this.peekType()&ze;)++this.p}},Yt=class{constructor(e,n){this.handlers={},this.stopRequested=!1,this.tokens=e,this.parseToken=n}on(e,n){return this.handlers[e]=n,this}trigger(e,n){let i=this.handlers[e];return i?(i.call(this,n),!0):!1}start(){this.trigger("start");let e;for(;!this.stopRequested&&(e=this.tokens.shift());){if(this.trigger("token",e)||ke(e)&&this.trigger(`tag:${e.name}`,e))continue;let n=this.parseToken(e,this.tokens);this.trigger("template",n)}return this.stopRequested||this.trigger("end"),this}stop(){return this.stopRequested=!0,this}},De=class{constructor(e){this.token=e}},A=class extends De{constructor(e,n,i){super(e),this.name=e.name,this.liquid=i,this.tokenizer=e.tokenizer}},he=class{constructor(e,n){this.hash={};let i=e instanceof H?e:new H(e,{});for(let s of i.readHashes(n))this.hash[s.name.content]=s.value}*render(e){let n={};for(let i of Object.keys(this.hash))n[i]=this.hash[i]===void 0?!0:yield P(this.hash[i],e);return n}};function xr(t){return class extends A{constructor(e,n,i){super(e,n,i),N(t.parse)&&t.parse.call(this,e,n)}*render(e,n){let i=yield new he(this.token.args,e.opts.keyValueSeparator).render(e);return yield t.render.call(this,e,n,i)}}}var V=class{constructor(e,n){this.filters=[];let i=typeof e=="string"?new H(e,n.options.operators,void 0,void 0,n.options.groupedExpressions).readFilteredValue():e;this.initial=i.initial,this.filters=i.filters.map(s=>new Pe(s,this.getFilter(n,s.name),n))}value(e,n){n=n||e.opts.lenientIf&&this.filters.length>0&&this.filters[0].name==="default";let i=this.initial.evaluate(e,n);for(let s=0;s<this.filters.length;s++){if(ue(i)||X(i))return this.resume(i,s,e);i=this.filters[s].render(i,e)}return i}*resume(e,n,i){let s=yield e;for(let r=n;r<this.filters.length;r++)s=yield this.filters[r].render(s,i);return s}getFilter(e,n){let i=e.filters[n];return E(i||!e.options.strictFilters,()=>`undefined filter: ${n}`),i}},Jt=class extends De{constructor(e,n){var i;super(e);let s=new H(e.input,n.options.operators,e.file,e.contentRange,n.options.groupedExpressions);this.value=new V(s.readFilteredValue(),n);let r=this.value.filters,a=n.options.outputEscape;if(!(!((i=r[r.length-1])===null||i===void 0)&&i.raw)&&a){let l=new st(toString.call(a),[],"",0,0);r.push(new Pe(l,a,n))}}*render(e,n){let i=this.value.value(e,!1);(ue(i)||X(i))&&(i=yield i),i=v(i),ue(i)&&(i=yield i),n.write(i)}*arguments(){yield this.value}},Qt=class extends De{constructor(e){super(e),this.str=e.getContent()}*render(e,n){n.write(this.str)}},ve=class t{constructor(e,n){this.segments=e,this.location=n}toString(){return dt(this.segments,!0)}toArray(){function*e(...n){for(let i of n)i instanceof t?yield Array.from(e(...i.segments)):yield i}return Array.from(e(...this.segments))}},Ne=class{constructor(){this.map=new Map}get(e){let n=dt([e.segments[0]]);return this.map.has(n)||this.map.set(n,[]),this.map.get(n)}has(e){return this.map.has(dt([e.segments[0]]))}push(e){this.get(e).push(e)}asObject(){return Object.fromEntries(this.map)}},Vi={partials:!0};function*Ii(t,e,n){let i=new Ne,s=new Ne,r=new Ne,a=new ct(new Set),l=new Set;function u(c,b){i.push(c);let k=b.alias(c);if(k!==void 0){let O=k.segments[0];x(O)&&!a.has(O)&&s.push(k)}else{let O=c.segments[0];x(O)&&!b.has(O)&&s.push(c)}for(let O of c.segments)O instanceof ve&&u(O,b)}function*p(c,b){if(c.arguments)for(let k of c.arguments())for(let O of pi(k))u(O,b);if(c.localScope)for(let k of c.localScope()){b.add(k.content),b.deleteAlias(k.content);let[O,ge]=k.getPosition();r.push(new ve([k.content],{row:O,col:ge,file:k.file}))}if(c.children)if(c.partialScope){let k=c.partialScope();if(k===void 0){for(let J of yield c.children(e,n))yield p(J,b);return}if(l.has(k.name))return;let O=new Set,ge=k.isolated?new ct(O):b.push(O);for(let J of k.scope)if(x(J))O.add(J);else{let[ye,bt]=J;O.add(ye);let xe=Array.from(pi(bt));xe.length&&ge.setAlias(ye,xe[0].segments)}for(let J of yield c.children(e,n))yield p(J,ge),l.add(k.name);ge.pop()}else{c.blockScope&&b.push(new Set(c.blockScope()));for(let k of yield c.children(e,n))yield p(k,b);c.blockScope&&b.pop()}}for(let c of t)yield p(c,a);return{variables:i.asObject(),globals:s.asObject(),locals:r.asObject()}}function oe(t,e={}){let n=Object.assign(Object.assign({},Vi),e);return te(Ii(t,n.partials,!1))}function le(t,e={}){let n=Object.assign(Object.assign({},Vi),e);return ne(Ii(t,n.partials,!0))}var ct=class{constructor(e){this.stack=[{names:e,aliases:new Map}]}has(e){for(let n of this.stack)if(n.names.has(e))return!0;return!1}push(e){return this.stack.push({names:e,aliases:new Map}),this}pop(){var e;return(e=this.stack.pop())===null||e===void 0?void 0:e.names}add(e){this.stack[0].names.add(e)}alias(e){let n=e.segments[0];if(!x(n))return;let i=this.getAlias(n);if(i!==void 0)return new ve([...i,...e.segments.slice(1)],e.location)}setAlias(e,n){this.stack[this.stack.length-1].aliases.set(e,n)}deleteAlias(e){this.stack[this.stack.length-1].aliases.delete(e)}getAlias(e){for(let n of this.stack){if(n.aliases.has(e))return n.aliases.get(e);if(n.names.has(e))return}}};function*pi(t){B(t)?yield*se(t):t instanceof V&&(yield*Sr(t))}function*Sr(t){for(let e of t.initial.postfix)B(e)&&(yield*se(e));for(let e of t.filters)for(let n of e.args)at(n)&&n[1]?yield*se(n[1]):B(n)&&(yield*se(n))}function*se(t){Wi(t)?(yield*se(t.lhs),yield*se(t.rhs)):Ln(t)?yield*Tr(t):ut(t)&&(yield Zt(t))}function*Tr(t){if(Ln(t)){for(let e of t.initial.postfix)B(e)&&(yield*se(e));for(let e of t.filters)for(let n of e.args)at(n)&&n[1]?yield*se(n[1]):B(n)&&(yield*se(n))}}function Zt(t){let e=[],n=t.file,i=t.props[0];n=n||i.file,Kt(i)||mi(i)||gi(i)?e.push(i.content):ut(i)&&e.push(...Zt(i).segments);for(let a of t.props.slice(1))n=n||a.file,Kt(a)||mi(a)||gi(a)?e.push(a.content):ut(a)&&e.push(Zt(a));let[s,r]=t.getPosition();return new ve(e,{row:s,col:r,file:n})}var fi=/^[\u0080-\uFFFFa-zA-Z_][\u0080-\uFFFFa-zA-Z0-9_-]*$/;function dt(t,e=!1){let n=[],i=t[0];x(i)&&(!e||i.match(fi)?n.push(`${i}`):n.push(`['${i}']`));for(let s of t.slice(1))s instanceof ve?n.push(`[${dt(s.segments)}]`):x(s)?s.match(fi)?n.push(`.${s}`):n.push(`['${s}']`):n.push(`[${s}]`);return n.join("")}var Le;(function(t){t.Partials="partials",t.Layouts="layouts",t.Root="root"})(Le||(Le={}));var Xt=class{constructor(e){var n,i,s,r;if(this.options=e,e.relativeReference){let l=e.fs.sep;E(l,"`fs.sep` is required for relative reference");let u=["."+l,".."+l,"./","../"];this.shouldLoadRelative=p=>u.some(c=>p.startsWith(c))}else this.shouldLoadRelative=l=>!1;let a=e.fs;this.contains=Et(((n=a.contains)===null||n===void 0?void 0:n.bind(a))||(()=>q(this,void 0,void 0,function*(){return!0})),((i=a.containsSync)===null||i===void 0?void 0:i.bind(a))||(()=>!0)),this.exists=Et(((s=a.exists)===null||s===void 0?void 0:s.bind(a))||(()=>q(this,void 0,void 0,function*(){return!1})),(r=a.existsSync)===null||r===void 0?void 0:r.bind(a))}*lookup(e,n,i,s){let r=this.options[n];for(let a of this.candidates(e,r,s)){let l=!1;for(let u of r)if(yield this.contains(!!i,u,a)){l=!0;break}if(l&&(yield this.exists(!!i,a)))return a}throw this.lookupError(e,r)}*candidates(e,n,i){let{fs:s,extname:r}=this.options;this.shouldLoadRelative(e)&&i&&(yield s.resolve(this.dirname(i),e,r));for(let a of n)yield s.resolve(a,e,r);if(s.fallback!==void 0){let a=s.fallback(e);a!==void 0&&(yield a)}}dirname(e){let n=this.options.fs;return E(n.dirname,"`fs.dirname` is required for relative reference"),n.dirname(e)}lookupError(e,n){let i=new Error("ENOENT");return i.message=`ENOENT: Failed to lookup "${e}" in "${n}"`,i.code="ENOENT",i}},ee=class{constructor(e){var n,i;this.liquid=e,this.cache=this.liquid.options.cache,this.fs=this.liquid.options.fs,this.parseFile=this.cache?this._parseFileCached:this._parseFile,this.loader=new Xt(this.liquid.options),this.parseLimit=new $e("parse length",e.options.parseLimit),this.readFile=Et(((n=this.fs.readFile)===null||n===void 0?void 0:n.bind(this.fs))||(()=>q(this,void 0,void 0,function*(){throw new Error("readFile not implemented")})),(i=this.fs.readFileSync)===null||i===void 0?void 0:i.bind(this.fs))}parse(e,n){e=String(e),this.parseLimit.use(e.length);let s=new H(e,this.liquid.options.operators,n,void 0,this.liquid.options.groupedExpressions).readTopLevelTokens(this.liquid.options);return this.parseTokens(s)}parseTokens(e){let n,i=[],s=[];for(;n=e.shift();)try{i.push(this.parseToken(n,e))}catch(r){if(this.liquid.options.catchAllErrors)s.push(r);else throw r}if(s.length)throw new Je(s);return i}parseToken(e,n){try{if(ke(e)){let i=this.liquid.tags[e.name];return E(i,`tag "${e.name}" not found`),new i(e,n,this.liquid,this)}return zr(e)?new Jt(e,this.liquid):new Qt(e)}catch(i){throw re.is(i)?i:new Tt(i,e)}}parseStream(e){return new Yt(e,(n,i)=>this.parseToken(n,i))}*_parseFileCached(e,n,i=Le.Root,s){let r=this.cache,a=this.loader.shouldLoadRelative(e)?s+","+e:i+":"+e,l=yield r.read(a);if(l&&!(n&&ue(l)))return l;let u=this._parseFile(e,n,i,s),p=n?yield u:te(u);r.write(a,p);try{let c=yield p;return r.write(a,c),c}catch(c){throw r.remove(a),c}}*_parseFile(e,n,i=Le.Root,s){let r=yield this.loader.lookup(e,i,n,s);return this.parse(yield this.readFile(!!n,r),r)}},F;(function(t){t[t.Number=1]="Number",t[t.Literal=2]="Literal",t[t.Tag=4]="Tag",t[t.Output=8]="Output",t[t.HTML=16]="HTML",t[t.Filter=32]="Filter",t[t.Hash=64]="Hash",t[t.PropertyAccess=128]="PropertyAccess",t[t.Word=256]="Word",t[t.Range=512]="Range",t[t.Quoted=1024]="Quoted",t[t.Operator=2048]="Operator",t[t.FilteredValue=4096]="FilteredValue",t[t.GroupedExpression=8192]="GroupedExpression",t[t.Delimited=12]="Delimited"})(F||(F={}));function Or(t){return!!(G(t)&F.Delimited)}function Bi(t){return G(t)===F.Operator}function An(t){return G(t)===F.HTML}function zr(t){return G(t)===F.Output}function ke(t){return G(t)===F.Tag}function Kt(t){return G(t)===F.Quoted}function mi(t){return G(t)===F.Number}function ut(t){return G(t)===F.PropertyAccess}function gi(t){return G(t)===F.Word}function Wi(t){return G(t)===F.Range}function Ln(t){return G(t)===F.FilteredValue}function B(t){return(G(t)&5763)>0}function G(t){return t?t.kind:-1}function pe(t){let e=Object.create(null);return t&&Object.assign(e,t),e}var be=class t{constructor(e={},n=Te,i={},{memoryLimit:s,renderLimit:r,liquid:a}={}){var l,u,p,c,b;this.scopes=[pe()],this.registers={},this.breakCalled=!1,this.continueCalled=!1,this.sync=!!i.sync,this.opts=n,this.globals=(l=i.globals)!==null&&l!==void 0?l:n.globals,this.environments=ft(e)?e:Object(e),this.strictVariables=(u=i.strictVariables)!==null&&u!==void 0?u:this.opts.strictVariables,this.ownPropertyOnly=(p=i.ownPropertyOnly)!==null&&p!==void 0?p:n.ownPropertyOnly,this.memoryLimit=s??new $e("memory alloc",(c=i.memoryLimit)!==null&&c!==void 0?c:n.memoryLimit),this.renderLimit=r??new Nt("template render",Ci().now()+((b=i.renderLimit)!==null&&b!==void 0?b:n.renderLimit)),this.liquid=a}getRegister(e,n=void 0){return this.registers[e]=this.registers[e]||n}setRegister(e,n){return this.registers[e]=n}saveRegister(...e){return e.map(n=>[n,this.getRegister(n)])}restoreRegister(e){return e.forEach(([n,i])=>this.setRegister(n,i))}getAll(){return[this.globals,this.environments,...this.scopes].reduce((e,n)=>Ke(e,n),{})}get(e){return this.getSync(e)}getSync(e){return ne(this._get(e))}_get(e){let n=this.findScope(e[0]);return this._getFromScope(n,e)}getFromScope(e,n){return ne(this._getFromScope(e,n))}_getFromScope(e,n,i=this.strictVariables){return x(n)&&(n=n.split(".")),this.readPath(e,n,i,0)}readPath(e,n,i,s){for(let r=s;r<n.length;r++){if(e=this.readProperty(e,n[r]),ue(e)||X(e))return this.resumeFromScope(e,n,i,r);this.assertDefined(e,n,i,r)}return e}*resumeFromScope(e,n,i,s){let r=yield e;return this.assertDefined(r,n,i,s),yield this.readPath(r,n,i,s+1)}assertDefined(e,n,i,s){if(i&&bs(e))throw new Ft(n.slice(0,s+1).join("."))}push(e){return this.scopes.push(e)}pop(){return this.scopes.pop()}bottom(){return this.scopes[0]}spawn(e={}){return new t(e,this.opts,{sync:this.sync,globals:this.globals,strictVariables:this.strictVariables,ownPropertyOnly:this.ownPropertyOnly},{renderLimit:this.renderLimit,memoryLimit:this.memoryLimit,liquid:this.liquid})}findScope(e){for(let n=this.scopes.length-1;n>=0;n--){let i=this.scopes[n];if(e in i)return i}return e in this.environments?this.environments:this.globals}readProperty(e,n){if(e=zi(e),n=v(n),j(e))return e;if(M(e)&&je(n))return Ve(e,n,this.ownPropertyOnly);let i=jn(e,n,this.ownPropertyOnly);return i===void 0&&e instanceof Y?e.liquidMethodMissing(n,this):N(i)?i.call(e):n==="size"?Ai(e):n==="first"?Fr(e,this.ownPropertyOnly):n==="last"?Ar(e,this.ownPropertyOnly):i}};function jn(t,e,n){if(!(n&&!pt.call(t,e)&&!(t instanceof Y)))return t[e]}function Fr(t,e){return M(t)?Ve(t,0,e):jn(t,"first",e)}function Ar(t,e){return M(t)?Ve(t,-1,e):jn(t,"last",e)}var _e;(function(t){t[t.OUTPUT=0]="OUTPUT",t[t.STORE=1]="STORE"})(_e||(_e={}));var Lr=K(Math.abs),jr=K(Math.max),qr=K(Math.min),Mr=K(Math.ceil),Er=K((t,e,n=!1)=>n?Math.floor(t/e):t/e),Nr=K(Math.floor),Cr=K((t,e)=>t-e),$r=K((t,e)=>t+e),Rr=K((t,e)=>(t%e+e)%e),Pr=K((t,e)=>t*e);function yi(t,e){let[n,i="0"]=String(t).split("e");return+`${n}e${Number(i)+e}`}function Dr(t,e=0){t=xt(t),e=Math.trunc(xt(e));let n=yi(Math.abs(t),e);if(!(n<=Number.MAX_SAFE_INTEGER))return t;let i=yi(Math.round(n),-e);return t<0?-i:i}var Vr=Object.freeze({__proto__:null,abs:Lr,at_least:jr,at_most:qr,ceil:Mr,divided_by:Er,floor:Nr,minus:Cr,plus:$r,modulo:Rr,times:Pr,round:Dr}),Ir=/(?:%[0-9A-Fa-f]{2})+/g,Br=t=>f(t).replace(/\+/g," ").replace(Ir,decodeURIComponent),Wr=t=>encodeURIComponent(f(t)).replace(/%20/g,"+"),Ur=t=>encodeURIComponent(f(t)).replace(/%20/g,"+").replace(/[!'()*]/g,e=>"%"+e.charCodeAt(0).toString(16).toUpperCase()),Hr=t=>encodeURI(f(t)).replace(/%5B/g,"[").replace(/%5D/g,"]"),bi=/[^\p{M}\p{L}\p{Nd}]+/ug,Gr={raw:/\s+/g,default:bi,pretty:/[^\p{M}\p{L}\p{Nd}._~!$&'()+,;=@]+/ug,ascii:/[^A-Za-z0-9]+/g,latin:bi,none:null};function Yr(t,e="default",n=!1){t=f(t);let i=Gr[e];return i&&(e==="latin"&&(t=Jr(t)),t=t.replace(i,"-").replace(/^-|-$/g,"")),n?t:t.toLowerCase()}function Jr(t){return t.replace(/[àáâãäå]/g,"a").replace(/[æ]/g,"ae").replace(/[ç]/g,"c").replace(/[èéêë]/g,"e").replace(/[ìíîï]/g,"i").replace(/[ð]/g,"d").replace(/[ñ]/g,"n").replace(/[òóôõöø]/g,"o").replace(/[ùúûü]/g,"u").replace(/[ýÿ]/g,"y").replace(/[ß]/g,"ss").replace(/[œ]/g,"oe").replace(/[þ]/g,"th").replace(/[ẞ]/g,"SS").replace(/[Œ]/g,"OE").replace(/[Þ]/g,"TH")}var Qr=Object.freeze({__proto__:null,url_decode:Br,url_encode:Wr,cgi_escape:Ur,uri_escape:Hr,slugify:Yr}),Zr=mt(function(t,e){let n=R(t),i=j(e)?" ":f(e),s=i.length*Math.max(n.length-1,0);for(let r=0;r<n.length;r++)s+=String(n[r]).length;return this.context.memoryLimit.use(s),Array.prototype.join.call(n,i)}),Xr=mt(function(t){return Fi(t)?Ve(t,-1,this.context.ownPropertyOnly):""}),Kr=mt(function(t){return Fi(t)?Ve(t,0,this.context.ownPropertyOnly):""}),ea=mt(function(t){let e=R(t);return this.context.memoryLimit.use(e.length),[...e].reverse()});function*Ui(t,e,n){let i=[],s=R(t);this.context.memoryLimit.use(s.length);for(let r of s)i.push([r,e?yield this.context._getFromScope(r,f(e).split("."),!1):r]);return i.sort((r,a)=>n(r[1],a[1])).map(r=>r[0])}function*ta(t,e){return yield*Ui.call(this,t,e,Ss)}function*na(t,e){return yield*Ui.call(this,t,e,Ts)}var ia=t=>{let e=j(t)?0:Ai(t);return je(e)?e:0};function*sa(t,e){let n=[],i=R(t);this.context.memoryLimit.use(i.length);for(let s of i)n.push(yield this.context._getFromScope(s,f(e),!1));return n}function*ra(t,e){let n=0,i=R(t);for(let s of i){let r=Number(e?yield this.context._getFromScope(s,f(e),!1):s);n+=Number.isNaN(r)?0:r}return n}function*aa(t,e){let n=R(t);if(this.context.memoryLimit.use(n.length),e=v(e),j(e))return Array.prototype.filter.call(n,s=>!j(v(s)));let i=[];for(let s of n){let r=yield this.context._getFromScope(s,f(e),!1);j(v(r))||i.push(s)}return i}function Hi(t,e=[]){let n=R(t),i=R(e);return this.context.memoryLimit.use(n.length+i.length),Array.prototype.concat.call(n,i)}function oa(t,e){return Hi.call(this,t,[e])}function la(t,e){let n=R(t);this.context.memoryLimit.use(n.length);let i=[...n];return i.unshift(e),i}function ca(t){let e=R(t);this.context.memoryLimit.use(e.length);let n=[...e];return n.pop(),n}function da(t){let e=R(t);this.context.memoryLimit.use(e.length);let n=[...e];return n.shift(),n}function ua(t,e,n=1){if(t=v(t),j(t))return[];if(M(t)||(t=f(t)),e=e<0?(M(t)?t.length:Sn(t))+e:e,e<0||n<0)return M(t)?[]:"";if(this.context.memoryLimit.use(n),M(t))return Array.prototype.slice.call(t,e,e+n);let i=Fe(t,0,e);return t.slice(i,Fe(t,i,n))}function*Gi(t,e){return this.context.opts.jekyllWhere?Ae.is(e)?yield de(t,e):M(t)?yield $i(t,e):yield de(t,e):e===void 0?ie(t,this.context):yield de(t,e)}function*Yi(t,e,n,i){e=R(e),this.context.memoryLimit.use(e.length);let s=new H(f(n)).readScopeValue(),r=[];for(let a of e){let l=yield P(s,this.context.spawn(a));(yield Gi.call(this,l,i))===t&&r.push(a)}return r}function*Ji(t,e,n,i){let s=[],r=new V(f(i),this.liquid),a=R(e);this.context.memoryLimit.use(a.length);for(let l of a){this.context.push({[n]:l});let u=yield r.value(this.context);this.context.pop(),ie(u,this.context)===t&&s.push(l)}return s}function*ha(t,e,n){return yield*Yi.call(this,!0,t,e,n)}function*pa(t,e,n){return yield*Yi.call(this,!1,t,e,n)}function*fa(t,e,n){return yield*Ji.call(this,!0,t,e,n)}function*ma(t,e,n){return yield*Ji.call(this,!1,t,e,n)}function*ga(t,e){let n=new Map;t=Ie(t);let i=new H(f(e)).readScopeValue();this.context.memoryLimit.use(t.length);for(let s of t){let r=yield P(i,this.context.spawn(s));n.has(r)||n.set(r,[]),n.get(r).push(s)}return[...n.entries()].map(([s,r])=>({name:s,items:r}))}function*ya(t,e,n){let i=new Map,s=new V(f(n),this.liquid);t=Ie(t),this.context.memoryLimit.use(t.length);for(let r of t){this.context.push({[e]:r});let a=yield s.value(this.context);this.context.pop(),i.has(a)||i.set(a,[]),i.get(a).push(r)}return[...i.entries()].map(([r,a])=>({name:r,items:a}))}function*qn(t,e,n){let i=new H(f(e)).readScopeValue(),s=R(t);for(let r=0;r<s.length;r++){let a=yield P(i,this.context.spawn(s[r]));if(yield Gi.call(this,a,n))return[r,s[r]]}}function*Mn(t,e,n){let i=new V(f(n),this.liquid),s=R(t);for(let r=0;r<s.length;r++){this.context.push({[e]:s[r]});let a=yield i.value(this.context);if(this.context.pop(),ie(a,this.context))return[r,s[r]]}}function*ba(t,e,n){return!!(yield*qn.call(this,t,e,n))}function*_a(t,e,n){return!!(yield*Mn.call(this,t,e,n))}function*wa(t,e,n){let i=yield*qn.call(this,t,e,n);return i?i[0]:void 0}function*va(t,e,n){let i=yield*Mn.call(this,t,e,n);return i?i[0]:void 0}function*ka(t,e,n){let i=yield*qn.call(this,t,e,n);return i?i[1]:void 0}function*xa(t,e,n){let i=yield*Mn.call(this,t,e,n);return i?i[1]:void 0}function*Sa(t,e){var n;if(t=R(t),this.context.memoryLimit.use(t.length),e=v(e),j(e))return[...new Set(t)];let i=new Set,s=[];for(let r of t){let a=(n=v(yield this.context._getFromScope(r,f(e),!1)))!==null&&n!==void 0?n:null;i.has(a)||(i.add(a),s.push(r))}return s}function Ta(t,e=1){if(t=v(t),j(t))return[];M(t)||(t=f(t)),this.context.memoryLimit.use(t.length);let n=[...t].sort(()=>Math.random()-.5);return e===1?n[0]:n.slice(0,e)}var Oa=Object.freeze({__proto__:null,join:Zr,last:Xr,first:Kr,reverse:ea,sort:ta,sort_natural:na,size:ia,map:sa,sum:ra,compact:aa,concat:Hi,push:oa,unshift:la,pop:ca,shift:da,slice:ua,where:ha,reject:pa,where_exp:fa,reject_exp:ma,group_by:ga,group_by_exp:ya,has:ba,has_exp:_a,find_index:wa,find_index_exp:va,find:ka,find_exp:xa,uniq:Sa,sample:Ta});function Qi(t,e,n){var i,s;let r=((i=t?.length)!==null&&i!==void 0?i:0)+((s=n?.length)!==null&&s!==void 0?s:0);this.context.memoryLimit.use(r);let a=En(t,this.context.opts,n);return a?(e=v(e),e=j(e)?this.context.opts.dateFormat:f(e),this.context.memoryLimit.use(e.length),Oe(a,e,this.context.memoryLimit)):t}function za(t){return Qi.call(this,t,"%Y-%m-%dT%H:%M:%S%:z")}function Fa(t){let e=En(t,this.context.opts,void 0,"en-US");return e?Oe(e,"%a, %d %b %Y %H:%M:%S %z",this.context.memoryLimit):t}function Aa(t,e,n){return Zi.call(this,t,"%b",e,n)}function La(t,e,n){return Zi.call(this,t,"%B",e,n)}function Zi(t,e,n,i){let s=En(t,this.context.opts);if(!s)return t;let r=this.context.memoryLimit;if(n==="ordinal"){let a=s.getDate();return i==="US"?Oe(s,`${e} ${a}%q, %Y`,r):Oe(s,`${a}%q ${e} %Y`,r)}return Oe(s,`%d ${e} %Y`,r)}function En(t,e,n,i=e.locale){let s,r=n??e.timezoneOffset;if(t=v(t),!j(t))return t==="now"||t==="today"?s=new ce(Date.now(),i,r):je(t)?s=new ce(t*1e3,i,r):x(t)?/^\d+$/.test(t)?s=new ce(+t*1e3,i,r):e.preserveTimezones&&n===void 0?s=ce.createDateFixedToTimezone(t,i):s=new ce(t,i,r):s=new ce(t,i,r),s.valid()?s:void 0}var ja=Object.freeze({__proto__:null,date:Qi,date_to_xmlschema:za,date_to_rfc822:Fa,date_to_string:Aa,date_to_long_string:La}),kt=/[\u4E00-\u9FFF\uF900-\uFAFF\u3400-\u4DBF\u3040-\u309F\u30A0-\u30FF\uAC00-\uD7AF]/gu,_i=/[^\u4E00-\u9FFF\uF900-\uFAFF\u3400-\u4DBF\u3040-\u309F\u30A0-\u30FF\uAC00-\uD7AF\s]+/gu;function qa(t,e){E(arguments.length===2,"append expect 2 arguments");let n=f(t),i=f(e);return this.context.memoryLimit.use(n.length+i.length),n+i}function Ma(t,e){E(arguments.length===2,"prepend expect 2 arguments");let n=f(t),i=f(e);return this.context.memoryLimit.use(n.length+i.length),i+n}function Xi(t,e){let n=0;for(let i of t){if(!e.has(i))break;n+=i.length}return n}function Ki(t,e,n=0){let i=t.length;for(;i>n;){let s=i-n>=2&&t.codePointAt(i-2)>65535?2:1;if(!e.has(t.slice(i-s,i)))break;i-=s}return i}function Ea(t,e){let n=f(t);return this.context.memoryLimit.use(n.length),e?(e=f(e),this.context.memoryLimit.use(e.length),n.slice(Xi(n,new Set(e)))):n.trimStart()}function Na(t){let e=f(t);return this.context.memoryLimit.use(e.length),e.toLowerCase()}function Ca(t){let e=f(t);return this.context.memoryLimit.use(e.length),f(e).toUpperCase()}function $a(t,e){let n=f(t);return e=f(e),this.context.memoryLimit.use(n.length+e.length),n.split(e).join("")}function Ra(t,e){let n=f(t);return e=f(e),this.context.memoryLimit.use(n.length+e.length),n.replace(e,"")}function Pa(t,e){let n=f(t),i=f(e);this.context.memoryLimit.use(n.length+i.length);let s=n.lastIndexOf(i);return s===-1?n:n.substring(0,s)+n.substring(s+i.length)}function Da(t,e){return t=f(t),this.context.memoryLimit.use(t.length),e?(e=f(e),this.context.memoryLimit.use(e.length),t.slice(0,Ki(t,new Set(e)))):t.trimEnd()}function Va(t,e){let n=f(t);this.context.memoryLimit.use(n.length);let i=f(e);if(i===" "){let r=n.replace(/^[ \t\n\v\f\r]+|[ \t\n\v\f\r]+$/g,"");return r===""?[]:r.split(/[ \t\n\v\f\r]+/)}let s=i===""?Array.from(n):n.split(i);for(;s.length&&s[s.length-1]==="";)s.pop();return s}function Ia(t,e){let n=f(t);if(this.context.memoryLimit.use(n.length),e){let i=new Set(f(e));this.context.memoryLimit.use(i.size);let s=Xi(n,i);return n.slice(s,Ki(n,i,s))}return n.trim()}function Ba(t){let e=f(t);return this.context.memoryLimit.use(e.length),e.replace(/\r?\n/gm,"")}function Wa(t){let e=f(t);return this.context.memoryLimit.use(e.length),e.replace(/\s+/g," ").trim()}function Ua(t){t=f(t),this.context.memoryLimit.use(t.length);let e=Fe(t,0,1);return t.slice(0,e).toUpperCase()+t.slice(e).toLowerCase()}function Ha(t,e,n){let i=f(t);e=f(e),n=f(n);let s=e===""?["",...i,""]:i.split(e),r=i.length+(s.length-1)*(n.length-e.length);return this.context.memoryLimit.use(r),s.join(n)}function Ga(t,e,n){let i=f(t);return e=f(e),n=f(n),this.context.memoryLimit.use(i.length+e.length+n.length),i.replace(e,()=>n)}function Ya(t,e,n){let i=f(t),s=f(e),r=f(n);this.context.memoryLimit.use(i.length+s.length+r.length);let a=i.lastIndexOf(s);return a===-1?i:i.substring(0,a)+r+i.substring(a+s.length)}function Ja(t,e=50,n="..."){let i=f(t);return n=f(n),this.context.memoryLimit.use(i.length+n.length),i.length<=e||Fe(i,0,e)>=i.length?t:i.slice(0,Fe(i,0,Math.max(e-Sn(n),0)))+n}function Qa(t,e=15,n="..."){let i=f(t);n=f(n),this.context.memoryLimit.use(i.length+n.length),e<=0&&(e=1);let s=Math.floor(e),r=/\S+/g,a=[],l;for(;a.length<s&&(l=r.exec(i));)a.push(l[0]);return a.length<s||r.lastIndex>=i.length?i:a.join(" ")+n}function Za(t){let e=f(t);return this.context.memoryLimit.use(e.length),e.replace(/\s+/g," ")}function Xa(t,e){let n=f(t);if(this.context.memoryLimit.use(n.length),t=n.trim(),!t)return 0;switch(e){case"cjk":return(t.match(kt)||[]).length+(t.match(_i)||[]).length;case"auto":return kt.test(t)?t.match(kt).length+(t.match(_i)||[]).length:t.split(/\s+/).length;default:return t.split(/\s+/).length}}function Ka(t,e="and"){let n=R(t);e=f(e);let i=e.length+n.length*2;for(let s=0;s<n.length;s++)i+=f(n[s]).length;switch(this.context.memoryLimit.use(i),n.length){case 0:return"";case 1:return n[0];case 2:return`${n[0]} ${e} ${n[1]}`;default:return`${n.slice(0,-1).join(", ")}, ${e} ${n[n.length-1]}`}}var eo=Object.freeze({__proto__:null,append:qa,prepend:Ma,lstrip:Ea,downcase:Na,upcase:Ca,remove:$a,remove_first:Ra,remove_last:Pa,rstrip:Da,split:Va,strip:Ia,strip_newlines:Ba,squish:Wa,capitalize:Ua,replace:Ha,replace_first:Ga,replace_last:Ya,truncate:Ja,truncatewords:Qa,normalize_whitespace:Za,number_of_words:Xa,array_to_sentence_string:Ka});function to(t){let e=new TextEncoder().encode(t),n="";for(let i=0;i<e.length;i+=32768)n+=String.fromCharCode(...e.subarray(i,i+32768));return btoa(n)}function no(t){return new TextDecoder().decode(Uint8Array.from(atob(t),e=>e.charCodeAt(0)))}function io(t){if(typeof Buffer<"u"&&Buffer.isBuffer(t))return this.context.memoryLimit.use(t.byteLength),t.toString("base64");let e=f(t);return this.context.memoryLimit.use(e.length),to(e)}function so(t){let e=f(t);return this.context.memoryLimit.use(e.length),E(ro(e),"invalid base64 provided to base64_decode"),no(e)}function ro(t){return t=t.replace(/[\t\n\f\r ]/g,""),t.length%4===0&&(t=t.replace(/==?$/,"")),t.length%4!==1&&/^[A-Za-z0-9+/]*$/.test(t)}var ao=Object.freeze({__proto__:null,base64_encode:io,base64_decode:so});function es(t){let e=new Uint8Array(t),n="";for(let i=0;i<e.length;i++)n+=e[i].toString(16).padStart(2,"0");return n}function oo(t){return q(this,void 0,void 0,function*(){let e=new TextEncoder().encode(t),n=yield crypto.subtle.digest("SHA-256",e);return es(n)})}function lo(t,e){return q(this,void 0,void 0,function*(){let n=new TextEncoder,i=yield crypto.subtle.importKey("raw",n.encode(e),{name:"HMAC",hash:"SHA-256"},!1,["sign"]),s=yield crypto.subtle.sign("HMAC",i,n.encode(t));return es(s)})}function co(t){let e=f(t);return this.context.memoryLimit.use(e.length),oo(e)}function uo(t,e){let n=f(t),i=f(e);return this.context.memoryLimit.use(n.length+i.length),lo(n,i)}var ho=Object.freeze({__proto__:null,sha256:co,hmac_sha256:uo}),po=Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},yr),Vr),Qr),Oa),ja),eo),ao),ho),Pi),en=class extends A{constructor(e,n,i){super(e,n,i),this.identifier=this.tokenizer.readIdentifier(),this.key=this.identifier.content,this.tokenizer.assert(this.key,"expected variable name"),this.tokenizer.skipBlank(),this.tokenizer.assert(this.tokenizer.peek()==="=",'expected "="'),this.tokenizer.advance(),this.value=new V(this.tokenizer.readFilteredValue(),this.liquid)}*render(e){e.bottom()[this.key]=yield this.value.value(e,this.liquid.options.lenientIf)}*arguments(){yield this.value}*localScope(){yield this.identifier}},wi=["offset","limit","reversed"],tn=class extends A{constructor(e,n,i,s){super(e,n,i);let r=this.tokenizer.readIdentifier(),a=this.tokenizer.readIdentifier(),l=this.tokenizer.readValue();if(!r.size()||a.content!=="in"||!l)throw new Error(`illegal tag: ${e.getText()}`);this.variable=r.content,this.collection=l,this.hash=new he(this.tokenizer,i.options.keyValueSeparator),this.templates=[],this.elseTemplates=[];let u,p=s.parseStream(n).on("start",()=>u=this.templates).on("tag:else",c=>{Qe(c.args),u=this.elseTemplates}).on("tag:endfor",c=>{Qe(c.args),p.stop()}).on("template",c=>u.push(c)).on("end",()=>{throw new Error(`tag ${e.getText()} not closed`)});p.start()}*render(e,n){let i=this.liquid.renderer,s=Ie(yield P(this.collection,e)),r="continue-"+this.variable+"-"+this.collection.getText();e.push(pe({continue:e.getRegister(r,0)}));let a=yield*this.hash.render(e);if(e.pop(),s=(this.liquid.options.orderedFilterParameters?Object.keys(a).filter(b=>wi.includes(b)):wi.filter(b=>a[b]!==void 0)).reduce((b,k)=>k==="offset"?mo(b,a.offset):k==="limit"?go(b,a.limit,a.offset):fo(b),s),e.setRegister(r,(a.offset||0)+s.length),!s.length){yield i.renderTemplates(this.elseTemplates,e,n);return}let u=e.getRegister("forloops",[]),p=new Ce(s.length,this.collection.getText(),this.variable,u[u.length-1]),c=pe({forloop:p});e.push(c),u.push(p);try{for(let b of s){if(c[this.variable]=b,e.continueCalled=e.breakCalled=!1,yield i.renderTemplates(this.templates,e,n),e.breakCalled)break;c.forloop.next()}}finally{e.continueCalled=e.breakCalled=!1,u.pop(),e.pop()}}*children(){let e=this.templates.slice();return this.elseTemplates&&e.push(...this.elseTemplates),e}*arguments(){yield this.collection;for(let e of Object.values(this.hash.hash))B(e)&&(yield e)}blockScope(){return[this.variable,"forloop"]}};function fo(t){return[...t].reverse()}function mo(t,e){return t.slice(Math.max(e,0))}function go(t,e,n){return e===void 0?t:t.slice(0,Math.max(Number(e)+Math.min(Number(n)||0,0),0))}var nn=class extends A{constructor(e,n,i,s){for(super(e,n,i),this.templates=[],this.identifier=this.readVariable(),this.variable=this.identifier.content;n.length;){let r=n.shift();if(ke(r)&&r.name==="endcapture")return;this.templates.push(s.parseToken(r,n))}throw new Error(`tag ${e.getText()} not closed`)}readVariable(){let e=this.tokenizer.readIdentifier();if(e.content||(e=this.tokenizer.readQuoted(),e))return e;throw this.tokenizer.error("invalid capture name")}*render(e){let i=yield this.liquid.renderer.renderTemplates(this.templates,e);e.bottom()[this.variable]=i}*children(){return this.templates}*localScope(){yield this.identifier}},sn=class extends A{constructor(e,n,i,s){super(e,n,i),this.branches=[],this.elseTemplates=[],this.value=new V(this.tokenizer.readFilteredValue(),this.liquid),this.elseTemplates=[];let r=[],a=0,l=s.parseStream(n).on("tag:when",u=>{if(a>0)return;r=[];let p=[];for(;!u.tokenizer.end();)p.push(u.tokenizer.readValueOrThrow()),u.tokenizer.skipBlank(),u.tokenizer.peek()===","?u.tokenizer.readTo(","):u.tokenizer.readTo("or");this.branches.push({values:p,templates:r})}).on("tag:else",()=>{a++,r=this.elseTemplates}).on("tag:endcase",()=>l.stop()).on("template",u=>{(r!==this.elseTemplates||a===1)&&r.push(u)}).on("end",()=>{throw new Error(`tag ${e.getText()} not closed`)});l.start()}*render(e,n){let i=this.liquid.renderer,s=yield v(yield this.value.value(e,e.opts.lenientIf)),r=!1;for(let a of this.branches)for(let l of a.values){let u=yield P(l,e,e.opts.lenientIf);if(yield de(s,u)){yield i.renderTemplates(a.templates,e,n),r=!0;break}}r||(yield i.renderTemplates(this.elseTemplates,e,n))}*arguments(){yield this.value,yield*this.branches.flatMap(e=>e.values)}*children(){let e=this.branches.flatMap(n=>n.templates);return this.elseTemplates&&e.push(...this.elseTemplates),e}},rn=class extends A{constructor(e,n,i){super(e,n,i);let s=1;for(;n.length;){let r=n.shift();if(ke(r)){if(r.name==="comment")s++;else if(r.name==="endcomment"&&--s===0)return}}throw new Error(`tag ${e.getText()} not closed`)}render(){}},an=class extends A{constructor(e,n,i,s){super(e,n,i);let r=this.tokenizer;for(this.file=Nn(r,this.liquid,s),this.currentFile=e.file;!r.end();){r.skipBlank();let a=r.p,l=r.readIdentifier();if((l.content==="with"||l.content==="for")&&(r.skipBlank(),r.peek()!==":")){let u=r.readValue();if(u){let p=r.p,c=r.readIdentifier(),b;c.content==="as"?b=r.readIdentifier():r.p=p;let k={value:u,alias:b&&b.content};l.content==="with"?this.with=k:this.forBinding=k,r.skipBlank(),r.peek()===","&&r.advance();continue}}r.p=a;break}this.hash=new he(r,i.options.keyValueSeparator)}*render(e,n){let{liquid:i,hash:s}=this,r=yield Cn(this.file,e,i);E(r,()=>`illegal file path "${r}"`);let a=e.spawn(),l=a.bottom();if(Ke(l,yield*s.render(e)),this.with){let{value:u,alias:p}=this.with;l[p||r]=yield P(u,e)}if(this.forBinding){let{value:u,alias:p}=this.forBinding,c=Ie(yield P(u,e));l.forloop=new Ce(c.length,u.getText(),p);for(let b of c){l[p]=b;let k=yield i._parsePartialFile(r,a.sync,this.currentFile);yield i.renderer.renderTemplates(k,a,n),l.forloop.next()}}else{let u=yield i._parsePartialFile(r,a.sync,this.currentFile);yield i.renderer.renderTemplates(u,a,n)}}*children(e,n){return e&&x(this.file)?yield this.liquid._parsePartialFile(this.file,n,this.currentFile):[]}partialScope(){if(x(this.file)){let e=Object.keys(this.hash.hash);if(this.with){let{value:n,alias:i}=this.with;x(i)?e.push([i,n]):x(this.file)&&e.push([this.file,n])}if(this.forBinding){let{value:n,alias:i}=this.forBinding;x(i)?e.push([i,n]):x(this.file)&&e.push([this.file,n])}return{name:this.file,isolated:!0,scope:e}}}*arguments(){for(let e of Object.values(this.hash.hash))B(e)&&(yield e);if(this.with){let{value:e}=this.with;B(e)&&(yield e)}if(this.forBinding){let{value:e}=this.forBinding;B(e)&&(yield e)}}};function Nn(t,e,n){if(e.options.dynamicPartials){let r=t.readValue();if(t.assert(r,"illegal file path"),r.getText()==="none")return;if(Kt(r)){let a=n.parse(Qs(r));return vi(a)}return r}let i=[...t.readFileNameTemplate(e.options)],s=vi(n.parseTokens(i));return s==="none"?void 0:s}function vi(t){return t.length===1&&An(t[0].token)?t[0].token.getContent():t}function*Cn(t,e,n){return typeof t=="string"?t:Array.isArray(t)?n.renderer.renderTemplates(t,e):yield P(t,e)}var on=class extends A{constructor(e,n,i,s){super(e,n,i);let{tokenizer:r}=e;this.file=Nn(r,this.liquid,s),this.currentFile=e.file;let a=r.p;r.readIdentifier().content==="with"?(r.skipBlank(),r.peek()!==":"?this.withVar=r.readValue():r.p=a):r.p=a,this.hash=new he(r,i.options.jekyllInclude||i.options.keyValueSeparator)}*render(e,n){let{liquid:i,hash:s,withVar:r}=this,{renderer:a}=i,l=yield Cn(this.file,e,i);E(l,()=>`illegal file path "${l}"`);let u=e.saveRegister("blocks","blockMode");e.setRegister("blocks",{}),e.setRegister("blockMode",_e.OUTPUT);let p=pe(yield s.render(e));r&&(p[l]=yield P(r,e));let c=yield i._parsePartialFile(l,e.sync,this.currentFile);e.push(e.opts.jekyllInclude?pe({include:p}):p),yield a.renderTemplates(c,e,n),e.pop(),e.restoreRegister(u)}*children(e,n){return e&&x(this.file)?yield this.liquid._parsePartialFile(this.file,n,this.currentFile):[]}partialScope(){if(x(this.file)){let e;return this.liquid.options.jekyllInclude?e=["include"]:(e=Object.keys(this.hash.hash),this.withVar&&e.push([this.file,this.withVar])),{name:this.file,isolated:!1,scope:e}}}*arguments(){yield*Object.values(this.hash.hash).filter(B),B(this.file)&&(yield this.file),B(this.withVar)&&(yield this.withVar)}},ln=class extends A{constructor(e,n,i){super(e,n,i),this.identifier=this.tokenizer.readIdentifier(),this.variable=this.identifier.content}render(e,n){let i=e.environments;je(i[this.variable])||(i[this.variable]=0),n.write(f(--i[this.variable]))}*localScope(){yield this.identifier}},cn=class extends A{constructor(e,n,i){super(e,n,i),this.candidates=[];let s=this.tokenizer.p,r=this.tokenizer.readValue();for(this.tokenizer.skipBlank(),r&&(this.tokenizer.peek()===":"?(this.group=r,this.tokenizer.advance()):this.tokenizer.p=s);!this.tokenizer.end();){let a=this.tokenizer.readFilteredValue();this.candidates.push(a),this.tokenizer.readTo(",")}this.tokenizer.assert(this.candidates.length,()=>`empty candidates: "${e.getText()}"`)}*render(e,n){var i;let s=yield P(this.group,e),r=this.group?`cycle:group:${s}`:"cycle:args:"+this.candidates.map(k=>k.getText()).join(","),a=e.getRegister("cycle",{}),l=a[r];l===void 0&&(l=a[r]=0);let u=this.candidates[l];if(l+=1,a[r]=l<this.candidates.length?l:0,!u)return;let p=new V(u,this.liquid),c=yield v(yield p.value(e,!1)),b=this.liquid.options.outputEscape;return b&&!(!((i=p.filters[p.filters.length-1])===null||i===void 0)&&i.raw)&&(c=yield b.call({context:e,token:this.token,liquid:this.liquid},c)),c}*arguments(){yield*this.candidates,this.group&&(yield this.group)}},dn=class extends A{constructor(e,n,i,s){super(e,n,i),this.branches=[];let r=[];s.parseStream(n).on("start",()=>this.branches.push({value:new V(e.tokenizer.readFilteredValue(),this.liquid),templates:r=[]})).on("tag:elsif",a=>{E(!this.elseTemplates,"unexpected elsif after else"),this.branches.push({value:new V(a.tokenizer.readFilteredValue(),this.liquid),templates:r=[]})}).on("tag:else",a=>{Qe(a.args),E(!this.elseTemplates,"duplicated else"),r=this.elseTemplates=[]}).on("tag:endif",function(a){Qe(a.args),this.stop()}).on("template",a=>r.push(a)).on("end",()=>{throw new Error(`tag ${e.getText()} not closed`)}).start()}*render(e,n){let i=this.liquid.renderer;for(let{value:s,templates:r}of this.branches){let a=yield v(yield s.value(e,e.opts.lenientIf));if(ie(a,e)){yield i.renderTemplates(r,e,n);return}}yield i.renderTemplates(this.elseTemplates||[],e,n)}*children(){let e=this.branches.flatMap(n=>n.templates);return this.elseTemplates&&e.push(...this.elseTemplates),e}arguments(){return this.branches.map(e=>e.value)}},un=class extends A{constructor(e,n,i){super(e,n,i),this.identifier=this.tokenizer.readIdentifier(),this.variable=this.identifier.content}render(e,n){let i=e.environments;je(i[this.variable])||(i[this.variable]=0);let s=i[this.variable];i[this.variable]++,n.write(f(s))}*localScope(){yield this.identifier}},hn=class extends A{constructor(e,n,i,s){super(e,n,i),this.file=Nn(this.tokenizer,this.liquid,s),this.currentFile=e.file,this.args=new he(this.tokenizer,i.options.keyValueSeparator),this.templates=s.parseTokens(n)}*render(e,n){let{liquid:i,args:s,file:r}=this,{renderer:a}=i;if(r===void 0){e.setRegister("blockMode",_e.OUTPUT),yield a.renderTemplates(this.templates,e,n);return}let l=yield Cn(this.file,e,i);E(l,()=>`illegal file path "${l}"`);let u=yield i._parseLayoutFile(l,e.sync,this.currentFile);e.setRegister("blockMode",_e.STORE);let p=yield a.renderTemplates(this.templates,e),c=e.getRegister("blocks",{});c[""]===void 0&&(c[""]=(b,k)=>k.write(p)),e.setRegister("blockMode",_e.OUTPUT),e.push(pe(yield s.render(e))),yield a.renderTemplates(u,e,n),e.pop()}*children(e){let n=this.templates.slice();return e&&x(this.file)&&n.push(...yield this.liquid._parsePartialFile(this.file,!0,this.currentFile)),n}*arguments(){for(let e of Object.values(this.args.hash))B(e)&&(yield e);B(this.file)&&(yield this.file)}partialScope(){if(x(this.file))return{name:this.file,isolated:!1,scope:Object.keys(this.args.hash)}}},pn=class extends A{constructor(e,n,i,s){super(e,n,i),this.templates=[];let r=/\w+/.exec(e.args);for(this.block=r?r[0]:"";n.length;){let a=n.shift();if(ke(a)&&a.name==="endblock")return;let l=s.parseToken(a,n);this.templates.push(l)}throw new Error(`tag ${e.getText()} not closed`)}*render(e,n){let i=this.getBlockRender(e);e.getRegister("blockMode")===_e.STORE?e.getRegister("blocks",{})[this.block]=i:yield i(new Xe,n)}getBlockRender(e){let n=this,{liquid:i,templates:s}=this,r=e.getRegister("blocks",{})[this.block],a=function*(l,u){let p=e.getRegister("blockStack",[]);if(p.includes(n))throw new Error("block tag cannot be nested");p.push(n),e.push(pe({block:l})),yield i.renderer.renderTemplates(s,e,u),e.pop(),p.pop()};return r?(l,u)=>r(new Xe(p=>a(l,p)),u):a}*children(){return this.templates}blockScope(){return["block"]}},fn=class extends A{constructor(e,n,i){for(super(e,n,i),this.tokens=[];n.length;){let s=n.shift();if(ke(s)&&s.name==="endraw")return;this.tokens.push(s)}throw new Error(`tag ${e.getText()} not closed`)}render(){return this.tokens.map(e=>e.getText()).join("")}},mn=class extends Ce{constructor(e,n,i,s){super(e,i,s),this.length=e,this.cols=n}row(){return Math.floor(this.i/this.cols)+1}col0(){return this.i%this.cols}col(){return this.col0()+1}col_first(){return this.col0()===0}col_last(){return this.col()===this.cols}},gn=class extends A{constructor(e,n,i,s){super(e,n,i);let r=this.tokenizer.readIdentifier();this.tokenizer.skipBlank();let a=this.tokenizer.readIdentifier(),l=this.tokenizer.readValue();if(a.content!=="in"||!l)throw new Error(`illegal tag: ${e.getText()}`);this.variable=r.content,this.collection=l,this.args=new he(this.tokenizer,i.options.keyValueSeparator),this.templates=[];let u,p=s.parseStream(n).on("start",()=>u=this.templates).on("tag:endtablerow",()=>p.stop()).on("template",c=>u.push(c)).on("end",()=>{throw new Error(`tag ${e.getText()} not closed`)});p.start()}*render(e,n){let i=Ie(yield P(this.collection,e)),s=yield this.args.render(e),r=s.offset||0,a=s.limit===void 0?i.length:Math.max(r+s.limit,0);i=i.slice(Math.max(r,0),a);let l=s.cols||i.length,u=this.liquid.renderer,p=new mn(i.length,l,this.collection.getText(),this.variable),c=pe({tablerowloop:p});e.push(c);try{for(let b=0;b<i.length&&(c[this.variable]=i[b],p.col0()===0&&(p.row()!==1&&n.write("</tr>"),n.write(`<tr class="row${p.row()}">`)),n.write(`<td class="col${p.col()}">`),e.continueCalled=e.breakCalled=!1,yield u.renderTemplates(this.templates,e,n),n.write("</td>"),!e.breakCalled);b++,p.next());i.length&&n.write("</tr>")}finally{e.continueCalled=e.breakCalled=!1,e.pop()}}*children(){return this.templates}*arguments(){yield this.collection;for(let e of Object.values(this.args.hash))B(e)&&(yield e)}blockScope(){return[this.variable,"tablerowloop"]}},yn=class extends A{constructor(e,n,i,s){super(e,n,i),this.branches=[],this.elseTemplates=[];let r=[],a=0;s.parseStream(n).on("start",()=>this.branches.push({value:new V(e.tokenizer.readFilteredValue(),this.liquid),test:gt,templates:r=[]})).on("tag:elsif",l=>{if(a>0){r=[];return}this.branches.push({value:new V(l.tokenizer.readFilteredValue(),this.liquid),test:ie,templates:r=[]})}).on("tag:else",()=>{a++,r=this.elseTemplates}).on("tag:endunless",function(){this.stop()}).on("template",l=>{(r!==this.elseTemplates||a===1)&&r.push(l)}).on("end",()=>{throw new Error(`tag ${e.getText()} not closed`)}).start()}*render(e,n){let i=this.liquid.renderer;for(let{value:s,test:r,templates:a}of this.branches){let l=yield v(yield s.value(e,e.opts.lenientIf));if(r(l,e)){yield i.renderTemplates(a,e,n);return}}yield i.renderTemplates(this.elseTemplates,e,n)}*children(){let e=this.branches.flatMap(n=>n.templates);return this.elseTemplates&&e.push(...this.elseTemplates),e}arguments(){return this.branches.map(e=>e.value)}},bn=class extends A{render(e,n){e.breakCalled=!0}},_n=class extends A{render(e,n){e.continueCalled=!0}},wn=class extends A{constructor(e,n,i){super(e,n,i),this.tokenizer.skipBlank(),this.tokenizer.end()||(this.value=new V(this.tokenizer.readFilteredValue(),this.liquid))}*render(e,n){var i;if(!this.value)return;let s=yield v(yield this.value.value(e,!1)),r=this.liquid.options.outputEscape;r&&!(!((i=this.value.filters[this.value.filters.length-1])===null||i===void 0)&&i.raw)&&(s=yield r.call({context:e,token:this.token,liquid:this.liquid},s)),n.write(s)}*arguments(){this.value&&(yield this.value)}},vn=class extends A{constructor(e,n,i,s){super(e,n,i);let r=this.tokenizer.readLiquidTagTokens(this.liquid.options);this.templates=s.parseTokens(r)}*render(e,n){yield this.liquid.renderer.renderTemplates(this.templates,e,n)}*children(){return this.templates}},kn=class extends A{constructor(e,n,i){if(super(e,n,i),e.args.search(/\n\s*[^#\s]/g)!==-1)throw new Error("every line of an inline comment must start with a '#' character")}render(){}},yo={assign:en,for:tn,capture:nn,case:sn,comment:rn,include:on,render:an,decrement:ln,increment:un,cycle:cn,if:dn,layout:hn,block:pn,raw:fn,tablerow:gn,unless:yn,break:bn,continue:_n,echo:wn,liquid:vn,"#":kn},ht=class t{constructor(e={}){this.renderer=new Wt,this.filters=Object.create(null),this.tags=Object.create(null),this.options=br(e),this.parser=new ee(this),Xn(yo,(n,i)=>this.registerTag(i,n)),Xn(po,(n,i)=>this.registerFilter(i,n))}parse(e,n){return new ee(this).parse(e,n)}_render(e,n,i){let s=n instanceof be?n:new be(n,this.options,i,{liquid:this});return this.renderer.renderTemplates(e,s)}render(e,n,i){return q(this,void 0,void 0,function*(){return te(this._render(e,n,Object.assign(Object.assign({},i),{sync:!1})))})}renderSync(e,n,i){return ne(this._render(e,n,Object.assign(Object.assign({},i),{sync:!0})))}renderToNodeStream(e,n,i={}){let s=new be(n,this.options,i,{liquid:this});return this.renderer.renderTemplatesToNodeStream(e,s)}_parseAndRender(e,n,i){let s=this.parse(e);return this._render(s,n,i)}parseAndRender(e,n,i){return q(this,void 0,void 0,function*(){return te(this._parseAndRender(e,n,Object.assign(Object.assign({},i),{sync:!1})))})}parseAndRenderSync(e,n,i){return ne(this._parseAndRender(e,n,Object.assign(Object.assign({},i),{sync:!0})))}_parsePartialFile(e,n,i){return new ee(this).parseFile(e,n,Le.Partials,i)}_parseLayoutFile(e,n,i){return new ee(this).parseFile(e,n,Le.Layouts,i)}_parseFile(e,n,i,s){return new ee(this).parseFile(e,n,i,s)}parseFile(e,n){return q(this,void 0,void 0,function*(){return te(new ee(this).parseFile(e,!1,n))})}parseFileSync(e,n){return ne(new ee(this).parseFile(e,!0,n))}*_renderFile(e,n,i){let s=yield this._parseFile(e,i.sync,i.lookupType);return yield this._render(s,n,i)}renderFile(e,n,i){return q(this,void 0,void 0,function*(){return te(this._renderFile(e,n,Object.assign(Object.assign({},i),{sync:!1})))})}renderFileSync(e,n,i){return ne(this._renderFile(e,n,Object.assign(Object.assign({},i),{sync:!0})))}renderFileToNodeStream(e,n,i){return q(this,void 0,void 0,function*(){let s=yield this.parseFile(e);return this.renderToNodeStream(s,n,i)})}_evalValue(e,n){let i=new V(e,this),s=n instanceof be?n:new be(n,this.options,{},{liquid:this});return i.value(s)}evalValue(e,n){return q(this,void 0,void 0,function*(){return te(this._evalValue(e,n))})}evalValueSync(e,n){return ne(this._evalValue(e,n))}registerFilter(e,n){this.filters[e]=n}unregisterFilter(e){delete this.filters[e]}registerTag(e,n){this.tags[e]=N(n)?n:xr(n)}plugin(e){return e.call(this,t)}express(){let e=this,n=!0;return function(i,s,r){if(n){n=!1;let a=Ye(this.root);e.options.root.unshift(...a),e.options.layouts.unshift(...a),e.options.partials.unshift(...a)}e.renderFile(i,s).then(a=>r(null,a),r)}}analyze(e,n={}){return q(this,void 0,void 0,function*(){return oe(e,n)})}analyzeSync(e,n={}){return le(e,n)}parseAndAnalyze(e,n,i={}){return q(this,void 0,void 0,function*(){return oe(this.parse(e,n),i)})}parseAndAnalyzeSync(e,n,i={}){return le(this.parse(e,n),i)}variables(e,n={}){return q(this,void 0,void 0,function*(){let i=yield oe(x(e)?this.parse(e):e,n);return Object.keys(i.variables)})}variablesSync(e,n={}){let i=le(x(e)?this.parse(e):e,n);return Object.keys(i.variables)}fullVariables(e,n={}){return q(this,void 0,void 0,function*(){let i=yield oe(x(e)?this.parse(e):e,n);return Array.from(new Set(Object.values(i.variables).flatMap(s=>s.map(r=>String(r)))))})}fullVariablesSync(e,n={}){let i=le(x(e)?this.parse(e):e,n);return Array.from(new Set(Object.values(i.variables).flatMap(s=>s.map(r=>String(r)))))}variableSegments(e,n={}){return q(this,void 0,void 0,function*(){let i=yield oe(x(e)?this.parse(e):e,n);return Array.from(We(Object.values(i.variables).flatMap(s=>s.map(r=>r.toArray()))))})}variableSegmentsSync(e,n={}){let i=le(x(e)?this.parse(e):e,n);return Array.from(We(Object.values(i.variables).flatMap(s=>s.map(r=>r.toArray()))))}globalVariables(e,n={}){return q(this,void 0,void 0,function*(){let i=yield oe(x(e)?this.parse(e):e,n);return Object.keys(i.globals)})}globalVariablesSync(e,n={}){let i=le(x(e)?this.parse(e):e,n);return Object.keys(i.globals)}globalFullVariables(e,n={}){return q(this,void 0,void 0,function*(){let i=yield oe(x(e)?this.parse(e):e,n);return Array.from(new Set(Object.values(i.globals).flatMap(s=>s.map(r=>String(r)))))})}globalFullVariablesSync(e,n={}){let i=le(x(e)?this.parse(e):e,n);return Array.from(new Set(Object.values(i.globals).flatMap(s=>s.map(r=>String(r)))))}globalVariableSegments(e,n={}){return q(this,void 0,void 0,function*(){let i=yield oe(x(e)?this.parse(e):e,n);return Array.from(We(Object.values(i.globals).flatMap(s=>s.map(r=>r.toArray()))))})}globalVariableSegmentsSync(e,n={}){let i=le(x(e)?this.parse(e):e,n);return Array.from(We(Object.values(i.globals).flatMap(s=>s.map(r=>r.toArray()))))}};var bo=["Outerwear","Tops","Bottoms","Dresses","Bags","Shoes","Accessories"];var qe=[{handle:"new-arrivals",title:"New arrivals",rule:null},{handle:"women",title:"Women",rule:{tag:"Women"}},{handle:"men",title:"Men",rule:{tag:"Men"}},...bo.map(t=>({handle:t.toLowerCase(),title:t,rule:{type:t}}))];var ts=(t,e)=>e.map(n=>({title:n,url:`/collections/${t}?filter.p.product_type=${n}`})),ns=[{handle:"main-menu",title:"Main menu",items:[{title:"New arrivals",collection:"new-arrivals"},{title:"Women",collection:"women",items:ts("women",["Outerwear","Tops","Bottoms","Dresses"])},{title:"Men",collection:"men",items:ts("men",["Outerwear","Tops","Bottoms"])},{title:"Bags",collection:"bags"},{title:"Shoes",collection:"shoes"},{title:"Accessories",collection:"accessories"},{title:"Designers",page:"designers"}]},{handle:"footer",title:"Help",items:[{title:"Questions",page:"faq"},{title:"Contact",page:"contact"},{title:"About",page:"about"},{title:"Imprint",page:"imprint"}]}],$n=[{handle:"about",title:"About",template:null,published:!0,body:"<p>camellion resells designer clothing, bags and accessories. Everything is second-hand and there is one of each.</p><h2>How we list a piece</h2><p>The title says what it is: season, brand, colour, material, detail and type, plus the designer when we know who made it. We measure each piece by hand and photograph any flaws.</p><h2>Independent</h2><p>We are not affiliated with the brands we sell. Names are used only to describe the pieces.</p>"},{handle:"designers",title:"Designers",template:"designers",published:!0,body:""},{handle:"saved",title:"Saved",template:"saved",published:!0,body:""},{handle:"faq",title:"Questions",template:"faq",published:!0,body:""},{handle:"contact",title:"Contact",template:"contact",published:!0,body:"<p>Ask for more photos, extra measurements or anything else about a piece.</p>"},{handle:"imprint",title:"Imprint",template:null,published:!1,body:"<p>[Full name or company]<br>[Street and number]<br>[Postcode and town]<br>Switzerland</p><p>Email: [address]</p><p>UID, if registered: [CHE-000.000.000]</p>"}];function is({read:t,has:e,hasPhoto:n,pieces:i,origin:s}){let r={ids:[]},a=o=>JSON.parse(t(o)),l=o=>String(o).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),u=o=>String(o??"").replace(/[&<>"']/g,d=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[d]),p=(o,d,y)=>{let m=n(`${o}-${d}.webp`);return{src:`/photos/${o}-${d}.${m?"webp":"jpg"}`,alt:y,width:1200,height:m?1500:1600,aspect_ratio:m?.8:.75,media_type:"image"}},c=i.map((o,d)=>{let y=l(o.title),m=o.p.map((w,L)=>p(o.n,w,`${o.title}, photo ${L+1}`)),h=w=>({value:w}),_={id:1e3+d,title:o.fits,available:!o.sold,price:o.price*100,sku:`CL-${String(d+1).padStart(4,"0")}`};return{id:d+1,title:o.title,handle:y,url:`/products/${y}`,vendor:o.vendor,type:o.type,tags:o.who,price:o.price*100,price_min:o.price*100,price_varies:!1,compare_at_price:o.was?o.was*100:null,available:!o.sold,featured_image:m[0],images:m,media:m,object_type:"product",options:["Size"],variants:[_],has_only_default_variant:!1,selected_or_first_available_variant:_,published_at:new Date(Date.now()-d*2.2*864e5).toISOString(),colour:o.colour,fits:o.fits,condition:o.condition,description:`<p>${u(o.desc)}</p>`,metafields:{custom:{size_label:h(o.label),fits:h(o.fits),condition:h(o.condition),condition_notes:h(o.notes),season:h(o.season),material:h(o.material),measurements:h(o.m),colour:h(o.colour)}}}}),b=o=>d=>!o||(o.tag?d.tags.includes(o.tag):d.type===o.type),k=[["created-descending","Newest"],["price-ascending","Price, low to high"],["price-descending","Price, high to low"],["title-ascending","A to Z"]].map(([o,d])=>({value:o,name:d}));function O(o,d,y){let m=[["filter.v.availability","Availability",g=>g.available?"In stock":"Sold"],["filter.p.product_type","Category",g=>g.type],["filter.p.vendor","Designer",g=>g.vendor],["filter.p.m.custom.fits","Fits",g=>g.fits],["filter.p.m.custom.colour","Colour",g=>g.colour]],h=d.get("filter.v.price.gte"),_=d.get("filter.v.price.lte"),w=(g,T)=>{let $=new URLSearchParams;for(let[W,Q]of d)W!=="section_id"&&!(W===g&&(T==null||Q===T))&&$.append(W,Q);return`${y}?${$}`},L=g=>T=>m.every(([$,,W])=>$===g||!d.getAll($).length||d.getAll($).includes(W(T)))&&(!h||T.price>=h*100)&&(!_||T.price<=_*100),S=m.map(([g,T,$])=>{let W=[...new Set(o.map($))].sort().map(Q=>({param_name:g,value:Q,label:Q,active:d.getAll(g).includes(Q),count:o.filter(L(g)).filter(us=>$(us)===Q).length,url_to_remove:w(g,Q)}));return{type:"list",label:T,param_name:g,values:W,active_values:W.filter(Q=>Q.active)}}),C=new URLSearchParams([...d].filter(([g])=>!g.startsWith("filter.v.price")&&g!=="section_id"));S.push({type:"price_range",label:"Price",active_values:[],range_max:Math.max(0,...o.map(g=>g.price)),url_to_remove:`${y}?${C}`,min_value:{param_name:"filter.v.price.gte",value:h?h*100:null},max_value:{param_name:"filter.v.price.lte",value:_?_*100:null}});let I=d.get("sort_by")||"",D=o.filter(L());return I==="price-ascending"&&D.sort((g,T)=>g.price-T.price),I==="price-descending"&&D.sort((g,T)=>T.price-g.price),I==="title-ascending"&&D.sort((g,T)=>g.title.localeCompare(T.title)),{list:D,filters:S,sort_by:I,default_sort_by:"created-descending",sort_options:k}}let ge=new URLSearchParams;function J(o,d=ge){let y=o==="all"?{handle:o,title:"Products",rule:null}:qe.find(S=>S.handle===o),m,h,_=`/collections/${o}`;if(y)m=c.filter(b(y.rule)),h=y.title;else if(o==="vendors")h=d.get("q"),m=c.filter(S=>S.vendor===h);else return null;let{list:w,...L}=O(m,d,_);return{handle:o,title:h,url:_,products:w,products_count:w.length,all_products_count:m.length,description:"",...L}}let ye=Object.fromEntries(["all",...qe.map(o=>o.handle)].map(o=>[o,J(o)])),bt=o=>({title:o.title,handle:o.handle,url:`/pages/${o.handle}`,content:o.body,template:o.template}),xe=Object.fromEntries($n.map(o=>[o.handle,bt(o)])),os=o=>Object.fromEntries(ns.map(d=>{let y=m=>{let h=m.url||(m.collection?`/collections/${m.collection}`:`/pages/${m.page}`),_=(m.items||[]).map(y);return{title:m.title,url:h,links:_,current:o===h,active:o===h,child_active:_.some(w=>w.current||o.startsWith(w.url))}};return[d.handle,{title:d.title,handle:d.handle,links:d.items.map(y)}]})),In=()=>{let o=r.ids.map(d=>c.find(y=>y.variants[0].id===d)).map(d=>({key:`${d.variants[0].id}:x`,variant_id:d.variants[0].id,product:d,vendor:d.vendor,url:d.url,image:d.featured_image,quantity:1,final_line_price:d.price,line_level_discount_allocations:[],url_to_remove:`/cart/change?id=${d.variants[0].id}&quantity=0`}));return{items:o,item_count:o.length,total_price:o.reduce((d,y)=>d+y.final_line_price,0),taxes_included:!1,note:"",currency:{iso_code:"CHF"},cart_level_discount_applications:[]}},ae=new ht({templates:new Proxy({},{get:(o,d)=>typeof d=="string"&&e(`snippets/${d}`)?t(`snippets/${d}`):void 0}),extname:".liquid",cache:!1,jsTruthy:!1,strictFilters:!0}),_t=o=>Object.fromEntries(o.filter(Array.isArray)),Bn=o=>`CHF ${(o/100).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,"'")}`,ls={money:Bn,money_with_currency:Bn,money_without_currency:o=>(o/100).toFixed(2),handleize:l,asset_url:o=>`/assets/${o}`,stylesheet_tag:o=>`<link rel="stylesheet" href="${o}">`,image_url:o=>o?.src||"",placeholder_svg_tag:(o,d)=>`<svg class="${d||""}" viewBox="0 0 100 125"><path d="M38 34 26 44l6 12 6-4v38h24V52l6 4 6-12-12-10q-12 9-24 0z"/></svg>`,url_for_vendor:o=>`/collections/vendors?q=${encodeURIComponent(o)}`,preload_tag:(o,...d)=>{let y=_t(d);return`<link rel="preload" href="${o}" as="${y.as}" type="${y.type}" crossorigin>`},structured_data:o=>JSON.stringify({"@context":"https://schema.org","@type":"Product",name:o.title}).replace(/</g,"\\u003c"),payment_button:()=>"",payment_type_svg_tag:()=>"",default_errors:()=>"",format_code:o=>o,time_tag:o=>`<time>${String(o).slice(0,10)}</time>`,media_tag:()=>"",video_tag:()=>"",external_video_tag:()=>"",image_tag(o,...d){let y={alt:"",..._t(d)};return delete y.widths,delete y.preload,`<img src="${o}" ${Object.entries(y).filter(([,m])=>m!=null).map(([m,h])=>`${m}="${u(h)}"`).join(" ")}${y.width?"":' width="1600" height="2000"'}>`},t(o,...d){let y=_t(d),m=this.context.getSync(["__strings"]),h=o.split(".").reduce((_,w)=>_?.[w],m);return h&&typeof h=="object"&&(h=y.count===1?h.one:h.other),typeof h!="string"?(console.error("MISSING TRANSLATION",o),`[missing ${o}]`):h.replace(/\{\{\s*(\w+)\s*\}\}/g,(_,w)=>(o.endsWith("_html")?y[w]:u(y[w]))??"")}};for(let[o,d]of Object.entries(ls))ae.registerFilter(o,d);let Wn=o=>ae.registerTag(o,{parse(d,y){for(;y.length;)if(y.shift().name===`end${o}`)return;throw new Error(`${o} not closed`)},render(){return""}});Wn("schema"),Wn("doc");let Un=(o,d,y)=>ae.registerTag(o,class extends A{constructor(m,h,_,w){for(super(m,h,_),this.args=m.args,this.templates=[];h.length;){let L=h.shift();if(L.name===`end${o}`)return;this.templates.push(w.parseToken(L,h))}throw new Error(`${o} not closed`)}*render(m,h){let _=yield d(this,m,h);m.push(_),yield this.liquid.renderer.renderTemplates(this.templates,m,h),m.pop(),y&&h.write(y)}});Un("form",async(o,d,y)=>{let[m,...h]=o.args.split(/,(?=(?:[^'"]|'[^']*'|"[^"]*")*$)/).map(S=>S.trim()),_=m.replace(/['"]/g,""),w=[];for(let S of h){let C=S.match(/^([\w-]+):\s*(.+)$/);C&&w.push(`${C[1]}="${u(await ae.evalValue(C[2],d))}"`)}let L={product:"/cart/add",contact:"/contact",customer:"/contact",localization:"/localization",storefront_password:"/"}[_];return y.write(`<form method="post" action="${L}" accept-charset="UTF-8" ${w.join(" ")}><input type="hidden" name="form_type" value="${_}">`),{form:{"posted_successfully?":d.getSync(["__posted"])===_,errors:null}}},"</form>"),Un("paginate",async(o,d)=>{let[,y,m]=o.args.match(/^(\S+)\s+by\s+(\S+)$/),[h,_]=y.split("."),w=Number(await ae.evalValue(m,d)),L=d.getSync(["__q"]),S=d.getSync(["__path"]),C=d.getSync([h]),I=C[_],D=Number(L.get("page"))||1,g=Math.ceil(I.length/w),T=$=>{let W=new URLSearchParams(L);return W.delete("section_id"),W.set("page",$),{url:`${S}?${W}`}};return{[h]:{...C,[_]:I.slice((D-1)*w,D*w)},paginate:{pages:g,current_page:D,previous:D>1?T(D-1):null,next:D<g?T(D+1):null}}});let wt=(o,d)=>ae.registerTag(o,{parse(y){this.v=y.args.replace(/['"]/g,"").trim()},async render(y){return d(this.v,y.environments)}});wt("section",(o,d)=>Be({type:o},o,d)),wt("sections",async(o,d)=>{let y=a(`sections/${o}.json`);return(await Promise.all(y.order.map(m=>Be(y.sections[m],m,d)))).join("")}),wt("layout",()=>"");let Hn={collection:o=>typeof o=="string"?ye[o]:o,link_list:(o,d)=>d.__menus[o]},Gn=(o=[],d={},y)=>Object.fromEntries(o.filter(m=>m.id).map(m=>{let h=d[m.id]??m.default??null;return[m.id,Hn[m.type]&&h?Hn[m.type](h,y)??null:h]}));async function Be(o,d,y){let m=t(`sections/${o.type}.liquid`),h=JSON.parse(m.match(/{%-?\s*schema\s*-?%}([\s\S]*?){%-?\s*endschema/)[1]),_=(o.block_order||[]).map(L=>({id:L,type:o.blocks[L].type,shopify_attributes:"",settings:Gn(h.blocks.find(S=>S.type===o.blocks[L].type).settings,o.blocks[L].settings,y)})),w=await ae.parseAndRender(m,{...y,section:{id:d,blocks:_,settings:Gn(h.settings,o.settings,y)}},{globals:y});return`<div id="shopify-section-${d}" class="shopify-section">${w}</div>`}let cs=o=>Object.assign(new String(o),{red:parseInt(o.slice(1,3),16),green:parseInt(o.slice(3,5),16),blue:parseInt(o.slice(5,7),16)});function Se(o,d,y,m={}){let h=a("config/settings_data.json").current;d.get("case")&&(Se.nameCase=d.get("case")),Se.nameCase&&(h.name_case=Se.nameCase);let _=h.name_case==="upper"?"CAMELLION":"camellion";for(let S in h)S.startsWith("color_")&&(h[S]=cs(h[S]));let w=Se.lang||"en",L=[["en","English"],["de","Deutsch"]].map(([S,C])=>({iso_code:S,endonym_name:C}));return{__strings:a(w==="de"?"locales/de.json":"locales/en.default.json"),__q:d,__path:o,__menus:os(o),settings:h,request:{page_type:y,locale:{iso_code:w}},canonical_url:`${s}${o}`,content_for_header:'<meta name="robots" content="noindex">',current_page:Number(d.get("page"))||1,shop:{name:_,email:"hello@example.com",url:"/",vendors:[...new Set(c.map(S=>S.vendor))].sort(),customer_accounts_enabled:!0,policies:["Refund policy","Privacy policy","Terms of service","Shipping policy"].map(S=>({title:S,url:`/policies/${l(S)}`})),shipping_policy:{body:"x",url:"/policies/shipping-policy"},enabled_payment_types:[]},routes:{root_url:"/",cart_url:"/cart",cart_add_url:"/cart/add",cart_change_url:"/cart/change",search_url:"/search",predictive_search_url:"/search/suggest",account_url:"/account",all_products_collection_url:"/collections/all",product_recommendations_url:"/recommendations/products"},localization:{available_countries:[["CH","Switzerland","CHF"],["DE","Germany","EUR"],["FR","France","EUR"]].map(([S,C,I])=>({iso_code:S,name:C,currency:{iso_code:I}})),country:{iso_code:"CH"},available_languages:L,language:{iso_code:w}},cart:In(),collections:ye,pages:xe,additional_checkout_buttons:!1,...m}}let Yn=(o,d)=>{let y=d.toLowerCase().split(/\s+/).filter(Boolean);return o.filter(m=>y.every(h=>`${m.title} ${m.vendor} ${m.type} ${m.colour}`.toLowerCase().includes(h)))};async function ds(o){let d=o.pathname,y=o.searchParams,m=d.split("/").filter(Boolean),h,_={},w,L=200;if(!m.length)h="index",w="index",_.page_title="Second-hand designer",_.page_description="Second-hand designer clothing, bags and accessories. One of each.";else if(m[0]==="collections"&&!m[1])h=w="list-collections",_={page_title:"Collections",collections:qe.map(g=>ye[g.handle])};else if(m[0]==="collections"){let g=J(m[1],y);g&&(h=w="collection",_={collection:g,page_title:g.title})}else if(m[0]==="products"){let g=c.find(T=>T.handle===decodeURIComponent(m[1]));g&&(h=w="product",_={product:g,page_title:g.title,page_description:g.title,page_image:g.featured_image})}else if(d==="/recommendations/products"){let g=c.find($=>$.id===Number(y.get("product_id"))),T=c.filter($=>$!==g&&($.type===g.type||$.tags.some(W=>g.tags.includes(W)))).slice(0,4);h="product",w="product",_={product:g,recommendations:{performed:!0,products:T,products_count:T.length}}}else if(d==="/cart")h=w="cart",_.page_title="Bag";else if(d==="/search"){h=w="search";let g=y.get("q")||"",T=O(Yn(c,g),y,d);_={page_title:"Search",search:{...T,performed:!!g,terms:g,results:T.list,results_count:T.list.length}}}else if(d==="/search/suggest"){w="search";let g=y.get("q")||"";_.predictive_search={performed:!0,terms:g,resources:{products:Yn(c,g).slice(0,6),collections:qe.filter(T=>T.title.toLowerCase().includes(g.toLowerCase())).map(T=>ye[T.handle])}}}else if(d==="/password")h=w="password",_.page_title="Opening soon";else if(m[0]==="pages"&&xe[m[1]]){let g=xe[m[1]];h=g.template?`page.${g.template}`:"page",w="page",_={page:g,page_title:g.title}}else if(m[0]==="policies"||d==="/account"){h=w="page";let g=d==="/account"?"Account":m[1].replace(/-/g," ").replace(/^./,T=>T.toUpperCase());_={page_title:g,page:{title:g,content:"<p>Shopify provides this page once the store exists.</p>"}}}w||(h=w="404",L=404,_.page_title="Page not found");let S=Se(d,y,w,{..._,__posted:y.get("posted")}),C=y.get("section_id");if(C){let g=h&&e(`templates/${h}.json`)?a(`templates/${h}.json`):{sections:{}};return{status:L,html:await Be(g.sections[C]||{type:C},C,S)}}let I=a(`templates/${h}.json`),D=y.get("front");return D&&I.sections.hero&&Object.assign(I.sections.hero.settings,{animals:D==="logo",big_name:D==="name"}),S.content_for_layout=(await Promise.all(I.order.map(g=>Be(I.sections[g],g,S)))).join(""),{status:L,html:await ae.parseAndRender(t(`layout/${I.layout||"theme"}.liquid`),S,{globals:S})}}return{route:ds,cart:r,cartObj:In,products:c,globals:Se,COLLECTIONS:qe,PAGES:$n}}var ss=(t,e,n)=>t.replace(/\r/g,"").replace(/\b(href|src|action|data-recommend)="\/(?!\/)/g,`$1="${e}/`).replace(/url\("\//g,`url("${e}/`).replace(/window\.CL = \{[\s\S]*?\n\s*\};/,i=>i.replace(/: "\//g,`: "${e}/`)).replace(/content="https:\/(?!\/)/g,`content="${n}${e}/`).replace('<p class="foot__disclaimer">','<p class="foot__disclaimer">Preview. The shop is not open yet, so nothing here can be bought. ');var _o=new URL(document.currentScript.src).search,{files:rs,photos:wo,pieces:vo,base:me,origin:Pn}=Jn,fe={get:(t,e)=>{try{return JSON.parse(localStorage.getItem(`camellion-demo-${t}`))??e}catch{return e}},set:(t,e)=>{try{localStorage.setItem(`camellion-demo-${t}`,JSON.stringify(e))}catch{}}},yt=is({read:t=>rs[t],has:t=>t in rs,hasPhoto:t=>wo.includes(t),pieces:vo,origin:Pn+me}),Dn=document.documentElement,Vn=async t=>{let e=new URL(t,location.href);yt.cart.ids=fe.get("bag",[]),yt.globals.lang=fe.get("lang","en");let n=e.pathname.slice(me.length).replace(/(\/index)?(\.html)?$/,"")||"/",{status:i,html:s}=await yt.route(new URL(n+e.search,Pn));return{status:i,html:ss(s,me,Pn)}},as=window.fetch.bind(window),Rn=(t,e)=>new Response(JSON.stringify(e),{status:t,headers:{"Content-Type":"application/json"}});window.fetch=async(t,e={})=>{let n=new URL(t.url||t,location.href);if(n.origin!==location.origin||!n.pathname.startsWith(`${me}/`))return as(t,e);let i=n.pathname.slice(me.length),s=fe.get("bag",[]);if(i==="/cart/add.js"){let l=Number(e.body.get("id"));return yt.products.some(u=>u.variants[0].id===l&&u.available)?(s.includes(l)||fe.set("bag",[...s,l]),Rn(200,{id:l})):Rn(422,{description:"This piece is sold."})}if(i==="/cart/change.js")return fe.set("bag",s.filter(l=>l!==parseInt(JSON.parse(e.body).id,10))),Rn(200,{});if(!n.searchParams.has("section_id"))return as(t,e);let{status:r,html:a}=await Vn(n);return new Response(a,{status:r,headers:{"Content-Type":"text/html"}})};var ko={en:{buy:"This is a preview. Checkout opens when the shop does.",send:"This is a preview. Nothing was sent."},de:{buy:"Das ist eine Vorschau. Bezahlen geht, sobald der Shop offen ist.",send:"Das ist eine Vorschau. Es wurde nichts gesendet."}};addEventListener("submit",t=>{let e=t.target,n=new URL(e.action,location.href).pathname.slice(me.length);if(e.method!=="post"||e.matches("[data-buy]"))return;t.preventDefault(),t.stopPropagation(),e.querySelector("[data-demo]")?.remove();let i=document.createElement("p");i.className="notice",i.dataset.demo="",i.setAttribute("role","status"),i.textContent=ko[fe.get("lang","en")][n==="/cart"?"buy":"send"],e.append(i)},!0);addEventListener("change",t=>{t.target.matches?.("[data-autosubmit]")&&(t.stopPropagation(),t.target.name==="locale_code"&&(fe.set("lang",t.target.value),location.reload()))},!0);var xo=async()=>{let t=new DOMParser().parseFromString((await Vn(location.href)).html,"text/html");document.title=t.title,Dn.lang=t.documentElement.lang,document.body.className=t.body.className,document.body.replaceChildren(...t.body.childNodes),document.body.querySelectorAll("script:not([type])").forEach(e=>{let n=document.createElement("script");n.textContent=e.textContent,e.replaceWith(n)})},So=async()=>{try{if(Dn.classList.contains("demo-wait"))await xo();else if(fe.get("bag",[]).length){let e=new DOMParser().parseFromString((await Vn(`${me}/cart?section_id=cart-drawer`)).html,"text/html").querySelector("[data-bag]");document.querySelector("[data-bag]")?.replaceWith(e),document.querySelectorAll("[data-cart-count]").forEach(n=>{n.textContent=e.dataset.count})}}finally{Dn.classList.remove("demo-wait");let t=document.createElement("script");t.src=`${me}/assets/theme.js${_o}`,document.head.append(t)}};So();})();
