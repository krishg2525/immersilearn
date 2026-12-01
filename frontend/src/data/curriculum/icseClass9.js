/**
 * ICSE Class 9 Biology Curriculum
 *
 * Subject: Biology (Science Paper 3)
 * Standard: CISCE Prescribed Syllabus (Selina Concise / Candid Biology Class 9)
 */

export const icseClass9Curriculum = {
  board: "CBSE",
  grade: "Class 9",
  subject: "Biology",
  courses: [
    {
      id: "icse-9-basic-biology",
      title: "Basic Biology: Cell Architecture & Tissues",
      subject: "Biology",
      grade: "Class 9",
      board: "CBSE",
      difficulty: "Intermediate",
      duration: "7 hours",
      instructor: "Dr. Rajesh Sharma",
      description: "In-depth study of cell ultrastructure, organelles, chromosome components, protoplasm, and detailed histology of plant and animal tissues aligned with CBSE standards.",
      thumbnail: null,
      totalLessons: 5,
      completedLessons: 0,
      progress: 0,
      enrolled: false,
      isAvailable: true,
      hasAR: true,
      hasVR: true,
      tags: ["CBSE", "Class 9", "Cell Biology", "Histology", "Cell Theme 1"],
      objectives: [
        "Master optical microscope parts and calculate magnification formulas",
        "Detail ultrastructure of organelles including centrosome, plastids, and dictyosomes",
        "Distinguish between parenchyma, collenchyma, sclerenchyma, and glandular epithelium",
      ],
      chapters: [
        {
          id: "icse-9-ch-cell",
          chapterNumber: 2,
          title: "Chapter 2: Cell: The Unit of Life",
          selinaRef: "Selina Concise Biology Chapter 2",
          description: "Structure of plant and animal cells, protoplasm, organelles, and non-living inclusions.",
          topics: [
            {
              id: "icse-9-top-organelles",
              title: "Cell Ultrastructure & Cytoplasmic Inclusions",
              lessons: [
                {
                  id: "icse-9-cell-anatomy",
                  courseId: "icse-9-basic-biology",
                  chapterId: "icse-9-ch-cell",
                  topicId: "icse-9-top-organelles",
                  title: "Protoplasm, Organelles & Plant vs Animal Distinctions",
                  duration: "45 min",
                  type: "3d-lesson",
                  status: "not-started",
                  modelId: "animal-cell",
                  order: 1,
                  objectives: [
                    "Compare plant and animal cells across 8 morphological criteria",
                    "Identify role of centrosome/centrioles in aster formation during animal mitosis",
                    "Distinguish living protoplasm from non-living ergastic cell inclusions",
                  ],
                  keyPoints: [
                    "Plant cells possess a cellulose cell wall, large central sap vacuole, and plastids.",
                    "Animal cells possess centrosomes with centrioles for spindle formation and smaller scattered vacuoles.",
                    "Protoplasm includes both the cytoplasm and nucleoplasm enclosed by the cell membrane.",
                  ],
                  theory: {
                    summary: "The cell is the basic structural and functional unit of living organisms. Plant and animal cells exhibit evolutionary specializations in their outer boundaries, vacuolar volumes, and mitotic apparatus.",
                    sections: [
                      {
                        id: "sec-protoplasm-organelles",
                        title: "1. Protoplasmic Composition & Organelles",
                        content: "Protoplasm is the living matter of the cell, composed of ~75-85% water, proteins, lipids, carbohydrates, and inorganic electrolytes. Organelles include: Nucleus (governs protein synthesis and heredity via chromosomes), Mitochondria (cellular respiration and ATP production), Endoplasmic Reticulum (intracellular transport and lipid/protein synthesis), Golgi bodies/Dictyosomes (packaging and secretion), Centrosome (present only in animal cells, containing two centrioles that organize aster rays during cell division), and Plastids (exclusive to plant cells: Chloroplasts, Chromoplasts, and Leucoplasts).",
                        keyPoints: [
                          "Centrosome: Animal organelle initiating aster rays during mitosis",
                          "Dictyosome: Unconnected Golgi stacks in plant cells",
                          "Plastids: Chloroplasts (green), Chromoplasts (pigments), Leucoplasts (starch)",
                        ],
                        callout: "CBSE Key Point: Centrosomes are absent in higher plant cells; plant spindle fibers form without centrioles (anastral mitosis).",
                      },
                      {
                        id: "sec-plant-vs-animal",
                        title: "2. Plant vs Animal Cell Contrast Table",
                        content: "Plant cells: Rigid non-living cellulose cell wall present, plastids present, prominent central sap vacuole with tonoplast, centrosome absent, cytoplasm pushed to peripheral primordial utricle. Animal cells: Cell wall absent (bounded only by thin plasma membrane), plastids absent, vacuoles small and temporary, centrosome with centrioles present, cytoplasm dense throughout.",
                        keyPoints: [
                          "Tonoplast: Semipermeable membrane bounding the central plant vacuole",
                          "Centrioles: Cylindrical microtubule triplets arranged in 9+0 pattern",
                        ],
                      },
                    ],
                    keyTerms: [
                      { term: "Tonoplast", definition: "The semi-permeable limiting membrane enclosing the large central sap vacuole in plant cells." },
                      { term: "Centrosome", definition: "An organelle situated near the nucleus in animal cells containing two centrioles that organize mitotic spindle poles." },
                      { term: "Primordial Utricle", definition: "The peripheral layer of cytoplasm lining the plant cell wall when displaced by an expanding central vacuole." },
                    ],
                    diagrams: [
                      {
                        id: "diag-plant-animal-cell",
                        title: "Comparative Plant vs Animal Cell Anatomy",
                        description: "Side-by-side ultrastructural diagram highlighting cell wall, plastids, vacuole, and centrosome distinctions.",
                        caption: "Figure: Structural comparison of eukaryotic plant and animal cells.",
                      },
                    ],
                    revisionNotes: [
                      "Robert Brown discovered the cell nucleus in orchid root cells in 1831.",
                      "Non-living cytoplasmic inclusions (ergastic substances) include starch grains, glycogen droplets, and calcium oxalate crystals (raphides).",
                    ],
                  },
                },
                {
                  id: "icse-9-microscope-optics",
                  courseId: "icse-9-basic-biology",
                  chapterId: "icse-9-ch-cell",
                  topicId: "icse-9-top-organelles",
                  title: "Optical Microscope Components & Magnification",
                  duration: "40 min",
                  type: "lesson",
                  status: "not-started",
                  modelId: null,
                  order: 2,
                  objectives: [
                    "Identify mechanical and optical components of a compound light microscope",
                    "Calculate total microscopic magnification (Eyepiece power x Objective power)",
                  ],
                  keyPoints: [
                    "A compound light microscope utilizes two lens systems: ocular eyepiece and objective lens.",
                    "Total magnification = Magnifying power of ocular lens x Magnifying power of objective lens.",
                    "Condenser and iris diaphragm regulate illumination intensity hitting the specimen slide.",
                  ],
                  theory: {
                    summary: "The compound light microscope is an indispensable tool in cytology. Light passes through a condenser, transilluminates the mounted specimen on a mechanical stage, and is magnified successively by objective and ocular lenses.",
                    sections: [
                      {
                        id: "sec-microscope-parts",
                        title: "1. Components of Compound Microscope",
                        content: "Mechanical parts: Base (foot), pillar, limb (arm), body tube, revolving nosepiece, coarse adjustment knob (rapid focusing), fine adjustment knob (sharp high-power focusing), and stage with clips. Optical parts: Concave/plane mirror (reflects light into condenser), iris diaphragm (aperture control), condenser (converges light rays onto specimen), objective lenses (10x low power, 40x/45x high power), and ocular eyepiece (10x or 15x). Total magnification: 10x eyepiece x 40x objective = 400x magnification.",
                        keyPoints: [
                          "Coarse adjustment for low power; fine adjustment for high power focusing",
                          "Total Magnification = Eyepiece lens power x Objective lens power",
                        ],
                      },
                    ],
                    keyTerms: [
                      { term: "Resolving Power", definition: "The ability of an optical microscope to distinguish two closely spaced points as separate entities." },
                    ],
                    diagrams: [],
                    revisionNotes: [
                      "Never use coarse adjustment when focusing under high-power objective to prevent crushing the coverslip.",
                    ],
                  },
                },
              ],
            },
          ],
        },
        {
          id: "icse-9-ch-tissues",
          chapterNumber: 3,
          title: "Chapter 3: Tissues: Plant & Animal Tissues",
          selinaRef: "Selina Concise Biology Chapter 3",
          description: "Histology of meristematic, protective, ground, and vascular plant tissues, and animal epithelial, connective, muscular, and nervous tissues.",
          topics: [
            {
              id: "icse-9-top-tissue-histology",
              title: "Plant & Animal Histology",
              lessons: [
                {
                  id: "icse-9-plant-histology",
                  courseId: "icse-9-basic-biology",
                  chapterId: "icse-9-ch-tissues",
                  topicId: "icse-9-top-tissue-histology",
                  title: "Meristematic & Permanent Plant Tissues",
                  duration: "45 min",
                  type: "lesson",
                  status: "not-started",
                  modelId: null,
                  order: 3,
                  objectives: [
                    "Classify apical, lateral (cambium), and intercalary meristems",
                    "Differentiate parenchyma, collenchyma, and sclerenchyma",
                    "Analyze complex vascular conducting elements: xylem vessels/tracheids and phloem sieve tubes",
                  ],
                  keyPoints: [
                    "Meristematic cells divide actively; cells are compactly arranged with dense protoplasm and thin cellulose walls.",
                    "Collenchyma has localized angular pectin thickenings providing tensile elasticity to petioles.",
                    "Xylem vessels conduct water and mineral sap; Phloem sieve tubes translocate dissolved organic food.",
                  ],
                  theory: {
                    summary: "Plant histology encompasses dividing meristematic tissues responsible for growth and mature differentiated permanent tissues specialized for protection, support, storage, and vascular transport.",
                    sections: [
                      {
                        id: "sec-plant-histology-types",
                        title: "1. Plant Tissue Classification",
                        content: "Plant tissues divide into Meristems (apical at shoot/root apices causing length increase, lateral cambium causing girth thickening, and intercalary at leaf/node bases) and Permanent tissues. Simple permanent tissues: Parenchyma (isodiametric, living, thin walls, food storage), Collenchyma (living, corners thickened with pectin/cellulose, mechanical elasticity), and Sclerenchyma (dead, lignified walls, fibers and stone cells). Complex vascular tissues: Xylem (tracheids and vessels with bordered pits for water transport) and Phloem (sieve tubes with companion cells for food translocation).",
                        keyPoints: [
                          "Parenchyma: Living, thin walls, storage",
                          "Collenchyma: Living, localized pectin thickenings, tensile elasticity",
                          "Sclerenchyma: Dead, lignified, rigid support",
                        ],
                      },
                    ],
                    keyTerms: [
                      { term: "Plasmodesmata", definition: "Microscopic cytoplasmic channels traversing plant cell walls to facilitate intercellular transport and signaling." },
                    ],
                    diagrams: [],
                    revisionNotes: [
                      "Xylem rings (annual rings) formed by springwood and autumnwood allow estimation of a tree's age (Dendrochronology).",
                    ],
                  },
                },
                {
                  id: "icse-9-animal-histology",
                  courseId: "icse-9-basic-biology",
                  chapterId: "icse-9-ch-tissues",
                  topicId: "icse-9-top-tissue-histology",
                  title: "Animal Tissues: Epithelial, Connective & Muscular",
                  duration: "45 min",
                  type: "lesson",
                  status: "not-started",
                  modelId: null,
                  order: 4,
                  objectives: [
                    "Classify epithelial linings: squamous, cuboidal, columnar, ciliated, and stratified",
                    "Analyze connective tissues: areolar, adipose, skeletal (cartilage and bone), and fluid (blood and lymph)",
                    "Differentiate voluntary striated, involuntary smooth, and cardiac muscle fibers",
                  ],
                  keyPoints: [
                    "Epithelial tissues rest on a non-cellular collagenous basement membrane.",
                    "Bone is a living vascular tissue containing Haversian canals and osteocytes in lacunae.",
                    "Cardiac muscle fibers branch, contract involuntarily, and possess intercalated communication discs.",
                  ],
                  theory: {
                    summary: "Animal tissues are organized into four basic types: Epithelium (protective boundaries and secretions), Connective (structural framework, matrix, and blood transport), Muscle (contractile locomotion), and Nerve (coordination).",
                    sections: [
                      {
                        id: "sec-connective-bone",
                        title: "1. Connective Tissue & Bone Matrix",
                        content: "Connective tissue consists of specialized cells scattered in an intercellular ground matrix. Loose areolar tissue anchors skin; Adipose stores lipid globules. Dense fibrous regular connective tissue forms Tendons (connects muscle to bone) and Ligaments (connects bone to bone). Cartilage has a flexible chondrin matrix with chondrocytes in lacunae. Bone has a rigid mineralized matrix of calcium phosphate (ossein), arranged in concentric lamellae around Haversian canals containing blood vessels and nerves.",
                        keyPoints: [
                          "Haversian canals: Microscopic longitudinal vascular channels in mammalian compact bone",
                          "Osteocytes: Mature bone cells situated inside matrix lacunae",
                        ],
                      },
                    ],
                    keyTerms: [
                      { term: "Haversian Canal", definition: "Microscopic longitudinal channels in compact mammalian bone conducting blood vessels and nerve fibers." },
                      { term: "Chondrocyte", definition: "Cartilage cell embedded in matrix lacunae responsible for chondrin synthesis." },
                    ],
                    diagrams: [],
                    revisionNotes: [
                      "Blood plasma constitutes ~55% of total blood volume and contains albumin, globulin, and fibrinogen proteins.",
                    ],
                  },
                },
                {
                  id: "icse-9-cell-quiz-lesson",
                  courseId: "icse-9-basic-biology",
                  chapterId: "icse-9-ch-tissues",
                  topicId: "icse-9-top-tissue-histology",
                  title: "ICSE Cell & Tissues: Diagnostic Examination",
                  duration: "25 min",
                  type: "quiz",
                  status: "not-started",
                  quizId: "icse-9-cell-quiz",
                  order: 5,
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "icse-9-plant-physiology",
      title: "Plant Physiology: Flower, Pollination & Respiration",
      subject: "Biology",
      grade: "Class 9",
      board: "CBSE",
      difficulty: "Intermediate",
      duration: "6 hours",
      instructor: "Dr. Meera Iyer",
      description: "Structure of flower whorls, contrivances favoring self and cross-pollination, double fertilization, seed structure, and aerobic vs anaerobic respiration in seeds.",
      thumbnail: null,
      totalLessons: 4,
      completedLessons: 0,
      progress: 0,
      enrolled: false,
      isAvailable: true,
      hasAR: false,
      hasVR: false,
      tags: ["CBSE", "Class 9", "Plant Physiology", "Botany", "Plant Biology"],
      objectives: [
        "Dissect a bisexual flower: Calyx, Corolla, Androecium, and Gynoecium whorls",
        "Examine floral adaptations for wind (anemophily), insect (entomophily), and water (hydrophily) pollination",
        "Demonstrate experimental proof of heat release and CO2 evolution during germinating seed respiration",
      ],
      chapters: [
        {
          id: "icse-9-ch-flower",
          chapterNumber: 4,
          title: "Chapter 4: The Flower & Pollination",
          selinaRef: "Selina Concise Biology Chapter 4 & 5",
          description: "Floral whorls, complete vs incomplete flowers, pollination contrivances, and double fertilization.",
          topics: [
            {
              id: "icse-9-top-flower-pollination",
              title: "Flower Anatomy & Pollination Adaptations",
              lessons: [
                {
                  id: "icse-9-flower-anatomy",
                  courseId: "icse-9-plant-physiology",
                  chapterId: "icse-9-ch-flower",
                  topicId: "icse-9-top-flower-pollination",
                  title: "Flower Whorls & Sexual Anatomy",
                  duration: "45 min",
                  type: "lesson",
                  status: "not-started",
                  modelId: null,
                  order: 1,
                  objectives: [
                    "Identify the 4 concentric floral whorls on the thalamus",
                    "Differentiate bisexual from unisexual flowers, and monoecious from dioecious plants",
                    "Classify cohesion of stamens: monadelphous, diadelphous, polyadelphous, and syngenesious",
                  ],
                  keyPoints: [
                    "A typical flower possesses 4 whorls: Calyx (sepals), Corolla (petals), Androecium (stamens), Gynoecium (carpels).",
                    "Non-essential whorls protect and attract pollinators; essential whorls participate directly in gamete production.",
                    "Monadelphous stamens unite into a single staminal tube (e.g. China rose); diadelphous unite into two bundles (e.g. Pea: 9+1).",
                  ],
                  theory: {
                    summary: "A flower is a modified reproductive shoot. The receptacle (thalamus) bears two non-essential accessory whorls (calyx and corolla) and two essential reproductive whorls (androecium and gynoecium).",
                    sections: [
                      {
                        id: "sec-flower-whorls",
                        title: "1. Floral Whorls & Stamen Cohesion",
                        content: "Calyx: Outermost whorl of green sepals that protects flower buds (gamosepalous if fused, polysepalous if free). Corolla: Whorl of petals (often scented or brightly colored) that attracts insect pollinators. Androecium: Male whorl composed of stamens; each stamen has a filament and anther with 4 pollen sacs. Gynoecium/Pistil: Female whorl composed of carpels; each carpel has a basal ovary, an elongated style, and a terminal receptive stigma.",
                        keyPoints: [
                          "Sepals protect bud; Petals attract insect vectors",
                          "Stamens produce pollen; Carpels house ovules",
                        ],
                      },
                    ],
                    keyTerms: [
                      { term: "Bract", definition: "A specialized leaf-like structure situated at the base of a flower stalk or pedicel (e.g. colored petaloid bracts in Bougainvillea)." },
                      { term: "Perianth", definition: "A non-differentiated floral envelope where sepals and petals are identical in shape and color, termed tepals." },
                    ],
                    diagrams: [],
                    revisionNotes: [
                      "Bisexual (hermaphrodite) flowers have both stamens and carpels; unisexual flowers have only one sex (staminate or pistillate).",
                    ],
                  },
                },
                {
                  id: "icse-9-pollination-contrivances",
                  courseId: "icse-9-plant-physiology",
                  chapterId: "icse-9-ch-flower",
                  topicId: "icse-9-top-flower-pollination",
                  title: "Pollination Contrivances & Double Fertilization",
                  duration: "45 min",
                  type: "lesson",
                  status: "not-started",
                  modelId: null,
                  order: 2,
                  objectives: [
                    "Contrast self-pollination (autogamy, geitonogamy) with cross-pollination (allogamy)",
                    "Explain floral contrivances favoring cross-pollination: Dichogamy, Herkogamy, Heterostyly, Self-sterility",
                    "Trace pollen tube siphonogamy and double fertilization events",
                  ],
                  keyPoints: [
                    "Anemophilous flowers have feathery stigmas and light smooth pollen; Entomophilous flowers have nectar, scent, and spiny pollen.",
                    "Dichogamy separates maturation times of anther and stigma (Protandry or Protogyny) to prevent self-pollination.",
                    "Double fertilization produces the 2n zygote (embryo) and 3n triploid endosperm.",
                  ],
                  theory: {
                    summary: "Pollination transfers pollen from anther to stigma. Cross-pollination promotes genetic variation through morphological and temporal contrivances, culminating in double fertilization inside the ovule.",
                    sections: [
                      {
                        id: "sec-cross-pollination",
                        title: "1. Contrivances Favoring Cross-Pollination",
                        content: "To enforce cross-pollination, angiosperms evolved: (1) Dichogamy: Differential maturation times—Protandry (anthers mature first, e.g. Salvia, Sunflower) and Protogyny (stigma matures first, e.g. Mirabilis, Peepal); (2) Herkogamy: Mechanical barriers preventing self-pollination (e.g. hooded stigma in Iris); (3) Heterostyly: Flowers have styles and stamens of different lengths (e.g. Primula); (4) Self-sterility: Pollen cannot germinate on its own stigma.",
                        keyPoints: [
                          "Protandry: Anther matures first; Protogyny: Stigma matures first",
                          "Entomophily: Insect pollination; Anemophily: Wind pollination",
                        ],
                      },
                    ],
                    keyTerms: [
                      { term: "Geitonogamy", definition: "Transfer of pollen from the anther of one flower to the stigma of another flower on the same plant (genetically self-pollination)." },
                      { term: "Protandry", definition: "A floral condition where anthers mature and shed pollen before the stigma of the same flower becomes receptive." },
                    ],
                    diagrams: [],
                    revisionNotes: [
                      "The lever mechanism in Salvia flowers dusts pollen onto the hairy backs of foraging bees.",
                    ],
                  },
                },
                {
                  id: "icse-9-respiration-plants",
                  courseId: "icse-9-plant-physiology",
                  chapterId: "icse-9-ch-flower",
                  topicId: "icse-9-top-flower-pollination",
                  title: "Respiration in Germinating Seeds & Experiments",
                  duration: "40 min",
                  type: "lesson",
                  status: "not-started",
                  modelId: null,
                  order: 3,
                  objectives: [
                    "Differentiate aerobic oxidation from anaerobic fermentation in plant tissues",
                    "Analyze laboratory demonstrations showing CO2 release, O2 uptake, and heat evolution during seed germination",
                  ],
                  keyPoints: [
                    "Germinating seeds respire intensely to fuel rapid cellular division and plumule/radicle elongation.",
                    "KOH solution absorbs CO2, creating vacuum pressure that draws colored water up in a manometer.",
                    "Germinating seeds release heat energy detectable in vacuum thermos flasks.",
                  ],
                  theory: {
                    summary: "Plant respiration occurs continuously in all living cells. Experiments using germinating pea or gram seeds prove that respiration consumes oxygen, releases carbon dioxide, and generates heat energy.",
                    sections: [
                      {
                        id: "sec-respiration-experiments",
                        title: "1. Classic Demonstrations of Plant Respiration",
                        content: "Experiment 1: Demonstrating CO2 evolution. Germinating seeds in a conical flask pass evolved gas into lime water, turning it milky (calcium carbonate precipitation). A test tube of KOH inside the flask absorbs CO2. Experiment 2: Demonstrating heat production. Moist germinating seeds placed in a vacuum thermos flask produce a measurable temperature increase compared to formalin-boiled dead control seeds.",
                        keyPoints: [
                          "KOH absorbs CO2 to create partial vacuum",
                          "Boiled seeds treated with antiseptic (formalin) prevent bacterial decay heat artifacts",
                        ],
                      },
                    ],
                    keyTerms: [
                      { term: "Respiratory Quotient (RQ)", definition: "The ratio of the volume of carbon dioxide evolved to the volume of oxygen consumed during respiration (RQ = 1.0 for carbohydrates)." },
                    ],
                    diagrams: [],
                    revisionNotes: [
                      "Anaerobic respiration in germinating seeds under submerged water conditions produces ethanol and CO2 with low ATP yield.",
                    ],
                  },
                },
                {
                  id: "icse-9-plant-phys-quiz-lesson",
                  courseId: "icse-9-plant-physiology",
                  chapterId: "icse-9-ch-flower",
                  topicId: "icse-9-top-flower-pollination",
                  title: "ICSE Plant Physiology: Diagnostic Examination",
                  duration: "25 min",
                  type: "quiz",
                  status: "not-started",
                  quizId: "icse-9-plant-phys-quiz",
                  order: 4,
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "icse-9-human-anatomy",
      title: "Human Anatomy: Nutrition, Teeth & Skeletal Framework",
      subject: "Biology",
      grade: "Class 9",
      board: "CBSE",
      difficulty: "Intermediate",
      duration: "6.5 hours",
      instructor: "Dr. Ananya Sharma",
      description: "Detailed dental formula, tooth structure (enamel, dentine, pulp cavity), alimentary canal histology, digestive enzymes, hepatic portal system, and 3D human skeletal framework.",
      thumbnail: null,
      totalLessons: 5,
      completedLessons: 0,
      progress: 0,
      enrolled: false,
      isAvailable: true,
      hasAR: true,
      hasVR: false,
      tags: ["CBSE", "Class 9", "Human Physiology", "Digestion", "Dentition", "Skeleton", "Human Anatomy"],
      objectives: [
        "Inspect the 3D human skeletal framework: axial skull/spine and appendicular girdles/limbs",
        "Calculate human milk and permanent dental formulas and detail tooth histology",
        "Trace chemical digestion by gastric, pancreatic, and intestinal enzymes",
      ],
      chapters: [
        {
          id: "icse-9-ch-locomotion",
          chapterNumber: 7,
          title: "Chapter 7: Skeletal System & Locomotion",
          selinaRef: "Selina Concise Biology Chapter 7",
          description: "Axial skeleton (skull, vertebral column, ribcage) and appendicular skeleton (pectoral, pelvic girdles, limbs) and joints.",
          topics: [
            {
              id: "icse-9-top-skeleton",
              title: "Skeletal Framework & Articulations",
              lessons: [
                {
                  id: "icse-9-skeleton-3d",
                  courseId: "icse-9-human-anatomy",
                  chapterId: "icse-9-ch-locomotion",
                  topicId: "icse-9-top-skeleton",
                  title: "Human Skeleton & Bony Framework in 3D",
                  duration: "50 min",
                  type: "3d-lesson",
                  status: "not-started",
                  modelId: "human-skeleton",
                  quizId: "icse-9-skeleton-quick-quiz",
                  order: 1,
                  objectives: [
                    "Inspect axial and appendicular skeletal framework in 3D space",
                    "Identify the 206 bones in the adult human body including cranium, spine, and thoracic cage",
                    "Classify synovial joints: ball-and-socket, hinge, pivot, and gliding joints",
                  ],
                  keyPoints: [
                    "Adult human skeleton contains 206 bones: 80 axial bones and 126 appendicular bones.",
                    "Cranium has 8 interlocking flat bones joined by immovable sutures; facial skeleton has 14 bones.",
                    "Synovial joints contain synovial fluid providing frictionless lubrication between articular cartilage.",
                  ],
                  theory: {
                    summary: "The human skeleton provides an internal bony framework that supports soft tissues, protects delicate visceral organs, facilitates locomotion through joint articulation, and manufactures blood cells in red bone marrow.",
                    sections: [
                      {
                        id: "sec-axial-skeleton",
                        title: "1. Axial Skeleton: Skull, Spine & Ribcage",
                        content: "Axial skeleton (80 bones): (1) Skull: 8 cranial bones (Frontal, 2 Parietals, 2 Temporals, Occipital, Sphenoid, Ethmoid) protecting the brain, and 14 facial bones with the mandible being the only movable bone; (2) Vertebral column: 26 bones (7 cervical, 12 thoracic, 5 lumbar, 1 sacrum [5 fused], 1 coccyx [4 fused]); (3) Ribcage: 12 pairs of ribs (1-7 True ribs attached directly to sternum, 8-10 False ribs attached to 7th costal cartilage, 11-12 Floating ribs unattached anteriorly).",
                        keyPoints: [
                          "Atlas (C1) and Axis (C2) vertebrae enable head nodding and rotation",
                          "True ribs: 1-7; False ribs: 8-10; Floating ribs: 11-12",
                        ],
                      },
                      {
                        id: "sec-appendicular-joints",
                        title: "2. Appendicular Skeleton & Synovial Joints",
                        content: "Appendicular skeleton (126 bones): Pectoral girdle (Clavicle collarbone and Scapula shoulder blade), Upper limbs (Humerus, Radius, Ulna, Carpals, Metacarpals, Phalanges), Pelvic girdle (Hip bones: Ilium, Ischium, Pubis), Lower limbs (Femur thigh bone—longest and strongest, Patella kneecap, Tibia, Fibula, Tarsals, Metatarsals, Phalanges). Synovial joints: Ball and socket (shoulder, hip—movement in all planes), Hinge (elbow, knee—movement in single plane), Pivot (atlas/axis and radioulnar—rotation), Gliding (wrist carpals).",
                        keyPoints: [
                          "Femur is the longest and heaviest bone in the body",
                          "Synovial capsule secretes synovial fluid to prevent articular friction",
                        ],
                      },
                    ],
                    keyTerms: [
                      { term: "Synovial Fluid", definition: "A viscous lubricating fluid secreted by the synovial membrane into joint cavities to minimize articular friction." },
                      { term: "Ligament", definition: "A tough, flexible band of fibrous connective tissue that connects two bones across a joint." },
                    ],
                    diagrams: [
                      {
                        id: "diag-skeleton-3d",
                        title: "Adult Human Skeleton Organization",
                        description: "3D visual highlighting Skull, Vertebral Column, Thoracic Cage, Pectoral Girdle, and Pelvic Girdle.",
                        caption: "Figure: Axial and appendicular divisions of the human skeleton.",
                      },
                    ],
                    revisionNotes: [
                      "Stapes in the middle ear is the smallest bone in the human body (~3 mm).",
                      "Red bone marrow in cancellous bone produces erythrocytes and leukocytes (hematopoiesis).",
                    ],
                  },
                },
              ],
            },
          ],
        },
        {
          id: "icse-9-ch-digestion",
          chapterNumber: 8,
          title: "Chapter 8: Digestive System & Teeth",
          selinaRef: "Selina Concise Biology Chapter 8",
          description: "Human dentition, tooth histology, digestive enzymes, and hepatic portal system.",
          topics: [
            {
              id: "icse-9-top-teeth-digestion",
              title: "Dentition, Histology & Enzymatic Digestion",
              lessons: [
                {
                  id: "icse-9-teeth-anatomy",
                  courseId: "icse-9-human-anatomy",
                  chapterId: "icse-9-ch-digestion",
                  topicId: "icse-9-top-teeth-digestion",
                  title: "Human Dentition, Dental Formula & Tooth Anatomy",
                  duration: "45 min",
                  type: "lesson",
                  status: "not-started",
                  modelId: null,
                  order: 2,
                  objectives: [
                    "Formulate temporary milk (2102/2102 = 20) and permanent (2123/2123 = 32) dental formulas",
                    "Dissect longitudinal section of a human tooth: Enamel, Dentine, Cementum, and Pulp Cavity",
                    "Explain plaque formation, tooth decay, and fluoride enamel remineralization",
                  ],
                  keyPoints: [
                    "Human teeth are thecodont (embedded in sockets), heterodont (different types), and diphyodont (two sets).",
                    "Enamel is the hardest biological substance in the human body, composed of 96% mineralized calcium phosphate.",
                    "Pulp cavity contains blood capillaries, lymphatics, and sensory nerve endings.",
                  ],
                  theory: {
                    summary: "Mammalian dentition is specialized for mastication. A tooth comprises an exposed anatomical crown, neck, and embedded root. Enamel covers the crown, shielding the living dentine and sensitive neurovascular pulp cavity.",
                    sections: [
                      {
                        id: "sec-tooth-structure",
                        title: "1. Tooth Histology & Dental Formula",
                        content: "Types of teeth per jaw quadrant: Incisors (cutting/biting, chisel-shaped), Canines (tearing, pointed), Premolars (grinding, bicuspid), Molars (crushing, tricuspid/four-cusped). Dental formulas: Milk teeth = 2, 1, 0, 2 / 2, 1, 0, 2 = 20 teeth (molars and premolars absent); Permanent teeth = 2, 1, 2, 3 / 2, 1, 2, 3 = 32 teeth. Anatomy: Crown covered by non-living Enamel (hardest biological matrix). Below enamel is Dentine (bone-like living substance with microscopic dentinal tubules). Root is anchored into the jaw socket by Cementum and periodontal ligament. Central Pulp cavity carries blood vessels and trigeminal sensory nerve branches.",
                        keyPoints: [
                          "Dental formula: 2123/2123 = 32 permanent teeth",
                          "Enamel: Acellular, hardest body substance",
                          "Pulp cavity: Living connective tissue with nerves and blood vessels",
                        ],
                      },
                    ],
                    keyTerms: [
                      { term: "Diphyodont", definition: "A dentition pattern in mammals possessing two successive sets of teeth: deciduous milk teeth and permanent teeth." },
                      { term: "Cementum", definition: "A bone-like mineralized connective tissue covering the anatomical root of a tooth and anchoring it to periodontal fibers." },
                    ],
                    diagrams: [],
                    revisionNotes: [
                      "Wisdom teeth are the 3rd molars erupting between 17 and 25 years of age.",
                    ],
                  },
                },
                {
                  id: "icse-9-digestive-enzymes",
                  courseId: "icse-9-human-anatomy",
                  chapterId: "icse-9-ch-digestion",
                  topicId: "icse-9-top-teeth-digestion",
                  title: "Enzymatic Digestion & The Hepatic Portal System",
                  duration: "50 min",
                  type: "3d-lesson",
                  status: "not-started",
                  modelId: "digestive-system",
                  order: 3,
                  objectives: [
                    "Map substrate, enzyme, optimum pH, and end-products from mouth to ileum",
                    "Trace the Hepatic Portal Vein pathway carrying nutrients from intestines to liver",
                    "Summarize metabolic functions of the liver: glycogenesis, deamination, and bile synthesis",
                  ],
                  keyPoints: [
                    "Salivary amylase hydrolyzes cooked starch to maltose at pH 6.8.",
                    "Pepsin digests proteins to peptones at pH 1.5-2.0; Trypsin continues protein breakdown at alkaline pH 8.0.",
                    "Hepatic portal vein directs absorbed glucose and amino acids to liver sinusoids for processing before systemic release.",
                  ],
                  theory: {
                    summary: "Digestion is the enzymatic hydrolysis of insoluble macromolecules into absorbable micromolecules. The hepatic portal circulation channels absorbed nutrients to the liver for metabolic regulation, detoxification, and storage.",
                    sections: [
                      {
                        id: "sec-enzymes-action",
                        title: "1. Digestive Enzymes Through the Canal",
                        content: "Mouth: Salivary amylase converts starch to maltose. Stomach: Gastric juice contains HCl (kills pathogens, activates pepsinogen), Pepsin (proteins -> proteoses + peptones), and Rennin (curdles milk casein in infants). Duodenum: Bile (alkaline, bile salts emulsify fats). Pancreas secretes Pancreatic Amylase (starch -> maltose), Trypsin (proteins -> peptides), and Lipase (fats -> fatty acids + glycerol). Small intestine (Succus Entericus): Erepsin/Peptidases (peptides -> amino acids), Maltase, Sucrase, Lactase (disaccharides -> glucose/monosaccharides).",
                        keyPoints: [
                          "Pepsin operates in acidic pH; Trypsin in alkaline pH",
                          "Rennin converts soluble caseinogen into insoluble casein in infants",
                          "Villi lacteals absorb digested fatty acids and glycerol into lymph",
                        ],
                      },
                      {
                        id: "sec-hepatic-portal",
                        title: "2. The Hepatic Portal System",
                        content: "A portal system begins and ends in blood capillaries. The Hepatic Portal Vein collects venous blood laden with absorbed glucose and amino acids from the stomach, small intestine, and spleen, conveying it directly to the liver sinusoids. Liver hepatocytes perform: (1) Glycogenesis (converting excess glucose to glycogen via insulin), (2) Deamination (converting toxic ammonia from excess amino acids into urea for renal excretion), and (3) Detoxification of drugs and alcohol.",
                        keyPoints: [
                          "Hepatic portal vein: Connects digestive viscera to liver capillaries",
                          "Liver deaminates amino acids into urea and detoxifies blood",
                        ],
                      },
                    ],
                    keyTerms: [
                      { term: "Deamination", definition: "The liver process of removing the amino group from excess amino acids to form urea via the ornithine cycle." },
                      { term: "Succus Entericus", definition: "The alkaline digestive juice secreted by the crypts of Lieberkühn in the small intestinal mucosa." },
                    ],
                    diagrams: [],
                    revisionNotes: [
                      "Bile contains no digestive enzymes yet is indispensable for lipid digestion due to emulsification.",
                    ],
                  },
                },
                {
                  id: "icse-9-digestion-quiz-lesson",
                  courseId: "icse-9-human-anatomy",
                  chapterId: "icse-9-ch-digestion",
                  topicId: "icse-9-top-teeth-digestion",
                  title: "ICSE Anatomy & Digestion: Diagnostic Examination",
                  duration: "25 min",
                  type: "quiz",
                  status: "not-started",
                  quizId: "icse-9-digestion-quiz",
                  order: 4,
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "icse-9-hygiene-disease",
      title: "Health, Hygiene & Infectious Pathogens",
      subject: "Biology",
      grade: "Class 9",
      board: "CBSE",
      difficulty: "Beginner",
      duration: "4 hours",
      instructor: "Dr. Rajesh Sharma",
      description: "Bacterial, viral, protozoan diseases, vector-borne transmission, active vs passive immunity, vaccination schedules, and community sewage sanitation.",
      thumbnail: null,
      totalLessons: 3,
      completedLessons: 0,
      progress: 0,
      enrolled: false,
      isAvailable: true,
      hasAR: false,
      hasVR: false,
      tags: ["CBSE", "Class 9", "Immunity", "Hygiene", "Health & Disease"],
      objectives: [
        "Differentiate bacterial, viral, fungal, and protozoan infectious diseases by causal agents and vectors",
        "Distinguish between innate, acquired active, and acquired passive immunity",
        "Detail vaccination schedules: BCG, DPT, Polio, and MMR",
      ],
      chapters: [
        {
          id: "icse-9-ch-hygiene",
          chapterNumber: 9,
          title: "Chapter 9: Diseases, Immunity & Vaccination",
          selinaRef: "Selina Concise Biology Chapter 9 & 10",
          description: "Pathogens, insect vectors, immune defenses, antibodies, and sanitary immunization.",
          topics: [
            {
              id: "icse-9-top-disease-immunity",
              title: "Pathogens & Immunological Defenses",
              lessons: [
                {
                  id: "icse-9-pathogens-vectors",
                  courseId: "icse-9-hygiene-disease",
                  chapterId: "icse-9-ch-hygiene",
                  topicId: "icse-9-top-disease-immunity",
                  title: "Infectious Pathogens, Vectors & Transmission",
                  duration: "45 min",
                  type: "lesson",
                  status: "not-started",
                  modelId: null,
                  order: 1,
                  objectives: [
                    "Classify communicable diseases by causal agents: Bacteria, Viruses, Protozoa, and Fungi",
                    "Map transmission vectors: female Anopheles (Malaria), Aedes (Dengue), and Culex (Filariasis)",
                    "Differentiate endemic, epidemic, and pandemic health events",
                  ],
                  keyPoints: [
                    "Bacterial diseases include Tuberculosis, Cholera, Typhoid; Viral diseases include Influenza, Polio, Rabies.",
                    "Mosquito vectors transmit specific pathogens: Anopheles -> Plasmodium; Aedes -> Dengue virus; Culex -> Wuchereria.",
                    "Active hygiene and vector control break infectious transmission chains.",
                  ],
                  theory: {
                    summary: "Health is a state of complete physical, mental, and social well-being. Infectious diseases spread via pathogens and insect vectors. Understanding vector biology and pathogenic transmission routes enables effective community disease prevention.",
                    sections: [
                      {
                        id: "sec-pathogen-classes",
                        title: "1. Categories of Pathogens & Insect Vectors",
                        content: "Bacteria: Cholera (Vibrio cholerae via contaminated water), Typhoid (Salmonella typhi), Tuberculosis (Mycobacterium tuberculosis via airborne droplets). Viruses: Common cold (Rhinovirus), Polio, Rabies (Rhabdovirus via animal bites). Protozoa: Malaria (Plasmodium vivax transmitted by female Anopheles), Amoebic dysentery (Entamoeba histolytica). Fungi: Ringworm (Microsporum/Trichophyton affecting skin/keratin). Vectors: Aedes aegypti breeds in clean stagnant water and transmits Dengue; Houseflies act as mechanical vectors carrying enteric pathogens onto uncovered food.",
                        keyPoints: [
                          "Anopheles: Malaria; Aedes: Dengue; Culex: Elephantiasis",
                          "Housefly is a mechanical vector; Mosquito is a biological vector",
                        ],
                      },
                    ],
                    keyTerms: [
                      { term: "Vector", definition: "An organism (commonly an arthropod) that transmits disease pathogens from an infected reservoir to a susceptible host." },
                      { term: "Pathogen", definition: "A biological microscopic disease-producing agent such as a virus, bacterium, fungus, or protozoan." },
                    ],
                    diagrams: [],
                    revisionNotes: [
                      "Antiseptics are mild chemical agents applied safely to living skin (e.g. Dettol, iodine), whereas disinfectants are strong chemicals used on inanimate surfaces (e.g. phenol, lysol).",
                    ],
                  },
                },
                {
                  id: "icse-9-immunity-vaccines",
                  courseId: "icse-9-hygiene-disease",
                  chapterId: "icse-9-ch-hygiene",
                  topicId: "icse-9-top-disease-immunity",
                  title: "Immunity Mechanisms & Vaccines",
                  duration: "40 min",
                  type: "lesson",
                  status: "not-started",
                  modelId: null,
                  order: 2,
                  objectives: [
                    "Differentiate innate (inborn) immunity from acquired (adaptive) immunity",
                    "Distinguish active immunity (vaccines, natural infection) from passive immunity (antisera, maternal colostrum)",
                    "Explain vaccine compositions: attenuated pathogens, killed microbes, toxoids",
                  ],
                  keyPoints: [
                    "Active immunity stimulates the recipient's immune cells to produce antibodies and long-term memory cells.",
                    "Passive immunity provides immediate but temporary protection using preformed readymade antibodies.",
                    "Vaccines stimulate protective antibodies and memory B/T lymphocytes without causing active disease.",
                  ],
                  theory: {
                    summary: "The immune system recognizes and eliminates foreign antigens. Vaccines introduce weakened or killed pathogens, priming immunological memory for rapid response upon authentic infection.",
                    sections: [
                      {
                        id: "sec-immunity-types",
                        title: "1. Active vs Passive Immunity",
                        content: "Innate immunity: First line of defense (skin, tears with lysozyme, gastric HCl, phagocytic WBCs). Acquired immunity: (1) Active Acquired Immunity: Host produces their own antibodies in response to antigen exposure (Natural: recovering from measles; Artificial: BCG or MMR vaccination). Provides long-lasting protection with memory cells. (2) Passive Acquired Immunity: Preformed antibodies injected directly (Natural: IgG antibodies crossing placenta and IgA in maternal colostrum; Artificial: Anti-Tetanus Serum [ATS] or anti-venom). Immediate protection, but short-lived without memory cells.",
                        keyPoints: [
                          "Active: Slow onset, long-lasting, creates memory cells",
                          "Passive: Immediate protection, temporary, zero memory cells",
                        ],
                      },
                    ],
                    keyTerms: [
                      { term: "Antibody", definition: "A specialized protective immunoglobulin protein synthesized by B-lymphocytes in response to a foreign antigen." },
                      { term: "Toxoid", definition: "A chemically modified, non-toxic bacterial toxin that retains antigenic ability to stimulate antibody production (e.g. Tetanus toxoid)." },
                    ],
                    diagrams: [],
                    revisionNotes: [
                      "BCG vaccine protects against Tuberculosis; DPT triple vaccine protects against Diphtheria, Pertussis (whooping cough), and Tetanus.",
                    ],
                  },
                },
                {
                  id: "icse-9-health-quiz-lesson",
                  courseId: "icse-9-hygiene-disease",
                  chapterId: "icse-9-ch-hygiene",
                  topicId: "icse-9-top-disease-immunity",
                  title: "ICSE Health & Hygiene: Diagnostic Examination",
                  duration: "20 min",
                  type: "quiz",
                  status: "not-started",
                  quizId: "icse-9-health-quiz",
                  order: 3,
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
