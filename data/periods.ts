import { Period } from "@/types/period";

export const periods: Period[] = [
  {
    id: "indus-valley",
    order: 1,
    name: "Indus Valley Civilization",
    sanskritOrHindiName: "सिन्धु घाटी सभ्यता (Sindhu Ghati)",
    era: "c. 2500 – 1900 BCE",
    startYear: -2500,
    endYear: -1900,
    duration: "600 Years of Bronze Age Urbanity",
    tagline: "The dawn of urban civilization, bronze metallurgy, and rhythmic plastic poise.",
    summary:
      "Flourishing along the Indus and Ghaggar-Hakra river basins, this Bronze Age society introduced world-first urban planning, standardized weights, advanced terracotta sculpture, and lost-wax bronze casting.",
    historicalContext:
      "Contemporaneous with Old Kingdom Egypt and Sumerian Mesopotamia, the Harappan civilization stretched across modern-day Pakistan, northwest India, and eastern Afghanistan. Characterized by grid-planned brick cities, sophisticated subterranean sewers, and vast civic granaries, its art was not monumental propaganda for divine despots, but an intimate, exquisitely detailed celebration of civic poise and anatomical grace.",
    artisticHallmarks: [
      "Lost-wax (cire perdue) copper-tin bronze casting",
      "Steatite seal carving with unicorn, zebu bull, and proto-Shiva figures",
      "Terracotta mother goddess figurines and movable animal toys",
      "Micro-bead faience, carnelian, and lapis lazuli jewellery",
    ],
    keyDynasties: ["Mature Harappan Phase", "Mohenjo-daro & Harappa Civic Centers"],
    primaryArtifactId: "dancing-girl",
    themeColor: "#C27A45", // Terracotta
    accentColor: "#D4AF37",
  },
  {
    id: "mauryan",
    order: 2,
    name: "Mauryan Empire",
    sanskritOrHindiName: "मौर्य साम्राज्य (Maurya Samrajya)",
    era: "c. 322 – 185 BCE",
    startYear: -322,
    endYear: -185,
    duration: "137 Years of Imperial Hegemony",
    tagline: "Imperial monumentality, stone polish, and the universal ethics of Ashoka's Dhamma.",
    summary:
      "India's first pan-subcontinental empire unified the land under Chandragupta Maurya and reached spiritual maturity under Ashoka, pioneering monumental stone architecture and rock-cut edicts.",
    historicalContext:
      "Following the retreat of Alexander the Great's generals from the Punjab, Chandragupta Maurya and his strategist Chanakya (Kautilya) founded an empire administered from Pataliputra. After the devastating Kalinga War (c. 261 BCE), Emperor Ashoka converted to Buddhism, renouncing conquest by war in favor of conquest by righteousness (Dhamma-vijaya). He erected towering monolithic pillars across the subcontinent inscribed in Brahmi script.",
    artisticHallmarks: [
      "Legendary glass-like 'Mauryan polish' on fine-grained Chunar sandstone",
      "Monolithic Ashokan pillar capitals with animal iconography",
      "Earliest rock-cut Buddhist chaitya halls (Barabar Caves)",
      "Didarganj Yakshi with dramatic volumetric realism and flywhisk",
    ],
    keyDynasties: ["Mauryan Dynasty (Chandragupta, Bindusara, Ashoka)"],
    primaryArtifactId: "lion-capital",
    themeColor: "#A67C52", // Polished Sandstone
    accentColor: "#E5C158",
  },
  {
    id: "gupta",
    order: 3,
    name: "Gupta Classical Era",
    sanskritOrHindiName: "गुप्त साम्राज्य (Gupta Samrajya)",
    era: "c. 320 – 550 CE",
    startYear: 320,
    endYear: 550,
    duration: "230 Years of Classical Golden Age",
    tagline: "The golden zenith of spiritual serenity, Sanskrit lyricism, and iconic harmony.",
    summary:
      "Regarded as the Classical Age of Indian art, the Gupta period synthesized spiritual introspection with sublime sensory balance, setting visual canons that influenced all of Asia.",
    historicalContext:
      "Ruled from Pataliputra and Ujjain by rulers like Chandragupta I, Samudragupta, and Chandragupta II 'Vikramaditya', this period coincided with extraordinary flourishing in mathematics (Aryabhata), literature (Kalidasa), metallurgy (Delhi Iron Pillar), and monumental art. Sculpture achieved an ethereal synthesis: physical form was no longer mere anatomy, but a translucent vessel radiant with inner prana (vital breath).",
    artisticHallmarks: [
      "Sarnath School: Clinging diaphanous drapery and downcast introspective eyes",
      "Intricately carved floral halos (Prabhamandala) with flying celestial Gandharvas",
      "Ajanta Caves murals (Cave 1: Bodhisattva Padmapani and Vajrapani)",
      "Deogarh Dashavatara Temple: First structural Hindu temple with iconic narrative friezes",
    ],
    keyDynasties: ["Imperial Gupta Dynasty"],
    primaryArtifactId: "gupta-buddha",
    themeColor: "#D4AF37", // Imperial Gold
    accentColor: "#FFF275",
  },
  {
    id: "medieval-temple",
    order: 4,
    name: "Early Medieval & Temple Art",
    sanskritOrHindiName: "मध्यकालीन मन्दिर स्थापत्य (Mandir Sthapatya)",
    era: "c. 600 – 1200 CE",
    startYear: 600,
    endYear: 1200,
    duration: "600 Years of Monumental Choreography",
    tagline: "Stone temples as cosmic mountains, animated with swirling celestial deities.",
    summary:
      "A grand age of regional temple kingdoms where monolithic rock and structural masonry were carved into towering cosmic mountains (Meru) celebrating divine dance, philosophy, and human vitality.",
    historicalContext:
      "Across central and southern India, dynasties like the Chandelas of Bundelkhand, Rashtrakutas of the Deccan, Chalukyas, and Pallavas competed to erect monumental temple complexes according to Vastu Shastra architectural treatises. The temple was conceived as a cosmic diagram (mandala) where devotees journeyed from worldly exterior friezes into the dark, silent, transcendent sanctum (Garbhagriha).",
    artisticHallmarks: [
      "Nagara (Northern curvilinear Shikhara) and Dravida (Southern stepped Vimana) architectures",
      "High-relief voluptuous Surasundaris, Salabhanjikas, and Mithuna couples",
      "Monolithic rock-cut Kailasa Temple at Ellora (carved top-down from a single cliff)",
      "Dynamic multi-armed deities symbolizing cosmic choreography and metaphysical power",
    ],
    keyDynasties: ["Chandela", "Rashtrakuta", "Chalukya", "Pallava", "Eastern Ganga"],
    primaryArtifactId: "khajuraho-sculpture",
    themeColor: "#8C5E28", // Weathered Stone / Bronze
    accentColor: "#E09F3E",
  },
  {
    id: "chola",
    order: 5,
    name: "Imperial Chola Dynasty",
    sanskritOrHindiName: "चोल राजवंश (Chola Samrajyam)",
    era: "c. 850 – 1279 CE",
    startYear: 850,
    endYear: 1279,
    duration: "429 Years of Maritime Glory & Lost-Wax Bronzes",
    tagline: "The cosmic dance of Shiva immortalized in lost-wax bronze of celestial proportion.",
    summary:
      "Commanding maritime trade from the Kaveri delta across the Indian Ocean to Southeast Asia, the Cholas financed grand granite vimanas and the world's most sophisticated solid bronze sculptures.",
    historicalContext:
      "Under Rajaraja Chola I and Rajendra Chola I, the Chola realm spanned southern India, Sri Lanka, the Maldives, and launched naval expeditions to Srivijaya (Sumatra/Malaysia). Great living temples like Brihadisvara at Thanjavur were epicenters of Carnatic music, Bharatanatyam dance, and ritual worship. Bronzes were cast as mobile deities (Utsava Murtis) to be adorned in silk and jewels and carried out among the populace.",
    artisticHallmarks: [
      "Solid lost-wax bronze casting (Madhuchehishtavidhana) of unparalleled elegance",
      "The definitive canonical crystallization of Shiva Nataraja dancing the Ananda Tandava",
      "Granite Vimana towers soaring over 60 meters with monolithic cupolas (Brihadisvara)",
      "Fluid, rhythmic anatomical lines embodying dynamic balance and cosmic stillness",
    ],
    keyDynasties: ["Imperial Chola Dynasty of Thanjavur and Gangaikonda Cholapuram"],
    primaryArtifactId: "chola-nataraja",
    themeColor: "#996515", // Rich Bronze Patina
    accentColor: "#FFD700",
  },
  {
    id: "mughal",
    order: 6,
    name: "Mughal Imperial Atelier",
    sanskritOrHindiName: "मुग़ल कला (Mughal Nigarkhana)",
    era: "c. 1526 – 1857 CE",
    startYear: 1526,
    endYear: 1857,
    duration: "331 Years of Courtly Splendor & Miniature Synthesis",
    tagline: "A breathtaking confluence of Persian precision, Indian lyricism, and imperial allegory.",
    summary:
      "The imperial court workshops (Karkhanas) blended Persian miniaturist calligraphic delicacy with Indian color saturation and European perspective, yielding timeless allegorical masterpieces.",
    historicalContext:
      "Founded by Babur and elevated to cosmopolitan greatness by Akbar, Jahangir, and Shah Jahan, the Mughal Empire oversaw an extraordinary patronage of architecture (Taj Mahal, Fatehpur Sikri) and visual storytelling. Hundreds of Persian, Hindu, and Muslim artists collaborated side-by-side in the royal ateliers under master painters like Mir Sayyid Ali, Abd al-Samad, Basawan, and Abu'l Hasan, executing illuminated manuscripts of epics like the Hamzanama, Akbarnama, and Padshahnama.",
    artisticHallmarks: [
      "Opaque watercolor (gouache) and burnished gold leaf on layered wasli paper",
      "Single-hair squirrel brushes rendering microscopic realism in textiles, flora, and eyes",
      "Synthesis of Persian flat decorative space with European aerial depth and haloes",
      "Intimate psychological royal portraits, allegorical dream scenes, and natural history studies",
    ],
    keyDynasties: ["Mughal Dynasty (Akbar, Jahangir, Shah Jahan)"],
    primaryArtifactId: "mughal-miniature",
    themeColor: "#1B4332", // Imperial Emerald Green
    accentColor: "#F4D06F",
  },
  {
    id: "colonial-modern",
    order: 7,
    name: "Colonial & Modern Transition",
    sanskritOrHindiName: "आधुनिक भारतीय कला (Adhunik Kala)",
    era: "c. 1850 CE – Present",
    startYear: 1850,
    endYear: 2025,
    duration: "175+ Years of Awakening & Modern Reinvention",
    tagline: "From royal court patronage to national modernism, folk revival, and the global canvas.",
    summary:
      "A transformative era where Raja Ravi Varma democratized classical Indian mythology through oil and oleography, paving the way for the Bengal School revival and 20th-century modernist masters.",
    historicalContext:
      "Under British rule and the rise of academic art colleges in Calcutta and Bombay, Indian artists renegotiated their visual identity. Raja Ravi Varma of Travancore masterfully adapted Western academic realism to depict Sanskrit epic heroines. He then established the Lonavala printing press, making sacred and classical art accessible to every Indian home. Later, Abanindranath Tagore, Amrita Sher-Gil, Jamini Roy, and the Progressive Artists' Group (Husain, Raza, Souza) forged an authentic, diverse Indian modernism.",
    artisticHallmarks: [
      "Western academic oil on canvas fused with classical Indian mythology (Raja Ravi Varma)",
      "Mass oleograph prints creating a shared national visual culture across millions of homes",
      "Bengal School wash technique reviving Ajanta murals and Mughal-Pahari miniatures",
      "Modernist exploration of folk idioms (Jamini Roy) and rural human condition (Amrita Sher-Gil)",
    ],
    keyDynasties: ["Travancore Royal Court", "Bengal School of Art", "Progressive Artists' Group"],
    primaryArtifactId: "raja-ravi-varma",
    themeColor: "#7B1E34", // Royal Crimson
    accentColor: "#FFC300",
  },
];
