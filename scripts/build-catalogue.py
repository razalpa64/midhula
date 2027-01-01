#!/usr/bin/env python3
"""Build Midhula Farm Hut catalogue from the supplied inventory + WhatsApp catalog images."""
from __future__ import annotations

import json
import os
import re
import shutil
from difflib import SequenceMatcher
from datetime import date

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
SRC_CAT = "/tmp/midhula-catelogue"
OUT_JSON = os.path.join(ROOT, "data", "catalogue.json")
OUT_AUDIT = os.path.join(ROOT, "data", "catalogue-audit.json")
IMG_DIR = os.path.join(ROOT, "public", "catalogue")
TODAY = "2026-12-30"

# Authoritative inventory from the business list. Names, prices, units must not change.
INVENTORY = [
    ("SWORDTAILS", "Calico swordtail", 200, 200, "pair"),
    ("SWORDTAILS", "Kohasu koi swordtail", 200, 200, "pair"),
    ("SWORDTAILS", "Red swordtail", 60, 60, "pair"),
    ("SWORDTAILS", "Berlin koi swordtail", 200, 200, "pair"),
    ("SWORDTAILS", "Koi swordtail black eye", 200, 200, "pair"),
    ("SWORDTAILS", "Albino swordtail Red", 150, 150, "pair"),
    ("SWORDTAILS", "Sankekoi swordtail", 250, 250, "pair"),
    ("SWORDTAILS", "Layertail red black eye", 500, 500, "pair"),
    ("SWORDTAILS", "Red tuxedo Swordtail", 200, 200, "pair"),
    ("SWORDTAILS", "Green tuxedo Swordtail", 180, 180, "pair"),
    ("SWORDTAILS", "Albino Yellow swordtail", 250, 250, "pair"),
    ("SWORDTAILS", "Wild swordtail", 100, 100, "pair"),
    ("SWORDTAILS", "Pineapple swordtail", 200, 200, "pair"),
    ("SWORDTAILS", "Yellow swordtail", 500, 500, "pair"),
    ("SWORDTAILS", "Wagtail swordtail", 200, 200, "pair"),
    ("PLATIES", "Red top", 50, 50, "pair"),
    ("PLATIES", "Midnight", 60, 60, "pair"),
    ("PLATIES", "Bumblebee", 150, 150, "pair"),
    ("PLATIES", "Balloon", 60, 60, "pair"),
    ("PLATIES", "Mickey Mouse high fin platy", 250, 250, "pair"),
    ("PLATIES", "Fancy highfin", 150, 150, "pair"),
    ("PLATIES", "Red Pintail platy", 200, 200, "pair"),
    ("PLATIES", "Red wagtail platy", 80, 80, "pair"),
    ("PLATIES", "Red wagtail High fin", 200, 200, "pair"),
    ("PLATIES", "Red wagtail Pintail", 200, 200, "pair"),
    ("PLATIES", "Neon", 150, 150, "pair"),
    ("PLATIES", "Calico", 200, 200, "pair"),
    ("PLATIES", "Mickey mouse", 50, 50, "pair"),
    ("PLATIES", "Red top wagtail pintail", 500, 500, "pair"),
    ("GUPPIES", "Pecoak blue", 120, 120, "pair"),
    ("GUPPIES", "Violet king cobra", 150, 150, "pair"),
    ("GUPPIES", "Koi tuxedo", 150, 150, "pair"),
    ("GUPPIES", "Metal black lace", 120, 120, "pair"),
    ("GUPPIES", "Jet black", 150, 150, "pair"),
    ("GUPPIES", "See-through koi", 150, 150, "pair"),
    ("GUPPIES", "Snow White", 250, 250, "pair"),
    ("GUPPIES", "Iovary green", 200, 200, "pair"),
    ("GUPPIES", "Purple berry dragon", 180, 180, "pair"),
    ("GUPPIES", "AFR", 150, 150, "pair"),
    ("GUPPIES", "Golden Yellow tuxedo", 150, 150, "pair"),
    ("GUPPIES", "Metal black", 150, 150, "pair"),
    ("GUPPIES", "Japanese blue", 150, 150, "pair"),
    ("GUPPIES", "Platinum red dumbo new line", 150, 150, "pair"),
    ("GUPPIES", "Chillimosic dumbo", 150, 150, "pair"),
    ("GUPPIES", "HB white", 150, 150, "pair"),
    ("GUPPIES", "Purple mosaic new", 200, 200, "pair"),
    ("GUPPIES", "Red mosic", 150, 150, "pair"),
    ("GUPPIES", "Dark night red dragon curly dorsal", 250, 250, "pair"),
    ("GUPPIES", "Red cap santa", 200, 200, "pair"),
    ("GUPPIES", "Golden flemingo", 200, 200, "pair"),
    ("GUPPIES", "Blue koi", 200, 200, "pair"),
    ("GUPPIES", "Yellow Pinku", 150, 150, "pair"),
    ("GUPPIES", "Green diomond", 250, 250, "pair"),
    ("GUPPIES", "Blue grass high dorsal", 200, 200, "pair"),
    ("GUPPIES", "Platinum koi dumbo", 250, 250, "pair"),
    ("GUPPIES", "Platinum koi", 200, 200, "pair"),
    ("GUPPIES", "Albino koi", 250, 250, "pair"),
    ("GUPPIES", "Galaxy blue tail", 200, 200, "pair"),
    ("GUPPIES", "Pandora blue mosic", 150, 150, "pair"),
    ("GUPPIES", "Blue panda", 150, 150, "pair"),
    ("GUPPIES", "AFR high dorsal Chinese line", 200, 200, "pair"),
    ("GUPPIES", "Red grass", 120, 120, "pair"),
    ("GUPPIES", "Taiwan blue", 200, 200, "pair"),
    ("GUPPIES", "Yellow tiger swallow ribbon", 400, 400, "pair"),
    ("GUPPIES", "Yellow tiger", 200, 200, "pair"),
    ("GUPPIES", "Albino tuxedo dumbo", 200, 200, "pair"),
    ("GUPPIES", "Platinum green dumbo", 300, 300, "pair"),
    ("GUPPIES", "Black eye koi", 200, 200, "pair"),
    ("GUPPIES", "Hb red Curly", 200, 200, "pair"),
    ("GUPPIES", "Afr white ear", 250, 250, "pair"),
    ("GUPPIES", "Majenta tiger", 180, 180, "pair"),
    ("GUPPIES", "Yellow Mosic", 200, 200, "pair"),
    ("GUPPIES", "Red dragon", 150, 150, "pair"),
    ("GUPPIES", "Green santa", 250, 250, "pair"),
    ("ZEBRA", "Dark Green", 25, 25, "piece"),
    ("ZEBRA", "Yellow", 20, 20, "piece"),
    ("ZEBRA", "Wild blue", 10, 10, "piece"),
    ("ZEBRA", "Golden", 12, 12, "piece"),
    ("WHAILTALE ZEBRA", "Parrot green", 350, 350, "pair"),
    ("WHAILTALE ZEBRA", "Flourascent green", 350, 350, "pair"),
    ("WHAILTALE ZEBRA", "Yellow", 400, 400, "pair"),
    ("WHAILTALE ZEBRA", "Blue", 250, 250, "pair"),
    ("WHAILTALE ZEBRA", "Golden", 250, 250, "pair"),
    ("WHAILTALE ZEBRA", "Red", 500, 500, "pair"),
    ("BETTA", "Milky white dumbo OHM", 150, 300, "pair"),
    ("BETTA", "Fancy", 150, 200, "pair"),
    ("BETTA", "Galaxy multicolour plakart", 400, 500, "pair"),
    ("POLAR PARROT FISH", "Polar blue pair", 300, 300, "pair"),
    ("POLAR PARROT FISH", "Polar white pair", 400, 400, "pair"),
    ("ZEBRA CONVICT", "Blue zebra convict", 400, 400, "pair"),
    ("ZEBRA CONVICT", "White zebra convict", 400, 400, "pair"),
    ("GREEN TERROR", "Green terror", 600, 600, "pair"),
    ("RED JEWEL", "Red jewel", 400, 400, "pair"),
    ("ANGEL", "Marble angel", 20, 50, "piece"),
    ("ANGEL", "Platinum white", 20, 50, "piece"),
    ("ANGEL", "Blue angel", 20, 50, "piece"),
    ("SHRIMPS", "Red", 50, 50, "piece"),
    ("SHRIMPS", "Yellow", 50, 50, "piece"),
    ("SHRIMPS", "Blue", 50, 50, "piece"),
    ("SHRIMPS", "Black", 50, 50, "piece"),
    ("CRAY FISH", "Valantine Pink", 500, 500, "pair"),
    ("CRAY FISH", "Electric Blue", 500, 500, "pair"),
    ("CRAY FISH", "Red", 350, 350, "pair"),
    ("CRAY FISH", "White", 350, 350, "pair"),
    ("WATER PLANTS", "Foxtail", 50, 50, "pack"),
    ("WATER PLANTS", "Water cabage", 50, 50, "pack"),
    ("WATER PLANTS", "Guppy grass", 50, 50, "pack"),
    ("WATER PLANTS", "Amazon sord", 50, 50, "pack"),
    ("WATER PLANTS", "Hygrophilla Difformis", 50, 50, "pack"),
    ("WATER PLANTS", "Pearl weed", 50, 50, "pack"),
    ("WATER PLANTS", "Christmas moss", 100, 100, "pack"),
    ("WATER PLANTS", "Valisernia", 50, 50, "pack"),
    ("WATER PLANTS", "Cabomba", 50, 50, "pack"),
    ("WATER PLANTS", "Red cabomba", 70, 70, "pack"),
    ("WATER PLANTS", "Anubias nano", 100, 100, "pack"),
    ("WATER PLANTS", "Java fern", 100, 100, "pack"),
    ("FISH FOOD", "Osi artemia flakes", 100, 100, "pack"),
    ("FISH FOOD", "Princewean", 100, 100, "pack"),
    ("FISH FOOD", "Osi artemia capsule", 15, 15, "pack"),
    ("OTHER ACCESSORIES", "Moina net", 60, 60, "piece"),
]

# Display-only spelling and capitalisation. INVENTORY keeps the farm's names so product IDs, image
# matching and the audit stay stable. Old spellings remain searchable via src/data/productKeywords.ts.
# Uncertain terms (Whailtale, HB, AFR, Pinku, Iovary, Layertail, Princewean, Chillimosic) are NOT
# changed here until the farm confirms them.
DISPLAY_CATEGORIES = {
    "SWORDTAILS": "Swordtails",
    "PLATIES": "Platies",
    "GUPPIES": "Guppies",
    "ZEBRA": "Zebra danios",
    "BETTA": "Betta",
    "POLAR PARROT FISH": "Polar parrot fish",
    "ZEBRA CONVICT": "Zebra convict",
    "GREEN TERROR": "Green terror",
    "RED JEWEL": "Red jewel",
    "ANGEL": "Angelfish",
    "SHRIMPS": "Shrimps",
    "CRAY FISH": "Crayfish",
    "WATER PLANTS": "Water plants",
    "FISH FOOD": "Fish food",
    "OTHER ACCESSORIES": "Other accessories",
}

DISPLAY_NAMES = {
    "Albino swordtail Red": "Albino swordtail red",
    "Albino Yellow swordtail": "Albino yellow swordtail",
    "Red tuxedo Swordtail": "Red tuxedo swordtail",
    "Green tuxedo Swordtail": "Green tuxedo swordtail",
    "Red Pintail platy": "Red pintail platy",
    "Red wagtail High fin": "Red wagtail high fin",
    "Red wagtail Pintail": "Red wagtail pintail",
    "Mickey mouse": "Mickey Mouse",
    "Pecoak blue": "Peacock blue",
    "Snow White": "Snow white",
    "Golden Yellow tuxedo": "Golden yellow tuxedo",
    "Red mosic": "Red mosaic",
    "Yellow Mosic": "Yellow mosaic",
    "Pandora blue mosic": "Pandora blue mosaic",
    "Golden flemingo": "Golden flamingo",
    "Green diomond": "Green diamond",
    "Yellow Pinku": "Yellow pinku",
    "Hb red Curly": "HB red curly",
    "Afr white ear": "AFR white ear",
    "Majenta tiger": "Magenta tiger",
    "Dark Green": "Dark green",
    "Flourascent green": "Fluorescent green",
    "Galaxy multicolour plakart": "Galaxy multicolour plakat",
    "Valantine Pink": "Valentine pink",
    "Electric Blue": "Electric blue",
    "Water cabage": "Water cabbage",
    "Amazon sord": "Amazon sword",
    "Hygrophilla Difformis": "Hygrophila difformis",
    "Valisernia": "Vallisneria",
}

CAT_META = {
    "SWORDTAILS": "Livebearer swordtails farm-bred in Thrissur. Sold per pair. Confirm the current batch on WhatsApp.",
    "PLATIES": "Platies farm-bred at Midhula Farm Hut, Thrissur. Sold per pair.",
    "GUPPIES": "Fancy guppy lines from the farm. Sold per pair. Spelling follows the farm list.",
    "ZEBRA": "Zebra danios sold per piece.",
    "WHAILTALE ZEBRA": "Whailtale zebra varieties sold per pair. Category name as supplied.",
    "BETTA": "Bettas sold per pair. Some lines are quoted as a price range.",
    "POLAR PARROT FISH": "Polar parrot pairs from the farm list.",
    "ZEBRA CONVICT": "Zebra convict pairs. Separate from ZEBRA.",
    "GREEN TERROR": "Green terror, sold per pair.",
    "RED JEWEL": "Red jewel, sold per pair.",
    "ANGEL": "Angelfish sold per piece, quoted as a range.",
    "SHRIMPS": "Freshwater shrimp sold per piece.",
    "CRAY FISH": "Crayfish sold per pair.",
    "WATER PLANTS": "Aquarium plants sold per pack.",
    "FISH FOOD": "Fish food packs from the farm list.",
    "OTHER ACCESSORIES": "Farm accessories sold per piece.",
}

CATEGORY_FALLBACK_HINTS = {
    "SWORDTAILS": ["swordtail", "sankekoi", "berlin", "kohasu", "layertail", "pineapple"],
    "PLATIES": ["platy", "platty"],
    "GUPPIES": ["guppy", "pecoak", "afr", "mosic", "dumbo", "tuxedo", "koi"],
    "ZEBRA": ["zebra"],
    "WHAILTALE ZEBRA": ["vailtail", "whail", "parrot-green"],
    "BETTA": ["betta", "beeta", "plakart", "ohm"],
    "POLAR PARROT FISH": ["polar"],
    "ZEBRA CONVICT": ["convict"],
    "GREEN TERROR": ["terror"],
    "RED JEWEL": ["jewel"],
    "ANGEL": ["angel"],
    "SHRIMPS": ["shrimp", "sakura", "rilli"],
    "CRAY FISH": ["cray"],
    "WATER PLANTS": ["fern", "moss", "foxtail", "cabage", "amazon", "hygroph", "valis", "anubias"],
    "FISH FOOD": ["flakes", "artemia", "food", "moina"],
    "OTHER ACCESSORIES": ["net"],
}


def slug(s: str) -> str:
    s = s.lower().strip()
    s = re.sub(r"[^a-z0-9]+", "-", s)
    return s.strip("-")


def norm(s: str) -> str:
    s = s.lower()
    s = s.replace("vilot", "violet").replace("kobra", "cobra")
    s = s.replace("padora", "pandora").replace("chilli", "chilli")
    s = s.replace("vailtail", "whailtale").replace("valatine", "valantine")
    s = s.replace("mosic", "mosic").replace("platty", "platy")
    return re.sub(r"[^a-z0-9]+", "", s)


def load_catalog_images():
    with open(os.path.join(SRC_CAT, "items.json")) as f:
        data = json.load(f)
    items = []
    for it in data["items"]:
        title = it["title"]
        rel = it["image"]
        src = os.path.join(SRC_CAT, rel)
        if os.path.isfile(src):
            items.append({"title": title, "src": src, "file": os.path.basename(rel)})
    return items


def best_image(name: str, category: str, catalog: list, used_exact: set):
    n = norm(name)
    best = None
    best_score = 0.0
    for it in catalog:
        score = SequenceMatcher(None, n, norm(it["title"])).ratio()
        if n in norm(it["title"]) or norm(it["title"]) in n:
            score = max(score, 0.86)
        if score > best_score:
            best_score = score
            best = it
    if best and best_score >= 0.72:
        return best, "catalog-match", best_score
    # category representative (not claimed as this exact product photo)
    hints = CATEGORY_FALLBACK_HINTS.get(category, [])
    for it in catalog:
        t = it["file"].lower() + " " + it["title"].lower()
        if any(h in t for h in hints):
            return it, "category-representative", 0.0
    if catalog:
        return catalog[0], "category-representative", 0.0
    return None, "none", 0.0


def main():
    os.makedirs(IMG_DIR, exist_ok=True)
    os.makedirs(os.path.dirname(OUT_JSON), exist_ok=True)
    catalog = load_catalog_images()
    copied = {}
    products = []
    categories = {}
    used = set()

    for i, (cat, name, lo, hi, unit) in enumerate(INVENTORY, 1):
        match, kind, score = best_image(name, cat, catalog, used)
        disp_cat = DISPLAY_CATEGORIES.get(cat, cat)
        disp_name = DISPLAY_NAMES.get(name, name)
        images = []
        image_file = None
        if match:
            dest_name = match["file"]
            dest = os.path.join(IMG_DIR, dest_name)
            if dest_name not in copied:
                shutil.copy2(match["src"], dest)
                copied[dest_name] = True
            image_file = f"/catalogue/{dest_name}"
            images = [image_file]
            if kind == "catalog-match":
                used.add(match["file"])
        pid = f"{slug(cat)[:12]}-{slug(name)}"
        # ensure unique ids
        base = pid
        n = 2
        while any(p["id"] == pid for p in products):
            pid = f"{base}-{n}"
            n += 1
        has_range = lo != hi
        product = {
            "id": pid,
            "name": disp_name,
            "category": disp_cat,
            "categorySlug": slug(cat),
            "subcategory": None,
            "price": None if has_range else lo,
            "minPrice": lo,
            "maxPrice": hi,
            "hasRange": has_range,
            "unit": unit,
            "currency": "INR",
            "images": images,
            "imageKind": kind,
            "imageMatchScore": round(score, 3),
            "description": f"{disp_name} from Midhula Farm Hut, Nooluvally, Thrissur. Sold per {unit}. Live batch and dispatch confirmed on WhatsApp before payment.",
            "availability": "Confirm current batch on WhatsApp",
            "createdAt": TODAY,
            "updatedAt": TODAY,
        }
        products.append(product)
        categories.setdefault(cat, []).append(product)

    cat_list = []
    for cat, items in categories.items():
        img = next((p["images"][0] for p in items if p["images"]), "")
        cat_list.append(
            {
                "title": DISPLAY_CATEGORIES.get(cat, cat),
                "slug": slug(cat),
                "description": CAT_META[cat],
                "image": img,
                "productCount": len(items),
            }
        )

    # Audit
    expected_by_cat = {}
    for cat, name, lo, hi, unit in INVENTORY:
        expected_by_cat.setdefault(DISPLAY_CATEGORIES.get(cat, cat), []).append(
            (DISPLAY_NAMES.get(name, name), lo, hi, unit)
        )
    audit_cats = []
    missing = []
    price_mismatch = []
    unit_mismatch = []
    for cat, expected in expected_by_cat.items():
        imported = [p for p in products if p["category"] == cat]
        names_i = [p["name"] for p in imported]
        names_e = [n for n, *_ in expected]
        miss = [n for n in names_e if n not in names_i]
        extra = [n for n in names_i if n not in names_e]
        missing.extend([{"category": cat, "name": n} for n in miss])
        for n, lo, hi, unit in expected:
            p = next((x for x in imported if x["name"] == n), None)
            if not p:
                continue
            if p["minPrice"] != lo or p["maxPrice"] != hi:
                price_mismatch.append({"name": n, "expected": [lo, hi], "got": [p["minPrice"], p["maxPrice"]]})
            if p["unit"] != unit:
                unit_mismatch.append({"name": n, "expected": unit, "got": p["unit"]})
        audit_cats.append(
            {
                "category": cat,
                "expected": len(expected),
                "imported": len(imported),
                "missing": miss,
                "extra": extra,
            }
        )

    names = [p["name"] + "|" + p["category"] for p in products]
    dupes = [n for n in names if names.count(n) > 1]

    ok = (
        len(products) == len(INVENTORY)
        and len(cat_list) == 16
        and not missing
        and not price_mismatch
        and not unit_mismatch
        and not dupes
    )
    audit = {
        "sourceProductCount": len(INVENTORY),
        "importedProductCount": len(products),
        "sourceCategoryCount": 16,
        "importedCategoryCount": len(cat_list),
        "note": "The supplied list contains 120 entries across 16 categories (prompt mentioned 130; this file matches the listed rows exactly).",
        "categories": audit_cats,
        "missingProducts": missing,
        "priceMismatches": price_mismatch,
        "unitMismatches": unit_mismatch,
        "duplicates": sorted(set(dupes)),
        "overallVerificationStatus": "PASS" if ok else "FAIL",
    }

    payload = {
        "business": "Midhula Farm Hut",
        "location": "Thrissur, Kerala, India",
        "whatsapp": "8129120437",
        "currency": "INR",
        "updatedAt": TODAY,
        "categories": cat_list,
        "products": products,
        "audit": audit,
    }
    with open(OUT_JSON, "w") as f:
        json.dump(payload, f, indent=2, ensure_ascii=False)
        f.write("\n")
    with open(OUT_AUDIT, "w") as f:
        json.dump(audit, f, indent=2, ensure_ascii=False)
        f.write("\n")
    print(json.dumps(audit, indent=2))
    print("images copied", len(copied), "products", len(products))


if __name__ == "__main__":
    main()
