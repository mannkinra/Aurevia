// YatraGuide Bathinda - Central Local Data Store
(function() {
  const data = {
    "city": {
      "name": "Bathinda",
      "punjabiName": "ਬਠਿੰਡਾ",
      "tagline": "The Historic Heart of Malwa & City of Lakes",
      "state": "Punjab, India",
      "coordinates": [30.2110, 74.9455],
      "weather": {
        "temp": "26°C",
        "condition": "Pleasant & Clear",
        "bestSeason": "October to March",
        "idealStay": "2 to 3 Days"
      },
      "stats": {
        "heritageSites": "12+",
        "parksAndLakes": "8+",
        "curatedEateries": "35+",
        "annualVisitors": "250K+"
      }
    },
    "destinations": [
      {
        "id": "qila-mubarak",
        "name": "Qila Mubarak (Bathinda Fort)",
        "punjabiName": "ਕਿਲ੍ਹਾ ਮੁਬਾਰਕ",
        "type": "destination",
        "category": "Historical",
        "tagline": "India's Oldest Surviving Fort & Razia Sultana's Fortress",
        "description": "Dating back to the 6th century CE (with Kushana-era origins and later rebuilt by King Dab), Qila Mubarak is a colossal monument constructed with ancient kiln-baked bricks. Standing 118 feet high, it is famed as the fortress where Razia Sultana, the first female ruler of the Delhi Sultanate, was imprisoned in 1240 CE. Guru Gobind Singh Ji and Guru Nanak Dev Ji also visited this hallowed sanctuary.",
        "image": "assets/images/qila_mubarak.jpg",
        "rating": 4.8,
        "reviewsCount": 428,
        "budget": 0,
        "budgetLevel": "Free",
        "priceRange": "Free Entry",
        "duration": "2 - 2.5 Hours",
        "bestTime": "October to March, 3:30 PM - 6:00 PM",
        "timings": "9:00 AM – 6:00 PM (Daily)",
        "entryFee": "Free (ASI Monument)",
        "location": "Near Railway Station, Old Bathinda City",
        "coordinates": [30.2118, 74.9452],
        "popular": true,
        "highlights": [
          "Soaring 118-foot ancient brick ramparts dating back 1,400+ years",
          "Historic tower where Empress Razia Sultana was held captive by Malik Altunia",
          "Sacred Gurudwara Sahib inside the royal courtyard commemorating the visit of the 10th Sikh Guru",
          "Serene green manicured gardens offering panoramic city skyline views"
        ],
        "audioNarration": "Welcome to Qila Mubarak, Bathinda. You are standing before one of the oldest surviving forts in India. Built over 14 centuries ago with distinctive flat kiln-fired bricks, this fortress witnessed pivotal chapters of Indian history. In the year 1240, Empress Razia Sultana was imprisoned within these very battlements before her dramatic escape. Walk along the tranquil courtyard and absorb the deep heritage of Malwa.",
        "nearbyFoodIds": ["bansal-sweets", "amrik-dhaba", "dhobi-bazaar-street-food"],
        "recommendedClothing": "Comfortable walking shoes, sunglasses, modest attire for Gurudwara area",
        "howToReach": "1.2 km from Bathinda Junction Railway Station. Readily accessible via E-Rickshaw (₹20-₹40) or local auto.",
        "tags": ["Razia Sultana", "Historical Fort", "Ancient Architecture", "Guru Gobind Singh", "Free Entry", "Heritage Walk"],
        "userReviews": [
          {
            "author": "Harpreet Singh",
            "rating": 5,
            "date": "2 weeks ago",
            "comment": "Incredible slice of history in the middle of Bathinda! The massive brick walls and peaceful Gurudwara inside make it a must-visit."
          },
          {
            "author": "Aanya Sharma",
            "rating": 5,
            "date": "1 month ago",
            "comment": "The view from the top of the ramparts at sunset is breathtaking. Highly recommend bringing your camera!"
          }
        ]
      },
      {
        "id": "bathinda-lake",
        "name": "Bathinda Thermal Lakes & Promenade",
        "punjabiName": "ਬਠਿੰਡਾ ਝੀਲਾਂ",
        "type": "destination",
        "category": "Parks & Lakes",
        "tagline": "Tranquil Waterways, Sunset Promenades & Speed Boating",
        "description": "Surrounding the iconic Guru Gobind Singh Super Thermal Plant, the Bathinda Lakes (Lake 1, 2, and 3) form a scenic blue oasis. The waterfront features an expansive paved walking promenade lined with warm street lamps, lush lawns, paddle boats, speedboats, and evening musical fountain shows. It is the premier social and sunset gathering hub of the city.",
        "image": "assets/images/hero_bathinda_lake.jpg",
        "rating": 4.7,
        "reviewsCount": 512,
        "budget": 50,
        "budgetLevel": "₹",
        "priceRange": "₹20 - ₹150 (Boating)",
        "duration": "2 - 3 Hours",
        "bestTime": "5:00 PM – 8:00 PM (Golden hour & evening breeze)",
        "timings": "5:00 AM – 9:30 PM (Daily)",
        "entryFee": "Free promenade access (Boating: ₹50 - ₹150)",
        "location": "Thermal Colony, Goniana Road, Bathinda",
        "coordinates": [30.2312, 74.9350],
        "popular": true,
        "highlights": [
          "Scenic 3.5 km paved shoreline walkway with cooling water breeze",
          "Exciting speedboat rides, water scooters, and 4-seater family paddle boats",
          "Captivating twilight reflections with the iconic thermal plant architecture",
          "Vibrant lakeside open-air food kiosks serving spicy chaat, sweet corn, and chai"
        ],
        "audioNarration": "You are at the Bathinda Lakes, the city's favourite leisure promenade. As the golden sun dips across the vast reservoir, the illuminated skyline reflects across the tranquil waters. Whether you embark on an energetic motorboat ride or relax with a warm cup of Malwa chai, this waterfront captures the lively spirit of modern Bathinda.",
        "nearbyFoodIds": ["lake-view-cafe", "dhobi-bazaar-street-food"],
        "recommendedClothing": "Casual evening wear, light jacket during winter months",
        "howToReach": "4 km from city center. Readily reached by auto (₹60) or private cab.",
        "tags": ["Boating", "Sunset", "Promenade", "Lakeside", "Family Picnic", "Water Sports"],
        "userReviews": [
          {
            "author": "Karanveer Gill",
            "rating": 5,
            "date": "3 days ago",
            "comment": "The sunset here with the cool breeze is pure bliss. Boating was very well managed and cheap!"
          },
          {
            "author": "Pooja Verma",
            "rating": 4,
            "date": "3 weeks ago",
            "comment": "Loved the evening vibe. Great lighting and peaceful walking track."
          }
        ]
      },
      {
        "id": "rose-garden",
        "name": "Bathinda Rose Garden",
        "punjabiName": "ਰੋਜ਼ ਗਾਰਡਨ ਬਠਿੰਡਾ",
        "type": "destination",
        "category": "Parks & Lakes",
        "tagline": "40 Acres of Blooming Floral Tapestry & Tranquility",
        "description": "Spanning over 40 verdant acres, the Bathinda Rose Garden is one of North India's largest floral parks. Boasting more than 100 distinct cultivars of roses alongside ornamental fountains, winding jogging tracks, gazebos, and kid's amusement zones, it is a botanical sanctuary for nature lovers, joggers, and families.",
        "image": "assets/images/rose_garden.jpg",
        "rating": 4.6,
        "reviewsCount": 389,
        "budget": 0,
        "budgetLevel": "Free",
        "priceRange": "Free Entry",
        "duration": "1.5 - 2 Hours",
        "bestTime": "Morning (6:30 AM - 9:00 AM) or Afternoon (4:00 PM - 6:30 PM)",
        "timings": "6:00 AM – 8:30 PM (Daily)",
        "entryFee": "Free Entry",
        "location": "Near Thermal Colony, GT Road, Bathinda",
        "coordinates": [30.2225, 74.9570],
        "popular": true,
        "highlights": [
          "Over 100 varieties of rare and fragrant roses in vibrant beds",
          "Expansive paved walking tracks surrounded by evergreen canopy",
          "Children's play park with mini swings and open lawn fields",
          "Picturesque canopied gazebos ideal for photography"
        ],
        "audioNarration": "Welcome to the Bathinda Rose Garden. Strolling through these forty acres of manicured flora, you will discover countless varieties of roses blooming in shades of crimson, blush pink, and vibrant amber. Breathe in the fragrant floral air as you enjoy one of Punjab's most relaxing green retreats.",
        "nearbyFoodIds": ["urban-cafe", "amrik-dhaba"],
        "recommendedClothing": "Walking footwear, hat or sun protection during daytime",
        "howToReach": "Located along the main GT Road, 3.5 km from the Railway Station.",
        "tags": ["Floral Garden", "Botanical", "Morning Walk", "Photography", "Free Entry", "Picnic"],
        "userReviews": [
          {
            "author": "Simran Kaur",
            "rating": 5,
            "date": "1 week ago",
            "comment": "During winter season the roses look breathtaking! Very clean and peaceful."
          }
        ]
      },
      {
        "id": "chetak-park",
        "name": "Chetak Park & Water Canal",
        "punjabiName": "ਚੇਤਕ ਪਾਰਕ",
        "type": "destination",
        "category": "Parks & Lakes",
        "tagline": "Lush Cantonment Oasis with Flowing Canals & Paddle Boats",
        "description": "Nestled inside the serene Bathinda Military Cantonment, Chetak Park is renowned for its immaculate lawns, towering shade banyan trees, and a winding fresh water canal where visitors can enjoy leisurely pedal boating. It is widely praised for its pristine cleanliness, tranquil ambiance, and secure family environment.",
        "image": "assets/images/chetak_park.jpg",
        "rating": 4.7,
        "reviewsCount": 310,
        "budget": 20,
        "budgetLevel": "₹",
        "priceRange": "₹20 (Entry) + ₹50 (Boating)",
        "duration": "2 - 3 Hours",
        "bestTime": "Weekends & Evenings 3:30 PM - 7:00 PM",
        "timings": "9:00 AM – 7:30 PM (Daily)",
        "entryFee": "₹20 per adult, ₹10 per child",
        "location": "Bathinda Cantonment Area, Bathinda",
        "coordinates": [30.1850, 74.9650],
        "popular": true,
        "highlights": [
          "Sparkling clean freshwater canal with fun yellow paddle boats",
          "Superbly maintained military cantonment gardens and flowering borders",
          "Ample grassy picnic spots shaded under huge heritage banyan trees",
          "Safe, secure, and serene environment away from city traffic"
        ],
        "audioNarration": "Step into Chetak Park, a tranquil jewel in the Bathinda Cantonment. Surrounded by lush emerald lawns and shaded groves, the centerpiece canal invites you for a relaxing boat ride. Listen to the gentle lapping of water and songbirds in this pristine natural retreat.",
        "nearbyFoodIds": ["amrik-dhaba"],
        "recommendedClothing": "Smart casuals, comfortable footwear",
        "howToReach": "6 km from city center. Auto/cabs available with cantonment security check (Carry photo ID).",
        "tags": ["Canal Boating", "Military Cantonment", "Picnic", "Nature", "Greenery"],
        "userReviews": [
          {
            "author": "Gurpreet Sandhu",
            "rating": 5,
            "date": "2 weeks ago",
            "comment": "By far the cleanest and best maintained park in Bathinda. Boating along the canal was lovely for the kids."
          }
        ]
      },
      {
        "id": "damdama-sahib",
        "name": "Takht Sri Damdama Sahib",
        "punjabiName": "ਤਖ਼ਤ ਸ੍ਰੀ ਦਮਦਮਾ ਸਾਹਿਬ",
        "type": "destination",
        "category": "Religious",
        "tagline": "The 5th Holy Takht of Sikhism & Seat of Temporal Authority",
        "description": "Located at Talwandi Sabo just 28 km from Bathinda, Takht Sri Damdama Sahib is one of the Five Sacred Takhts of Sikhism. It is here in 1705 that the Tenth Sikh Guru, Sri Guru Gobind Singh Ji, rested after epic battles and compiled the definitive and complete edition of Sri Guru Granth Sahib Ji with Bhai Mani Singh Ji. The gleaming white marble complex and holy sarovar inspire profound peace.",
        "image": "assets/images/damdama_sahib.jpg",
        "rating": 4.9,
        "reviewsCount": 780,
        "budget": 0,
        "budgetLevel": "Free",
        "priceRange": "Free (Langar & Seva)",
        "duration": "3 - 4 Hours (Half Day Trip)",
        "bestTime": "Early morning or late afternoon (Open 24 hrs)",
        "timings": "Open 24 Hours",
        "entryFee": "Free (24/7 Community Kitchen / Guru Ka Langar)",
        "location": "Talwandi Sabo, Bathinda District (28 km from city)",
        "coordinates": [29.9860, 75.0780],
        "popular": true,
        "highlights": [
          "One of the Five Takhts (Sacred High Seats of Sikh Authority)",
          "The birthplace of the complete Adi Granth Sahib compiled by Guru Gobind Singh Ji",
          "Majestic golden dome architecture and sacred Sarovar for holy dip",
          "24/7 Guru Ka Langar serving hot, sanctified organic meals to all visitors regardless of faith"
        ],
        "audioNarration": "Waheguru Ji Ka Khalsa, Waheguru Ji Ki Fateh. You are at Takht Sri Damdama Sahib in Talwandi Sabo, revered as Guru Ki Kashi—the center of spiritual learning. Here, Guru Gobind Singh Ji spent nearly a year dictating the full sacred scripture of Sri Guru Granth Sahib. Feel the divine calm as you partake in community Langar and walk around the holy sarovar.",
        "nearbyFoodIds": ["bansal-sweets"],
        "recommendedClothing": "Head covering mandatory (scarves available at entry), modest full-length clothing, shoes removed outside",
        "howToReach": "28 km south of Bathinda city. Direct buses and private taxis run every 15 minutes (approx 35-min drive).",
        "tags": ["5th Takht", "Sikh Heritage", "Guru Gobind Singh", "Langar", "Spiritual", "Sarovar"],
        "userReviews": [
          {
            "author": "Jaswinder Brar",
            "rating": 5,
            "date": "1 month ago",
            "comment": "A deeply moving and spiritual atmosphere. The Langar prasad was heavenly. Must visit when in Bathinda district."
          }
        ]
      },
      {
        "id": "bir-talab-zoo",
        "name": "Bir Talab Zoo & Deer Safari",
        "punjabiName": "ਬੀੜ ਤਲਾਬ ਚਿੜੀਆਘਰ",
        "type": "destination",
        "category": "Nature",
        "tagline": "Woodland Eco-Park, Blackbuck Enclosure & Aviary",
        "description": "Spread over 160 acres of protected woodland, Bir Talab Zoo is an eco-tourism hotspot housing spotted deer, blackbucks, sambar deer, nilgai, leopards, colorful avian birds, and lush plant nurseries. It offers shaded walking trails, open safari viewing, and a dedicated kids play arena.",
        "image": "assets/images/bir_talab_zoo.jpg",
        "rating": 4.4,
        "reviewsCount": 260,
        "budget": 25,
        "budgetLevel": "₹",
        "priceRange": "₹20 - ₹50",
        "duration": "2 - 3 Hours",
        "bestTime": "Morning (9:30 AM - 12:00 PM)",
        "timings": "9:00 AM – 5:00 PM (Closed Mondays)",
        "entryFee": "₹20 Adults, ₹10 Children",
        "location": "Bir Talab Road, 6 km from Bathinda City",
        "coordinates": [30.1520, 74.9820],
        "popular": false,
        "highlights": [
          "160-acre green woodland forest environment",
          "Active Blackbuck and Spotted Deer wildlife breeding enclosures",
          "Large walk-through aviary with exotic regional birds",
          "Quiet nature tracks for photography and botanical study"
        ],
        "audioNarration": "Bir Talab Zoo offers a peaceful escape into Malwa's indigenous wildlife. Established in 1978, this protected forest sanctuary provides a safe habitat for the endangered Blackbuck—the state animal of Punjab—alongside diverse native fauna.",
        "nearbyFoodIds": ["amrik-dhaba"],
        "recommendedClothing": "Walking shoes, sunscreen, insect repellent",
        "howToReach": "6 km from Bathinda bus stand. Taxis and autos easily available.",
        "tags": ["Wildlife", "Zoo", "Blackbucks", "Eco Tourism", "Bird Watching", "Kids Friendly"],
        "userReviews": [
          {
            "author": "Manpreet Singh",
            "rating": 4,
            "date": "2 months ago",
            "comment": "Great spot for kids to see deer and birds in natural surroundings. Very peaceful forest setting."
          }
        ]
      },
      {
        "id": "mittal-mall-bazaar",
        "name": "Mittal City Mall & Dhobi Bazaar",
        "punjabiName": "ਮਿੱਤਲ ਸਿਟੀ ਮਾਲ ਅਤੇ ਧੋਬੀ ਬਾਜ਼ਾਰ",
        "type": "destination",
        "category": "Shopping",
        "tagline": "Modern High-Street Retailing & Traditional Punjabi Phulkari",
        "description": "Experience the vibrant contrasting retail culture of Bathinda. Mittal City Mall offers an 8-screen multiplex, international fashion brands, and gaming zones, while the adjacent historic Dhobi Bazaar and Gol Diggi market are famous across Punjab for hand-embroidered Phulkari dupattas, genuine leather Punjabi Juttis, and wedding trousseau.",
        "image": "assets/images/mittal_mall_bazaar.jpg",
        "rating": 4.6,
        "reviewsCount": 440,
        "budget": 200,
        "budgetLevel": "₹₹",
        "priceRange": "₹100 - ₹2,000+",
        "duration": "2 - 3 Hours",
        "bestTime": "Evening 4:30 PM - 9:00 PM",
        "timings": "10:30 AM – 10:00 PM (Daily)",
        "entryFee": "Free Entry",
        "location": "Goniana Road & Dhobi Bazaar, Bathinda",
        "coordinates": [30.2070, 74.9510],
        "popular": true,
        "highlights": [
          "Authentic Phulkari dupattas & suit fabrics directly from local weavers",
          "Handcrafted Bathinda and Muktsar leather Punjabi Juttis",
          "Modern shopping, food court, and multiplex at Mittal Mall",
          "Famous Gol Diggi street food alley right next to the bazaar"
        ],
        "audioNarration": "Welcome to the bustling heart of Bathinda shopping. In Dhobi Bazaar, the vivid colors of silk threads come alive in authentic Phulkari embroidery—a centuries-old handicraft tradition of Punjab. Step across to Mittal City Mall for contemporary entertainment, creating the perfect blend of tradition and modernity.",
        "nearbyFoodIds": ["dhobi-bazaar-street-food", "bansal-sweets", "urban-cafe"],
        "recommendedClothing": "Comfortable clothes for shopping & browsing",
        "howToReach": "Central Bathinda, 1 km from Railway station.",
        "tags": ["Shopping", "Phulkari", "Punjabi Jutti", "Mall", "Cinema", "Souvenirs"],
        "userReviews": [
          {
            "author": "Navneet Sidhu",
            "rating": 5,
            "date": "1 week ago",
            "comment": "Dhobi bazaar is the best place in Malwa to buy authentic Phulkaris and Juttis at great prices! Don't miss Gol Diggi chaat."
          }
        ]
      }
    ],
    "eateries": [
      {
        "id": "amrik-dhaba",
        "name": "Amrik Vaishno Dhaba",
        "punjabiName": "ਅਮਰੀਕ ਵੈਸ਼ਨੋ ਢਾਬਾ",
        "type": "eatery",
        "category": "Dhaba & Punjabi Feast",
        "tagline": "Legendary Malwa Dal Makhani & Makhan Tandoori Rotis",
        "description": "Serving hearty Punjabi meals for over 45 years, Amrik Dhaba is celebrated for its slow-cooked Dal Makhani simmered overnight, rich Shahi Paneer, smoky Tandoori Rotis topped with fresh white churned butter, and signature mixed pickles.",
        "image": "assets/images/punjabi_dhaba.jpg",
        "rating": 4.8,
        "reviewsCount": 612,
        "budget": 200,
        "budgetLevel": "₹₹",
        "priceRange": "₹150 - ₹350 per person",
        "duration": "1 Hour",
        "bestTime": "Lunch (12:30 PM - 3:30 PM) or Dinner (7:30 PM - 11:00 PM)",
        "timings": "11:00 AM – 11:30 PM (Daily)",
        "entryFee": "Pay per dish",
        "location": "Near Railway Crossing, GT Road, Bathinda",
        "coordinates": [30.2130, 74.9460],
        "popular": true,
        "highlights": [
          "Slow-cooked Dal Makhani with homemade white butter (Makhan)",
          "Fresh Paneer Bhurji and Palak Paneer",
          "Crispy hot Tandoori Roti straight from clay ovens",
          "Tall brass tumblers of thick sweet Punjabi Lassi"
        ],
        "audioNarration": "Amrik Vaishno Dhaba is an institution of Malwa hospitality. Here, food is prepared with generous dollops of pure desi ghee and fresh butter, carrying on the authentic rustic flavours of Punjab.",
        "nearbyFoodIds": ["bansal-sweets"],
        "recommendedClothing": "Casual dining",
        "howToReach": "500m from Bathinda Railway Station.",
        "tags": ["Dal Makhani", "Pure Vegetarian", "Desi Ghee", "Lassi", "Dhaba", "Tandoori Roti"],
        "userReviews": [
          {
            "author": "Rajesh Kumar",
            "rating": 5,
            "date": "4 days ago",
            "comment": "The Dal Makhani here ruined all other dals for me! Unbelievably rich and authentic."
          }
        ]
      },
      {
        "id": "bansal-sweets",
        "name": "Bansal Sweets & Dhodha House",
        "punjabiName": "ਬੰਸਲ ਸਵੀਟਸ (ਢੋਢਾ ਸਪੈਸ਼ਲ)",
        "type": "eatery",
        "category": "Sweets & Desserts",
        "tagline": "Home of the Original Bathinda Dhodha & Malwa Pinni",
        "description": "Bathinda is famous across India for Dhodha—a rich, dense, caramelized fudge-like sweet made from sprouted wheat, milk, jaggery, and crushed dry fruits. Bansal Sweets is the legendary confectioner producing the highest grade Dhodha, Kaju Katli, Besan Pinni, and Malwa Rabri Kulfi.",
        "image": "assets/images/dhodha_sweets.jpg",
        "rating": 4.9,
        "reviewsCount": 850,
        "budget": 150,
        "budgetLevel": "₹₹",
        "priceRange": "₹100 - ₹500 (Gift boxes available)",
        "duration": "30 Mins",
        "bestTime": "All Day (10:00 AM - 9:30 PM)",
        "timings": "8:30 AM – 10:00 PM (Daily)",
        "entryFee": "Free Entry / Pay per sweet box",
        "location": "Near Post Office, Dhobi Bazaar, Bathinda",
        "coordinates": [30.2090, 74.9490],
        "popular": true,
        "highlights": [
          "Authentic Royal Bathinda Dhodha crafted in pure Desi Ghee",
          "Winter Special Pinni loaded with almonds, pistachios, and gond",
          "Creamy Matka Kulfi with saffron falooda",
          "Vacuum-sealed gift boxes for travelers"
        ],
        "audioNarration": "No journey to Bathinda is complete without tasting original Dhodha sweet from Bansal Sweets. Its distinct caramelized texture, crunchy dry fruits, and roasted malt aroma make it Punjab's most cherished souvenir.",
        "nearbyFoodIds": ["amrik-dhaba", "dhobi-bazaar-street-food"],
        "recommendedClothing": "Casual",
        "howToReach": "Inside Dhobi Bazaar, 800m from Fort.",
        "tags": ["Dhodha Sweet", "Pinni", "Rabri Kulfi", "Souvenirs", "Desi Ghee", "Dessert"],
        "userReviews": [
          {
            "author": "Deepika Manchanda",
            "rating": 5,
            "date": "1 week ago",
            "comment": "Packed 5 boxes of Dhodha to take back to Delhi! Absolutely divine taste."
          }
        ]
      },
      {
        "id": "dhobi-bazaar-street-food",
        "name": "Gol Diggi Street Food Corner",
        "punjabiName": "ਗੋਲ ਡਿੱਗੀ ਸਟ੍ਰੀਟ ਫੂਡ",
        "type": "eatery",
        "category": "Street Food",
        "tagline": "Crispy Aloo Tikki, Spicy Golgappe & Bhature",
        "description": "Gol Diggi is the undisputed street food capital of Bathinda. In the evening, the square fills with aromas of crispy desi ghee Aloo Tikki smothered in mint and tamarind chutneys, spicy stuffed Golgappe with 5 flavoured waters, and piping hot Amritsari Kulcha Chana.",
        "image": "assets/images/punjabi_dhaba.jpg",
        "rating": 4.7,
        "reviewsCount": 490,
        "budget": 80,
        "budgetLevel": "₹",
        "priceRange": "₹40 - ₹120 per person",
        "duration": "45 Mins",
        "bestTime": "Evening 4:30 PM - 9:30 PM",
        "timings": "3:00 PM – 10:30 PM (Daily)",
        "entryFee": "Pay per item",
        "location": "Gol Diggi Chowk, Dhobi Bazaar, Bathinda",
        "coordinates": [30.2100, 74.9480],
        "popular": true,
        "highlights": [
          "Crispy Golden Aloo Tikki served with spiced curd & pomegranate",
          "Fluffy Chana Bhature with pickled green chillies and onions",
          "Golgappa shots with hing, mint, and sweet jaljeera waters",
          "Warm Gulab Jamuns and Malpua in winter"
        ],
        "audioNarration": "Welcome to Gol Diggi, the pulse of Bathinda street food culture. Indulge your tastebuds with crunchy tikkis, zesty chaats, and steaming jalebis that locals have relished for generations.",
        "nearbyFoodIds": ["bansal-sweets"],
        "recommendedClothing": "Casual",
        "howToReach": "Adjacent to Dhobi Bazaar.",
        "tags": ["Street Food", "Aloo Tikki", "Golgappa", "Chana Bhatura", "Budget Food", "Gol Diggi"],
        "userReviews": [
          {
            "author": "Sunny Singla",
            "rating": 5,
            "date": "2 weeks ago",
            "comment": "The Tikki here is unmatched in crispiness and flavor. Best evening snacks in town."
          }
        ]
      },
      {
        "id": "lake-view-cafe",
        "name": "The Waterfront Bistro & Kiosks",
        "punjabiName": "ਵਾਟਰਫਰੰਟ ਬਿਸਤਰੋ",
        "type": "eatery",
        "category": "Cafe & Fast Food",
        "tagline": "Lakeside Coffee, Woodfire Pizza & Sunset Shakes",
        "description": "Overlooking the tranquil waters of Thermal Lake 3, this open-air bistro offers handcrafted coffees, thin-crust pizzas, mocktails, and quick bites with panoramic water views.",
        "image": "assets/images/hero_bathinda_lake.jpg",
        "rating": 4.5,
        "reviewsCount": 210,
        "budget": 250,
        "budgetLevel": "₹₹",
        "priceRange": "₹150 - ₹400",
        "duration": "1 Hour",
        "bestTime": "Evening 5:00 PM - 9:00 PM",
        "timings": "11:00 AM – 10:30 PM (Daily)",
        "entryFee": "Pay per order",
        "location": "Lake 3 Promenade, Goniana Road, Bathinda",
        "coordinates": [30.2315, 74.9360],
        "popular": false,
        "highlights": [
          "Direct sunset views over the water",
          "Barista coffee, milkshakes, and wood-fired pizzas",
          "Cozy outdoor seating with fairy light canopy"
        ],
        "audioNarration": "Relax at the Waterfront Bistro as the evening breeze sweeps across the lake. The perfect place for a leisurely coffee after boating.",
        "nearbyFoodIds": ["bathinda-lake"],
        "recommendedClothing": "Smart casuals",
        "howToReach": "Located directly on Lake 3 Promenade.",
        "tags": ["Lake View", "Cafe", "Coffee", "Pizza", "Sunset", "Hangout"],
        "userReviews": [
          {
            "author": "Raman Preet",
            "rating": 4,
            "date": "3 weeks ago",
            "comment": "Great coffee and pizza with a serene lake view. Very aesthetic in the evening."
          }
        ]
      },
      {
        "id": "urban-cafe",
        "name": "Urban Cafe & Rooftop Lounge",
        "punjabiName": "ਅਰਬਨ ਕੈਫੇ",
        "type": "eatery",
        "category": "Cafe & Fine Dine",
        "tagline": "Contemporary Dining, Continental & Punjabi Fusion",
        "description": "A stylish, upscale dining space featuring modern interiors, live acoustic weekend nights, artisan pastas, sizzlers, mocktails, and tandoori platters.",
        "image": "assets/images/mittal_mall_bazaar.jpg",
        "rating": 4.6,
        "reviewsCount": 340,
        "budget": 450,
        "budgetLevel": "₹₹₹",
        "priceRange": "₹350 - ₹750 per person",
        "duration": "1.5 Hours",
        "bestTime": "Dinner 7:00 PM - 11:00 PM",
        "timings": "12:00 PM – 11:30 PM (Daily)",
        "entryFee": "Pay per order",
        "location": "4th Floor, Mittal City Mall, Bathinda",
        "coordinates": [30.2075, 74.9515],
        "popular": false,
        "highlights": [
          "Chic modern ambiance with skyline views",
          "Continental sizzlers, pasta, and Indian curries",
          "Weekend live music performances"
        ],
        "audioNarration": "Urban Cafe brings vibrant culinary energy to Bathinda with fusion gastronomy and stylish rooftop vibes.",
        "nearbyFoodIds": ["mittal-mall-bazaar"],
        "recommendedClothing": "Smart casuals / Party wear",
        "howToReach": "Inside Mittal City Mall with ample basement parking.",
        "tags": ["Rooftop", "Fine Dine", "Continental", "Live Music", "Mittal Mall"],
        "userReviews": [
          {
            "author": "Ashmeet Bindra",
            "rating": 5,
            "date": "1 month ago",
            "comment": "Superb ambiance and tasty pasta and mocktails. Loved the live music!"
          }
        ]
      }
    ],
    "activities": [
      {
        "id": "lake-boating",
        "name": "Thermal Lake Speedboating & Pedal Rides",
        "punjabiName": "ਝੀਲ ਬੋਟਿੰਗ",
        "type": "activity",
        "category": "Water Sports",
        "tagline": "Glide Across Bathinda's Expansive Waterways",
        "description": "Choose between high-octane speedboat rides across Lake 3 or calm 4-seater pedal boats. Life jackets and professional boatmen ensure top-notch safety while you enjoy the spray of cool waters.",
        "image": "assets/images/hero_bathinda_lake.jpg",
        "rating": 4.8,
        "reviewsCount": 390,
        "budget": 80,
        "budgetLevel": "₹",
        "priceRange": "₹50 - ₹150 per person",
        "duration": "30 - 45 Mins",
        "bestTime": "4:30 PM – 7:00 PM",
        "timings": "10:00 AM – 7:30 PM",
        "entryFee": "₹50 (Pedal Boat) / ₹120 (Speedboat)",
        "location": "Boat Jetty, Lake 3, Goniana Road",
        "coordinates": [30.2310, 74.9355],
        "popular": true,
        "highlights": ["Exciting high-speed water jet rides", "Relaxing family pedal boats", "Safe life-vests provided", "Spectacular sunset views"],
        "audioNarration": "Feel the refreshing spray and rush of water as your boat glides across the expansive Bathinda reservoir.",
        "tags": ["Boating", "Speedboat", "Lake", "Water Sport", "Family Fun"]
      },
      {
        "id": "razia-heritage-walk",
        "name": "Razia Sultana Heritage & Rampart Walk",
        "punjabiName": "ਵਿਰਾਸਤੀ ਸੈਰ",
        "type": "activity",
        "category": "Walking Tour",
        "tagline": "Walk in the Footsteps of 13th Century Royalty",
        "description": "A guided or self-guided exploration of the ancient Qila Mubarak fort. Trace the fortified bastions, visit the Queen's watchtower, and discover the architectural genius of ancient Indian brick masonry.",
        "image": "assets/images/qila_mubarak.jpg",
        "rating": 4.9,
        "reviewsCount": 270,
        "budget": 0,
        "budgetLevel": "Free",
        "priceRange": "Free Entry (Optional Guide ₹200)",
        "duration": "1.5 - 2 Hours",
        "bestTime": "9:30 AM - 11:30 AM or 4:00 PM - 5:30 PM",
        "timings": "9:00 AM – 5:30 PM",
        "entryFee": "Free (Monument)",
        "location": "Qila Mubarak Courtyard, Bathinda",
        "coordinates": [30.2118, 74.9452],
        "popular": true,
        "highlights": ["1400-year-old historic brick masonry", "Rampart walk with 360-degree city views", "Stories of Queen Razia Sultana and Malik Altunia"],
        "audioNarration": "Follow the ancient ramparts of Qila Mubarak. Each brick echoes centuries of valor, rebellion, and imperial history.",
        "tags": ["Heritage Walk", "Razia Sultana", "Fortress", "History", "Guided Tour"]
      },
      {
        "id": "phulkari-shopping-trail",
        "name": "Phulkari Embroidery & Jutti Shopping Trail",
        "punjabiName": "ਫੁਲਕਾਰੀ ਅਤੇ ਜੁੱਤੀ ਖਰੀਦਦਾਰੀ",
        "type": "activity",
        "category": "Shopping Trail",
        "tagline": "Discover Handcrafted Punjabi Textile Heritage",
        "description": "Wander through the lanes of Dhobi Bazaar and Top Khana Road to shop directly from artisan families for exquisite silk thread Phulkari shawls, dupattas, Bagh embroidery, and traditional Muktsari/Bathindi Juttis.",
        "image": "assets/images/mittal_mall_bazaar.jpg",
        "rating": 4.7,
        "reviewsCount": 310,
        "budget": 500,
        "budgetLevel": "₹₹₹",
        "priceRange": "₹300 - ₹3,000",
        "duration": "2 - 3 Hours",
        "bestTime": "Afternoon & Evening 3:00 PM - 8:00 PM",
        "timings": "11:00 AM – 9:00 PM",
        "entryFee": "Free browsing",
        "location": "Dhobi Bazaar & Gol Diggi Market",
        "coordinates": [30.2100, 74.9480],
        "popular": true,
        "highlights": ["Handmade Phulkari silk stoles and heavy wedding Baghs", "Custom fit soft leather Punjabi Juttis", "Traditional bangles and Parandis"],
        "audioNarration": "Phulkari, meaning flower work, is Punjab's most poetic needlecraft. Explore the vibrant stalls where heritage embroidery is kept alive.",
        "tags": ["Shopping", "Phulkari", "Handicrafts", "Punjabi Jutti", "Souvenirs"]
      },
      {
        "id": "malwa-food-trail",
        "name": "Malwa Food Crawl & Sweet Tasting",
        "punjabiName": "ਮਾਲਵਾ ਫੂਡ ਟ੍ਰੇਲ",
        "type": "activity",
        "category": "Food Crawl",
        "tagline": "Taste Bathinda's Secret Dhabas, Dhodha & Street Delicacies",
        "description": "An authentic food expedition covering Amrik Dhaba's creamy Dal Makhani, Gol Diggi's crisp Aloo Tikki, Bansal's legendary Dhodha sweet, and authentic thick sweet Lassi.",
        "image": "assets/images/punjabi_dhaba.jpg",
        "rating": 4.9,
        "reviewsCount": 420,
        "budget": 350,
        "budgetLevel": "₹₹",
        "priceRange": "₹250 - ₹500 per person",
        "duration": "2.5 Hours",
        "bestTime": "Evening 5:00 PM - 8:30 PM",
        "timings": "5:00 PM – 9:00 PM",
        "entryFee": "Pay per tasting",
        "location": "Old City to Dhobi Bazaar, Bathinda",
        "coordinates": [30.2110, 74.9470],
        "popular": true,
        "highlights": ["Taste test 3 types of authentic Bathinda Dhodha", "Sip creamy brass-tumbler Malwa Lassi", "Savor hot butter-dipped Tandoori Naan & Dal Makhani"],
        "audioNarration": "Embark on a culinary journey through Bathinda's most iconic eateries, where rustic flavours and warm Punjabi hospitality greet you at every turn.",
        "tags": ["Food Tour", "Dhodha", "Dal Makhani", "Street Food", "Lassi"]
      }
    ],
    "itineraries": [
      {
        "id": "1-day-express",
        "title": "1-Day 'Essence of Bathinda' Express Tour",
        "duration": "1 Day",
        "travelStyle": "Heritage & Highlights",
        "targetAudience": "Day trippers & transit travelers",
        "estBudget": "₹650 - ₹1,200",
        "stops": [
          { "time": "09:00 AM", "title": "Breakfast & Tea", "desc": "Start with hot Aloo Parathas and chai near Railway Station." },
          { "time": "10:00 AM", "title": "Qila Mubarak Heritage Walk", "desc": "Explore the 1400-year-old fort and Razia Sultana's tower (2 hours)." },
          { "time": "01:00 PM", "title": "Punjabi Dhaba Feast", "desc": "Lunch at Amrik Vaishno Dhaba with authentic Dal Makhani and Tandoori Roti." },
          { "time": "03:00 PM", "title": "Floral Walk at Rose Garden", "desc": "Relax amidst blooming roses and shaded pavilions." },
          { "time": "05:00 PM", "title": "Sunset & Boating at Bathinda Lake", "desc": "Speedboat ride on Lake 3 followed by waterfront promenade walk." },
          { "time": "07:30 PM", "title": "Dhobi Bazaar & Dhodha Sweet Shopping", "desc": "Shop for Phulkari and pack fresh Dhodha sweet boxes from Bansal Sweets." }
        ]
      },
      {
        "id": "2-day-heritage-nature",
        "title": "2-Day 'Malwa Royal & Nature Escape'",
        "duration": "2 Days",
        "travelStyle": "Relaxed Family & Culture",
        "targetAudience": "Weekend travelers and family vacations",
        "estBudget": "₹1,800 - ₹3,500",
        "stops": [
          { "time": "Day 1 - Morning", "title": "Qila Mubarak & Gurudwara Sahib", "desc": "Detailed architecture and history tour of the ancient brick fortress." },
          { "time": "Day 1 - Afternoon", "title": "Chetak Park Boating & Picnic", "desc": "Paddle boat in the freshwater canal and picnic under banyan trees." },
          { "time": "Day 1 - Sunset", "title": "Bathinda Lake Promenade & Bistro", "desc": "Water sports, sunset photography, and lakeside dinner." },
          { "time": "Day 2 - Morning", "title": "Takht Sri Damdama Sahib (Talwandi Sabo)", "desc": "Spiritual trip to the 5th Sikh Takht, holy Sarovar dip, and Guru Ka Langar." },
          { "time": "Day 2 - Afternoon", "title": "Bir Talab Zoo & Deer Safari", "desc": "Eco nature walk seeing Blackbucks, spotted deer, and aviary birds." },
          { "time": "Day 2 - Evening", "title": "Mittal Mall, Phulkari Bazaar & Gol Diggi Chaat", "desc": "Souvenir shopping, street food feast, and departure." }
        ]
      }
    ],
    "gallery": [
      {
        "id": "gal-1",
        "title": "Bathinda Lake Sunset & Promenade",
        "category": "Lakes & Sunsets",
        "image": "assets/images/hero_bathinda_lake.jpg",
        "caption": "Golden hour glow reflecting across Bathinda Thermal Lake with evening walkers along the waterfront promenade.",
        "spotId": "bathinda-lake"
      },
      {
        "id": "gal-2",
        "title": "Ramparts of Qila Mubarak",
        "category": "Historical",
        "image": "assets/images/qila_mubarak.jpg",
        "caption": "The towering ancient brick bastions of Qila Mubarak, standing resilient for over 1,400 years.",
        "spotId": "qila-mubarak"
      },
      {
        "id": "gal-3",
        "title": "Blooms of Rose Garden",
        "category": "Parks & Nature",
        "image": "assets/images/rose_garden.jpg",
        "caption": "Vibrant rose flower beds in full bloom during the winter season in Bathinda's 40-acre botanical garden.",
        "spotId": "rose-garden"
      },
      {
        "id": "gal-4",
        "title": "Authentic Punjabi Dhaba Thali",
        "category": "Food & Culture",
        "image": "assets/images/punjabi_dhaba.jpg",
        "caption": "Slow-simmered Dal Makhani, Paneer butter masala, piping hot tandoori roti, and tall brass glass of creamy sweet lassi.",
        "spotId": "amrik-dhaba"
      },
      {
        "id": "gal-5",
        "title": "Takht Sri Damdama Sahib",
        "category": "Spiritual & Heritage",
        "image": "assets/images/damdama_sahib.jpg",
        "caption": "Gleaming white marble Gurudwara and golden domes reflected in the sacred Sarovar at Talwandi Sabo.",
        "spotId": "damdama-sahib"
      },
      {
        "id": "gal-6",
        "title": "Chetak Park Waterway",
        "category": "Parks & Nature",
        "image": "assets/images/chetak_park.jpg",
        "caption": "Paddle boats gliding along the freshwater canal amidst lush greenery of Bathinda Cantonment.",
        "spotId": "chetak-park"
      },
      {
        "id": "gal-7",
        "title": "Royal Bathinda Dhodha Sweets",
        "category": "Food & Culture",
        "image": "assets/images/dhodha_sweets.jpg",
        "caption": "Rich dark caramelized Dhodha fudge topped with almonds and pistachios in an authentic festive brass box.",
        "spotId": "bansal-sweets"
      },
      {
        "id": "gal-8",
        "title": "Bir Talab Deer Safari",
        "category": "Parks & Nature",
        "image": "assets/images/bir_talab_zoo.jpg",
        "caption": "Graceful spotted deer and blackbucks grazing peacefully in the protected woodland sanctuary.",
        "spotId": "bir-talab-zoo"
      },
      {
        "id": "gal-9",
        "title": "Mittal Mall & Phulkari Bazaar",
        "category": "City Life",
        "image": "assets/images/mittal_mall_bazaar.jpg",
        "caption": "Vibrant evening shopping streets displaying colourful embroidered Phulkari dupattas and Punjabi juttis.",
        "spotId": "mittal-mall-bazaar"
      }
    ],
    "emergency": {
      "police": "112 / 0164-2212100",
      "hospital": "Civil Hospital: 0164-2212354 / AIIMS: 0164-2867000",
      "railwayEnquiry": "139 / Bathinda Junction: 0164-2252131",
      "touristHelpline": "+91 1800-180-0004",
      "womenHelpline": "1091 / 181"
    },
    "faqs": [
      {
        "q": "What is the best time of year to visit Bathinda?",
        "a": "The best season to visit Bathinda is from October to March. During these winter months, temperatures range from a pleasant 8°C to 24°C, making it ideal for exploring outdoor monuments like Qila Mubarak, boating at the lakes, and walking in the Rose Garden."
      },
      {
        "q": "How do I get around within Bathinda city?",
        "a": "Bathinda is very well connected. E-Rickshaws (₹10-₹30 per shared ride) and Auto-Rickshaws (₹50-₹150 for private hire) are available outside all major junctions, malls, and attractions. App-based cabs (Ola / Uber) and local taxi stands are also easily accessible."
      },
      {
        "q": "What unique local souvenirs should I buy in Bathinda?",
        "a": "Do not leave Bathinda without buying original Dhodha sweets and Malwa Pinni (from Bansal Sweets in Dhobi Bazaar), authentic hand-embroidered Phulkari dupattas, and handcrafted Punjabi leather Juttis from Gol Diggi and Top Khana Road."
      },
      {
        "q": "Can I visit Takht Sri Damdama Sahib on the same trip?",
        "a": "Yes! Talwandi Sabo is located only 28 km south of Bathinda city. Regular buses and cabs take approximately 35-45 minutes. A half-day visit allows you to experience the sacred shrine, holy sarovar, and 24/7 Guru Ka Langar."
      }
    ]
  };

  window.BATHINDA_DATA = data;
})();
