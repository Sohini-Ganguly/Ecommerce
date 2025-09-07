export interface Product {
  id: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  description: string;
  category: string;
  gender: 'men' | 'women' | 'unisex';
  type: string;
  collections: string[];
  colors: {
    name: string;
    value: string;
    images: string[];
  }[];
  sizes: string[];
  features: string[];
  materials: string[];
  rating: number;
  reviewCount: number;
  bestSeller: boolean;
  newArrival: boolean;
  onSale: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Alpine Expedition Down Parka',
    price: 299.99,
    compareAtPrice: 349.99,
    description: 'Designed for extreme cold, our Alpine Expedition Down Parka combines premium 800-fill goose down with a waterproof outer shell to keep you warm and dry in harsh winter conditions. The adjustable hood, multiple storage pockets, and extended coverage make this parka ideal for winter adventures.',
    category: 'winter-jackets',
    gender: 'men',
    type: 'parka',
    collections: ['winter-essentials', 'layerup-luxe'],
    colors: [
      {
        name: 'Black',
        value: '#000000',
        images: [
          'https://images.pexels.com/photos/6770028/pexels-photo-6770028.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          'https://images.pexels.com/photos/6770029/pexels-photo-6770029.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          'https://images.pexels.com/photos/6769973/pexels-photo-6769973.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
        ]
      },
      {
        name: 'Navy',
        value: '#1E3A8A',
        images: [
          'https://images.pexels.com/photos/7005449/pexels-photo-7005449.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          'https://images.pexels.com/photos/7005442/pexels-photo-7005442.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
          'https://images.pexels.com/photos/7005454/pexels-photo-7005454.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
        ]
      }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    features: [
      '800-fill premium goose down insulation',
      'Waterproof, breathable outer shell',
      'Fleece-lined hand warming pockets',
      'Adjustable, insulated hood',
      'Storm cuffs with thumb holes',
      'Two-way center front zipper'
    ],
    materials: [
      'Shell: 100% Nylon',
      'Lining: 100% Polyester',
      'Insulation: 800-fill goose down'
    ],
    rating: 4.8,
    reviewCount: 156,
    bestSeller: true,
    newArrival: false,
    onSale: true
  },
  {
    id: '2',
    name: 'Urban Commuter Raincoat',
    price: 179.99,
    description: 'Navigate rainy city days in style with our Urban Commuter Raincoat. This lightweight, fully waterproof jacket features clean lines and a minimalist design that transitions seamlessly from your morning commute to evening outings. The breathable fabric and strategic ventilation keep you comfortable all day.',
    category: 'rainwear',
    gender: 'unisex',
    type: 'raincoat',
    collections: ['monsoon-ready', 'streetwear'],
    colors: [
      {
        name: 'Forest Green',
        value: '#2D4F33',
        images: [
          'https://img.freepik.com/premium-photo/green-umbrella-fingers-crossed-with-woman-studio-blue-background-winter-insurance-rain-fashion-cover-attractive-young-female-wishing-weather-change-with-hope_590464-273585.jpg?ga=GA1.1.1662870486.1748623918&semt=ais_items_boosted&w=740',
          'https://img.freepik.com/premium-photo/happy-portrait-woman-with-umbrella-studio-with-stylish-trendy-fashion-green-rain-coat-life-insurance-smile-indian-female-model-with-winter-outfit-isolated-by-blue-background_590464-179169.jpg?ga=GA1.1.1662870486.1748623918&semt=ais_items_boosted&w=740',
          'https://img.freepik.com/premium-photo/happy-winter-woman-with-umbrella-rain-isolated-blue-background-smile-insurance-girl-feeling-drops-water-bad-weather-drizzling-with-shelter-backdrop_590464-179163.jpg?ga=GA1.1.1662870486.1748623918&semt=ais_items_boosted&w=740'
        ]
      },
      {
        name: 'Mustard',
        value: '#E3A82B',
        images: [
          'https://img.freepik.com/free-photo/portrait-smiling-joyful-teenage-girl-with-headphones_171337-8888.jpg?ga=GA1.1.1662870486.1748623918&semt=ais_items_boosted&w=740',
          'https://img.freepik.com/free-photo/caucasian-cute-female-yellow-coat-wearing-hood-looking-upwards-rejoicing-rainy-weather-while-walking-through-city-center_171337-3484.jpg?ga=GA1.1.1662870486.1748623918&semt=ais_items_boosted&w=740',
          'https://img.freepik.com/free-photo/smiling-girl-dressed-raincoat-rubber-boots_171337-3446.jpg?ga=GA1.1.1662870486.1748623918&semt=ais_items_boosted&w=740'
        ]
      },
      {
        name: 'Black',
        value: '#000000',
        images: [
          'https://img.freepik.com/free-photo/expressive-young-man-posing-studio_176474-37767.jpg?ga=GA1.1.1662870486.1748623918&semt=ais_items_boosted&w=740',
          '/images/blackraincoat1.jpg',
            '/images/blackraincoat1.jpg',
        ]
      }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    features: [
      'Fully waterproof 10k/10k fabric',
      'Seam-sealed construction',
      'Adjustable hood with brim',
      'Underarm ventilation zips',
      'Reflective details for visibility',
      'Interior media pocket with headphone port'
    ],
    materials: [
      'Shell: 100% Recycled Polyester',
      'Membrane: Breathable waterproof technology',
      'Lining: 100% Recycled Polyester'
    ],
    rating: 4.6,
    reviewCount: 98,
    bestSeller: false,
    newArrival: true,
    onSale: false
  },
  {
    id: '3',
    name: 'Altitude Thermal Bomber',
    price: 229.99,
    compareAtPrice: 259.99,
    description: 'The Altitude Thermal Bomber combines classic aviation style with modern performance technology. Insulated with premium synthetic fill that maintains warmth even when wet, this jacket is ideal for urban adventures in unpredictable weather. The ribbed cuffs, hem, and collar provide a secure fit while adding vintage bomber appeal.',
    category: 'casual-jackets',
    gender: 'men',
    type: 'bomber',
    collections: ['streetwear', 'winter-essentials'],
    colors: [
      {
        name: 'Olive',
        value: '#556B2F',
        images: [
          '/images/olive1.jpg',
          '/images/olive2.jpg',
          '/images/olive3.jpg',
          
         
        ]
      },
      {
        name: 'Burgundy',
        value: '#800020',
        images: [
          '/images/reddy1.jpg',
          '/images/reddy2.jpg',
          '/images/reddy3.jpg',
        ]
      }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    features: [
      'Premium synthetic insulation',
      'Water-resistant outer shell',
      'Ribbed collar, cuffs, and hem',
      'Interior and exterior pockets with secure closures',
      'Two-way front zipper',
      'Quilted lining'
    ],
    materials: [
      'Shell: 55% Cotton, 45% Nylon',
      'Lining: 100% Polyester',
      'Insulation: 100% Polyester (recycled)'
    ],
    rating: 4.7,
    reviewCount: 112,
    bestSeller: true,
    newArrival: false,
    onSale: true
  },
  {
    id: '4',
    name: 'Breeze Lightweight Windbreaker',
    price: 89.99,
    description: 'Our Breeze Lightweight Windbreaker is the perfect travel companion - packable, versatile, and ready for changing weather. Constructed with ultralight ripstop fabric, it provides protection from wind and light rain while maintaining breathability. Packs into its own pocket for easy storage.',
    category: 'lightweight-jackets',
    gender: 'women',
    type: 'windbreaker',
    collections: ['travel-light', 'monsoon-ready'],
    colors: [
      {
        name: 'Coral',
        value: '#FF7F50',
        images: [
          
          '/images/windbreezercoral1.jpg',
          '/images/windbreezercoral2.jpg',
           '/images/windbreezercoral3.jpg',
        ]
      },
      {
        name: 'Sky Blue',
        value: '#87CEEB',
        images: [
          '/images/windbreezerskyblue1.jpg',
          '/images/windbreezerskyblue2.jpg', 
          '/images/windbreezerskyblue3.jpg',
        ]
      },
      {
        name: 'White',
        value: '#FFFFFF',
        images: [
          '/images/windbreezerwhite1.jpg',
          '/images/windbreezerwhite2.jpg',
          '/images/windbreezerwhite3 (2).jpg',
      
        ]
      }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    features: [
      'Ultra-lightweight ripstop fabric',
      'DWR (Durable Water Repellent) finish',
      'Adjustable hood with drawcord',
      'Ventilation at back panel',
      'Elastic cuffs and adjustable hem',
      'Packs into pocket for easy storage'
    ],
    materials: [
      'Shell: 100% Recycled Nylon',
      'DWR finish (PFC-free)'
    ],
    rating: 4.5,
    reviewCount: 87,
    bestSeller: false,
    newArrival: true,
    onSale: false
  },
  {
    id: '5',
    name: 'Metro Quilted Puffer Vest',
    price: 129.99,
    description: 'Add versatile warmth to any outfit with our Metro Quilted Puffer Vest. The sleek quilted design provides core warmth without restricting movement, making it perfect for layering. Ethically sourced down insulation delivers exceptional warmth-to-weight ratio for comfort in changing temperatures.',
    category: 'vests',
    gender: 'women',
    type: 'puffer-vest',
    collections: ['winter-essentials', 'layerup-luxe'],
    colors: [
      {
        name: 'Mauve',
        value: '#E0B0FF',
        images: [
          '/images/mauve1.jpg',
          '/images/mauve2.jpg',
          '/images/mauve3.jpg',
        ]
      },
      {
        name: 'Silver',
        value: '#C0C0C0',
        images: [
          '/images/silver1.jpg',
          '/images/silver2.jpg',
          '/images/silver3.jpg',
        ]
      }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    features: [
      'Lightweight 650-fill power down',
      'Water-resistant ripstop shell',
      'Standing collar for neck protection',
      'Zippered hand warmer pockets',
      'Interior pocket for valuables',
      'Two-way front zipper'
    ],
    materials: [
      'Shell: 100% Recycled Polyester',
      'Lining: 100% Recycled Polyester',
      'Insulation: 650-fill RDS-certified down'
    ],
    rating: 4.9,
    reviewCount: 64,
    bestSeller: true,
    newArrival: false,
    onSale: false
  },
  {
    id: '6',
    name: 'Summit Softshell Jacket',
    price: 149.99,
    compareAtPrice: 179.99,
    description: 'The Summit Softshell Jacket delivers the perfect balance of protection, breathability, and stretch for active outdoor pursuits. Four-way stretch fabric moves with you on hikes, climbs, and daily adventures, while the windproof, water-resistant exterior shields you from light precipitation and cold gusts.',
    category: 'outdoor-jackets',
    gender: 'unisex',
    type: 'softshell',
    collections: ['travel-light', 'monsoon-ready'],
    colors: [
      {
        name: 'Charcoal',
        value: '#36454F',
        images: [
          '/images/black1.jpg',
          '/images/black2.jpg',
          '/images/black3.jpg',
        ]
      },
      {
        name: 'Red',
        value: '#CC0000',
        images: [
          '/images/red1.jpg',
          '/images/red2.jpg',
          '/images/red3.jpg',
        ]
      }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    features: [
      'Four-way stretch fabric',
      'Windproof and water-resistant',
      'Breathable membrane technology',
      'Adjustable hood with laminated brim',
      'Articulated elbows for mobility',
      'Zippered chest and hand pockets',
      'Adjustable cuffs and hem'
    ],
    materials: [
      'Shell: 86% Nylon, 14% Elastane',
      'Membrane: Breathable windproof technology',
      'Lining: 100% Polyester brushed tricot'
    ],
    rating: 4.7,
    reviewCount: 92,
    bestSeller: false,
    newArrival: false,
    onSale: true
  },
  {
    id: '7',
    name: 'Heritage Leather Jacket',
    price: 349.99,
    description: 'Our Heritage Leather Jacket combines timeless style with premium craftsmanship for a piece that gets better with age. Made from full-grain leather with a natural finish that develops a unique patina over time, this jacket offers durability and sophisticated style for years to come.',
    category: 'casual-jackets',
    gender: 'men',
    type: 'leather',
    collections: ['layerup-luxe', 'streetwear'],
    colors: [
      {
        name: 'Brown',
        value: '#964B00',
        images: [
          '/images/brown1.jpg',
          '/images/brown2.jpg',
          '/images/brown3.jpg',
        ]
      },
      {
        name: 'Black',
        value: '#000000',
        images: [
          '/images/blacky1.jpg',
          '/images/blacky2.jpg',
          '/images/blacky3.jpg',

          
        ]
      }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    features: [
      'Full-grain premium leather',
      'Satin-lined interior',
      'Classic notched collar',
      'Zippered cuffs',
      'Multiple interior and exterior pockets',
      'Heavy-duty YKK zippers'
    ],
    materials: [
      'Shell: 100% Full-grain leather',
      'Lining: 100% Polyester satin',
      'Hardware: YKK® metal zippers'
    ],
    rating: 4.9,
    reviewCount: 47,
    bestSeller: true,
    newArrival: false,
    onSale: false
  },
  {
    id: '8',
    name: 'Crossover Fleece Pullover',
    price: 99.99,
    description: 'Experience luxurious warmth with our Crossover Fleece Pullover. This versatile mid-layer features premium high-loft fleece for exceptional insulation with minimal weight. The quarter-zip design allows for quick temperature regulation, while the relaxed fit leaves room for layering.',
    category: 'fleece',
    gender: 'women',
    type: 'pullover',
    collections: ['winter-essentials', 'travel-light'],
    colors: [
      {
        name: 'Cream',
        value: '#FFFDD0',
        images: [
          '/images/fleececream1.jpg',
          '/images/fleececream2.jpg', 
          '/images/fleececream3.jpg',
        ]
      },
      {
        name: 'Lavender',
        value: '#B57EDC',
        images: [
          '/images/fleecelavender1.jpg', 
          '/images/fleecelavender2.jpg',
          '/images/fleecelavender3.jpg',
     
         
        ]
      },
      {
        name: 'Forest Green',
        value: '#2D4F33',
        images: [
          '/images/fleecegreen1.jpg',
          '/images/fleecegreen2.jpg',
          '/images/fleecegreen3.jpg',
        ]
      }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    features: [
      'High-loft recycled fleece',
      'Quarter-zip design',
      'Stand-up collar',
      'Kangaroo hand pocket',
      'Elastic bound cuffs and hem',
      'Relaxed fit for layering'
    ],
    materials: [
      'Shell: 100% Recycled Polyester fleece',
      'Binding: 92% Polyester, 8% Elastane'
    ],
    rating: 4.8,
    reviewCount: 76,
    bestSeller: false,
    newArrival: true,
    onSale: false
  }
];

export const winterEssentials : Product[] = [
  {
   
    id: "softshell-zip-jacket",
    name: "Softshell Zip Jacket",
    type: "Softshell Jacket",
    price: 150,
    compareAtPrice: 170,
    rating: 4.2,
    reviewCount: 50,
    onSale: false,
    newArrival: true,
    bestSeller: false,
    sizes: ["M", "L", "XL"],
    colors: [
      {
        name: "Red",
        value: "#B22222",
        images: [
          "/images/zipred1.jpg",
          "/images/zipred2.jpg",
          "/images/zipred3.jpg",
         
       
        ],
      },
      {
        name: "Grey",
        value: "#808080",
        images: [
          "/images/zipgray1.jpg",
          "/images/zipgray2.jpg",
          "/images/zipgray2.jpg",
        ],
      },
    ],
    collections: ["winter-essentials"],
    category: "Jacket",
    gender: "women",
    description: "A versatile softshell jacket offering wind and water resistance for outdoor winter activities.",
features: ["Wind-resistant", "Water-repellent", "Breathable design", "Zippered chest pocket"],
materials: ["92% Polyester", "8% Spandex"],

  },
  {
    id: "insulated-parka",
    name: "Insulated Parka",
    type: "Parka",
    price: 230,
    compareAtPrice: 280,
    rating: 4.7,
    reviewCount: 120,
    onSale: true,
    newArrival: false,
    bestSeller: true,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      {
        name: "Navy Blue",
        value: "#001f3f",
        images: [
          "/images/parkablue1 (2).jpg",
          "/images/parkablue2.jpg",
          "/images/parkablue3.jpg",
        ],
      },
      {
        name: "Black",
        value: "#000000",
        images: [
          "/images/parkalack1.jpg",
          "/images/parkablack2.jpg",
          "/images/parkablack3.jpg",
        ],
      },
    ],
    collections: ["winter-essentials"],
    category: "Parka",
    gender: "unisex",
    description: "Heavy-duty insulated parka built to withstand extreme winter temperatures while keeping you comfortable.",
features: ["Down insulation", "Detachable hood", "Storm flap closure", "Multiple pockets"],
materials: ["100% Nylon shell", "Polyester lining", "Duck down fill"],

  },
  {
    id: "down-puffer-jacket",
    name: "Down Puffer Jacket",
    type: "Puffer Jacket",
    price: 200,
    compareAtPrice: 220,
    rating: 4.5,
    reviewCount: 90,
    onSale: false,
    newArrival: false,
    bestSeller: true,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      {
        name: "Olive Green",
        value: "#556b2f",
        images: [
          "/images/olivegirl1.jpg", 
          "/images/oilvegirl2.jpg",
          "/images/oilvegirl3.jpg",
        ],
      },
      {
        name: "Charcoal",
        value: "#36454f",
        images: [
          "/images/blackgirl1.jpg",
          "/images/blackgirl2.jpg",
          "/images/blackgirl1.jpg",


          
        ],
      },
    ],
    collections: ["winter-essentials"],
    category: "Jacket",
    gender: "women",
    description: "Lightweight yet incredibly warm down-filled jacket ideal for layering or standalone wear in the cold.",
features: ["Lightweight fill", "Compressible", "Water-resistant outer", "Elastic cuffs"],
materials: ["100% Recycled Polyester", "Duck down", "Nylon inner lining"],

  },
  {
    id: "fleece-lined-windbreaker",
    name: "Fleece-lined Windbreaker",
    type: "Windbreaker",
    price: 120,
    compareAtPrice: 140,
    rating: 4.0,
    reviewCount: 40,
    onSale: true,
    newArrival: true,
    bestSeller: false,
    sizes: ["M", "L", "XL"],
    colors: [
      {
        name: "Mustard Yellow",
        value: "#FFDB58",
        images: [
          '/images/mustard1.jpg',
          '/images/mustard2.jpg',
          '/images/mustard3.jpg',
         
         
        ],
      },
      {
        name: "Slate Grey",
        value: "#708090",
        images: [
          '/images/mengray1.jpg',
          '/images/mengray2.jpg',
          '/images/mengray3.jpg',
        ],
      },
    ],
    collections: ["winter-essentials"],
    category: "Windbreaker",
    gender: "unisex",
    description: "A windbreaker with a cozy fleece lining that delivers both wind protection and interior warmth.",
features: ["Windproof shell", "Warm fleece lining", "Drawstring hood", "Elastic cuffs and hem"],
materials: ["Polyester outer", "Fleece interior", "Nylon trim"],


  },
  {
    id: "thermal-fleece-jacket",
    name: "Thermal Fleece Jacket",
    type: "Fleece Jacket",
    price: 110,
    compareAtPrice: 130,
    rating: 4.3,
    reviewCount: 70,
    onSale: false,
    newArrival: true,
    bestSeller: false,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      {
        name: "Forest Green",
        value: "#228B22",
        images: [
          '/images/girlgreen1.jpg',
          '/images/girlgreen2.jpg',
          '/images/girlgreen3.jpg',
        ],
      },
      {
        name: "Deep Blue",
        value: "#003366",
        images: [
          '/images/girlblue1.jpg',
          '/images/girlblue2.jpg',
          '/images/girlblue3.jpg',

        ],
      },
    ],
    collections: ["winter-essentials"],
    category: "Jacket",
    gender: "women",
    description: "Warm and breathable fleece jacket ideal for chilly weather or layering under a coat.",
features: ["Anti-pill fleece", "Full-zip front", "Stand-up collar", "Zippered side pockets"],
materials: ["100% Polyester fleece"],


  },

];

export const streetwearJackets: Product[] = [
  {
    id: "oversized-denim-jacket",
    name: "Oversized Denim Jacket",
    type: "Denim Jacket",
    price: 130,
    compareAtPrice: 150,
    rating: 4.4,
    reviewCount: 85,
    onSale: true,
    newArrival: false,
    bestSeller: true,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      {
        name: "Classic Blue",
        value: "#1E3F66",
        images: [
          '/images/bluedenim1.jpg',
          '/images/bluedenim2.jpg',
          '/images/bluedenim3.jpg',

        ],
      },
      {
        name: "Washed Black",
        value: "#2C2C2C",
        images: [
          '/images/blackdenim1.jpg',
          '/images/bluedenim2.jpg',
          '/images/bluedenim3.jpg',
        
        ],
      },
    ],
    collections: ["streetwear-jackets"],
    category: "Jacket",
    gender: "unisex",
    description: "Trendy oversized denim jacket with vintage wash and distressed accents, perfect for urban streetwear.",
    features: ["Distressed detailing", "Dropped shoulders", "Button closure", "Chest flap pockets"],
    materials: ["100% Cotton Denim"],
  },
  {
    id: "bomber-tech-jacket",
    name: "Bomber Tech Jacket",
    type: "Bomber Jacket",
    price: 180,
    compareAtPrice: 210,
    rating: 4.6,
    reviewCount: 60,
    onSale: false,
    newArrival: true,
    bestSeller: false,
    sizes: ["M", "L", "XL", "XXL"],
    colors: [
      {
        name: "Jet Black",
        value: "#111111",
        images: [
          '/images/blackman1.jpg',
          '/images/blackman2.jpg',
          '/images/blackman3.jpg',
          
        ],
      },
      
    ],
    collections: ["streetwear-jackets"],
    category: "Bomber",
    gender: "men",
    description: "High-performance streetwear bomber with a sleek silhouette, designed for both style and mobility.",
    features: ["Ribbed cuffs and hem", "Tech fabric", "Secure zip pockets", "Inner media pocket"],
    materials: ["Nylon blend", "Polyester lining"],
  },
  {
    id: "graffiti-hooded-jacket",
    name: "Graffiti Hooded Jacket",
    type: "Hooded Jacket",
    price: 160,
    compareAtPrice: 185,
    rating: 4.1,
    reviewCount: 45,
    onSale: true,
    newArrival: true,
    bestSeller: false,
    sizes: ["S", "M", "L"],
    colors: [
      {
        name: "Urban Grey",
        value: "#696969",
        images: [
          '/images/greyhood1.jpg',
          '/images/greyhood2.jpg',
          '/images/greyhood3.jpg',
         ]
      },
      {
        name: "Ink Blue",
        value: "#264653",
        images: [
          '/images/bluehood1.jpg',
          '/images/bluehood2.jpg',
          '/images/bluehood3.jpg',
        ],
      },
    ],
    collections: ["streetwear-jackets"],
    category: "Hooded Jacket",
    gender: "unisex",
    description: "Bold streetwear hooded jacket featuring graffiti-style prints and a relaxed fit.",
    features: ["All-over print", "Drawstring hood", "Front kangaroo pocket", "Adjustable cuffs"],
    materials: ["Cotton-poly blend", "Brushed fleece interior"],
  },
  {
    id: "cropped-varsity-jacket",
    name: "Cropped Varsity Jacket",
    type: "Varsity Jacket",
    price: 140,
    compareAtPrice: 160,
    rating: 4.3,
    reviewCount: 70,
    onSale: false,
    newArrival: true,
    bestSeller: true,
    sizes: ["XS", "S", "M", "L"],
    colors: [
      {
        name: "Burgundy & White",
        value: "#800020",
        images: [
         '/images/varsity3 (1).jpg',
          '/images/varsity3.jpg',
          '/images/varsity2.jpg',
        ],
      },
      {
        name: "Navy & Tan",
        value: "#000080",
        images: [
          '/images/burvarsity1.jpg',
          '/images/burvarsity2.jpg',
          '/images/burvarsity3.jpg',
        ],
      },
    ],
    collections: ["streetwear-jackets"],
    category: "Varsity",
    gender: "women",
    description: "Modern cropped varsity jacket with bold color blocks and contrast sleeves, adding flair to casual looks.",
    features: ["Cropped cut", "Snap buttons", "Embroidered patches", "Ribbed collar and cuffs"],
    materials: ["Wool blend body", "Faux leather sleeves", "Polyester lining"],
  },
  {
    id: "nylon-tech-anorak",
    name: "Nylon Tech Anorak",
    type: "Anorak",
    price: 155,
    compareAtPrice: 175,
    rating: 4.2,
    reviewCount: 55,
    onSale: false,
    newArrival: true,
    bestSeller: false,
    sizes: ["M", "L", "XL"],
    colors: [
      {
        name: "Electric Orange",
        value: "#FF5E00",
        images: [
          '/images/orange1.jpg',
          '/images/orange2.jpg',
          '/images/orange3.jpg',
        ],
      },
      
    ],
    collections: ["streetwear-jackets"],
    category: "Anorak",
    gender: "unisex",
    description: "Functional and stylish anorak with a pullover design, oversized utility pocket, and modern streetwear flair.",
    features: ["Half-zip front", "Kangaroo pouch", "Elastic cuffs", "Ventilation eyelets"],
    materials: ["100% Nylon", "Mesh lining"],
  },
];

export const travellight: Product[] = [
  {
    id: "packable-rain-jacket",
    name: "Packable Rain Jacket",
    type: "Rain Jacket",
    price: 95,
    compareAtPrice: 110,
    rating: 4.3,
    reviewCount: 65,
    onSale: true,
    newArrival: false,
    bestSeller: true,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      {
        name: "Sky Blue",
        value: "#87CEEB",
        images: [
          '/images/raincoatblue1.jpg',
          '/images/raincoatblue2.jpg',
         '/images/raincoatblue3.jpg',
        ],
      },
      {
        name: "Midnight Black",
        value: "#191970",
        images: [
          '/images/raincoatblack1.jpg',
          '/images/raincoatblack2.jpg',
          '/images/raincoatblack3.jpg',
        ],
      },
    ],
    collections: ["travellight"],
    category: "Rain Jacket",
    gender: "unisex",
    description: "Ultralight waterproof jacket that packs into its own pocket—perfect for unexpected weather on the go.",
    features: ["Packable design", "Waterproof shell", "Adjustable hood", "Taped seams"],
    materials: ["Ripstop Nylon", "Waterproof PU coating"],
  },
  {
    id: "ultralight-down-jacket",
    name: "Ultralight Down Jacket",
    type: "Down Jacket",
    price: 165,
    compareAtPrice: 190,
    rating: 4.5,
    reviewCount: 80,
    onSale: false,
    newArrival: true,
    bestSeller: false,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      {
        name: "Stone Grey",
        value: "#708090",
        images: [
          '/images/stonegrey1.jpg',
          '/images/stonegrey2.jpg',
          '/images/stonegrey3.jpg',
        ],
      },
      {
        name: "Wine Red",
        value: "#722F37",
        images: [
          '/images/winered1.jpg',
          '/images/winered2.jpg',
          '/images/winered3.jpg',
          
          
        ],
      },
    ],
    collections: ["travellight"],
    category: "Puffer",
    gender: "women",
    description: "Warm yet ultralight down jacket, compressible into a small pouch—ideal for travel layering.",
    features: ["800-fill down", "Windproof", "Zippered pockets", "Packs into pouch"],
    materials: ["Nylon shell", "Goose down fill", "Polyester lining"],
  },
  {
    id: "convertible-travel-jacket",
    name: "Convertible Travel Jacket",
    type: "Travel Jacket",
    price: 180,
    compareAtPrice: 210,
    rating: 4.6,
    reviewCount: 70,
    onSale: false,
    newArrival: false,
    bestSeller: true,
    sizes: ["M", "L", "XL"],
    colors: [
      {
        name: "Olive Drab",
        value: "#6B8E23",
        images: [
          '/images/olivewomen1.jpg',
          '/images/olivewomen2.jpg',
          '/images/olivewomen3.jpg',
        ],
      },
      
    ],
    collections: ["travellight"],
    category: "Convertible",
    gender: "women",
    description: "Multi-functional travel jacket with zip-off sleeves and hidden compartments for convenience on the move.",
    features: ["Zip-off sleeves", "Hidden passport pocket", "Ventilated back", "Convertible to vest"],
    materials: ["Recycled Polyester", "Nylon mesh panels"],
  },
  {
    id: "airflow-travel-vest",
    name: "Airflow Travel Vest",
    type: "Vest",
    price: 110,
    compareAtPrice: 125,
    rating: 4.0,
    reviewCount: 40,
    onSale: true,
    newArrival: true,
    bestSeller: false,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      {
        name: "Khaki",
        value: "#F0E68C",
        images: [
          '/images/khaki1.jpg',
          '/images/khaki2.jpg',
          '/images/khaki3.jpg',
        ],
      },
      {
        name: "Graphite",
        value: "#2F4F4F",
        images: [
          '/images/graphite1.jpg',
          '/images/graphite2.jpg',
          '/images/graphite3.jpg',
        ],
      },
    ],
    collections: ["travellight"],
    category: "Vest",
    gender: "unisex",
    description: "Breathable and lightweight travel vest designed for maximum functionality and comfort.",
    features: ["Multiple zip pockets", "Ventilated mesh panels", "Adjustable hem", "Water-resistant"],
    materials: ["Polyester mesh", "Lightweight nylon"],
  },
  {
    id: "lightweight-shell-jacket",
    name: "Lightweight Shell Jacket",
    type: "Shell Jacket",
    price: 125,
    compareAtPrice: 145,
    rating: 4.2,
    reviewCount: 50,
    onSale: false,
    newArrival: true,
    bestSeller: false,
    sizes: ["M", "L", "XL", "XXL"],
    colors: [
      {
        name: "Sandstone",
        value: "#DEB887",
        images: [
          '/images/sandstone1.jpg',
          '/images/sandstone2.jpg',
          '/images/sandstone3.jpg',
        ],
      },
      {
        name: "Ash Grey",
        value: "#B2BEB5",
        images: [
          '/images/ashgray1.jpg',
          '/images/ashgray2.jpg',
          '/images/ashgray3.jpg',
        ],
      },
    ],
    collections: ["travellight"],
    category: "Shell",
    gender: "women",
    description: "Minimalist windproof shell jacket built for quick movement and easy packing in travel bags.",
    features: ["Wind-resistant", "Quick-dry fabric", "Compact fold design", "Reflective trim"],
    materials: ["Polyester shell", "DWR coating"],
  },
];

export const monsoonReady: Product[] = [
  {
    id: "waterproof-poncho",
    name: "Waterproof Poncho",
    type: "Poncho",
    price: 50,
    compareAtPrice: 65,
    rating: 4.1,
    reviewCount: 90,
    onSale: true,
    newArrival: false,
    bestSeller: true,
    sizes: ["One Size"],
    colors: [
      {
        name: "Bright Yellow",
        value: "#FFD700",
        images: [
          "/images/yellowponch1.jpg",
          "/images/yellowponcho2.jpg",
          "/images/yellowponcho3.jpg",
          
        ],
      },
      {
        name: "Forest Green",
        value: "#228B22",
        images: [
          "/images/greenponcho1.jpg",
          "/images/greenponcho2.jpg",
          "/images/greenponcho3.jpg",
          
        ],
      },
    ],
    collections: ["monsoonReady"],
    category: "Poncho",
    gender: "unisex",
    description: "Lightweight waterproof poncho designed for quick and easy rain protection during monsoons.",
    features: ["Waterproof fabric", "Adjustable hood", "Side snap buttons", "Packable into pouch"],
    materials: ["Polyester with waterproof coating"],
  },
  
  {
  id: "breathable-rain-jacket",
  name: "Breathable Rain Jacket",
  type: "Rain Jacket",
  price: 110,
  compareAtPrice: 130,
  rating: 4.5,
  reviewCount: 63,
  onSale: true,
  newArrival: true,
  bestSeller: false,
  sizes: ["S", "M", "L", "XL"],
  colors: [
    {
      name: "Charcoal Black",
      value: "#36454F",
      images: [
        "/images/blackrain1.jpg",
        "/images/blackrain2.jpg",
        "/images/blackrain3.jpg",
        
      ],
    },
  ],
  collections: ["monsoonReady"],
  category: "Jackets",
  gender: "unisex",
  description: "A breathable and fully waterproof jacket designed to handle intense monsoon rains while keeping you cool and dry.",
  features: [
    "Waterproof zippers",
    "Mesh-lined ventilation",
    "Adjustable storm hood",
    "Lightweight and packable",
    "Reflective detailing for visibility"
  ],
  materials: ["Nylon outer shell", "Breathable waterproof membrane"]
},

  {
    id: "quick-dry-umbrella-jacket",
    name: "Quick Dry Umbrella Jacket",
    type: "Umbrella Jacket",
    price: 110,
    compareAtPrice: 130,
    rating: 4.5,
    reviewCount: 80,
    onSale: false,
    newArrival: true,
    bestSeller: true,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      {
        name: "Ocean Blue",
        value: "#0077BE",
        images: [
          "/images/bluerain1.jpg",
          "/images/bluerain2.jpg",
          "/images/bluerain3.jpg",
          
        ],
      },
      
    ],
    collections: ["monsoonReady"],
    category: "Jacket",
    gender: "unisex",
    description: "Innovative umbrella jacket with built-in canopy folds for instant rain shelter on the go.",
    features: ["Integrated umbrella", "Waterproof fabric", "Ventilated back", "Adjustable hood"],
    materials: ["Polyester", "Waterproof coating"],
  },
 
  {
  id: "stormshell-pro-jacket",
  name: "StormShell Pro Jacket",
  type: "Rain Jacket",
  price: 125,
  compareAtPrice: 150,
  rating: 4.7,
  reviewCount: 89,
  onSale: true,
  newArrival: true,
  bestSeller: true,
  sizes: ["S", "M", "L", "XL"],
  colors: [
    {
       name: "Grey",
      value: "#808080",
      images: [
        "/images/storm1.jpg",
        "/images/storm2.jpg",
        "/images/storm3.jpg"
      ],
    },
  ],
  collections: ["monsoonReady"],
  category: "Jackets",
  gender: "unisex",
  description: "A premium monsoon jacket engineered for heavy rainfall, offering full-body waterproof protection and enhanced ventilation.",
  features: [
    "3-layer waterproof fabric",
    "Dual ventilation zips",
    "Adjustable storm hood",
    "Reinforced seams",
    "Packable into side pocket"
  ],
  materials: ["Polyester shell", "PU laminate", "Nylon lining"]
},

  {
  id: "ecodry-trail-jacket",
  name: "EcoDry Trail Jacket",
  type: "Rain Jacket",
  price: 99,
  compareAtPrice: 120,
  rating: 4.5,
  reviewCount: 57,
  onSale: false,
  newArrival: true,
  bestSeller: false,
  sizes: ["M", "L", "XL", "XXL"],
  colors: [
    {
      name: "Forest Green",
      value: "#228B22",
      images: [
        "/images/greeneco1.jpg",
        "/images/greeneco2.jpg",
        "/images/greeneco3.jpg",
       
      ],
    },
  ],
  collections: ["monsoonReady"],
  category: "Jackets",
  gender: "unisex",
  description: "Sustainably made lightweight rain jacket designed for eco-conscious explorers tackling the monsoon in comfort.",
  features: [
    "Eco-friendly waterproof fabric",
    "Breathable mesh lining",
    "Snap-button storm flap",
    "Adjustable cuffs",
    "Recycled zipper pulls"
  ],
  materials: ["Recycled polyester", "Mesh inner lining"]
}

];

export const layerupLuxe: Product[] = [
  {
    id: "cashmere-blend-coat",
    name: "Cashmere Blend Coat",
    type: "Overcoat",
    price: 320,
    compareAtPrice: 380,
    rating: 4.7,
    reviewCount: 120,
    onSale: false,
    newArrival: true,
    bestSeller: true,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      {
        name: "Charcoal Grey",
        value: "#4B4B4B",
        images: [
          '/images/greycashmere1.jpg',
          '/images/greycashmere2.jpg',
          '/images/greycashmere3.jpg',
        ],
      },
      {
        name: "Camel Brown",
        value: "#C19A6B",
        images: [
          "/images/browncashmere1.jpg",
          "/images/browncashmere2.jpg",
          "/images/browncashmere3.jpg",
          
        ],
      },
    ],
    collections: ["layerupLuxe"],
    category: "Overcoat",
    gender: "unisex",
    description: "Luxurious cashmere blend overcoat designed for elegant layering during chilly days.",
    features: ["Soft cashmere blend", "Tailored fit", "Side pockets", "Silk lining"],
    materials: ["70% Cashmere", "30% Wool", "Silk lining"],
  },
  {
    id: "wool-blend-blazer",
    name: "Wool Blend Blazer",
    type: "Blazer",
    price: 250,
    compareAtPrice: 295,
    rating: 4.5,
    reviewCount: 90,
    onSale: true,
    newArrival: false,
    bestSeller: true,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      {
        name: "Navy Blue",
        value: "#1A237E",
        images: [
          "/images/bluecoat1.jpg",
          "/images/bluecoat2.jpg",
          "/images/bluecoat3.jpg",
          
        ],
      },
      
    ],
    collections: ["layerupLuxe"],
    category: "Blazer",
    gender: "men",
    description: "Refined wool blend blazer perfect for formal and semi-formal occasions with a modern cut.",
    features: ["Wool blend", "Slim fit", "Notched lapel", "Button closure"],
    materials: ["80% Wool", "20% Polyester"],
  },
  {
    id: "silk-lined-trench-coat",
    name: "Silk Lined Trench Coat",
    type: "Trench Coat",
    price: 380,
    compareAtPrice: 420,
    rating: 4.8,
    reviewCount: 110,
    onSale: false,
    newArrival: true,
    bestSeller: false,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      {
        name: "Classic Beige",
        value: "#F5F5DC",
        images: [
          "/images/beigetrench1.jpg",
          "/images/beigetrench2.jpg",
          "/images/beigetrench3.jpg",
          
        ],
      },
      
    ],
    collections: ["layerupLuxe"],
    category: "Trench Coat",
    gender: "unisex",
    description: "Elegant trench coat with smooth silk lining, designed for a luxurious layered look.",
    features: ["Silk lining", "Water-resistant fabric", "Belted waist", "Double-breasted"],
    materials: ["Polyester", "Silk lining"],
  },
  {
    id: "quilted-down-vest",
    name: "Quilted Down Vest",
    type: "Vest",
    price: 180,
    compareAtPrice: 210,
    rating: 4.4,
    reviewCount: 75,
    onSale: true,
    newArrival: false,
    bestSeller: true,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      {
        name: "Olive Green",
        value: "#556B2F",
        images: [
          "/images/olivevest1.jpg",
          "/images/olivevest2.jpg",
          "/images/olivevest3.jpg",
          
        ],
      },
      {
        name: "Steel Grey",
        value: "#708090",
        images: [
          "/images/greyvest1.jpg",
          "/images/greyvest2.jpg",
          "/images/greyvest3.jpg",
        ],
      },
    ],
    collections: ["layerupLuxe"],
    category: "Vest",
    gender: "men",
    description: "Warm and lightweight quilted down vest for versatile layering on chilly days.",
    features: ["Down fill", "Zipper closure", "Stand collar", "Multiple pockets"],
    materials: ["Nylon shell", "Goose down"],
  },
  {
    id: "faux-fur-collar-coat",
    name: "Faux Fur Collar Coat",
    type: "Coat",
    price: 270,
    compareAtPrice: 310,
    rating: 4.6,
    reviewCount: 85,
    onSale: false,
    newArrival: true,
    bestSeller: false,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      {
        name: "Cream White",
        value: "#FFFDD0",
        images: [
          "/images/creamfur1.jpg",
          "/images/creamfur2.jpg",
          "/images/creamfur3.jpg",
          
        ],
      },
      {
        name: "Chocolate Brown",
        value: "#5D3A1A",
        images: [
          "/images/brownfur1.jpg",
          "/images/brownfur1.jpg",
          "/images/brownfur1.jpg",
          
        ],
      },
    ],
    collections: ["layerupLuxe"],
    category: "Coat",
    gender: "women",
    description: "Stylish coat with soft faux fur collar for added warmth and a chic finish.",
    features: ["Faux fur collar", "Button closure", "Tailored silhouette", "Side pockets"],
    materials: ["Polyester", "Faux fur"],
  },
];


export const collections = [
  {
    id: 'winter-essentials',
    name: 'Winter Essentials',
    description: 'Our premium collection of insulated jackets designed to keep you warm in the coldest conditions.',
    image: 'https://images.pexels.com/photos/6770028/pexels-photo-6770028.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    id: 'streetwear',
    name: 'Streetwear Jackets',
    description: 'Urban-inspired designs combining style and functionality for the modern wardrobe.',
    image: 'https://images.pexels.com/photos/1220757/pexels-photo-1220757.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    id: 'travel-light',
    name: 'Travel Light',
    description: 'Packable, lightweight jackets perfect for travel and transitional weather.',
    image: 'https://images.pexels.com/photos/3812944/pexels-photo-3812944.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    id: 'monsoon-ready',
    name: 'Monsoon Ready',
    description: 'Waterproof jackets and raincoats designed to keep you dry in wet conditions.',
    image: 'https://images.pexels.com/photos/6775268/pexels-photo-6775268.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  },
  {
    id: 'layerup-luxe',
    name: 'LayerUp Luxe',
    description: 'Our premium range featuring high-end materials and exceptional craftsmanship.',
    image: 'https://images.pexels.com/photos/7438101/pexels-photo-7438101.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
  }
];

// export const products: Product[] = [
//   ...winterEssentials,
//   // ...streetwearJackets,
//   // ...travelLight,
//   // ...monsoonReady,
//   // ...layerupLuxe,
// ];

export const getProductsByCollection = (collectionId: string): Product[] => {
  return products.filter(product => product.collections.includes(collectionId));
};

export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};

export const getRelatedProducts = (product: Product, limit = 4): Product[] => {
  return products
    .filter(p => 
      (p.id !== product.id) && 
      (p.collections.some(c => product.collections.includes(c)) || 
       p.category === product.category || 
       p.gender === product.gender)
    )
    .slice(0, limit);
};