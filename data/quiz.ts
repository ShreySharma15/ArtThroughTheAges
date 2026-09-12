import { QuizQuestion, QuizResultRating } from "@/types/quiz";

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    periodId: "indus-valley",
    periodName: "Indus Valley Civilization",
    era: "c. 2500 – 1900 BCE",
    question: "What ancient casting technique was used to create the diminutive 'Dancing Girl of Mohenjo-daro' over 4,200 years ago?",
    options: [
      { id: "a", text: "Repoussé hammering", isCorrect: false },
      { id: "b", text: "Lost-wax casting (cire perdue)", isCorrect: true },
      { id: "c", text: "Direct stone chiseling", isCorrect: false },
      { id: "d", text: "Sand-mould stamping", isCorrect: false },
    ],
    explanation:
      "Correct! The Dancing Girl was cast using the lost-wax method (known in Sanskrit as Madhuchehishtavidhana). A beeswax model was sculpted, coated in clay, fired to drain the molten wax, and then filled with molten bronze. This proves Harappans had mastered complex metallurgy by the 3rd millennium BCE.",
    historicalContext: "Lost-wax casting remains an unbroken living metallurgical craft practiced in Bastar, Swamimalai, and Dokra artisan villages across India today.",
    relatedArtifactSlug: "dancing-girl",
  },
  {
    id: 2,
    periodId: "mauryan",
    periodName: "Mauryan Empire",
    era: "c. 322 – 185 BCE",
    question: "How many Asiatic lions are sculpted on the abacus of the Lion Capital of Ashoka at Sarnath?",
    options: [
      { id: "a", text: "Two lions", isCorrect: false },
      { id: "b", text: "Three lions", isCorrect: false },
      { id: "c", text: "Four lions", isCorrect: true },
      { id: "d", text: "Eight lions", isCorrect: false },
    ],
    explanation:
      "Correct! There are four Asiatic lions standing back-to-back, facing the four cardinal directions. In two-dimensional emblems, only three lions are visible from any single side, while the fourth remains hidden behind.",
    historicalContext: "Adopted as the National Emblem of India on January 26, 1950, when the Constitution came into effect.",
    relatedArtifactSlug: "lion-capital",
  },
  {
    id: 3,
    periodId: "gupta",
    periodName: "Gupta Classical Era",
    era: "c. 320 – 550 CE",
    question: "Which sacred gesture (Mudra) is depicted in the famous 5th-century Gupta Buddha sculpture excavated at Sarnath?",
    options: [
      { id: "a", text: "Bhumisparsha Mudra (Earth-touching)", isCorrect: false },
      { id: "b", text: "Dharmachakra Pravartana Mudra (Turning the Wheel of Law)", isCorrect: true },
      { id: "c", text: "Varada Mudra (Granting boons)", isCorrect: false },
      { id: "d", text: "Dhyana Mudra (Meditation)", isCorrect: false },
    ],
    explanation:
      "Correct! The Buddha's hands are held before the chest in the Dharmachakra Pravartana Mudra, commemorating his historic First Sermon in the Deer Park at Sarnath.",
    historicalContext: "The Gupta classical school at Sarnath became the stylistic benchmark for Buddhist statuary throughout Central, Southeast, and East Asia.",
    relatedArtifactSlug: "gupta-buddha",
  },
  {
    id: 4,
    periodId: "medieval-temple",
    periodName: "Early Medieval & Temple Art",
    era: "c. 600 – 1200 CE",
    question: "The Kandariya Mahadeva Temple at Khajuraho was built by which prominent medieval Indian ruling dynasty?",
    options: [
      { id: "a", text: "Chandela Rajputs", isCorrect: true },
      { id: "b", text: "Chola Dynasty", isCorrect: false },
      { id: "c", text: "Rashtrakutas", isCorrect: false },
      { id: "d", text: "Pala Dynasty", isCorrect: false },
    ],
    explanation:
      "Correct! King Vidyadhara of the Chandela dynasty built the Kandariya Mahadeva Temple around 1025 CE to celebrate architectural magnificence and religious devotion in Bundelkhand.",
    historicalContext: "The temple's soaring Nagara Shikhara design resembles the Himalayan Mount Kailasa, abode of Lord Shiva.",
    relatedArtifactSlug: "khajuraho-sculpture",
  },
  {
    id: 5,
    periodId: "chola",
    periodName: "Imperial Chola Dynasty",
    era: "c. 850 – 1279 CE",
    question: "In the iconic Chola Nataraja bronze, what does the dwarf figure (Apasmara Purusha) crushed beneath Shiva's right foot symbolize?",
    options: [
      { id: "a", text: "Physical death", isCorrect: false },
      { id: "b", text: "Spiritual ignorance and delusion (Maya)", isCorrect: true },
      { id: "c", text: "Political enemies", isCorrect: false },
      { id: "d", text: "Drought and famine", isCorrect: false },
    ],
    explanation:
      "Correct! Apasmara represents spiritual forgetfulness, delusion, and ego. Shiva does not slay the dwarf, but immobilizes him underfoot—signifying that ignorance must be continually subdued so wisdom can prevail.",
    historicalContext: "Chola bronzes were made of 'Panchaloha' (five-metal alloy) and carried through temple towns as processional deities (Utsava Murtis).",
    relatedArtifactSlug: "chola-nataraja",
  },
  {
    id: 6,
    periodId: "mughal",
    periodName: "Mughal Imperial Atelier",
    era: "c. 1526 – 1857 CE",
    question: "What unique tool was famously used by Mughal miniature master painters like Abu'l Hasan to execute microscopic facial details?",
    options: [
      { id: "a", text: "Fine bronze stylus", isCorrect: false },
      { id: "b", text: "Single hair from a baby squirrel's throat", isCorrect: true },
      { id: "c", text: "Carved bamboo reed pen", isCorrect: false },
      { id: "d", text: "Peacock feather quill", isCorrect: false },
    ],
    explanation:
      "Correct! Royal Mughal miniaturists fashioned ultra-fine brushes using a single delicate hair plucked from the throat of a baby squirrel, bound to a pigeon quill, enabling them to paint individual beard hairs and textile threads under magnifying lenses.",
    historicalContext: "These painters used pigments extracted from crushed lapis lazuli, malachite, coral, and burnished 24-karat gold leaf.",
    relatedArtifactSlug: "mughal-miniature",
  },
  {
    id: 7,
    periodId: "colonial-modern",
    periodName: "Colonial & Modern Transition",
    era: "c. 1850 CE – Present",
    question: "Why was Raja Ravi Varma's establishment of the Lonavala Printing Press in 1894 historically groundbreaking for Indian culture?",
    options: [
      { id: "a", text: "It produced the first Indian newspaper", isCorrect: false },
      { id: "b", text: "It democratized sacred art by printing affordable oleographs for everyday homes", isCorrect: true },
      { id: "c", text: "It was India's first railway printing station", isCorrect: false },
      { id: "d", text: "It printed British colonial currency", isCorrect: false },
    ],
    explanation:
      "Correct! By printing hundreds of thousands of full-color oleographs of Hindu deities and epic heroines, Ravi Varma made sacred art accessible to millions of common households across regional and linguistic boundaries, laying the bedrock of modern Indian visual culture.",
    historicalContext: "Dadasaheb Phalke, known as the 'Father of Indian Cinema', worked in Ravi Varma's printing press before creating India's first feature film in 1913.",
    relatedArtifactSlug: "raja-ravi-varma",
  },
];

export const quizRatings: QuizResultRating[] = [
  {
    title: "Grand Curator of Indian Art",
    subtitle: "Flawless Historical Mastery",
    badge: "विद्वान् (Vidwan)",
    minScore: 7,
    maxScore: 7,
    evaluation:
      "Astounding! You have demonstrated comprehensive mastery across 5,000 years of Indian art history, metallurgy, iconography, and dynastic heritage.",
  },
  {
    title: "Senior Archaeological Connoisseur",
    subtitle: "Exceptional Scholarly Insight",
    badge: "कला पारखी (Kala Parakhi)",
    minScore: 5,
    maxScore: 6,
    evaluation:
      "Remarkable scholarship! You possess a deep, nuanced understanding of ancient Indian bronzes, classical stone sculptures, and imperial ateliers.",
  },
  {
    title: "Cultural Heritage Explorer",
    subtitle: "Keen Eye for Antiquity",
    badge: "जिज्ञासु (Jijnasu)",
    minScore: 3,
    maxScore: 4,
    evaluation:
      "Well done! You have grasped the essential chronological milestones and visual symbolism of India's artistic legacy.",
  },
  {
    title: "Apprentice of the Archives",
    subtitle: "The Journey Has Begun",
    badge: "आरम्भिक (Aarambhik)",
    minScore: 0,
    maxScore: 2,
    evaluation:
      "Every grand journey through 5,000 years begins with curiosity. We invite you to re-explore the interactive timeline and discover the stories etched in stone and bronze.",
  },
];
