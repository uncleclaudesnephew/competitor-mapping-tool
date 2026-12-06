// US DOT Air Travel Consumer Report (Feb 2026, full-year 2025) + ACSI 2026.
CMT.register({
 "id": "airlines",
 "name": "US airlines (service performance)",
 "entity": "airlines",
 "blurb": "The ten marketing carriers the US Department of Transportation ranks in its Air Travel Consumer Report, compared on full-year 2025 operating results and 2026 customer satisfaction. This is a service-quality view: it shows which airlines run alike, not their fares or networks.",
 "collected": "Dec 5, 2026 (DOT ATCR Feb 2026, ACSI 2026)",
 "attributes": [
  {
   "key": "ontime",
   "label": "On-time arrivals 2025",
   "short": "on-time %",
   "unit": "%",
   "fmt": "pct",
   "log": false,
   "dimension": "Operational reliability",
   "hi": "punctual",
   "lo": "often late",
   "definition": "Share of scheduled flights arriving within 15 minutes, Jan-Dec 2025.",
   "source": {
    "name": "US DOT Air Travel Consumer Report, Feb 2026",
    "url": "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf"
   }
  },
  {
   "key": "cancel",
   "label": "Cancellations 2025",
   "short": "cancellation %",
   "unit": "%",
   "fmt": "dec2",
   "log": false,
   "dimension": "Operational reliability",
   "hi": "cancels more",
   "lo": "rarely cancels",
   "definition": "Share of scheduled flights cancelled, Jan-Dec 2025.",
   "source": {
    "name": "US DOT Air Travel Consumer Report, Feb 2026",
    "url": "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf"
   }
  },
  {
   "key": "bags",
   "label": "Mishandled bags per 100",
   "short": "bags mishandled",
   "unit": "per 100 bags",
   "fmt": "dec2",
   "log": false,
   "dimension": "Service quality",
   "hi": "mishandles more bags",
   "lo": "rarely mishandles bags",
   "definition": "Mishandled checked bags per 100 bags enplaned, Jan-Dec 2025.",
   "source": {
    "name": "US DOT Air Travel Consumer Report, Feb 2026",
    "url": "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf"
   }
  },
  {
   "key": "wheel",
   "label": "Mishandled wheelchairs per 100",
   "short": "wheelchairs mishandled",
   "unit": "per 100",
   "fmt": "dec2",
   "log": false,
   "dimension": "Service quality",
   "hi": "mishandles more wheelchairs",
   "lo": "rarely mishandles wheelchairs",
   "definition": "Mishandled wheelchairs and scooters per 100 enplaned, Jan-Dec 2025.",
   "source": {
    "name": "US DOT Air Travel Consumer Report, Feb 2026",
    "url": "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf"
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
   "definition": "American Customer Satisfaction Index airline score, 2026.",
   "source": {
    "name": "ACSI airline benchmarks 2026",
    "url": "https://theacsi.com/industries/travel/airlines/"
   }
  }
 ],
 "competitors": [
  {
   "name": "Alaska Airlines",
   "v": {
    "ontime": 77.24,
    "cancel": 1.3,
    "bags": 0.52,
    "wheel": 1.37,
    "acsi": 75
   },
   "s": {
    "ontime": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, Table 1C, Jan-Dec 2025 (network row, incl. branded regional partners)"
    ],
    "cancel": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, Table 6B, Jan-Dec 2025 (network row, incl. branded regional partners)"
    ],
    "bags": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, mishandled baggage, Jan-Dec 2025 (network row, incl. branded regional partners)"
    ],
    "wheel": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, mishandled wheelchairs/scooters, Jan-Dec 2025 (network row, incl. branded regional partners)"
    ],
    "acsi": [
     "https://theacsi.com/industries/travel/airlines/",
     "ACSI 2026 airline benchmark"
    ]
   }
  },
  {
   "name": "Allegiant",
   "v": {
    "ontime": 74.46,
    "cancel": 0.47,
    "bags": 0.09,
    "wheel": 0.74,
    "acsi": null
   },
   "s": {
    "ontime": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, Table 1C, Jan-Dec 2025"
    ],
    "cancel": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, Table 6B, Jan-Dec 2025"
    ],
    "bags": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, mishandled baggage, Jan-Dec 2025"
    ],
    "wheel": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, mishandled wheelchairs/scooters, Jan-Dec 2025"
    ],
    "acsi": [
     "https://theacsi.com/industries/travel/airlines/",
     "not rated by ACSI 2026 (filled with median for the analysis)"
    ]
   }
  },
  {
   "name": "American Airlines",
   "v": {
    "ontime": 73.52,
    "cancel": 2.36,
    "bags": 0.66,
    "wheel": 1.41,
    "acsi": 78
   },
   "s": {
    "ontime": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, Table 1C, Jan-Dec 2025 (network row, incl. branded regional partners)"
    ],
    "cancel": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, Table 6B, Jan-Dec 2025 (network row, incl. branded regional partners)"
    ],
    "bags": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, mishandled baggage, Jan-Dec 2025 (network row, incl. branded regional partners)"
    ],
    "wheel": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, mishandled wheelchairs/scooters, Jan-Dec 2025 (network row, incl. branded regional partners)"
    ],
    "acsi": [
     "https://theacsi.com/industries/travel/airlines/",
     "ACSI 2026 airline benchmark"
    ]
   }
  },
  {
   "name": "Delta Air Lines",
   "v": {
    "ontime": 79.26,
    "cancel": 1.36,
    "bags": 0.43,
    "wheel": 0.43,
    "acsi": 79
   },
   "s": {
    "ontime": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, Table 1C, Jan-Dec 2025 (network row, incl. branded regional partners)"
    ],
    "cancel": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, Table 6B, Jan-Dec 2025 (network row, incl. branded regional partners)"
    ],
    "bags": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, mishandled baggage, Jan-Dec 2025 (network row, incl. branded regional partners)"
    ],
    "wheel": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, mishandled wheelchairs/scooters, Jan-Dec 2025 (network row, incl. branded regional partners)"
    ],
    "acsi": [
     "https://theacsi.com/industries/travel/airlines/",
     "ACSI 2026 airline benchmark"
    ]
   }
  },
  {
   "name": "Frontier",
   "v": {
    "ontime": 70.68,
    "cancel": 1.77,
    "bags": 0.41,
    "wheel": 1.43,
    "acsi": 69
   },
   "s": {
    "ontime": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, Table 1C, Jan-Dec 2025"
    ],
    "cancel": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, Table 6B, Jan-Dec 2025"
    ],
    "bags": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, mishandled baggage, Jan-Dec 2025"
    ],
    "wheel": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, mishandled wheelchairs/scooters, Jan-Dec 2025"
    ],
    "acsi": [
     "https://theacsi.com/industries/travel/airlines/",
     "ACSI 2026 airline benchmark"
    ]
   }
  },
  {
   "name": "Hawaiian Airlines",
   "v": {
    "ontime": 81.95,
    "cancel": 0.82,
    "bags": 0.54,
    "wheel": 1.2,
    "acsi": null
   },
   "s": {
    "ontime": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, Table 1C, Jan-Dec 2025"
    ],
    "cancel": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, Table 6B, Jan-Dec 2025"
    ],
    "bags": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, mishandled baggage, Jan-Dec 2025"
    ],
    "wheel": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, mishandled wheelchairs/scooters, Jan-Dec 2025"
    ],
    "acsi": [
     "https://theacsi.com/industries/travel/airlines/",
     "not rated by ACSI 2026 (filled with median for the analysis)"
    ]
   }
  },
  {
   "name": "JetBlue",
   "v": {
    "ontime": 72.34,
    "cancel": 1.65,
    "bags": 0.31,
    "wheel": 1.44,
    "acsi": 78
   },
   "s": {
    "ontime": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, Table 1C, Jan-Dec 2025"
    ],
    "cancel": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, Table 6B, Jan-Dec 2025"
    ],
    "bags": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, mishandled baggage, Jan-Dec 2025"
    ],
    "wheel": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, mishandled wheelchairs/scooters, Jan-Dec 2025"
    ],
    "acsi": [
     "https://theacsi.com/industries/travel/airlines/",
     "ACSI 2026 airline benchmark"
    ]
   }
  },
  {
   "name": "Southwest",
   "v": {
    "ontime": 77.76,
    "cancel": 0.85,
    "bags": 0.38,
    "wheel": 1.19,
    "acsi": 77
   },
   "s": {
    "ontime": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, Table 1C, Jan-Dec 2025"
    ],
    "cancel": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, Table 6B, Jan-Dec 2025"
    ],
    "bags": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, mishandled baggage, Jan-Dec 2025"
    ],
    "wheel": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, mishandled wheelchairs/scooters, Jan-Dec 2025"
    ],
    "acsi": [
     "https://theacsi.com/industries/travel/airlines/",
     "ACSI 2026 airline benchmark"
    ]
   }
  },
  {
   "name": "Spirit",
   "v": {
    "ontime": 77.25,
    "cancel": 1.5,
    "bags": 0.43,
    "wheel": 1.33,
    "acsi": 66
   },
   "s": {
    "ontime": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, Table 1C, Jan-Dec 2025"
    ],
    "cancel": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, Table 6B, Jan-Dec 2025"
    ],
    "bags": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, mishandled baggage, Jan-Dec 2025"
    ],
    "wheel": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, mishandled wheelchairs/scooters, Jan-Dec 2025"
    ],
    "acsi": [
     "https://theacsi.com/industries/travel/airlines/",
     "ACSI 2026 airline benchmark"
    ]
   }
  },
  {
   "name": "United Airlines",
   "v": {
    "ontime": 76.87,
    "cancel": 1.36,
    "bags": 0.72,
    "wheel": 1.06,
    "acsi": 75
   },
   "s": {
    "ontime": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, Table 1C, Jan-Dec 2025 (network row, incl. branded regional partners)"
    ],
    "cancel": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, Table 6B, Jan-Dec 2025 (network row, incl. branded regional partners)"
    ],
    "bags": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, mishandled baggage, Jan-Dec 2025 (network row, incl. branded regional partners)"
    ],
    "wheel": [
     "https://www.transportation.gov/sites/dot.gov/files/2026-03/February%202026%20ATCR.pdf",
     "DOT ATCR Feb 2026, mishandled wheelchairs/scooters, Jan-Dec 2025 (network row, incl. branded regional partners)"
    ],
    "acsi": [
     "https://theacsi.com/industries/travel/airlines/",
     "ACSI 2026 airline benchmark"
    ]
   }
  }
 ],
 "caveats": [
  "ACSI does not rate Allegiant or Hawaiian separately, so their satisfaction is filled with the median (shaded) for the analysis.",
  "Hawaiian flights have been operated by Alaska since 29 Oct 2025.",
  "No fare, network or fleet data here, so groups reflect service performance, not pricing strategy. Add attributes with New industry or Export CSV if you want those."
 ],
 "unmeasured": "Fares, route networks, revenue and loyalty programs",
 "selection": "The ten US carriers in DOT's on-time reporting. Regional partners that fly under the big brands are folded into those brands by DOT."
});
