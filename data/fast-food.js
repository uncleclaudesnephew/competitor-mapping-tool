// Generated from QSR 50 2026 (read 5 Dec 2026) and ACSI 2026 quick-service benchmarks.
CMT.register({
 "id": "fast-food",
 "name": "Fast food chains (US)",
 "entity": "chains",
 "blurb": "The 27 US limited-service chains that appear in both the QSR 50 (2026 edition, 2025 data) and the ACSI 2026 restaurant study. Burgers, chicken, pizza, sandwiches, coffee and fast casual are mixed on purpose: the question is whether the data groups them by menu category or by something else.",
 "collected": "Dec 5, 2026 (QSR 50 2026, ACSI 2026)",
 "attributes": [
  {
   "key": "sales",
   "label": "US system-wide sales 2025",
   "short": "US sales",
   "unit": "$ millions",
   "fmt": "moneyM",
   "log": true,
   "dimension": "Scale",
   "hi": "very large",
   "lo": "smaller sales base",
   "definition": "Total 2025 US sales of all franchised and company units.",
   "source": {
    "name": "QSR magazine, QSR 50 2026",
    "url": "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/"
   }
  },
  {
   "key": "auv",
   "label": "Average sales per unit 2025",
   "short": "sales per unit",
   "unit": "$ thousands",
   "fmt": "moneyK",
   "log": true,
   "dimension": "Unit economics / price-volume",
   "hi": "high-volume units",
   "lo": "low-volume units",
   "definition": "Average annual sales per restaurant (AUV).",
   "source": {
    "name": "QSR magazine, QSR 50 2026",
    "url": "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/"
   }
  },
  {
   "key": "units",
   "label": "US units 2025",
   "short": "US units",
   "unit": "restaurants",
   "fmt": "int",
   "log": true,
   "dimension": "Geographic footprint",
   "hi": "huge store network",
   "lo": "smaller network",
   "definition": "Total US restaurants at end of 2025.",
   "source": {
    "name": "QSR magazine, QSR 50 2026",
    "url": "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/"
   }
  },
  {
   "key": "fran",
   "label": "Franchised share of units",
   "short": "franchised %",
   "unit": "%",
   "fmt": "pct",
   "log": false,
   "dimension": "Channel / ownership model",
   "hi": "franchise-led",
   "lo": "company-operated",
   "definition": "Franchised or licensed units divided by total units (computed).",
   "source": {
    "name": "QSR magazine, QSR 50 2026",
    "url": "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/"
   }
  },
  {
   "key": "growth",
   "label": "Net unit growth 2025",
   "short": "unit growth",
   "unit": "%",
   "fmt": "pct",
   "log": false,
   "dimension": "Momentum",
   "hi": "expanding fast",
   "lo": "slow unit growth",
   "definition": "Change in total units from 2024 divided by 2024 units (computed).",
   "source": {
    "name": "QSR magazine, QSR 50 2026",
    "url": "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/"
   }
  },
  {
   "key": "acsi",
   "label": "Customer satisfaction (ACSI 2026)",
   "short": "ACSI score",
   "unit": "0-100",
   "fmt": "int",
   "log": false,
   "dimension": "Quality signal",
   "hi": "high satisfaction",
   "lo": "low satisfaction",
   "definition": "American Customer Satisfaction Index score, 2026 restaurant study.",
   "source": {
    "name": "ACSI quick-service restaurant benchmarks 2026",
    "url": "https://theacsi.com/industries/restaurant/quick-service-restaurants/"
   }
  }
 ],
 "competitors": [
  {
   "name": "McDonald's",
   "v": {
    "sales": 55061,
    "auv": 4088,
    "units": 13706,
    "fran": 95.3,
    "growth": 1.1,
    "acsi": 72
   },
   "s": {
    "sales": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 1, category Burger"
    ],
    "auv": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 1, category Burger"
    ],
    "units": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 1, category Burger"
    ],
    "fran": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: 13,062 franchised / 13,706 total units"
    ],
    "growth": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: change +147 on 13,559 units in 2024"
    ],
    "acsi": [
     "https://theacsi.com/industries/restaurant/quick-service-restaurants/",
     "ACSI 2026 quick-service restaurant benchmark"
    ]
   },
   "tag": "Burger"
  },
  {
   "name": "Starbucks",
   "v": {
    "sales": 30250,
    "auv": 1800,
    "units": 16860,
    "fran": 40.4,
    "growth": -0.4,
    "acsi": 79
   },
   "s": {
    "sales": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine (* in QSR 50 2026); QSR 50 2026, rank 2, category Snack"
    ],
    "auv": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine (* in QSR 50 2026); QSR 50 2026, rank 2, category Snack"
    ],
    "units": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine (* in QSR 50 2026); QSR 50 2026, rank 2, category Snack"
    ],
    "fran": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine; computed: 6,813 franchised / 16,860 total units"
    ],
    "growth": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine; computed: change -75 on 16,935 units in 2024"
    ],
    "acsi": [
     "https://theacsi.com/industries/restaurant/quick-service-restaurants/",
     "ACSI 2026 quick-service restaurant benchmark"
    ]
   },
   "tag": "Snack"
  },
  {
   "name": "Chick-fil-A",
   "v": {
    "sales": 23918,
    "auv": 7700,
    "units": 3287,
    "fran": 97.9,
    "growth": 5.7,
    "acsi": 83
   },
   "s": {
    "sales": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine (* in QSR 50 2026); QSR 50 2026, rank 3, category Chicken"
    ],
    "auv": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine (* in QSR 50 2026); QSR 50 2026, rank 3, category Chicken"
    ],
    "units": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine (* in QSR 50 2026); QSR 50 2026, rank 3, category Chicken"
    ],
    "fran": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine; computed: 3,219 franchised / 3,287 total units"
    ],
    "growth": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine; computed: change +178 on 3,109 units in 2024"
    ],
    "acsi": [
     "https://theacsi.com/industries/restaurant/quick-service-restaurants/",
     "ACSI 2026 quick-service restaurant benchmark"
    ]
   },
   "tag": "Chicken"
  },
  {
   "name": "Taco Bell",
   "v": {
    "sales": 17247,
    "auv": 2216,
    "units": 7784,
    "fran": 91.5,
    "growth": 2.4,
    "acsi": 74
   },
   "s": {
    "sales": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 4, category Global"
    ],
    "auv": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 4, category Global"
    ],
    "units": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 4, category Global"
    ],
    "fran": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: 7,124 franchised / 7,784 total units"
    ],
    "growth": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: change +180 on 7,604 units in 2024"
    ],
    "acsi": [
     "https://theacsi.com/industries/restaurant/quick-service-restaurants/",
     "ACSI 2026 quick-service restaurant benchmark"
    ]
   },
   "tag": "Global"
  },
  {
   "name": "Dunkin'",
   "v": {
    "sales": 13106,
    "auv": 1400,
    "units": 9999,
    "fran": 99.6,
    "growth": 2.4,
    "acsi": 78
   },
   "s": {
    "sales": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 5, category Snack"
    ],
    "auv": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 5, category Snack"
    ],
    "units": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 5, category Snack"
    ],
    "fran": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: 9,963 franchised / 9,999 total units"
    ],
    "growth": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: change +231 on 9,768 units in 2024"
    ],
    "acsi": [
     "https://theacsi.com/industries/restaurant/quick-service-restaurants/",
     "ACSI 2026 quick-service restaurant benchmark"
    ]
   },
   "tag": "Snack"
  },
  {
   "name": "Wendy's",
   "v": {
    "sales": 11898,
    "auv": 2001,
    "units": 5969,
    "fran": 92.9,
    "growth": 0.6,
    "acsi": 77
   },
   "s": {
    "sales": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 6, category Burger"
    ],
    "auv": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 6, category Burger"
    ],
    "units": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 6, category Burger"
    ],
    "fran": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: 5,546 franchised / 5,969 total units"
    ],
    "growth": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: change +36 on 5,933 units in 2024"
    ],
    "acsi": [
     "https://theacsi.com/industries/restaurant/quick-service-restaurants/",
     "ACSI 2026 quick-service restaurant benchmark"
    ]
   },
   "tag": "Burger"
  },
  {
   "name": "Chipotle",
   "v": {
    "sales": 11679,
    "auv": 3104,
    "units": 3938,
    "fran": 0.0,
    "growth": 8.1,
    "acsi": 77
   },
   "s": {
    "sales": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 7, category Global"
    ],
    "auv": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 7, category Global"
    ],
    "units": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 7, category Global"
    ],
    "fran": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: 0 franchised / 3,938 total units"
    ],
    "growth": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: change +294 on 3,644 units in 2024"
    ],
    "acsi": [
     "https://theacsi.com/industries/restaurant/quick-service-restaurants/",
     "ACSI 2026 quick-service restaurant benchmark"
    ]
   },
   "tag": "Global"
  },
  {
   "name": "Burger King",
   "v": {
    "sales": 11074,
    "auv": 1660,
    "units": 6649,
    "fran": 83.0,
    "growth": -0.8,
    "acsi": 78
   },
   "s": {
    "sales": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 8, category Burger"
    ],
    "auv": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 8, category Burger"
    ],
    "units": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 8, category Burger"
    ],
    "fran": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: 5,517 franchised / 6,649 total units"
    ],
    "growth": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: change -52 on 6,701 units in 2024"
    ],
    "acsi": [
     "https://theacsi.com/industries/restaurant/quick-service-restaurants/",
     "ACSI 2026 quick-service restaurant benchmark"
    ]
   },
   "tag": "Burger"
  },
  {
   "name": "Domino's",
   "v": {
    "sales": 9953,
    "auv": 1385,
    "units": 7186,
    "fran": 96.4,
    "growth": 2.5,
    "acsi": 79
   },
   "s": {
    "sales": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 9, category Pizza"
    ],
    "auv": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 9, category Pizza"
    ],
    "units": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 9, category Pizza"
    ],
    "fran": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: 6,924 franchised / 7,186 total units"
    ],
    "growth": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: change +172 on 7,014 units in 2024"
    ],
    "acsi": [
     "https://theacsi.com/industries/restaurant/quick-service-restaurants/",
     "ACSI 2026 quick-service restaurant benchmark"
    ]
   },
   "tag": "Pizza"
  },
  {
   "name": "Subway",
   "v": {
    "sales": 9200,
    "auv": 490,
    "units": 18773,
    "fran": 100.0,
    "growth": -3.7,
    "acsi": 79
   },
   "s": {
    "sales": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine (* in QSR 50 2026); QSR 50 2026, rank 10, category Sandwich"
    ],
    "auv": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine (* in QSR 50 2026); QSR 50 2026, rank 10, category Sandwich"
    ],
    "units": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine (* in QSR 50 2026); QSR 50 2026, rank 10, category Sandwich"
    ],
    "fran": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine; computed: 18,773 franchised / 18,773 total units"
    ],
    "growth": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine; computed: change -729 on 19,502 units in 2024"
    ],
    "acsi": [
     "https://theacsi.com/industries/restaurant/quick-service-restaurants/",
     "ACSI 2026 quick-service restaurant benchmark"
    ]
   },
   "tag": "Sandwich"
  },
  {
   "name": "Panda Express",
   "v": {
    "sales": 6408,
    "auv": 2646,
    "units": 2607,
    "fran": 7.1,
    "growth": 4.1,
    "acsi": 81
   },
   "s": {
    "sales": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 11, category Global"
    ],
    "auv": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 11, category Global"
    ],
    "units": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 11, category Global"
    ],
    "fran": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: 185 franchised / 2,607 total units"
    ],
    "growth": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: change +102 on 2,505 units in 2024"
    ],
    "acsi": [
     "https://theacsi.com/industries/restaurant/quick-service-restaurants/",
     "ACSI 2026 quick-service restaurant benchmark"
    ]
   },
   "tag": "Global"
  },
  {
   "name": "Panera Bread",
   "v": {
    "sales": 5894,
    "auv": 2611,
    "units": 2214,
    "fran": 50.0,
    "growth": 1.3,
    "acsi": 78
   },
   "s": {
    "sales": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine (* in QSR 50 2026); QSR 50 2026, rank 12, category Sandwich"
    ],
    "auv": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine (* in QSR 50 2026); QSR 50 2026, rank 12, category Sandwich"
    ],
    "units": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine (* in QSR 50 2026); QSR 50 2026, rank 12, category Sandwich"
    ],
    "fran": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine; computed: 1,106 franchised / 2,214 total units"
    ],
    "growth": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine; computed: change +29 on 2,185 units in 2024"
    ],
    "acsi": [
     "https://theacsi.com/industries/restaurant/quick-service-restaurants/",
     "ACSI 2026 quick-service restaurant benchmark"
    ]
   },
   "tag": "Sandwich"
  },
  {
   "name": "Popeyes",
   "v": {
    "sales": 5698,
    "auv": 1800,
    "units": 3196,
    "fran": 97.0,
    "growth": 1.5,
    "acsi": 73
   },
   "s": {
    "sales": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 13, category Chicken"
    ],
    "auv": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 13, category Chicken"
    ],
    "units": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 13, category Chicken"
    ],
    "fran": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: 3,101 franchised / 3,196 total units"
    ],
    "growth": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: change +48 on 3,148 units in 2024"
    ],
    "acsi": [
     "https://theacsi.com/industries/restaurant/quick-service-restaurants/",
     "ACSI 2026 quick-service restaurant benchmark"
    ]
   },
   "tag": "Chicken"
  },
  {
   "name": "Raising Cane's",
   "v": {
    "sales": 5487,
    "auv": 6580,
    "units": 913,
    "fran": 2.4,
    "growth": 11.2,
    "acsi": 79
   },
   "s": {
    "sales": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 14, category Chicken"
    ],
    "auv": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 14, category Chicken"
    ],
    "units": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 14, category Chicken"
    ],
    "fran": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: 22 franchised / 913 total units"
    ],
    "growth": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: change +92 on 821 units in 2024"
    ],
    "acsi": [
     "https://theacsi.com/industries/restaurant/quick-service-restaurants/",
     "ACSI 2026 quick-service restaurant benchmark"
    ]
   },
   "tag": "Chicken"
  },
  {
   "name": "Wingstop",
   "v": {
    "sales": 5343,
    "auv": 2000,
    "units": 2586,
    "fran": 97.8,
    "growth": 17.3,
    "acsi": 77
   },
   "s": {
    "sales": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 15, category Chicken"
    ],
    "auv": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 15, category Chicken"
    ],
    "units": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 15, category Chicken"
    ],
    "fran": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: 2,529 franchised / 2,586 total units"
    ],
    "growth": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: change +382 on 2,204 units in 2024"
    ],
    "acsi": [
     "https://theacsi.com/industries/restaurant/quick-service-restaurants/",
     "ACSI 2026 quick-service restaurant benchmark"
    ]
   },
   "tag": "Chicken"
  },
  {
   "name": "Sonic",
   "v": {
    "sales": 5242,
    "auv": 1500,
    "units": 3412,
    "fran": 91.4,
    "growth": -1.4,
    "acsi": 77
   },
   "s": {
    "sales": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 16, category Burger"
    ],
    "auv": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 16, category Burger"
    ],
    "units": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 16, category Burger"
    ],
    "fran": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: 3,120 franchised / 3,412 total units"
    ],
    "growth": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: change -49 on 3,461 units in 2024"
    ],
    "acsi": [
     "https://theacsi.com/industries/restaurant/quick-service-restaurants/",
     "ACSI 2026 quick-service restaurant benchmark"
    ]
   },
   "tag": "Burger"
  },
  {
   "name": "Pizza Hut",
   "v": {
    "sales": 5094,
    "auv": 808,
    "units": 6307,
    "fran": 98.8,
    "growth": -3.8,
    "acsi": 80
   },
   "s": {
    "sales": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 17, category Pizza"
    ],
    "auv": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 17, category Pizza"
    ],
    "units": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 17, category Pizza"
    ],
    "fran": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: 6,232 franchised / 6,307 total units"
    ],
    "growth": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: change -250 on 6,557 units in 2024"
    ],
    "acsi": [
     "https://theacsi.com/industries/restaurant/quick-service-restaurants/",
     "ACSI 2026 quick-service restaurant benchmark"
    ]
   },
   "tag": "Pizza"
  },
  {
   "name": "Dairy Queen",
   "v": {
    "sales": 5013,
    "auv": 1218,
    "units": 4115,
    "fran": 100.0,
    "growth": -2.3,
    "acsi": 72
   },
   "s": {
    "sales": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 18, category Burger"
    ],
    "auv": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 18, category Burger"
    ],
    "units": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 18, category Burger"
    ],
    "fran": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: 4,113 franchised / 4,115 total units"
    ],
    "growth": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: change -97 on 4,212 units in 2024"
    ],
    "acsi": [
     "https://theacsi.com/industries/restaurant/quick-service-restaurants/",
     "ACSI 2026 quick-service restaurant benchmark"
    ]
   },
   "tag": "Burger"
  },
  {
   "name": "KFC",
   "v": {
    "sales": 4682,
    "auv": 1329,
    "units": 3523,
    "fran": 97.4,
    "growth": -4.0,
    "acsi": 80
   },
   "s": {
    "sales": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 19, category Chicken"
    ],
    "auv": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 19, category Chicken"
    ],
    "units": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 19, category Chicken"
    ],
    "fran": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: 3,433 franchised / 3,523 total units"
    ],
    "growth": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: change -146 on 3,669 units in 2024"
    ],
    "acsi": [
     "https://theacsi.com/industries/restaurant/quick-service-restaurants/",
     "ACSI 2026 quick-service restaurant benchmark"
    ]
   },
   "tag": "Chicken"
  },
  {
   "name": "Arby's",
   "v": {
    "sales": 4239,
    "auv": 1300,
    "units": 3265,
    "fran": 71.8,
    "growth": -3.0,
    "acsi": 77
   },
   "s": {
    "sales": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 21, category Sandwich"
    ],
    "auv": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 21, category Sandwich"
    ],
    "units": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 21, category Sandwich"
    ],
    "fran": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: 2,344 franchised / 3,265 total units"
    ],
    "growth": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: change -100 on 3,365 units in 2024"
    ],
    "acsi": [
     "https://theacsi.com/industries/restaurant/quick-service-restaurants/",
     "ACSI 2026 quick-service restaurant benchmark"
    ]
   },
   "tag": "Sandwich"
  },
  {
   "name": "Jersey Mike's",
   "v": {
    "sales": 4217,
    "auv": 1360,
    "units": 3227,
    "fran": 99.2,
    "growth": 8.0,
    "acsi": 84
   },
   "s": {
    "sales": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 22, category Sandwich"
    ],
    "auv": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 22, category Sandwich"
    ],
    "units": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 22, category Sandwich"
    ],
    "fran": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: 3,201 franchised / 3,227 total units"
    ],
    "growth": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: change +238 on 2,989 units in 2024"
    ],
    "acsi": [
     "https://theacsi.com/industries/restaurant/quick-service-restaurants/",
     "ACSI 2026 quick-service restaurant benchmark"
    ]
   },
   "tag": "Sandwich"
  },
  {
   "name": "Jack in the Box",
   "v": {
    "sales": 4209,
    "auv": 1970,
    "units": 2131,
    "fran": 93.0,
    "growth": -2.6,
    "acsi": 74
   },
   "s": {
    "sales": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 23, category Burger"
    ],
    "auv": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 23, category Burger"
    ],
    "units": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 23, category Burger"
    ],
    "fran": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: 1,981 franchised / 2,131 total units"
    ],
    "growth": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: change -56 on 2,187 units in 2024"
    ],
    "acsi": [
     "https://theacsi.com/industries/restaurant/quick-service-restaurants/",
     "ACSI 2026 quick-service restaurant benchmark"
    ]
   },
   "tag": "Burger"
  },
  {
   "name": "Culver's",
   "v": {
    "sales": 4200,
    "auv": 4040,
    "units": 1041,
    "fran": 99.3,
    "growth": 4.4,
    "acsi": 78
   },
   "s": {
    "sales": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 24, category Burger"
    ],
    "auv": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 24, category Burger"
    ],
    "units": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 24, category Burger"
    ],
    "fran": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: 1,034 franchised / 1,041 total units"
    ],
    "growth": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: change +44 on 997 units in 2024"
    ],
    "acsi": [
     "https://theacsi.com/industries/restaurant/quick-service-restaurants/",
     "ACSI 2026 quick-service restaurant benchmark"
    ]
   },
   "tag": "Burger"
  },
  {
   "name": "Papa Johns",
   "v": {
    "sales": 3702,
    "auv": 1124,
    "units": 3294,
    "fran": 86.0,
    "growth": 0.1,
    "acsi": 80
   },
   "s": {
    "sales": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine (* in QSR 50 2026); QSR 50 2026, rank 25, category Pizza"
    ],
    "auv": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine (* in QSR 50 2026); QSR 50 2026, rank 25, category Pizza"
    ],
    "units": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine (* in QSR 50 2026); QSR 50 2026, rank 25, category Pizza"
    ],
    "fran": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine; computed: 2,832 franchised / 3,294 total units"
    ],
    "growth": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine; computed: change +3 on 3,291 units in 2024"
    ],
    "acsi": [
     "https://theacsi.com/industries/restaurant/quick-service-restaurants/",
     "ACSI 2026 quick-service restaurant benchmark"
    ]
   },
   "tag": "Pizza"
  },
  {
   "name": "Little Caesars",
   "v": {
    "sales": 3700,
    "auv": 950,
    "units": 4374,
    "fran": 86.6,
    "growth": 2.2,
    "acsi": 78
   },
   "s": {
    "sales": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine (* in QSR 50 2026); QSR 50 2026, rank 26, category Pizza"
    ],
    "auv": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine (* in QSR 50 2026); QSR 50 2026, rank 26, category Pizza"
    ],
    "units": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine (* in QSR 50 2026); QSR 50 2026, rank 26, category Pizza"
    ],
    "fran": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine; computed: 3,788 franchised / 4,374 total units"
    ],
    "growth": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "estimate by QSR magazine; computed: change +93 on 4,281 units in 2024"
    ],
    "acsi": [
     "https://theacsi.com/industries/restaurant/quick-service-restaurants/",
     "ACSI 2026 quick-service restaurant benchmark"
    ]
   },
   "tag": "Pizza"
  },
  {
   "name": "Jimmy John's",
   "v": {
    "sales": 2737,
    "auv": 1000,
    "units": 2777,
    "fran": 98.6,
    "growth": 3.3,
    "acsi": 81
   },
   "s": {
    "sales": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 28, category Sandwich"
    ],
    "auv": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 28, category Sandwich"
    ],
    "units": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 28, category Sandwich"
    ],
    "fran": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: 2,737 franchised / 2,777 total units"
    ],
    "growth": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: change +88 on 2,689 units in 2024"
    ],
    "acsi": [
     "https://theacsi.com/industries/restaurant/quick-service-restaurants/",
     "ACSI 2026 quick-service restaurant benchmark"
    ]
   },
   "tag": "Sandwich"
  },
  {
   "name": "Five Guys",
   "v": {
    "sales": 2313,
    "auv": 1531,
    "units": 1511,
    "fran": 59.4,
    "growth": 1.5,
    "acsi": 76
   },
   "s": {
    "sales": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 30, category Burger"
    ],
    "auv": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 30, category Burger"
    ],
    "units": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "QSR 50 2026, rank 30, category Burger"
    ],
    "fran": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: 898 franchised / 1,511 total units"
    ],
    "growth": [
     "https://www.qsrmagazine.com/story/qsr-50-2026-top-50-fast-food-chains-ranked-by-sales/",
     "computed: change +23 on 1,488 units in 2024"
    ],
    "acsi": [
     "https://theacsi.com/industries/restaurant/quick-service-restaurants/",
     "ACSI 2026 quick-service restaurant benchmark"
    ]
   },
   "tag": "Burger"
  }
 ],
 "caveats": [
  "QSR magazine estimated the figures for Starbucks, Chick-fil-A, Subway, Panera, Papa Johns and Little Caesars (marked est).",
  "Sales per unit is not the same as price: it mixes price, traffic and unit size.",
  "Chains in the QSR 50 without an ACSI 2026 score (e.g. Whataburger, In-N-Out, Dutch Bros) were left out rather than imputed."
 ],
 "groupNames": [
  {
   "members": [
    "McDonald's",
    "Starbucks",
    "Taco Bell",
    "Dunkin'",
    "Wendy's",
    "Burger King",
    "Domino's",
    "Subway",
    "Popeyes",
    "Sonic",
    "Pizza Hut",
    "Dairy Queen",
    "KFC",
    "Arby's",
    "Jack in the Box",
    "Papa Johns",
    "Little Caesars",
    "Jimmy John's"
   ],
   "name": "Mature mass networks"
  },
  {
   "members": [
    "Chick-fil-A",
    "Chipotle",
    "Panda Express",
    "Panera Bread",
    "Raising Cane's",
    "Wingstop",
    "Culver's",
    "Jersey Mike's",
    "Five Guys"
   ],
   "name": "High-volume growth chains"
  }
 ],
 "reading": {
  "pc1": "Network size versus unit productivity. Right: sprawling, mostly franchised networks with thousands of stores. Left: younger chains that open stores fast and sell far more per restaurant.",
  "pc2": "Sheer scale. The biggest sales engines (McDonald's, Starbucks, Taco Bell, Chick-fil-A) sit at the top; smaller chains sit at the bottom."
 },
 "unmeasured": "Menu prices, marketing spend, margins and digital sales share",
 "selection": "The 27 largest US quick-service chains with an ACSI 2026 score. Smaller regional chains are left out, so 'average' means average among giants."
});
