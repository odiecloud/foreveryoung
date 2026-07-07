import React, { useState, useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock, Users, MapPin, Star, Globe, Camera, Sun, Heart, Flag, Map, Search } from 'lucide-react'
import Footer from '../../../components/Footer'
import SubdomainNav from '../SubdomainNav'
import CountryOpportunities from '../../../components/CountryOpportunities'
import { useCountryBySlug, useToursByCountry, useToursByDestinationCountry } from '../../../hooks/useConvex'
import useReveal from '../../../hooks/useReveal'

const FONT = "'Inter', system-ui, sans-serif"

const ICON_MAP = { globe: Globe, camera: Camera, star: Star, location: MapPin, sun: Sun, heart: Heart, map: Map, flag: Flag }

const TOUR_CATEGORIES = [
  { label: 'All Tours', value: null },
  { label: 'Adventure', value: 'adventure_tours' },
  { label: 'Cultural', value: 'cultural_tours' },
  { label: 'City Breaks', value: 'city_break_tours' },
  { label: 'Agro Tours', value: 'agro_tours' },
  { label: 'Rail Tours', value: 'rail_tours' },
  { label: 'Conferences', value: 'conference_tours' },
  { label: 'Cruises', value: 'cruises_tours' },
]

// ── PER-COUNTRY REGIONS ──────────────────────────────────────────
const COUNTRY_REGIONS = {
  'discover-rw': [
    { name: 'Kigali',    img: '/images/Rwanda.jpg',   desc: 'The vibrant capital — one of Africa\'s cleanest cities, with world-class restaurants, museums, and the powerful Kigali Genocide Memorial.' },
    { name: 'Volcanoes', img: '/images/Rwanda.jpg',   desc: 'Home to Volcanoes National Park — the gateway to mountain gorilla trekking and the Virunga volcanic chain.' },
    { name: 'Akagera',   img: '/images/Rwanda.jpg',   desc: 'Rwanda\'s only savanna park — Big Five safaris, hippo-filled lakes, and dramatic landscapes bordering Tanzania.' },
    { name: 'Nyungwe',   img: '/images/Rwanda.jpg',   desc: 'Ancient montane rainforest — chimpanzee trekking, canopy walks, and over 300 bird species in pristine wilderness.' },
    { name: 'Lake Kivu', img: '/images/Rwanda.jpg',   desc: 'Stunning freshwater lake on the Congo border — kayaking, island hopping, and lakeside resorts in a breathtaking setting.' },
  ],
  'discover-ke': [
    { name: 'Nairobi',        img: '/images/Kenya.jpg', desc: 'The vibrant capital — safari gateway, world-class dining, and the only national park within a major city.' },
    { name: 'Maasai Mara',   img: '/images/Kenya.jpg', desc: 'Kenya\'s most iconic reserve — home to the Great Migration and the Big Five year-round.' },
    { name: 'Amboseli',      img: '/images/Kenya.jpg', desc: 'Iconic Kilimanjaro views framing vast elephant herds — one of Africa\'s most photographed landscapes.' },
    { name: 'Diani Coast',   img: '/images/Kenya.jpg', desc: 'Pristine Indian Ocean beaches — snorkeling, diving, and luxury beach resorts south of Mombasa.' },
    { name: 'Samburu',       img: '/images/Kenya.jpg', desc: 'Remote northern frontier — rare species like Grevy\'s zebra, reticulated giraffe, and Somali ostrich.' },
  ],
  'discover-tz': [
    { name: 'Serengeti',     img: '/images/Tanzania.jpg', desc: 'The world\'s greatest wildlife spectacle — endless plains, the Big Five, and the annual Great Migration.' },
    { name: 'Zanzibar',      img: '/images/Tanzania.jpg', desc: 'Spice island paradise — turquoise waters, coral reefs, and the UNESCO-listed Stone Town.' },
    { name: 'Kilimanjaro',   img: '/images/Tanzania.jpg', desc: 'Africa\'s highest peak at 5,895m — a bucket-list climb through five distinct ecological zones.' },
    { name: 'Ngorongoro',    img: '/images/Tanzania.jpg', desc: 'The world\'s largest intact volcanic caldera — a natural enclosure sheltering 30,000+ animals.' },
    { name: 'Selous',        img: '/images/Tanzania.jpg', desc: 'Africa\'s largest game reserve — remote, wild, and home to more elephants than anywhere on the continent.' },
  ],
  'discover-gh': [
    { name: 'Accra',         img: '/images/Ghana.jpg', desc: 'Dynamic capital city — Afrobeats culture, vibrant markets, art galleries, and incredible street food.' },
    { name: 'Cape Coast',    img: '/images/Ghana.jpg', desc: 'UNESCO Heritage coastline — historic slave castles, Kakum canopy walk, and pristine beaches.' },
    { name: 'Kumasi',        img: '/images/Ghana.jpg', desc: 'Heart of the Ashanti Kingdom — traditional crafts, kente weaving, and the Kejetia Market.' },
    { name: 'Volta Region',  img: '/images/Ghana.jpg', desc: 'Breathtaking landscapes — waterfalls, Lake Volta, and the Wli Falls, Ghana\'s highest waterfall.' },
    { name: 'Northern Ghana',img: '/images/Ghana.jpg', desc: 'Mole National Park, mud-brick mosques, and the ancient Larabanga Mosque — Ghana\'s oldest.' },
  ],
  'discover-za': [
    { name: 'Cape Town',     img: '/images/Southafrica.jpg', desc: 'One of the world\'s most beautiful cities — Table Mountain, Boulders Beach penguins, and the Cape Winelands.' },
    { name: 'Kruger',        img: '/images/Southafrica.jpg', desc: 'Africa\'s premier safari destination — 20,000 sq km of Big Five wilderness.' },
    { name: 'Garden Route',  img: '/images/Southafrica.jpg', desc: 'South Africa\'s most scenic coastal drive — forests, lagoons, whale watching, and charming towns.' },
    { name: 'Johannesburg',  img: '/images/Southafrica.jpg', desc: 'The economic powerhouse — Soweto, Apartheid Museum, and a world-class food and arts scene.' },
    { name: 'Drakensberg',   img: '/images/Southafrica.jpg', desc: 'The Dragon Mountains — spectacular hiking, ancient San rock art, and breathtaking amphitheatre views.' },
  ],
  'discover-ma': [
    { name: 'Marrakech',     img: '/images/Morroco.jpg', desc: 'The Red City — legendary Jemaa el-Fna square, labyrinthine souks, and stunning riads.' },
    { name: 'Fes',           img: '/images/Morroco.jpg', desc: 'The world\'s largest car-free urban area — medieval alleyways, famous tanneries, and historic madrasas.' },
    { name: 'Sahara Desert', img: '/images/Morroco.jpg', desc: 'Golden dunes of Erg Chebbi — camel treks, desert camps, and unforgettable Saharan sunrises.' },
    { name: 'Chefchaouen',   img: '/images/Morroco.jpg', desc: 'The legendary Blue City — a dreamlike medina painted in shades of blue in the Rif Mountains.' },
    { name: 'Essaouira',     img: '/images/Morroco.jpg', desc: 'Windswept Atlantic coastal city — Portuguese ramparts, vibrant arts scene, and fresh seafood.' },
  ],
  'discover-ug': [
    { name: 'Bwindi',        img: '/images/ajaaibu-91xw4_T51mE-unsplash.jpg', desc: 'Impenetrable Forest — home to almost half the world\'s remaining mountain gorillas.' },
    { name: 'Jinja',         img: '/images/ajaaibu-91xw4_T51mE-unsplash.jpg', desc: 'Source of the Nile — world-class white-water rafting, kayaking, and bungee jumping.' },
    { name: 'Queen Elizabeth',img: '/images/ajaaibu-91xw4_T51mE-unsplash.jpg', desc: 'Famous for tree-climbing lions and massive hippo pods along the Kazinga Channel.' },
    { name: 'Kibale Forest', img: '/images/ajaaibu-91xw4_T51mE-unsplash.jpg', desc: 'The world\'s best place to trek chimpanzees — 13 primate species in tropical paradise.' },
    { name: 'Kampala',       img: '/images/ajaaibu-91xw4_T51mE-unsplash.jpg', desc: 'Uganda\'s vibrant capital — seven hills, bustling markets, and a thriving food and nightlife scene.' },
  ],
  'discover-ng': [
    { name: 'Lagos',         img: '/images/al-abelarde-JTL1sXlJz2U-unsplash.jpg', desc: 'Africa\'s largest city — relentless energy, world-class restaurants, beaches, art, and nightlife.' },
    { name: 'Abuja',         img: '/images/al-abelarde-JTL1sXlJz2U-unsplash.jpg', desc: 'The planned capital — striking modernist architecture, the National Mosque, and Aso Rock.' },
    { name: 'Calabar',       img: '/images/al-abelarde-JTL1sXlJz2U-unsplash.jpg', desc: 'Host of West Africa\'s biggest street party — the Calabar Festival every December.' },
    { name: 'Yankari',       img: '/images/al-abelarde-JTL1sXlJz2U-unsplash.jpg', desc: 'Nigeria\'s premier safari park — elephants, baboons, and warm natural spring pools.' },
    { name: 'Benin City',    img: '/images/al-abelarde-JTL1sXlJz2U-unsplash.jpg', desc: 'Ancient Benin Kingdom — world-famous bronze sculptures and a rich royal heritage.' },
  ],
  'discover-eg': [
    { name: 'Cairo',         img: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=800&q=80', desc: 'The City of a Thousand Minarets — the Pyramids of Giza, Egyptian Museum, and Khan el-Khalili bazaar.' },
    { name: 'Luxor',         img: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=800&q=80', desc: 'The world\'s greatest open-air museum — Karnak, Valley of the Kings, and Hatshepsut\'s temple.' },
    { name: 'Aswan',         img: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=800&q=80', desc: 'Nubian culture, Abu Simbel temples, and the High Dam on the banks of the Nile.' },
    { name: 'Red Sea Coast', img: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=800&q=80', desc: 'Hurghada and Sharm el-Sheikh — world-class coral reefs, crystal waters, and luxury beach resorts.' },
    { name: 'Alexandria',    img: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=800&q=80', desc: 'The Mediterranean jewel — ancient library, Catacombs of Kom el Shoqafa, and Qaitbay Citadel.' },
  ],
}

// ── PER-COUNTRY CULTURE ───────────────────────────────────────────
const COUNTRY_CULTURE = {
  'discover-rw': {
    overview: 'Rwanda\'s culture is defined by unity, resilience, and a deep respect for community. The concept of "Ndi Umunyarwanda" (I am Rwandan) transcends ethnic divisions and drives the nation\'s remarkable post-1994 transformation.',
    items: [
      { emoji: '🥁', title: 'Intore Dance', desc: 'Rwanda\'s traditional warrior dance — a powerful performance of drumming, singing, and acrobatic movement performed at national celebrations.' },
      { emoji: '🧺', title: 'Imigongo Art', desc: 'Unique geometric cow-dung art painted in black, white, and red — a centuries-old Rwandan tradition now sold worldwide.' },
      { emoji: '🌿', title: 'Umuganda', desc: 'Monthly community work day where all Rwandans come together to clean, build, and improve their communities — a powerful national tradition.' },
      { emoji: '🎋', title: 'Umuganura', desc: 'Rwanda\'s national harvest festival — a celebration of gratitude, food, and cultural heritage held every August.' },
    ],
  },
  'discover-ke': {
    overview: 'Kenya is a mosaic of over 40 ethnic groups, each with distinct languages, traditions, and ceremonies. From the iconic Maasai warriors to the Swahili coastal culture, Kenya\'s diversity is its greatest strength.',
    items: [
      { emoji: '🦁', title: 'Maasai Warriors', desc: 'The iconic Maasai people — known for their distinctive red shukas, beadwork, and the adumu jumping dance performed at ceremonies.' },
      { emoji: '🎵', title: 'Benga Music', desc: 'Kenya\'s signature music genre — a fusion of traditional Luo rhythms with electric guitar, born in the 1960s and still thriving today.' },
      { emoji: '🏺', title: 'Swahili Culture', desc: 'The coastal Swahili civilization blends African, Arab, and Indian influences — visible in architecture, cuisine, and the Kiswahili language.' },
      { emoji: '🎭', title: 'Lamu Festival', desc: 'Annual cultural festival on Lamu Island celebrating Swahili heritage through dhow races, poetry, and traditional music.' },
    ],
  },
  'discover-tz': {
    overview: 'Tanzania is home to over 120 ethnic groups united by Kiswahili — one of Africa\'s great lingua francas. From the Maasai of the northern plains to the Chagga of Kilimanjaro and the Swahili of Zanzibar, culture runs deep.',
    items: [
      { emoji: '🌺', title: 'Zanzibar Spice Culture', desc: 'The Spice Island\'s history as a trading hub created a unique blend of African, Arab, Indian, and Portuguese influences.' },
      { emoji: '🥁', title: 'Taarab Music', desc: 'Zanzibar\'s signature music — a hypnotic blend of Arabic, Indian, and African rhythms performed at weddings and celebrations.' },
      { emoji: '🦒', title: 'Maasai Heritage', desc: 'Northern Tanzania\'s Maasai communities maintain ancient pastoral traditions alongside modern life near the Serengeti.' },
      { emoji: '🎨', title: 'Tingatinga Art', desc: 'Tanzania\'s iconic painting style — bold, colorful depictions of African wildlife and village life originating in Dar es Salaam.' },
    ],
  },
  'discover-gh': {
    overview: 'Ghana is the cultural heartbeat of West Africa — birthplace of Afrobeats, home of the Ashanti Kingdom, and a beacon of Pan-African identity. The warmth of Ghanaian hospitality is legendary across the continent.',
    items: [
      { emoji: '👑', title: 'Ashanti Kingdom', desc: 'One of Africa\'s most powerful historic kingdoms — the Golden Stool, kente cloth, and royal traditions still alive today in Kumasi.' },
      { emoji: '🎵', title: 'Highlife & Afrobeats', desc: 'Ghana is the birthplace of Highlife music and a major force in the global Afrobeats movement — music is everywhere.' },
      { emoji: '🧵', title: 'Kente Weaving', desc: 'The iconic hand-woven kente cloth — each pattern carries meaning and is worn at celebrations, funerals, and royal ceremonies.' },
      { emoji: '🎭', title: 'Homowo Festival', desc: 'The Ga people\'s harvest festival — "hooting at hunger" — celebrated with traditional foods, drumming, and ancestral rites.' },
    ],
  },
  'discover-za': {
    overview: 'South Africa\'s Rainbow Nation identity reflects 11 official languages and a rich tapestry of Zulu, Xhosa, Sotho, Afrikaner, Cape Malay, and many other cultures — all shaped by a complex and powerful history.',
    items: [
      { emoji: '🌈', title: 'Rainbow Nation', desc: 'Archbishop Desmond Tutu\'s term for post-apartheid South Africa — a nation celebrating diversity, reconciliation, and shared humanity.' },
      { emoji: '🥁', title: 'Zulu Culture', desc: 'The Zulu nation — South Africa\'s largest ethnic group — known for their warrior history, beadwork, and the Reed Dance ceremony.' },
      { emoji: '🍷', title: 'Cape Malay Heritage', desc: 'Cape Town\'s Cape Malay community brought spices, architecture, and cuisine that define the city\'s unique cultural identity.' },
      { emoji: '🎵', title: 'Kwaito & Amapiano', desc: 'South Africa gave the world Kwaito and Amapiano — two of the most influential African music genres of the modern era.' },
    ],
  },
  'discover-ma': {
    overview: 'Morocco sits at the crossroads of Africa, Arabia, and Europe — a civilization shaped by Berber, Arab, Andalusian, and French influences over millennia. Hospitality, craftsmanship, and spiritual life define Moroccan culture.',
    items: [
      { emoji: '🫖', title: 'Mint Tea Ceremony', desc: 'Moroccan mint tea is more than a drink — it\'s a ritual of hospitality poured three times with theatrical flair.' },
      { emoji: '🏺', title: 'Zellige Tilework', desc: 'Intricate hand-cut mosaic tiles found in every mosque, palace, and riad — a 1,000-year-old Moroccan art form.' },
      { emoji: '🎵', title: 'Gnawa Music', desc: 'Ancient spiritual music of sub-Saharan origin — hypnotic rhythms used in healing ceremonies and now celebrated at the Essaouira Festival.' },
      { emoji: '🐪', title: 'Berber Heritage', desc: 'The indigenous Amazigh (Berber) people have shaped North African culture for over 10,000 years — their language and traditions are experiencing a proud revival.' },
    ],
  },
  'discover-ug': {
    overview: 'Uganda\'s culture is as diverse as its landscapes — over 50 ethnic groups including the Baganda, Acholi, Banyankole, and Basoga each bring unique traditions, languages, and ceremonies to the Pearl of Africa.',
    items: [
      { emoji: '👑', title: 'Buganda Kingdom', desc: 'The Buganda Kingdom — Uganda\'s largest traditional kingdom — with the Kabaka (King) at its centre and the Kasubi Tombs as a UNESCO heritage site.' },
      { emoji: '🥁', title: 'Kiganda Music', desc: 'Traditional Kiganda music features the endingidi (tube fiddle), amadinda (xylophone), and engoma drums — performed at royal ceremonies.' },
      { emoji: '🎭', title: 'Imbalu Ceremony', desc: 'The Bagisu people\'s male initiation ceremony — a powerful rite of passage held every even year in the Mount Elgon region.' },
      { emoji: '🌿', title: 'Barkcloth Making', desc: 'Uganda\'s UNESCO-listed barkcloth tradition — cloth made from fig tree bark used in royal ceremonies and cultural dress.' },
    ],
  },
  'discover-ng': {
    overview: 'Nigeria is Africa\'s cultural superpower — with over 250 ethnic groups, the world\'s most-watched African film industry (Nollywood), and a music scene that has conquered the globe through Afrobeats.',
    items: [
      { emoji: '🎬', title: 'Nollywood', desc: 'The world\'s second-largest film industry by volume — Nigerian movies reach 500 million viewers across Africa and the diaspora.' },
      { emoji: '🎵', title: 'Afrobeats Global', desc: 'Nigeria is the undisputed home of Afrobeats — Burna Boy, Wizkid, Davido, and Tems have taken Nigerian music to every continent.' },
      { emoji: '🏺', title: 'Benin Bronzes', desc: 'The ancient Benin Kingdom\'s bronze sculptures are among the world\'s greatest art treasures — now being repatriated from European museums.' },
      { emoji: '🎭', title: 'Eyo Festival', desc: 'Lagos\'s iconic masquerade festival — white-robed Eyo masquerades parade through the city in a spectacular display of Yoruba heritage.' },
    ],
  },
  'discover-eg': {
    overview: 'Egypt is the cradle of one of humanity\'s greatest civilizations — 5,000 years of pharaonic history, Islamic architecture, Coptic Christianity, and a modern Arab identity all coexist along the banks of the Nile.',
    items: [
      { emoji: '🏛️', title: 'Pharaonic Legacy', desc: 'The pyramids, temples, and tombs of ancient Egypt represent one of humanity\'s greatest architectural and cultural achievements.' },
      { emoji: '🕌', title: 'Islamic Cairo', desc: 'The City of a Thousand Minarets — medieval mosques, madrasas, and the Al-Azhar University, one of the world\'s oldest.' },
      { emoji: '🎵', title: 'Om Kalthoum Legacy', desc: 'The legendary Egyptian singer Om Kalthoum remains the most beloved voice in Arab music history — her concerts drew millions.' },
      { emoji: '🎭', title: 'Whirling Dervishes', desc: 'The Sufi spiritual practice of Tanoura — spinning dancers in colourful skirts performing meditative whirling ceremonies in Cairo.' },
    ],
  },
}

// ── PER-COUNTRY FOOD & DRINK ──────────────────────────────────────────────
const COUNTRY_FOOD = {
  'discover-rw': {
    overview: 'Rwandan cuisine is hearty, fresh, and deeply rooted in the land. Meals centre on locally grown staples like beans, plantains, and sweet potatoes, complemented by grilled meats and Rwanda\'s world-famous specialty coffee.',
    dishes: [
      { emoji: '🫘', name: 'Isombe', desc: 'Cassava leaves cooked with eggplant, spinach, and peanuts — a rich, earthy Rwandan staple.' },
      { emoji: '🍢', name: 'Brochettes', desc: 'Grilled meat skewers — goat, beef, or pork — served at roadside stalls and restaurants across the country.' },
      { emoji: '🍌', name: 'Matoke', desc: 'Steamed green bananas — a filling staple served alongside beans, meat stews, and vegetable dishes.' },
      { emoji: '☕', name: 'Rwandan Coffee', desc: 'World-class single-origin specialty coffee grown on the volcanic slopes — among the finest beans on the planet.' },
      { emoji: '🍺', name: 'Urwagwa', desc: 'Traditional banana beer brewed from fermented bananas — a cultural staple at ceremonies and celebrations.' },
      { emoji: '🥜', name: 'Akabenz', desc: 'Roasted groundnuts sold by street vendors — the perfect snack while exploring Kigali\'s vibrant streets.' },
    ],
  },
  'discover-ke': {
    overview: 'Kenyan food reflects the country\'s diversity — from the coastal Swahili cuisine influenced by Arab and Indian traders to the hearty upcountry stews of the Kikuyu and the milk-and-blood diet of the Maasai.',
    dishes: [
      { emoji: '🥩', name: 'Nyama Choma', desc: 'Slow-roasted goat or beef — Kenya\'s national dish, best enjoyed with cold Tusker beer at a local joint.' },
      { emoji: '🌽', name: 'Ugali', desc: 'Stiff maize porridge — the cornerstone of Kenyan meals, eaten with sukuma wiki (kale) and stew.' },
      { emoji: '🍛', name: 'Pilau', desc: 'Fragrant spiced rice cooked with meat and whole spices — a Swahili coastal classic with Indian roots.' },
      { emoji: '🫘', name: 'Githeri', desc: 'Boiled maize and beans — a simple, nutritious dish eaten across Kenya at home and in local eateries.' },
      { emoji: '🥭', name: 'Tropical Fruits', desc: 'Mangoes, passion fruit, pineapple, and papaya — fresh, cheap, and abundant at every market.' },
      { emoji: '🍵', name: 'Chai', desc: 'Kenyan spiced milk tea — brewed strong with ginger and cardamom, served at every meal and roadside stop.' },
    ],
  },
  'discover-tz': {
    overview: 'Tanzanian cuisine blends African, Arab, Indian, and Portuguese influences — especially on Zanzibar, where centuries of spice trade created one of the world\'s most aromatic food cultures.',
    dishes: [
      { emoji: '🍢', name: 'Zanzibar Pizza', desc: 'A street food icon — thin dough folded around eggs, meat, and vegetables, cooked on a griddle at Forodhani Gardens.' },
      { emoji: '🍛', name: 'Pilau wa Zanzibar', desc: 'Zanzibar\'s legendary spiced rice — cooked with cloves, cinnamon, cardamom, and slow-braised meat.' },
      { emoji: '🥥', name: 'Urojo Soup', desc: 'Zanzibar mix — a tangy, coconut-based soup loaded with bhajias, potatoes, and mango chutney.' },
      { emoji: '🌽', name: 'Ugali na Samaki', desc: 'Maize porridge with fresh grilled fish — a staple along Tanzania\'s vast lake and ocean coastlines.' },
      { emoji: '🍌', name: 'Ndizi Nyama', desc: 'Plantains cooked with meat in a rich tomato and coconut sauce — a Tanzanian comfort food classic.' },
      { emoji: '🧃', name: 'Sugarcane Juice', desc: 'Freshly pressed sugarcane juice served ice-cold — the most refreshing drink on a hot Tanzanian afternoon.' },
    ],
  },
  'discover-gh': {
    overview: 'Ghanaian food is bold, flavourful, and deeply communal. Meals are built around starchy staples paired with rich soups and stews — and the food culture is inseparable from Ghanaian social life.',
    dishes: [
      { emoji: '🍲', name: 'Jollof Rice', desc: 'Ghana\'s legendary one-pot rice dish — smoky, spiced, and the centrepiece of every celebration. (Yes, Ghanaian Jollof wins.)' },
      { emoji: '🥜', name: 'Groundnut Soup', desc: 'Rich peanut-based soup with chicken or goat — served with fufu and eaten with your hands in true Ghanaian style.' },
      { emoji: '🍌', name: 'Kelewele', desc: 'Spiced fried plantains — a popular street snack seasoned with ginger, chilli, and spices.' },
      { emoji: '🐟', name: 'Grilled Tilapia', desc: 'Fresh tilapia grilled over charcoal and served with banku or kenkey — a staple along Ghana\'s coast and lakeside.' },
      { emoji: '🫓', name: 'Banku & Okro', desc: 'Fermented corn and cassava dough served with okra stew — a beloved Ghanaian combination.' },
      { emoji: '🍺', name: 'Club Beer', desc: 'Ghana\'s iconic lager — cold Club Beer is the social lubricant of choice at chop bars and beach spots.' },
    ],
  },
  'discover-za': {
    overview: 'South African cuisine is as diverse as its people — from Cape Malay curries and Zulu umngqusho to Afrikaner braai culture and world-class Winelands dining. It\'s one of the most exciting food destinations on the continent.',
    dishes: [
      { emoji: '🔥', name: 'Braai', desc: 'South Africa\'s sacred barbecue tradition — more than just grilling, it\'s a social institution that unites the Rainbow Nation.' },
      { emoji: '🌭', name: 'Boerewors', desc: 'Spiced farmer\'s sausage coiled on the braai — a South African icon made from beef and pork with coriander and spices.' },
      { emoji: '🥘', name: 'Bobotie', desc: 'Cape Malay spiced minced meat baked with an egg custard topping — South Africa\'s unofficial national dish.' },
      { emoji: '🍢', name: 'Biltong', desc: 'Air-dried cured meat — beef, game, or ostrich — the ultimate South African snack found in every home and shop.' },
      { emoji: '🍷', name: 'Cape Wines', desc: 'Stellenbosch, Franschhoek, and Paarl produce world-class Pinotage, Chenin Blanc, and Cabernet Sauvignon.' },
      { emoji: '🍮', name: 'Malva Pudding', desc: 'Sticky, sweet baked pudding soaked in cream sauce — the ultimate South African dessert comfort food.' },
    ],
  },
  'discover-ma': {
    overview: 'Moroccan cuisine is one of the world\'s great food traditions — a symphony of spices, slow cooking, and centuries of Berber, Arab, and Andalusian influence. Eating in Morocco is always an event.',
    dishes: [
      { emoji: '🫕', name: 'Tagine', desc: 'Slow-cooked stew in a conical clay pot — lamb with prunes, chicken with preserved lemon, or vegetable — always aromatic.' },
      { emoji: '🥘', name: 'Couscous', desc: 'Morocco\'s national dish — steamed semolina topped with vegetables and meat, traditionally served on Fridays.' },
      { emoji: '🥗', name: 'Pastilla', desc: 'A flaky pastry filled with pigeon or chicken, almonds, and spices — dusted with cinnamon and sugar. Sweet and savoury perfection.' },
      { emoji: '🍞', name: 'Msemen', desc: 'Flaky square flatbread cooked on a griddle — eaten for breakfast with argan oil honey and mint tea.' },
      { emoji: '🫖', name: 'Mint Tea', desc: 'Moroccan mint tea poured from height to create froth — a ritual of hospitality served three times at every visit.' },
      { emoji: '🍊', name: 'Fresh Orange Juice', desc: 'Freshly squeezed Moroccan oranges — sold for pennies at every market stall and the best juice you\'ll ever taste.' },
    ],
  },
  'discover-ug': {
    overview: 'Ugandan food is wholesome, filling, and deeply tied to the land. The fertile soil of the Pearl of Africa produces an abundance of matoke, groundnuts, and fresh fish from Lake Victoria and the Nile.',
    dishes: [
      { emoji: '🍌', name: 'Matoke', desc: 'Steamed green bananas — Uganda\'s most beloved staple, served with groundnut stew or meat sauce at every meal.' },
      { emoji: '🥜', name: 'Groundnut Stew', desc: 'Rich peanut-based stew with chicken, beef, or vegetables — poured over matoke or rice for a hearty Ugandan meal.' },
      { emoji: '🐟', name: 'Nile Perch', desc: 'Fresh Nile perch from Lake Victoria — grilled, fried, or stewed and served with posho and vegetables.' },
      { emoji: '🍢', name: 'Rolex', desc: 'Uganda\'s iconic street food — a chapati rolled around a fried egg omelette with vegetables. Cheap, delicious, everywhere.' },
      { emoji: '🍠', name: 'Posho', desc: 'Stiff maize porridge — the everyday staple eaten with beans, stew, or vegetables across Uganda.' },
      { emoji: '🍺', name: 'Waragi', desc: 'Uganda\'s traditional gin distilled from bananas or cassava — the local spirit of choice at celebrations.' },
    ],
  },
  'discover-ng': {
    overview: 'Nigerian cuisine is one of Africa\'s most diverse and flavourful — with over 250 ethnic groups each contributing unique dishes, spices, and cooking traditions. Nigerian food has gone global through the diaspora.',
    dishes: [
      { emoji: '🍲', name: 'Jollof Rice', desc: 'Nigeria\'s smoky, party-style Jollof — cooked over firewood for that signature bottom pot flavour. The original and the best.' },
      { emoji: '🥘', name: 'Egusi Soup', desc: 'Ground melon seed soup with leafy greens, palm oil, and assorted meats — eaten with pounded yam or eba.' },
      { emoji: '🍖', name: 'Suya', desc: 'Spiced grilled beef skewers coated in yaji spice mix — Nigeria\'s most beloved street food, eaten late at night.' },
      { emoji: '🫓', name: 'Pounded Yam & Egusi', desc: 'The ultimate Nigerian combination — smooth pounded yam with rich egusi soup, eaten with your hands.' },
      { emoji: '🐟', name: 'Pepper Soup', desc: 'Fiery, aromatic broth with fish, goat, or chicken — Nigeria\'s go-to remedy for everything from colds to hangovers.' },
      { emoji: '🥤', name: 'Chapman', desc: 'Nigeria\'s iconic cocktail — a mix of Fanta, Sprite, Angostura bitters, and cucumber. The drink of Lagos parties.' },
    ],
  },
  'discover-eg': {
    overview: 'Egyptian cuisine is one of the oldest in the world — shaped by 5,000 years of civilization along the Nile. Simple, nourishing, and deeply flavourful, Egyptian food is the soul food of the Arab world.',
    dishes: [
      { emoji: '🫘', name: 'Ful Medames', desc: 'Slow-cooked fava beans with olive oil, lemon, and cumin — Egypt\'s national breakfast eaten by everyone from farmers to presidents.' },
      { emoji: '🥙', name: 'Koshari', desc: 'Egypt\'s ultimate street food — rice, lentils, pasta, and chickpeas topped with spiced tomato sauce and crispy onions.' },
      { emoji: '🥙', name: 'Shawarma', desc: 'Slow-roasted meat shaved into flatbread with tahini and pickles — Cairo\'s most popular late-night street food.' },
      { emoji: '🍆', name: 'Moussaka', desc: 'Egyptian-style baked aubergine with spiced minced meat and tomato sauce — a hearty, comforting classic.' },
      { emoji: '🍵', name: 'Karkadeh', desc: 'Hibiscus flower tea served hot or cold — deep red, tart, and refreshing. Egypt\'s most beloved traditional drink.' },
      { emoji: '🍮', name: 'Om Ali', desc: 'Egypt\'s national dessert — a warm bread pudding with nuts, raisins, and cream. Named after a legendary Egyptian queen.' },
    ],
  },
}

// ── PER-COUNTRY CLIMATE ────────────────────────────────────────────────────
const COUNTRY_CLIMATE = {
  'discover-rw': {
    overview: 'Rwanda enjoys a mild, temperate climate year-round thanks to its high altitude — temperatures rarely exceed 27°C or drop below 15°C. There are two rainy and two dry seasons.',
    seasons: [
      { name: 'Long Dry Season', months: 'Jun – Sep', emoji: '☀️', desc: 'Best time to visit. Clear skies, ideal for gorilla trekking, safaris, and hiking. Book permits months in advance.' },
      { name: 'Short Dry Season', months: 'Dec – Feb', emoji: '🌤️', desc: 'Another excellent window for wildlife and trekking. Slightly cooler nights in higher elevations.' },
      { name: 'Long Rains', months: 'Mar – May', emoji: '🌧️', desc: 'Heavy afternoon rains. Lush green landscapes. Lower tourist numbers and reduced permit prices.' },
      { name: 'Short Rains', months: 'Oct – Nov', emoji: '🌦️', desc: 'Light showers, mostly in the afternoon. Still a good time to visit with fewer crowds.' },
    ],
    tip: 'Pack layers — mornings and evenings in Volcanoes National Park can be cold (10–12°C). Always carry a light rain jacket.',
  },
  'discover-ke': {
    overview: 'Kenya has two main seasons — the long rains and the dry season. The climate varies dramatically by region, from the hot coast to the cool highlands and the arid north.',
    seasons: [
      { name: 'Peak Dry Season', months: 'Jul – Oct', emoji: '☀️', desc: 'Best for the Great Migration river crossings in the Maasai Mara. Hot and dry with excellent game viewing.' },
      { name: 'Cool Dry Season', months: 'Jan – Feb', emoji: '🌤️', desc: 'Warm and dry. Excellent wildlife viewing across all parks. Calving season in the Mara.' },
      { name: 'Long Rains', months: 'Apr – Jun', emoji: '🌧️', desc: 'Heavy rains, especially on the coast and highlands. Some roads become difficult. Lush and green.' },
      { name: 'Short Rains', months: 'Nov – Dec', emoji: '🌦️', desc: 'Short afternoon showers. Still good for wildlife. Wildebeest begin moving south from the Mara.' },
    ],
    tip: 'The Kenyan coast is hot year-round (28–34°C). The highlands around Nairobi are cooler (18–24°C). Always pack sunscreen and insect repellent.',
  },
  'discover-tz': {
    overview: 'Tanzania\'s climate varies by region — the Serengeti is warm and dry in peak season, Zanzibar is tropical year-round, and Kilimanjaro creates its own weather systems.',
    seasons: [
      { name: 'Peak Dry Season', months: 'Jun – Oct', emoji: '☀️', desc: 'Best for Serengeti safaris and Kilimanjaro climbs. Dry, warm, and excellent game viewing across all parks.' },
      { name: 'Short Dry Season', months: 'Jan – Feb', emoji: '🌤️', desc: 'Wildebeest calving season in the southern Serengeti. Hot and dry — great for photography.' },
      { name: 'Long Rains', months: 'Mar – May', emoji: '🌧️', desc: 'Heavy rains across most of Tanzania. Some lodges close. Zanzibar\'s southeast coast gets rough seas.' },
      { name: 'Short Rains', months: 'Nov – Dec', emoji: '🌦️', desc: 'Short rains, mostly in the afternoon. Zanzibar\'s northwest coast is calm and beautiful.' },
    ],
    tip: 'Zanzibar is warm year-round (25–32°C). Kilimanjaro summit temperatures can drop to -20°C — proper gear is essential.',
  },
  'discover-gh': {
    overview: 'Ghana has a tropical climate with two rainy seasons in the south and one in the north. The harmattan wind from the Sahara brings dry, dusty conditions from November to March.',
    seasons: [
      { name: 'Dry Season', months: 'Nov – Mar', emoji: '☀️', desc: 'Best time to visit. Hot and dry with the harmattan wind. Excellent for beaches, wildlife, and cultural festivals.' },
      { name: 'Minor Dry Season', months: 'Aug', emoji: '🌤️', desc: 'Brief dry spell between the two rainy seasons. Good for travel in the south.' },
      { name: 'Major Rains', months: 'Apr – Jul', emoji: '🌧️', desc: 'Heavy rains in the south. Lush green landscapes. Some roads in rural areas become difficult.' },
      { name: 'Minor Rains', months: 'Sep – Oct', emoji: '🌦️', desc: 'Lighter rains across the country. Still warm and manageable for travel.' },
    ],
    tip: 'Ghana is hot year-round (25–35°C). The harmattan season (Dec–Feb) brings dusty haze — pack lip balm and moisturiser.',
  },
  'discover-za': {
    overview: 'South Africa has diverse climates — Cape Town has a Mediterranean climate with wet winters, while Kruger and the northeast are hot and dry in winter (best for safaris) and wet in summer.',
    seasons: [
      { name: 'Winter / Safari Season', months: 'May – Sep', emoji: '☀️', desc: 'Best for Kruger safaris — dry, cool, and animals gather at waterholes. Cape Town gets rain but stays mild.' },
      { name: 'Cape Town Summer', months: 'Nov – Mar', emoji: '🌤️', desc: 'Hot, dry, and perfect for Cape Town, the Garden Route, and the Winelands. Kruger is green but game harder to spot.' },
      { name: 'Shoulder Season', months: 'Apr & Oct', emoji: '🌦️', desc: 'Excellent transitional months — fewer crowds, good prices, and pleasant temperatures across the country.' },
      { name: 'Cape Winter', months: 'Jun – Aug', emoji: '🌧️', desc: 'Cape Town\'s rainy season — dramatic storms, whale watching season, and cosy Winelands experiences.' },
    ],
    tip: 'South Africa spans multiple climate zones. Always pack layers — Cape Town evenings can be cold even in summer, while Kruger midday temperatures exceed 40°C in summer.',
  },
  'discover-ma': {
    overview: 'Morocco has three distinct climate zones — the Mediterranean coast, the Atlantic coast, and the Sahara interior. Spring and autumn are ideal for most destinations.',
    seasons: [
      { name: 'Spring', months: 'Mar – May', emoji: '🌸', desc: 'Best time to visit. Mild temperatures, wildflowers in the Atlas, and perfect conditions for desert and city exploration.' },
      { name: 'Autumn', months: 'Sep – Nov', emoji: '🍂', desc: 'Another excellent window — cooler than summer, warm desert nights, and the date harvest season in the south.' },
      { name: 'Summer', months: 'Jun – Aug', emoji: '🌡️', desc: 'Extremely hot inland (40°C+) and in the Sahara. Coastal cities like Essaouira and Agadir are cooler and breezy.' },
      { name: 'Winter', months: 'Dec – Feb', emoji: '❄️', desc: 'Cold in the Atlas Mountains (snow possible). Mild on the coast. Marrakech and Fes are cool but manageable.' },
    ],
    tip: 'The Sahara can reach 50°C in summer — visit between October and April. Always carry a scarf for dusty desert winds and cool evenings.',
  },
  'discover-ug': {
    overview: 'Uganda has a relatively stable tropical climate year-round, moderated by its high altitude. Two dry seasons offer the best conditions for gorilla trekking and wildlife viewing.',
    seasons: [
      { name: 'Long Dry Season', months: 'Jun – Sep', emoji: '☀️', desc: 'Best for gorilla trekking in Bwindi and Mgahinga. Dry trails, clear skies, and excellent wildlife viewing.' },
      { name: 'Short Dry Season', months: 'Dec – Feb', emoji: '🌤️', desc: 'Another good window for trekking and safaris. Slightly cooler and less humid than the long dry season.' },
      { name: 'Long Rains', months: 'Mar – May', emoji: '🌧️', desc: 'Heavy rains make some trails muddy. Lush and green. Fewer tourists and lower permit prices.' },
      { name: 'Short Rains', months: 'Oct – Nov', emoji: '🌦️', desc: 'Light afternoon showers. Still possible to trek but trails can be slippery in the forest.' },
    ],
    tip: 'Bwindi Impenetrable Forest is cool and misty year-round (7–20°C). Always pack waterproof boots, rain gear, and warm layers for gorilla trekking.',
  },
  'discover-ng': {
    overview: 'Nigeria has a tropical climate with distinct wet and dry seasons. The south is humid and rainy, while the north is drier and hotter. The harmattan wind brings dusty, dry conditions from November to February.',
    seasons: [
      { name: 'Dry Season', months: 'Nov – Mar', emoji: '☀️', desc: 'Best time to visit. Cooler temperatures, less humidity, and the Calabar Festival in December.' },
      { name: 'Early Rains', months: 'Apr – Jun', emoji: '🌦️', desc: 'Rains begin in the south. Still manageable for travel. Lush green landscapes emerge.' },
      { name: 'Peak Rains', months: 'Jul – Sep', emoji: '🌧️', desc: 'Heavy rains across the south. Lagos can experience flooding. Travel to the north is easier.' },
      { name: 'Harmattan', months: 'Dec – Feb', emoji: '💨', desc: 'Dry, dusty wind from the Sahara. Visibility reduced, skin gets dry — but temperatures are pleasant.' },
    ],
    tip: 'Lagos is hot and humid year-round (28–35°C). Pack light, breathable clothing and always carry water. The harmattan season requires moisturiser and lip balm.',
  },
  'discover-eg': {
    overview: 'Egypt is predominantly desert — hot and dry with very little rainfall. The Nile Valley and Mediterranean coast are more temperate. Winter (Oct–Apr) is the ideal time to visit most of Egypt.',
    seasons: [
      { name: 'Winter / Peak Season', months: 'Oct – Apr', emoji: '☀️', desc: 'Best time to visit. Mild temperatures (20–28°C) perfect for pyramids, Nile cruises, and desert exploration.' },
      { name: 'Spring', months: 'Mar – May', emoji: '🌸', desc: 'Warm and pleasant. The khamsin wind can bring sandstorms in March–April. Still good for sightseeing.' },
      { name: 'Summer', months: 'Jun – Sep', emoji: '🌡️', desc: 'Extremely hot (40–45°C) in Luxor and Aswan. The Red Sea coast is popular for diving. Avoid inland sites.' },
      { name: 'Nile Flood Season', months: 'Jul – Sep', emoji: '💧', desc: 'Historically the Nile flood season — now controlled by the Aswan Dam. Lush Delta landscapes.' },
    ],
    tip: 'Always carry water — dehydration is a real risk in Egyptian heat. Dress modestly when visiting mosques and temples. Sunrise visits to the Pyramids are magical and cooler.',
  },
}

// ── PER-COUNTRY TRAVEL INFO ─────────────────────────────────────────────────
const COUNTRY_TRAVEL_INFO = {
  'discover-rw': {
    visa:     { flag: '🛂', title: 'Visa', info: 'Visa on arrival available for most nationalities. E-visa available online at migration.gov.rw. East African citizens enter visa-free. Gorilla trekking permits must be booked separately in advance.' },
    currency: { flag: '💵', title: 'Currency', info: 'Rwandan Franc (RWF). USD widely accepted in hotels and lodges. ATMs available in Kigali and major towns. Credit cards accepted at upscale establishments. Carry cash for rural areas.' },
    safety:   { flag: '🛡️', title: 'Safety', info: 'Rwanda is one of Africa\'s safest countries. Kigali consistently ranks as the cleanest and safest city on the continent. Low crime rate. Plastic bags are banned — do not bring them into the country.' },
    language: { flag: '🗣️', title: 'Language', info: 'Kinyarwanda is the national language. English and French are official languages. English is widely spoken in Kigali, hotels, and tourist areas. Basic Kinyarwanda phrases are warmly appreciated.' },
    health:   { flag: '🏥', title: 'Health', info: 'Yellow fever vaccination required. Malaria prophylaxis recommended for all regions. Altitude sickness possible in Volcanoes National Park (2,400m+). Drink bottled water. Travel insurance strongly recommended.' },
  },
  'discover-ke': {
    visa:     { flag: '🛂', title: 'Visa', info: 'Kenya operates an eTA (Electronic Travel Authorisation) system — apply online before travel at etakenya.go.ke. East African Community citizens enter visa-free. Most nationalities approved within 72 hours.' },
    currency: { flag: '💵', title: 'Currency', info: 'Kenyan Shilling (KES). USD widely accepted in safari lodges and tourist areas. M-Pesa mobile money is ubiquitous. ATMs available in all major cities. Forex bureaus offer better rates than airport exchanges.' },
    safety:   { flag: '🛡️', title: 'Safety', info: 'Nairobi requires standard urban precautions — avoid displaying valuables and use reputable taxis. Safari areas are very safe. Northern border regions near Somalia and Ethiopia require caution. Check travel advisories.' },
    language: { flag: '🗣️', title: 'Language', info: 'Kiswahili and English are official languages. English is widely spoken in business, tourism, and education. Learning a few Swahili phrases (Jambo! Asante!) will earn you warm smiles everywhere.' },
    health:   { flag: '🏥', title: 'Health', info: 'Yellow fever certificate required if arriving from endemic countries. Malaria prophylaxis essential for safari areas. Typhoid and hepatitis A vaccinations recommended. Drink bottled water. Comprehensive travel insurance required.' },
  },
  'discover-tz': {
    visa:     { flag: '🛂', title: 'Visa', info: 'Tourist visa required for most nationalities — apply online at eservices.immigration.go.tz or on arrival at major entry points. Zanzibar uses the same visa as mainland Tanzania. East African citizens enter visa-free.' },
    currency: { flag: '💵', title: 'Currency', info: 'Tanzanian Shilling (TZS). USD widely accepted in tourist areas and for park fees. Zanzibar accepts USD freely. ATMs available in Dar es Salaam, Arusha, and Stone Town. Carry cash for remote areas.' },
    safety:   { flag: '🛡️', title: 'Safety', info: 'Tanzania is generally safe for tourists. Zanzibar is very safe. Dar es Salaam requires standard city precautions. Petty theft can occur in busy markets. Safari areas are extremely safe. Avoid walking alone at night in cities.' },
    language: { flag: '🗣️', title: 'Language', info: 'Kiswahili is the national language and one of Africa\'s great lingua francas. English is widely spoken in tourism and business. On Zanzibar, Arabic influence is strong. Learning basic Swahili is easy and rewarding.' },
    health:   { flag: '🏥', title: 'Health', info: 'Yellow fever certificate required if arriving from endemic countries. Malaria prophylaxis essential — Tanzania is high-risk. Kilimanjaro climbers should acclimatise properly. Drink bottled water. Comprehensive travel insurance essential.' },
  },
  'discover-gh': {
    visa:     { flag: '🛂', title: 'Visa', info: 'Visa on arrival available for most nationalities at Kotoka International Airport. ECOWAS citizens enter visa-free. Ghana Card required for Ghanaian diaspora. Apply for e-visa at ghanaimmigration.gov.gh before travel.' },
    currency: { flag: '💵', title: 'Currency', info: 'Ghanaian Cedi (GHS). USD and GBP can be exchanged at forex bureaus (better rates than banks). ATMs widely available in Accra and major cities. Mobile money (MTN MoMo) is widely used. Carry local currency for markets.' },
    safety:   { flag: '🛡️', title: 'Safety', info: 'Ghana is one of West Africa\'s most stable and safe countries. Accra is generally safe with standard urban precautions. Avoid displaying expensive items. Northern regions near Burkina Faso border require caution. Check current advisories.' },
    language: { flag: '🗣️', title: 'Language', info: 'English is the official language and widely spoken across the country. Over 80 local languages including Twi, Ga, Ewe, and Hausa. Twi is the most widely spoken local language — "Akwaaba" means welcome!' },
    health:   { flag: '🏥', title: 'Health', info: 'Yellow fever vaccination required. Malaria prophylaxis essential — Ghana is high-risk. Typhoid and hepatitis A vaccinations recommended. Drink bottled water only. Comprehensive travel insurance strongly recommended.' },
  },
  'discover-za': {
    visa:     { flag: '🛂', title: 'Visa', info: 'Visa-free entry for citizens of most Western countries, EU, and Commonwealth nations for up to 90 days. Apply for a visa at the nearest South African embassy if required. Passport must be valid for 30 days beyond departure.' },
    currency: { flag: '💵', title: 'Currency', info: 'South African Rand (ZAR). Credit and debit cards widely accepted everywhere. ATMs abundant in cities and towns. USD and EUR easily exchanged. Tipping is customary — 10-15% in restaurants, R20-50 for guides and porters.' },
    safety:   { flag: '🛡️', title: 'Safety', info: 'South Africa requires vigilance in cities — Johannesburg and Cape Town have areas to avoid. Use Uber rather than street taxis. Never leave valuables in cars. Safari areas and tourist zones are very safe. Always lock car doors while driving.' },
    language: { flag: '🗣️', title: 'Language', info: 'South Africa has 11 official languages. English is the language of business and tourism and widely understood. Zulu, Xhosa, Afrikaans, and Sotho are the most widely spoken. "Howzit" is the universal South African greeting.' },
    health:   { flag: '🏥', title: 'Health', info: 'Malaria risk in Kruger and Limpopo — prophylaxis recommended for safari areas. No yellow fever requirement unless arriving from endemic countries. Tap water is safe to drink in cities. Comprehensive travel insurance essential.' },
  },
  'discover-ma': {
    visa:     { flag: '🛂', title: 'Visa', info: 'Visa-free entry for citizens of EU, USA, UK, Canada, Australia, and most Western countries for up to 90 days. African Union passport holders may require a visa. Apply at the nearest Moroccan embassy if required.' },
    currency: { flag: '💵', title: 'Currency', info: 'Moroccan Dirham (MAD). Currency cannot be exported — exchange back before leaving. ATMs widely available. Credit cards accepted in hotels and restaurants. Cash essential for souks and medinas. Bargaining is expected in markets.' },
    safety:   { flag: '🛡️', title: 'Safety', info: 'Morocco is generally safe for tourists. Medinas can be overwhelming — use a licensed guide for first visits. Beware of unofficial guides and commission-based touts. Solo female travellers should dress modestly. Sahara tours are very safe.' },
    language: { flag: '🗣️', title: 'Language', info: 'Arabic (Darija dialect) and Tamazight (Berber) are official languages. French is widely spoken in business and tourism. Spanish is common in the north. English is increasingly spoken in tourist areas. Learning "Shukran" (thank you) goes a long way.' },
    health:   { flag: '🏥', title: 'Health', info: 'No mandatory vaccinations for most travellers. Hepatitis A and typhoid recommended. Drink bottled water — tap water is not recommended for tourists. Food hygiene in medinas varies — eat at busy, reputable stalls. Travel insurance recommended.' },
  },
  'discover-ug': {
    visa:     { flag: '🛂', title: 'Visa', info: 'East Africa Tourist Visa covers Uganda, Kenya, and Rwanda — excellent value for multi-country trips. Single-entry Uganda visa available on arrival or online at visas.immigration.go.ug. Gorilla permits must be booked well in advance.' },
    currency: { flag: '💵', title: 'Currency', info: 'Ugandan Shilling (UGX). USD widely accepted in hotels and lodges. ATMs available in Kampala and major towns. Mobile money (MTN and Airtel) widely used. Carry cash for rural areas and national park fees.' },
    safety:   { flag: '🛡️', title: 'Safety', info: 'Uganda is generally safe for tourists. Kampala requires standard urban precautions. Bwindi and safari areas are very safe. Avoid the DRC border regions. Check advisories for northern Uganda. Use reputable tour operators for all activities.' },
    language: { flag: '🗣️', title: 'Language', info: 'English and Kiswahili are official languages. Luganda is the most widely spoken local language in the south. Over 40 local languages spoken across the country. English is widely understood in Kampala and tourist areas.' },
    health:   { flag: '🏥', title: 'Health', info: 'Yellow fever vaccination required. Malaria prophylaxis essential — Uganda is high-risk. Gorilla trekking requires a health check — do not trek if you have a cold or illness (to protect the gorillas). Drink bottled water. Comprehensive travel insurance essential.' },
  },
  'discover-ng': {
    visa:     { flag: '🛂', title: 'Visa', info: 'Visa required for most nationalities — apply online at immigration.gov.ng or at Nigerian embassies. ECOWAS citizens enter visa-free. Business visa available for commercial visits. Allow 2-4 weeks for processing. Yellow fever certificate required.' },
    currency: { flag: '💵', title: 'Currency', info: 'Nigerian Naira (NGN). USD widely accepted in Lagos and Abuja hotels. Bureau de change offers better rates than banks. ATMs available but can be unreliable — carry backup cash. Mobile money and bank transfers widely used.' },
    safety:   { flag: '🛡️', title: 'Safety', info: 'Lagos and Abuja are manageable with standard precautions. Avoid displaying wealth. Use reputable drivers and avoid night travel. Northern states (Borno, Yobe, Zamfara) have active security concerns — avoid. Check current FCO/State Dept advisories before travel.' },
    language: { flag: '🗣️', title: 'Language', info: 'English is the official language and widely spoken. Over 500 local languages including Yoruba, Hausa, and Igbo. Pidgin English (Naija) is the informal lingua franca understood across the country. "How far?" is the universal Nigerian greeting.' },
    health:   { flag: '🏥', title: 'Health', info: 'Yellow fever vaccination required — carry your certificate. Malaria prophylaxis essential. Typhoid and hepatitis A vaccinations recommended. Drink bottled water only. Comprehensive travel insurance with medical evacuation cover strongly recommended.' },
  },
  'discover-eg': {
    visa:     { flag: '🛂', title: 'Visa', info: 'Visa on arrival available for most nationalities at Cairo, Luxor, and Hurghada airports. E-visa available online at visa2egypt.gov.eg. Sinai-only entry available for Red Sea resort visitors. Israeli passport holders may face restrictions.' },
    currency: { flag: '💵', title: 'Currency', info: 'Egyptian Pound (EGP). USD and EUR widely accepted in tourist areas. ATMs abundant in cities and tourist sites. Bargaining expected in bazaars and markets. Tipping (baksheesh) is an important part of Egyptian culture — always carry small notes.' },
    safety:   { flag: '🛡️', title: 'Safety', info: 'Major tourist sites (Cairo, Luxor, Aswan, Red Sea) are very safe with heavy security presence. Sinai Peninsula (outside Sharm el-Sheikh) requires caution. Western Desert border areas should be avoided. Petty scams target tourists in bazaars — stay alert.' },
    language: { flag: '🗣️', title: 'Language', info: 'Arabic is the official language. Egyptian Arabic dialect is widely understood across the Arab world. English is spoken in tourist areas, hotels, and by guides. French is understood by older Egyptians. Learning "Shukran" and "La shukran" (no thank you) is essential.' },
    health:   { flag: '🏥', title: 'Health', info: 'No mandatory vaccinations for most travellers. Hepatitis A and typhoid recommended. Drink bottled water only — tap water is not safe. Heat exhaustion is a real risk in summer — stay hydrated. Comprehensive travel insurance with medical evacuation recommended.' },
  },
}

const COUNTRY_DATA = {
  'discover-rw': {
    name: 'Rwanda', heroImage: '/images/Rwanda.jpg',
    description: 'The Land of a Thousand Hills — where mountain gorillas roam ancient rainforests, rolling green hills stretch to the horizon, and a resilient nation has built one of Africa\'s most inspiring success stories.',
    highlights: [
      { icon: 'globe', title: 'Mountain Gorillas', desc: 'Trek through Volcanoes National Park to encounter endangered mountain gorillas in their natural habitat.' },
      { icon: 'map', title: 'Nyungwe Forest', desc: "One of Africa's oldest rainforests — home to chimpanzees, colobus monkeys, and 300+ bird species." },
      { icon: 'location', title: 'Thousand Hills', desc: "Rwanda's iconic rolling green hills create some of the most breathtaking landscapes on the continent." },
      { icon: 'star', title: 'Kigali City', desc: "One of Africa's cleanest and safest capitals — vibrant culture, world-class cuisine, and rich history." },
      { icon: 'sun', title: 'Akagera National Park', desc: "Big Five safari experiences in Rwanda's only savanna national park, bordering Tanzania." },
      { icon: 'heart', title: 'Lake Kivu', desc: 'Stunning freshwater lake on the Congo border — perfect for relaxation, kayaking, and island hopping.' },
    ],
  },
  'discover-ke': {
    name: 'Kenya', heroImage: '/images/Kenya.jpg',
    description: 'The safari capital of the world — where the Great Migration thunders across the Maasai Mara, snow-capped Kilimanjaro frames vast elephant herds, and the Indian Ocean coast offers paradise-level beaches.',
    highlights: [
      { icon: 'sun', title: 'Maasai Mara', desc: "Witness the Great Migration — over 1.5 million wildebeest crossing the Mara River in one of nature's greatest spectacles." },
      { icon: 'location', title: 'Mount Kenya', desc: "Africa's second highest peak offers world-class trekking through moorlands, glaciers, and alpine meadows." },
      { icon: 'globe', title: 'Amboseli', desc: 'Iconic views of Kilimanjaro framing vast elephant herds — one of the most photographed landscapes in Africa.' },
      { icon: 'heart', title: 'Diani Beach', desc: 'Pristine white sand beaches on the Indian Ocean coast — snorkeling, diving, and luxury beach resorts.' },
      { icon: 'star', title: 'Nairobi National Park', desc: "The world's only national park within a capital city — lions, rhinos, and giraffes against a city skyline." },
      { icon: 'flag', title: 'Maasai Culture', desc: 'Engage with the iconic Maasai people — their traditions, beadwork, and warrior culture are unforgettable.' },
    ],
  },
  'discover-tz': {
    name: 'Tanzania', heroImage: '/images/Tanzania.jpg',
    description: 'Africa\'s crown jewel — where the Serengeti hosts the world\'s greatest wildlife spectacle, Kilimanjaro pierces the clouds, and Zanzibar\'s spice-scented beaches await at the end of every adventure.',
    highlights: [
      { icon: 'sun', title: 'Serengeti', desc: 'Witness millions of wildebeest and zebra migrate across the endless golden plains in the greatest show on Earth.' },
      { icon: 'location', title: 'Mt. Kilimanjaro', desc: "Africa's highest peak at 5,895m — the world's tallest free-standing mountain and a bucket-list climb." },
      { icon: 'heart', title: 'Zanzibar', desc: 'Turquoise waters, coral reefs, spice farms, and historic Stone Town on the Indian Ocean island paradise.' },
      { icon: 'globe', title: 'Ngorongoro Crater', desc: "The world's largest intact volcanic caldera — a natural enclosure sheltering 30,000+ animals including the Big Five." },
      { icon: 'star', title: 'Selous Reserve', desc: "Africa's largest game reserve — remote, wild, and home to more elephants than anywhere else on the continent." },
      { icon: 'camera', title: 'Tarangire Park', desc: "Famous for its ancient baobab trees and massive elephant herds — a photographer's dream destination." },
    ],
  },
  'discover-gh': {
    name: 'Ghana', heroImage: '/images/Ghana.jpg',
    description: 'Gateway to West Africa — where ancient empires shaped the continent, vibrant culture pulses through every city, warm hospitality is legendary, and the roots of the African diaspora run deep.',
    highlights: [
      { icon: 'flag', title: 'Cape Coast Castle', desc: "UNESCO World Heritage Site — a powerful testament to the transatlantic slave trade and African resilience." },
      { icon: 'globe', title: 'Kumasi & Ashanti', desc: "Home of the Ashanti Kingdom — explore traditional crafts, kente cloth weaving, and royal palaces." },
      { icon: 'sun', title: 'Mole National Park', desc: "Ghana's largest wildlife sanctuary — elephants, antelopes, baboons, and over 300 bird species." },
      { icon: 'heart', title: 'Accra Nightlife', desc: "Vibrant capital city with world-class Afrobeats music scene, art galleries, and incredible street food." },
      { icon: 'location', title: 'Kakum Canopy Walk', desc: "Walk 40m above the rainforest floor on suspension bridges through pristine tropical forest." },
      { icon: 'star', title: 'Volta Region', desc: "Breathtaking landscapes, waterfalls, and Lake Volta — the world's largest artificial lake by surface area." },
    ],
  },
  'discover-za': {
    name: 'South Africa', heroImage: '/images/Southafrica.jpg',
    description: 'The Rainbow Nation — where Cape Town\'s iconic Table Mountain meets world-class wine estates, the Big Five roam Kruger National Park, and eleven official languages tell a story of extraordinary diversity.',
    highlights: [
      { icon: 'location', title: 'Cape Town', desc: "One of the world's most beautiful cities — Table Mountain, Boulders Beach penguins, and Cape Winelands." },
      { icon: 'sun', title: 'Kruger National Park', desc: "Africa's premier safari destination — 20,000 sq km of wilderness with the Big Five and 500+ bird species." },
      { icon: 'heart', title: 'Garden Route', desc: "South Africa's most scenic drive — dramatic coastline, ancient forests, whale watching, and charming towns." },
      { icon: 'star', title: 'Winelands', desc: "Stellenbosch, Franschhoek, and Paarl — world-class wine, gourmet food, and Cape Dutch architecture." },
      { icon: 'globe', title: 'Drakensberg', desc: "The 'Dragon Mountains' offer spectacular hiking, ancient San rock art, and breathtaking amphitheatre views." },
      { icon: 'flag', title: 'Robben Island', desc: "UNESCO Heritage Site where Nelson Mandela was imprisoned — a moving and essential piece of history." },
    ],
  },
  'discover-ma': {
    name: 'Morocco', heroImage: '/images/Morroco.jpg',
    description: 'Where the Sahara meets the Atlantic — ancient medinas echo with centuries of trade, the Atlas Mountains shelter Berber villages, and the golden dunes of the Sahara stretch endlessly to the horizon.',
    highlights: [
      { icon: 'location', title: 'Marrakech Medina', desc: "Lose yourself in the maze of souks, riads, and the legendary Jemaa el-Fna square — a UNESCO heritage site." },
      { icon: 'sun', title: 'Sahara Desert', desc: "Camel trek into the golden dunes of Erg Chebbi at sunrise — the most iconic experience in all of Morocco." },
      { icon: 'globe', title: 'Fes el-Bali', desc: "The world's largest car-free urban area — medieval alleyways, the famous tanneries, and historic madrasas." },
      { icon: 'heart', title: 'Chefchaouen', desc: "The legendary 'Blue City' — a dreamlike medina painted in shades of blue nestled in the Rif Mountains." },
      { icon: 'star', title: 'Atlas Mountains', desc: "Hike through Berber villages, dramatic gorges, and the highest peak in North Africa — Jebel Toubkal at 4,167m." },
      { icon: 'camera', title: 'Essaouira', desc: "A windswept Atlantic coastal city with a beautifully preserved Portuguese rampart and vibrant arts scene." },
    ],
  },
  'discover-ug': {
    name: 'Uganda', heroImage: '/images/ajaaibu-91xw4_T51mE-unsplash.jpg',
    description: 'The Pearl of Africa — where mountain gorillas and chimpanzees share ancient forests, the mighty Nile begins its 6,000km journey, and the equator runs through one of the continent\'s most biodiverse nations.',
    highlights: [
      { icon: 'globe', title: 'Bwindi Forest', desc: "Home to almost half the world's remaining mountain gorillas — a once-in-a-lifetime trekking experience." },
      { icon: 'sun', title: 'Source of the Nile', desc: "Witness the birth of the world's longest river at Jinja — home to world-class white-water rafting and kayaking." },
      { icon: 'heart', title: 'Queen Elizabeth Park', desc: "Famous for its tree-climbing lions and massive hippo pods along the Kazinga Channel." },
      { icon: 'star', title: 'Kibale Forest', desc: "The world's best place to trek chimpanzees — a tropical paradise with 13 primate species." },
      { icon: 'location', title: 'Rwenzori Mountains', desc: "'Mountains of the Moon' — glaciers, crater lakes, and dramatic equatorial peaks along the DRC border." },
      { icon: 'flag', title: 'Lake Victoria', desc: "Africa's largest lake — a vast inland sea spanning three countries with island communities and rich fishing traditions." },
    ],
  },
  'discover-ng': {
    name: 'Nigeria', heroImage: '/images/al-abelarde-JTL1sXlJz2U-unsplash.jpg',
    description: 'Africa\'s most populous nation and largest economy — a powerhouse of culture, music, film, and entrepreneurship where over 250 ethnic groups create an extraordinary mosaic of traditions and ambitions.',
    highlights: [
      { icon: 'star', title: 'Lagos', desc: "Africa's largest city — a relentless energy hub with world-class restaurants, beaches, art, and nightlife." },
      { icon: 'globe', title: 'Afrobeats Culture', desc: "The global epicentre of Afrobeats music — attend live shows, recording studios, and music festivals." },
      { icon: 'heart', title: 'Yankari Game Reserve', desc: "Nigeria's premier safari park — elephants, baboons, and warm spring pools in the northern savanna." },
      { icon: 'location', title: 'Abuja Architecture', desc: "A planned capital city with striking modernist architecture, the National Mosque, and Aso Rock landmark." },
      { icon: 'sun', title: 'Calabar Festival', desc: "West Africa's biggest street party — a month-long celebration of culture, music, and masquerade in December." },
      { icon: 'camera', title: 'Lekki Conservation', desc: "Walk Africa's longest canopy walkway through mangrove forests just outside Lagos city." },
    ],
  },
  'discover-eg': {
    name: 'Egypt', heroImage: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=1600&q=80',
    description: 'The cradle of civilization — where the Great Pyramids of Giza have stood for 4,500 years, the Nile Valley harbours the world\'s greatest concentration of ancient monuments, and modern Cairo buzzes with 20 million souls.',
    highlights: [
      { icon: 'star', title: 'Giza Pyramids', desc: "The last surviving Wonder of the Ancient World — the Great Pyramid, Sphinx, and Valley Temple await." },
      { icon: 'location', title: 'Luxor Temples', desc: "The world's greatest open-air museum — Karnak, Valley of the Kings, and Hatshepsut's mortuary temple." },
      { icon: 'sun', title: 'Nile River Cruise', desc: "Sail between Luxor and Aswan on a traditional felucca or luxury cruise, passing ancient temples at every bend." },
      { icon: 'heart', title: 'Red Sea Riviera', desc: "Hurghada and Sharm el-Sheikh — world-class coral reefs, crystal waters, and luxury beach resorts." },
      { icon: 'globe', title: 'Cairo Museum', desc: "The Egyptian Museum houses over 120,000 artifacts including the treasures of Tutankhamun's tomb." },
      { icon: 'camera', title: 'Abu Simbel', desc: "Ramesses II's massive rock temples, relocated to save them from rising Nile waters — a UNESCO masterpiece." },
    ],
  },
}

const getImageSrc = (src) => {
  if (!src) return null
  if (src.startsWith('data:') || src.startsWith('http')) return src
  return `/images/${src}`
}

const getContentCardImage = (countrySlug, section, title) => {
  const heroImage = COUNTRY_DATA[countrySlug]?.heroImage || '/images/africa.jpg'
  const contentImageMap = {
    'discover-rw': {
      culture: {
        'Intore Dance': '/images/intore.jpg',
        'Imigongo Art': '/images/dusabimana-aimable-UESQyiAKakY-unsplash.jpg',
        'Umuganda': '/images/umuganda.jpg',
        'Umuganura': '/images/umuganura.jpg',
      },
      food: {
        'Isombe': 'https://source.unsplash.com/featured/800x600?Rwanda,vegetables',
        'Brochettes': 'https://source.unsplash.com/featured/800x600?Rwanda,barbecue',
        'Matoke': 'https://source.unsplash.com/featured/800x600?Rwanda,plantain',
        'Rwandan Coffee': 'https://source.unsplash.com/featured/800x600?Rwanda,coffee',
        'Urwagwa': 'https://source.unsplash.com/featured/800x600?Rwanda,banana beer',
        'Akabenz': 'https://source.unsplash.com/featured/800x600?Rwanda,snack',
      },
    },
    'discover-ke': {
      culture: {
        'Maasai Warriors': 'https://source.unsplash.com/featured/800x600?Kenya,Maasai',
        'Benga Music': 'https://source.unsplash.com/featured/800x600?Kenya,music',
        'Swahili Culture': 'https://source.unsplash.com/featured/800x600?Kenya,Swahili',
        'Lamu Festival': 'https://source.unsplash.com/featured/800x600?Kenya,festival',
      },
      food: {
        'Nyama Choma': 'https://source.unsplash.com/featured/800x600?Kenya,barbecue',
        'Ugali': 'https://source.unsplash.com/featured/800x600?Kenya,ugali',
        'Pilau': 'https://source.unsplash.com/featured/800x600?Kenya,rice',
        'Githeri': 'https://source.unsplash.com/featured/800x600?Kenya,beans',
        'Tropical Fruits': 'https://source.unsplash.com/featured/800x600?Kenya,fruit',
        'Chai': 'https://source.unsplash.com/featured/800x600?Kenya,tea',
      },
    },
    'discover-tz': {
      culture: {
        'Zanzibar Spice Culture': 'https://source.unsplash.com/featured/800x600?Zanzibar,spices',
        'Taarab Music': 'https://source.unsplash.com/featured/800x600?Zanzibar,music',
        'Maasai Heritage': 'https://source.unsplash.com/featured/800x600?Tanzania,Maasai',
        'Tingatinga Art': 'https://source.unsplash.com/featured/800x600?Tanzania,art',
      },
      food: {
        'Zanzibar Pizza': 'https://source.unsplash.com/featured/800x600?Zanzibar,street food',
        'Pilau wa Zanzibar': 'https://source.unsplash.com/featured/800x600?Zanzibar,pilau',
        'Urojo Soup': 'https://source.unsplash.com/featured/800x600?Zanzibar,soup',
        'Ugali na Samaki': 'https://source.unsplash.com/featured/800x600?Tanzania,fish',
        'Ndizi Nyama': 'https://source.unsplash.com/featured/800x600?Tanzania,plantain',
        'Sugarcane Juice': 'https://source.unsplash.com/featured/800x600?Tanzania,juice',
      },
    },
    'discover-gh': {
      culture: {
        'Ashanti Kingdom': 'https://source.unsplash.com/featured/800x600?Ghana,royal',
        'Highlife & Afrobeats': 'https://source.unsplash.com/featured/800x600?Ghana,music',
        'Kente Weaving': 'https://source.unsplash.com/featured/800x600?Ghana,kente',
        'Homowo Festival': 'https://source.unsplash.com/featured/800x600?Ghana,festival',
      },
      food: {
        'Jollof Rice': 'https://source.unsplash.com/featured/800x600?Ghana,jollof',
        'Groundnut Soup': 'https://source.unsplash.com/featured/800x600?Ghana,peanut soup',
        'Kelewele': 'https://source.unsplash.com/featured/800x600?Ghana,plantain',
        'Grilled Tilapia': 'https://source.unsplash.com/featured/800x600?Ghana,fish',
        'Banku & Okro': 'https://source.unsplash.com/featured/800x600?Ghana,banku',
        'Club Beer': 'https://source.unsplash.com/featured/800x600?Ghana,beer',
      },
    },
    'discover-za': {
      culture: {
        'Rainbow Nation': 'https://source.unsplash.com/featured/800x600?South+Africa,diversity',
        'Zulu Culture': 'https://source.unsplash.com/featured/800x600?South+Africa,Zulu',
        'Cape Malay Heritage': 'https://source.unsplash.com/featured/800x600?South+Africa,Cape+Malay',
        'Kwaito & Amapiano': 'https://source.unsplash.com/featured/800x600?South+Africa,music',
      },
      food: {
        'Braai': 'https://source.unsplash.com/featured/800x600?South+Africa,barbecue',
        'Boerewors': 'https://source.unsplash.com/featured/800x600?South+Africa,sausage',
        'Bobotie': 'https://source.unsplash.com/featured/800x600?South+Africa,curry',
        'Biltong': 'https://source.unsplash.com/featured/800x600?South+Africa,meat',
        'Cape Wines': 'https://source.unsplash.com/featured/800x600?South+Africa,wine',
        'Malva Pudding': 'https://source.unsplash.com/featured/800x600?South+Africa,dessert',
      },
    },
    'discover-ma': {
      culture: {
        'Mint Tea Ceremony': 'https://source.unsplash.com/featured/800x600?Morocco,tea',
        'Zellige Tilework': 'https://source.unsplash.com/featured/800x600?Morocco,tile',
        'Gnawa Music': 'https://source.unsplash.com/featured/800x600?Morocco,music',
        'Berber Heritage': 'https://source.unsplash.com/featured/800x600?Morocco,Berber',
      },
      food: {
        'Tagine': 'https://source.unsplash.com/featured/800x600?Morocco,tagine',
        'Couscous': 'https://source.unsplash.com/featured/800x600?Morocco,couscous',
        'Pastilla': 'https://source.unsplash.com/featured/800x600?Morocco,pastilla',
        'Msemen': 'https://source.unsplash.com/featured/800x600?Morocco,flatbread',
        'Mint Tea': 'https://source.unsplash.com/featured/800x600?Morocco,mint+tea',
        'Fresh Orange Juice': 'https://source.unsplash.com/featured/800x600?Morocco,orange+juice',
      },
    },
    'discover-ug': {
      culture: {
        'Buganda Kingdom': 'https://source.unsplash.com/featured/800x600?Uganda,royalty',
        'Kiganda Music': 'https://source.unsplash.com/featured/800x600?Uganda,music',
        'Imbalu Ceremony': 'https://source.unsplash.com/featured/800x600?Uganda,ceremony',
        'Barkcloth Making': 'https://source.unsplash.com/featured/800x600?Uganda,textiles',
      },
      food: {
        'Matoke': 'https://source.unsplash.com/featured/800x600?Uganda,plantain',
        'Groundnut Stew': 'https://source.unsplash.com/featured/800x600?Uganda,peanut+soup',
        'Nile Perch': 'https://source.unsplash.com/featured/800x600?Uganda,fish',
        'Rolex': 'https://source.unsplash.com/featured/800x600?Uganda,street+food',
        'Posho': 'https://source.unsplash.com/featured/800x600?Uganda,maize',
        'Waragi': 'https://source.unsplash.com/featured/800x600?Uganda,spirits',
      },
    },
    'discover-ng': {
      culture: {
        'Nollywood': 'https://source.unsplash.com/featured/800x600?Nigeria,film',
        'Afrobeats Global': 'https://source.unsplash.com/featured/800x600?Nigeria,music',
        'Benin Bronzes': 'https://source.unsplash.com/featured/800x600?Nigeria,art',
        'Eyo Festival': 'https://source.unsplash.com/featured/800x600?Nigeria,festival',
      },
      food: {
        'Jollof Rice': 'https://source.unsplash.com/featured/800x600?Nigeria,jollof',
        'Egusi Soup': 'https://source.unsplash.com/featured/800x600?Nigeria,egusi',
        'Suya': 'https://source.unsplash.com/featured/800x600?Nigeria,grilled+meat',
        'Pounded Yam & Egusi': 'https://source.unsplash.com/featured/800x600?Nigeria,pounded+yam',
        'Pepper Soup': 'https://source.unsplash.com/featured/800x600?Nigeria,soup',
        'Chapman': 'https://source.unsplash.com/featured/800x600?Nigeria,cocktail',
      },
    },
    'discover-eg': {
      culture: {
        'Pharaonic Legacy': 'https://source.unsplash.com/featured/800x600?Egypt,pyramids',
        'Islamic Cairo': 'https://source.unsplash.com/featured/800x600?Egypt,mosque',
        'Om Kalthoum Legacy': 'https://source.unsplash.com/featured/800x600?Egypt,music',
        'Whirling Dervishes': 'https://source.unsplash.com/featured/800x600?Egypt,dance',
      },
      food: {
        'Ful Medames': 'https://source.unsplash.com/featured/800x600?Egypt,beans',
        'Koshari': 'https://source.unsplash.com/featured/800x600?Egypt,street+food',
        'Shawarma': 'https://source.unsplash.com/featured/800x600?Egypt,shawarma',
        'Moussaka': 'https://source.unsplash.com/featured/800x600?Egypt,casserole',
        'Karkadeh': 'https://source.unsplash.com/featured/800x600?Egypt,tea',
        'Om Ali': 'https://source.unsplash.com/featured/800x600?Egypt,dessert',
      },
    },
    travel: {
      'Visa': 'https://source.unsplash.com/featured/800x600?passport',
      'Currency': 'https://source.unsplash.com/featured/800x600?currency',
      'Safety': 'https://source.unsplash.com/featured/800x600?safety',
      'Language': 'https://source.unsplash.com/featured/800x600?language',
      'Health': 'https://source.unsplash.com/featured/800x600?health',
    },
  }
  return contentImageMap[countrySlug]?.[section]?.[title] || contentImageMap.travel?.[title] || heroImage
}

const TourSkeleton = () => (
  <div className="cp-tours-grid">
    {[1,2,3].map(i => (
      <div key={i} style={{ borderRadius: '18px', overflow: 'hidden', border: '2px solid rgba(14,165,233,0.1)', animation: 'skeleton-pulse 1.6s ease-in-out infinite', animationDelay: `${i * 0.15}s` }}>
        <div style={{ height: '175px', background: '#e2e8f0' }} />
        <div style={{ padding: '18px 20px' }}>
          <div style={{ height: '14px', background: '#e2e8f0', borderRadius: '8px', marginBottom: '10px', width: '78%' }} />
          <div style={{ height: '10px', background: '#e2e8f0', borderRadius: '6px', marginBottom: '6px' }} />
          <div style={{ height: '10px', background: '#e2e8f0', borderRadius: '6px', width: '60%' }} />
        </div>
      </div>
    ))}
  </div>
)

const CountryPage = ({ countrySlug }) => {
  useReveal()
  const [activeCategory, setActiveCategory] = useState(null)
  const [tourSearchTerm, setTourSearchTerm] = useState('')

  const data = COUNTRY_DATA[countrySlug] || {}
  const { name: countryName = countrySlug, heroImage = '', description = '', highlights = [] } = data

  useEffect(() => { document.title = `${countryName} Tours | Forever Young Tours` }, [countryName])

  const country = useCountryBySlug(countrySlug)
  const idTours = useToursByCountry(country?._id)
  const nameTours = useToursByDestinationCountry(countryName)

  const rawTours = (idTours && idTours.length > 0) ? idTours : nameTours
  const isLoadingTours = idTours === undefined && nameTours === undefined
  const allTours = rawTours ?? []
  const filteredTours = useMemo(() => {
    let tours = activeCategory ? allTours.filter(t => t.category === activeCategory) : allTours
    if (tourSearchTerm.trim()) {
      const term = tourSearchTerm.toLowerCase()
      tours = tours.filter(t => 
        t.name?.toLowerCase().includes(term) || 
        t.description?.toLowerCase().includes(term)
      )
    }
    return tours
  }, [allTours, activeCategory, tourSearchTerm])

  const getTourHref = (id) => {
    const isLocalDev = typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' || /^\d+\.\d+\.\d+\.\d+$/.test(window.location.hostname))
    return isLocalDev ? `/subdomains/country/${countrySlug}/tour/${id}` : `/tour/${id}`
  }

  const regions = COUNTRY_REGIONS[countrySlug] || []
  const culture    = COUNTRY_CULTURE[countrySlug]      || null
  const food       = COUNTRY_FOOD[countrySlug]         || null
  const climate    = COUNTRY_CLIMATE[countrySlug]      || null
  const travelInfo = COUNTRY_TRAVEL_INFO[countrySlug]  || null

  const gradient = 'linear-gradient(135deg, #0c1f32 0%, #0369a1 100%)'

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: FONT }}>
      <style>{`
        .cp-tours-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 22px;
        }
        .cp-highlights-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }
        .cp-travel-info-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 20px;
        }
        .cp-content-cards {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }
        .cp-content-card {
          background: white;
          border-radius: 20px;
          overflow: hidden;
          border: 2px solid rgba(14,165,233,0.1);
          box-shadow: 0 4px 18px rgba(14,165,233,0.08);
          transition: transform 0.25s, box-shadow 0.25s;
          display: flex;
          flex-direction: column;
        }
        .cp-content-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 18px 40px rgba(14,165,233,0.14);
        }
        .cp-content-card-img {
          width: 100%;
          height: 150px;
          object-fit: cover;
          object-position: center;
        }
        .cp-content-card-body {
          padding: 18px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .cp-content-card-title {
          margin: 0;
          font-size: 1rem;
          font-weight: 800;
          color: #0c1f32;
        }
        .cp-content-card-text {
          margin: 0;
          font-size: 0.92rem;
          color: #4b5563;
          line-height: 1.6;
        }
        .cp-section-pad { padding: 80px 24px; }
        .cp-filter-bar {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: center;
          margin-bottom: 40px;
        }
        .country-hero-bg {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          background-attachment: scroll;
        }
        @media (max-width: 768px) {
          .cp-section-pad { padding: 56px 16px; }
          .cp-filter-bar { gap: 6px; margin-bottom: 28px; }
        }
        @media (max-width: 640px) {
          .cp-tours-grid { grid-template-columns: 1fr; gap: 14px; }
          .cp-highlights-grid { grid-template-columns: 1fr 1fr; gap: 12px; }
          .cp-travel-info-grid { grid-template-columns: 1fr; gap: 12px; }
          .cp-content-cards { grid-template-columns: 1fr; gap: 14px; }
        }
        @media (max-width: 420px) {
          .cp-section-pad { padding: 40px 14px; }
          .cp-highlights-grid { grid-template-columns: 1fr; }
        }
        @keyframes skeleton-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>

      <SubdomainNav label={countryName} />

      {/* ── HERO ── */}
      <section style={{ height: '100vh', minHeight: '580px', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {heroImage && (
          <img
            src={heroImage}
            alt={countryName}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
          />
        )}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg, rgba(12,31,50,0.76) 0%, rgba(14,165,233,0.26) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 20px', maxWidth: '780px', margin: '0 auto', width: '100%' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '7px 18px', borderRadius: '9999px',
            background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.25)', marginBottom: '22px',
          }}>
            <MapPin size={12} style={{ color: '#7dd3fc' }} />
            <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: 'clamp(0.6rem, 1.5vw, 0.72rem)', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', fontFamily: FONT }}>Forever Young Tours · Africa</span>
          </div>
          <h1 style={{
            fontSize: 'clamp(2.4rem, 8vw, 5.5rem)', fontWeight: 900, color: 'white',
            lineHeight: 0.98, letterSpacing: '-0.04em', marginBottom: '20px',
            textShadow: '0 4px 20px rgba(0,0,0,0.4)', fontFamily: FONT,
          }}>
            <span style={{ fontWeight: 300, letterSpacing: '0.04em', fontFamily: "'Copperplate Light', 'Copperplate Gothic Light', 'Copperplate', sans-serif" }}>Discover</span>{' '}{countryName}
          </h1>
          <p style={{
            fontSize: 'clamp(0.9rem, 2vw, 1.12rem)', color: 'rgba(255,255,255,0.88)',
            lineHeight: 1.68, marginBottom: '36px', maxWidth: '560px',
            margin: '0 auto 36px', fontFamily: FONT,
          }}>
            {description}
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#tours" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: 'clamp(10px, 2vw, 13px) clamp(20px, 4vw, 30px)',
              borderRadius: '9999px', background: 'white', color: '#0369a1',
              fontWeight: 800, fontSize: 'clamp(0.82rem, 2vw, 0.95rem)',
              textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)',
              transition: 'transform 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              Explore {countryName} <ArrowRight size={15} />
            </a>
            <a href="#highlights" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: 'clamp(10px, 2vw, 13px) clamp(20px, 4vw, 30px)',
              borderRadius: '9999px', background: 'rgba(255,255,255,0.12)',
              backdropFilter: 'blur(10px)', border: '2px solid rgba(255,255,255,0.38)',
              color: 'white', fontWeight: 700,
              fontSize: 'clamp(0.82rem, 2vw, 0.95rem)', textDecoration: 'none',
              transition: 'transform 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              View Experiences
            </a>
          </div>
        </div>
        <div style={{ position: 'absolute', bottom: '28px', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', opacity: 0.55 }}>
          <span style={{ color: 'white', fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>Scroll</span>
          <div style={{ width: '1px', height: '36px', background: 'linear-gradient(to bottom, white, transparent)' }} />
        </div>
      </section>

      {/* ── HIGHLIGHTS ── */}
      {highlights.length > 0 && (
        <section id="highlights" className="reveal-section cp-section-pad" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div className="reveal-item" style={{ textAlign: 'center', marginBottom: 'clamp(32px, 5vw, 56px)' }}>
              <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Featured Experiences</span>
              <h2 style={{ fontSize: 'clamp(1.7rem, 4vw, 2.8rem)', fontWeight: 900, color: '#0c1f32', letterSpacing: '-0.03em', marginBottom: '10px', fontFamily: FONT }}>Discover {countryName}</h2>
              <p style={{ fontSize: 'clamp(0.88rem, 2vw, 1.05rem)', color: '#587089', maxWidth: '460px', margin: '0 auto', lineHeight: 1.65 }}>Experience the best of {countryName} through these handpicked adventures.</p>
            </div>
            <div className="cp-highlights-grid">
              {highlights.map((h, i) => {
                const IconComp = ICON_MAP[h.icon] || Star
                return (
                  <div key={i} className="reveal-item"
                    style={{ background: 'white', borderRadius: '16px', padding: 'clamp(18px, 3vw, 26px)', border: '2px solid rgba(14,165,233,0.1)', boxShadow: '0 4px 16px rgba(14,165,233,0.07)', transition: 'all 0.25s' }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(14,165,233,0.14)' }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(14,165,233,0.07)' }}>
                    <div style={{ width: '44px', height: '44px', borderRadius: '13px', background: 'linear-gradient(135deg, #e0f2fe, #bae6fd)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
                      <IconComp size={20} style={{ color: '#0369a1' }} />
                    </div>
                    <h3 style={{ fontSize: 'clamp(0.88rem, 2vw, 1rem)', fontWeight: 800, color: '#0c1f32', marginBottom: '7px', fontFamily: FONT }}>{h.title}</h3>
                    <p style={{ fontSize: 'clamp(0.78rem, 1.8vw, 0.875rem)', color: '#587089', lineHeight: 1.62 }}>{h.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── CULTURE ── */}
      {culture && (
        <section className="reveal-section cp-section-pad" style={{ background: 'linear-gradient(160deg, #fdf4ff 0%, #fae8ff 100%)' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div className="reveal-item" style={{ textAlign: 'center', marginBottom: 'clamp(32px, 5vw, 48px)' }}>
              <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#f3e8ff', color: '#7c3aed', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Culture & Heritage</span>
              <h2 style={{ fontSize: 'clamp(1.7rem, 4vw, 2.8rem)', fontWeight: 900, color: '#0c1f32', letterSpacing: '-0.03em', marginBottom: '16px', fontFamily: FONT }}>{countryName} Culture</h2>
              <p style={{ fontSize: 'clamp(0.88rem, 2vw, 1.05rem)', color: '#587089', maxWidth: '640px', margin: '0 auto', lineHeight: 1.72 }}>{culture.overview}</p>
            </div>
            <div className="cp-content-cards">
              {culture.items.map((item, i) => (
                <div key={i} className="reveal-item cp-content-card">
                  <img
                    src={getContentCardImage(countrySlug, 'culture', item.title)}
                    alt={item.title}
                    className="cp-content-card-img"
                    loading="lazy"
                  />
                  <div className="cp-content-card-body">
                    <div style={{ fontSize: '1.8rem' }}>{item.emoji}</div>
                    <h3 className="cp-content-card-title" style={{ fontFamily: FONT }}>{item.title}</h3>
                    <p className="cp-content-card-text" style={{ fontFamily: FONT }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── FOOD & DRINK ── */}
      {food && (
        <section className="reveal-section cp-section-pad" style={{ background: '#ffffff' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div className="reveal-item" style={{ textAlign: 'center', marginBottom: 'clamp(32px, 5vw, 48px)' }}>
              <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#fef3c7', color: '#b45309', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Food & Drink</span>
              <h2 style={{ fontSize: 'clamp(1.7rem, 4vw, 2.8rem)', fontWeight: 900, color: '#0c1f32', letterSpacing: '-0.03em', marginBottom: '16px', fontFamily: FONT }}>Taste of {countryName}</h2>
              <p style={{ fontSize: 'clamp(0.88rem, 2vw, 1.05rem)', color: '#587089', maxWidth: '640px', margin: '0 auto', lineHeight: 1.72 }}>{food.overview}</p>
            </div>
            <div className="cp-content-cards">
              {food.dishes.map((dish, i) => (
                <div key={i} className="reveal-item cp-content-card">
                  <img
                    src={getContentCardImage(countrySlug, 'food', dish.name)}
                    alt={dish.name}
                    className="cp-content-card-img"
                    loading="lazy"
                  />
                  <div className="cp-content-card-body">
                    <div style={{ fontSize: '1.8rem' }}>{dish.emoji}</div>
                    <h3 className="cp-content-card-title" style={{ fontFamily: FONT }}>{dish.name}</h3>
                    <p className="cp-content-card-text" style={{ fontFamily: FONT }}>{dish.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CLIMATE ── */}
      {climate && (
        <section className="reveal-section cp-section-pad" style={{ background: 'linear-gradient(160deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div className="reveal-item" style={{ textAlign: 'center', marginBottom: 'clamp(32px, 5vw, 48px)' }}>
              <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#dbeafe', color: '#1d4ed8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Climate & Best Time</span>
              <h2 style={{ fontSize: 'clamp(1.7rem, 4vw, 2.8rem)', fontWeight: 900, color: '#0c1f32', letterSpacing: '-0.03em', marginBottom: '16px', fontFamily: FONT }}>When to Visit {countryName}</h2>
              <p style={{ fontSize: 'clamp(0.88rem, 2vw, 1.05rem)', color: '#587089', maxWidth: '640px', margin: '0 auto', lineHeight: 1.72 }}>{climate.overview}</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '18px', marginBottom: '28px' }}>
              {climate.seasons.map((season, i) => (
                <div key={i} className="reveal-item"
                  style={{ background: 'white', borderRadius: '16px', padding: 'clamp(18px, 3vw, 24px)', border: '2px solid rgba(14,165,233,0.12)', boxShadow: '0 4px 16px rgba(14,165,233,0.07)', transition: 'all 0.25s' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(14,165,233,0.14)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(14,165,233,0.07)' }}
                >
                  <div style={{ fontSize: '2rem', marginBottom: '10px' }}>{season.emoji}</div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px', flexWrap: 'wrap', gap: '6px' }}>
                    <h3 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT }}>{season.name}</h3>
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#0369a1', background: '#eff6ff', padding: '3px 10px', borderRadius: '9999px', whiteSpace: 'nowrap' }}>{season.months}</span>
                  </div>
                  <p style={{ fontSize: '0.83rem', color: '#587089', lineHeight: 1.62 }}>{season.desc}</p>
                </div>
              ))}
            </div>
            {/* Travel tip */}
            <div className="reveal-item" style={{ background: 'linear-gradient(135deg, #0c1f32, #0369a1)', borderRadius: '16px', padding: 'clamp(18px, 3vw, 26px)', display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
              <div style={{ fontSize: '1.6rem', flexShrink: 0 }}>💡</div>
              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 800, color: 'white', marginBottom: '6px', fontFamily: FONT }}>Packing Tip</h4>
                <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.82)', lineHeight: 1.65 }}>{climate.tip}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── TRAVEL INFORMATION ── */}
      {travelInfo && (
        <section className="reveal-section cp-section-pad" style={{ background: '#ffffff' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div className="reveal-item" style={{ textAlign: 'center', marginBottom: 'clamp(32px, 5vw, 48px)' }}>
              <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#fef3c7', color: '#d97706', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Travel Information</span>
              <h2 style={{ fontSize: 'clamp(1.7rem, 4vw, 2.8rem)', fontWeight: 900, color: '#0c1f32', letterSpacing: '-0.03em', marginBottom: '10px', fontFamily: FONT }}>Plan Your Journey to {countryName}</h2>
              <p style={{ fontSize: 'clamp(0.88rem, 2vw, 1.05rem)', color: '#587089', maxWidth: '500px', margin: '0 auto', lineHeight: 1.65 }}>Everything you need to know before visiting {countryName}.</p>
            </div>
            <div className="cp-content-cards">
              {Object.values(travelInfo).map((item, i) => (
                <div key={i} className="reveal-item cp-content-card">
                  <img
                    src={COUNTRY_DATA[countrySlug]?.heroImage || '/images/africa.jpg'}
                    alt={item.title}
                    className="cp-content-card-img"
                    loading="lazy"
                  />
                  <div className="cp-content-card-body">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                      <span style={{ fontSize: '1.6rem' }}>{item.flag}</span>
                      <h3 className="cp-content-card-title" style={{ fontFamily: FONT }}>{item.title}</h3>
                    </div>
                    <p className="cp-content-card-text" style={{ fontFamily: FONT }}>{item.info}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── TOURS ── */}
      <section id="tours" className="reveal-section cp-section-pad" style={{ background: 'linear-gradient(180deg, #ecfeff 0%, #cffafe 100%)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div className="reveal-item" style={{ textAlign: 'center', marginBottom: 'clamp(24px, 4vw, 36px)' }}>
            <span style={{ display: 'inline-block', padding: '5px 16px', borderRadius: '9999px', background: '#cffafe', color: '#0369a1', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>Featured Tours</span>
            <h2 style={{ fontSize: 'clamp(1.7rem, 4vw, 2.8rem)', fontWeight: 900, color: '#0c1f32', letterSpacing: '-0.03em', marginBottom: '10px', fontFamily: FONT }}>{countryName} Travel Packages</h2>
            <p style={{ fontSize: 'clamp(0.88rem, 2vw, 1.05rem)', color: '#587089', maxWidth: '460px', margin: '0 auto', lineHeight: 1.65 }}>Premium curated tours including {countryName} in 7 Days, Signature Circuits, and custom itineraries.</p>
          </div>

          {/* Tour Search Bar */}
          <div className="reveal-item" style={{ maxWidth: '600px', margin: '0 auto 32px' }}>
            <div style={{ position: 'relative' }}>
              <Search size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#6b7280', zIndex: 1 }} />
              <input
                type="text"
                placeholder="Search tours..."
                value={tourSearchTerm}
                onChange={(e) => setTourSearchTerm(e.target.value)}
                style={{
                  width: '100%', padding: '14px 16px 14px 48px', borderRadius: '12px',
                  border: '2px solid #e5e7eb', fontSize: '1rem', fontFamily: FONT,
                  background: 'white', transition: 'border-color 0.2s', outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#0ea5e9'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>
          </div>

          {/* Category filter */}
          <div className="reveal-item cp-filter-bar">
            {TOUR_CATEGORIES.map(cat => {
              const active = activeCategory === cat.value
              return (
                <button key={cat.label} onClick={() => setActiveCategory(cat.value)}
                  style={{
                    padding: 'clamp(6px, 1.5vw, 8px) clamp(12px, 2.5vw, 20px)',
                    borderRadius: '9999px', fontSize: 'clamp(0.72rem, 1.8vw, 0.82rem)',
                    fontWeight: 600, cursor: 'pointer', fontFamily: FONT,
                    border: active ? 'none' : '1.5px solid #cbd5e1',
                    background: active ? 'linear-gradient(135deg, #0ea5e9, #0369a1)' : 'white',
                    color: active ? 'white' : '#374151',
                    boxShadow: active ? '0 4px 16px rgba(14,165,233,0.32)' : 'none',
                    transition: 'all 0.2s',
                    transform: active ? 'translateY(-1px)' : 'none',
                  }}>
                  {cat.label}
                </button>
              )
            })}
          </div>

          {isLoadingTours ? <TourSkeleton /> : filteredTours.length > 0 ? (
            <div className="cp-tours-grid">
              {filteredTours.map(tour => (
                <div key={tour._id} className="reveal-item"
                  style={{ background: 'white', borderRadius: '18px', overflow: 'hidden', border: '2px solid rgba(14,165,233,0.1)', boxShadow: '0 4px 20px rgba(14,165,233,0.07)', transition: 'all 0.28s ease' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(14,165,233,0.15)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(14,165,233,0.07)' }}>
                  <div style={{ height: '175px', background: gradient, position: 'relative', overflow: 'hidden' }}>
                    {tour.imageUrl && <img src={getImageSrc(tour.imageUrl)} alt={tour.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.currentTarget.style.display = 'none'} />}
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.35) 0%, transparent 60%)' }} />
                    {tour.category && (
                      <div style={{ position: 'absolute', top: '10px', left: '10px', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', padding: '3px 9px', borderRadius: '9999px', border: '1px solid rgba(255,255,255,0.3)' }}>
                        <span style={{ color: 'white', fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{tour.category.replace(/_/g, ' ')}</span>
                      </div>
                    )}
                    {tour.featured && (
                      <div style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(245,158,11,0.95)', padding: '3px 9px', borderRadius: '9999px' }}>
                        <span style={{ color: 'white', fontSize: '0.65rem', fontWeight: 700 }}>⭐ Featured</span>
                      </div>
                    )}
                  </div>
                  <div style={{ padding: 'clamp(14px, 3vw, 20px)' }}>
                    <h3 style={{ fontSize: 'clamp(0.9rem, 2vw, 1rem)', fontWeight: 800, color: '#0c1f32', marginBottom: '7px', lineHeight: 1.35, fontFamily: FONT }}>{tour.name}</h3>
                    {tour.description && <p style={{ fontSize: '0.8rem', color: '#587089', lineHeight: 1.58, marginBottom: '10px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{tour.description}</p>}
                    <div style={{ display: 'flex', gap: '12px', marginBottom: '14px' }}>
                      {tour.durationDays && <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: '#587089' }}><Clock size={11} style={{ color: '#0ea5e9' }} />{tour.durationDays} days</span>}
                      {tour.maxParticipants && <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: '#587089' }}><Users size={11} style={{ color: '#0ea5e9' }} />Max {tour.maxParticipants}</span>}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                      <Link to={getTourHref(tour._id)} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '7px 16px', borderRadius: '9999px', background: gradient, color: 'white', fontSize: '0.76rem', fontWeight: 700, textDecoration: 'none', boxShadow: '0 4px 12px rgba(14,165,233,0.3)' }}>
                        View <ArrowRight size={11} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="reveal-item" style={{ textAlign: 'center', padding: 'clamp(40px, 7vw, 72px) 24px', background: 'white', borderRadius: '18px', border: '2px solid rgba(14,165,233,0.1)' }}>
              <Globe size={48} style={{ color: '#bae6fd', marginBottom: '16px' }} />
              <p style={{ color: '#587089', fontSize: 'clamp(0.88rem, 2vw, 1rem)', marginBottom: '22px', maxWidth: '380px', margin: '0 auto 22px' }}>
                {activeCategory ? 'No tours in this category yet — check back soon.' : `Tours for ${countryName} are coming soon. Become a member for early access.`}
              </p>
              {!activeCategory && (
                <Link to="/membership" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '11px 26px', borderRadius: '9999px', background: gradient, color: 'white', fontWeight: 700, textDecoration: 'none', fontSize: '0.9rem' }}>
                  Become a Member <ArrowRight size={14} />
                </Link>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="reveal-section cp-section-pad" style={{ background: gradient, textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.04, backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.8rem)', fontWeight: 900, color: 'white', letterSpacing: '-0.03em', marginBottom: '14px', fontFamily: FONT }}>Plan Your {countryName} Journey</h2>
          <p style={{ fontSize: 'clamp(0.92rem, 2vw, 1.05rem)', color: 'rgba(255,255,255,0.78)', marginBottom: '36px', lineHeight: 1.65 }}>
            Become a member to unlock exclusive pricing, early access, and private tours.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/membership" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: 'clamp(11px, 2vw, 14px) clamp(22px, 4vw, 32px)',
              borderRadius: '9999px', background: 'white', color: '#0369a1',
              fontWeight: 800, fontSize: 'clamp(0.85rem, 2vw, 0.95rem)',
              textDecoration: 'none', boxShadow: '0 6px 28px rgba(0,0,0,0.28)',
            }}>
              Become a Member <ArrowRight size={15} />
            </Link>
            <Link to="/contact" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: 'clamp(11px, 2vw, 14px) clamp(22px, 4vw, 32px)',
              borderRadius: '9999px', border: '2px solid rgba(255,255,255,0.38)',
              color: 'white', fontWeight: 700,
              fontSize: 'clamp(0.85rem, 2vw, 0.95rem)', textDecoration: 'none',
            }}>
              Custom Tour Request
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default CountryPage
