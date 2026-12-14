/*
 * বোধিদ্ৰুম (Bodhidrum) — content data
 * ------------------------------------------------------------
 * This is the only file you need to edit to publish new articles
 * or gallery photographs.
 *
 *  - categories : the magazine sections (slug must be unique). Set hidden: true
 *                 to remove a section from navigation, filters and the homepage
 *                 while keeping its articles.
 *  - articles   : one object per article (see the template below)
 *  - gallery    : one object per photograph
 *
 * Article template:
 * {
 *   id: "unique-slug",              // used in article.html?id=unique-slug
 *   title: "Article title",
 *   subtitle: "One-line standfirst",
 *   author: "Contributor name",
 *   date: "2026-11-02",             // YYYY-MM-DD
 *   category: "wildlife",           // must match a categories[].slug
 *   featured: false,                // true = shown as the homepage feature (only one)
 *   excerpt: "Short summary shown on cards.",
 *   cover: { src: "assets/images/file.jpg", alt: "...", caption: "..." },
 *   body: [
 *     { type: "p", text: "Paragraph." },
 *     { type: "h2", text: "Section heading" },
 *     { type: "quote", text: "Pull quote." },
 *     { type: "figure", src: "assets/images/file.jpg", alt: "...", caption: "..." }
 *   ]
 * }
 *
 * Photographs placed at the listed paths will appear automatically.
 * Until a file exists, the site shows assets/images/fallback.svg instead.
 */
window.BODHIDRUM = {
  // Author photos (pic/ folder), matched by the first letter of the author name.
  // Diganta Das: add  D: "pic/d1.jpg"  to byLetter once his photo is provided.
  authorPhotos: {
    byLetter: { S: "pic/s1.jpg", M: "pic/m1.jpg", P: "pic/p1.jpg", N: "pic/N1.jpg", K: "pic/k1.jpg", D: "pic/d1.jpeg" }
  },
  site: {
    nameBn: "বোধিদ্ৰুম",
    name: "Bodhidrum",
    tagline: "A Digital Wall Magazine",
    institution: "RCC-5 Boys' Hall",
    hostel: "V. Venkata Rao Research Scholars' Hostel",
    university: "Gauhati University",
    location: "Guwahati, Assam, India"
  },

  categories: [
    { slug: "wildlife",   name: "Wildlife & Biodiversity", blurb: "Species, habitats and the living web of the park.", hidden: true },
    { slug: "nature",     name: "Nature & Environment",    blurb: "Rivers, floods, grasslands and the changing climate." },
    { slug: "research",   name: "Research & Science",      blurb: "Field methods, surveys and the scholars behind them.", hidden: true },
    { slug: "culture",    name: "Culture & Heritage",      blurb: "Festivals, songs and the stories of the Assam plains.", hidden: true },
    { slug: "literature", name: "Literature & Creative Writing", blurb: "Essays, poems and fiction from the hostel and beyond." },
    { slug: "society",    name: "Society & Perspectives",  blurb: "Opinions on conservation, campus life and responsibility." }
  ],

  articles: [
    {
      id: "jungle-and-its-sorrow",
      title: "Jungle and its sorrow",
      subtitle: "",
      author: "Shashanka Shekhar Medhi",
      date: "2026-12-14",
      category: "society",
      featured: false,
      excerpt: "From Chipko to Kaziranga in the name of conservation of forests, it has been subjected to gradual degradation and subjugation of wildlife and its values. Anthropocentric exploration of wildlife has transformed resources as instrumental means of achieving objectives which are a cause of existential crisis for the human species. The dilemma of humans as superior species or equitable species in achieving these objectives has facilitated the manipulation of the legal dimension of interpreting those laws which unfortunately govern the wildlife conservation. A moral grounding is vital for achieving these objectives of wildlife conservation besides only resting upon on exploring the legal necessities of wildlife conservation.",
      cover: {
        src: "assets/images/conservation-patrol.jpg",
        alt: "Forest and grassland landscape of Kaziranga",
        caption: "Forest and grassland of Kaziranga."
      },
      body: [
        { type: "p", text: "From Chipko to Kaziranga in the name of conservation of forests, it has been subjected to gradual degradation and subjugation of wildlife and its values. Anthropocentric exploration of wildlife has transformed resources as instrumental means of achieving objectives which are a cause of existential crisis for the human species. The dilemma of humans as superior species or equitable species in achieving these objectives has facilitated the manipulation of the legal dimension of interpreting those laws which unfortunately govern the wildlife conservation. A moral grounding is vital for achieving these objectives of wildlife conservation besides only resting upon on exploring the legal necessities of wildlife conservation." }
      ]
    },
    {
      id: "development-at-what-cost",
      title: "Development at What Cost? The Need to Protect Kaziranga",
      subtitle: "",
      author: "Diganta Das",
      date: "2026-12-15",
      category: "nature",
      featured: false,
      excerpt: "Kaziranga, a UNESCO World Heritage Site, faces a proposal to shrink its Eco-Sensitive Zone from 10 km to 1 km. Can development be called progress when it threatens the environment?",
      cover: {
        src: "assets/images/grassland-sunrise.jpg",
        alt: "Sunrise over the grasslands of Kaziranga",
        caption: "Grasslands of Kaziranga at sunrise."
      },
      body: [
        { type: "p", text: "Kaziranga National Park, a UNESCO World Heritage Site in Assam, is one of the world's most significant biodiversity hotspots. Home to approximately 2,100 one-horned rhinoceroses, over 1,000 elephants and 148 tigers, it represents an invaluable ecological heritage. However, the recent debate over reducing its Eco-Sensitive Zone (ESZ) raises an important question: Can development truly be called progress when it threatens the environment?" },
        { type: "p", text: "We frequently speak about wildlife conservation and tree plantation, yet the protection of natural habitats often remains neglected. Reports indicating an 88% shortfall in forest-cover expansion efforts, with only 2% of the intended target reportedly achieved, highlight the gap between environmental commitments and actual implementation." },
        { type: "p", text: "Kaziranga previously had a 10 km Eco-Sensitive Zone, but the state government has proposed reducing it to 1 km. This could allow increased construction of hotels, roads and other infrastructure in surrounding areas. Although development is essential, it should not come at the cost of biodiversity." },
        { type: "p", text: "Shrinking the protective zone could fragment wildlife habitats, obstruct animal corridors and increase human-wildlife conflict. It could also worsen ecological vulnerabilities during floods." },
        { type: "h2", text: "A lesson from Bannerghatta" },
        { type: "p", text: "The experience of Bannerghatta National Park in Karnataka offers an important lesson. In 2016, a proposed 268 sq km Eco-Sensitive Zone was reduced by approximately 100 sq km. A Supreme Court-appointed expert committee later looked into the matter and identified important elephant corridors that had been excluded from the protected area, raising concerns about human-elephant conflict, illegal mining and unregulated construction." },
        { type: "p", text: "The question is not whether Assam needs development, but whether it can achieve progress without compromising ecological security. Scientific assessments, environmental impact studies and community participation must guide such decisions." },
        { type: "quote", text: "Wildlife cannot raise its voice to defend its habitat; that responsibility rests with us." },
        { type: "p", text: "Forests are not empty spaces waiting to be developed. They are living ecosystems essential to our survival. Protecting Kaziranga is not merely about preserving Assam's pride; it is about safeguarding our shared ecological future." }
      ]
    },
    {
      id: "kaziranga-another-world-of-silence",
      title: "কাজিৰঙা, নৈঃশব্দ্যৰ আন এখন পৃথিৱী",
      subtitle: "",
      author: "Manoranjan Dutta",
      date: "2026-10-01",
      category: "literature",
      featured: false,
      excerpt: "কুঁৱলীৰ ঘন আৱৰণত কাজিৰঙা — স্বপ্নৰ অৰণ্য, বুকুত বৈ যোৱা ধনশিৰিৰ সোঁতত ইমান নীৰৱতা, অথচ সীমাহীন সীমাৰেখা।",
      cover: {
        src: "assets/images/hostel-window.jpg",
        alt: "Misty grassland at dawn",
        caption: "Kaziranga at dawn."
      },
      body: [
        { type: "p", text: "কুঁৱলীৰ ঘন আৱৰণত\nকাজিৰঙা — স্বপ্নৰ অৰণ্য,\nবুকুত বৈ যোৱা ধনশিৰিৰ সোঁতত\nইমান নীৰৱতা, অথচ সীমাহীন সীমাৰেখা।" },
        { type: "p", text: "ইপাৰতে হেৰালে চিনাকি ঠিকনাটো,\nসিপাৰে বিশাল অৰণ্য,\nব্যস্ত নগৰৰ কোলাহল এৰি অহা..\nকোনোবা হয়তো অচিনাকি বাটৰুৱা!" },
        { type: "p", text: "কোনেনো কয় — ইমান অৰণ্য, ইমান উশাহ (?)\nএয়া জীৱন্ত পৃথিৱীৰ গান;\nকাজিৰঙাৰ বুকুত\nনৈঃশব্দ্যও প্ৰকৃতিৰে অভিমান।।" }
      ]
    },
    {
      id: "times-of-kohora",
      title: "Times of Kohora",
      subtitle: "",
      author: "Aronjoy Das",
      date: "2026-12-12",
      category: "literature",
      featured: false,
      excerpt: "Times of Kohora have changed. The convoy of jeeps has replaced the usual passage users.",
      cover: {
        src: "assets/images/fallback.svg",
        alt: "Placeholder cover for Times of Kohora",
        caption: "Times of Kohora."
      },
      body: [
        { type: "p", text: "Times of Kohora have changed\nThe convoy of jeeps has replaced\nthe usual passage users\nWhat did that buffalo rampage\nConveyed in Jalukbari\nPeace and harmony\nA gift for many\nAn everlasting curse for its survivors" },
        { type: "p", text: "Times of Kohora have changed." }
      ]
    },
    {
      id: "limerick",
      title: "লিমাৰিক",
      subtitle: "",
      author: "Parag Jyoti Kalita",
      date: "2026-09-15",
      category: "literature",
      featured: false,
      excerpt: "পানী আহে গড় উটে, অসমী আইৰ বুকু ফাটে; নেতাৰ নাই আহৰি, জনতাই যায় পাহৰি।",
      cover: {
        src: "assets/images/campus-conservation.jpg",
        alt: "Campus lawn with young trees",
        caption: "A campus lawn in Guwahati."
      },
      body: [
        { type: "p", text: "(১)\nপানী আহে গড় উটে,\nঅসমী আইৰ বুকু ফাটে;\nনেতাৰ নাই আহৰি,\nজনতাই যায় পাহৰি,\nদুপইচা পালে এই কথানো কোনে পাতে!" },
        { type: "p", text: "(২)\nগুৱাহাটীত ম'হ ওলায়,\nতাকে দেখি মানুহ নোলায়;\nমানুহ খেদে ৰাজপথত,\nপুলিচ পৰে বিপদত,\nম'হৰ বাবে ট্ৰেফিক আইন কোনে বনায়!" }
      ]
    },
    {
      id: "behind-the-wilderness",
      title: "অৰণ্যৰ অন্তৰাল",
      subtitle: "Behind the Wilderness",
      author: "Nilpawan Sarma",
      date: "2026-09-01",
      category: "nature",
      featured: false,
      excerpt: "Kaziranga is not the untouched wilderness we think it is. Stand before its wall of ikora grass along the Burha Luit, and the floodplain plays a convincing trick.",
      cover: {
        src: "assets/images/brahmaputra-floodplain.jpg",
        alt: "Floodplain beside the Burha Luit at dusk",
        caption: "The floodplain along the Burha Luit."
      },
      body: [
        { type: "p", text: "Kaziranga is not the untouched wilderness we think it is. Stand before its wall of ikora grass along the Burha Luit, and the floodplain plays a convincing trick: it makes one believe no human ever belonged here. The land is ancient in its making, yet the pristine void we imagine has a human history." },
        { type: "p", text: "Long before boundary pillars fenced it off, this floodplain was a lived-in Ahom-Karbi frontier. Karbi oral memory carries Kajir Ronghangpi, tied to the land’s name and wildlife. Ahom Buranjis document royal khels managing elephants across these marshes, pointing to a working terrain. Mising communities, too, learned the river’s temperament, lifting bamboo chang ghars above floodwaters and timing life to the monsoon. Coexistence was never effortless; it was negotiated across generations." },
        { type: "p", text: "History broke that rhythm. During মানৰ দিন, the Burmese invasions emptied stretches of the valley before the 1826 Treaty of Yandabo. Reeds reclaimed silent settlements. Surveying Assam afterwards, colonial officers mistook a war-scarred landscape for an untouched Eden, declaring it a Game Sanctuary in 1916, a contradiction when wildlife protection still sat beside sport hunting." },
        { type: "p", text: "Fences alone never saved it. Posted to Bagori in 1934, Forest Officer Mahi Chandra Miri curbed poaching by winning the trust of surrounding riverine villages, keeping vigil in the marshes until fever claimed him in 1939." },
        { type: "p", text: "Assamese imagination grasped this layered wild early. In 1930, Jyotiprasad Agarwala set a turning point of কাৰেঙৰ লিগিৰী in “কাজিৰঙা অৰণ্য, লুইতৰ পাৰ”, casting its banks as a raw refuge of human exile. Fifteen years later, Kanchan Barua’s “অসীমত যাৰ হেৰাল সীমা” metamorphosed that riverine jungle forever; revealing a wilderness that does not erase civilization but swallows and remembers it." },
        { type: "p", text: "Every monsoon, as herds cross toward the Karbi hills, Kaziranga repeats its lesson: conservation must honour “মানুহ আৰু প্ৰকৃতি” human and wild bound to the same shifting earth." }
      ]
    }
  ],

  gallery: [
    { src: "gallery/x1-web.jpg", group: "conservation", alt: "Residents of the hostel assembling the বোধিদ্ৰুম wall magazine on a painted board in a room", caption: "Hostel residents assembling the বোধিদ্ৰুম wall magazine on campus." },
    { src: "gallery/w1.jpg",     group: "rhinoceros",  alt: "A scholar painting the blue backdrop of the বোধিদ্ৰুম wall magazine.", caption: "A scholar painting the blue backdrop of the বোধিদ্ৰুম wall magazine." },
    { src: "gallery/w2.jpg",    group: "rhinoceros",  alt: "Scholars gathered around the wall magazine board in the hostel room.", caption: "Scholars gathered around the wall magazine board in the hostel room." },
    { src: "gallery/w3.jpg",     group: "elephants",   alt: "Scholars discussing the layout beside the painted wall magazine board.", caption: "Scholars discussing the layout beside the painted wall magazine board." },
    { src: "gallery/w4.jpg",      group: "birds",       alt: "A scholar writing text onto the wall magazine board.", caption: "A scholar writing text onto the wall magazine board." },
    { src: "gallery/x2.jpg", group: "culture", alt: "A Bihu dancer and a watchtower painted on the wall magazine board", caption: "Bihu dancer and watchtower on the wall magazine." },
    { src: "gallery/x3.jpg", group: "conservation", alt: "The বোধিদ্ৰুম wall magazine board with a painted rhinoceros and the Kaziranga feature", caption: "The wall magazine board, with a rhinoceros and the Kaziranga feature." },
    { src: "gallery/x4.jpg", group: "culture", alt: "The বোধিদ্ৰুম heading and the Kaziranga title painted on the wall board", caption: "The বোধিদ্ৰুম heading and the Kaziranga title." },
    { src: "gallery/x5.jpg", group: "culture", alt: "A purple card listing the editorial board names beside the wall magazine", caption: "The editorial board, written on a card beside the wall." },
    { src: "gallery/x6.jpg", group: "conservation", alt: "A mirror framed in the words Future of Kaziranga depends on you", caption: "Future of Kaziranga depends on you." },
  ],

  galleryGroups: [
    { slug: "all",          name: "All" },
    { slug: "rhinoceros",   name: "One-horned rhinoceros" },
    { slug: "elephants",    name: "Elephants" },
    { slug: "birds",        name: "Birds & wetlands" },
    { slug: "grasslands",   name: "Grasslands" },
    { slug: "landscapes",   name: "Landscapes" },
    { slug: "conservation", name: "Nature & conservation" },
    { slug: "culture",      name: "Culture" }
  ]
};
