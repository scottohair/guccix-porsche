#!/usr/bin/env python3
"""
Gucci.com Product Scraper for GucciX
Fetches product data from Gucci.com and formats it for the GucciX catalog.

Usage:
    python gucci_scraper.py --category bags --limit 50
    python gucci_scraper.py --url "https://www.gucci.com/us/en/c/men/..."
    python gucci_scraper.py --all --output products.json

Requirements:
    pip install requests beautifulsoup4 lxml
"""

import argparse
import json
import time
import random
import re
from datetime import datetime
from typing import Optional
from dataclasses import dataclass, asdict

try:
    import requests
    from bs4 import BeautifulSoup
except ImportError:
    print("Please install dependencies: pip install requests beautifulsoup4 lxml")
    exit(1)


@dataclass
class Product:
    """Product data structure matching GucciX schema"""
    id: str
    gucci_id: str
    name: str
    description: str
    category: str
    gucci_price: float
    guccix_price: float  # 2x markup
    images: list
    sizes: list
    colors: list
    inventory: int
    collection: str
    active: bool
    created_at: str
    url: str


class GucciScraper:
    """Scraper for Gucci.com product catalog"""

    BASE_URL = "https://www.gucci.com"
    HEADERS = {
        "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
        "Accept-Encoding": "gzip, deflate, br",
        "Connection": "keep-alive",
    }

    CATEGORY_URLS = {
        "bags": "/us/en/c/bags/women-handbags",
        "shoes": "/us/en/c/shoes/women-shoes",
        "clothing": "/us/en/c/ready-to-wear/women-ready-to-wear",
        "accessories": "/us/en/c/accessories/women-accessories",
        "jewelry": "/us/en/c/jewelry-watches/jewelry",
        "mensbags": "/us/en/c/bags/men-bags",
        "mensshoes": "/us/en/c/shoes/men-shoes",
        "mensclothing": "/us/en/c/ready-to-wear/men-ready-to-wear",
    }

    COLLECTION_MAP = {
        "bags": "signature",
        "shoes": "street-heat",
        "clothing": "activism-core",
        "accessories": "flex-basics",
        "jewelry": "signature",
    }

    def __init__(self, delay: float = 2.0):
        self.session = requests.Session()
        self.session.headers.update(self.HEADERS)
        self.delay = delay
        self.products = []

    def _request(self, url: str) -> Optional[BeautifulSoup]:
        """Make request with rate limiting and error handling"""
        try:
            # Random delay to avoid rate limiting
            time.sleep(self.delay + random.uniform(0, 1))

            response = self.session.get(url, timeout=30)
            response.raise_for_status()

            return BeautifulSoup(response.content, "lxml")
        except requests.RequestException as e:
            print(f"Error fetching {url}: {e}")
            return None

    def _parse_price(self, price_text: str) -> float:
        """Extract numeric price from text like '$1,250.00'"""
        if not price_text:
            return 0.0
        # Remove currency symbols and commas
        cleaned = re.sub(r'[^\d.]', '', price_text)
        try:
            return float(cleaned)
        except ValueError:
            return 0.0

    def _generate_id(self, gucci_id: str) -> str:
        """Generate unique ID for GucciX catalog"""
        return f"gx_{gucci_id.replace(' ', '_').lower()}"

    def scrape_category_page(self, url: str, category: str) -> list:
        """Scrape products from a category listing page"""
        soup = self._request(url)
        if not soup:
            return []

        products = []

        # Find product cards - Gucci uses various class patterns
        product_cards = soup.find_all("div", class_=re.compile(r"product-tiles-grid-item|productCard"))

        # Alternative selectors
        if not product_cards:
            product_cards = soup.find_all("article", class_=re.compile(r"product"))

        if not product_cards:
            # Try JSON-LD structured data
            scripts = soup.find_all("script", type="application/ld+json")
            for script in scripts:
                try:
                    data = json.loads(script.string)
                    if isinstance(data, dict) and data.get("@type") == "ItemList":
                        for item in data.get("itemListElement", []):
                            if "item" in item:
                                product_data = item["item"]
                                product = self._parse_json_product(product_data, category)
                                if product:
                                    products.append(product)
                except (json.JSONDecodeError, KeyError):
                    continue

        for card in product_cards:
            product = self._parse_product_card(card, category)
            if product:
                products.append(product)

        print(f"Found {len(products)} products in {category}")
        return products

    def _parse_product_card(self, card, category: str) -> Optional[Product]:
        """Parse a product card element into a Product"""
        try:
            # Extract product link and ID
            link = card.find("a", href=True)
            if not link:
                return None

            product_url = link.get("href", "")
            if not product_url.startswith("http"):
                product_url = f"{self.BASE_URL}{product_url}"

            # Extract Gucci ID from URL
            gucci_id_match = re.search(r'/p/(\d+)', product_url)
            gucci_id = gucci_id_match.group(1) if gucci_id_match else f"unknown_{hash(product_url)}"

            # Extract name
            name_elem = card.find(class_=re.compile(r"product-tiles-grid-item-info__name|productCard__name"))
            if not name_elem:
                name_elem = card.find("h2") or card.find("h3") or card.find("span", class_=re.compile(r"name"))
            name = name_elem.get_text(strip=True) if name_elem else "Unknown Product"

            # Extract price
            price_elem = card.find(class_=re.compile(r"product-tiles-grid-item-info__price|productCard__price"))
            if not price_elem:
                price_elem = card.find(class_=re.compile(r"price"))
            price_text = price_elem.get_text(strip=True) if price_elem else "$0"
            gucci_price = self._parse_price(price_text)

            # Extract image
            img = card.find("img")
            image_url = img.get("src", "") or img.get("data-src", "") if img else ""

            # Create product with 2x markup
            return Product(
                id=self._generate_id(gucci_id),
                gucci_id=gucci_id,
                name=name,
                description=f"Authentic Gucci {name}. Premium luxury item.",
                category=category,
                gucci_price=gucci_price,
                guccix_price=gucci_price * 2,  # 2x markup
                images=[image_url] if image_url else [],
                sizes=["One Size"],  # Would need product page for full sizes
                colors=["Default"],  # Would need product page for full colors
                inventory=100,  # Default inventory
                collection=self.COLLECTION_MAP.get(category, "signature"),
                active=True,
                created_at=datetime.utcnow().isoformat(),
                url=product_url,
            )
        except Exception as e:
            print(f"Error parsing product card: {e}")
            return None

    def _parse_json_product(self, data: dict, category: str) -> Optional[Product]:
        """Parse product from JSON-LD structured data"""
        try:
            gucci_id = data.get("productID", data.get("sku", str(hash(data.get("name", "")))))
            name = data.get("name", "Unknown Product")

            # Get price
            offers = data.get("offers", {})
            if isinstance(offers, list):
                offers = offers[0] if offers else {}
            gucci_price = float(offers.get("price", 0))

            # Get image
            image = data.get("image", "")
            if isinstance(image, list):
                image = image[0] if image else ""

            return Product(
                id=self._generate_id(str(gucci_id)),
                gucci_id=str(gucci_id),
                name=name,
                description=data.get("description", f"Authentic Gucci {name}."),
                category=category,
                gucci_price=gucci_price,
                guccix_price=gucci_price * 2,
                images=[image] if image else [],
                sizes=["One Size"],
                colors=["Default"],
                inventory=100,
                collection=self.COLLECTION_MAP.get(category, "signature"),
                active=True,
                created_at=datetime.utcnow().isoformat(),
                url=data.get("url", ""),
            )
        except Exception as e:
            print(f"Error parsing JSON product: {e}")
            return None

    def scrape_product_page(self, url: str) -> Optional[Product]:
        """Scrape detailed info from a single product page"""
        soup = self._request(url)
        if not soup:
            return None

        # Try to find JSON-LD data first (most reliable)
        scripts = soup.find_all("script", type="application/ld+json")
        for script in scripts:
            try:
                data = json.loads(script.string)
                if isinstance(data, dict) and data.get("@type") == "Product":
                    return self._parse_json_product(data, "unknown")
            except (json.JSONDecodeError, KeyError):
                continue

        return None

    def scrape_category(self, category: str, limit: int = 50) -> list:
        """Scrape all products from a category"""
        if category not in self.CATEGORY_URLS:
            print(f"Unknown category: {category}. Available: {list(self.CATEGORY_URLS.keys())}")
            return []

        url = f"{self.BASE_URL}{self.CATEGORY_URLS[category]}"
        print(f"Scraping category: {category} from {url}")

        products = self.scrape_category_page(url, category)

        # Limit results
        if limit and len(products) > limit:
            products = products[:limit]

        self.products.extend(products)
        return products

    def scrape_all(self, limit_per_category: int = 20) -> list:
        """Scrape all categories"""
        for category in self.CATEGORY_URLS.keys():
            self.scrape_category(category, limit=limit_per_category)
        return self.products

    def export_json(self, filepath: str):
        """Export products to JSON file"""
        with open(filepath, "w") as f:
            json.dump([asdict(p) for p in self.products], f, indent=2)
        print(f"Exported {len(self.products)} products to {filepath}")

    def export_typescript(self, filepath: str):
        """Export products as TypeScript array for direct use"""
        products_data = [asdict(p) for p in self.products]

        ts_content = f"""// Auto-generated from Gucci.com scraper
// Generated: {datetime.utcnow().isoformat()}
// Total products: {len(products_data)}

import {{ Product }} from './supabase'
import {{ calculateGucciXPrice }} from './pricing'

export const SCRAPED_PRODUCTS: Product[] = {json.dumps(products_data, indent=2)}
"""

        with open(filepath, "w") as f:
            f.write(ts_content)
        print(f"Exported TypeScript file to {filepath}")


def main():
    parser = argparse.ArgumentParser(description="Gucci.com Product Scraper for GucciX")
    parser.add_argument("--category", "-c", help="Category to scrape (bags, shoes, clothing, etc.)")
    parser.add_argument("--url", "-u", help="Specific URL to scrape")
    parser.add_argument("--all", "-a", action="store_true", help="Scrape all categories")
    parser.add_argument("--limit", "-l", type=int, default=50, help="Limit products per category")
    parser.add_argument("--output", "-o", default="products.json", help="Output file path")
    parser.add_argument("--typescript", "-ts", action="store_true", help="Export as TypeScript")
    parser.add_argument("--delay", "-d", type=float, default=2.0, help="Delay between requests (seconds)")

    args = parser.parse_args()

    scraper = GucciScraper(delay=args.delay)

    if args.url:
        product = scraper.scrape_product_page(args.url)
        if product:
            scraper.products.append(product)
            print(f"Scraped: {product.name} - ${product.gucci_price} -> ${product.guccix_price}")
    elif args.all:
        scraper.scrape_all(limit_per_category=args.limit)
    elif args.category:
        scraper.scrape_category(args.category, limit=args.limit)
    else:
        print("Please specify --category, --url, or --all")
        parser.print_help()
        return

    if scraper.products:
        if args.typescript:
            scraper.export_typescript(args.output.replace(".json", ".ts"))
        else:
            scraper.export_json(args.output)

        print(f"\nSummary:")
        print(f"  Total products: {len(scraper.products)}")
        print(f"  Total Gucci value: ${sum(p.gucci_price for p in scraper.products):,.2f}")
        print(f"  Total GucciX value: ${sum(p.guccix_price for p in scraper.products):,.2f}")


if __name__ == "__main__":
    main()
