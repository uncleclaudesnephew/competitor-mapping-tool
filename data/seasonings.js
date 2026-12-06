// Seasonings & specialty salt dataset. Silk Road Salts intentionally excluded.
CMT.register({
 "id": "seasonings",
 "name": "Seasonings & specialty salt (US brands)",
 "entity": "brands",
 "blurb": "Sixteen salt, spice and seasoning brands sold to US home cooks, from 19th-century mass brands (Morton, McCormick) to young direct-to-consumer spice importers (Burlap & Barrel, Diaspora Co.). Silk Road Salts is deliberately left off the map.",
 "collected": "Dec 5-6, 2026 (brand websites and retailer listings)",
 "attributes": [
  {
   "key": "price_oz",
   "label": "Price per ounce",
   "short": "price per oz",
   "unit": "$/oz",
   "fmt": "money2",
   "log": true,
   "dimension": "Price tier",
   "hi": "pricey per ounce",
   "lo": "cheap per ounce",
   "definition": "Retail price of a flagship item divided by its net weight in ounces."
  },
  {
   "key": "products",
   "label": "Products listed",
   "short": "catalog size",
   "unit": "items",
   "fmt": "int",
   "log": true,
   "dimension": "Product breadth",
   "hi": "broad catalog",
   "lo": "narrow catalog",
   "definition": "Distinct products in the brand's own online catalog."
  },
  {
   "key": "salt_share",
   "label": "Salt share of catalog",
   "short": "salt focus",
   "unit": "%",
   "fmt": "pct",
   "log": false,
   "dimension": "Product focus",
   "hi": "salt-focused",
   "lo": "spice-focused",
   "definition": "Share of catalog items that are salts."
  },
  {
   "key": "premium",
   "label": "Sourcing / quality claims",
   "short": "sourcing claims",
   "unit": "0-3",
   "fmt": "int",
   "log": false,
   "scale": "ordinal",
   "dimension": "Quality signal",
   "hi": "strong sourcing story",
   "lo": "no sourcing claims",
   "definition": "+1 each for: named single origin or direct trade; place-named harvest or heritage; certified organic."
  },
  {
   "key": "mass_retail",
   "label": "Grocery reach",
   "short": "grocery reach",
   "unit": "0-2",
   "fmt": "int",
   "log": false,
   "scale": "ordinal",
   "dimension": "Channel mix",
   "hi": "in mass grocery",
   "lo": "online / specialty only",
   "definition": "0 = own site and specialty shops only; 1 = natural and specialty grocers; 2 = national mass grocery (Walmart, Kroger)."
  },
  {
   "key": "geo",
   "label": "Geographic footprint",
   "short": "footprint",
   "unit": "1-3",
   "fmt": "int",
   "log": false,
   "scale": "ordinal",
   "dimension": "Geographic footprint",
   "hi": "sold internationally",
   "lo": "US online",
   "definition": "1 = US, mainly online; 2 = US national retail; 3 = sold internationally."
  },
  {
   "key": "age",
   "label": "Brand age",
   "short": "brand age",
   "unit": "years",
   "fmt": "int",
   "log": true,
   "dimension": "Heritage",
   "hi": "old heritage brand",
   "lo": "young brand",
   "definition": "Years since founding (2026 minus founding year)."
  },
  {
   "key": "stores",
   "label": "Own retail stores",
   "short": "own stores",
   "unit": "shops",
   "fmt": "int",
   "log": true,
   "dimension": "Channel mix",
   "hi": "runs own shops",
   "lo": "no own shops",
   "definition": "Company-operated retail shops."
  }
 ],
 "competitors": [
  {
   "name": "Jacobsen Salt Co.",
   "url": "https://www.jacobsensalt.com/",
   "v": {
    "price_oz": 3.75,
    "products": 84,
    "salt_share": 51,
    "premium": 1,
    "mass_retail": 1,
    "geo": 2,
    "age": 15,
    "stores": 1
   },
   "s": {
    "price_oz": [
     "https://www.jacobsensalt.com/collections/all",
     "scraped: Pure Flake 4 oz $15"
    ],
    "products": [
     "https://www.jacobsensalt.com/collections/all",
     "scraped: 30 + 30 + 24 products across 3 pages"
    ],
    "salt_share": [
     "https://www.jacobsensalt.com/collections/all",
     "scraped: 43 of 84 titles name salt (20 + 16 + 7 by page); the rest are honey, licorice, gift boxes, tools"
    ],
    "premium": [
     "https://www.jacobsensalt.com/collections/all",
     "scraped: harvested from Netarts Bay, Oregon"
    ],
    "mass_retail": [
     "https://www.wholefoodsmarket.com/grocery/product/12-ounce-pack-of-2-b0h8mynxvk",
     "Whole Foods / Williams-Sonoma listings"
    ],
    "geo": [
     "https://www.wholefoodsmarket.com/grocery/product/12-ounce-pack-of-2-b0h8mynxvk",
     "coded 2: national US retail (Whole Foods listing); no international distribution named on the brand site"
    ],
    "age": [
     "https://jacobsensalt.com/pages/about-us",
     "About page: 'Founded in 2011'"
    ],
    "stores": [
     "https://jacobsensalt.com/pages/about-us",
     "About page: Netarts Bay Gift Shop, Tillamook OR"
    ]
   }
  },
  {
   "name": "Maldon",
   "url": "https://maldonsalt.com/",
   "v": {
    "price_oz": 0.7,
    "products": 11,
    "salt_share": 100,
    "premium": 1,
    "mass_retail": 2,
    "geo": 3,
    "age": 144,
    "stores": 0
   },
   "s": {
    "price_oz": [
     "https://www.heb.com/product-detail/maldon-sea-salt-flakes/1549748",
     "H-E-B: 8.5 oz box $5.98 ($0.70/oz)"
    ],
    "products": [
     "https://maldonsalt.com/",
     "scraped: 11 products"
    ],
    "salt_share": [
     "https://maldonsalt.com/",
     "scraped: all salt flake formats"
    ],
    "premium": [
     "https://maldonsalt.com/",
     "scraped: harvested in Maldon since 1882"
    ],
    "mass_retail": [
     "https://www.kroger.com/p/p/0084797200000",
     "Kroger, H-E-B and Walmart product listings"
    ],
    "geo": [
     "https://maldonsalt.com/",
     "scraped: 'enjoyed worldwide', ~18 regional sites"
    ],
    "age": [
     "https://maldonsalt.com/",
     "scraped: since 1882"
    ],
    "stores": [
     "https://maldonsalt.com/",
     "none listed"
    ]
   }
  },
  {
   "name": "Celtic Sea Salt",
   "url": "https://www.celticseasalt.com/",
   "v": {
    "price_oz": 0.53,
    "products": 11,
    "salt_share": 91,
    "premium": 1,
    "mass_retail": 2,
    "geo": 2,
    "age": 50,
    "stores": 0
   },
   "s": {
    "price_oz": [
     "https://www.celticseasalt.com/collections/all",
     "scraped: Light Grey 1 lb $8.49"
    ],
    "products": [
     "https://www.celticseasalt.com/collections/all",
     "scraped: 11 product types"
    ],
    "salt_share": [
     "https://www.celticseasalt.com/collections/all",
     "scraped: 10 of 11 are salt"
    ],
    "premium": [
     "https://www.celticseasalt.com/collections/all",
     "scraped: unrefined; place-named (Brittany)"
    ],
    "mass_retail": [
     "https://www.walmart.com/ip/30869265",
     "Walmart: Light Grey 1 lb, sold and shipped by Walmart.com"
    ],
    "geo": [
     "https://www.celticseasalt.com/shipping-and-returns",
     "coded 2: US national retail (Walmart); brand site ships within the US and names no overseas distribution"
    ],
    "age": [
     "https://www.celticseasalt.com/about-us",
     "About page: 'founded in 1976 by Dr. Jacques Delangre'"
    ],
    "stores": [
     "https://www.celticseasalt.com/",
     "none"
    ]
   }
  },
  {
   "name": "Redmond Real Salt",
   "url": "https://redmondrealsalt.com/",
   "v": {
    "price_oz": 0.54,
    "products": 19,
    "salt_share": 89,
    "premium": 1,
    "mass_retail": 2,
    "geo": 2,
    "age": 67,
    "stores": 1
   },
   "s": {
    "price_oz": [
     "https://www.walmart.com/ip/26960107",
     "scraped: 16 oz $8.62 at Walmart"
    ],
    "products": [
     "https://living.redmond.com/collections/real-salt",
     "Real Salt collection on the Redmond shop: 19 products"
    ],
    "salt_share": [
     "https://living.redmond.com/collections/real-salt",
     "17 of 19 are salts (other 2: salt dish, shakers)"
    ],
    "premium": [
     "https://redmondrealsalt.com/",
     "ancient Utah mine, unrefined"
    ],
    "mass_retail": [
     "https://www.heb.com/product-detail/453048",
     "H-E-B, Walmart, Whole Foods listings"
    ],
    "geo": [
     "https://www.heb.com/product-detail/453048",
     "coded 2: US national retail (Walmart, H-E-B, Whole Foods); brand site names no overseas distribution"
    ],
    "age": [
     "https://www.visitutah.com/articles/mighty-mineral",
     "Visit Utah: Bosshardt brothers began digging in 1959"
    ],
    "stores": [
     "https://www.visitutah.com/articles/mighty-mineral",
     "Visit Utah: Redmond Heritage Farms Store, Salt Lake City"
    ]
   }
  },
  {
   "name": "Morton Salt",
   "url": "https://www.mortonsalt.com/",
   "v": {
    "price_oz": 0.074,
    "products": 44,
    "salt_share": 91,
    "premium": 0,
    "mass_retail": 2,
    "geo": 3,
    "age": 178,
    "stores": 0
   },
   "s": {
    "price_oz": [
     "https://www.walmart.com/ip/10448936",
     "Walmart: Iodized Salt 26 oz $1.92 (7.4 cents/oz)"
    ],
    "products": [
     "https://www.mortonsalt.com/culinary/",
     "44 distinct culinary products across the 7 shop pages (table, kosher, sea, Himalayan, specialty, low-sodium, seasonings); ice melt, pool and water-softener salt excluded"
    ],
    "salt_share": [
     "https://www.mortonsalt.com/shop/seasonings/",
     "40 of 44 are salts (not salt: 3 Nature’s Seasons blends, Salt Substitute)"
    ],
    "premium": [
     "https://www.mortonsalt.com/",
     "no sourcing claims"
    ],
    "mass_retail": [
     "https://www.mortonsalt.com/",
     "every major grocer"
    ],
    "geo": [
     "https://www.mortonsalt.com/",
     "US, Canada, Bahamas"
    ],
    "age": [
     "https://www.mortonsalt.com/",
     "founded 1848"
    ],
    "stores": [
     "https://www.mortonsalt.com/",
     "none"
    ]
   }
  },
  {
   "name": "Burlap & Barrel",
   "url": "https://burlapandbarrel.com/",
   "v": {
    "price_oz": 6.4,
    "products": 125,
    "salt_share": 6,
    "premium": 2,
    "mass_retail": 1,
    "geo": 1,
    "age": 10,
    "stores": 0
   },
   "s": {
    "price_oz": [
     "https://burlapandbarrel.com/collections/all",
     "scraped: avg of 5 jars, e.g. Royal Cinnamon $9.99 / 1.8 oz"
    ],
    "products": [
     "https://burlapandbarrel.com/collections/all",
     "scraped: 125 products"
    ],
    "salt_share": [
     "https://burlapandbarrel.com/collections/all",
     "scraped: 8 salt & pepper items"
    ],
    "premium": [
     "https://burlapandbarrel.com/collections/all",
     "scraped: single origin, direct from small farms"
    ],
    "mass_retail": [
     "https://www.vitacost.com/collections/burlap-barrel",
     "specialty / online retailers"
    ],
    "geo": [
     "https://en.wikipedia.org/wiki/Burlap_%26_Barrel",
     "US online"
    ],
    "age": [
     "https://en.wikipedia.org/wiki/Burlap_%26_Barrel",
     "founded 2016"
    ],
    "stores": [
     "https://burlapandbarrel.com/",
     "none"
    ]
   }
  },
  {
   "name": "Diaspora Co.",
   "url": "https://www.diasporaco.com/",
   "v": {
    "price_oz": 8.3,
    "products": 116,
    "salt_share": 1,
    "premium": 2,
    "mass_retail": 0,
    "geo": 1,
    "age": 9,
    "stores": 0
   },
   "s": {
    "price_oz": [
     "https://www.diasporaco.com/collections/all",
     "scraped: avg of pepper $13.50/50g, turmeric $12.50/45g, chai $14/42g"
    ],
    "products": [
     "https://www.diasporaco.com/collections/all",
     "scraped: 116 products"
    ],
    "salt_share": [
     "https://www.diasporaco.com/collections/all",
     "scraped: 1 salt (Surya Salt)"
    ],
    "premium": [
     "https://www.diasporaco.com/collections/all",
     "scraped: heirloom single-origin, partner farms"
    ],
    "mass_retail": [
     "https://sell.amazon.com/blog/seller-stories/diaspora-co",
     "DTC + Amazon"
    ],
    "geo": [
     "https://www.diasporaco.com/pages/about",
     "US online"
    ],
    "age": [
     "https://www.diasporaco.com/pages/about",
     "founded 2017"
    ],
    "stores": [
     "https://www.diasporaco.com/",
     "none"
    ]
   }
  },
  {
   "name": "Spiceology",
   "url": "https://www.spiceology.com/",
   "v": {
    "price_oz": 3.4,
    "products": 204,
    "salt_share": 2,
    "premium": 0,
    "mass_retail": 1,
    "geo": 1,
    "age": 13,
    "stores": 0
   },
   "s": {
    "price_oz": [
     "https://www.spiceology.com/collections/all",
     "scraped: Korean BBQ $14.95 / 4.4 oz"
    ],
    "products": [
     "https://www.spiceology.com/collections/all",
     "scraped: 204 in category filters"
    ],
    "salt_share": [
     "https://www.spiceology.com/collections/all",
     "scraped: 4 salts"
    ],
    "premium": [
     "https://www.spiceology.com/collections/all",
     "scraped: no origin/organic claims"
    ],
    "mass_retail": [
     "https://spiceology.com/pages/about-us",
     "About page: retail program, store locator and foodservice distributors (not national mass grocery)"
    ],
    "geo": [
     "https://spiceology.com/pages/about-us",
     "coded 1: About page names online sales, a retail program and foodservice from Spokane; no national chain or overseas distribution named"
    ],
    "age": [
     "https://spiceology.com/pages/about-us",
     "About page: began at Spokane farmers' markets in 2013"
    ],
    "stores": [
     "https://www.spiceology.com/",
     "none"
    ]
   }
  },
  {
   "name": "The Spice House",
   "url": "https://www.thespicehouse.com/",
   "v": {
    "price_oz": 4.54,
    "products": 349,
    "salt_share": 6,
    "premium": 1,
    "mass_retail": 0,
    "geo": 1,
    "age": 69,
    "stores": 4
   },
   "s": {
    "price_oz": [
     "https://www.thespicehouse.com/collections/all",
     "scraped: Allspice $9.99 / 2.2 oz (median of 3)"
    ],
    "products": [
     "https://www.thespicehouse.com/collections/all",
     "scraped: 349 spices"
    ],
    "salt_share": [
     "https://www.thespicehouse.com/collections/all",
     "scraped: 22 salts"
    ],
    "premium": [
     "https://www.thespicehouse.com/collections/all",
     "scraped: origin-named (e.g. Jamaican)"
    ],
    "mass_retail": [
     "https://www.thespicehouse.com/",
     "own stores + online"
    ],
    "geo": [
     "https://www.thespicehouse.com/",
     "US online"
    ],
    "age": [
     "https://www.thespicehouse.com/pages/about",
     "'Since 1957'"
    ],
    "stores": [
     "https://thespicehouse.com/pages/stores-locations",
     "Store page lists 4: Chicago, Naperville, Evanston, Milwaukee"
    ]
   }
  },
  {
   "name": "Penzeys",
   "url": "https://www.penzeys.com/",
   "v": {
    "price_oz": 2.8,
    "products": 275,
    "salt_share": 4,
    "premium": 1,
    "mass_retail": 0,
    "geo": 1,
    "age": 40,
    "stores": 49
   },
   "s": {
    "price_oz": [
     "https://www.penzeys.com/media/4572/c15_optimized.pdf",
     "Penzeys 2015 catalog: median of ten 1/2-cup jars (e.g. Vietnamese Cinnamon $7.29 / 1.7 oz). Current site prices load by script and could not be read; 2015 prices are older than the rest"
    ],
    "products": [
     "https://www2.ljworld.com/news/2010/aug/29/worth-trip-penzeys-spices/",
     "Lawrence Journal-World (2010): a Penzeys store \"offers 275 spices and seasonings\""
    ],
    "salt_share": [
     "https://www.penzeys.com/media/4572/c15_optimized.pdf",
     "2015 catalog (A-H section): 5 of 132 priced items are salts (Celery Salt, Garlic Salt, three 4/S Seasoned Sea Salts)"
    ],
    "premium": [
     "https://www.penzeys.com/media/4572/c15_optimized.pdf",
     "2015 catalog names origins (Vietnamese, Ceylon, Korintje cinnamon; Tellicherry pepper); not organic"
    ],
    "mass_retail": [
     "https://www.penzeys.com/",
     "own stores only"
    ],
    "geo": [
     "https://www.penzeys.com/",
     "US"
    ],
    "age": [
     "https://en.wikipedia.org/wiki/Penzeys_Spices",
     "Wikipedia: founded 1986"
    ],
    "stores": [
     "https://en.wikipedia.org/wiki/Penzeys_Spices",
     "Wikipedia infobox: 49 locations"
    ]
   }
  },
  {
   "name": "Spicewalla",
   "url": "https://spicewallabrand.com/",
   "v": {
    "price_oz": 6.99,
    "products": 304,
    "salt_share": 5,
    "premium": 0,
    "mass_retail": 1,
    "geo": 1,
    "age": 9,
    "stores": 2
   },
   "s": {
    "price_oz": [
     "https://spicewallabrand.com/products/paprika-spanish-1",
     "Spanish Paprika small tin, 1 oz, regular price $6.99"
    ],
    "products": [
     "https://spicewallabrand.com/collections/all",
     "scraped: 304 products"
    ],
    "salt_share": [
     "https://spicewallabrand.com/collections/all",
     "estimate: catalog shows a finishing-salt collection but no salt category to count; 5% = about 15 of 304 items"
    ],
    "premium": [
     "https://spicewallabrand.com/collections/all",
     "scraped: no organic/origin claims"
    ],
    "mass_retail": [
     "https://spicewallabrand.com/collections/all",
     "scraped: wholesale retail channel"
    ],
    "geo": [
     "https://spicewallabrand.com/",
     "US"
    ],
    "age": [
     "https://www.carolinacountry.com/story/the-spice-merchant-of-asheville",
     "Carolina Country: \"the launch of Spicewalla in 2017\""
    ],
    "stores": [
     "https://spicewallabrand.com/collections/all",
     "scraped: Asheville NC, Georgetown DC"
    ]
   }
  },
  {
   "name": "Flatiron Pepper Co.",
   "url": "https://www.flatironpepper.com/",
   "v": {
    "price_oz": 4.48,
    "products": 17,
    "salt_share": 0,
    "premium": 1,
    "mass_retail": 1,
    "geo": 1,
    "age": 10,
    "stores": 0
   },
   "s": {
    "price_oz": [
     "https://www.flatironpepper.com/",
     "Four Pepper Blend $8.95 on brand site; jar is 2 oz (H-E-B listing)"
    ],
    "products": [
     "https://www.flatironpepper.com/collections/all",
     "scraped: 17 products"
    ],
    "salt_share": [
     "https://www.flatironpepper.com/collections/all",
     "scraped: none"
    ],
    "premium": [
     "https://www.flatironpepper.com/collections/all",
     "scraped: origin-named chiles"
    ],
    "mass_retail": [
     "https://www.heb.com/product-detail/flatiron-pepper-co-four-pepper-blend-2-oz/11535577",
     "coded 1: regional grocer listing (H-E-B), no national mass grocer found"
    ],
    "geo": [
     "https://www.flatironpepper.com/",
     "US online"
    ],
    "age": [
     "https://www.flatironpepper.com/pages/about",
     "About page: \"founded in Colorado by Matt and Mike in 2016\""
    ],
    "stores": [
     "https://www.flatironpepper.com/",
     "none"
    ]
   }
  },
  {
   "name": "Kosmos Q",
   "url": "https://kosmosq.com/",
   "v": {
    "price_oz": 1,
    "products": 103,
    "salt_share": 0,
    "premium": 0,
    "mass_retail": 2,
    "geo": 3,
    "age": 17,
    "stores": 0
   },
   "s": {
    "price_oz": [
     "https://www.atbbq.com/sauces-and-rubs/rubs/poultry-rubs/kosmos-q-dirty-bird-competition-bbq-rub.html",
     "Dirty Bird rub shaker $10.95 (brand site); shaker is 11 oz (All Things BBQ listing)"
    ],
    "products": [
     "https://kosmosq.com/collections/all",
     "scraped: 48 + 38 + 17 products across the three \"load more\" pages"
    ],
    "salt_share": [
     "https://kosmosq.com/collections/all",
     "scraped: none"
    ],
    "premium": [
     "https://kosmosq.com/collections/all",
     "no claims"
    ],
    "mass_retail": [
     "https://www.kroger.com/p/p/0085004479294",
     "Kroger and Stop & Shop product listings (availability varies by store)"
    ],
    "geo": [
     "https://kosmosq.com/about",
     "About page: sold \"in the UK, Switzerland, and all across the United States\""
    ],
    "age": [
     "https://kosmosq.com/about",
     "About page: \"I started Kosmos Q back in 2009\""
    ],
    "stores": [
     "https://kosmosq.com/",
     "none"
    ]
   }
  },
  {
   "name": "McCormick",
   "url": "https://www.mccormick.com/",
   "v": {
    "price_oz": 1.32,
    "products": 466,
    "salt_share": 6,
    "premium": 0,
    "mass_retail": 2,
    "geo": 3,
    "age": 137,
    "stores": 0
   },
   "s": {
    "price_oz": [
     "https://www.heb.com/product-detail/mccormick-pure-ground-black-pepper-3-oz/150160",
     "H-E-B: Pure Ground Black Pepper 3 oz $3.96 ($1.32/oz)"
    ],
    "products": [
     "https://www.mccormick.com/collections/all",
     "mccormick.com brand filter: McCormick 387 + McCormick Gourmet 79 (excludes For Chefs, Lawry’s, Frank’s etc.)"
    ],
    "salt_share": [
     "https://www.mccormick.com/collections/mccormick.oembed",
     "sample: 3 of the first 50 McCormick listings are salts"
    ],
    "premium": [
     "https://www.mccormick.com/",
     "no origin claims on core line"
    ],
    "mass_retail": [
     "https://www.mccormick.com/",
     "every major grocer"
    ],
    "geo": [
     "https://www.mccormick.com/",
     "~150 countries"
    ],
    "age": [
     "https://www.mccormick.com/",
     "founded 1889"
    ],
    "stores": [
     "https://www.mccormick.com/",
     "none (one flagship World of Flavors closed)"
    ]
   }
  },
  {
   "name": "Badia",
   "url": "https://www.badiaspices.com/",
   "v": {
    "price_oz": 0.75,
    "products": 547,
    "salt_share": 7,
    "premium": 0,
    "mass_retail": 2,
    "geo": 3,
    "age": 59,
    "stores": 0
   },
   "s": {
    "price_oz": [
     "https://heb.com/product-detail/badia-ground-black-pepper/661432",
     "H-E-B: Ground Black Pepper 2 oz $1.49 ($0.74/oz)"
    ],
    "products": [
     "https://www.badiaspices.com/products/",
     "scraped: 547 products"
    ],
    "salt_share": [
     "https://badiaspices.com/product-category/specialty-salts/",
     "Specialty Salts category: 36 of 547 products"
    ],
    "premium": [
     "https://www.badiaspices.com/products/",
     "no claims"
    ],
    "mass_retail": [
     "https://www.badiaspices.com/",
     "Walmart, Publix, etc."
    ],
    "geo": [
     "https://en.wikipedia.org/wiki/Badia_Spices",
     "Wikipedia: sold in the US \"and more than 70 other countries\""
    ],
    "age": [
     "https://www.badiaspices.com/",
     "founded 1967"
    ],
    "stores": [
     "https://www.badiaspices.com/",
     "none"
    ]
   }
  },
  {
   "name": "Simply Organic",
   "url": "https://www.simplyorganic.com/",
   "v": {
    "price_oz": 3.89,
    "products": 245,
    "salt_share": 3,
    "premium": 1,
    "mass_retail": 2,
    "geo": 2,
    "age": 25,
    "stores": 0
   },
   "s": {
    "price_oz": [
     "https://www.simplyorganic.com/simply-organic-black-pepper-medium-grind-2-31-oz",
     "Black Pepper, Medium Grind 2.31 oz $8.99"
    ],
    "products": [
     "https://www.simplyorganic.com/spices-and-seasonings",
     "site category counts: spices & seasonings 152, mixes 44, sets 32, extracts 13, sauces 4"
    ],
    "salt_share": [
     "https://www.simplyorganic.com/spices-and-seasonings",
     "7 of 245: Finishing Salts (6) + All-Seasons Salt"
    ],
    "premium": [
     "https://www.simplyorganic.com/",
     "certified organic"
    ],
    "mass_retail": [
     "https://www.simplyorganic.com/",
     "Walmart, Kroger, Whole Foods"
    ],
    "geo": [
     "https://www.simplyorganic.com/",
     "US national"
    ],
    "age": [
     "https://www.simplyorganic.com/about",
     "About page: \"founded in 2001\""
    ],
    "stores": [
     "https://www.simplyorganic.com/",
     "none (Frontier Co-op brand)"
    ]
   }
  }
 ],
 "caveats": [
  "Values were read from brand websites, retailer listings, catalogs and Wikipedia on 5-6 Dec 2026. Values marked est are the few that could not be read from any source; the Method tab says how each was set. Untick a column to see how much the map depends on it.",
  "Coded scores (sourcing claims, grocery reach, footprint) are judgement calls that follow the rules in the definitions."
 ],
 "groupNames": [
  {
   "members": [
    "Jacobsen Salt Co.",
    "Burlap & Barrel",
    "Diaspora Co.",
    "Spiceology",
    "Spicewalla",
    "Flatiron Pepper Co.",
    "Simply Organic"
   ],
   "name": "Young premium brands"
  },
  {
   "members": [
    "Maldon",
    "Celtic Sea Salt",
    "Redmond Real Salt",
    "Morton Salt"
   ],
   "name": "Salt houses"
  },
  {
   "members": [
    "Kosmos Q",
    "McCormick",
    "Badia"
   ],
   "name": "Mass-grocery players"
  },
  {
   "members": [
    "The Spice House",
    "Penzeys"
   ],
   "name": "Spice shops with own stores"
  }
 ],
 "reading": {
  "pc1": "Young premium versus mass heritage. Right: young brands charging far more per ounce. Left: old brands in every grocery store and sold abroad, heavy on salt.",
  "pc2": "Breadth versus provenance. Top: the biggest catalogs (McCormick, Badia), then broad flavor brands (Spicewalla, Spiceology). Bottom: narrow lines built on a sourcing story (Diaspora, Burlap & Barrel) or on salt alone (Celtic, Maldon)."
 },
 "unmeasured": "Revenue, marketing spend, customer reviews and margins",
 "selection": "Sixteen brands chosen to span salt, spice and BBQ-rub sellers. Store brands (Great Value, Kroger) and Silk Road Salts are left out; adding store brands would make every name brand look more premium.",
 "surprise": {
  "head": "A small BBQ-rub brand plays the giants' game",
  "detail": "Kosmos Q, a 17-year-old Oklahoma rub maker, groups with McCormick and Badia (99% of resamples): it costs about $1 an ounce, is listed at Kroger and sells in the UK and Switzerland. Size isn't the dividing line here; the business model is."
 }
});
