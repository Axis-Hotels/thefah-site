#!/usr/bin/env python3
"""Build The FAH pages.

Outputs
  tilda/thefah-{en,ru,th}.html   code for the Tilda T123 "HTML code" block (photos from asset_base)
  tilda/НАСТРОЙКИ СТРАНИЦ.md     title, description, page address and HEAD code for Tilda
  docs/{en,ru,th}/index.html     standalone previews for GitHub Pages (photos from ../img)
  docs/logo.svg                  full logo lockup

Python standard library only: python3 scripts/build.py
"""
import json
import math
import re
import sys
import xml.etree.ElementTree as ET
from html import escape
from pathlib import Path
from urllib.parse import quote, quote_plus

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"
LANGS = ["en", "ru", "th"]
LANG_LABEL = {"en": "EN", "ru": "RU", "th": "TH"}
HOTEL_NAME = "the Fah by Axis.Bangkok"
TH_ADDRESS = "128/10–11 ซอยสีลม 6 ถนนสีลม แขวงสุริยวงศ์ เขตบางรัก กรุงเทพมหานคร 10500"
SVG_NS = "http://www.w3.org/2000/svg"
HOTEL_PHOTOS = ["hotel-lounge", "hotel-facade", "hotel-entrance"]
HERO_PHOTO = "penthouse-photo-30"
HERO_SIZES = "(max-width: 680px) 100vw, 69vw"
AXIS_OFFERS = ("family", "cashback", "pets", "long-stay", "early-booking")


def load(name):
    return json.loads((CONTENT / name).read_text(encoding="utf-8"))


def e(text):
    return escape(str(text), quote=True)


def plural(n, forms, lang):
    if lang == "ru" and len(forms) == 3:
        n = abs(n) % 100
        if 11 <= n <= 19:
            return forms[2]
        n %= 10
        return forms[0] if n == 1 else forms[1] if 2 <= n <= 4 else forms[2]
    return forms[0] if n == 1 else forms[1]


# ---------- logo ----------

def logo_parts():
    ET.register_namespace("", SVG_NS)
    root = ET.parse(ROOT / "source/logo/The_FAH_by_Axis_Bangkok.svg").getroot()

    def part(el_id):
        el = root.find(f".//*[@id='{el_id}']")
        s = ET.tostring(el, encoding="unicode")
        s = s.replace(f' xmlns="{SVG_NS}"', "")
        s = re.sub(r'\s+id="[^"]*"', "", s)
        s = s.replace("#102843", "currentColor").replace("#273E57", "currentColor")
        s = re.sub(r"<title[^>]*>.*?</title>", "", s, flags=re.S)
        return re.sub(r"\s+", " ", s).strip()

    return {k: part(v) for k, v in {"wing": "fah-wing", "word": "fah-wordmark", "rule": "copper-accent",
                                    "axis": "axis-bangkok-endorsement"}.items()}


def logo_svgs(p):
    label = e(HOTEL_NAME)
    # master lockup: wing above, wordmark, copper rule, "by Axis.Bangkok"
    full = (f'<svg xmlns="{SVG_NS}" viewBox="180 196 366 340" role="img" aria-label="{label}" class="fah-logo-full">'
            + p["wing"] + p["word"] + p["rule"] + p["axis"] + "</svg>")
    # horizontal header lockup: wing left, wordmark over an enlarged endorsement
    header = (f'<svg xmlns="{SVG_NS}" viewBox="0 -2 602 164" role="img" aria-label="{label}" class="fah-logo-h">'
              f'<g transform="translate(0 15) scale(1.1) translate(-289 -206)">{p["wing"]}</g>'
              f'<g transform="translate(176 2) translate(-187 -356)">{p["word"]}</g>'
              f'<g transform="translate(176 94) scale(1.6) translate(-227 -488)">{p["axis"]}</g>'
              "</svg>")
    standalone = full.replace(' role="img"', ' color="#102843" role="img"') + "\n"
    return full, header, standalone


# ---------- geometry ----------

def project(lat, lon, m):
    return ((lon - m["west"]) / (m["east"] - m["west"]) * m["width"],
            (m["north"] - lat) / (m["north"] - m["south"]) * m["height"])


def metres(a, b):
    la1, lo1, la2, lo2 = map(math.radians, (*a, *b))
    h = math.sin((la2 - la1) / 2) ** 2 + math.cos(la1) * math.cos(la2) * math.sin((lo2 - lo1) / 2) ** 2
    return 2 * 6371000 * math.asin(math.sqrt(h))


def walk_minutes(ll, m):
    return max(1, round(metres(m["hotel"], ll) * m["walk_factor"] / m["metres_per_minute"]))


# ---------- pieces ----------

ICON = {
    "l": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    "r": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    "x": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    "arrow": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
}


def img(base, slug, alt, sizes, cls="", eager=False):
    small, large = f"{base}/img/{slug}-700.jpg", f"{base}/img/{slug}-1400.jpg"
    load_attr = 'fetchpriority="high"' if eager else 'loading="lazy"'
    c = f' class="{cls}"' if cls else ""
    return (f'<img{c} src="{small}" srcset="{small} 700w, {large} 1400w" sizes="{sizes}" '
            f'alt="{e(alt)}" {load_attr} decoding="async" data-full="{large}">')


def fmt_size(size, lang):
    s = f"{size:g}"
    return s.replace(".", ",") if lang == "ru" else s


def contacts_list(cfg, t, lang):
    c = t["contacts"]
    rows = [(c["address"], e(c.get("address_text") or cfg["address_line"]))]
    if cfg.get("phone"):
        tel = re.sub(r"[^\d+]", "", cfg["phone"])
        rows.append((c["phone"], f'<a href="tel:{tel}">{e(cfg["phone"])}</a>'))
    if cfg.get("email"):
        rows.append((c["email"], f'<a href="mailto:{e(cfg["email"])}">{e(cfg["email"])}</a>'))
    if cfg.get("line_url"):
        rows.append((c["line"], f'<a href="{e(cfg["line_url"])}" target="_blank" rel="noopener">LINE</a>'))
    if lang != "th":
        rows.append((c["taxi"], f'<span lang="th">{TH_ADDRESS}</span>'))
    return "".join(f"<div><dt>{e(k)}</dt><dd>{v}</dd></div>" for k, v in rows)


def google_maps_url(location):
    return "https://www.google.com/maps/search/?api=1&query=" + quote_plus(",".join(map(str, location)))


def json_ld(cfg, t, base, lang, rooms, location):
    url = cfg["site_origin"] + cfg["pages"][lang]
    absolute = base.startswith("http")
    hotel_amenities = ["Free Wi-Fi in the lobby", "Luggage storage", "Security staff", "CCTV",
                       "Parking (THB 300 per day, reservation required)", "Smoke-free rooms",
                       "Designated smoking area", "Contactless check-in", "Online pre-registration"]
    room_amenities = ["Air conditioning", "Free Wi-Fi", "Satellite TV", "Kettle with tea and coffee",
                      "Hairdryer", "In-room safe", "Slippers", "Luggage rack"]
    feature = lambda n: {"@type": "LocationFeatureSpecification", "name": n, "value": True}
    places = []
    for r in rooms:
        rl = r[lang]
        room = {
            "@type": "HotelRoom", "name": rl["name"], "description": rl["text"],
            "floorSize": {"@type": "QuantitativeValue", "value": r["size"], "unitCode": "MTK"},
            "occupancy": {"@type": "QuantitativeValue", "maxValue": r["guests"]},
            "amenityFeature": [feature(a) for a in room_amenities + r["schema_amenities"]],
            "url": f"{url}#fah-{r['id']}",
        }
        if r["schema_beds"]:
            room["bed"] = [{"@type": "BedDetails", "numberOfBeds": n, "typeOfBed": kind} for n, kind in r["schema_beds"]]
        if absolute and r["photos"] and not rl.get("photo_note"):
            room["image"] = [f"{base}/img/{s}-1400.jpg" for s in r["photos"][:3]]
        places.append(room)
    data = {
        "@context": "https://schema.org", "@type": "Hotel", "@id": cfg["site_origin"] + cfg["pages"]["en"] + "#hotel",
        "name": HOTEL_NAME, "url": url, "description": t["meta_description"], "inLanguage": lang,
        "brand": {"@type": "Brand", "name": "Axis Hotels", "url": cfg["site_origin"]},
        "address": {"@type": "PostalAddress", "streetAddress": "128/10–11 Soi Silom 6, Silom Road, Suriya Wong",
                    "addressLocality": "Bang Rak, Bangkok", "postalCode": "10500", "addressCountry": "TH"},
        "geo": {"@type": "GeoCoordinates", "latitude": location[0], "longitude": location[1]},
        "hasMap": google_maps_url(location),
        "checkinTime": "15:00", "checkoutTime": "12:00", "smokingAllowed": False,
        "amenityFeature": [feature(a) for a in hotel_amenities],
        "containsPlace": places,
    }
    if absolute:
        data["image"] = [f"{base}/img/{s}-1400.jpg" for s in (HERO_PHOTO, "hotel-facade", "suite-bedroom")]
        data["logo"] = f"{base}/logo.svg"
    if cfg.get("phone"):
        data["telephone"] = cfg["phone"]
    if cfg.get("email"):
        data["email"] = cfg["email"]
    if cfg.get("same_as"):
        data["sameAs"] = cfg["same_as"]
    if cfg.get("booking_url"):
        data["potentialAction"] = {"@type": "ReserveAction", "target": cfg["booking_url"].replace("{lang}", lang)}
    return '<script type="application/ld+json">' + json.dumps(data, ensure_ascii=False) + "</script>"


# ---------- sections ----------

def section_hero(t, base, lang, hotel_logo, langs_html):
    h = t["hero"]
    b = t["booking"]
    guests = "".join(f'<option value="{n}"{" selected" if n == 2 else ""}>{n}</option>' for n in range(1, 7))
    photo = img(base, HERO_PHOTO, t["photos"][HERO_PHOTO], HERO_SIZES, eager=True)
    section_links = "".join(f'<a href="#fah-{key}">{e(t["nav"][key])}</a>' for key in ("rooms", "area", "hotel", "reviews", "contacts"))
    return f'''
<section class="fah-cover fah-hero">
  <div class="fah-netheader">
    <a href="https://axis-hotels.com/{lang}/bangkok" class="fah-netlogo"><img src="{base}/img/axis-bangkok.png" alt="AXIS.Bangkok"></a>
    <nav class="fah-netlinks" aria-label="{e(t["menu"])}">{section_links}</nav>
    <a class="fah-netbook" href="#fah-dates">{e(t["book"])}</a>
    <div class="fah-langs">{langs_html}</div>
    <details class="fah-netmobile">
      <summary aria-label="{e(t["menu"])}"><span></span><span></span><span></span></summary>
      <nav aria-label="{e(t["menu"])}">{section_links}<a href="#fah-dates">{e(t["book"])}</a><div class="fah-langs">{langs_html}</div></nav>
    </details>
  </div>
  <div class="fah-hero__bar" id="fah-dates">
    <form class="fah-booking" data-fah-booking novalidate>
      <label><span>{e(b["checkin"])}</span><input type="date" name="checkin" required></label>
      <label><span>{e(b["checkout"])}</span><input type="date" name="checkout" required></label>
      <label class="fah-booking__guests"><span>{e(b["guests"])}</span><select name="guests">{guests}</select></label>
      <button type="submit" class="fah-btn fah-btn--copper">{e(b["cta"])}<small class="fah-booking__nights" aria-live="polite"></small></button>
    </form>
  </div>
  <div class="fah-cover__spread">
    <figure class="fah-cover__visual">
      <button type="button" class="fah-zoom">{photo}</button>
      <figcaption>Penthouse Suite</figcaption>
    </figure>
    <div class="fah-cover__story">
      <div class="fah-cover__logo">{hotel_logo}</div>
      <h1>{e(h["title"])}</h1>
      <p class="fah-cover__lead">{e(h["lead"])}</p>
      <p class="fah-welcome">{e(h["welcome"])}</p>
      <a class="fah-cover__explore" href="#fah-rooms">{e(h["rooms_btn"])}</a>
    </div>
  </div>
</section>'''


def room_slides(t, photos, base):
    gallery = t["gallery"]
    return "".join(
        f'<li><button type="button" class="fah-zoom" aria-label="{e(gallery["open"])} {index} {e(gallery["of"])} {len(photos)}">'
        + img(base, slug, t["photos"][slug], "(min-width: 900px) 60vw, 100vw") + "</button></li>"
        for index, slug in enumerate(photos, start=1)
    )


def room_picker(t, count):
    picker = t["rooms"]["picker"]
    return f'''<div class="fah-room-picker">
      <div class="fah-room-picker__label">
        <strong>{e(picker["label"])}</strong>
        <button type="button" class="fah-room-picker__details">{e(picker["details"])} {ICON["arrow"]}</button>
      </div>
      <div class="fah-room-picker__steps">
        <button type="button" data-room-step="-1" aria-label="{e(picker["previous"])}" aria-controls="fah-room-tabs" disabled>{ICON["l"]}</button>
        <span class="fah-room-picker__count" role="status">1 / {count}</span>
        <button type="button" data-room-step="1" aria-label="{e(picker["next"])}" aria-controls="fah-room-tabs">{ICON["r"]}</button>
      </div>
    </div>'''


def section_rooms(t, rooms, base, lang, booking):
    rt = t["rooms"]
    fits = "".join(f'<button type="button" class="fah-chip" data-fit="{k}" aria-pressed="false">{e(v)}</button>'
                   for k, v in rt["fits"].items())
    maxa = max(r["size"] for r in rooms)
    squares = ""
    for r in sorted(rooms, key=lambda r: -r["size"]):
        side = 100 * math.sqrt(r["size"] / maxa)
        squares += f'<rect data-room-ref="{r["id"]}" x="2" y="{102 - side:.1f}" width="{side:.1f}" height="{side:.1f}"/>'
    tabs, panels = "", ""
    for i, r in enumerate(rooms):
        rl = r[lang]
        size = f'{fmt_size(r["size"], lang)} {rt["sqm"]}'
        guests = rt["guests"].replace("{n}", str(r["guests"]))
        tabs += (f'<button type="button" class="fah-tab{" is-on" if i == 0 else ""}" data-room-tab="{r["id"]}" aria-selected="{"true" if i == 0 else "false"}" role="tab" '
                 f'data-fits="{" ".join(r["fits"])}"><span class="fah-tab__n">{i + 1:02d}</span><span class="fah-tab__name">{e(rl.get("tab_name", rl["name"]))}</span>'
                 f'<span class="fah-tab__meta">{e(size)} · {e(guests)}</span><span class="fah-tab__match">{e(rt["match"])}</span></button>')
        n = len(r["photos"])
        if n:
            slides = room_slides(t, r["photos"], base)
            media = (f'<div class="fah-room__media"><ul class="fah-track">{slides}</ul>'
                     f'<button type="button" class="fah-nav fah-prev" aria-label="{e(t["gallery"]["prev"])}">{ICON["l"]}</button>'
                     f'<button type="button" class="fah-nav fah-next" aria-label="{e(t["gallery"]["next"])}">{ICON["r"]}</button>'
                     f'<span class="fah-count">1 / {n}</span></div>')
        elif rl.get("tab_name"):
            media = ""
        else:
            beds = r.get("bedrooms", 1)
            doors = "".join("<i></i>" for _ in range(beds))
            media = (f'<div class="fah-room__media fah-noimg"><div class="fah-noimg__plan" aria-hidden="true">{doors}</div>'
                     f'<p class="fah-noimg__n">{beds} {e(plural(beds, rt["bedrooms"], lang))} · {e(size)}</p>'
                     f'<p class="fah-noimg__note">{e(rt["no_photos"])}</p></div>')
        if rl.get("photo_note"):
            media = f'<figure>{media}<figcaption class="fah-note">{e(rl["photo_note"])}</figcaption></figure>'
        if media:
            media = f"  {media}\n"
        rows = "".join(f'<div><dt>{e(label)}</dt><dd>{e(value)}</dd></div>'
                       for label, value in rl["equipment"])
        if rl.get("outlook"):
            rows += f'<div><dt>{e(rt["outlook"])}</dt><dd>{e(rl["outlook"])}</dd></div>'
        panels += f'''
<article class="fah-room{" is-on" if i == 0 else ""}" data-room="{r["id"]}" id="fah-{r["id"]}" role="tabpanel">
{media}  <div class="fah-room__info">
    <div class="fah-room__main">
      <h3>{e(rl["name"])} <span class="fah-room__subtitle">{e(rl["subtitle"])}</span></h3>
      <p class="fah-room__specs">{e(rl["specs"])}</p>
      <p class="fah-room__text">{e(rl["text"])}</p>
      <a class="fah-btn fah-btn--navy" href="{e(booking + "&room-type=" + str(r["exely_room"]) if booking.startswith("http") and r.get("exely_room") else booking)}" data-fah-book>{e(rt["book_room"])} {ICON["arrow"]}</a>
    </div>
    <div class="fah-room__equipment">
      <h4>{e(rt["equipment_title"])}</h4>
      <dl class="fah-room__dl">{rows}</dl>
    </div>
  </div>
</article>'''
    amen = "".join(f"<li>{e(a)}</li>" for a in rt["amenities"])
    return f'''
<section class="fah-section fah-rooms" id="fah-rooms">
  <div class="fah-wrap">
    <div class="fah-rooms__header">
      <h2>{e(rt["title"])}</h2>
      <div class="fah-who" role="group" aria-labelledby="fah-room-fits">
        <p id="fah-room-fits">{e(rt["who"])}</p>
        <div class="fah-chips">{fits}</div>
      </div>
    </div>
    <div class="fah-rooms__grid">
      <aside class="fah-rooms__side">
        {room_picker(t, len(rooms))}
        <div class="fah-tabs" id="fah-room-tabs" aria-label="{e(rt["picker"]["label"])}" role="tablist">{tabs}</div>
        <figure class="fah-scale">
          <svg viewBox="0 0 104 104" aria-hidden="true">{squares}</svg>
          <figcaption><b>{e(rt["size_title"])}</b>{e(rt["size_note"])}</figcaption>
        </figure>
      </aside>
      <div class="fah-rooms__stage">{panels}
        <div class="fah-allrooms"><p class="fah-allrooms__title">{e(rt["amenities_title"])}</p><ul>{amen}</ul><p class="fah-allrooms__note">{e(rt["amenities_note"])}</p></div>
      </div>
    </div>
  </div>
</section>'''


def section_hotel(t, base):
    ht = t["hotel"]
    photos = "".join(
        f'<li><button type="button" class="fah-zoom">{img(base, s, t["photos"][s], "(min-width: 900px) 24vw, 46vw")}</button>'
        f'<span>{e(t["photos"][s])}</span></li>' for s in HOTEL_PHOTOS)
    facts = "".join(f"<li><span>{e(label)}</span><strong>{e(value)}</strong></li>" for value, label in ht["facts"])
    return f'''
<section class="fah-section fah-hotel" id="fah-hotel">
  <div class="fah-wrap">
    <h2>{e(ht["title"])}</h2>
    <ul class="fah-stay">{facts}</ul>
    <div class="fah-hotel__head">
      <p class="fah-lead">{e(ht["lead"])}</p>
      <p class="fah-hotel__online">{e(ht["online"])}</p>
    </div>
  </div>
  <ul class="fah-wrap fah-hotel__photos">{photos}</ul>
</section>'''


def section_area(t, places, routes, m, lang, base, map_link):
    at, tt = t["area"], t["transit"]
    cats = ["all"] + [c for c in ["transit", "night", "food", "sight", "shop"] if any(p["cat"] == c for p in places)]
    filters = "".join(f'<button type="button" class="fah-chip{" is-on" if c == "all" else ""}" data-cat="{c}" aria-pressed="{"true" if c == "all" else "false"}">{e(at["filters"][c])}</button>' for c in cats)
    hx, hy = project(*m["hotel"], m)
    vx, vy, W, H = m.get("view", [0, 0, m["width"], m["height"]])
    by_id = {p["id"]: p for p in places}
    items, markers, mins = "", "", []
    for i, p in enumerate(sorted(places, key=lambda p: walk_minutes(p["ll"], m))):
        mn = walk_minutes(p["ll"], m)
        mins.append(mn)
        x, y = project(*p["ll"], m)
        name, note = p[lang]
        items += (f'<li data-place="{p["id"]}" data-cat="{p["cat"]}"><button type="button" aria-pressed="false">'
                  f'<span class="fah-place__dot fah-cat-{p["cat"]}" data-n="{i + 1}"></span><span class="fah-place__name">{e(name)}<small>{e(note)}</small></span>'
                  f'<span class="fah-place__min">{mn} {e(t["min"])}</span></button></li>')
        markers += (f'<g class="fah-marker fah-cat-{p["cat"]}" data-place="{p["id"]}" data-cat="{p["cat"]}" transform="translate({x:.1f} {y:.1f})">'
                    f'<line class="fah-marker__path" x1="0" y1="0" x2="{hx - x:.1f}" y2="{hy - y:.1f}"/>'
                    f'<circle r="14"/><text dy="5">{i + 1}</text></g>')
    hotel_mark = (f'<g class="fah-hotelpin" transform="translate({hx:.1f} {hy:.1f})"><circle class="fah-hotelpin__pulse" r="18"/>'
                  f'<circle r="15"/><path d="M-6 5c2-6 6-9 12-10-3 3-4 6-9 8 3 0 5-1 7-2-3 3-6 4-10 4z" fill="#fff"/></g>')
    lines, stations = routes["lines"], routes["stations"]
    options, panels = "", ""
    for i, r in enumerate(routes["routes"]):
        name, note = r[lang]
        on = " is-on" if i == 0 else ""
        options += f'<option value="{e(r["id"])}" data-walk="{e(r["walk_to"])}">{e(name)} · ≈ {r["minutes"]} {e(t["min"])}</option>'
        first = r["legs"][0]
        station_place = by_id[r["walk_to"]]
        wmin = walk_minutes(station_place["ll"], m)
        steps = [f'<li class="fah-step fah-step--start"><b>{e(tt["from"])}</b><small>Soi Silom 6</small></li>',
                 f'<li class="fah-step fah-step--walk"><span>{e(tt["walk"])} {e(station_place[lang][0])} · {wmin} {e(t["min"])}</span></li>']
        prev_to = None
        for k, leg in enumerate(r["legs"]):
            ln = lines[leg["line"]]
            if k > 0:
                frm, to = stations[prev_to][lang], stations[leg["from"]][lang]
                label = tt["boat"] if leg["line"] == "boat" else tt["change"]
                via = frm if frm == to else f"{frm} → {to}"
                steps.append(f'<li class="fah-step fah-step--change"><b>{e(label)}</b><small>{e(via)}</small></li>')
            else:
                steps.append(f'<li class="fah-step fah-step--station" style="--c:{ln["color"]}"><b>{e(stations[leg["from"]][lang])}</b><small>{e(ln[lang])}</small></li>')
            ride = (f'{leg["stops"]} {e(plural(leg["stops"], tt["stops"], lang))}' if leg["stops"] else e(ln[lang]))
            ticks = "".join("<i></i>" for _ in range(max(0, leg["stops"] - 1)))
            steps.append(f'<li class="fah-step fah-step--ride" style="--c:{ln["color"]}"><span class="fah-step__line">{ticks}</span><span>{ride}{" · " + e(ln[lang]) if leg["stops"] and k > 0 else ""}</span></li>')
            steps.append(f'<li class="fah-step fah-step--station" style="--c:{ln["color"]}"><b>{e(stations[leg["to"]][lang])}</b></li>')
            prev_to = leg["to"]
        steps.append(f'<li class="fah-step fah-step--end"><b>{e(name)}</b><small>{e(note)}</small></li>')
        total = tt["total"].replace("{n}", str(r["minutes"]))
        panels += (f'<div class="fah-route{on}" data-route="{r["id"]}"><p class="fah-route__total">≈ {r["minutes"]}<small>{e(t["min"])}</small></p>'
                   f'<p class="fah-route__sub">{e(total)}</p><ol class="fah-steps">{"".join(steps)}</ol></div>')

    lead = at["lead"].replace("{max}", str(max(mins)))
    return f'''
<section class="fah-section fah-area" id="fah-area">
  <div class="fah-wrap">
    <div class="fah-head fah-head--row">
      <div><h2>{e(at["title"])}</h2></div>
      <p class="fah-lead">{e(lead)}</p>
    </div>
    <div class="fah-area__grid">
      <div class="fah-map">
        <div class="fah-map__top">
          <strong>The Fah · Silom Soi 6</strong>
          <a class="fah-map__directions" href="{e(map_link)}" target="_blank" rel="noopener">{e(at["map_link"])} {ICON["arrow"]}</a>
        </div>
        <div class="fah-map__canvas">
          <img src="{base}/img/silom-map.svg" alt="{e(at["map_alt"])}" loading="lazy" width="{W}" height="{H}">
          <svg class="fah-map__layer" viewBox="{vx} {vy} {W} {H}" aria-hidden="true">{markers}{hotel_mark}</svg>
        </div>
        <div class="fah-map__caption">
          <p class="fah-map__selected" aria-live="polite" data-place-label="{e(at["selected"])}"></p>
          <small>© OpenStreetMap</small>
        </div>
      </div>
      <div class="fah-area__panel">
        <div class="fah-seg" role="group" aria-label="{e(at["title"])}">
          <button type="button" class="fah-seg__btn is-on" data-mode="walk" aria-pressed="true" aria-controls="fah-walk">{e(at["mode_walk"])}</button>
          <button type="button" class="fah-seg__btn" data-mode="transit" aria-pressed="false" aria-controls="fah-transit">{e(at["mode_transit"])}</button>
        </div>
        <div class="fah-mode is-on" data-mode-panel="walk" id="fah-walk">
          <div class="fah-chips">{filters}</div>
          <ol class="fah-places" id="fah-places">{items}</ol>
          <button type="button" class="fah-places__toggle" data-less="{e(at["less"])}" aria-expanded="false" aria-controls="fah-places" hidden>{e(at["more"])}</button>
          <p class="fah-note">{e(at["approx"])}</p>
        </div>
        <div class="fah-mode" data-mode-panel="transit" id="fah-transit">
          <p class="fah-mode__lead">{e(tt["lead"])}</p>
          <label class="fah-route-picker">
            <span>{e(at["destination"])}</span>
            <select data-route-select>{options}</select>
          </label>
          <div class="fah-routes">{panels}</div>
        </div>
      </div>
    </div>
  </div>
</section>'''


def section_faq(t):
    f = t["faq"]
    items = "".join(f"<details><summary>{e(q)}</summary><p>{e(a)}</p></details>" for q, a in f["items"])
    return f'''
<section class="fah-section fah-faq" id="fah-faq">
  <div class="fah-wrap fah-faq__grid">
    <div><p class="fah-kicker">{e(f["kicker"])}</p><h2>{e(f["title"])}</h2></div>
    <div class="fah-faq__list">{items}</div>
  </div>
</section>'''


def section_footer(t, cfg, logos, map_link):
    c = t["contacts"]
    line_button = ""
    if cfg.get("line_url"):
        line_button = (f'<a class="fah-btn fah-btn--ghost" href="{e(cfg["line_url"])}" target="_blank" rel="noopener">'
                       f'{e(c["line_btn"])} {ICON["arrow"]}</a>\n          ')
    return f'''
<footer class="fah-footer" id="fah-contacts">
  <div class="fah-wrap fah-footer__grid">
    <div class="fah-footer__logo">{logos[0]}</div>
    <div>
      <h2>{e(c["title"])}</h2>
      <p class="fah-footer__lead">{e(c["lead"])}</p>
      <dl class="fah-contacts">{contacts_list(cfg, t, t["_lang"])}</dl>
        <div class="fah-footer__actions">
          {f'<a class="fah-btn fah-btn--copper" href="https://wa.me/{e(cfg["whatsapp"])}" target="_blank" rel="noopener">{e(c["whatsapp_btn"])} {ICON["arrow"]}</a>' if cfg.get("whatsapp") else ""}
          {line_button}<a class="fah-btn fah-btn--ghost" href="{e(cfg.get("contact_map_url") or map_link)}" target="_blank" rel="noopener">{e(c["directions"])} {ICON["arrow"]}</a>
        </div>
    </div>
  </div>
  <div class="fah-footer__bottom"><div class="fah-wrap"><span>© 2026 {HOTEL_NAME}. {e(t["footer"])}</span></div></div>
</footer>'''


def section_benefits(t, lang, base):
    offers_anchor = "#rec5096805001" if lang == "th" else "#offers"
    offers_url = f"https://axis-hotels.com/{lang}/bangkok{offers_anchor}"
    offers = t["benefits"]["offers"]
    cards = "".join(
        f'<li>{img(base, f"axis-offer-{lang}-{key}", offers["images"][key], "(max-width: 680px) 85vw, 48vw")}</li>'
        for key in AXIS_OFFERS
    )
    return f'''<div class="fah-benefits">
  <section class="fah-section fah-offers" id="fah-offers" aria-labelledby="fah-offers-title">
    <div class="fah-wrap">
      <div class="fah-offers__head">
        <div>
          <h2 id="fah-offers-title">{e(offers["title"])}</h2>
          <p>{e(offers["text"])}</p>
        </div>
        <div class="fah-offers__controls">
          <button type="button" class="fah-offers__arrow" data-offer-step="-1" aria-controls="fah-offers-track" aria-label="{e(offers["previous"])}" disabled>{ICON["l"]}</button>
          <button type="button" class="fah-offers__arrow" data-offer-step="1" aria-controls="fah-offers-track" aria-label="{e(offers["next"])}">{ICON["r"]}</button>
        </div>
      </div>
      <ul class="fah-offers__track" id="fah-offers-track" aria-labelledby="fah-offers-title" tabindex="0">{cards}</ul>
      <a class="fah-offers__link" href="{e(offers_url)}">{e(offers["button"])} {ICON["arrow"]}</a>
    </div>
  </section>
</div>'''


def section_reviews(reviews, lang):
    cards = []
    for review in reviews["items"]:
        link = review["url"] + "#:~:text=" + quote(review["anchor"], safe="")
        source = reviews["link"][lang].format(source=review["source"])
        cards.append(f'''<li class="fah-review">
          <a class="fah-review__link" href="{e(link)}" target="_blank" rel="noopener">
            <span class="fah-review__meta"><strong>{e(review["author"])}</strong><span>{e(review["rating"])}</span></span>
            <span class="fah-review__summary">{e(review["summary"][lang])}</span>
            <span class="fah-review__source">{e(source)} {ICON["arrow"]}</span>
          </a>
        </li>''')
    return f'''<section class="fah-section fah-reviews" id="fah-reviews" aria-labelledby="fah-reviews-title">
      <div class="fah-wrap">
        <div class="fah-head">
          <h2 id="fah-reviews-title">{e(reviews["title"][lang])}</h2>
          <p class="fah-note">{e(reviews["note"][lang])}</p>
        </div>
        <ul class="fah-reviews__grid">{"".join(cards)}</ul>
      </div>
    </section>'''


# ---------- page ----------

def render(lang, cfg, data, assets, base, lang_href, inline=True):
    texts, rooms, places, routes, m, reviews = data
    css, js, logos = assets
    t = dict(texts[lang], _lang=lang)
    booking = (cfg.get("booking_url") or "#fah-contacts").replace("{lang}", lang)
    langs_html = "".join(
        f'<a href="{e(lang_href(l))}" hreflang="{l}" lang="{l}"' + (' aria-current="true"' if l == lang else "")
        + f">{LANG_LABEL[l]}</a>" for l in LANGS)
    map_link = google_maps_url(m["hotel"])
    fonts = "family=IBM+Plex+Serif:ital,wght@0,400;0,500;0,600;1,400"
    if lang == "th":
        fonts += "&family=Kanit:wght@300;400;600&family=Noto+Sans+Thai:wght@400;500;600"
    root_data = {
        "booking": cfg.get("booking_url", "").replace("{lang}", lang),
        "params": cfg.get("booking_params", {}),
        "nights": t["booking"]["nights"],
    }
    style_tag = f"<style>{css}</style>" if inline else f'<link rel="stylesheet" href="{base}/fah-v2.css">'
    script_tag = f"<script>{js}</script>" if inline else f'<script src="{base}/fah-v2.js" defer></script>'
    ld_tag = json_ld(cfg, t, base, lang, rooms, m["hotel"]) if inline else ""
    return f'''<!-- {HOTEL_NAME} · {lang.upper()} · generated by scripts/build.py, do not edit by hand -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?{fonts}&display=swap">
{style_tag}
<div class="fah fah--{lang}" lang="{lang}" id="fah-top" data-fah='{e(json.dumps(root_data, ensure_ascii=False))}'>
<main>
{section_hero(t, base, lang, logos[1], langs_html)}
{section_rooms(t, rooms, base, lang, booking)}
{section_area(t, places, routes, m, lang, base, map_link)}
{section_hotel(t, base)}
{section_benefits(t, lang, base)}
{section_reviews(reviews, lang)}
</main>
{section_footer(t, cfg, logos, map_link)}
<div class="fah-bookbar"><a class="fah-btn fah-btn--copper" href="{e(booking)}" data-fah-book>{e(t["book"])}</a><a class="fah-btn fah-btn--line" href="#fah-contacts">{e(t["nav"]["contacts"])}</a></div>
<div class="fah-lightbox" hidden role="dialog" aria-modal="true" aria-label="{e(t["gallery"]["open"])}">
  <img alt=""><p class="fah-lightbox__caption"></p>
  <button type="button" class="fah-lb-close" aria-label="{e(t["close"])}">{ICON["x"]}</button>
  <button type="button" class="fah-nav fah-prev" aria-label="{e(t["gallery"]["prev"])}">{ICON["l"]}</button>
  <button type="button" class="fah-nav fah-next" aria-label="{e(t["gallery"]["next"])}">{ICON["r"]}</button>
</div>
{ld_tag}
</div>
{script_tag}
'''


def preview_page(lang, t, snippet, ld=""):
    hreflang = "".join(f'<link rel="alternate" hreflang="{l}" href="../{l}/">' for l in LANGS)
    return f'''<!doctype html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(t["meta_title"])}</title>
<meta name="description" content="{e(t["meta_description"])}">
<meta name="robots" content="noindex">
{hreflang}
<link rel="icon" href="../logo.svg">
{ld}
<style>html,body{{margin:0;background:#efe8da}}</style>
</head>
<body>
{snippet}
</body>
</html>
'''


def minify_css(css):
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    css = re.sub(r"\s+", " ", css)
    css = re.sub(r"\s*([{};,>])\s*", r"\1", css)
    css = re.sub(r":\s+", ":", css)
    return css.replace(";}", "}").strip()


def write_tilda_settings(cfg, texts, asset_base, lds):
    origin = cfg["site_origin"]
    head = "\n".join(
        [f'<link rel="alternate" hreflang="{l}" href="{origin}{cfg["pages"][l]}">' for l in LANGS]
        + [f'<link rel="alternate" hreflang="x-default" href="{origin}{cfg["pages"]["en"]}">'])
    names ={"en": "Английская", "ru": "Русская", "th": "Тайская"}
    out = ["# Настройки страниц в Тильде", "",
           "Файл собирается автоматически (`python3 scripts/build.py`). Копируйте значения отсюда в «Настройки страницы».", ""]
    for l in LANGS:
        t = texts[l]
        out += [f"## {names[l]} версия", "",
                f"- **Код для блока T123:** `tilda/thefah-{l}.html` (весь файл целиком)",
                f"- **Адрес страницы:** `{cfg['pages'][l].lstrip('/')}`",
                f"- **Заголовок (title):** {t['meta_title']}",
                f"- **Описание (description):** {t['meta_description']}",
                f"- **Картинка для соцсетей:** {asset_base}/img/{HERO_PHOTO}-1400.jpg",
                "- **HTML-код внутрь HEAD** (Настройки страницы → Дополнительно):", "",
                "```html", head, lds[l], "```", ""]
    (ROOT / "tilda/НАСТРОЙКИ СТРАНИЦ.md").write_text("\n".join(out), encoding="utf-8")


def main():
    cfg, texts, rooms = load("config.json"), load("texts.json"), load("rooms.json")
    places, routes, m = load("places.json")["places"], load("routes.json"), load("map.json")
    css = minify_css((ROOT / "scripts/fah.css").read_text(encoding="utf-8"))
    js = (ROOT / "scripts/fah.js").read_text(encoding="utf-8").strip()
    asset_base = cfg.get("asset_base", "").rstrip("/") or "ASSET_BASE_NOT_SET"
    published_copy = {
        lang: {
            "lead": text["hero"]["lead"],
            "checkin": text["hotel"]["facts"][0],
            "contactTitle": text["contacts"]["title"],
            "roomPicker": room_picker(text, len(rooms)),
            "roomPickerLabel": text["rooms"]["picker"]["label"],
            "benefits": section_benefits(text, lang, asset_base),
            "heroImage": img(asset_base, HERO_PHOTO, text["photos"][HERO_PHOTO], HERO_SIZES, eager=True),
            "roomSlides": {
                room["id"]: room_slides(text, room["photos"], asset_base)
                for room in rooms if room["photos"]
            },
            "connectingRooms": {
                room["id"]: {key: room[lang][key] for key in ("name", "tab_name", "text", "specs", "subtitle")}
                for room in rooms if room[lang].get("tab_name")
            },
        }
        for lang, text in texts.items()
    }
    js = js.replace("/* TILDA_PAGE_COPY */ null", json.dumps({
        "languages": published_copy, "contactMapUrl": cfg.get("contact_map_url", ""),
    }, ensure_ascii=False))
    full, header, standalone = logo_svgs(logo_parts())
    (ROOT / "docs/fah-v2.css").write_text(css + "\n", encoding="utf-8")
    (ROOT / "docs/fah-v2.js").write_text(js + "\n", encoding="utf-8")
    (ROOT / "docs/logo.svg").write_text(standalone, encoding="utf-8")

    slugs = set(HOTEL_PHOTOS) | {HERO_PHOTO} | {s for r in rooms for s in r["photos"]}
    problems = [f"missing docs/img/{s}-{w}.jpg" for s in sorted(slugs) for w in (700, 1400)
                if not (ROOT / f"docs/img/{s}-{w}.jpg").exists()]
    benefit_slugs = {f"axis-offer-{lang}-{key}" for lang in LANGS for key in AXIS_OFFERS}
    problems += [f"missing docs/img/{s}-{w}.jpg" for s in sorted(benefit_slugs) for w in (700, 1400)
                 if not (ROOT / f"docs/img/{s}-{w}.jpg").exists()]
    problems += [f"no {l} alt text for {s}" for s in sorted(slugs) for l in LANGS if s not in texts[l]["photos"]]
    if not (ROOT / "docs/img/silom-map.svg").exists():
        problems.append("missing docs/img/silom-map.svg (run scripts/map_base.py)")
    if problems:
        sys.exit("Build stopped:\n  " + "\n  ".join(problems))

    data = (texts, rooms, places, routes, m, load("reviews.json"))
    assets = (css, js, (full, header))
    lds = {}
    for lang in LANGS:
        tilda = render(lang, cfg, data, assets, asset_base, lambda l: cfg["pages"][l], inline=False)
        # Tilda refuses T123 blocks whose saved form data is over 120 000 characters (JSON-encoded)
        tilda_size = len(json.dumps([{"name": "code", "value": tilda}], ensure_ascii=False))
        if tilda_size > 115000:
            sys.exit(f"Build stopped: tilda/thefah-{lang}.html is {tilda_size} chars for Tilda, limit 120000")
        (ROOT / f"tilda/thefah-{lang}.html").write_text(tilda, encoding="utf-8")
        lds[lang] = json_ld(cfg, texts[lang], asset_base, lang, rooms, m["hotel"])
        snippet = render(lang, cfg, data, assets, "..", lambda l: f"../{l}/index.html", inline=False)
        out = ROOT / f"docs/{lang}/index.html"
        out.parent.mkdir(exist_ok=True)
        out.write_text(preview_page(lang, texts[lang], snippet, json_ld(cfg, texts[lang], "..", lang, rooms, m["hotel"])), encoding="utf-8")
        print(f"{lang}: tilda/thefah-{lang}.html {tilda_size} of 120000 chars allowed in Tilda")

    write_tilda_settings(cfg, texts, asset_base, lds)
    (ROOT / "docs/index.html").write_text(
        '<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex">'
        '<meta http-equiv="refresh" content="0; url=en/index.html"><a href="en/index.html">The FAH by Axis.Bangkok</a>\n', encoding="utf-8")
    (ROOT / "docs/.nojekyll").write_text("", encoding="utf-8")
    for key, what in (("booking_url", "Exely link: Book buttons lead to contacts until configured"),
                      ("asset_base", "GitHub Pages address: Tilda code has no working photos yet"),
                      ("email", "contact email"), ("phone", "phone")):
        if not cfg.get(key):
            print(f"  not set: {key} ({what})")


if __name__ == "__main__":
    main()
