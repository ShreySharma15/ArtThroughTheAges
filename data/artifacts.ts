import { Artifact } from "@/types/artifact";

export const artifacts: Artifact[] = [
  {
    id: "dancing-girl",
    slug: "dancing-girl",
    name: "Dancing Girl of Mohenjo-daro",
    alternateName: "नर्तकी (Nartaki of Harappa)",
    periodId: "indus-valley",
    periodName: "Indus Valley Civilization",
    date: "c. 2500 BCE (c. 2300 – 1750 BCE)",
    circaYear: -2500,
    location: "Mohenjo-daro, Sindh (HR Area, House LIV)",
    currentLocation: "National Museum, Janpath, New Delhi, India",
    accessionNumber: "5721/195 (National Museum, New Delhi)",
    material: "Bronze (Copper 89.5%, Tin 7.5%, trace Arsenic & Lead)",
    technique: "Lost-wax casting (cire perdue)",
    dimensions: "10.5 cm × 5.0 cm × 2.5 cm (Weight: 332 g)",
    description:
      "A masterpiece of early Bronze Age statuary, depicting a slender young woman standing in a rhythmically confident, relaxed posture with hands on hips and limbs adorned with coiled bangles.",
    historicalContext:
      "Unearthed in 1926 by archaeologist Ernest J. H. Mackay during excavations of Mohenjo-daro in the Indus Valley, this diminutive statuette stunned 20th-century scholars. British archaeologist Sir Mortimer Wheeler famously remarked in 1973 that when he first saw her, he could hardly believe she was prehistoric: 'There is nothing like her, I think, in the world until Greece.' She demonstrates that lost-wax bronze casting was mastered in the Indian subcontinent 4,500 years ago.",
    significance:
      "Unlike Egyptian or Mesopotamian royal statues of the same third-millennium BCE era, the Dancing Girl does not portray an autocratic pharaoh or divine queen. Instead, she embodies everyday human grace, confidence, and musical rhythm in an egalitarian Bronze Age metropolis.",
    symbolism:
      "Her stance—left foot slightly forward, right hand resting firmly on the hip, head tilted upward with subtle defiance—has been compared to the classical Indian Tribhanga (three-body-bend) posture. Her left arm is covered entirely in 24 to 25 bangles made of bone or shell, while her right arm wears only two bangles and an amulet, suggesting cultural ornamentation practices still echoed in pastoral communities of modern Sindh, Rajasthan, and Gujarat.",
    techniqueDetails:
      "Cast using the ancient lost-wax technique (Madhuchehishtavidhana in later Sanskrit texts). A beeswax model was hand-sculpted, encased in layers of refractory clay, baked to melt and drain the wax, and filled with molten copper-tin bronze. The clay mould was shattered after cooling, making this statuette an entirely unique original that could never be duplicated.",
    curatorNotes:
      "Official original specimen in the National Museum, New Delhi (Accession 5721/195). Despite its compact 10.5 cm height, the work possesses colossal visual authority and anatomical precision.",
    image: "/images/artifacts/dancing-girl.webp",
    highResolutionImage: "/images/artifacts/dancing-girl-large.webp",
    fallbackImage: "/images/artifacts/dancing-girl.svg",
    source: {
      institution: "National Museum, Janpath, New Delhi, India",
      title: "Dancing Girl (Accession 5721/195)",
      photographer: "Dr. Gary Todd",
      url: "https://commons.wikimedia.org/wiki/File:Bronze_%22Dancing_Girl,%22_Mohenjo-daro,_c._2500_BC.jpg",
      license: "CC0 1.0 Universal (Public Domain)",
      attribution: "National Museum, New Delhi / Photo by Gary Todd (CC0)",
    },
    coordinates: {
      latitude: 27.3297,
      longitude: 68.1389,
    },
    hotspots: [
      {
        id: "bangles",
        title: "The Stacked Bangles",
        sanskritTerm: "वलय (Valaya)",
        description:
          "24 to 25 bangles entirely encase her left arm down to the wrist, identical to traditional adornments worn by Rabari and Banjara women in western India today.",
        significance: "Living ethnographic link spanning over 4,500 years of unbroken regional adornment.",
        position: { x: 58, y: 44, z: 0 },
      },
      {
        id: "poise",
        title: "Tribhanga Stance",
        sanskritTerm: "त्रिभङ्ग (Three-Curve Posture)",
        description:
          "Right hand planted firmly on hip, weight shifted gracefully onto the right leg, creating a subtle S-curve through the spine.",
        significance: "The earliest surviving physical prototype of rhythmic postural poise in world sculpture.",
        position: { x: 41, y: 40, z: 0 },
      },
      {
        id: "chignon",
        title: "Braided Chignon",
        sanskritTerm: "केशपाश (Keshapasha)",
        description:
          "Thick locks gathered in an elaborate roll resting heavily behind the right shoulder, showing sophisticated hairdressing.",
        significance: "Reveals the importance of personal grooming and aesthetics in urban Harappan life.",
        position: { x: 50, y: 15, z: 0 },
      },
    ],
    colorPalette: {
      primary: "#8C5E28",
      accent: "#D4AF37",
    },
    comparisonPoints: {
      purpose: "Intimate civic and personal celebration of feminine poise and music.",
      patronage: "Urban Harappan merchant/artisan civic society (non-monarchical).",
      aestheticStyle: "Naturalistic, relaxed, fluid, anti-monumental.",
      metallurgyOrMedium: "Solid lost-wax copper-tin bronze casting (cire perdue).",
    },
  },
  {
    id: "lion-capital",
    slug: "lion-capital",
    name: "Lion Capital of Ashoka",
    alternateName: "अशोक स्तम्भ शीर्ष (Ashoka Stambha Shirsha)",
    periodId: "mauryan",
    periodName: "Mauryan Empire",
    date: "c. 250 BCE",
    circaYear: -250,
    location: "Sarnath Deer Park, Varanasi, Uttar Pradesh",
    currentLocation: "Sarnath Archaeological Museum, Uttar Pradesh, India",
    accessionNumber: "S-ARCH-001 (National Emblem of India)",
    material: "Fine-grained Chunar Sandstone",
    technique: "Monolithic subtractive carving with mirror-sheen Mauryan Polish",
    dimensions: "Height: 2.15 m, Width: 1.50 m (Weight: approx. 5.5 tonnes)",
    description:
      "A monumental sandstone sculpture comprising four back-to-back Asiatic lions set on an abacus frieze of four sacred animals and four 24-spoked wheels, supported on an inverted bell lotus.",
    historicalContext:
      "Commissioned by Emperor Ashoka the Great (r. 268–232 BCE) around 250 BCE at the sacred Deer Park (Isipatana/Sarnath), the exact place where Gautama Buddha delivered his first sermon (Dhammacakkappavattana Sutta) after attaining enlightenment under the Bodhi tree. The column stood along major imperial trade routes, radiating imperial law (Dharma) across ancient India.",
    significance:
      "Adopted on 26 January 1950 as the official State Emblem of the Republic of India. The 24-spoked Ashoka Chakra depicted on its circular abacus occupies the center of the National Flag of India, representing cosmic order, truth, and perpetual motion toward progress.",
    symbolism:
      "The four lions face the cardinal directions, their open mouths proclaiming the Simhanada (Lion's Roar) of spiritual and moral truth without fear. The circular abacus features four guardian animals interspersed between four Dharmachakras: the Elephant (Buddha's conception), Horse (the Great Renunciation), Bull (steadfast devotion and birth zodiac), and Lion (the Shakyamuni). The inverted lotus beneath represents rising pristine above worldly waters.",
    techniqueDetails:
      "Hewn from a single massive quarry block of buff-colored Chunar sandstone transported hundreds of miles along the Ganga river. The sculpture is celebrated for its 'Mauryan polish'—an ultra-smooth, lustrous, mirror-like finish whose precise abrasive polishing technology remains one of the ancient world's marvels.",
    curatorNotes:
      "Preserved in the central bay of Sarnath Archaeological Museum (ASI). Although the crowning wheel (Chakra) originally held atop the lions was fragmented by time, its abacus wheels retain their pristine razor-sharp edges and high sheen.",
    image: "/images/artifacts/lion-capital.webp",
    highResolutionImage: "/images/artifacts/lion-capital-large.webp",
    fallbackImage: "/images/artifacts/lion-capital.svg",
    source: {
      institution: "Sarnath Archaeological Museum / Archaeological Survey of India (ASI)",
      title: "Lion Capital of Ashoka (S-ARCH-001)",
      photographer: "Apurv013",
      url: "https://commons.wikimedia.org/wiki/File:Lion_Capital_of_Ashoka_3.jpg",
      license: "CC0 1.0 Universal (Public Domain)",
      attribution: "Sarnath Archaeological Museum / ASI (Photo: Apurv013, CC0)",
    },
    coordinates: {
      latitude: 25.3811,
      longitude: 83.0214,
    },
    hotspots: [
      {
        id: "lions",
        title: "The Four Roaring Lions",
        sanskritTerm: "सिंहनाद (Simhanada)",
        description:
          "Four Asiatic lions radiating courage, vigilance, and the fearless proclamation of Dharma to the four corners of the universe.",
        significance: "Symbolizes moral sovereignty that transcends mere military dominion.",
        position: { x: 50, y: 28, z: 0 },
      },
      {
        id: "chakra",
        title: "The 24-Spoked Dharma Chakra",
        sanskritTerm: "धर्मचक्र (Wheel of Law)",
        description:
          "The 24 spokes represent 24 virtues in Buddhist and Vedic philosophy, including love, courage, patience, and righteousness.",
        significance: "Adopted as the central motif of the sovereign Indian National Flag in 1947.",
        position: { x: 50, y: 68, z: 0 },
      },
      {
        id: "polish",
        title: "Glass-like Mauryan Polish",
        sanskritTerm: "मौर्य पॉलिश",
        description:
          "Ultra-fine burnished silica polish that gives 2,300-year-old sandstone the tactile luster of glazed porcelain or polished agate.",
        significance: "A hallmark proprietary technology of the royal Mauryan guild ateliers.",
        position: { x: 36, y: 45, z: 0 },
      },
    ],
    colorPalette: {
      primary: "#C49A45",
      accent: "#F4E3B2",
    },
    comparisonPoints: {
      purpose: "Imperial edict and royal Buddhist spiritual proclamation of moral law.",
      patronage: "Emperor Ashoka and the unified Mauryan state.",
      aestheticStyle: "Monumental, regal, symmetrical, polished to mirror brilliance.",
      metallurgyOrMedium: "Monolithic carved Chunar sandstone with specialized glaze-like polish.",
    },
  },
  {
    id: "gupta-buddha",
    slug: "gupta-buddha",
    name: "Sarnath Buddha (Dharmachakra Mudra)",
    alternateName: "सारनाथ धर्मचक्र प्रवर्तन बुद्ध",
    periodId: "gupta",
    periodName: "Gupta Classical Era",
    date: "c. 475 – 500 CE",
    circaYear: 480,
    location: "Sarnath, Uttar Pradesh",
    currentLocation: "Sarnath Archaeological Museum, Uttar Pradesh, India",
    accessionNumber: "SAR-B-1904 / B(a) 1",
    material: "Cream-colored Chunar Sandstone",
    technique: "Subtractive classical relief sculpting, Sarnath School",
    dimensions: "160 cm × 86 cm × 32 cm",
    description:
      "A serene stone masterpiece depicting the enlightened Buddha seated in the full lotus posture turning the Wheel of Cosmic Law, framed by an exquisitely carved halo of celestial attendants.",
    historicalContext:
      "Excavated in 1904–1905 by F. O. Oertel at Sarnath, this image is widely considered the supreme canonical achievement of Buddhist art worldwide. Created during the high Gupta era, it crystallizes the ideal of spiritual enlightenment, where physical beauty becomes entirely subordinated to and luminous with interior spiritual peace.",
    significance:
      "Defined the classical aesthetic benchmark across Asia. When Buddhism spread to Southeast Asia (Sri Lanka, Java, Cambodia, Thailand) and East Asia (Dunhuang, Longmen, Nara), statues were modeled directly on the harmonious proportions established by this Sarnath masterwork.",
    symbolism:
      "The hand gesture (Dharmachakra Pravartana Mudra) directly reenacts the turning of the wheel of teaching. The half-closed eyes gaze inward toward the tip of the nose (Nasagradrishti), indicating complete meditation. The translucent robes cling so closely without pleats that the body appears nude yet clothed in celestial purity. Below on the pedestal, five disciples kneel in adoration flanked by two deer symbolizing the Deer Park.",
    techniqueDetails:
      "Carved with breathtaking refinement where every chisel mark is subsumed into continuous, sensuous surfaces. The contrast between the unadorned, luminous smoothness of the Buddha's torso and the dense, lace-like filigree of the halo (Prabhamandala) represents the stillness of enlightenment amidst cosmic activity.",
    curatorNotes:
      "Preserved in the Sarnath Archaeological Museum. The halo features two flying celestial garland-bearers (Gandharvas) amidst intricate floral arabesques and lotus petals. The three neck rings signify auspiciousness and vocal eloquence.",
    image: "/images/artifacts/sarnath-buddha.webp",
    highResolutionImage: "/images/artifacts/sarnath-buddha-large.webp",
    fallbackImage: "/images/artifacts/gupta-buddha.svg",
    source: {
      institution: "Sarnath Archaeological Museum / Archaeological Survey of India (ASI)",
      title: "Buddha Preaching First Sermon in Sarnath (B(a) 1)",
      photographer: "AKS.9955",
      url: "https://commons.wikimedia.org/wiki/File:Gautama_Buddha_first_sermon_in_Sarnath.jpg",
      license: "CC BY-SA 4.0",
      attribution: "Sarnath Archaeological Museum / Photo by AKS.9955 (CC BY-SA 4.0)",
    },
    coordinates: {
      latitude: 25.3762,
      longitude: 83.0227,
    },
    hotspots: [
      {
        id: "mudra",
        title: "Dharmachakra Pravartana Mudra",
        sanskritTerm: "धर्मचक्र प्रवर्तन मुद्रा",
        description:
          "Right hand turned outward, thumb and index touching in a circle; left hand turned inward touching the circle, representing turning the wheel of cosmic truth.",
        significance: "Visual representation of the Buddha's historic first sermon to the world.",
        position: { x: 50, y: 52, z: 0 },
      },
      {
        id: "eyes",
        title: "Contemplative Inward Gaze",
        sanskritTerm: "नासाग्रदृष्टि (Nasagradrishti)",
        description:
          "Half-closed lotus-petal eyes focusing on the breath, serene facial oval devoid of anger, fear, or desire.",
        significance: "The ultimate visualization of internal peace and transcendent wisdom.",
        position: { x: 50, y: 30, z: 0 },
      },
      {
        id: "halo",
        title: "Lace-Carved Prabhamandala",
        sanskritTerm: "प्रभामण्डल (Halo of Radiance)",
        description:
          "Lush circular halo carved with foliate scrolls, bead garlands, and flying Gandharva celestials offering flowers.",
        significance: "Contrasts the dynamic, ornate universe with the serene unmoving stillness of the enlightened mind.",
        position: { x: 50, y: 18, z: 0 },
      },
    ],
    colorPalette: {
      primary: "#C9A050",
      accent: "#FFE899",
    },
    comparisonPoints: {
      purpose: "Spiritual contemplation, meditation icon, and canonical expression of Nirvana.",
      patronage: "Gupta imperial nobility and monastic sangha at Sarnath.",
      aestheticStyle: "Serene, spiritual, introspective, harmoniously proportioned.",
      metallurgyOrMedium: "Chunar sandstone sculpted with diaphanous smooth surfaces.",
    },
  },
  {
    id: "khajuraho-sculpture",
    slug: "khajuraho-sculpture",
    name: "Khajuraho Surasundari / Vrikshika",
    alternateName: "खजुराहो मन्दिर मूर्ति (सुरसुन्दरी / वृक्षिका)",
    periodId: "medieval-temple",
    periodName: "Early Medieval & Temple Art",
    date: "c. 1000 – 1050 CE",
    circaYear: 1025,
    location: "Kandariya Mahadeva Complex, Khajuraho, Madhya Pradesh",
    currentLocation: "In situ, Kandariya Mahadeva Temple, Khajuraho (UNESCO World Heritage Site)",
    accessionNumber: "KHJ-KAND-1025",
    material: "Buff Sandstone (Fine-grained)",
    technique: "High-relief architectural sculpture (Atibhanga & Tribhanga flexions)",
    dimensions: "Height: 120 cm (Figure), Temple Height: 31 m",
    description:
      "An exuberant high-relief sandstone sculpture of a celestial maiden (Surasundari / Vrikshika) in an arched dance pose, celebrating the sacredness of cosmic vitality and sacred architecture.",
    historicalContext:
      "Constructed under the Chandela Rajput ruler Vidyadhara around 1025 CE, the Kandariya Mahadeva Temple is the architectural zenith of northern Indian Nagara temple style. Over 800 sculptures adorn its soaring exterior walls, which rise like the peaks of Mount Kailasa. The sculptures symbolize the continuum between earthly desire (Kama), cosmic order (Dharma), and ultimate liberation (Moksha).",
    significance:
      "A UNESCO World Heritage masterwork that demonstrates the profound non-dual philosophy of medieval India: the sacred and sensory realms are not opposed, but interconnected facets of the divine cosmos.",
    symbolism:
      "The Surasundari / Vrikshika embodies celestial hospitality, beauty, and the life-giving vitality of nature. Her body arched in an ecstatic triple bend (Atibhanga), she turns gracefully in rhythmic movement. The beaded belts, flowing sash, and expressive almond eyes capture the kinetic elegance of medieval Indian temple architecture.",
    techniqueDetails:
      "Sculptors carved deep undercuts into the sandstone blocks before and after placement on temple plinths, creating dramatic shadows that shift continuously as the sun moves across the sky. Figures appear almost fully three-dimensional, seeming to step out from the living stone.",
    curatorNotes:
      "In situ on the exterior mandapa facade of Kandariya Mahadeva Temple, Khajuraho (Western Group). The fine-grained sandstone has weathered to a rich honey-gold hue that glows warmly under natural sunlight.",
    image: "/images/artifacts/khajuraho-vrikshika.webp",
    highResolutionImage: "/images/artifacts/khajuraho-vrikshika-large.webp",
    fallbackImage: "/images/artifacts/khajuraho-sculpture.svg",
    source: {
      institution: "Kandariya Mahadeva Temple, Khajuraho Group of Monuments (UNESCO / ASI)",
      title: "Surasundari of Khajuraho",
      photographer: "BSSKrishnaS",
      url: "https://commons.wikimedia.org/wiki/File:Surasundari_awating_her_Lover%27s_Presence_at_Khajuraho.jpg",
      license: "CC BY-SA 4.0",
      attribution: "Kandariya Mahadeva Temple, Khajuraho / Photo by BSSKrishnaS (CC BY-SA 4.0)",
    },
    coordinates: {
      latitude: 24.8519,
      longitude: 79.9197,
    },
    hotspots: [
      {
        id: "pose",
        title: "Atibhanga Flexion",
        sanskritTerm: "अतिभङ्ग (Exaggerated S-Curve)",
        description:
          "A dynamic, sinuous curve of the torso and hips capturing the peak moment of classical temple dance.",
        significance: "Demonstrates mastery of anatomical rhythm in architectural stone relief.",
        position: { x: 50, y: 45, z: 0 },
      },
      {
        id: "arch",
        title: "Temple Architectural Niche",
        sanskritTerm: "रथिका (Rathika Niche)",
        description:
          "Surrounded by carved pilasters and foliate cornices, integrating sculpture seamlessly into the cosmic temple body.",
        significance: "The temple wall itself is treated as a three-dimensional mandala.",
        position: { x: 50, y: 15, z: 0 },
      },
      {
        id: "ornaments",
        title: "Beaded Hip Girdles",
        sanskritTerm: "मेखला व नूपुर (Mekhala & Nupura)",
        description:
          "Multi-tiered beaded hip girdles, necklaces, and anklets rendered with crisp rhythmic undercut incisions.",
        significance: "Illustrates the opulent courtly and ceremonial adornments of 11th-century Chandela culture.",
        position: { x: 50, y: 62, z: 0 },
      },
    ],
    colorPalette: {
      primary: "#9C6635",
      accent: "#E2B068",
    },
    comparisonPoints: {
      purpose: "Architectural adornment of cosmic temple mountain; celebration of divine life force.",
      patronage: "Chandela Rajput kings of Bundelkhand.",
      aestheticStyle: "Sensuous, dynamic, exuberant, multi-dimensional, curvilinear.",
      metallurgyOrMedium: "Deeply undercut buff sandstone with dramatic natural shadow play.",
    },
  },
  {
    id: "chola-nataraja",
    slug: "chola-nataraja",
    name: "Chola Bronze Nataraja (Lord of the Cosmic Dance)",
    alternateName: "आनन्द ताण्डव नटराज (Lord Shiva as Cosmic Dancer)",
    periodId: "chola",
    periodName: "Imperial Chola Dynasty",
    date: "c. 11th century CE (c. 1000 – 1050 CE)",
    circaYear: 1000,
    location: "Thanjavur / Chidambaram, Tamil Nadu",
    currentLocation: "The Cleveland Museum of Art (Accession 1930.331) / Government Museum Chennai",
    accessionNumber: "1930.331 (Cleveland Museum of Art) / GNM-CHE-1934",
    material: "Solid Panchaloha Bronze (Copper, Tin, Zinc, Lead, trace Silver/Gold)",
    technique: "Solid lost-wax casting (Madhuchehishtavidhana)",
    dimensions: "111.5 cm × 101.6 cm × 29.8 cm (Weight: approx. 115 kg)",
    description:
      "The undisputed crown jewel of South Indian metalcraft: Lord Shiva dancing the ecstatic Ananda Tandava inside a circular ring of cosmic fire, harmonizing cosmic creation, preservation, and destruction.",
    historicalContext:
      "Cast during the imperial reign of the Chola kings (Rajaraja I and Rajendra I) in the fertile Kaveri river delta. These bronzes were designed not solely as immobile sanctum deities, but as mobile processional ambassadors (Utsava Murtis). During temple festivals, they were bathed in milk and sandalwood, draped in vibrant silks, crowned with garlands of jasmine, and carried through temple streets on golden chariots so all devotees could share in the divine darshan.",
    significance:
      "Widely hailed by world art historians, philosophers, and physicists as the supreme synthesis of religious symbolism, rhythmic beauty, and cosmic philosophy in human history. Renowned French sculptor Auguste Rodin proclaimed it 'the most perfect representation of rhythmic movement human art has ever produced.' Astrophysicist Carl Sagan noted in 'Cosmos' that Shiva's dance matches the quantum cosmic dance of subatomic particles and the cyclic universe.",
    symbolism:
      "Shiva dances the five cosmic acts (Panchakritya): Srishti (creation), Sthiti (preservation), Samhara (destruction/transformation), Tirobhava (illusion/concealment), and Anugraha (liberation/grace). The hourglass drum sounds the genesis of time; the flame burns away ignorance; the abhaya hand grants protection; the raised foot offers salvation; and the crushed demon Apasmara ensures ignorance is subdued so wisdom may reign.",
    techniqueDetails:
      "Solid cast using lost-wax casting following canonical proportions laid out in the Silpa Shastras (Talamana system). The alloy, Panchaloha (five sacred metals), was selected for its resonant acoustics, warm golden-brown patina, and spiritual potency. Every curve, from the flying locks containing Goddess Ganga to the ring of flames, was carved by hand in wax before bronze was poured at over 1,000°C.",
    curatorNotes:
      "The authentic 11th-century Chola bronze object is displayed in high-resolution photography from the Cleveland Museum of Art (1930.331, CC0 Open Access). Alongside it, our exhibition provides an interactive procedural 3D reconstruction allowing full 360-degree rotation and hotspot inspection.",
    image: "/images/artifacts/chola-nataraja.webp",
    highResolutionImage: "/images/artifacts/chola-nataraja-large.webp",
    fallbackImage: "/images/artifacts/chola-nataraja.svg",
    source: {
      institution: "The Cleveland Museum of Art, Cleveland, Ohio, USA",
      title: "Nataraja, Shiva as the Lord of Dance (Accession 1930.331)",
      url: "https://commons.wikimedia.org/wiki/File:Clevelandart_1930.331.jpg",
      license: "CC0 1.0 Universal (Open Access / Public Domain)",
      attribution: "The Cleveland Museum of Art, Gift of the Hanna Fund, 1930.331 (CC0 Open Access)",
    },
    coordinates: {
      latitude: 10.787,
      longitude: 79.1378,
    },
    hotspots: [
      {
        id: "prabhamandala",
        title: "Prabhamandala (Ring of Cosmic Fire)",
        sanskritTerm: "प्रभामण्डल (Tiruvasi)",
        description:
          "The circular aureole bordered with leaping flames symbolizes the cosmos, endless cycles of cosmic time, and the continuous renewal of the universe.",
        significance: "Represents the macrocosm within which the dance of life, death, and rebirth endlessly unfolds.",
        position: { x: 50, y: 14, z: 0 },
        cameraTarget: { x: 0, y: 1.4, z: 2.2 },
      },
      {
        id: "damaru",
        title: "Damaru (Hourglass Drum)",
        sanskritTerm: "डमरू (Nada-Brahman)",
        description:
          "Held in Shiva's upper right hand. The drum beats the rhythm of time, sound (Nada), and the first pulse of cosmic creation (Srishti).",
        significance: "Symbol of genesis: from sound and vibration, all matter and life in the universe emerge.",
        position: { x: 74, y: 34, z: 0 },
        cameraTarget: { x: 0.7, y: 0.5, z: 1.8 },
      },
      {
        id: "agni",
        title: "Agni (Cosmic Flame of Transformation)",
        sanskritTerm: "अग्नि (Pralaya & Transformation)",
        description:
          "Cradled in the upper left palm. The flame represents dissolution (Samhara)—the necessary destruction that clears away outdated cosmic forms and ignorance.",
        significance: "Destruction is not evil, but the prerequisite for regeneration and spiritual renewal.",
        position: { x: 26, y: 34, z: 0 },
        cameraTarget: { x: -0.7, y: 0.5, z: 1.8 },
      },
      {
        id: "abhaya-foot",
        title: "Abhaya Mudra & Raised Foot (Anugraha)",
        sanskritTerm: "अभय मुद्रा व कुञ्चितपाद (Kunjita Pada)",
        description:
          "The lower right hand shows Abhaya ('Do not fear'). The lower left arm sweeps gracefully across like an elephant's trunk (Gajahasta), pointing to the lifted left foot.",
        significance: "The raised foot is the supreme refuge where seekers attain liberation (Moksha) from the cycle of rebirth.",
        position: { x: 44, y: 56, z: 0 },
        cameraTarget: { x: -0.2, y: -0.2, z: 1.8 },
      },
      {
        id: "apasmara",
        title: "Apasmara Purusha (Dwarf of Ignorance)",
        sanskritTerm: "अपस्मार पुरुष (Muyalaka)",
        description:
          "Beneath Shiva's right foot lies the dwarf Apasmara, representing spiritual forgetfulness, delusion, and ego.",
        significance: "Notice Shiva does not kill the dwarf, but pins him down: ignorance cannot be destroyed forever, but must be kept subdued.",
        position: { x: 50, y: 84, z: 0 },
        cameraTarget: { x: 0, y: -0.9, z: 1.8 },
      },
    ],
    colorPalette: {
      primary: "#996515",
      accent: "#FFD700",
    },
    comparisonPoints: {
      purpose: "Processional festival icon (Utsava Murti) and metaphysical cosmic diagram.",
      patronage: "Imperial Chola Dynasty of Thanjavur and Gangaikonda Cholapuram.",
      aestheticStyle: "Harmonious dynamic equilibrium: furious kinetic dance united with serene facial stillness.",
      metallurgyOrMedium: "Solid Panchaloha bronze lost-wax casting of supreme metallurgical purity.",
    },
  },
  {
    id: "mughal-miniature",
    slug: "mughal-miniature",
    name: "Jahangir's Dream (Embracing Shah Abbas)",
    alternateName: "जहाँगीर और शाह अब्बास का स्वप्न चित्र",
    periodId: "mughal",
    periodName: "Mughal Imperial Atelier",
    date: "c. 1618 – 1620 CE",
    circaYear: 1618,
    location: "Imperial Mughal Atelier, Agra, India",
    currentLocation: "Freer Gallery of Art, Smithsonian Institution, Washington D.C.",
    accessionNumber: "F1945.9a (Freer Gallery of Art)",
    material: "Opaque watercolor (gouache), burnished gold leaf, and ink on wasli paper",
    technique: "Miniature painting with single-hair squirrel brushes and layered burnishing",
    dimensions: "23.8 cm × 15.4 cm",
    description:
      "A visionary allegorical miniature by court master Abu'l Hasan depicting Emperor Jahangir embracing his Persian rival Shah Abbas atop a terrestrial globe, framed by a cosmic solar-lunar halo.",
    historicalContext:
      "Commissioned by Emperor Jahangir (r. 1605–1627) following diplomatic tensions with the Safavid Persian Empire over the border fortress city of Kandahar. The two emperors never met in real life. Rather than waging war, Jahangir commissioned this dream allegory to assert moral superiority, universal friendship, and imperial paramountcy through visual diplomacy.",
    significance:
      "Represents the zenith of the Mughal imperial workshop's ability to blend Persian decorative lyricism, Indian psychological warmth and vibrant pigments, and European Renaissance allegory and globes.",
    symbolism:
      "Jahangir (the 'World Seizer') stands broad-shouldered and dominant, clad in golden brocade, embracing the slender, deferential Shah Abbas. They stand upon a terrestrial cartographic globe (introduced to the court by British ambassadors and Jesuit priests). Below their feet, a Mughal lion and a docile Persian lamb sleep together in peace, symbolizing the Mughal ideal of Sulh-i-kul (universal peace). Surrounding their heads is a gigantic halo uniting the radiant golden sun and crescent silver moon.",
    techniqueDetails:
      "Executed on multi-ply burnished wasli paper. Artists ground precious minerals like lapis lazuli (ultramarine blue), malachite (green), cinnabar (red), and powdered 24k gold leaf. The brushwork in the emperors' collars and facial beards was painted under magnifying lenses using brushes made of a single hair plucked from the throat of a baby squirrel.",
    curatorNotes:
      "Painted by Abu'l Hasan, who was honored by Jahangir with the title Nadir al-Zaman ('Wonder of the Age'). Signed in microscopic Persian nastaliq calligraphy along the rim of the globe. Freer Gallery of Art, Smithsonian Institution (F1945.9a).",
    image: "/images/artifacts/mughal-miniature.webp",
    highResolutionImage: "/images/artifacts/mughal-miniature-large.webp",
    fallbackImage: "/images/artifacts/mughal-miniature.svg",
    source: {
      institution: "Freer Gallery of Art, Smithsonian Institution, Washington D.C., USA",
      title: "Allegorical representation of Emperor Jahangir and Shah Abbas (F1945.9a)",
      artistOrCulture: "Abu'l Hasan (Nadir al-Zaman)",
      url: "https://commons.wikimedia.org/wiki/File:Abu%27l_-_The_St._Petersburg_Album-_Allegorical_representation_of_Emperor_Jahangir_and_Shah_-_Google_Art_Project.jpg",
      license: "Public Domain",
      attribution: "Freer Gallery of Art, Smithsonian Institution (F1945.9a, Public Domain)",
    },
    coordinates: {
      latitude: 27.1767,
      longitude: 78.0081,
    },
    hotspots: [
      {
        id: "halo",
        title: "Sun & Moon Celestial Halo",
        sanskritTerm: "नूर-ए-इलाही (Divine Radiance)",
        description:
          "A massive cosmic disc combining the golden solar disc and the silver crescent moon, held up by winged European putti cherubs.",
        significance: "Asserts Jahangir's divine lineage as 'Light of the World' (Nur al-Din).",
        position: { x: 50, y: 24, z: 0 },
      },
      {
        id: "globe",
        title: "The Terrestrial Cartographic Globe",
        sanskritTerm: "ज़मीन (The Globe)",
        description:
          "Both rulers stand atop an accurate world map, reflecting the Mughal court's keen fascination with global geography and European maps.",
        significance: "Visual pun on Jahangir's regnal name: 'World Seizer' (Jahan-gir).",
        position: { x: 50, y: 72, z: 0 },
      },
      {
        id: "lion-lamb",
        title: "The Lion and the Lamb",
        sanskritTerm: "सुलह-ए-कुल (Sulh-i-Kul / Universal Peace)",
        description:
          "The Mughal lion rests peacefully beside the Persian lamb, an allegory of a golden age where justice removes conflict.",
        significance: "Crystallizes the imperial philosophy of universal religious tolerance and peace.",
        position: { x: 50, y: 90, z: 0 },
      },
    ],
    colorPalette: {
      primary: "#1B4332",
      accent: "#E9C46A",
    },
    comparisonPoints: {
      purpose: "Royal manuscript illumination, political allegory, and personal diplomatic propaganda.",
      patronage: "Emperor Jahangir and the Imperial Mughal atelier.",
      aestheticStyle: "Hyper-detailed, microscopic realism, luminous mineral colors, courtly luxury.",
      metallurgyOrMedium: "Opaque watercolor (gouache) and burnished gold leaf on layered wasli paper.",
    },
  },
  {
    id: "raja-ravi-varma",
    slug: "raja-ravi-varma",
    name: "Shakuntala (Raja Ravi Varma)",
    alternateName: "शकुन्तला — कालिदास के महाकाव्य से (राजा रवि वर्मा)",
    periodId: "colonial-modern",
    periodName: "Colonial & Modern Transition",
    date: "1898 CE",
    circaYear: 1898,
    location: "Travancore, Kerala / Mumbai",
    currentLocation: "Sri Chitra Art Gallery, Thiruvananthapuram / NGMA, New Delhi",
    accessionNumber: "NGMA-DEL-RRV-04 / Sri Chitra Art Gallery",
    material: "Oil on canvas",
    technique: "European academic realism (chiaroscuro, three-dimensional modeling) with Indian classical iconography",
    dimensions: "94 cm × 68 cm",
    description:
      "A celebrated oil canvas depicting Shakuntala from Kalidasa's Sanskrit drama, pausing to remove a thorn from her foot while casting a longing glance back toward King Dushyanta.",
    historicalContext:
      "Painted by Raja Ravi Varma (1848–1906), a prince of the royal house of Kilimanoor in Travancore. Ravi Varma was the first Indian painter to master European oil painting techniques without abandoning his native literary and spiritual heritage. In 1894, he set up the historic Lonavala Oleographic Printing Press, democratizing art by printing millions of lithographs that adorned everyday homes, shops, and shrines across India.",
    significance:
      "Ravi Varma laid the visual foundation of modern Indian popular culture, temple calendar art, theatrical stage designs, and early Indian cinema (Dadasaheb Phalke worked in his press before founding Indian cinema with Raja Harishchandra in 1913).",
    symbolism:
      "Shakuntala, heroine of Kalidasa's Abhijnanasakuntalam, pretends to extract a thorn from her foot while stealing an emotional backward glance at her lover, King Dushyanta, who is hidden among the trees. Her female companions notice the ruse with knowing smiles. The canvas balances classical Indian narrative tension with European romantic naturalism.",
    techniqueDetails:
      "Built up with multiple glazes of European oil pigments. Ravi Varma demonstrated extraordinary skill in capturing the delicate translucency of Kerala Kasavu saris with golden zari borders, moist tropical flora, and the warm flesh tones of his models.",
    curatorNotes:
      "Ravi Varma's original 1898 oil canvas is preserved in the Sri Chitra Art Gallery, Thiruvananthapuram / NGMA New Delhi. Public domain heritage work.",
    image: "/images/artifacts/raja-ravi-varma.webp",
    highResolutionImage: "/images/artifacts/raja-ravi-varma-large.webp",
    fallbackImage: "/images/artifacts/raja-ravi-varma.svg",
    source: {
      institution: "Sri Chitra Art Gallery, Thiruvananthapuram / NGMA, New Delhi",
      title: "Shakuntala (1898)",
      artistOrCulture: "Raja Ravi Varma (1848–1906)",
      url: "https://commons.wikimedia.org/wiki/File:Raja_Ravi_Varma_-_Mahabharata_-_Shakuntala.jpg",
      license: "Public Domain",
      attribution: "Raja Ravi Varma, 1898 (Public Domain)",
    },
    coordinates: {
      latitude: 8.5241,
      longitude: 76.9366,
    },
    hotspots: [
      {
        id: "glance",
        title: "The Lingering Backward Glance",
        sanskritTerm: "शृङ्गार रस (Shringara Rasa / Love & Longing)",
        description:
          "Shakuntala's subtle backward twist captures romantic hesitation, feigning pain while searching for Dushyanta.",
        significance: "Visual translation of Kalidasa's poetic verses into realistic dramatic oil painting.",
        position: { x: 48, y: 22, z: 0 },
      },
      {
        id: "sari",
        title: "Kerala Kasavu & Zari Textile",
        sanskritTerm: "कसवु साड़ी (Kasavu Sari)",
        description:
          "The luminous golden border and delicate cotton folds painted with subtle chiaroscuro light reflections.",
        significance: "Celebrates authentic regional Indian textile traditions within a fine-art academic medium.",
        position: { x: 48, y: 52, z: 0 },
      },
      {
        id: "companions",
        title: "Knowing Smiles of Companions",
        sanskritTerm: "सखियाँ (Anasuya and Priyamvada)",
        description:
          "Her maidens Anasuya and Priyamvada exchange amused glances, recognizing her romantic pretense.",
        significance: "Brings psychological depth and human warmth to ancient classical Sanskrit myth.",
        position: { x: 75, y: 36, z: 0 },
      },
    ],
    colorPalette: {
      primary: "#7B1E34",
      accent: "#E9C46A",
    },
    comparisonPoints: {
      purpose: "Sanskrit theatrical literature rendered in fine-art easel painting; mass democratic prints.",
      patronage: "Travancore royal family, Gaekwads of Baroda, and later the Indian mass public.",
      aestheticStyle: "Academic realism, theatrical romanticism, chiaroscuro lighting.",
      metallurgyOrMedium: "Oil on canvas, later reproduced via color oleograph stone lithography.",
    },
  },
];
