/**
 * CBSE Class 9 Biology Curriculum
 *
 * Subject: Science (Biology Units)
 * Standard: NCERT Class 9 Science (Unit II: World of the Living)
 */

export const cbseClass9Curriculum = {
  board: "CBSE",
  grade: "Class 9",
  subject: "Biology",
  courses: [
    {
      id: "cbse-9-cell-tissue",
      title: "Cellular Basis of Life & Living Tissues",
      subject: "Biology",
      grade: "Class 9",
      board: "CBSE",
      difficulty: "Intermediate",
      duration: "8 hours",
      instructor: "Dr. Meera Iyer",
      description: "Discover the fundamental structural and functional unit of life. Explore prokaryotic vs eukaryotic cells, organelle architecture in 3D, and specialized plant/animal tissues.",
      thumbnail: null,
      totalLessons: 6,
      completedLessons: 0,
      progress: 0,
      enrolled: false,
      isAvailable: true,
      hasAR: true,
      hasVR: true,
      tags: ["CBSE", "Class 9", "Cell Biology", "Tissues", "NCERT Unit II"],
      objectives: [
        "Explain why the cell is the fundamental unit of life",
        "Differentiate between prokaryotic and eukaryotic cellular structures",
        "Explore mitochondria, chloroplasts, and nucleus in 3D space",
        "Classify plant (meristematic, permanent) and animal (epithelial, connective, muscular, nervous) tissues",
      ],
      chapters: [
        {
          id: "cbse-9-ch-cell",
          chapterNumber: 5,
          title: "Chapter 5: The Fundamental Unit of Life",
          ncertRef: "NCERT Class 9 Science Chapter 5",
          description: "Cell structure, plasma membrane, cell wall, nucleus, cytoplasm, and cell organelles.",
          topics: [
            {
              id: "cbse-9-top-cell-struct",
              title: "Cell Structure & Membrane Transport",
              lessons: [
                {
                  id: "cbse-9-cell-intro",
                  courseId: "cbse-9-cell-tissue",
                  chapterId: "cbse-9-ch-cell",
                  topicId: "cbse-9-top-cell-struct",
                  title: "Discovery of Cells & The Plasma Membrane",
                  duration: "40 min",
                  type: "3d-lesson",
                  status: "not-started",
                  modelId: "plant-cell",
                  quizId: "cbse-9-cell-intro-quick-quiz",
                  order: 1,
                  objectives: [
                    "Trace the historical milestones in cell discovery from Robert Hooke to Rudolf Virchow",
                    "Analyze the selectively permeable nature of the phospholipid bilayer",
                    "Differentiate between hypotonic, isotonic, and hypertonic osmotic conditions",
                  ],
                  keyPoints: [
                    "Robert Hooke first observed cork compartments in 1665 using a primitive microscope.",
                    "The cell membrane is selectively permeable, composed of a dynamic lipid bilayer and intrinsic proteins.",
                    "Osmosis is the spontaneous net movement of water solvent across a semi-permeable membrane.",
                  ],
                  theory: {
                    summary: "The cell is the structural and functional unit of all known living organisms. The plasma membrane acts as a selective gatekeeper controlling the internal chemical environment through diffusion, osmosis, and active transport.",
                    sections: [
                      {
                        id: "sec-discovery",
                        title: "1. Historical Milestones in Cytology",
                        content: "Robert Hooke examined thin slices of bottle cork in 1665 and observed honeycomb-like dead compartments which he termed 'cells'. In 1674, Antonie van Leeuwenhoek observed free-living microorganisms in pond water. In 1831, Robert Brown discovered the cell nucleus. Schleiden (1838) and Schwann (1839) formulated the Cell Theory, stating all plants and animals are composed of cells. Rudolf Virchow (1855) completed the theory with the dictum 'Omnis cellula-e cellula' (all cells arise from pre-existing cells).",
                        keyPoints: [
                          "Hooke (1665): First cell observation in cork",
                          "Leeuwenhoek (1674): First living cells in pond water",
                          "Virchow (1855): Cell lineage principle",
                        ],
                        callout: "Exam Tip: Memorize the scientists and their years; CBSE frequently asks matching questions on cytology pioneers.",
                      },
                      {
                        id: "sec-membrane-osmosis",
                        title: "2. Plasma Membrane & Osmotic Dynamics",
                        content: "The plasma membrane is an ultra-thin, flexible barrier composed of phospholipids and globular proteins. It allows selective entry and exit of substances. When an animal or plant cell is placed in an aqueous environment, water moves along its concentration gradient: In a Hypotonic solution, water enters via endosmosis, causing animal cells to burst (lysis) while plant cells become turgid; in an Isotonic solution, dynamic equilibrium exists; in a Hypertonic solution, exosmosis drains water, causing protoplasmic shrinkage away from the plant cell wall (plasmolysis).",
                        keyPoints: [
                          "Hypotonic: Net water influx -> Endosmosis -> Turgidity",
                          "Hypertonic: Net water efflux -> Exosmosis -> Plasmolysis",
                        ],
                      },
                    ],
                    keyTerms: [
                      { term: "Selective Permeability", definition: "A membrane property allowing only specific solute or solvent molecules to pass while preventing others." },
                      { term: "Plasmolysis", definition: "Shrinkage of cytoplasm and plasma membrane away from the cellulose cell wall in plant cells when placed in hypertonic media." },
                      { term: "Endosmosis", definition: "Inward diffusion of water molecules through a semi-permeable membrane into a cell placed in a hypotonic medium." },
                    ],
                    diagrams: [
                      {
                        id: "diag-osmosis",
                        title: "Plant Cell States in Different Solute Concentrations",
                        description: "Three comparative diagrams showing turgid cell (hypotonic), flaccid cell (isotonic), and plasmolysed cell with shrunken protoplast (hypertonic).",
                        caption: "Figure: Effects of osmotic pressure on plant cell morphology.",
                      },
                    ],
                    revisionNotes: [
                      "Cell wall is non-living, rigid, and completely permeable, composed of cellulose.",
                      "Diffusion requires no cellular ATP and moves molecules down concentration gradients.",
                      "Freshwater unicellular organisms like Amoeba use contractile vacuoles to manage excess osmotic water.",
                    ],
                  },
                },
                {
                  id: "cbse-9-cell-organelles",
                  courseId: "cbse-9-cell-tissue",
                  chapterId: "cbse-9-ch-cell",
                  topicId: "cbse-9-top-cell-struct",
                  title: "Organelles in 3D: Mitochondria, ER & Golgi",
                  duration: "55 min",
                  type: "3d-lesson",
                  status: "not-started",
                  modelId: "animal-cell",
                  quizId: "cbse-9-cell-organelles-quick-quiz",
                  order: 2,
                  objectives: [
                    "Inspect internal ultrastructure of eukaryotic organelles in 3D space",
                    "Understand ATP synthesis across mitochondrial inner cristae folds",
                    "Differentiate between rough and smooth endoplasmic reticulum functions",
                  ],
                  keyPoints: [
                    "Mitochondria are double-membraned powerhouses producing ATP through cellular respiration.",
                    "Rough ER is studded with ribosomes for protein synthesis; Smooth ER manufactures lipids and steroids.",
                    "Golgi apparatus modifies, sorts, and packages biochemical products into secretory vesicles.",
                  ],
                  theory: {
                    summary: "Membrane-bound organelles compartmentalize cellular biochemistry in eukaryotes. Mitochondria generate usable chemical energy (ATP), while the endomembrane network (ER, Golgi, Lysosomes) handles macromolecular synthesis, processing, and degradation.",
                    sections: [
                      {
                        id: "sec-mitochondria",
                        title: "1. Mitochondria: Powerhouses of the Cell",
                        content: "Mitochondria have two membranes: a porous outer membrane and an extensively folded inner membrane. The deep folds, called cristae, expand the surface area available for ATP-generating electron transport enzyme complexes. Mitochondria possess their own circular DNA and 70S ribosomes, making them semi-autonomous organelles capable of synthesizing some of their own proteins.",
                        keyPoints: [
                          "Cristae: Inner folds increasing surface area for ATP synthase",
                          "Semi-autonomous: Contains own mitochondrial DNA and ribosomes",
                        ],
                        callout: "CBSE Board Favorite: Why are mitochondria called semi-autonomous organelles? Because they contain their own genetic machinery (DNA and ribosomes) and divide by fission.",
                      },
                      {
                        id: "sec-er-golgi",
                        title: "2. Endoplasmic Reticulum & Golgi Complex",
                        content: "The Endoplasmic Reticulum (ER) forms an extensive intracellular tubular transit network. Rough ER (RER) has ribosomes attached to its outer surface and synthesizes secretory proteins. Smooth ER (SER) lacks ribosomes and synthesizes lipids, phospholipids, and steroid hormones; in vertebrate liver hepatocytes, SER enzymes detoxify drugs and metabolic poisons. The Golgi apparatus consists of stacks of flattened membrane sacs called cisternae, which receive proteins from the RER, modify them (e.g. glycosylation), and package them into secretory vesicles or lysosomes.",
                        keyPoints: [
                          "RER: Ribosome-coated -> Protein synthesis",
                          "SER: Lipid synthesis and hepatocyte drug detoxification",
                          "Golgi: Modifies, sorts, and packages secretory vesicles",
                        ],
                      },
                    ],
                    keyTerms: [
                      { term: "ATP (Adenosine Triphosphate)", definition: "The universal energy currency of living cells produced by mitochondrial respiration." },
                      { term: "Cristae", definition: "Infoldings of the mitochondrial inner membrane that house electron transport chains and ATP synthase." },
                      { term: "Lysosome", definition: "Membrane-bound organelle containing acid hydrolases for intracellular digestion and organelle turnover." },
                    ],
                    diagrams: [
                      {
                        id: "diag-mitochondrion",
                        title: "Ultrastructure of a Mitochondrion",
                        description: "Cut-section displaying smooth outer membrane, intermembrane space, convoluted inner cristae, mitochondrial matrix, circular DNA loop, and ribosomes.",
                        caption: "Figure: Longitudinal section of a mitochondrion highlighting cristae folds.",
                      },
                    ],
                    revisionNotes: [
                      "Lysosomes are manufactured by the concerted activity of ER and Golgi apparatus.",
                      "Ribosomes are non-membrane bound ribonucleoprotein complexes found in both prokaryotes and eukaryotes.",
                      "Plant cells contain plastids: Chloroplasts (photosynthesis), Chromoplasts (color), Leucoplasts (starch/lipid storage).",
                    ],
                  },
                },
                {
                  id: "cbse-9-cell-quiz",
                  courseId: "cbse-9-cell-tissue",
                  chapterId: "cbse-9-ch-cell",
                  topicId: "cbse-9-top-cell-struct",
                  title: "Fundamental Unit of Life: Mastery Assessment",
                  duration: "25 min",
                  type: "quiz",
                  status: "not-started",
                  quizId: "cbse-9-cell-quiz",
                  order: 3,
                },
              ],
            },
          ],
        },
        {
          id: "cbse-9-ch-tissues",
          chapterNumber: 6,
          title: "Chapter 6: Tissues: Plant & Animal Organization",
          ncertRef: "NCERT Class 9 Science Chapter 6",
          description: "Meristematic vs permanent plant tissues, and epithelial, connective, muscular, and nervous animal tissues.",
          topics: [
            {
              id: "cbse-9-top-plant-tissues",
              title: "Plant & Animal Tissue Differentiation",
              lessons: [
                {
                  id: "cbse-9-tissue-plants",
                  courseId: "cbse-9-cell-tissue",
                  chapterId: "cbse-9-ch-tissues",
                  topicId: "cbse-9-top-plant-tissues",
                  title: "Meristematic & Permanent Plant Tissues",
                  duration: "45 min",
                  type: "lesson",
                  status: "not-started",
                  modelId: null,
                  quizId: "cbse-9-plant-tissues-quick-quiz",
                  order: 4,
                  objectives: [
                    "Classify apical, intercalary, and lateral meristematic tissues",
                    "Differentiate parenchyma, collenchyma, and sclerenchyma by cell wall composition",
                    "Detail xylem and phloem complex vascular transport mechanisms",
                  ],
                  keyPoints: [
                    "Meristematic cells divide actively and lack vacuoles; permanent tissues are differentiated.",
                    "Parenchyma stores nutrients; Collenchyma provides flexibility; Sclerenchyma provides rigid dead mechanical support.",
                    "Xylem conducts water unidirectionally; Phloem translocates photosynthates bidirectionally.",
                  ],
                  theory: {
                    summary: "Plant tissues are categorized into dividing meristematic tissues and mature permanent tissues. Meristems drive primary and secondary growth, while simple and complex permanent tissues provide mechanical support and vascular transport.",
                    sections: [
                      {
                        id: "sec-meristems",
                        title: "1. Meristematic Tissues",
                        content: "Meristematic cells possess dense cytoplasm, thin cellulose walls, prominent nuclei, and lack large vacuoles. They are classified by position: (1) Apical meristem (tips of shoots and roots causing primary vertical elongation), (2) Intercalary meristem (base of leaves or internodes in grasses), and (3) Lateral meristem / Cambium (girth expansion).",
                        keyPoints: [
                          "Apical: Primary elongation",
                          "Lateral: Secondary stem/root thickening",
                          "Cells actively dividing with no intercellular spaces",
                        ],
                      },
                      {
                        id: "sec-permanent",
                        title: "2. Simple & Complex Permanent Tissues",
                        content: "Parenchyma cells are unspecialized, living, thin-walled, with large intercellular spaces for food storage (chlorenchyma has chloroplasts; aerenchyma has buoyant air cavities in aquatic plants). Collenchyma features localized pectin-cellulose thickenings at cell corners, giving tensile flexibility without breaking. Sclerenchyma consists of dead cells with uniformly lignified walls and narrow lumina (fibers and sclereids). Complex tissues include Xylem (tracheids, vessels, xylem parenchyma, xylem fibers) and Phloem (sieve tubes, companion cells, phloem parenchyma, phloem fibers).",
                        keyPoints: [
                          "Parenchyma: Living, thin walls, storage and photosynthesis",
                          "Collenchyma: Corner pectin thickening, flexible tensile support",
                          "Sclerenchyma: Lignified dead cells with thick walls",
                          "Xylem: Unidirectional water flow; Phloem: Bidirectional translocation",
                        ],
                      },
                    ],
                    keyTerms: [
                      { term: "Lignin", definition: "A complex organic polymer deposited in secondary cell walls of sclerenchyma and xylem, providing rigid mechanical strength." },
                      { term: "Aerenchyma", definition: "Specialized parenchyma containing large air cavities found in aquatic hydrophytes for buoyancy and gas exchange." },
                      { term: "Companion Cell", definition: "A specialized nucleated parenchyma cell associated with sieve tube elements in phloem, regulating translocation." },
                    ],
                    diagrams: [
                      {
                        id: "diag-plant-tissues",
                        title: "Transverse Section of Plant Stem Tissues",
                        description: "Diagram highlighting epidermis, collenchymatous hypodermis, parenchymatous cortex, endodermis, pericycle, and vascular bundles.",
                        caption: "Figure: Structural hierarchy of simple and complex plant tissues.",
                      },
                    ],
                    revisionNotes: [
                      "Husks of coconut are made of dead sclerenchymatous fibers.",
                      "Xylem parenchyma is the only living component of xylem tissue.",
                      "Phloem fibers (bast fibers) are the only dead component of phloem tissue.",
                    ],
                  },
                },
                {
                  id: "cbse-9-tissue-animals",
                  courseId: "cbse-9-cell-tissue",
                  chapterId: "cbse-9-ch-tissues",
                  topicId: "cbse-9-top-plant-tissues",
                  title: "Connective, Muscular & Nervous Tissues",
                  duration: "50 min",
                  type: "lesson",
                  status: "not-started",
                  modelId: null,
                  quizId: "cbse-9-animal-tissues-quick-quiz",
                  order: 5,
                  objectives: [
                    "Classify epithelial linings into squamous, cuboidal, columnar, and ciliated types",
                    "Differentiate skeletal (striated), smooth (visceral), and cardiac muscle fibers",
                    "Trace impulse conduction along a multipolar neuron (dendrite -> cyton -> axon -> synapse)",
                  ],
                  keyPoints: [
                    "Blood is a fluid connective tissue composed of liquid plasma and cellular elements.",
                    "Cardiac muscle is involuntary, branched, and uninucleated with rhythmic contraction.",
                    "Neurons transmit bioelectrical impulses via axons insulated by myelin sheaths.",
                  ],
                  theory: {
                    summary: "Animal tissues are specialized into four primary categories: Epithelial (covering and protection), Connective (binding and structural support), Muscular (movement and locomotion), and Nervous (impulse transmission and coordination).",
                    sections: [
                      {
                        id: "sec-epithelial-connective",
                        title: "1. Epithelial & Connective Tissues",
                        content: "Epithelial tissue forms protective cellular sheets resting on a basement membrane. Simple squamous epithelium lines alveoli and capillaries for rapid diffusion; cuboidal lines kidney tubules; ciliated columnar lines the respiratory tract to move mucus. Connective tissue binds organs: Areolar tissue repairs tissues beneath skin; Adipose stores subcutaneous fat; Tendons connect muscle to bone; Ligaments connect bone to bone; Bone matrix has calcium-phosphate salts; Blood is a fluid connective tissue with RBCs, WBCs, platelets, and liquid plasma.",
                        keyPoints: [
                          "Epithelial: Avascular cellular sheets on basement membrane",
                          "Tendon: Connects muscle to bone; Ligament: Bone to bone",
                          "Blood: Fluid connective tissue maintaining homeostasis",
                        ],
                      },
                      {
                        id: "sec-muscle-nerve",
                        title: "2. Muscular & Nervous Tissues",
                        content: "Muscular tissue has contractile actin and myosin proteins. Striated (skeletal) muscles are voluntary, multinucleated, and unbranched; Smooth (visceral) muscles are involuntary, spindle-shaped, and uninucleated; Cardiac muscles are involuntary, branched, uninucleated, with intercalated discs. Nervous tissue consists of neurons: dendrites receive incoming stimuli, the cyton (cell body) integrates signals, and the long axon conducts action potentials toward synaptic knobs.",
                        keyPoints: [
                          "Striated: Voluntary, cylindrical, multinucleated",
                          "Smooth: Involuntary, unstriated, spindle-shaped",
                          "Cardiac: Involuntary, branched, rhythmic, fatigue-resistant",
                          "Neuron: Cell body (cyton), dendrites, and myelinated axon",
                        ],
                      },
                    ],
                    keyTerms: [
                      { term: "Adipose Tissue", definition: "A connective tissue packed with fat-storing adipocytes that acts as an insulator and shock absorber beneath the skin." },
                      { term: "Intercalated Discs", definition: "Microscopic specialized gap junctions between cardiac muscle cells enabling synchronized electrical conduction." },
                      { term: "Myelin Sheath", definition: "A lipid-rich insulating sheath wrapping neuronal axons to accelerate impulse transmission velocity." },
                    ],
                    diagrams: [
                      {
                        id: "diag-neuron",
                        title: "Structure of a Multipolar Neuron",
                        description: "Diagram detailing cyton with nucleus and Nissl's granules, branching dendrites, elongated axon, Schwann cells, Nodes of Ranvier, and terminal arborizations.",
                        caption: "Figure: Anatomical structure of a mammalian motor neuron.",
                      },
                    ],
                    revisionNotes: [
                      "Cartilage matrix is composed of chondrin proteins and chondrocyte cells.",
                      "Erythrocytes (RBCs) lack nuclei in adult mammals to accommodate maximum hemoglobin.",
                      "Nerve cells are the longest cells in the human body, reaching up to 1 meter in length.",
                    ],
                  },
                },
                {
                  id: "cbse-9-tissue-quiz",
                  courseId: "cbse-9-cell-tissue",
                  chapterId: "cbse-9-ch-tissues",
                  topicId: "cbse-9-top-plant-tissues",
                  title: "Plant & Animal Tissues: Mastery Assessment",
                  duration: "25 min",
                  type: "quiz",
                  status: "not-started",
                  quizId: "cbse-9-tissue-quiz",
                  order: 6,
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "cbse-9-food-resources",
      title: "Improvement in Food Resources",
      subject: "Biology",
      grade: "Class 9",
      board: "CBSE",
      difficulty: "Beginner",
      duration: "4 hours",
      instructor: "Dr. Vikram Singh",
      description: "Sustainable agricultural practices, crop yield enhancement, crop protection management, and animal husbandry.",
      thumbnail: null,
      totalLessons: 4,
      completedLessons: 0,
      progress: 0,
      enrolled: false,
      isAvailable: true,
      hasAR: false,
      hasVR: false,
      tags: ["CBSE", "Class 9", "Agriculture", "Food Security", "NCERT Chapter 12"],
      objectives: [
        "Analyze macro and micronutrient requirements of crops and compare manures with fertilizers",
        "Understand organic farming, bio-fertilizers, and sustainable cropping patterns",
        "Explore cattle farming, poultry, and composite pisciculture management",
      ],
      chapters: [
        {
          id: "cbse-9-ch-food",
          chapterNumber: 12,
          title: "Chapter 12: Improvement in Food Resources",
          ncertRef: "NCERT Class 9 Science Chapter 12",
          description: "Crop yield improvement, nutrient management, cropping patterns, crop protection, and animal husbandry.",
          topics: [
            {
              id: "cbse-9-top-crop-production",
              title: "Agronomy & Nutrient Management",
              lessons: [
                {
                  id: "cbse-9-crop-nutrients",
                  courseId: "cbse-9-food-resources",
                  chapterId: "cbse-9-ch-food",
                  topicId: "cbse-9-top-crop-production",
                  title: "Crop Yield Improvement & Nutrient Management",
                  duration: "45 min",
                  type: "lesson",
                  status: "not-started",
                  modelId: null,
                  order: 1,
                  objectives: [
                    "Categorize 16 essential plant nutrients into air, water, macro, and micro soil nutrients",
                    "Contrast biological manure with commercial synthetic chemical fertilizers",
                    "Evaluate intercropping and crop rotation systems for soil fertility retention",
                  ],
                  keyPoints: [
                    "Plants require 16 essential nutrients: 6 macronutrients and 7 micronutrients derived from soil.",
                    "Manure adds organic matter and enhances soil water retention; fertilizers supply specific concentrated N-P-K salts.",
                    "Intercropping and crop rotation disrupt pest lifecycles and balance soil nutrient exhaustion.",
                  ],
                  theory: {
                    summary: "Food security demands sustainable enhancements in crop variety, crop production, and crop protection without degrading environmental ecosystems.",
                    sections: [
                      {
                        id: "sec-nutrients",
                        title: "1. Plant Nutrient Requirements & Soil Fertility",
                        content: "Nutrients are supplied to plants by air (Carbon, Oxygen), water (Hydrogen, Oxygen), and soil (13 mineral elements). Soil macronutrients (Nitrogen, Phosphorus, Potassium, Calcium, Magnesium, Sulfur) are needed in large amounts; micronutrients (Iron, Manganese, Boron, Zinc, Copper, Molybdenum, Chlorine) are required in trace amounts. Manure is prepared by decomposing animal excreta and plant waste (compost and vermicompost) and improves soil structure. Chemical fertilizers supply concentrated NPK but can cause water eutrophication and soil salinization if used excessively.",
                        keyPoints: [
                          "16 essential plant nutrients in total",
                          "Manure: High organic matter, improves soil texture",
                          "Fertilizer: High mineral NPK, risk of run-off pollution",
                        ],
                      },
                      {
                        id: "sec-cropping",
                        title: "2. Cropping Patterns & Weed Control",
                        content: "Mixed cropping is growing two or more crops simultaneously on the same piece of land (e.g. wheat + gram) to minimize risk against crop failure. Intercropping grows crops in alternating row patterns (e.g. soy + maize). Crop rotation grows different crops on a pre-planned schedule, alternating deep-rooted leguminous crops with cereals to naturally restore soil nitrogen through Rhizobium bacteria.",
                        keyPoints: [
                          "Intercropping: Fixed row ratio, reduces pest proliferation",
                          "Crop rotation: Legumes fix nitrogen and replenish soil fertility",
                        ],
                      },
                    ],
                    keyTerms: [
                      { term: "Vermicompost", definition: "High-nutrient organic compost prepared by using earthworms to accelerate decomposition of organic refuse." },
                      { term: "Intercropping", definition: "Cultivating two or more compatible crops in definite alternating row ratios on the same field." },
                      { term: "Eutrophication", definition: "Excessive nutrient enrichment of water bodies from fertilizer runoff causing algal blooms and oxygen depletion." },
                    ],
                    diagrams: [
                      {
                        id: "diag-cropping-patterns",
                        title: "Intercropping vs Mixed Cropping Layout",
                        description: "Schematic diagram contrasting alternate row patterns in intercropping with randomized seed distribution in mixed cropping.",
                        caption: "Figure: Cropping strategies for optimal solar radiation and soil nutrient utilization.",
                      },
                    ],
                    revisionNotes: [
                      "Biopesticides like neem extracts and turmeric are environmentally friendly alternatives to chemical organophosphates.",
                      "Xanthium, Parthenium (gajar ghas), and Cyperus rotundus are noxious crop weeds competing for light, water, and nutrients.",
                    ],
                  },
                },
                {
                  id: "cbse-9-animal-husbandry",
                  courseId: "cbse-9-food-resources",
                  chapterId: "cbse-9-ch-food",
                  topicId: "cbse-9-top-crop-production",
                  title: "Animal Husbandry: Cattle, Poultry & Pisciculture",
                  duration: "45 min",
                  type: "lesson",
                  status: "not-started",
                  modelId: null,
                  order: 2,
                  objectives: [
                    "Compare indigenous and exotic cattle breeds for milk lactation and disease resistance",
                    "Analyze broiler vs layer poultry management protocols",
                    "Explain composite fish culture using surface, column, and bottom feeder carps",
                  ],
                  keyPoints: [
                    "Cattle breeds like Red Sindhi are crossed with Jersey/Brown Swiss to combine disease resistance with high lactation.",
                    "Layers produce eggs; broilers are raised for meat on protein and vitamin A/K enriched rations.",
                    "Composite fish farming pairs Catla, Rohu, and Mrigal to utilize all pond feeding niches without competition.",
                  ],
                  theory: {
                    summary: "Animal husbandry involves scientific breeding, feeding, disease prevention, and shelter management for livestock to optimize agricultural yields of milk, meat, eggs, and honey.",
                    sections: [
                      {
                        id: "sec-cattle-poultry",
                        title: "1. Cattle Farming & Poultry Production",
                        content: "Cattle husbandry targets milk production (milch animals) and agricultural draught labor (draught animals). Cross-breeding indigenous breeds (Bos indicus like Red Sindhi, Sahiwal) known for high disease resistance with exotic breeds (Bos taurus like Jersey, Holstein-Friesian) with prolonged lactation yields superior hybrids. Poultry farming raises layers (egg producers) requiring calcium-rich feed and broilers (meat birds) fed high-protein rations rich in vitamins A and K.",
                        keyPoints: [
                          "Milch: High lactation; Draught: Agricultural labor",
                          "Layers: Egg production; Broilers: Fast meat growth",
                        ],
                      },
                      {
                        id: "sec-pisciculture",
                        title: "2. Composite Fish Culture & Apiculture",
                        content: "Composite fish culture stocks 5 or 6 carp species with distinct feeding zones in a single pond: Catla feeds at the water surface, Rohu feeds in the middle column, and Mrigal and Common Carp feed at the bottom. This niche partitioning ensures zero food competition. In apiculture, Apis mellifera (Italian honeybee) is preferred for commercial apiaries due to its gentle temperament, high honey storage capacity, and prolific breeding.",
                        keyPoints: [
                          "Catla: Surface feeder; Rohu: Middle column; Mrigal: Bottom feeder",
                          "Apis mellifera: Italian bee with high honey yield and mild stinging",
                        ],
                      },
                    ],
                    keyTerms: [
                      { term: "Composite Fish Culture", definition: "Polyculture system combining compatible fish species occupying distinct ecological feeding niches in a pond." },
                      { term: "Broiler", definition: "A young poultry bird bred and fattened specifically for high-protein meat consumption." },
                      { term: "Pasturage", definition: "The flora, flowers, and vegetation available to bees for foraging nectar and pollen, dictating honey taste." },
                    ],
                    diagrams: [
                      {
                        id: "diag-composite-fish",
                        title: "Niche Partitioning in Composite Fish Farming",
                        description: "Water column depth diagram showing Catla at top surface, Rohu at mid-depth, and Mrigal/Carp browsing the pond bed.",
                        caption: "Figure: Feeding niches utilized in composite pisciculture ponds.",
                      },
                    ],
                    revisionNotes: [
                      "Fowl cholera, Ranikhet (New Castle Disease), and bird flu are major poultry infectious diseases.",
                      "Proper ventilation and dry floor litter prevent coccidiosis infections in commercial poultry sheds.",
                    ],
                  },
                },
                {
                  id: "cbse-9-food-quiz",
                  courseId: "cbse-9-food-resources",
                  chapterId: "cbse-9-ch-food",
                  topicId: "cbse-9-top-crop-production",
                  title: "Improvement in Food Resources: Mastery Assessment",
                  duration: "20 min",
                  type: "quiz",
                  status: "not-started",
                  quizId: "cbse-9-food-quiz",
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
