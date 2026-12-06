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
    "products": 75,
    "salt_share": 67,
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
     "scraped: 30 per page x 3 pages, approx"
    ],
    "salt_share": [
     "https://www.jacobsensalt.com/collections/all",
     "scraped: 20 of 30 on page 1"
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
     "https://www.jacobsensalt.com/",
     "estimate (LLM-assisted research): US distribution"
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
    "price_oz": 0.82,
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
     "https://maldonsalt.com/",
     "estimate (LLM-assisted research): 8.5 oz box approx $6.99 US grocery"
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
     "https://maldonsalt.com/",
     "estimate (LLM-assisted research): Walmart, Kroger"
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
     "https://www.celticseasalt.com/",
     "estimate (LLM-assisted research): Walmart, Kroger, Whole Foods"
    ],
    "geo": [
     "https://www.celticseasalt.com/",
     "estimate (LLM-assisted research): US"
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
    "products": 30,
    "salt_share": 70,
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
     "https://redmondrealsalt.com/",
     "estimate (LLM-assisted research): "
    ],
    "salt_share": [
     "https://redmondrealsalt.com/",
     "estimate (LLM-assisted research): salts, seasonings, clay"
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
     "https://redmondrealsalt.com/",
     "estimate (LLM-assisted research): US national"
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
    "price_oz": 0.06,
    "products": 40,
    "salt_share": 95,
    "premium": 0,
    "mass_retail": 2,
    "geo": 3,
    "age": 178,
    "stores": 0
   },
   "s": {
    "price_oz": [
     "https://www.mortonsalt.com/",
     "estimate (LLM-assisted research): 26 oz table salt approx $1.50"
    ],
    "products": [
     "https://www.mortonsalt.com/",
     "estimate (LLM-assisted research): "
    ],
    "salt_share": [
     "https://www.mortonsalt.com/",
     "estimate (LLM-assisted research): "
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
     "https://www.spiceology.com/",
     "estimate (LLM-assisted research): US online"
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
    "price_oz": 2.5,
    "products": 250,
    "salt_share": 3,
    "premium": 1,
    "mass_retail": 0,
    "geo": 1,
    "age": 40,
    "stores": 49
   },
   "s": {
    "price_oz": [
     "https://www.penzeys.com/",
     "estimate (LLM-assisted research): "
    ],
    "products": [
     "https://www.penzeys.com/",
     "estimate (LLM-assisted research): "
    ],
    "salt_share": [
     "https://www.penzeys.com/",
     "estimate (LLM-assisted research): "
    ],
    "premium": [
     "https://www.penzeys.com/",
     "estimate (LLM-assisted research): origin-named"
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
    "price_oz": 4,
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
     "https://spicewallabrand.com/collections/all",
     "estimate (LLM-assisted research): tins approx $10-12 / 2.5-3 oz"
    ],
    "products": [
     "https://spicewallabrand.com/collections/all",
     "scraped: 304 products"
    ],
    "salt_share": [
     "https://spicewallabrand.com/collections/all",
     "scraped: salt collections; share estimate"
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
     "https://spicewallabrand.com/",
     "estimate (LLM-assisted research): founded 2017"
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
    "price_oz": 6.4,
    "products": 17,
    "salt_share": 0,
    "premium": 1,
    "mass_retail": 0,
    "geo": 1,
    "age": 9,
    "stores": 0
   },
   "s": {
    "price_oz": [
     "https://www.flatironpepper.com/collections/all",
     "scraped $8.95; size estimate ~1.4 oz"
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
     "https://www.flatironpepper.com/",
     "estimate (LLM-assisted research): DTC"
    ],
    "geo": [
     "https://www.flatironpepper.com/",
     "US online"
    ],
    "age": [
     "https://www.flatironpepper.com/",
     "estimate (LLM-assisted research): 2017"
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
    "products": 60,
    "salt_share": 0,
    "premium": 0,
    "mass_retail": 1,
    "geo": 1,
    "age": 13,
    "stores": 0
   },
   "s": {
    "price_oz": [
     "https://kosmosq.com/collections/all",
     "scraped $10.95 shaker; size estimate ~11 oz"
    ],
    "products": [
     "https://kosmosq.com/collections/all",
     "scraped: 48+ (load more)"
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
     "https://kosmosq.com/collections/all",
     "scraped: store locator, Faire wholesale"
    ],
    "geo": [
     "https://kosmosq.com/",
     "US"
    ],
    "age": [
     "https://kosmosq.com/",
     "estimate (LLM-assisted research): 2013"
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
    "price_oz": 1.5,
    "products": 600,
    "salt_share": 3,
    "premium": 0,
    "mass_retail": 2,
    "geo": 3,
    "age": 137,
    "stores": 0
   },
   "s": {
    "price_oz": [
     "https://www.mccormick.com/",
     "estimate (LLM-assisted research): e.g. ground cinnamon approx $4.50 / 2.37 oz... blended avg"
    ],
    "products": [
     "https://www.mccormick.com/",
     "estimate (LLM-assisted research): "
    ],
    "salt_share": [
     "https://www.mccormick.com/",
     "estimate (LLM-assisted research): "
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
    "price_oz": 0.6,
    "products": 547,
    "salt_share": 4,
    "premium": 0,
    "mass_retail": 2,
    "geo": 3,
    "age": 59,
    "stores": 0
   },
   "s": {
    "price_oz": [
     "https://www.badiaspices.com/products/",
     "estimate (LLM-assisted research): value packs"
    ],
    "products": [
     "https://www.badiaspices.com/products/",
     "scraped: 547 products"
    ],
    "salt_share": [
     "https://www.badiaspices.com/products/",
     "estimate (LLM-assisted research): "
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
     "https://www.badiaspices.com/",
     "estimate (LLM-assisted research): exports to many countries"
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
    "price_oz": 2.2,
    "products": 200,
    "salt_share": 2,
    "premium": 1,
    "mass_retail": 2,
    "geo": 2,
    "age": 24,
    "stores": 0
   },
   "s": {
    "price_oz": [
     "https://www.simplyorganic.com/",
     "estimate (LLM-assisted research): "
    ],
    "products": [
     "https://www.simplyorganic.com/",
     "estimate (LLM-assisted research): "
    ],
    "salt_share": [
     "https://www.simplyorganic.com/",
     "estimate (LLM-assisted research): "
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
     "https://www.simplyorganic.com/",
     "estimate (LLM-assisted research): 2002"
    ],
    "stores": [
     "https://www.simplyorganic.com/",
     "none (Frontier Co-op brand)"
    ]
   }
  }
 ],
 "caveats": [
  "Values were read from brand websites, retailer listings and Wikipedia between 5 and 6 Dec 2026. Values marked est are LLM-assisted estimates that link to the page where they can be checked; untick a column to see how much the map depends on it.",
  "Coded scores (sourcing claims, grocery reach, footprint) are judgement calls that follow the rules in the definitions."
 ],
 "groupNames": [
  {
   "members": [
    "Jacobsen Salt Co.",
    "Spiceology",
    "Spicewalla",
    "Kosmos Q",
    "Simply Organic"
   ],
   "name": "Modern flavor brands"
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
    "Burlap & Barrel",
    "Diaspora Co.",
    "Flatiron Pepper Co."
   ],
   "name": "Single-origin importers"
  },
  {
   "members": [
    "The Spice House",
    "Penzeys"
   ],
   "name": "Spice shops with own stores"
  },
  {
   "members": [
    "McCormick",
    "Badia"
   ],
   "name": "Mass spice giants"
  }
 ],
 "reading": {
  "pc1": "Mass-market heritage versus young premium. Left: old brands sold in every grocery store and abroad, heavy on salt. Right: young brands charging far more per ounce.",
  "pc2": "Breadth versus provenance. Top: huge catalogs (McCormick, Badia, the spice shops). Bottom: narrow lines built on a sourcing story or on salt alone."
 }
});
