const REGIONS = {
  "North": ["Delhi", "Rajasthan", "Uttar Pradesh", "Punjab", "Himachal Pradesh"],
  "South": ["Tamil Nadu", "Kerala", "Karnataka", "Andhra Pradesh", "Telangana"],
  "East": ["West Bengal", "Odisha", "Bihar", "Assam", "Sikkim"],
  "West": ["Maharashtra", "Gujarat", "Goa", "Rajasthan"]
};

const STATE_CITIES = {
  "Tamil Nadu": ["Chennai", "Madurai", "Coimbatore"],
  "Kerala": ["Kochi", "Munnar"]
};

const CHENNAI_DATA = {
  Temples: [
    {
      id: "t1",
      name: "Kapaleeshwarar Temple",
      area: "Mylapore",
      price: 0,
      note: "Dravidian gopuram, evening aarti",
      lat: 13.0337,
      lng: 80.2695,
      image: "images/kapaleeshwarar.jpg",
      details: {
        deity: "Lord Kapaleeshwarar (Shiva), with Goddess Karpagambal (Parvati)",
        style: "Dravidian architecture, built around the 7th century CE (present structure mainly from the 16th century after reconstruction)",
        legend: "Mylapore comes from 'Mayil' (peacock) — Parvati was distracted by a dancing peacock while Shiva explained 'Om Namah Shivaya', so he cursed her to be born a peahen. She worshipped Shiva under a sacred Punnai tree on this spot and was freed from the curse, giving the area its name.",
        significance: "One of the 275 Paadal Petra Sthalams praised by the Shaivite saints, famous for its 120-foot colorful Rajagopuram, and one of Chennai's most important Shiva temples.",
        timings: "Morning 5:30 AM – 12:30 PM, Evening 4:00 PM – 9:30 PM. Open continuously for 24 hours during Maha Shivaratri.",
        specialRituals: "Abhishekam, Rudrabhishekam, Archana, Milk Abhishekam, Navagraha Pooja, Bhairava Abhishekam, Dakshinamurthy Abhishekam, and occasional Golden Chariot processions.",
        festivals: "Panguni Brahmotsavam (9-day, biggest festival), Arubathimoovar Festival (procession of the 63 Nayanmar saints), Maha Shivaratri, Pradosham, Navaratri, Karthigai Deepam, Aadi Fridays.",
        sacredTree: "Punnai Tree (Alexandrian Laurel) — believed to be where Parvati performed her penance.",
        tank: "Kapali Temple Tank, used during major festivals and the annual Theppam (Float Festival).",
        dressCode: "Traditional or modest clothing preferred. Footwear must be removed before entering. Photography generally not allowed inside the sanctum.",
        bestTime: "November–February for pleasant weather, or March–April for the grand Panguni Festival. Best darshan 6:00–8:00 AM or 5:00–7:00 PM.",
        facts: "Over 1,300 years of tradition, closely associated with the 63 Nayanmars, and its eastern gopuram has hundreds of sculpted deities."
      }
    },
    {
      id: "t2",
      name: "Parthasarathy Temple",
      area: "Triplicane",
      price: 0,
      note: "8th-century Vishnu shrine",
      lat: 13.0578,
      lng: 80.2707,
      image: "images/parthasarathy.jpg",
      details: {
        deity: "Lord Parthasarathy (Krishna as Arjuna's charioteer)",
        tradition: "Vaishnavism (Thenkalai)",
        age: "Built by the Pallavas in the 8th century CE",
        significance: "One of the 108 Divya Desams praised by the Alvars.",
        unique: "Unlike most Krishna idols, this one has a moustache (symbolizing a warrior), holds no Sudarshana Chakra (he vowed not to use weapons during the Mahabharata war), and has facial marks believed to represent arrow wounds from serving as Arjuna's charioteer.",
        otherDeities: "Sri Vedavalli Thayar (Lakshmi), Lord Narasimha, Lord Ranganatha, Lord Rama with Sita, Lakshmana and Hanuman, Lord Varadaraja Perumal",
        timings: "Morning 6:00 AM – 12:00 PM, Evening 4:00 PM – 9:00 PM",
        festivals: "Brahmotsavam (Chittirai, April/May), Vaikunta Ekadasi, Panguni Uthiram, Krishna Janmashtami, Rama Navami, Garuda Sevai, Theppotsavam (Float Festival)",
        specialFeatures: "One of Chennai's oldest surviving temples, Dravidian gopurams, the sacred Kairavini Pushkarini tank, and it's close to Marina Beach.",
        dressCode: "Traditional or modest clothing recommended. Footwear must be removed before entering. Photography is generally restricted inside the sanctum.",
        bestTime: "November–February for pleasant weather, or April–May for Brahmotsavam. For a peaceful darshan, visit 6:00–8:00 AM or 4:00–6:00 PM.",
        rating: "9.2/10 overall — Spiritual experience 5/5, Architecture 5/5, Crowd management 4/5, Cleanliness 3.8/5"
      }
    },
    {
      id: "t3",
      name: "Vadapalani Murugan Temple",
      area: "Vadapalani",
      price: 0,
      note: "Popular Friday crowds",
      lat: 13.0503,
      lng: 80.2121,
      image: "images/vadapalani_murugan.jpg",
      details: {
        fullName: "Arulmigu Vadapalani Murugan Temple",
        deity: "Lord Murugan (Subramanya/Andavar)",
        built: "Around 1865, in Dravidian style. Rated 4.7/5 on Google with 33,000+ reviews.",
        history: "Began as a small thatched hut where devotee Annaswami Nayakar worshipped a picture of Murugan. After what devotees believe were miraculous blessings and healing, the hut gradually grew into today's temple with support from his disciple Rathinasamy Chettiyar.",
        unique: "One of the few Murugan temples where the deity wears sandals, symbolizing he's always ready to help devotees, and the idol stands with its left foot forward for the same reason. The Rajagopuram is about 134 ft tall, decorated with scenes from the Skanda Purana and 108 Bharatanatyam dance poses.",
        timings: "Morning 5:00 AM – 12:30 PM, Evening 4:00 PM – 9:30 PM. Often stays open continuously during major festivals like Skanda Sashti and Thai Poosam.",
        festivals: "Skanda Sashti (biggest annual festival, celebrating Murugan's victory over Surapadman), Thai Poosam (kavadi processions), Vaikasi Visakam, Panguni Uthiram, Karthigai Deepam, and a monthly Krittika Festival.",
        sacredTree: "Arasa Maram (sacred fig tree) — devotees tie small cradles to it while praying for children.",
        dressCode: "Traditional or modest clothing. Footwear must be removed before entering. Photography generally restricted inside the sanctum.",
        bestTime: "November–February for pleasant weather, early morning 5:30–7:30 AM for peaceful darshan, or during Skanda Sashti/Thai Poosam for the grand celebrations.",
        facts: "Grew from a humble hut into one of Chennai's most visited temples, a popular venue for Hindu marriages, and especially popular with Tamil cinema actors and filmmakers."
      }
    }
  ],
  Caves: [
    { id: "c1", name: "Tiger Cave", area: "Saluvankuppam", price: 20, note: "Rock-cut, near Mahabalipuram", lat: 12.6392, lng: 80.1936 },
    { id: "c2", name: "Pallava Rock-cut Mandapas", area: "Mahabalipuram", price: 40, note: "UNESCO site, 1.5 hr from city", lat: 12.6169, lng: 80.1919 }
  ],
  Beaches: [
    { id: "b1", name: "Marina Beach", area: "Triplicane", price: 0, note: "Longest urban beach, sunrise walk", lat: 13.0500, lng: 80.2824 },
    { id: "b2", name: "Elliot's Beach", area: "Besant Nagar", price: 0, note: "Quieter, good for evenings", lat: 12.9988, lng: 80.2717 },
    { id: "b3", name: "Covelong Beach", area: "Kovalam (ECR)", price: 0, note: "Surfing spot, 40 min drive", lat: 12.7925, lng: 80.2519 }
  ],
  Food: [
    { id: "f1", name: "Murugan Idli Shop", area: "T. Nagar", price: 150, note: "Classic South Indian breakfast", lat: 13.0418, lng: 80.2341 },
    { id: "f2", name: "Ratna Cafe", area: "Triplicane", price: 120, note: "Rava kesari & filter coffee", lat: 13.0570, lng: 80.2743 },
    { id: "f3", name: "Buhari Hotel", area: "Anna Salai", price: 400, note: "Birthplace of chicken 65", lat: 13.0602, lng: 80.2645 }
  ],
  Hotels: [
    { id: "h1", name: "ITC Grand Chola", area: "Guindy", price: 9500, note: "Chola-inspired luxury", lat: 13.0104, lng: 80.2206 },
    { id: "h2", name: "Hotel Runways", area: "Airport Rd", price: 2200, note: "Budget-friendly, near airport", lat: 12.9950, lng: 80.1700 },
    { id: "h3", name: "Vestin Park", area: "Egmore", price: 3400, note: "Central, walk to station", lat: 13.0732, lng: 80.2609 }
  ]
};

const FAMOUS_PLACES = [
  { name: "Taj Mahal", location: "Agra, Uttar Pradesh", image: "images/Tajmahal.jpg" },
  { name: "Golden Temple", location: "Amritsar, Punjab", image: "images/goldentemple.jpg" },
  { name: "Hawa Mahal", location: "Jaipur, Rajasthan", image: "images/hawamahal.jpeg" },
  { name: "Charminar", location: "Hyderabad, Telangana", image: "images/charminar.jpg" },
  { name: "Gateway of India", location: "Mumbai, Maharashtra", image: "images/gatewayofindia.jpg" },
  { name: "Mysore Palace", location: "Mysore, Karnataka", image: "images/mysorepalace.jpg" },
  { name: "Hampi", location: "Hampi, Karnataka", image: "images/hampi.jpeg" },
  { name: "Tirupati Balaji Temple(Tirumala)", location: "Tirupati, Andhra Pradesh", image: "images/tirupatibalaji.jpg" },
  { name: "Munnar", location: "Munnar, Kerala", image: "images/munnar.jpg" },
  { name: "Varanasi", location: "Varanasi, Uttar Pradesh", image: "images/varanasi.jpeg" },
];