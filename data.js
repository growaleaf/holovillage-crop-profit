const CROPS = [
  {
    "name": "Wheat",
    "category": "normal",
    "price": 40,
    "yield": 6,
    "fertilizers": {
      "none": {
        "days": 3,
        "coinsPerDay": 80,
        "net": true
      },
      "growGrow": {
        "days": 3,
        "coinsPerDay": 30,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 2,
        "coinsPerDay": 120,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 2,
        "coinsPerDay": -230,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "Potato",
    "category": "normal",
    "price": 82,
    "yield": 3,
    "fertilizers": {
      "none": {
        "days": 3,
        "coinsPerDay": 82,
        "net": true
      },
      "growGrow": {
        "days": 3,
        "coinsPerDay": 32,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 2,
        "coinsPerDay": 123,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 2,
        "coinsPerDay": -227,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "Onion",
    "category": "normal",
    "price": 82,
    "yield": 4,
    "fertilizers": {
      "none": {
        "days": 4,
        "coinsPerDay": 82,
        "net": true
      },
      "growGrow": {
        "days": 3,
        "coinsPerDay": 59,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 3,
        "coinsPerDay": 109,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 3,
        "coinsPerDay": -124,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "Rice",
    "category": "normal",
    "price": 144,
    "yield": 8,
    "fertilizers": {
      "none": {
        "days": 4,
        "coinsPerDay": 288,
        "net": true
      },
      "growGrow": {
        "days": 3,
        "coinsPerDay": 334,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 3,
        "coinsPerDay": 384,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 3,
        "coinsPerDay": 150,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "Carrot",
    "category": "normal",
    "price": 286,
    "yield": 3,
    "fertilizers": {
      "none": {
        "days": 3,
        "coinsPerDay": 286,
        "net": true
      },
      "growGrow": {
        "days": 3,
        "coinsPerDay": 236,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 2,
        "coinsPerDay": 429,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 2,
        "coinsPerDay": 79,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "Tomato",
    "category": "normal",
    "price": 286,
    "yield": 5,
    "fertilizers": {
      "none": {
        "days": 5,
        "coinsPerDay": 286,
        "net": true
      },
      "growGrow": {
        "days": 4,
        "coinsPerDay": 320,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 3,
        "coinsPerDay": 476,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 3,
        "coinsPerDay": 243,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "High-Quality Wheat",
    "category": "normal",
    "price": 236,
    "yield": 6,
    "fertilizers": {
      "none": {
        "days": 4,
        "coinsPerDay": 354,
        "net": true
      },
      "growGrow": {
        "days": 3,
        "coinsPerDay": 422,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 3,
        "coinsPerDay": 472,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 3,
        "coinsPerDay": 238,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "Turnip",
    "category": "normal",
    "price": 474,
    "yield": 4,
    "fertilizers": {
      "none": {
        "days": 6,
        "coinsPerDay": 316,
        "net": true
      },
      "growGrow": {
        "days": 4,
        "coinsPerDay": 436,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 4,
        "coinsPerDay": 474,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 4,
        "coinsPerDay": 299,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "Corn",
    "category": "normal",
    "price": 244,
    "yield": 10,
    "fertilizers": {
      "none": {
        "days": 7,
        "coinsPerDay": 348,
        "net": true
      },
      "growGrow": {
        "days": 5,
        "coinsPerDay": 458,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 4,
        "coinsPerDay": 610,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 4,
        "coinsPerDay": 435,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "Duck Rice",
    "category": "normal",
    "price": 402,
    "yield": 8,
    "fertilizers": {
      "none": {
        "days": 6,
        "coinsPerDay": 536,
        "net": true
      },
      "growGrow": {
        "days": 4,
        "coinsPerDay": 766,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 4,
        "coinsPerDay": 804,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 4,
        "coinsPerDay": 629,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "Radish Root",
    "category": "normal",
    "price": 532,
    "yield": 6,
    "fertilizers": {
      "none": {
        "days": 6,
        "coinsPerDay": 532,
        "net": true
      },
      "growGrow": {
        "days": 4,
        "coinsPerDay": 760,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 4,
        "coinsPerDay": 798,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 4,
        "coinsPerDay": 623,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "Strawberry",
    "category": "normal",
    "price": 804,
    "yield": 5,
    "fertilizers": {
      "none": {
        "days": 7,
        "coinsPerDay": 574,
        "net": true
      },
      "growGrow": {
        "days": 5,
        "coinsPerDay": 774,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 4,
        "coinsPerDay": 1005,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 4,
        "coinsPerDay": 830,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "Botakichi Wheat",
    "category": "normal",
    "price": 704,
    "yield": 8,
    "fertilizers": {
      "none": {
        "days": 5,
        "coinsPerDay": 1126,
        "net": true
      },
      "growGrow": {
        "days": 4,
        "coinsPerDay": 1370,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 3,
        "coinsPerDay": 1877,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 3,
        "coinsPerDay": 1644,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "Lettuce",
    "category": "normal",
    "price": 1138,
    "yield": 4,
    "fertilizers": {
      "none": {
        "days": 7,
        "coinsPerDay": 650,
        "net": true
      },
      "growGrow": {
        "days": 5,
        "coinsPerDay": 880,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 4,
        "coinsPerDay": 1138,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 4,
        "coinsPerDay": 963,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "Pumpkin",
    "category": "normal",
    "price": 1396,
    "yield": 5,
    "fertilizers": {
      "none": {
        "days": 9,
        "coinsPerDay": 775,
        "net": true
      },
      "growGrow": {
        "days": 7,
        "coinsPerDay": 975,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 5,
        "coinsPerDay": 1396,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 5,
        "coinsPerDay": 1256,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "Golden Wheat",
    "category": "golden",
    "price": 204,
    "yield": 6,
    "fertilizers": {
      "none": {
        "days": 3,
        "coinsPerDay": 408,
        "net": true
      },
      "growGrow": {
        "days": 3,
        "coinsPerDay": 358,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 2,
        "coinsPerDay": 612,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 2,
        "coinsPerDay": 262,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "Golden Potato",
    "category": "golden",
    "price": 408,
    "yield": 3,
    "fertilizers": {
      "none": {
        "days": 3,
        "coinsPerDay": 408,
        "net": true
      },
      "growGrow": {
        "days": 3,
        "coinsPerDay": 358,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 2,
        "coinsPerDay": 612,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 2,
        "coinsPerDay": 262,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "Golden Onion",
    "category": "golden",
    "price": 408,
    "yield": 4,
    "fertilizers": {
      "none": {
        "days": 4,
        "coinsPerDay": 408,
        "net": true
      },
      "growGrow": {
        "days": 3,
        "coinsPerDay": 494,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 3,
        "coinsPerDay": 544,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 3,
        "coinsPerDay": 310,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "Golden Rice",
    "category": "golden",
    "price": 716,
    "yield": 8,
    "fertilizers": {
      "none": {
        "days": 4,
        "coinsPerDay": 1432,
        "net": true
      },
      "growGrow": {
        "days": 3,
        "coinsPerDay": 1859,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 3,
        "coinsPerDay": 1909,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 3,
        "coinsPerDay": 1676,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "Golden Carrot",
    "category": "golden",
    "price": 1430,
    "yield": 3,
    "fertilizers": {
      "none": {
        "days": 3,
        "coinsPerDay": 1430,
        "net": true
      },
      "growGrow": {
        "days": 3,
        "coinsPerDay": 1380,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 2,
        "coinsPerDay": 2145,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 2,
        "coinsPerDay": 1795,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "Golden Tomato",
    "category": "golden",
    "price": 1430,
    "yield": 5,
    "fertilizers": {
      "none": {
        "days": 5,
        "coinsPerDay": 1430,
        "net": true
      },
      "growGrow": {
        "days": 4,
        "coinsPerDay": 1750,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 3,
        "coinsPerDay": 2383,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 3,
        "coinsPerDay": 2150,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "High-Quality Golden Wheat",
    "category": "golden",
    "price": 1182,
    "yield": 6,
    "fertilizers": {
      "none": {
        "days": 4,
        "coinsPerDay": 1773,
        "net": true
      },
      "growGrow": {
        "days": 3,
        "coinsPerDay": 2314,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 3,
        "coinsPerDay": 2364,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 3,
        "coinsPerDay": 2130,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "Golden Turnip",
    "category": "golden",
    "price": 2366,
    "yield": 4,
    "fertilizers": {
      "none": {
        "days": 6,
        "coinsPerDay": 1577,
        "net": true
      },
      "growGrow": {
        "days": 4,
        "coinsPerDay": 2328,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 4,
        "coinsPerDay": 2366,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 4,
        "coinsPerDay": 2191,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "Golden Corn",
    "category": "golden",
    "price": 1182,
    "yield": 10,
    "fertilizers": {
      "none": {
        "days": 7,
        "coinsPerDay": 1688,
        "net": true
      },
      "growGrow": {
        "days": 5,
        "coinsPerDay": 2334,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 4,
        "coinsPerDay": 2955,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 4,
        "coinsPerDay": 2780,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "Golden Duck Rice",
    "category": "golden",
    "price": 2010,
    "yield": 8,
    "fertilizers": {
      "none": {
        "days": 6,
        "coinsPerDay": 2680,
        "net": true
      },
      "growGrow": {
        "days": 4,
        "coinsPerDay": 3982,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 4,
        "coinsPerDay": 4020,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 4,
        "coinsPerDay": 3845,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "Golden Radish Root",
    "category": "golden",
    "price": 2656,
    "yield": 6,
    "fertilizers": {
      "none": {
        "days": 6,
        "coinsPerDay": 2656,
        "net": true
      },
      "growGrow": {
        "days": 4,
        "coinsPerDay": 3946,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 4,
        "coinsPerDay": 3984,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 4,
        "coinsPerDay": 3809,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "Golden Strawberry",
    "category": "golden",
    "price": 4020,
    "yield": 5,
    "fertilizers": {
      "none": {
        "days": 7,
        "coinsPerDay": 2871,
        "net": true
      },
      "growGrow": {
        "days": 5,
        "coinsPerDay": 3990,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 4,
        "coinsPerDay": 5025,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 4,
        "coinsPerDay": 4850,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "Botakichi Golden Wheat",
    "category": "golden",
    "price": 3516,
    "yield": 8,
    "fertilizers": {
      "none": {
        "days": 6,
        "coinsPerDay": 4688,
        "net": true
      },
      "growGrow": {
        "days": 5,
        "coinsPerDay": 5595,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 4,
        "coinsPerDay": 7032,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 4,
        "coinsPerDay": 6857,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "Golden Lettuce",
    "category": "golden",
    "price": 5688,
    "yield": 4,
    "fertilizers": {
      "none": {
        "days": 7,
        "coinsPerDay": 3250,
        "net": true
      },
      "growGrow": {
        "days": 5,
        "coinsPerDay": 4520,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 4,
        "coinsPerDay": 5688,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 4,
        "coinsPerDay": 5513,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "Golden Pumpkin",
    "category": "golden",
    "price": 6980,
    "yield": 5,
    "fertilizers": {
      "none": {
        "days": 9,
        "coinsPerDay": 3877,
        "net": true
      },
      "growGrow": {
        "days": 7,
        "coinsPerDay": 4964,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 5,
        "coinsPerDay": 6980,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 5,
        "coinsPerDay": 6840,
        "net": true,
        "costCoins": 700
      }
    }
  },
  {
    "name": "Root Bomb",
    "category": "special",
    "price": 300,
    "yield": 4,
    "fertilizers": {
      "none": {
        "days": 4,
        "coinsPerDay": 300,
        "net": true
      },
      "growGrow": {
        "days": 3,
        "coinsPerDay": 350,
        "net": true,
        "costCoins": 150
      },
      "allPurpose": {
        "days": 3,
        "coinsPerDay": 400,
        "net": false,
        "costCoins": null
      },
      "growGrowPlus": {
        "days": 3,
        "coinsPerDay": 166,
        "net": true,
        "costCoins": 700
      }
    }
  }
];

if (typeof module !== "undefined") module.exports = CROPS;
