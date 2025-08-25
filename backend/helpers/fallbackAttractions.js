const fallbackAttractions = {
  // Malaysia
  'Kota Kinabalu': [
    { name: 'Mount Kinabalu', category: 'mountain', distance: '90 km from city center' },
    { name: 'Tunku Abdul Rahman Marine Park', category: 'marine park', distance: '15 km from city center' },
    { name: 'Sabah State Museum', category: 'museum', distance: '5 km from city center' },
    { name: 'Signal Hill Observatory', category: 'viewpoint', distance: '3 km from city center' },
    { name: 'Gaya Street Sunday Market', category: 'market', distance: '1 km from city center' }
  ],
  'Kuala Lumpur': [
    { name: 'Petronas Twin Towers', category: 'landmark', distance: '1 km from city center' },
    { name: 'Batu Caves', category: 'cave temple', distance: '13 km from city center' },
    { name: 'KL Tower', category: 'tower', distance: '2 km from city center' },
    { name: 'Central Market', category: 'market', distance: '1 km from city center' },
    { name: 'Islamic Arts Museum', category: 'museum', distance: '3 km from city center' }
  ],
  'Penang': [
    { name: 'George Town UNESCO World Heritage Site', category: 'historic area', distance: '0 km from city center' },
    { name: 'Penang Hill', category: 'hill station', distance: '8 km from city center' },
    { name: 'Kek Lok Si Temple', category: 'temple', distance: '6 km from city center' },
    { name: 'Gurney Drive', category: 'waterfront', distance: '3 km from city center' },
    { name: 'Penang Street Art', category: 'art district', distance: '1 km from city center' }
  ],
  'Johor Bahru': [
    { name: 'Sultan Abu Bakar State Mosque', category: 'mosque', distance: '2 km from city center' },
    { name: 'Johor Bahru Chinese Heritage Museum', category: 'museum', distance: '1 km from city center' },
    { name: 'Arulmigu Sri Rajakaliamman Glass Temple', category: 'temple', distance: '5 km from city center' },
    { name: 'JB City Square', category: 'shopping center', distance: '1 km from city center' },
    { name: 'Istana Besar', category: 'palace', distance: '3 km from city center' }
  ],

  // Vietnam
  'Ho Chi Minh City': [
    { name: 'Ben Thanh Market', category: 'market', distance: '1 km from city center' },
    { name: 'War Remnants Museum', category: 'museum', distance: '2 km from city center' },
    { name: 'Notre-Dame Cathedral Basilica', category: 'cathedral', distance: '1 km from city center' },
    { name: 'Cu Chi Tunnels', category: 'historic site', distance: '70 km from city center' },
    { name: 'Saigon Central Post Office', category: 'historic building', distance: '1 km from city center' }
  ],
  'Hanoi': [
    { name: 'Hoan Kiem Lake', category: 'lake', distance: '0 km from city center' },
    { name: 'Temple of Literature', category: 'temple', distance: '3 km from city center' },
    { name: 'Ho Chi Minh Mausoleum', category: 'mausoleum', distance: '5 km from city center' },
    { name: 'Old Quarter', category: 'historic district', distance: '1 km from city center' },
    { name: 'Vietnam Museum of Ethnology', category: 'museum', distance: '8 km from city center' }
  ],

  // Thailand
  'Bangkok': [
    { name: 'Grand Palace', category: 'palace', distance: '2 km from city center' },
    { name: 'Wat Pho Temple', category: 'temple', distance: '2 km from city center' },
    { name: 'Wat Arun', category: 'temple', distance: '3 km from city center' },
    { name: 'Chatuchak Weekend Market', category: 'market', distance: '8 km from city center' },
    { name: 'Jim Thompson House', category: 'museum', distance: '4 km from city center' }
  ],

  // Singapore
  'Singapore': [
    { name: 'Marina Bay Sands', category: 'landmark', distance: '2 km from city center' },
    { name: 'Gardens by the Bay', category: 'garden', distance: '3 km from city center' },
    { name: 'Sentosa Island', category: 'island resort', distance: '5 km from city center' },
    { name: 'Merlion Park', category: 'park', distance: '1 km from city center' },
    { name: 'Orchard Road', category: 'shopping district', distance: '2 km from city center' }
  ],

  // Hong Kong
  'Hong Kong': [
    { name: 'Victoria Peak', category: 'mountain viewpoint', distance: '5 km from city center' },
    { name: 'Star Ferry', category: 'ferry service', distance: '1 km from city center' },
    { name: 'Temple Street Night Market', category: 'night market', distance: '3 km from city center' },
    { name: 'Big Buddha (Tian Tan)', category: 'buddha statue', distance: '35 km from city center' },
    { name: 'Avenue of Stars', category: 'waterfront promenade', distance: '2 km from city center' }
  ],

  // Taiwan
  'Taipei': [
    { name: 'Taipei 101', category: 'skyscraper', distance: '5 km from city center' },
    { name: 'Shilin Night Market', category: 'night market', distance: '8 km from city center' },
    { name: 'Chiang Kai-shek Memorial Hall', category: 'memorial', distance: '2 km from city center' },
    { name: 'Longshan Temple', category: 'temple', distance: '3 km from city center' },
    { name: 'National Palace Museum', category: 'museum', distance: '12 km from city center' }
  ],

  // Japan
  'Tokyo': [
    { name: 'Senso-ji Temple', category: 'temple', distance: '10 km from city center' },
    { name: 'Tokyo Skytree', category: 'tower', distance: '8 km from city center' },
    { name: 'Meiji Shrine', category: 'shrine', distance: '5 km from city center' },
    { name: 'Tsukiji Outer Market', category: 'market', distance: '4 km from city center' },
    { name: 'Imperial Palace East Gardens', category: 'garden', distance: '2 km from city center' }
  ],

  // South Korea
  'Seoul': [
    { name: 'Gyeongbokgung Palace', category: 'palace', distance: '3 km from city center' },
    { name: 'Bukchon Hanok Village', category: 'historic village', distance: '4 km from city center' },
    { name: 'N Seoul Tower', category: 'tower', distance: '5 km from city center' },
    { name: 'Myeongdong Shopping Street', category: 'shopping district', distance: '1 km from city center' },
    { name: 'Dongdaemun Design Plaza', category: 'design center', distance: '3 km from city center' }
  ],

  // UAE
  'Dubai': [
    { name: 'Burj Khalifa', category: 'skyscraper', distance: '5 km from city center' },
    { name: 'Dubai Mall', category: 'shopping mall', distance: '5 km from city center' },
    { name: 'Palm Jumeirah', category: 'artificial island', distance: '15 km from city center' },
    { name: 'Dubai Marina', category: 'marina district', distance: '20 km from city center' },
    { name: 'Gold Souk', category: 'traditional market', distance: '2 km from city center' }
  ],
  'Abu Dhabi': [
    { name: 'Sheikh Zayed Grand Mosque', category: 'mosque', distance: '15 km from city center' },
    { name: 'Emirates Palace', category: 'luxury hotel', distance: '3 km from city center' },
    { name: 'Louvre Abu Dhabi', category: 'museum', distance: '10 km from city center' },
    { name: 'Corniche Beach', category: 'beach', distance: '2 km from city center' },
    { name: 'Qasr Al-Hosn', category: 'historic fort', distance: '1 km from city center' }
  ],

  // Qatar
  'Doha': [
    { name: 'Museum of Islamic Art', category: 'museum', distance: '3 km from city center' },
    { name: 'Souq Waqif', category: 'traditional market', distance: '2 km from city center' },
    { name: 'The Pearl Qatar', category: 'artificial island', distance: '8 km from city center' },
    { name: 'Katara Cultural Village', category: 'cultural center', distance: '12 km from city center' },
    { name: 'Doha Corniche', category: 'waterfront promenade', distance: '1 km from city center' }
  ],

  // India
  'Mumbai': [
    { name: 'Gateway of India', category: 'monument', distance: '2 km from city center' },
    { name: 'Marine Drive', category: 'promenade', distance: '3 km from city center' },
    { name: 'Elephanta Caves', category: 'cave temples', distance: '15 km from city center (by ferry)' },
    { name: 'Chhatrapati Shivaji Terminus', category: 'railway station', distance: '1 km from city center' },
    { name: 'Dhobi Ghat', category: 'laundry district', distance: '5 km from city center' }
  ],

  // Australia
  'Perth': [
    { name: 'Kings Park and Botanic Garden', category: 'park', distance: '2 km from city center' },
    { name: 'Swan River', category: 'river', distance: '1 km from city center' },
    { name: 'Fremantle Prison', category: 'historic prison', distance: '20 km from city center' },
    { name: 'Perth Mint', category: 'mint museum', distance: '1 km from city center' },
    { name: 'Cottesloe Beach', category: 'beach', distance: '15 km from city center' }
  ],
  'Sydney': [
    { name: 'Sydney Opera House', category: 'performing arts venue', distance: '2 km from city center' },
    { name: 'Sydney Harbour Bridge', category: 'bridge', distance: '1 km from city center' },
    { name: 'Bondi Beach', category: 'beach', distance: '8 km from city center' },
    { name: 'Royal Botanic Gardens', category: 'botanical garden', distance: '1 km from city center' },
    { name: 'The Rocks', category: 'historic area', distance: '1 km from city center' }
  ],

  // Turkey
  'Istanbul': [
    { name: 'Hagia Sophia', category: 'mosque/museum', distance: '5 km from city center' },
    { name: 'Blue Mosque', category: 'mosque', distance: '5 km from city center' },
    { name: 'Grand Bazaar', category: 'historic market', distance: '4 km from city center' },
    { name: 'Topkapi Palace', category: 'palace', distance: '6 km from city center' },
    { name: 'Galata Tower', category: 'tower', distance: '3 km from city center' }
  ],

  // Sri Lanka
  'Colombo': [
    { name: 'Gangaramaya Temple', category: 'temple', distance: '2 km from city center' },
    { name: 'Galle Face Green', category: 'urban park', distance: '1 km from city center' },
    { name: 'National Museum of Colombo', category: 'museum', distance: '3 km from city center' },
    { name: 'Red Mosque', category: 'mosque', distance: '1 km from city center' },
    { name: 'Viharamahadevi Park', category: 'park', distance: '2 km from city center' }
  ],

  // Oman
  'Muscat': [
    { name: 'Sultan Qaboos Grand Mosque', category: 'mosque', distance: '8 km from city center' },
    { name: 'Royal Opera House Muscat', category: 'opera house', distance: '5 km from city center' },
    { name: 'Mutrah Souq', category: 'traditional market', distance: '3 km from city center' },
    { name: 'Al Jalali and Al Mirani Forts', category: 'historic forts', distance: '3 km from city center' },
    { name: 'Qurum Beach', category: 'beach', distance: '6 km from city center' }
  ],

  // China
  'Guangzhou': [
    { name: 'Canton Tower', category: 'tower', distance: '5 km from city center' },
    { name: 'Chen Clan Ancestral Hall', category: 'historic building', distance: '3 km from city center' },
    { name: 'Shamian Island', category: 'historic district', distance: '2 km from city center' },
    { name: 'Temple of the Six Banyan Trees', category: 'temple', distance: '1 km from city center' },
    { name: 'Pearl River Night Cruise', category: 'river cruise', distance: '1 km from city center' }
  ],

  // Netherlands
  'Amsterdam': [
    { name: 'Anne Frank House', category: 'museum', distance: '1 km from city center' },
    { name: 'Van Gogh Museum', category: 'art museum', distance: '2 km from city center' },
    { name: 'Rijksmuseum', category: 'national museum', distance: '2 km from city center' },
    { name: 'Jordaan District', category: 'historic neighborhood', distance: '1 km from city center' },
    { name: 'Vondelpark', category: 'park', distance: '2 km from city center' }
  ]
};

function getFallbackAttractions(city) {
  return fallbackAttractions[city] || [
    { name: 'City Center', category: 'urban area', distance: '0 km from city center' },
    { name: 'Local Museum', category: 'museum', distance: '2 km from city center' },
    { name: 'Central Park', category: 'park', distance: '1 km from city center' },
    { name: 'Historic District', category: 'historic area', distance: '1 km from city center' },
    { name: 'Shopping District', category: 'shopping', distance: '1 km from city center' }
  ];
}

const fallbackRestaurants = {
  // Malaysia
  'Kota Kinabalu': [
    { name: 'Welcome Seafood Restaurant', category: 'Seafood', address: 'Jalan Tun Fuad Stephens', rating: '4.2' },
    { name: 'Little Italy', category: 'Italian', address: 'Waterfront Esplanade', rating: '4.1' },
    { name: 'Kedai Kopi Fatt Kee', category: 'Local Coffee Shop', address: 'Gaya Street', rating: '4.0' },
    { name: 'Night Market Food Court', category: 'Local Food', address: 'Handicraft Market', rating: '4.0' },
    { name: 'Sri Melaka Restaurant', category: 'Malaysian', address: 'Jalan Pantai', rating: '3.9' }
  ],
  'Kuala Lumpur': [
    { name: 'Jalan Alor Food Street', category: 'Street Food', address: 'Jalan Alor, Bukit Bintang', rating: '4.3' },
    { name: 'Old China Cafe', category: 'Traditional Malaysian', address: 'Chinatown', rating: '4.2' },
    { name: 'Restoran Yusoof Dan Zakhir', category: 'Indian Muslim', address: 'Jalan Tuanku Abdul Rahman', rating: '4.1' },
    { name: 'Kim Lian Kee Restaurant', category: 'Chinese', address: 'Petaling Street', rating: '4.0' },
    { name: 'Nasi Kandar Pelita', category: 'Malaysian Indian', address: 'Multiple locations', rating: '4.0' }
  ],
  'Penang': [
    { name: 'Gurney Drive Hawker Centre', category: 'Street Food', address: 'Gurney Drive', rating: '4.3' },
    { name: 'Nasi Kandar Line Clear', category: 'Malaysian Indian', address: 'Penang Road', rating: '4.2' },
    { name: 'Siam Road Charcoal Char Kway Teow', category: 'Street Food', address: 'Siam Road', rating: '4.4' },
    { name: 'Tek Sen Restaurant', category: 'Chinese', address: 'Carnavon Street', rating: '4.3' },
    { name: 'Penang Road Famous Teochew Chendul', category: 'Dessert', address: 'Penang Road', rating: '4.1' }
  ],
  'Johor Bahru': [
    { name: 'Kam Long Curry Fish Head', category: 'Chinese-Malaysian', address: 'Jalan Wong Ah Fook', rating: '4.2' },
    { name: 'Medan Selera Meldrum Walk', category: 'Street Food', address: 'Meldrum Walk', rating: '4.1' },
    { name: 'Restoran Hua Mui', category: 'Hainanese', address: 'Jalan Trus', rating: '4.0' },
    { name: 'Faculty of Caffeine', category: 'Cafe', address: 'Jalan Trus', rating: '4.2' },
    { name: 'IT Roo Café', category: 'Western/Local', address: 'Jalan Dhoby', rating: '4.0' }
  ],

  // Thailand  
  'Bangkok': [
    { name: 'Chatuchak Weekend Market Food', category: 'Street Food', address: 'Chatuchak Market', rating: '4.4' },
    { name: 'Som Tam Nua', category: 'Thai', address: 'Siam Square', rating: '4.3' },
    { name: 'Thip Samai Pad Thai', category: 'Pad Thai', address: 'Phra Nakhon', rating: '4.2' },
    { name: 'Jay Fai', category: 'Street Food', address: 'Phra Nakhon', rating: '4.5' },
    { name: 'Krua Apsorn', category: 'Thai', address: 'Samsen Road', rating: '4.1' }
  ],

  // Vietnam
  'Ho Chi Minh City': [
    { name: 'Pho 2000', category: 'Pho', address: 'District 1', rating: '4.2' },
    { name: 'Ben Thanh Street Food Market', category: 'Street Food', address: 'Ben Thanh', rating: '4.3' },
    { name: 'Quan An Ngon', category: 'Vietnamese', address: 'District 1', rating: '4.2' },
    { name: 'Bún Chả 145 Bui Viện', category: 'Vietnamese', address: 'Bui Viện', rating: '4.1' },
    { name: 'Banh Mi Huynh Hoa', category: 'Banh Mi', address: 'Le Thi Rieng', rating: '4.4' }
  ],
  'Hanoi': [
    { name: 'Pho Bat Dan', category: 'Pho', address: 'Hoan Kiem', rating: '4.3' },
    { name: 'Bun Cha Huong Lien', category: 'Bun Cha', address: 'Le Van Huu', rating: '4.4' },
    { name: 'Dong Xuan Market Food Stalls', category: 'Street Food', address: 'Dong Xuan Market', rating: '4.1' },
    { name: 'Cha Ca Thang Long', category: 'Cha Ca', address: 'Duong Thanh', rating: '4.2' },
    { name: 'Giang Cafe', category: 'Cafe', address: 'Old Quarter', rating: '4.2' }
  ],

  // Hong Kong
  'Hong Kong': [
    { name: 'Tim Ho Wan', category: 'Dim Sum', address: 'Multiple locations', rating: '4.3' },
    { name: 'Mak’s Noodle', category: 'Noodles', address: 'Central', rating: '4.2' },
    { name: 'Yat Lok Roast Goose', category: 'Chinese', address: 'Central', rating: '4.1' },
    { name: 'Australian Dairy Company', category: 'Cha Chaan Teng', address: 'Jordan', rating: '4.0' },
    { name: 'Temple Street Night Market', category: 'Street Food', address: 'Yau Ma Tei', rating: '4.0' }
  ],

  // Sri Lanka
  'Colombo': [
    { name: 'Ministry of Crab', category: 'Seafood', address: 'Dutch Hospital', rating: '4.4' },
    { name: 'Nuga Gama', category: 'Sri Lankan', address: 'Cinnamon Grand', rating: '4.2' },
    { name: 'Upali’s by Nawaloka', category: 'Sri Lankan', address: 'Town Hall', rating: '4.1' },
    { name: 'Gallery Café', category: 'Fusion', address: 'Colombo 7', rating: '4.3' },
    { name: 'Galle Face Green Street Food', category: 'Street Food', address: 'Galle Face', rating: '4.0' }
  ],

  // Singapore
  'Singapore': [
    { name: 'Maxwell Food Centre', category: 'Hawker Center', address: 'Chinatown', rating: '4.3' },
    { name: 'Lau Pa Sat', category: 'Hawker Center', address: 'Financial District', rating: '4.2' },
    { name: 'Hainanese Chicken Rice', category: 'Local', address: 'Multiple locations', rating: '4.4' },
    { name: 'Newton Food Centre', category: 'Hawker Center', address: 'Newton Circus', rating: '4.0' },
    { name: 'Satay by the Bay', category: 'Local', address: 'Gardens by the Bay', rating: '4.1' }
  ],

  // Taiwan
  'Taipei': [
    { name: 'Shilin Night Market', category: 'Street Food', address: 'Shilin District', rating: '4.4' },
    { name: 'Din Tai Fung', category: 'Dim Sum', address: 'Xinyi', rating: '4.5' },
    { name: 'Raohe Street Night Market', category: 'Street Food', address: 'Songshan District', rating: '4.3' },
    { name: 'Ay Chung Flour-Rice Noodle', category: 'Street Food', address: 'Ximending', rating: '4.2' },
    { name: 'Yongkang Beef Noodles', category: 'Noodles', address: 'Da’an District', rating: '4.2' }
  ],

  // Oman
  'Muscat': [
    { name: 'Kargeen Caffe', category: 'Middle Eastern', address: 'Madinat Qaboos', rating: '4.3' },
    { name: 'Bin Ateeq', category: 'Omani', address: 'Ruwi', rating: '4.1' },
    { name: 'Bait Al Luban', category: 'Omani', address: 'Muttrah Corniche', rating: '4.2' },
    { name: 'The Beach Restaurant', category: 'Seafood', address: 'Shangri-La Barr Al Jissah', rating: '4.4' },
    { name: 'Mutrah Souq Food Stalls', category: 'Street Food', address: 'Mutrah', rating: '4.0' }
  ],

  // India
  'Mumbai': [
    { name: 'Leopold Cafe', category: 'Cafe/Bar', address: 'Colaba Causeway', rating: '4.1' },
    { name: 'Bademiya', category: 'Street Food', address: 'Colaba', rating: '4.2' },
    { name: 'Trishna', category: 'Seafood', address: 'Fort', rating: '4.3' },
    { name: 'Britannia & Co.', category: 'Parsi', address: 'Ballard Estate', rating: '4.2' },
    { name: 'Juhu Beach Street Food', category: 'Street Food', address: 'Juhu Beach', rating: '4.0' }
  ],

  // Australia
  'Perth': [
    { name: 'Cottesloe Beach Fish and Chips', category: 'Seafood', address: 'Cottesloe', rating: '4.2' },
    { name: 'Post', category: 'Modern Australian', address: 'State Buildings', rating: '4.3' },
    { name: 'Northbridge Night Market', category: 'Street Food', address: 'Northbridge', rating: '4.1' },
    { name: 'Wildflower', category: 'Fine Dining', address: 'Como The Treasury', rating: '4.4' },
    { name: 'Little Creatures Brewery', category: 'Brewery', address: 'Fremantle', rating: '4.2' }
  ],
  'Sydney': [
    { name: 'Sydney Fish Market', category: 'Seafood', address: 'Pyrmont', rating: '4.4' },
    { name: 'The Grounds of Alexandria', category: 'Cafe', address: 'Alexandria', rating: '4.5' },
    { name: 'Chinatown Night Market', category: 'Street Food', address: 'Dixon Street', rating: '4.3' },
    { name: 'Quay Restaurant', category: 'Fine Dining', address: 'Circular Quay', rating: '4.5' },
    { name: 'Bills', category: 'Modern Australian', address: 'Surry Hills', rating: '4.2' }
  ],

  // UAE
  'Dubai': [
    { name: 'Al Mallah', category: 'Lebanese/Street Food', address: 'Satwa', rating: '4.2' },
    { name: 'Bu Qtair', category: 'Seafood', address: 'Jumeirah', rating: '4.3' },
    { name: 'Ravi Restaurant', category: 'Pakistani', address: 'Satwa', rating: '4.2' },
    { name: 'Pierchic', category: 'Seafood/Fine Dining', address: 'Madinat Jumeirah', rating: '4.5' },
    { name: 'Global Village Food Court', category: 'Street Food', address: 'Global Village', rating: '4.1' }
  ],
  'Abu Dhabi': [
    { name: 'Al Ibrahimi', category: 'Pakistani/Indian', address: 'Madinat Zayed', rating: '4.1' },
    { name: 'Al Dhafra Dinner Cruise', category: 'Seafood', address: 'Corniche', rating: '4.3' },
    { name: 'Emirates Palace Vendôme', category: 'Fine Dining', address: 'Corniche', rating: '4.5' },
    { name: 'Al Fanar Restaurant', category: 'Emirati', address: 'Yas Mall', rating: '4.2' },
    { name: 'Mina Fish Market', category: 'Seafood', address: 'Port Zayed', rating: '4.0' }
  ],

  // Qatar
  'Doha': [
    { name: 'Souq Waqif Street Food', category: 'Street Food', address: 'Souq Waqif', rating: '4.2' },
    { name: 'Al Mourjan', category: 'Lebanese/Seafood', address: 'Corniche', rating: '4.3' },
    { name: 'IDAM by Alain Ducasse', category: 'Fine Dining', address: 'Museum of Islamic Art', rating: '4.5' },
    { name: 'Parisa', category: 'Persian', address: 'Souq Waqif', rating: '4.3' },
    { name: 'Turkey Central', category: 'Turkish', address: 'Al Nasr', rating: '4.1' }
  ],

  // China
  'Guangzhou': [
    { name: 'Panxi Restaurant', category: 'Dim Sum', address: 'Liwan', rating: '4.2' },
    { name: 'Guangzhou Restaurant', category: 'Cantonese', address: 'Wenchang South Road', rating: '4.3' },
    { name: 'Bingsheng Mansion', category: 'Cantonese', address: 'Binjiang East Road', rating: '4.2' },
    { name: 'Dongshankou Food Street', category: 'Street Food', address: 'Dongshankou', rating: '4.1' },
    { name: 'Shangxiajiu Pedestrian Street Food', category: 'Street Food', address: 'Liwan District', rating: '4.0' }
  ],

  // Türkiye
  'Istanbul': [
    { name: 'Hafiz Mustafa 1864', category: 'Dessert', address: 'Sirkeci', rating: '4.4' },
    { name: 'Karaköy Lokantası', category: 'Turkish', address: 'Karaköy', rating: '4.3' },
    { name: 'Çiya Sofrası', category: 'Anatolian', address: 'Kadıköy', rating: '4.4' },
    { name: 'Balıkçı Sabahattin', category: 'Seafood', address: 'Sultanahmet', rating: '4.2' },
    { name: 'Istiklal Street Food Stalls', category: 'Street Food', address: 'Beyoğlu', rating: '4.1' }
  ],

  // Japan
  'Tokyo': [
    { name: 'Ichiran Ramen', category: 'Ramen', address: 'Multiple locations', rating: '4.4' },
    { name: 'Sushi Dai', category: 'Sushi', address: 'Tsukiji', rating: '4.5' },
    { name: 'Gyukatsu Motomura', category: 'Japanese', address: 'Shibuya', rating: '4.4' },
    { name: 'Tsukiji Outer Market', category: 'Street Food', address: 'Tsukiji', rating: '4.3' },
    { name: 'Narisawa', category: 'Fine Dining', address: 'Minato', rating: '4.6' }
  ],

  // South Korea
  'Seoul': [
    { name: 'Gwangjang Market', category: 'Street Food', address: 'Jongno-gu', rating: '4.4' },
    { name: 'Tosokchon Samgyetang', category: 'Korean', address: 'Jongno-gu', rating: '4.3' },
    { name: 'Myeongdong Kyoja', category: 'Noodles', address: 'Myeongdong', rating: '4.3' },
    { name: 'Janguhjin', category: 'Korean BBQ', address: 'Gangnam', rating: '4.2' },
    { name: 'Namdaemun Market Food Stalls', category: 'Street Food', address: 'Namdaemun', rating: '4.1' }
  ],

  // Netherlands
  'Amsterdam': [
    { name: 'FEBO', category: 'Street Food', address: 'Multiple locations', rating: '4.0' },
    { name: 'Foodhallen', category: 'Food Court', address: 'Oud-West', rating: '4.3' },
    { name: 'The Pancake Bakery', category: 'Dutch', address: 'Prinsengracht', rating: '4.2' },
    { name: 'Vlaams Friteshuis Vleminckx', category: 'Fries', address: 'Voetboogstraat', rating: '4.3' },
    { name: 'Restaurant Greetje', category: 'Dutch', address: 'Peperstraat', rating: '4.1' }
  ]
};

function getFallbackRestaurants(city) {
  return fallbackRestaurants[city] || [
    { name: 'Local Restaurant', category: 'Local Cuisine', address: 'City Center', rating: '4.0' },
    { name: 'Street Food Market', category: 'Street Food', address: 'Main Market', rating: '4.1' },
    { name: 'Traditional Cafe', category: 'Traditional', address: 'Historic District', rating: '3.9' },
    { name: 'Popular Eatery', category: 'International', address: 'Shopping District', rating: '4.0' },
    { name: 'Local Food Court', category: 'Food Court', address: 'Central Area', rating: '3.8' }
  ];
}

module.exports = { getFallbackAttractions, getFallbackRestaurants };