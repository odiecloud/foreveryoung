import { mutation } from "./_generated/server";
import { Id } from "./_generated/dataModel";

// Matches the hashPassword implementation in users.ts
async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const keyMaterial = await crypto.subtle.importKey(
    "raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]
  );
  const hashBuffer = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations: 100000, hash: "SHA-256" },
    keyMaterial, 256
  );
  const toBase64 = (buf: Uint8Array) => btoa(String.fromCharCode(...buf));
  return `pbkdf2:${toBase64(salt)}:${toBase64(new Uint8Array(hashBuffer))}`;
}

export const seedAdmin = mutation({
  args: {},
  handler: async (ctx) => {
    const existing = await ctx.db.query("users").collect();
    const alreadyExists = existing.find((u) => u.email === "admin@foreveryoung.com");
    if (alreadyExists) {
      return { skipped: true, message: "Admin user already exists." };
    }

    const hashed = await hashPassword("Admin@1234");
    await ctx.db.insert("users", {
      email: "admin@foreveryoung.com",
      password: hashed,
      firstName: "Super",
      lastName: "Admin",
      role: "super_admin",
      status: "active",
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    return {
      skipped: false,
      message: "Admin user created.",
      credentials: {
        email: "admin@foreveryoung.com",
        password: "Admin@1234",
      },
    };
  },
});

// ── COUNTRIES SEED DATA ──────────────────────────────────────────────────────
// regionSlug must match a slug in the REGIONS array / already-seeded regions
const COUNTRIES = [
  // ── EAST AFRICA ─────────────────────────────────────────────────────────────
  { regionSlug: "east-africa", name: "Kenya", slug: "kenya", countryCode: "KE", capital: "Nairobi", currency: "KES", languagesSpoken: "Swahili, English", bestTimeToVisit: "July to October", description: "Home to world-class wildlife, the Maasai Mara, and stunning Great Rift Valley landscapes.", tourismHighlights: "Maasai Mara, Amboseli, Nairobi, Diani Beach, Mount Kenya, Lake Nakuru", featured: true },
  { regionSlug: "east-africa", name: "Tanzania", slug: "tanzania", countryCode: "TZ", capital: "Dodoma", currency: "TZS", languagesSpoken: "Swahili, English", bestTimeToVisit: "June to October", description: "The Serengeti, Kilimanjaro, and Zanzibar make Tanzania one of Africa's premier destinations.", tourismHighlights: "Serengeti, Kilimanjaro, Zanzibar, Ngorongoro Crater, Tarangire", featured: true },
  { regionSlug: "east-africa", name: "Rwanda", slug: "rwanda", countryCode: "RW", capital: "Kigali", currency: "RWF", languagesSpoken: "Kinyarwanda, French, English", bestTimeToVisit: "June to September", description: "The land of a thousand hills, famous for mountain gorilla trekking and remarkable post-genocide resilience.", tourismHighlights: "Gorilla Trekking, Volcanoes NP, Kigali Memorial, Lake Kivu, Nyungwe Forest", featured: true },
  { regionSlug: "east-africa", name: "Uganda", slug: "uganda", countryCode: "UG", capital: "Kampala", currency: "UGX", languagesSpoken: "English, Luganda, Swahili", bestTimeToVisit: "December to February, June to July", description: "The Pearl of Africa — gorillas, chimpanzees, Bwindi Forest, and the source of the Nile.", tourismHighlights: "Bwindi Forest, Murchison Falls, Queen Elizabeth NP, Source of the Nile, Lake Victoria", featured: true },
  { regionSlug: "east-africa", name: "Ethiopia", slug: "ethiopia", countryCode: "ET", capital: "Addis Ababa", currency: "ETB", languagesSpoken: "Amharic, Oromo, English", bestTimeToVisit: "October to February", description: "Ancient civilisation, rock-hewn churches, the Danakil Depression, and unique highland cultures.", tourismHighlights: "Lalibela Churches, Danakil Depression, Simien Mountains, Omo Valley, Axum", featured: true },
  { regionSlug: "east-africa", name: "Burundi", slug: "burundi", countryCode: "BI", capital: "Gitega", currency: "BIF", languagesSpoken: "Kirundi, French, English", bestTimeToVisit: "June to August", description: "A small landlocked country with beautiful lake shores, rolling hills, and authentic culture.", tourismHighlights: "Lake Tanganyika, Kibira Forest, Rusizi Delta", featured: false },
  { regionSlug: "east-africa", name: "Djibouti", slug: "djibouti", countryCode: "DJ", capital: "Djibouti City", currency: "DJF", languagesSpoken: "French, Arabic, Somali, Afar", bestTimeToVisit: "October to April", description: "A tiny but spectacular country where whale sharks, hot springs, and salt lakes define the landscape.", tourismHighlights: "Lake Assal, Gulf of Tadjoura, Whale Shark Snorkelling, Ardoukôba Volcano", featured: false },
  { regionSlug: "east-africa", name: "Somalia", slug: "somalia", countryCode: "SO", capital: "Mogadishu", currency: "SOS", languagesSpoken: "Somali, Arabic", bestTimeToVisit: "December to March", description: "Somalia has a long coastline and a rich heritage of trade, poetry, and camel culture.", tourismHighlights: "Mogadishu beaches, Laas Geel Cave Paintings, Somaliland", featured: false },
  { regionSlug: "east-africa", name: "Eritrea", slug: "eritrea", countryCode: "ER", capital: "Asmara", currency: "ERN", languagesSpoken: "Tigrinya, Arabic, English", bestTimeToVisit: "October to March", description: "A hidden gem with Italian-colonial architecture, stunning Red Sea coastline, and ancient history.", tourismHighlights: "Asmara Art Deco, Dahlak Archipelago, Massawa old town", featured: false },
  { regionSlug: "east-africa", name: "Comoros", slug: "comoros", countryCode: "KM", capital: "Moroni", currency: "KMF", languagesSpoken: "Comorian, Arabic, French", bestTimeToVisit: "May to October", description: "Remote volcanic islands in the Indian Ocean known for ylang-ylang, marine life, and pristine beaches.", tourismHighlights: "Mount Karthala, Mohéli Marine Park, Anjouan, deserted beaches", featured: false },
  { regionSlug: "east-africa", name: "Seychelles", slug: "seychelles", countryCode: "SC", capital: "Victoria", currency: "SCR", languagesSpoken: "Seychellois Creole, English, French", bestTimeToVisit: "April to May, October to November", description: "Pristine granite-boulder beaches, turquoise waters, and unique wildlife on 115 paradisiacal islands.", tourismHighlights: "Anse Lazio, Vallée de Mai, Aldabra Atoll, coral reefs, giant tortoises", featured: true },
  { regionSlug: "east-africa", name: "Mauritius", slug: "mauritius", countryCode: "MU", capital: "Port Louis", currency: "MUR", languagesSpoken: "English, French, Mauritian Creole", bestTimeToVisit: "May to December", description: "A cosmopolitan island paradise with luxury resorts, blue lagoons, and multicultural heritage.", tourismHighlights: "Chamarel Coloured Earth, Black River Gorges, Le Morne, undersea waterfall illusion", featured: true },
  { regionSlug: "east-africa", name: "South Sudan", slug: "south-sudan", countryCode: "SS", capital: "Juba", currency: "SSP", languagesSpoken: "English, Dinka, Nuer", bestTimeToVisit: "November to February", description: "The world's newest country with vast wetlands, wildlife, and the Sudd — one of the world's largest swamps.", tourismHighlights: "Boma NP, Nimule NP, Sudd Wetlands, Nile River", featured: false },

  // ── WEST AFRICA ─────────────────────────────────────────────────────────────
  { regionSlug: "west-africa", name: "Nigeria", slug: "nigeria", countryCode: "NG", capital: "Abuja", currency: "NGN", languagesSpoken: "English, Hausa, Yoruba, Igbo", bestTimeToVisit: "November to March", description: "Africa's most populous nation — a powerhouse of culture, music, film, business, and natural diversity.", tourismHighlights: "Lagos, Abuja, Yankari NP, Olumo Rock, Zuma Rock, Osun-Osogbo Grove", featured: true },
  { regionSlug: "west-africa", name: "Ghana", slug: "ghana", countryCode: "GH", capital: "Accra", currency: "GHS", languagesSpoken: "English, Twi, Akan, Ga", bestTimeToVisit: "November to March", description: "Gateway to Africa with historic forts, Cape Coast Castle, vibrant Accra, and welcoming culture.", tourismHighlights: "Cape Coast Castle, Kakum NP, Accra, Mole NP, Elmina, Kintampo Falls", featured: true },
  { regionSlug: "west-africa", name: "Senegal", slug: "senegal", countryCode: "SN", capital: "Dakar", currency: "XOF", languagesSpoken: "French, Wolof, Serer", bestTimeToVisit: "November to May", description: "One of West Africa's most welcoming destinations with stunning beaches, culture, and wildlife.", tourismHighlights: "Dakar, Goree Island, Casamance, Pink Lake, Djoudj Bird Sanctuary", featured: true },
  { regionSlug: "west-africa", name: "Ivory Coast", slug: "ivory-coast", countryCode: "CI", capital: "Yamoussoukro", currency: "XOF", languagesSpoken: "French, Dioula, Bete", bestTimeToVisit: "November to March", description: "The economic hub of Francophone West Africa with beaches, rainforests, and vibrant city life.", tourismHighlights: "Abidjan, Taï NP, Assinie Beach, Basilica of Our Lady of Peace", featured: false },
  { regionSlug: "west-africa", name: "Cameroon", slug: "cameroon", countryCode: "CM", capital: "Yaoundé", currency: "XAF", languagesSpoken: "French, English, Fulfulde", bestTimeToVisit: "November to March", description: "Africa in miniature — rainforests, savanna, mountains, beaches, and extraordinary wildlife.", tourismHighlights: "Mount Cameroon, Waza NP, Kribi Beach, Dja Faunal Reserve, Limbe", featured: false },
  { regionSlug: "west-africa", name: "Mali", slug: "mali", countryCode: "ML", capital: "Bamako", currency: "XOF", languagesSpoken: "French, Bambara, Songhai", bestTimeToVisit: "November to February", description: "Ancient empire heartland with Timbuktu, Djenne mud-brick mosque, and trans-Saharan heritage.", tourismHighlights: "Timbuktu, Djenne Grand Mosque, Dogon Country, Niger River", featured: false },
  { regionSlug: "west-africa", name: "Benin", slug: "benin", countryCode: "BJ", capital: "Porto-Novo", currency: "XOF", languagesSpoken: "French, Fon, Yoruba", bestTimeToVisit: "November to March", description: "The birthplace of Voodoo religion and home to the magnificent Royal Palaces of Abomey.", tourismHighlights: "Ouidah, Cotonou, Abomey Palaces, Ganvie Lake Village, Pendjari NP", featured: false },
  { regionSlug: "west-africa", name: "Togo", slug: "togo", countryCode: "TG", capital: "Lomé", currency: "XOF", languagesSpoken: "French, Ewe, Kabiye", bestTimeToVisit: "November to February", description: "A compact West African gem with beautiful beaches, lush highlands, and traditional markets.", tourismHighlights: "Lomé, Kpalimé, Tamberma Valley, Fazao-Malfakassa NP", featured: false },
  { regionSlug: "west-africa", name: "Burkina Faso", slug: "burkina-faso", countryCode: "BF", capital: "Ouagadougou", currency: "XOF", languagesSpoken: "French, Mooré, Dioula", bestTimeToVisit: "November to February", description: "Land of the upright people — vibrant culture, FESPACO film festival, and desert-edge landscapes.", tourismHighlights: "Ouagadougou, Tiébélé Village, Sindou Peaks, FESPACO Festival", featured: false },
  { regionSlug: "west-africa", name: "Guinea", slug: "guinea", countryCode: "GN", capital: "Conakry", currency: "GNF", languagesSpoken: "French, Pular, Malinké", bestTimeToVisit: "November to May", description: "The water tower of West Africa with mountains, waterfalls, and the headwaters of major rivers.", tourismHighlights: "Fouta Djallon Highlands, Conakry, Bossou Chimpanzees, Loos Islands", featured: false },
  { regionSlug: "west-africa", name: "Sierra Leone", slug: "sierra-leone", countryCode: "SL", capital: "Freetown", currency: "SLL", languagesSpoken: "English, Krio, Mende, Temne", bestTimeToVisit: "December to April", description: "Beautiful beaches, rainforests, and a resilient culture — Sierra Leone is re-emerging as a travel destination.", tourismHighlights: "Tokeh Beach, Tiwai Island, Outamba-Kilimi NP, Freetown", featured: false },
  { regionSlug: "west-africa", name: "Gambia", slug: "gambia", countryCode: "GM", capital: "Banjul", currency: "GMD", languagesSpoken: "English, Mandinka, Wolof", bestTimeToVisit: "November to May", description: "The Smiling Coast — Africa's smallest country with excellent bird watching, beaches, and laid-back vibes.", tourismHighlights: "Banjul, Kiang West NP, Abuko Reserve, River Gambia", featured: false },
  { regionSlug: "west-africa", name: "Cape Verde", slug: "cape-verde", countryCode: "CV", capital: "Praia", currency: "CVE", languagesSpoken: "Portuguese, Kriolu", bestTimeToVisit: "November to June", description: "Volcanic Atlantic island archipelago with music, beaches, water sports, and warm year-round climate.", tourismHighlights: "Sal Island, São Vicente, Santo Antão Trekking, Mindelo music scene", featured: false },

  // ── SOUTHERN AFRICA ──────────────────────────────────────────────────────────
  { regionSlug: "southern-africa", name: "South Africa", slug: "south-africa", countryCode: "ZA", capital: "Pretoria", currency: "ZAR", languagesSpoken: "Zulu, Xhosa, Afrikaans, English (11 official languages)", bestTimeToVisit: "May to September", description: "The rainbow nation — Cape Town, safari parks, wine routes, and diverse coastal landscapes.", tourismHighlights: "Kruger NP, Cape Town, Garden Route, Table Mountain, Victoria & Alfred Waterfront", featured: true },
  { regionSlug: "southern-africa", name: "Zimbabwe", slug: "zimbabwe", countryCode: "ZW", capital: "Harare", currency: "ZWL", languagesSpoken: "Shona, Ndebele, English", bestTimeToVisit: "May to October", description: "Victoria Falls, Hwange, Great Zimbabwe ruins, and a warm welcoming people make this a must-visit.", tourismHighlights: "Victoria Falls, Hwange NP, Great Zimbabwe, Mana Pools, Lake Kariba", featured: true },
  { regionSlug: "southern-africa", name: "Zambia", slug: "zambia", countryCode: "ZM", capital: "Lusaka", currency: "ZMW", languagesSpoken: "English, Bemba, Nyanja, Tonga", bestTimeToVisit: "May to October", description: "Home to the mighty Victoria Falls on its Zambian side, South Luangwa, and authentic bush experience.", tourismHighlights: "Victoria Falls, South Luangwa NP, Lower Zambezi NP, Kafue NP", featured: true },
  { regionSlug: "southern-africa", name: "Botswana", slug: "botswana", countryCode: "BW", capital: "Gaborone", currency: "BWP", languagesSpoken: "English, Setswana", bestTimeToVisit: "May to October", description: "Luxury safari in pristine wilderness — the Okavango Delta, Chobe, and the Kalahari Desert.", tourismHighlights: "Okavango Delta, Chobe NP, Kalahari Desert, Moremi Game Reserve, Salt Pans", featured: true },
  { regionSlug: "southern-africa", name: "Namibia", slug: "namibia", countryCode: "NA", capital: "Windhoek", currency: "NAD", languagesSpoken: "English, Afrikaans, German, Oshiwambo", bestTimeToVisit: "May to October", description: "Vast desert landscapes, red dunes, remarkable wildlife, and the oldest desert on earth.", tourismHighlights: "Sossusvlei Dunes, Etosha NP, Fish River Canyon, Skeleton Coast, Spitzkoppe", featured: true },
  { regionSlug: "southern-africa", name: "Mozambique", slug: "mozambique", countryCode: "MZ", capital: "Maputo", currency: "MZN", languagesSpoken: "Portuguese, Swahili, Makhuwa", bestTimeToVisit: "May to November", description: "Pristine Indian Ocean beaches, Bazaruto Archipelago, and a vibrant Portuguese-African culture.", tourismHighlights: "Bazaruto Archipelago, Gorongosa NP, Tofo Beach, Pemba, Maputo", featured: true },
  { regionSlug: "southern-africa", name: "Malawi", slug: "malawi", countryCode: "MW", capital: "Lilongwe", currency: "MWK", languagesSpoken: "Chichewa, English", bestTimeToVisit: "May to November", description: "The Warm Heart of Africa — Lake Malawi, diverse culture, and mountain trekking.", tourismHighlights: "Lake Malawi, Liwonde NP, Mulanje Mountain, Nkhotakota, Cape Maclear", featured: false },
  { regionSlug: "southern-africa", name: "Madagascar", slug: "madagascar", countryCode: "MG", capital: "Antananarivo", currency: "MGA", languagesSpoken: "Malagasy, French", bestTimeToVisit: "April to November", description: "A world apart — unique wildlife including lemurs, bizarre landscapes, and ancient culture.", tourismHighlights: "Avenue of Baobabs, Lemur Parks, Tsingy de Bemaraha, Nosy Be, Ranomafana NP", featured: true },
  { regionSlug: "southern-africa", name: "Angola", slug: "angola", countryCode: "AO", capital: "Luanda", currency: "AOA", languagesSpoken: "Portuguese, Umbundu, Kimbundu", bestTimeToVisit: "May to October", description: "A resurgent nation with stunning Atlantic coastline, Kalandula Falls, and diverse landscapes.", tourismHighlights: "Kalandula Falls, Kissama NP, Luanda Bay, Serra da Leba Pass", featured: false },
  { regionSlug: "southern-africa", name: "Lesotho", slug: "lesotho", countryCode: "LS", capital: "Maseru", currency: "LSL", languagesSpoken: "Sesotho, English", bestTimeToVisit: "April to October", description: "The kingdom in the sky — landlocked mountain kingdom with trekking, pony trails, and ski resorts.", tourismHighlights: "Sani Pass, Maletsunyane Falls, Katse Dam, Sehlabathebe NP", featured: false },
  { regionSlug: "southern-africa", name: "Eswatini", slug: "eswatini", countryCode: "SZ", capital: "Mbabane", currency: "SZL", languagesSpoken: "Swati, English", bestTimeToVisit: "May to August", description: "Small kingdom of cultural festivals, beautiful game reserves, and traditional Swazi life.", tourismHighlights: "Hlane Royal NP, Mkhaya Game Reserve, Mlilwane, Reed Dance Festival", featured: false },

  // ── NORTH AFRICA ─────────────────────────────────────────────────────────────
  { regionSlug: "north-africa", name: "Egypt", slug: "egypt", countryCode: "EG", capital: "Cairo", currency: "EGP", languagesSpoken: "Arabic", bestTimeToVisit: "October to April", description: "The cradle of civilisation — Pyramids of Giza, Sphinx, Nile cruises, and the Valley of the Kings.", tourismHighlights: "Pyramids of Giza, Luxor, Aswan, Red Sea, Siwa Oasis, Alexandria", featured: true },
  { regionSlug: "north-africa", name: "Morocco", slug: "morocco", countryCode: "MA", capital: "Rabat", currency: "MAD", languagesSpoken: "Arabic, Berber, French", bestTimeToVisit: "March to May, September to November", description: "Imperial cities, Sahara dunes, colourful souks, and stunning Riad hospitality.", tourismHighlights: "Marrakech, Fes Medina, Sahara Desert, Chefchaouen, Atlas Mountains, Essaouira", featured: true },
  { regionSlug: "north-africa", name: "Tunisia", slug: "tunisia", countryCode: "TN", capital: "Tunis", currency: "TND", languagesSpoken: "Arabic, French", bestTimeToVisit: "March to May, September to November", description: "Carthage ruins, Saharan landscapes, Mediterranean beaches, and authentic Arab medinas.", tourismHighlights: "Tunis Medina, Carthage, Matmata, Sahara, Djerba, Sidi Bou Said", featured: false },
  { regionSlug: "north-africa", name: "Algeria", slug: "algeria", countryCode: "DZ", capital: "Algiers", currency: "DZD", languagesSpoken: "Arabic, Tamazight, French", bestTimeToVisit: "October to April", description: "Africa's largest country with immense Sahara landscapes, Roman ruins, and rich Berber heritage.", tourismHighlights: "Tassili n'Ajjer, Algiers Casbah, Timgad Roman Ruins, Sahara Dunes", featured: false },
  { regionSlug: "north-africa", name: "Libya", slug: "libya", countryCode: "LY", capital: "Tripoli", currency: "LYD", languagesSpoken: "Arabic", bestTimeToVisit: "October to March", description: "Leptis Magna, Sabratha, Cyrene — some of the world's finest Roman ruins in a dramatic desert setting.", tourismHighlights: "Leptis Magna, Sabratha, Cyrene, Saharan Sand Seas, Ghadames old town", featured: false },
  { regionSlug: "north-africa", name: "Sudan", slug: "sudan", countryCode: "SD", capital: "Khartoum", currency: "SDG", languagesSpoken: "Arabic, English, Nubian", bestTimeToVisit: "October to April", description: "Ancient Nubian pyramids, Nile confluences, and a remarkable civilisation older than Egypt.", tourismHighlights: "Meroe Pyramids, Khartoum, Nile Confluence, Jebel Barkal, Karima", featured: false },

  // ── CENTRAL AFRICA ───────────────────────────────────────────────────────────
  { regionSlug: "central-africa", name: "DR Congo", slug: "dr-congo", countryCode: "CD", capital: "Kinshasa", currency: "CDF", languagesSpoken: "French, Lingala, Swahili, Kikongo", bestTimeToVisit: "June to August", description: "The heart of Africa — lowland gorillas, Congo River, Virunga volcanoes, and ancient rainforests.", tourismHighlights: "Virunga NP, Okapi Wildlife Reserve, Congo River, Kahuzi-Biega NP, Lola ya Bonobo", featured: true },
  { regionSlug: "central-africa", name: "Republic of Congo", slug: "republic-of-congo", countryCode: "CG", capital: "Brazzaville", currency: "XAF", languagesSpoken: "French, Lingala, Kituba", bestTimeToVisit: "June to September", description: "Pristine rainforests, Odzala-Kokoua National Park, and forest elephants in the heart of Africa.", tourismHighlights: "Odzala-Kokoua NP, Brazzaville, Congo River, Sangha Trinational", featured: false },
  { regionSlug: "central-africa", name: "Gabon", slug: "gabon", countryCode: "GA", capital: "Libreville", currency: "XAF", languagesSpoken: "French, Fang, Myene", bestTimeToVisit: "June to September", description: "80% forest-covered eco-tourism jewel with gorillas, surfing hippos, and pristine coastline.", tourismHighlights: "Lopé NP, Loango NP, Ivindo NP, Pointe-Denis Beach, Crystal Mountains", featured: false },
  { regionSlug: "central-africa", name: "Central African Republic", slug: "central-african-republic", countryCode: "CF", capital: "Bangui", currency: "XAF", languagesSpoken: "Sango, French", bestTimeToVisit: "December to April", description: "Dzanga-Sangha's forest elephants and lowland gorillas in one of Africa's most remote wild spaces.", tourismHighlights: "Dzanga-Sangha Reserve, Bayanga, Chinko Nature Reserve", featured: false },
  { regionSlug: "central-africa", name: "Equatorial Guinea", slug: "equatorial-guinea", countryCode: "GQ", capital: "Malabo", currency: "XAF", languagesSpoken: "Spanish, French, Portuguese", bestTimeToVisit: "December to February", description: "Oil-rich tiny nation with volcanic Bioko Island, rainforest gorillas, and a unique Spanish-African culture.", tourismHighlights: "Bioko Island, Monte Alen NP, Malabo, Río Muni forests", featured: false },
  { regionSlug: "central-africa", name: "São Tomé and Príncipe", slug: "sao-tome-and-principe", countryCode: "ST", capital: "São Tomé", currency: "STN", languagesSpoken: "Portuguese, Forro", bestTimeToVisit: "June to September", description: "Volcanic paradise islands in the Gulf of Guinea with incredible biodiversity and chocolate culture.", tourismHighlights: "Obo NP, cacao plantations, beaches, whale watching, endemic birds", featured: false },

  // ── WESTERN EUROPE ───────────────────────────────────────────────────────────
  { regionSlug: "western-europe", name: "France", slug: "france", countryCode: "FR", capital: "Paris", currency: "EUR", languagesSpoken: "French", bestTimeToVisit: "April to June, September to October", description: "The most visited country on earth — Paris, the Riviera, Loire chateaux, wine regions, and haute cuisine.", tourismHighlights: "Eiffel Tower, Louvre, Côte d'Azur, Champagne Region, Mont Saint-Michel, Loire Valley", featured: true },
  { regionSlug: "western-europe", name: "Germany", slug: "germany", countryCode: "DE", capital: "Berlin", currency: "EUR", languagesSpoken: "German", bestTimeToVisit: "May to September", description: "Beer gardens, fairytale castles, vibrant Berlin, and the world-famous Oktoberfest.", tourismHighlights: "Neuschwanstein Castle, Berlin, Black Forest, Rhine Valley, Bavarian Alps, Cologne Cathedral", featured: true },
  { regionSlug: "western-europe", name: "Spain", slug: "spain", countryCode: "ES", capital: "Madrid", currency: "EUR", languagesSpoken: "Spanish, Catalan, Basque, Galician", bestTimeToVisit: "March to May, September to November", description: "Flamenco, tapas, Gaudí architecture, sun-drenched coasts, and vibrant city culture.", tourismHighlights: "Sagrada Família, Alhambra, La Rambla, Prado Museum, Ibiza, San Sebastián", featured: true },
  { regionSlug: "western-europe", name: "Italy", slug: "italy", countryCode: "IT", capital: "Rome", currency: "EUR", languagesSpoken: "Italian", bestTimeToVisit: "April to June, September to October", description: "Rome, the Colosseum, Tuscany, Venice, and the world's greatest food — Italy is timeless.", tourismHighlights: "Colosseum, Vatican, Venice, Florence, Amalfi Coast, Cinque Terre, Sicily", featured: true },
  { regionSlug: "western-europe", name: "Switzerland", slug: "switzerland", countryCode: "CH", capital: "Bern", currency: "CHF", languagesSpoken: "German, French, Italian, Romansh", bestTimeToVisit: "June to August (summer), December to March (skiing)", description: "Alpine peaks, pristine lakes, luxury rail journeys, and impeccable chocolate and watches.", tourismHighlights: "Jungfrau, Matterhorn, Lucerne, Interlaken, Geneva Lake, Zermatt", featured: true },
  { regionSlug: "western-europe", name: "Netherlands", slug: "netherlands", countryCode: "NL", capital: "Amsterdam", currency: "EUR", languagesSpoken: "Dutch", bestTimeToVisit: "April to May (tulip season), June to August", description: "Tulip fields, windmills, canal cities, world-class museums, and a famously open-minded culture.", tourismHighlights: "Amsterdam canals, Keukenhof Gardens, Rijksmuseum, Kinderdijk windmills, Rotterdam", featured: false },
  { regionSlug: "western-europe", name: "Belgium", slug: "belgium", countryCode: "BE", capital: "Brussels", currency: "EUR", languagesSpoken: "Dutch, French, German", bestTimeToVisit: "April to October", description: "Medieval cities, waffles, craft beer, chocolate, and headquarters of the European Union.", tourismHighlights: "Bruges, Ghent, Brussels Grand Place, Ardennes, Antwerp, Battlefield of Waterloo", featured: false },
  { regionSlug: "western-europe", name: "Austria", slug: "austria", countryCode: "AT", capital: "Vienna", currency: "EUR", languagesSpoken: "German", bestTimeToVisit: "April to May, September to October", description: "Vienna's imperial palaces, the Alps, Mozart's Salzburg, and world-class classical music.", tourismHighlights: "Vienna Schönbrunn, Salzburg, Hallstatt, Innsbruck, Melk Abbey, skiing in Tyrol", featured: false },
  { regionSlug: "western-europe", name: "Portugal", slug: "portugal", countryCode: "PT", capital: "Lisbon", currency: "EUR", languagesSpoken: "Portuguese", bestTimeToVisit: "March to October", description: "Fado music, golden beaches, Lisbon trams, Port wine, and the great Age of Discovery heritage.", tourismHighlights: "Lisbon, Sintra, Algarve, Porto, Douro Valley, Obidos, Azores", featured: true },
  { regionSlug: "western-europe", name: "United Kingdom", slug: "united-kingdom", countryCode: "GB", capital: "London", currency: "GBP", languagesSpoken: "English, Welsh, Scottish Gaelic", bestTimeToVisit: "May to September", description: "Buckingham Palace, Scottish highlands, English countryside, and a world-leading cultural offering.", tourismHighlights: "London, Edinburgh, Lake District, Stonehenge, Oxford, Cotswolds, Giant's Causeway", featured: true },
  { regionSlug: "western-europe", name: "Ireland", slug: "ireland", countryCode: "IE", capital: "Dublin", currency: "EUR", languagesSpoken: "English, Irish", bestTimeToVisit: "April to September", description: "Green rolling hills, dramatic cliffs, ancient Celtic heritage, and legendary pub culture.", tourismHighlights: "Cliffs of Moher, Ring of Kerry, Dublin, Galway, Giant's Causeway, Rock of Cashel", featured: false },
  { regionSlug: "western-europe", name: "Luxembourg", slug: "luxembourg", countryCode: "LU", capital: "Luxembourg City", currency: "EUR", languagesSpoken: "Luxembourgish, French, German", bestTimeToVisit: "May to September", description: "A tiny grand duchy with medieval castles, beautiful gorges, and cosmopolitan European flair.", tourismHighlights: "Luxembourg City Bock Casemates, Vianden Castle, Mullerthal, Moselle Valley", featured: false },

  // ── EASTERN EUROPE ───────────────────────────────────────────────────────────
  { regionSlug: "eastern-europe", name: "Poland", slug: "poland", countryCode: "PL", capital: "Warsaw", currency: "PLN", languagesSpoken: "Polish", bestTimeToVisit: "May to September", description: "Krakow's medieval centre, Auschwitz, Tatra Mountains, Gdansk, and resilient Warsaw.", tourismHighlights: "Krakow Old Town, Auschwitz-Birkenau, Warsaw, Wieliczka Salt Mine, Tatra NP", featured: false },
  { regionSlug: "eastern-europe", name: "Czech Republic", slug: "czech-republic", countryCode: "CZ", capital: "Prague", currency: "CZK", languagesSpoken: "Czech", bestTimeToVisit: "April to May, September to October", description: "Prague's fairy-tale architecture, Bohemian castles, and world-famous Czech beer culture.", tourismHighlights: "Prague Old Town, Charles Bridge, Czech Castles, Český Krumlov, Pilsner Urquell", featured: true },
  { regionSlug: "eastern-europe", name: "Hungary", slug: "hungary", countryCode: "HU", capital: "Budapest", currency: "HUF", languagesSpoken: "Hungarian", bestTimeToVisit: "April to June, September to October", description: "Budapest straddling the Danube, thermal baths, Tokaj wines, and vibrant ruin bar culture.", tourismHighlights: "Budapest Chain Bridge, Parliament, Széchenyi Baths, Lake Balaton, Eger", featured: true },
  { regionSlug: "eastern-europe", name: "Romania", slug: "romania", countryCode: "RO", capital: "Bucharest", currency: "RON", languagesSpoken: "Romanian", bestTimeToVisit: "May to September", description: "Transylvania castles, Carpathian wilderness, Danube Delta, and vibrant Bucharest.", tourismHighlights: "Bran Castle (Dracula), Sinaia, Danube Delta, Sibiu, Painted Monasteries of Bucovina", featured: false },
  { regionSlug: "eastern-europe", name: "Croatia", slug: "croatia", countryCode: "HR", capital: "Zagreb", currency: "EUR", languagesSpoken: "Croatian", bestTimeToVisit: "June to September", description: "Adriatic coastline, Dubrovnik's walls, Plitvice Lakes, and hundreds of beautiful islands.", tourismHighlights: "Dubrovnik, Plitvice Lakes, Hvar Island, Split, Rovinj, Zadar, Šibenik", featured: true },
  { regionSlug: "eastern-europe", name: "Bulgaria", slug: "bulgaria", countryCode: "BG", capital: "Sofia", currency: "BGN", languagesSpoken: "Bulgarian", bestTimeToVisit: "May to September", description: "Rose Valley perfumes, Rila Monastery, Black Sea beaches, and underrated European charm.", tourismHighlights: "Rila Monastery, Sofia, Plovdiv, Varna Beach, Rhodopes Mountains", featured: false },
  { regionSlug: "eastern-europe", name: "Slovakia", slug: "slovakia", countryCode: "SK", capital: "Bratislava", currency: "EUR", languagesSpoken: "Slovak", bestTimeToVisit: "May to September", description: "Unexplored gem with stunning Tatras mountains, medieval castles, and authentic folk culture.", tourismHighlights: "High Tatras, Bratislava Old Town, Orava Castle, Slovak Paradise NP", featured: false },
  { regionSlug: "eastern-europe", name: "Serbia", slug: "serbia", countryCode: "RS", capital: "Belgrade", currency: "RSD", languagesSpoken: "Serbian", bestTimeToVisit: "April to October", description: "Vibrant Belgrade nightlife, Iron Gates gorge, medieval monasteries, and Nikola Tesla heritage.", tourismHighlights: "Belgrade Fortress, Exit Music Festival, Đavolja Varoš, Novi Sad, Uvac Canyon", featured: false },

  // ── NORTHERN EUROPE ──────────────────────────────────────────────────────────
  { regionSlug: "northern-europe", name: "Norway", slug: "norway", countryCode: "NO", capital: "Oslo", currency: "NOK", languagesSpoken: "Norwegian", bestTimeToVisit: "June to August (fjords), November to February (Northern Lights)", description: "Dramatic fjords, Northern Lights, midnight sun, and one of the world's most spectacular landscapes.", tourismHighlights: "Geirangerfjord, Northern Lights, Oslo, Bergen, Lofoten Islands, Trolltunga", featured: true },
  { regionSlug: "northern-europe", name: "Sweden", slug: "sweden", countryCode: "SE", capital: "Stockholm", currency: "SEK", languagesSpoken: "Swedish", bestTimeToVisit: "June to August", description: "Stockholm's archipelago, Lapland dog sledding, ABBA Museum, and the ICEHOTEL.", tourismHighlights: "Stockholm Gamla Stan, ICEHOTEL, Lapland, Gothenburg, Swedish Lapland, Gotland", featured: false },
  { regionSlug: "northern-europe", name: "Denmark", slug: "denmark", countryCode: "DK", capital: "Copenhagen", currency: "DKK", languagesSpoken: "Danish", bestTimeToVisit: "June to August", description: "LEGO land, Nyhavn harbour, Viking heritage, Hygge culture, and design-forward Copenhagen.", tourismHighlights: "Nyhavn, Tivoli Gardens, Legoland, Viking Ship Museum, Louisiana Museum", featured: false },
  { regionSlug: "northern-europe", name: "Finland", slug: "finland", countryCode: "FI", capital: "Helsinki", currency: "EUR", languagesSpoken: "Finnish, Swedish", bestTimeToVisit: "December to March (Lapland), June to August (summer)", description: "Santa Claus Village, Northern Lights, midnight sun, 188,000 lakes, and thousands of saunas.", tourismHighlights: "Lapland & Santa Claus, Northern Lights, Helsinki, Lake Saimaa, Rovaniemi", featured: false },
  { regionSlug: "northern-europe", name: "Iceland", slug: "iceland", countryCode: "IS", capital: "Reykjavik", currency: "ISK", languagesSpoken: "Icelandic", bestTimeToVisit: "June to August (midnight sun), September to March (Northern Lights)", description: "Volcanoes, geysers, glaciers, Northern Lights, whale watching, and otherworldly lava fields.", tourismHighlights: "Northern Lights, Golden Circle, Blue Lagoon, Jökulsárlón, Reykjavik", featured: true },
  { regionSlug: "northern-europe", name: "Estonia", slug: "estonia", countryCode: "EE", capital: "Tallinn", currency: "EUR", languagesSpoken: "Estonian", bestTimeToVisit: "May to September", description: "Tallinn's medieval old town, digital innovation, and beautiful Baltic forests and islands.", tourismHighlights: "Tallinn Old Town, Lahemaa NP, Pärnu Beach, Saaremaa Island", featured: false },
  { regionSlug: "northern-europe", name: "Latvia", slug: "latvia", countryCode: "LV", capital: "Riga", currency: "EUR", languagesSpoken: "Latvian", bestTimeToVisit: "May to September", description: "Riga's Art Nouveau architecture, Baltic beaches, and ancient castle towns.", tourismHighlights: "Riga Art Nouveau, Jūrmala, Gauja NP, Rundale Palace", featured: false },
  { regionSlug: "northern-europe", name: "Lithuania", slug: "lithuania", countryCode: "LT", capital: "Vilnius", currency: "EUR", languagesSpoken: "Lithuanian", bestTimeToVisit: "May to September", description: "Europe's geographical centre, baroque Vilnius, Curonian Spit, and the Hill of Crosses.", tourismHighlights: "Vilnius Old Town, Hill of Crosses, Trakai Island Castle, Curonian Spit", featured: false },

  // ── SOUTHERN EUROPE ──────────────────────────────────────────────────────────
  { regionSlug: "southern-europe", name: "Greece", slug: "greece", countryCode: "GR", capital: "Athens", currency: "EUR", languagesSpoken: "Greek", bestTimeToVisit: "April to June, September to October", description: "Ancient temples, volcanic islands, turquoise Aegean waters, and the birthplace of Western civilisation.", tourismHighlights: "Santorini, Acropolis, Mykonos, Rhodes, Meteora, Crete, Delphi", featured: true },
  { regionSlug: "southern-europe", name: "Turkey", slug: "turkey", countryCode: "TR", capital: "Ankara", currency: "TRY", languagesSpoken: "Turkish", bestTimeToVisit: "April to June, September to November", description: "Cappadocia's hot air balloons, Hagia Sophia, turquoise coast, and the unique Bosphorus divide.", tourismHighlights: "Cappadocia, Istanbul, Pamukkale, Ephesus, Turquoise Coast, Troy", featured: true },
  { regionSlug: "southern-europe", name: "Malta", slug: "malta", countryCode: "MT", capital: "Valletta", currency: "EUR", languagesSpoken: "Maltese, English", bestTimeToVisit: "April to June, September to November", description: "Ancient temples, the Grand Harbour, crystal-clear diving waters, and a tiny island packed with history.", tourismHighlights: "Valletta, Blue Lagoon, Azure Window, St John's Co-Cathedral, Megalithic Temples", featured: false },
  { regionSlug: "southern-europe", name: "Cyprus", slug: "cyprus", countryCode: "CY", capital: "Nicosia", currency: "EUR", languagesSpoken: "Greek, Turkish", bestTimeToVisit: "March to May, September to November", description: "Aphrodite's island — golden beaches, crusader castles, wine routes, and warm Mediterranean sun.", tourismHighlights: "Paphos, Troodos Mountains, Ayia Napa, Kyrenia Castle, Akamas Peninsula", featured: false },
  { regionSlug: "southern-europe", name: "Montenegro", slug: "montenegro", countryCode: "ME", capital: "Podgorica", currency: "EUR", languagesSpoken: "Montenegrin, Serbian", bestTimeToVisit: "May to September", description: "Dramatic Adriatic coast, Kotor's medieval bay, Durmitor mountains, and rapidly growing eco-tourism.", tourismHighlights: "Bay of Kotor, Durmitor NP, Sveti Stefan, Tara Canyon, Budva Riviera", featured: false },

  // ── SOUTHEAST ASIA ───────────────────────────────────────────────────────────
  { regionSlug: "southeast-asia", name: "Thailand", slug: "thailand", countryCode: "TH", capital: "Bangkok", currency: "THB", languagesSpoken: "Thai", bestTimeToVisit: "November to April", description: "Land of smiles — ancient temples, Bangkok street food, Chiang Mai markets, and paradise beaches.", tourismHighlights: "Grand Palace, Chiang Mai, Koh Phi Phi, Ayutthaya, Phuket, Railay Beach", featured: true },
  { regionSlug: "southeast-asia", name: "Vietnam", slug: "vietnam", countryCode: "VN", capital: "Hanoi", currency: "VND", languagesSpoken: "Vietnamese", bestTimeToVisit: "February to April (north), November to April (south)", description: "Ha Long Bay, ancient Hoi An, Saigon's energy, and one of the world's great food cultures.", tourismHighlights: "Ha Long Bay, Hoi An, Ho Chi Minh City, Sapa, Hue, Phong Nha Caves", featured: true },
  { regionSlug: "southeast-asia", name: "Indonesia", slug: "indonesia", countryCode: "ID", capital: "Jakarta", currency: "IDR", languagesSpoken: "Bahasa Indonesia, Javanese, Balinese", bestTimeToVisit: "May to September", description: "17,000 islands — Bali's temples and beaches, Borobudur, Komodo dragons, and volcanic highlands.", tourismHighlights: "Bali, Borobudur, Komodo NP, Raja Ampat, Prambanan, Lombok, Bromo Volcano", featured: true },
  { regionSlug: "southeast-asia", name: "Philippines", slug: "philippines", countryCode: "PH", capital: "Manila", currency: "PHP", languagesSpoken: "Filipino (Tagalog), English", bestTimeToVisit: "December to May", description: "7,641 islands with world-famous diving, Palawan's secret lagoons, and warm Filipino hospitality.", tourismHighlights: "Palawan, Chocolate Hills, Boracay, Tubbataha Reef, Intramuros, Mayon Volcano", featured: true },
  { regionSlug: "southeast-asia", name: "Malaysia", slug: "malaysia", countryCode: "MY", capital: "Kuala Lumpur", currency: "MYR", languagesSpoken: "Malay, English, Mandarin, Tamil", bestTimeToVisit: "December to April (west coast)", description: "Petronas Towers, Borneo rainforests, Cameron Highlands, and extraordinary multicultural food.", tourismHighlights: "Petronas Towers, Borneo, Cameron Highlands, Langkawi, George Town, Mount Kinabalu", featured: true },
  { regionSlug: "southeast-asia", name: "Singapore", slug: "singapore", countryCode: "SG", capital: "Singapore", currency: "SGD", languagesSpoken: "English, Mandarin, Malay, Tamil", bestTimeToVisit: "February to April", description: "The Lion City — Gardens by the Bay, Marina Bay Sands, extraordinary food courts, and Asian luxury.", tourismHighlights: "Gardens by the Bay, Marina Bay Sands, Sentosa, Hawker Centres, Universal Studios", featured: true },
  { regionSlug: "southeast-asia", name: "Cambodia", slug: "cambodia", countryCode: "KH", capital: "Phnom Penh", currency: "KHR", languagesSpoken: "Khmer", bestTimeToVisit: "November to April", description: "Angkor Wat — the largest religious monument on earth — surrounded by jungle and Khmer history.", tourismHighlights: "Angkor Wat, Siem Reap, Phnom Penh, Kep, Sihanoukville, Tonlé Sap Lake", featured: true },
  { regionSlug: "southeast-asia", name: "Myanmar", slug: "myanmar", countryCode: "MM", capital: "Naypyidaw", currency: "MMK", languagesSpoken: "Burmese", bestTimeToVisit: "November to February", description: "Bagan's ancient pagodas, Inle Lake, and deeply preserved Buddhist culture and tradition.", tourismHighlights: "Bagan Temples, Inle Lake, Mandalay, Shwedagon Pagoda, Ngapali Beach", featured: false },
  { regionSlug: "southeast-asia", name: "Laos", slug: "laos", countryCode: "LA", capital: "Vientiane", currency: "LAK", languagesSpoken: "Lao", bestTimeToVisit: "November to March", description: "Sleepy Mekong towns, Luang Prabang monks, Kuang Si waterfalls, and the Plain of Jars.", tourismHighlights: "Luang Prabang, Kuang Si Falls, Plain of Jars, Vang Vieng, Si Phan Don", featured: false },

  // ── EAST ASIA ─────────────────────────────────────────────────────────────────
  { regionSlug: "east-asia", name: "China", slug: "china", countryCode: "CN", capital: "Beijing", currency: "CNY", languagesSpoken: "Mandarin, Cantonese, Shanghainese", bestTimeToVisit: "April to May, September to October", description: "The Great Wall, Forbidden City, terracotta army, Li River, and the world's largest living culture.", tourismHighlights: "Great Wall, Forbidden City, Xi'an Terracotta Army, Li River, Zhangjiajie, Shanghai", featured: true },
  { regionSlug: "east-asia", name: "Japan", slug: "japan", countryCode: "JP", capital: "Tokyo", currency: "JPY", languagesSpoken: "Japanese", bestTimeToVisit: "March to May (cherry blossom), October to November (autumn)", description: "Ancient temples, Mount Fuji, bullet trains, cherry blossoms, sushi, and cutting-edge modernity.", tourismHighlights: "Mount Fuji, Kyoto Temples, Tokyo Shibuya, Osaka, Hiroshima, Nara Deer Park", featured: true },
  { regionSlug: "east-asia", name: "South Korea", slug: "south-korea", countryCode: "KR", capital: "Seoul", currency: "KRW", languagesSpoken: "Korean", bestTimeToVisit: "April to June, September to October", description: "K-pop and K-drama culture, Gyeongbokgung Palace, Jeju Island, and exceptional Korean cuisine.", tourismHighlights: "Gyeongbokgung Palace, Jeju Island, Busan, DMZ, N Seoul Tower, Bukchon Village", featured: false },
  { regionSlug: "east-asia", name: "Taiwan", slug: "taiwan", countryCode: "TW", capital: "Taipei", currency: "TWD", languagesSpoken: "Mandarin, Taiwanese", bestTimeToVisit: "September to November", description: "Taroko Gorge, Sun Moon Lake, night markets, and one of Asia's most welcoming destinations.", tourismHighlights: "Taroko Gorge, Sun Moon Lake, Jiufen, Taipei 101, Alishan, night markets", featured: false },
  { regionSlug: "east-asia", name: "Mongolia", slug: "mongolia", countryCode: "MN", capital: "Ulaanbaatar", currency: "MNT", languagesSpoken: "Mongolian", bestTimeToVisit: "June to September", description: "Vast steppe, Gobi Desert, nomadic culture, and the legacy of Genghis Khan's mighty empire.", tourismHighlights: "Gobi Desert, Genghis Khan Statue, Terelj NP, Mongolian steppe, Eagle hunting", featured: false },

  // ── SOUTH ASIA ────────────────────────────────────────────────────────────────
  { regionSlug: "south-asia", name: "India", slug: "india", countryCode: "IN", capital: "New Delhi", currency: "INR", languagesSpoken: "Hindi, English, Bengali, Tamil and 20+ others", bestTimeToVisit: "October to March", description: "The Taj Mahal, Rajasthan forts, Kerala backwaters, and a civilisation spanning 5,000 years.", tourismHighlights: "Taj Mahal, Rajasthan, Kerala Backwaters, Varanasi, Goa, Jaipur, Ladakh", featured: true },
  { regionSlug: "south-asia", name: "Nepal", slug: "nepal", countryCode: "NP", capital: "Kathmandu", currency: "NPR", languagesSpoken: "Nepali, English", bestTimeToVisit: "October to November, March to May", description: "Everest Base Camp, Annapurna Circuit, Buddhist culture, and the gateway to the Himalayas.", tourismHighlights: "Everest Base Camp, Annapurna, Kathmandu Durbar Square, Pokhara, Chitwan NP", featured: true },
  { regionSlug: "south-asia", name: "Sri Lanka", slug: "sri-lanka", countryCode: "LK", capital: "Colombo", currency: "LKR", languagesSpoken: "Sinhala, Tamil, English", bestTimeToVisit: "December to March (west/south coast)", description: "Ancient ruins, wild elephants, tea plantations, golden beaches, and a teardrop of paradise.", tourismHighlights: "Sigiriya Rock, Temple of Tooth, Ella, Yala NP, Mirissa Whales, Galle Fort", featured: true },
  { regionSlug: "south-asia", name: "Maldives", slug: "maldives", countryCode: "MV", capital: "Malé", currency: "MVR", languagesSpoken: "Dhivehi, English", bestTimeToVisit: "November to April", description: "The ultimate overwater bungalow paradise — coral atolls, crystal-clear turquoise lagoons, and marine life.", tourismHighlights: "Overwater bungalows, coral reefs, whale shark snorkelling, submarine, dolphin cruises", featured: true },
  { regionSlug: "south-asia", name: "Bangladesh", slug: "bangladesh", countryCode: "BD", capital: "Dhaka", currency: "BDT", languagesSpoken: "Bengali", bestTimeToVisit: "October to March", description: "Sundarbans mangrove forest, ancient mosques, river cultures, and the world's largest river delta.", tourismHighlights: "Sundarbans, Bagerhat Mosque City, Cox's Bazar, Paharpur, Srimangal Tea Gardens", featured: false },
  { regionSlug: "south-asia", name: "Bhutan", slug: "bhutan", countryCode: "BT", capital: "Thimphu", currency: "BTN", languagesSpoken: "Dzongkha, English", bestTimeToVisit: "March to May, September to November", description: "The last Himalayan Buddhist kingdom — Tiger's Nest monastery, Gross National Happiness, pristine nature.", tourismHighlights: "Tiger's Nest Monastery, Punakha Dzong, Dochula Pass, Haa Valley, Bumthang", featured: false },
  { regionSlug: "south-asia", name: "Pakistan", slug: "pakistan", countryCode: "PK", capital: "Islamabad", currency: "PKR", languagesSpoken: "Urdu, Punjabi, Sindhi, Pashto, English", bestTimeToVisit: "April to September (north), November to February (south)", description: "K2, the Karakoram Highway, ancient Mohenjo-daro, and Lahore's Mughal wonders.", tourismHighlights: "K2 Base Camp, Hunza Valley, Lahore Fort, Mohenjo-daro, Karakoram Highway", featured: false },

  // ── MIDDLE EAST ───────────────────────────────────────────────────────────────
  { regionSlug: "middle-east", name: "United Arab Emirates", slug: "uae", countryCode: "AE", capital: "Abu Dhabi", currency: "AED", languagesSpoken: "Arabic, English", bestTimeToVisit: "November to April", description: "Burj Khalifa, desert safaris, luxury shopping, and world-class architecture in Dubai and Abu Dhabi.", tourismHighlights: "Burj Khalifa, Dubai Mall, Abu Dhabi, desert safari, Palm Jumeirah, Louvre Abu Dhabi", featured: true },
  { regionSlug: "middle-east", name: "Jordan", slug: "jordan", countryCode: "JO", capital: "Amman", currency: "JOD", languagesSpoken: "Arabic, English", bestTimeToVisit: "March to May, September to November", description: "Petra's rose-red city, Wadi Rum's Mars-like desert, and the therapeutic Dead Sea.", tourismHighlights: "Petra, Wadi Rum, Dead Sea, Aqaba, Jerash, Dana Biosphere Reserve", featured: true },
  { regionSlug: "middle-east", name: "Oman", slug: "oman", countryCode: "OM", capital: "Muscat", currency: "OMR", languagesSpoken: "Arabic, English", bestTimeToVisit: "October to April", description: "Ancient forts, wadis, Empty Quarter dunes, and the most genuine Arab hospitality.", tourismHighlights: "Muscat, Wahiba Sands, Wadi Shab, Jebel Akhdar, Nizwa Fort, Salalah", featured: true },
  { regionSlug: "middle-east", name: "Saudi Arabia", slug: "saudi-arabia", countryCode: "SA", capital: "Riyadh", currency: "SAR", languagesSpoken: "Arabic", bestTimeToVisit: "November to March", description: "AlUla's ancient Nabataean city, Riyadh's skyline, Red Sea diving, and Vision 2030 transformation.", tourismHighlights: "AlUla, NEOM, Diriyah, Jeddah Old Town, Edge of the World, Red Sea", featured: false },
  { regionSlug: "middle-east", name: "Qatar", slug: "qatar", countryCode: "QA", capital: "Doha", currency: "QAR", languagesSpoken: "Arabic, English", bestTimeToVisit: "November to April", description: "Futuristic Doha, Museum of Islamic Art, and a tiny peninsula that hosted the FIFA World Cup 2022.", tourismHighlights: "Museum of Islamic Art, Souq Waqif, Katara Cultural Village, The Pearl, Desert tours", featured: false },
  { regionSlug: "middle-east", name: "Israel", slug: "israel", countryCode: "IL", capital: "Jerusalem", currency: "ILS", languagesSpoken: "Hebrew, Arabic, English", bestTimeToVisit: "March to May, September to November", description: "Jerusalem's holy sites, Tel Aviv's beaches, Masada, Dead Sea, and Galilee.", tourismHighlights: "Jerusalem Old City, Western Wall, Dead Sea, Masada, Tel Aviv, Sea of Galilee", featured: false },
  { regionSlug: "middle-east", name: "Lebanon", slug: "lebanon", countryCode: "LB", capital: "Beirut", currency: "LBP", languagesSpoken: "Arabic, French, English", bestTimeToVisit: "April to June, September to November", description: "Beirut's vibrant culture, Baalbek's Roman temples, cedar forests, and Mediterranean cuisine.", tourismHighlights: "Baalbek, Byblos, Beirut, Qadisha Valley, Cedars of God, Jeita Grotto", featured: false },

  // ── NORTH AMERICA ─────────────────────────────────────────────────────────────
  { regionSlug: "north-america", name: "United States", slug: "united-states", countryCode: "US", capital: "Washington D.C.", currency: "USD", languagesSpoken: "English, Spanish", bestTimeToVisit: "Varies by region — spring and autumn generally ideal", description: "Grand Canyon, New York City, Yellowstone, Miami beaches, and a continent-sized diversity of experiences.", tourismHighlights: "Grand Canyon, NYC, Yellowstone, Yosemite, Las Vegas, Miami, National Mall", featured: true },
  { regionSlug: "north-america", name: "Canada", slug: "canada", countryCode: "CA", capital: "Ottawa", currency: "CAD", languagesSpoken: "English, French", bestTimeToVisit: "June to September (summer), December to March (skiing)", description: "Banff's turquoise lakes, Niagara Falls, polar bear viewing, and vast untouched wilderness.", tourismHighlights: "Banff NP, Niagara Falls, Vancouver, Quebec City, Churchill (polar bears), CN Tower", featured: true },
  { regionSlug: "north-america", name: "Mexico", slug: "mexico", countryCode: "MX", capital: "Mexico City", currency: "MXN", languagesSpoken: "Spanish, Nahuatl, Maya", bestTimeToVisit: "December to April", description: "Mayan ruins, colourful towns, Tulum cenotes, Day of the Dead festivals, and vibrant cuisine.", tourismHighlights: "Chichen Itza, Mexico City, Tulum, Oaxaca, Copper Canyon, Palenque, Cancun", featured: true },

  // ── SOUTH AMERICA ─────────────────────────────────────────────────────────────
  { regionSlug: "south-america", name: "Brazil", slug: "brazil", countryCode: "BR", capital: "Brasília", currency: "BRL", languagesSpoken: "Portuguese", bestTimeToVisit: "December to March (Rio carnival), April to September (Pantanal)", description: "Amazon rainforest, Rio Carnival, Iguazu Falls, Copacabana Beach, and unmatched biodiversity.", tourismHighlights: "Amazon, Rio de Janeiro, Iguazu Falls, Pantanal, Salvador Bahia, Lençóis Maranhenses", featured: true },
  { regionSlug: "south-america", name: "Peru", slug: "peru", countryCode: "PE", capital: "Lima", currency: "PEN", languagesSpoken: "Spanish, Quechua, Aymara", bestTimeToVisit: "May to September", description: "Machu Picchu, Lake Titicaca, Amazon, Nazca Lines, and extraordinary Andean civilisation.", tourismHighlights: "Machu Picchu, Cusco, Lake Titicaca, Nazca Lines, Amazon Lodge, Rainbow Mountain", featured: true },
  { regionSlug: "south-america", name: "Argentina", slug: "argentina", countryCode: "AR", capital: "Buenos Aires", currency: "ARS", languagesSpoken: "Spanish", bestTimeToVisit: "September to November, March to May", description: "Patagonia glaciers, Iguazu Falls, Mendoza wines, Buenos Aires tango, and Tierra del Fuego.", tourismHighlights: "Patagonia, Iguazu Falls, Buenos Aires, Mendoza, Glaciar Perito Moreno, Bariloche", featured: true },
  { regionSlug: "south-america", name: "Chile", slug: "chile", countryCode: "CL", capital: "Santiago", currency: "CLP", languagesSpoken: "Spanish", bestTimeToVisit: "December to February (Patagonia), year-round (Atacama)", description: "Atacama Desert, Torres del Paine, Easter Island, Wine Valleys, and one of the world's longest countries.", tourismHighlights: "Torres del Paine, Atacama Desert, Easter Island, Santiago, Patagonia, Chilean Wine Valley", featured: true },
  { regionSlug: "south-america", name: "Colombia", slug: "colombia", countryCode: "CO", capital: "Bogotá", currency: "COP", languagesSpoken: "Spanish", bestTimeToVisit: "December to March, July to August", description: "Cartagena's colonial walls, coffee zones, Caribbean coast, and one of South America's most transformed nations.", tourismHighlights: "Cartagena, Coffee Region, Tayrona NP, Medellín, Amazon, San Andrés Island", featured: false },
  { regionSlug: "south-america", name: "Ecuador", slug: "ecuador", countryCode: "EC", capital: "Quito", currency: "USD", languagesSpoken: "Spanish, Quechua", bestTimeToVisit: "June to September", description: "The Galápagos Islands, Amazon jungle, Andean volcanoes, and Quito's colonial splendour in one small country.", tourismHighlights: "Galápagos Islands, Quito, Amazon, Cotopaxi, Cuenca, Otavalo Market", featured: true },
  { regionSlug: "south-america", name: "Bolivia", slug: "bolivia", countryCode: "BO", capital: "Sucre", currency: "BOB", languagesSpoken: "Spanish, Quechua, Aymara", bestTimeToVisit: "May to October", description: "Salar de Uyuni's mirror-flat salt flat, Lake Titicaca, ancient Tiwanaku, and La Paz's cable cars.", tourismHighlights: "Salar de Uyuni, Lake Titicaca, La Paz, Sucre, Tiwanaku, Amazon Pampas", featured: false },

  // ── CARIBBEAN ────────────────────────────────────────────────────────────────
  { regionSlug: "caribbean", name: "Jamaica", slug: "jamaica", countryCode: "JM", capital: "Kingston", currency: "JMD", languagesSpoken: "English, Jamaican Patois", bestTimeToVisit: "November to April", description: "Reggae birthplace, Dunns River Falls, Blue Mountains coffee, and world-famous beach resorts.", tourismHighlights: "Montego Bay, Dunns River Falls, Blue Mountains, Bob Marley Museum, Negril", featured: true },
  { regionSlug: "caribbean", name: "Cuba", slug: "cuba", countryCode: "CU", capital: "Havana", currency: "CUP", languagesSpoken: "Spanish", bestTimeToVisit: "November to April", description: "Vintage cars, salsa dancing, Havana's colonial streets, Valle de Viñales, and pristine beaches.", tourismHighlights: "Havana Old Town, Valle de Viñales, Trinidad, Varadero, Cienfuegos", featured: true },
  { regionSlug: "caribbean", name: "Barbados", slug: "barbados", countryCode: "BB", capital: "Bridgetown", currency: "BBD", languagesSpoken: "English, Bajan Creole", bestTimeToVisit: "December to June", description: "Beautiful coral island with world-class beaches, rum distilleries, cricket, and warm Caribbean culture.", tourismHighlights: "Crane Beach, Harrison's Cave, Bridgetown, rum distillery tours, cricket", featured: false },
  { regionSlug: "caribbean", name: "Trinidad and Tobago", slug: "trinidad-and-tobago", countryCode: "TT", capital: "Port of Spain", currency: "TTD", languagesSpoken: "English, Trinidadian Creole", bestTimeToVisit: "January to May (Carnival in February/March)", description: "Home of Carnival and Steelpan — twin islands of culture, biodiversity, and the world's greatest street party.", tourismHighlights: "Trinidad Carnival, Asa Wright Nature Centre, Tobago beaches, Pigeon Point", featured: true },
  { regionSlug: "caribbean", name: "Dominican Republic", slug: "dominican-republic", countryCode: "DO", capital: "Santo Domingo", currency: "DOP", languagesSpoken: "Spanish", bestTimeToVisit: "December to April", description: "First European settlement in the Americas, Punta Cana resorts, whale watching, and Merengue culture.", tourismHighlights: "Punta Cana, Santo Domingo Colonial Zone, Samaná Whale Watching, Cabarete", featured: false },
  { regionSlug: "caribbean", name: "Saint Lucia", slug: "saint-lucia", countryCode: "LC", capital: "Castries", currency: "XCD", languagesSpoken: "English, Kwéyòl", bestTimeToVisit: "December to May", description: "Volcanic Piton peaks, rainforest drives, Soufrière sulphur springs, and secluded coves.", tourismHighlights: "Piton Mountains, Sulphur Springs, Anse Chastanet, Diamond Falls, Marigot Bay", featured: false },
  { regionSlug: "caribbean", name: "Bahamas", slug: "bahamas", countryCode: "BS", capital: "Nassau", currency: "BSD", languagesSpoken: "English", bestTimeToVisit: "December to April", description: "700 islands of turquoise seas, swimming pigs, coral reefs, and luxury island hopping.", tourismHighlights: "Nassau, Exumas swimming pigs, Atlantis resort, Blue Holes, Eleuthera Glass Window", featured: false },

  // ── OCEANIA ───────────────────────────────────────────────────────────────────
  { regionSlug: "oceania", name: "Australia", slug: "australia", countryCode: "AU", capital: "Canberra", currency: "AUD", languagesSpoken: "English, Aboriginal languages", bestTimeToVisit: "Varies — September to November (spring) generally good", description: "Sydney Opera House, Great Barrier Reef, Uluru, and vast Outback wilderness across the world's largest island.", tourismHighlights: "Great Barrier Reef, Sydney, Uluru, Melbourne, Great Ocean Road, Daintree Rainforest", featured: true },
  { regionSlug: "oceania", name: "New Zealand", slug: "new-zealand", countryCode: "NZ", capital: "Wellington", currency: "NZD", languagesSpoken: "English, Māori", bestTimeToVisit: "December to February (summer), June to August (skiing)", description: "Fiordland, Hobbiton, Māori culture, bungee jumping birthplace, and some of the world's most dramatic scenery.", tourismHighlights: "Fiordland, Milford Sound, Rotorua, Queenstown, Bay of Islands, Hobbiton", featured: true },
  { regionSlug: "oceania", name: "Fiji", slug: "fiji", countryCode: "FJ", capital: "Suva", currency: "FJD", languagesSpoken: "English, Fijian, Hindi", bestTimeToVisit: "July to September", description: "More than 300 islands of tropical paradise — diving, snorkelling, village visits, and Bula hospitality.", tourismHighlights: "Mamanuca Islands, coral reef diving, Nadi, Lautoka, kava ceremony, village stays", featured: true },
  { regionSlug: "oceania", name: "Papua New Guinea", slug: "papua-new-guinea", countryCode: "PG", capital: "Port Moresby", currency: "PGK", languagesSpoken: "Tok Pisin, English, Hiri Motu", bestTimeToVisit: "May to October", description: "One of the world's last great wildernesses with extraordinary tribal cultures, birds of paradise, and reefs.", tourismHighlights: "Kokoda Trail, Highlands tribal festivals, Raja Ampat reefs, Sepik River, Tavurvur", featured: false },
  { regionSlug: "oceania", name: "Vanuatu", slug: "vanuatu", countryCode: "VU", capital: "Port Vila", currency: "VUV", languagesSpoken: "Bislama, English, French", bestTimeToVisit: "April to October", description: "South Pacific island nation with active volcanoes, world-class wreck diving, and land-diving rituals.", tourismHighlights: "Yasur Volcano, SS President Coolidge wreck, Vanuatu land diving, Port Vila", featured: false },
  { regionSlug: "oceania", name: "Samoa", slug: "samoa", countryCode: "WS", capital: "Apia", currency: "WST", languagesSpoken: "Samoan, English", bestTimeToVisit: "May to October", description: "Authentic Polynesian culture, To Sua trench swimming hole, black sand beaches, and fa'a Samoa traditions.", tourismHighlights: "To Sua Ocean Trench, Lalomanu Beach, Robert Louis Stevenson Museum, Falealupo", featured: false },
];


const REGIONS = [
  // ── AFRICA ──────────────────────────────────────────────────────────────────
  {
    name: "East Africa",
    slug: "east-africa",
    description: "Home to the Great Rift Valley, the Serengeti, and iconic destinations like Kenya, Tanzania, Rwanda, Uganda, and Ethiopia.",
    aboutText: "East Africa is one of the world's most exciting travel regions — wildlife safaris, mountain trekking, ancient cultures, and pristine coastal beaches all in one area.",
    tourismHighlights: "Great Migration, Gorilla Trekking, Kilimanjaro, Zanzibar, Rift Valley Lakes, Lake Victoria",
    popularActivities: "Safari, gorilla trekking, hiking, cultural tours, beach holidays, bird watching",
    bestTimeToVisit: "June to October (dry season) and December to February",
    currency: "KES / TZS / RWF / UGX / ETB",
    languagesSpoken: "Swahili, English, Amharic, Kinyarwanda, Luganda",
    featured: true,
    status: "active" as const,
  },
  {
    name: "West Africa",
    slug: "west-africa",
    description: "A vibrant region of diverse cultures, ancient kingdoms, colourful markets, and beautiful coastlines stretching from Senegal to Nigeria.",
    aboutText: "West Africa is the cultural heartbeat of the continent — music, dance, art, and history are woven into every destination from Dakar to Lagos.",
    tourismHighlights: "Cape Coast Castle, Timbuktu, Akosombo Dam, Ouidah Voodoo Festival, Senegal's Pink Lake",
    popularActivities: "Cultural tours, history tours, beach holidays, festivals, music events",
    bestTimeToVisit: "November to March (dry and cooler season)",
    currency: "NGN / GHS / XOF / GMD",
    languagesSpoken: "English, French, Hausa, Yoruba, Wolof, Twi",
    featured: true,
    status: "active" as const,
  },
  {
    name: "Southern Africa",
    slug: "southern-africa",
    description: "From the Cape Winelands and Victoria Falls to the Okavango Delta and Kruger National Park — Southern Africa offers unmatched natural diversity.",
    aboutText: "Southern Africa blends dramatic landscapes, world-class wildlife, historic cultures, and modern cities into one of the continent's most popular tourist regions.",
    tourismHighlights: "Victoria Falls, Kruger National Park, Cape Town, Okavango Delta, Drakensberg, Etosha",
    popularActivities: "Big Five safaris, bungee jumping, whale watching, wine tours, hiking, bird watching",
    bestTimeToVisit: "May to September (dry season for wildlife viewing)",
    currency: "ZAR / BWP / NAD / ZMW / MOP",
    languagesSpoken: "English, Zulu, Xhosa, Afrikaans, Setswana, Shona",
    featured: true,
    status: "active" as const,
  },
  {
    name: "North Africa",
    slug: "north-africa",
    description: "Ancient civilisations, Sahara desert adventures, Mediterranean coastlines, and iconic cities like Cairo, Marrakech, and Tunis.",
    aboutText: "North Africa is where ancient history meets dramatic desert landscapes — the Pyramids of Giza, the Medina of Fes, Roman ruins, and the vast Sahara.",
    tourismHighlights: "Pyramids of Giza, Marrakech Medina, Sahara Desert, Carthage Ruins, Nile River Cruise, Luxor Temples",
    popularActivities: "Desert expeditions, historical tours, camel trekking, diving, cultural city breaks",
    bestTimeToVisit: "October to April (cooler months)",
    currency: "EGP / MAD / TND / DZD / LYD",
    languagesSpoken: "Arabic, French, Berber (Tamazight), English",
    featured: true,
    status: "active" as const,
  },
  {
    name: "Central Africa",
    slug: "central-africa",
    description: "Dense rainforests, rare wildlife including forest elephants and lowland gorillas, and the mighty Congo River basin.",
    aboutText: "Central Africa is one of the world's last great wilderness frontiers — vast forests, rare primates, diverse ecosystems, and authentic cultural experiences.",
    tourismHighlights: "Congo Rainforest, Mountain Gorillas, Virunga National Park, Odzala-Kokoua NP, Lobéké",
    popularActivities: "Gorilla trekking, rainforest hikes, bird watching, wildlife photography",
    bestTimeToVisit: "December to February and June to August",
    currency: "CDF / XAF / AOA",
    languagesSpoken: "French, Lingala, Swahili, Kongo, Sango",
    featured: false,
    status: "active" as const,
  },
  // ── EUROPE ──────────────────────────────────────────────────────────────────
  {
    name: "Western Europe",
    slug: "western-europe",
    description: "Iconic cities, world-class art, gourmet cuisine, and stunning countryside from France and Spain to the Netherlands and Germany.",
    aboutText: "Western Europe is the benchmark of cultural tourism — the Eiffel Tower, Colosseum, Alhambra, Rhine Valley, and countless UNESCO World Heritage sites.",
    tourismHighlights: "Paris, Rome, Barcelona, Amsterdam, Rhine Valley, Swiss Alps, Amalfi Coast",
    popularActivities: "City breaks, wine tours, historical tours, skiing, motorcoach tours, rail journeys",
    bestTimeToVisit: "April to June and September to October",
    currency: "EUR / CHF / GBP",
    languagesSpoken: "French, German, Spanish, Italian, Dutch, Portuguese",
    featured: true,
    status: "active" as const,
  },
  {
    name: "Eastern Europe",
    slug: "eastern-europe",
    description: "Medieval castles, Baroque cities, scenic river valleys and a rich cultural heritage across Poland, Czech Republic, Hungary, Romania, and beyond.",
    aboutText: "Eastern Europe offers an authentic travel experience — beautiful historic centres, vibrant local culture, excellent food and value for money.",
    tourismHighlights: "Prague, Budapest, Krakow, Transylvania, Lake Bled, Dubrovnik, Tallinn",
    popularActivities: "City breaks, castle tours, Danube river cruises, hiking, cultural festivals",
    bestTimeToVisit: "May to September",
    currency: "EUR / HUF / PLN / CZK / RON",
    languagesSpoken: "Polish, Czech, Hungarian, Romanian, Croatian, Slovak, Bulgarian",
    featured: false,
    status: "active" as const,
  },
  {
    name: "Northern Europe",
    slug: "northern-europe",
    description: "Scandinavian fjords, Northern Lights, Viking heritage, midnight sun, and clean progressive cities like Copenhagen, Stockholm, and Oslo.",
    aboutText: "Northern Europe is nature at its most dramatic — towering fjords, glass-clear lakes, boreal forests, and the enchanting Aurora Borealis.",
    tourismHighlights: "Norwegian Fjords, Northern Lights, Copenhagen, Stockholm, Lapland, Iceland Glaciers",
    popularActivities: "Northern Lights tours, fjord cruises, skiing, hiking, city breaks, Viking history tours",
    bestTimeToVisit: "June to August (midnight sun) or November to February (Northern Lights)",
    currency: "NOK / SEK / DKK / ISK / EUR",
    languagesSpoken: "Norwegian, Swedish, Danish, Finnish, Icelandic, English",
    featured: false,
    status: "active" as const,
  },
  {
    name: "Southern Europe",
    slug: "southern-europe",
    description: "Mediterranean warmth, ancient ruins, incredible food, and beautiful islands from Greece and Turkey to Croatia and Malta.",
    aboutText: "Southern Europe is synonymous with the Mediterranean lifestyle — sun-soaked beaches, olive groves, ancient temples, and vibrant local culture.",
    tourismHighlights: "Santorini, Acropolis, Dubrovnik, Malta, Cappadocia, Cinque Terre, Algarve",
    popularActivities: "Island hopping, archaeological tours, coastal cruises, food & wine tours, beach holidays",
    bestTimeToVisit: "April to June and September to November",
    currency: "EUR / HRK / TRY",
    languagesSpoken: "Greek, Turkish, Croatian, Italian, Spanish, Portuguese, Maltese",
    featured: false,
    status: "active" as const,
  },
  // ── ASIA ────────────────────────────────────────────────────────────────────
  {
    name: "Southeast Asia",
    slug: "southeast-asia",
    description: "Tropical beaches, ancient temples, vibrant street food, and diverse cultures across Thailand, Vietnam, Bali, Cambodia, and the Philippines.",
    aboutText: "Southeast Asia is one of the world's most popular travel regions — affordable, spectacular, and endlessly diverse across its 11 nations.",
    tourismHighlights: "Angkor Wat, Ha Long Bay, Bali Temples, Bangkok Street Food, Palawan Islands, Luang Prabang",
    popularActivities: "Temple tours, beach holidays, island hopping, trekking, food tours, water sports",
    bestTimeToVisit: "November to April (dry season across most of the region)",
    currency: "THB / VND / IDR / PHP / MYR / SGD / KHR",
    languagesSpoken: "Thai, Vietnamese, Bahasa Indonesia, Filipino, Malay, Khmer, Burmese",
    featured: true,
    status: "active" as const,
  },
  {
    name: "East Asia",
    slug: "east-asia",
    description: "Ancient traditions and ultra-modern cities — explore the Great Wall of China, Japan's temples, South Korea's K-culture, and Hong Kong's skyline.",
    aboutText: "East Asia offers a stunning contrast between ancient civilisation and cutting-edge modernity, from cherry blossom Japan to the Forbidden City in Beijing.",
    tourismHighlights: "Great Wall of China, Mount Fuji, Kyoto Temples, Seoul, Terracotta Army, Li River",
    popularActivities: "Cultural tours, city breaks, hiking, food tours, temple visits, rail journeys",
    bestTimeToVisit: "March to May and September to November",
    currency: "CNY / JPY / KRW / HKD / TWD",
    languagesSpoken: "Mandarin, Japanese, Korean, Cantonese",
    featured: false,
    status: "active" as const,
  },
  {
    name: "South Asia",
    slug: "south-asia",
    description: "Spiritual journeys, Himalayan trekking, ancient monuments, colourful festivals, and coastal paradise across India, Nepal, Sri Lanka, and the Maldives.",
    aboutText: "South Asia is a traveller's feast — the Taj Mahal, Everest Base Camp, Kerala backwaters, and the pristine atolls of the Maldives await.",
    tourismHighlights: "Taj Mahal, Everest Base Camp, Kerala Backwaters, Maldives, Colombo, Rann of Kutch",
    popularActivities: "Heritage tours, trekking, spiritual journeys, beach holidays, wildlife safaris, food tours",
    bestTimeToVisit: "October to March",
    currency: "INR / NPR / LKR / MVR / BDT",
    languagesSpoken: "Hindi, English, Nepali, Sinhala, Dhivehi, Urdu, Bengali",
    featured: false,
    status: "active" as const,
  },
  {
    name: "Middle East",
    slug: "middle-east",
    description: "Ancient holy cities, luxury desert resorts, modern skylines, and incredible hospitality across Jordan, UAE, Saudi Arabia, Oman, and beyond.",
    aboutText: "The Middle East merges ancient spiritual history with ultra-modern luxury — from Petra's rose-red city to the dazzling Dubai skyline and Wadi Rum.",
    tourismHighlights: "Petra, Dubai, Wadi Rum, Dead Sea, Hagia Sophia, Muscat, Abu Dhabi",
    popularActivities: "Desert safaris, historical tours, luxury city breaks, religious pilgrimages, cultural tours",
    bestTimeToVisit: "October to April",
    currency: "AED / JOD / OMR / SAR / ILS / QAR",
    languagesSpoken: "Arabic, English, Hebrew, Persian, Turkish",
    featured: false,
    status: "active" as const,
  },
  // ── AMERICAS ────────────────────────────────────────────────────────────────
  {
    name: "North America",
    slug: "north-america",
    description: "National parks, cosmopolitan cities, iconic road trips, Niagara Falls, and diverse landscapes from Alaska to Mexico City.",
    aboutText: "North America offers something for every traveller — the Grand Canyon, New York City's skyline, the Canadian Rockies, and the cultural depth of Mexico.",
    tourismHighlights: "Grand Canyon, Niagara Falls, New York City, Yellowstone, Banff, Mexican Ruins",
    popularActivities: "National park tours, city breaks, road trips, skiing, cultural tours, adventure travel",
    bestTimeToVisit: "Varies by destination: spring and autumn generally ideal",
    currency: "USD / CAD / MXN",
    languagesSpoken: "English, French, Spanish",
    featured: false,
    status: "active" as const,
  },
  {
    name: "South America",
    slug: "south-america",
    description: "Amazon rainforest, Machu Picchu, Patagonia glaciers, Carnival in Rio, and the world's most biodiverse ecosystems.",
    aboutText: "South America is a continent of superlatives — the world's largest rainforest, highest navigable lake, longest mountain range, and most spectacular carnival.",
    tourismHighlights: "Machu Picchu, Amazon River, Patagonia, Rio Carnival, Galápagos Islands, Iguazu Falls",
    popularActivities: "Trekking, wildlife tours, cultural tours, adventure travel, carnival, rainforest expeditions",
    bestTimeToVisit: "April to June and September to November",
    currency: "BRL / ARS / PEN / CLP / COP",
    languagesSpoken: "Spanish, Portuguese, Quechua, Guaraní",
    featured: true,
    status: "active" as const,
  },
  {
    name: "Caribbean",
    slug: "caribbean",
    description: "Crystal-clear waters, white sand beaches, vibrant music, rich history, and island culture across over 700 islands and islets.",
    aboutText: "The Caribbean is the ultimate tropical escape — turquoise seas, lush rainforests, rum-soaked sunsets, reggae rhythms, and rich colonial history.",
    tourismHighlights: "Barbados, Jamaica, Cuba, Saint Lucia, Antigua, Trinidad Carnival, Aruba",
    popularActivities: "Beach holidays, island hopping, diving, snorkelling, sailing, carnival, cultural tours",
    bestTimeToVisit: "December to April (dry season)",
    currency: "USD / XCD / JMD / BBD / TTD / CUP",
    languagesSpoken: "English, French, Spanish, Dutch, Creole",
    featured: false,
    status: "active" as const,
  },
  // ── OCEANIA ─────────────────────────────────────────────────────────────────
  {
    name: "Oceania",
    slug: "oceania",
    description: "Australia's Outback and Great Barrier Reef, New Zealand's fjords and Māori culture, and the pristine island nations of the Pacific.",
    aboutText: "Oceania spans an enormous area of the Pacific — from the world's largest coral reef to volcanic island groups, ancient Aboriginal culture, and Kiwi adventures.",
    tourismHighlights: "Great Barrier Reef, Uluru, Fiordland, Sydney Opera House, Bora Bora, Vanuatu",
    popularActivities: "Reef diving, Outback tours, Maori cultural tours, adventure sports, cruise holidays",
    bestTimeToVisit: "September to November and March to May",
    currency: "AUD / NZD / FJD / PGK",
    languagesSpoken: "English, Māori, Tok Pisin, Fijian, Samoan",
    featured: false,
    status: "active" as const,
  },
];

export const seedRegions = mutation({
  args: {},
  handler: async (ctx) => {
    const existing = await ctx.db.query("regions").take(1);
    if (existing.length > 0) {
      return { skipped: true, message: "Regions already exist — seed was not re-run to avoid duplicates." };
    }

    const now = Date.now();
    const inserted: string[] = [];

    for (const region of REGIONS) {
      const id = await ctx.db.insert("regions", {
        name: region.name,
        slug: region.slug,
        description: region.description,
        aboutText: region.aboutText,
        tourismHighlights: region.tourismHighlights,
        popularActivities: region.popularActivities,
        bestTimeToVisit: region.bestTimeToVisit,
        currency: region.currency,
        languagesSpoken: region.languagesSpoken,
        featured: region.featured,
        status: region.status,
        createdAt: now,
        updatedAt: now,
      });
      inserted.push(region.name);
    }

    return { skipped: false, inserted, count: inserted.length };
  },
});

export const resetAdminPassword = mutation({
  args: {},
  handler: async (ctx) => {
    const users = await ctx.db.query("users").collect();
    const admin = users.find((u) => u.email === "admin@foreveryoung.com");
    if (!admin) {
      return { success: false, message: "Admin user not found. Run seedAdmin first." };
    }
    const hashed = await hashPassword("Admin@1234");
    await ctx.db.patch(admin._id, { password: hashed, updatedAt: Date.now() });
    return {
      success: true,
      message: "Admin password reset.",
      credentials: { email: "admin@foreveryoung.com", password: "Admin@1234" },
    };
  },
});

export const seedCountries = mutation({
  args: {},
  handler: async (ctx) => {
    const existing = await ctx.db.query("countries").take(1);
    if (existing.length > 0) {
      return { skipped: true, message: "Countries already exist — seed was not re-run to avoid duplicates." };
    }

    // Build a slug → _id map for all seeded regions
    const allRegions = await ctx.db.query("regions").collect();
    const regionMap = new Map<string, Id<"regions">>();
    for (const r of allRegions) {
      regionMap.set(r.slug, r._id);
    }

    const now = Date.now();
    const inserted: string[] = [];
    const skippedCountries: string[] = [];

    for (const country of COUNTRIES) {
      const regionId = regionMap.get(country.regionSlug);
      if (!regionId) {
        skippedCountries.push(`${country.name} (region slug "${country.regionSlug}" not found)`);
        continue;
      }

      await ctx.db.insert("countries", {
        regionId,
        name: country.name,
        slug: country.slug,
        countryCode: country.countryCode,
        capital: country.capital,
        currency: country.currency,
        languagesSpoken: country.languagesSpoken,
        bestTimeToVisit: country.bestTimeToVisit,
        description: country.description,
        tourismHighlights: country.tourismHighlights,
        featured: country.featured,
        status: "active",
        createdAt: now,
        updatedAt: now,
      });
      inserted.push(country.name);
    }

    return {
      skipped: false,
      count: inserted.length,
      inserted,
      skippedCountries,
    };
  },
});
