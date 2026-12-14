// Jotter — KS3 Science question bank (National Curriculum for England, Years 7–9).
(window.SCIENCE = window.SCIENCE || []).push(

  // ───────────────────────── BIOLOGY ─────────────────────────

  { id: 'y7-cells', year: 7, strand: 'Biology', title: 'Cells',
    learn: [
      'All living things are made of cells. A cell is the smallest unit of life.',
      'Animal and plant cells both have a nucleus (controls the cell), cytoplasm (where reactions happen), a cell membrane (controls what goes in and out) and mitochondria (where respiration happens).',
      'Plant cells also have a cell wall made of cellulose (for support), chloroplasts (for photosynthesis) and a permanent vacuole filled with cell sap.',
      'Specialised cells have features that suit their job: red blood cells have no nucleus so they can carry more oxygen; root hair cells have a large surface area to absorb water.',
      'Total magnification = eyepiece lens × objective lens. Unicellular organisms, such as amoeba and yeast, are made of just one cell.'
    ],
    questions: [
      { q: 'Which part of a cell contains genetic material and controls the cell\'s activities?', choices: ['Cytoplasm', 'Cell membrane', 'Nucleus', 'Vacuole'], a: 2, why: 'The nucleus contains DNA, the genetic material that controls what the cell does.' },
      { q: 'Which of these is found in plant cells but NOT in animal cells?', choices: ['Mitochondria', 'Cell wall', 'Cell membrane', 'Cytoplasm'], a: 1, why: 'Plant cells have a rigid cellulose cell wall for support. Animal cells only have a cell membrane.' },
      { q: 'Name the green structures in plant cells where photosynthesis happens.', type: 'text', a: ['chloroplast', 'chloroplasts', 'the chloroplasts', 'the chloroplast'], why: 'Chloroplasts contain green chlorophyll, which absorbs light energy for photosynthesis.' },
      { q: 'In which part of a cell does aerobic respiration take place?', choices: ['Nucleus', 'Cell wall', 'Vacuole', 'Mitochondria'], a: 3, why: 'Mitochondria are where aerobic respiration happens, releasing energy from glucose for the cell to use.' },
      { q: 'Why do root hair cells have a long, thin extension?', choices: ['To carry out more photosynthesis', 'To give a large surface area for absorbing water and minerals', 'To help the plant stay upright in the wind', 'To store starch'], a: 1, why: 'A larger surface area means more water and mineral ions can be absorbed from the soil. Root hair cells are underground, so they have no chloroplasts.' },
      { q: 'Which specialised cell has no nucleus, giving it more room to carry oxygen?', choices: ['Nerve cell', 'Sperm cell', 'Red blood cell', 'Ciliated cell'], a: 2, why: 'Red blood cells have no nucleus and are packed with haemoglobin, which carries oxygen around the body.' },
      { q: 'A microscope has an eyepiece lens of ×10 and an objective lens of ×40. What is the total magnification?', type: 'num', a: 400, unit: 'times', why: 'Total magnification = eyepiece × objective = 10 × 40 = ×400.' },
      { q: 'Which of these is a unicellular organism?', choices: ['Amoeba', 'Earthworm', 'Moss', 'Mushroom'], a: 0, why: 'An amoeba is made of just one cell, which carries out all the life processes. The others are multicellular.' }
    ] },

  { id: 'y7-body-systems', year: 7, strand: 'Biology', title: 'Body systems',
    learn: [
      'Levels of organisation: cells → tissues → organs → organ systems → organism.',
      'The skeleton supports the body, protects organs (the skull protects the brain; the ribs protect the heart and lungs), helps us move and makes blood cells in the bone marrow.',
      'Muscles can only pull (contract), so they work in antagonistic pairs. When the biceps contracts and the triceps relaxes, the arm bends.',
      'Joints are where bones meet. Tendons join muscle to bone; ligaments join bone to bone.',
      'Gas exchange happens in the alveoli: oxygen diffuses into the blood and carbon dioxide diffuses out. Breathing in: the diaphragm contracts and flattens, the ribs move up and out, the chest volume increases and air rushes in.'
    ],
    questions: [
      { q: 'Which part of the skeleton protects the heart and lungs?', choices: ['Skull', 'Ribcage', 'Pelvis', 'Femur'], a: 1, why: 'The ribcage surrounds the heart and lungs, protecting them from damage.' },
      { q: 'Where in the body are new blood cells made?', choices: ['In the heart', 'In the lungs', 'In the stomach', 'In the bone marrow'], a: 3, why: 'Bone marrow, the soft tissue inside some large bones, makes red and white blood cells.' },
      { q: 'Why do muscles work in antagonistic pairs?', choices: ['Muscles need two blood supplies', 'One muscle stores energy for the other', 'Muscles can only pull, not push', 'Muscles can only push, not pull'], a: 2, why: 'A muscle can only contract and pull. A second muscle is needed to pull the bone back the other way.' },
      { q: 'What happens when you bend your arm at the elbow?', choices: ['The biceps contracts and the triceps relaxes', 'The triceps contracts and the biceps relaxes', 'Both muscles contract', 'Both muscles relax'], a: 0, why: 'The biceps contracts and pulls the forearm up while the triceps relaxes. To straighten the arm, the triceps contracts instead.' },
      { q: 'What is the name of the tiny air sacs in the lungs where gas exchange happens?', type: 'text', a: ['alveoli', 'alveolus', 'the alveoli'], why: 'Alveoli have thin walls, a large surface area and a good blood supply, so gases diffuse quickly.' },
      { q: 'What happens to the diaphragm when you breathe in?', choices: ['It contracts and flattens', 'It relaxes and moves up', 'It stays still', 'It contracts and moves up into the chest'], a: 0, why: 'The diaphragm contracts and flattens. This increases the volume of the chest, lowering the pressure, so air is drawn into the lungs.' },
      { q: 'Which gas diffuses from the alveoli into the blood?', choices: ['Carbon dioxide', 'Nitrogen', 'Oxygen', 'Water vapour'], a: 2, why: 'There is more oxygen in the alveoli than in the blood, so oxygen diffuses into the blood. Carbon dioxide diffuses the other way.' },
      { q: 'What is the name of the tough tissue that joins a muscle to a bone?', type: 'text', a: ['tendon', 'tendons', 'a tendon'], why: 'Tendons attach muscles to bones so that when a muscle contracts it pulls on the bone. Ligaments join bone to bone.' }
    ] },

  { id: 'y8-nutrition', year: 8, strand: 'Biology', title: 'Nutrition and digestion',
    learn: [
      'A balanced diet contains carbohydrates (energy), lipids/fats (energy store and insulation), protein (growth and repair), vitamins and minerals (to stay healthy), fibre (keeps food moving through the gut) and water.',
      'Deficiency diseases are caused by too little of a nutrient: a lack of vitamin C causes scurvy, and a lack of iron causes anaemia.',
      'Digestion breaks large, insoluble food molecules into small, soluble ones that can be absorbed into the blood.',
      'Food passes through: mouth → oesophagus → stomach → small intestine (where food is absorbed) → large intestine (where water is absorbed) → rectum → anus.',
      'Enzymes are biological catalysts that speed up digestion: carbohydrases (like amylase) break starch into sugars, proteases break proteins into amino acids, and lipases break lipids into fatty acids and glycerol.'
    ],
    questions: [
      { q: 'Which nutrient is mainly needed for growth and repair?', choices: ['Carbohydrate', 'Fibre', 'Protein', 'Lipid'], a: 2, why: 'Proteins are broken down into amino acids, which the body uses to build and repair cells such as muscle.' },
      { q: 'What is the main job of fibre in the diet?', choices: ['It provides most of our energy', 'It helps food move through the digestive system', 'It builds muscle', 'It carries oxygen in the blood'], a: 1, why: 'Fibre cannot be digested, but it adds bulk so the intestine muscles can push food along, preventing constipation.' },
      { q: 'Scurvy is caused by a lack of which nutrient?', choices: ['Vitamin C', 'Iron', 'Calcium', 'Vitamin D'], a: 0, why: 'Vitamin C, found in citrus fruits and vegetables, keeps skin and gums healthy. Without it people get scurvy.' },
      { q: 'In which organ are most digested food molecules absorbed into the blood?', choices: ['Stomach', 'Large intestine', 'Oesophagus', 'Small intestine'], a: 3, why: 'The small intestine is long and lined with villi, giving a huge surface area for absorbing small food molecules.' },
      { q: 'What is the main job of the large intestine?', choices: ['Producing bile', 'Absorbing water from undigested food', 'Mixing food with acid', 'Making saliva'], a: 1, why: 'The large intestine absorbs water from the remaining undigested food, leaving faeces.' },
      { q: 'What name is given to the biological catalysts that break down food molecules during digestion?', type: 'text', a: ['enzymes', 'enzyme', 'digestive enzymes'], why: 'Enzymes are proteins that speed up the breakdown of large food molecules into small, soluble ones without being used up.' },
      { q: 'Which enzyme breaks starch down into sugars?', choices: ['Lipase', 'Protease', 'Bile', 'Amylase'], a: 3, why: 'Amylase is a carbohydrase made in the salivary glands and pancreas. It breaks starch into sugars. (Bile is not an enzyme.)' },
      { q: 'Protease enzymes break proteins down into what?', choices: ['Amino acids', 'Fatty acids and glycerol', 'Glucose', 'Starch'], a: 0, why: 'Proteins are long chains of amino acids; proteases break them into individual amino acids.' }
    ] },

  { id: 'y7-reproduction', year: 7, strand: 'Biology', title: 'Reproduction',
    learn: [
      'The stamen is the male part of a flower: the anther makes pollen and is held up by the filament. The carpel is the female part: the stigma, style and ovary (which contains ovules).',
      'Pollination is the transfer of pollen from an anther to a stigma, by insects or the wind. Fertilisation happens when the nucleus from the pollen joins with the nucleus of an ovule.',
      'After fertilisation the ovule becomes a seed and the ovary becomes a fruit. Seeds are dispersed by wind, animals, water or exploding pods.',
      'In humans, sperm are made in the testes and an egg is released from an ovary each month. Fertilisation happens in the oviduct when a sperm nucleus joins with an egg nucleus.',
      'The fertilised egg grows into an embryo, then a fetus, in the uterus. Gestation (pregnancy) lasts about 9 months, and the placenta supplies oxygen and nutrients.'
    ],
    questions: [
      { q: 'What is pollination?', choices: ['The joining of a pollen nucleus with an ovule nucleus', 'The transfer of pollen from an anther to a stigma', 'The scattering of seeds away from the parent plant', 'The growth of a seed into a new plant'], a: 1, why: 'Pollination is just the transfer of pollen. Fertilisation (joining of the nuclei) happens afterwards.' },
      { q: 'Which part of a flower produces pollen?', choices: ['Stigma', 'Ovary', 'Petal', 'Anther'], a: 3, why: 'The anther, at the top of the stamen, makes pollen grains, which contain the male sex cells.' },
      { q: 'Which feature suggests a flower is pollinated by insects rather than by the wind?', choices: ['Brightly coloured petals and nectar', 'Feathery stigmas hanging outside the flower', 'Huge amounts of very light pollen', 'Small, dull green petals'], a: 0, why: 'Insect-pollinated flowers attract insects with bright petals, scent and sugary nectar. The other features belong to wind-pollinated flowers.' },
      { q: 'After fertilisation, what does the ovary of a flower develop into?', choices: ['A seed', 'A petal', 'A fruit', 'A stamen'], a: 2, why: 'The ovary becomes the fruit, and the ovules inside it become the seeds.' },
      { q: 'Sycamore seeds have wing-like shapes. How are they dispersed?', choices: ['By animals eating them', 'By the wind', 'By exploding pods', 'By water'], a: 1, why: 'The wings make the seeds spin and fall slowly, so the wind can carry them away from the parent tree.' },
      { q: 'What is the name of the process in which the nucleus of a male sex cell joins with the nucleus of a female sex cell?', type: 'text', a: ['fertilisation', 'fertilization'], why: 'Fertilisation is the joining of the male and female nuclei. In plants this happens in the ovule; in humans it happens in the oviduct.' },
      { q: 'In humans, where are sperm cells made?', choices: ['Ovaries', 'Uterus', 'Testes', 'Oviduct'], a: 2, why: 'Sperm are made in the testes. The ovaries release eggs, and the uterus is where a baby develops.' },
      { q: 'About how long does gestation (pregnancy) last in humans?', choices: ['About 9 weeks', 'About 4 months', 'About 12 months', 'About 9 months'], a: 3, why: 'Human gestation lasts about 9 months (around 40 weeks), during which the fetus is fed through the placenta.' }
    ] },

  { id: 'y8-photosynthesis', year: 8, strand: 'Biology', title: 'Photosynthesis',
    learn: [
      'Photosynthesis: carbon dioxide + water → glucose + oxygen (using light energy).',
      'It happens in chloroplasts, which contain green chlorophyll to absorb light. Plants are producers because they make their own food.',
      'Leaves are broad and flat (large surface area to absorb light), thin (short distance for gases to diffuse) and have stomata (tiny holes that let carbon dioxide in and oxygen out).',
      'Water comes from the soil through the roots. Glucose is used for respiration or stored as starch; iodine solution turns blue-black when starch is present.',
      'The rate of photosynthesis can be limited by light intensity, carbon dioxide concentration or temperature — whichever is in shortest supply is the limiting factor.'
    ],
    questions: [
      { q: 'Which word equation shows photosynthesis?', choices: ['glucose + oxygen → carbon dioxide + water', 'carbon dioxide + water → glucose + oxygen', 'carbon dioxide + oxygen → glucose + water', 'glucose + water → carbon dioxide + oxygen'], a: 1, why: 'Plants take in carbon dioxide and water and use light energy to make glucose, releasing oxygen.' },
      { q: 'Which gas is released by plants as a waste product of photosynthesis?', type: 'text', a: ['oxygen', 'o2', 'o₂', 'oxygen gas'], why: 'Oxygen is made in photosynthesis. Some is used in the plant\'s own respiration and the rest is released through the stomata.' },
      { q: 'What is the green pigment that absorbs light for photosynthesis?', choices: ['Cellulose', 'Starch', 'Haemoglobin', 'Chlorophyll'], a: 3, why: 'Chlorophyll, found in chloroplasts, absorbs light energy. Haemoglobin is the oxygen-carrying pigment in blood.' },
      { q: 'What are stomata?', choices: ['Small holes in a leaf that let gases in and out', 'Cells that carry water up the stem', 'Green structures inside cells', 'Hairs on roots that absorb water'], a: 0, why: 'Stomata are tiny pores, mostly on the underside of leaves, that let carbon dioxide in and oxygen and water vapour out.' },
      { q: 'Why are most leaves thin?', choices: ['So gases only have a short distance to diffuse', 'To stop them being eaten', 'To store more starch', 'To make them heavier'], a: 0, why: 'A thin leaf means carbon dioxide can quickly diffuse to the cells that photosynthesise, and oxygen can quickly get out.' },
      { q: 'A leaf is tested with iodine solution and turns blue-black. What does this show?', choices: ['Glucose is present', 'Protein is present', 'Starch is present', 'Oxygen is present'], a: 2, why: 'Iodine turns from orange-brown to blue-black with starch. Plants store the glucose they make as starch.' },
      { q: 'A greenhouse plant is given more light, but its rate of photosynthesis does not increase. What is the most likely reason?', choices: ['The plant has too much chlorophyll', 'Another factor, such as carbon dioxide or temperature, is now limiting the rate', 'Light always slows photosynthesis down', 'The plant has stopped respiring'], a: 1, why: 'Once light is no longer in short supply, something else (carbon dioxide or temperature) becomes the limiting factor.' },
      { q: 'Where do plants get the water they need for photosynthesis?', choices: ['From the air through the stomata', 'It is made in the chloroplasts', 'It comes from glucose', 'From the soil through the roots'], a: 3, why: 'Water is absorbed from the soil by root hair cells and travels up the stem to the leaves.' }
    ] },

  { id: 'y8-respiration', year: 8, strand: 'Biology', title: 'Respiration',
    learn: [
      'Respiration is a chemical reaction in every living cell that releases energy from glucose. It is not the same as breathing.',
      'Aerobic respiration (uses oxygen; happens in mitochondria): glucose + oxygen → carbon dioxide + water.',
      'Anaerobic respiration in muscles (when there is not enough oxygen): glucose → lactic acid. It releases much less energy than aerobic respiration.',
      'Anaerobic respiration in yeast (fermentation): glucose → ethanol + carbon dioxide. This is used to make bread rise and to make beer and wine.',
      'After hard exercise you keep breathing deeply to take in extra oxygen to break down the lactic acid — this is called the oxygen debt.'
    ],
    questions: [
      { q: 'What is the purpose of respiration?', choices: ['To take air into the lungs', 'To release energy from glucose', 'To make glucose using light', 'To remove carbon dioxide from the blood'], a: 1, why: 'Respiration is a chemical reaction in cells that releases energy from glucose. Breathing just moves air in and out of the lungs.' },
      { q: 'Which is the word equation for aerobic respiration?', choices: ['carbon dioxide + water → glucose + oxygen', 'glucose → lactic acid', 'glucose + oxygen → carbon dioxide + water', 'glucose → ethanol + carbon dioxide'], a: 2, why: 'Aerobic respiration uses oxygen to break down glucose, producing carbon dioxide and water. It is the reverse of photosynthesis.' },
      { q: 'Which substance builds up in muscles during anaerobic respiration?', type: 'text', a: ['lactic acid', 'lactate'], why: 'When muscles do not get enough oxygen they respire anaerobically: glucose → lactic acid. This can cause cramp and fatigue.' },
      { q: 'What are the products of anaerobic respiration in yeast?', choices: ['Lactic acid only', 'Oxygen and glucose', 'Carbon dioxide and water', 'Ethanol and carbon dioxide'], a: 3, why: 'Yeast ferments glucose into ethanol (alcohol) and carbon dioxide.' },
      { q: 'Why does bread dough rise when yeast is added?', choices: ['Yeast produces carbon dioxide gas during respiration', 'Yeast produces oxygen gas', 'The yeast cells grow very large', 'Yeast produces lactic acid'], a: 0, why: 'Bubbles of carbon dioxide from the yeast\'s respiration get trapped in the dough, making it rise.' },
      { q: 'Compared with aerobic respiration, anaerobic respiration…', choices: ['releases much less energy', 'releases more energy', 'needs more oxygen', 'only happens in plants'], a: 0, why: 'Glucose is only partly broken down in anaerobic respiration, so much less energy is released.' },
      { q: 'Which organisms carry out respiration?', choices: ['Only animals', 'Only plants, and only in the daytime', 'Only organisms that have lungs', 'All living organisms'], a: 3, why: 'Every living cell needs energy, so all organisms respire — including plants, day and night.' },
      { q: 'Why do you keep breathing heavily for a while after a sprint?', choices: ['To cool your body down', 'To remove ethanol from your muscles', 'To take in extra oxygen to break down the lactic acid that built up', 'To make more glucose'], a: 2, why: 'Extra oxygen is needed to break down the lactic acid made during anaerobic respiration. This is the oxygen debt.' }
    ] },

  { id: 'y9-ecosystems', year: 9, strand: 'Biology', title: 'Ecosystems',
    learn: [
      'A food chain shows how energy is transferred between organisms. The arrows point from the organism being eaten to the one that eats it.',
      'Producers (usually plants) make their own food. Consumers eat other organisms: herbivores eat plants, carnivores eat animals, and predators hunt prey.',
      'A food web shows many linked food chains. Organisms are interdependent: a change in one population affects others. Plants compete for light, water, space and minerals; animals compete for food, mates and territory.',
      'Bioaccumulation: toxic chemicals such as pesticides build up in organisms at each step of a food chain, so top predators receive the highest dose.',
      'Adaptations are features that help organisms survive, e.g. polar bears have thick fur and a layer of fat; cacti have spines instead of leaves to reduce water loss.'
    ],
    questions: [
      { q: 'In the food chain grass → rabbit → fox, what do the arrows show?', choices: ['Which organism is larger', 'The direction in which energy is transferred', 'Where each organism lives', 'The direction the animals move'], a: 1, why: 'Arrows show the flow of energy from the food to the organism that eats it.' },
      { q: 'Which resources do plants compete with each other for?', choices: ['Light, water, space and mineral ions', 'Food, mates and territory', 'Oxygen and glucose only', 'Prey and shelter'], a: 0, why: 'Plants make their own food, so they compete for the things they need to grow: light, water, space and minerals from the soil.' },
      { q: 'In a woodland, foxes eat rabbits. If disease kills most of the foxes, what is most likely to happen to the rabbit population at first?', choices: ['It will decrease', 'It will stay exactly the same', 'All the rabbits will die', 'It will increase'], a: 3, why: 'With fewer predators, fewer rabbits are eaten, so the rabbit population grows (until food runs short).' },
      { q: 'What word describes an animal that eats only plants?', type: 'text', a: ['herbivore', 'herbivores', 'a herbivore', 'an herbivore', 'herbivorous'], why: 'Herbivores (such as rabbits and cows) eat only plants. Carnivores eat animals and omnivores eat both.' },
      { q: 'A pesticide is sprayed on crops. Why do birds of prey at the top of the food chain end up with the highest concentration of the pesticide?', choices: ['They eat the crops directly', 'They are sprayed with the pesticide too', 'Each animal eats many contaminated organisms, so the pesticide builds up at each step', 'Sunlight makes the pesticide more poisonous'], a: 2, why: 'The pesticide is not broken down or excreted, so it builds up at each feeding level — this is bioaccumulation.' },
      { q: 'What is the name for the build-up of a toxic substance in organisms along a food chain?', type: 'text', a: ['bioaccumulation', 'bio-accumulation', 'bio accumulation', 'biomagnification'], why: 'Bioaccumulation means toxins become more concentrated at each step of a food chain, harming top predators most.' },
      { q: 'Why are bees important to many farmers?', choices: ['They eat crop pests', 'They pollinate crop plants', 'They add nutrients to the soil', 'They release oxygen'], a: 1, why: 'Many crops, such as apples and strawberries, need insects to pollinate them so that fruit can form. This is an example of interdependence.' },
      { q: 'Which adaptation helps a camel survive in the desert?', choices: ['Thick white fur for camouflage in snow', 'Webbed feet for swimming', 'Small ears to keep heat in', 'Wide feet that stop it sinking into the sand'], a: 3, why: 'Wide, flat feet spread the camel\'s weight over soft sand. The other features suit cold or watery habitats.' }
    ] },

  { id: 'y9-genetics', year: 9, strand: 'Biology', title: 'Genetics and evolution',
    learn: [
      'DNA carries genetic information. It is found in chromosomes in the nucleus. A gene is a section of DNA that codes for a characteristic.',
      'Human body cells have 46 chromosomes (23 pairs); sex cells have 23. Watson, Crick, Franklin and Wilkins worked out that DNA is a double helix.',
      'Variation is the differences between individuals. It can be inherited (eye colour, blood group), environmental (scars, accent) or both (height). Continuous variation can take any value (height); discontinuous variation falls into groups (blood group).',
      'Natural selection (Darwin): individuals vary; those best adapted survive and reproduce, passing on their genes. Over many generations this causes evolution.',
      'Species can become extinct if they cannot adapt to changes such as new predators, disease or habitat loss. Gene banks (such as seed banks) store genetic material to protect biodiversity.'
    ],
    questions: [
      { q: 'What is a gene?', choices: ['A whole chromosome', 'A type of cell', 'A pair of chromosomes', 'A section of DNA that codes for a characteristic'], a: 3, why: 'Each chromosome is a long molecule of DNA containing many genes. Each gene codes for a particular characteristic.' },
      { q: 'How many chromosomes are there in a normal human body cell?', choices: ['23', '46', '44', '48'], a: 1, why: 'Human body cells have 46 chromosomes in 23 pairs — one of each pair comes from each parent. Sex cells have 23.' },
      { q: 'Which of these is an example of variation caused only by the environment?', choices: ['Eye colour', 'Blood group', 'Natural hair colour', 'A scar'], a: 3, why: 'A scar is caused by an injury during your life, not by your genes. The others are inherited.' },
      { q: 'Which of these is an example of continuous variation?', choices: ['Height', 'Blood group', 'Attached or free earlobes', 'Whether a pea flower is white or purple'], a: 0, why: 'Height can be any value within a range, so it is continuous. The others fall into separate groups (discontinuous).' },
      { q: 'Which scientist is famous for the theory of evolution by natural selection?', type: 'text', a: ['darwin', 'charles darwin', 'wallace', 'alfred russel wallace', 'alfred wallace'], why: 'Charles Darwin published his theory in 1859 in On the Origin of Species. Alfred Russel Wallace came up with similar ideas at the same time.' },
      { q: 'Some rabbits in a population have thicker fur than others. A series of very cold winters follows. What is most likely to happen over many generations?', choices: ['All the rabbits grow thicker fur during their lives', 'Rabbits with thicker fur survive and breed more, so thick fur becomes more common', 'Rabbits with thinner fur become more common', 'The rabbits stop varying'], a: 1, why: 'This is natural selection: thick-furred rabbits are better adapted, survive to breed and pass on the genes for thick fur.' },
      { q: 'What is the main purpose of a gene bank, such as a seed bank?', choices: ['To make brand-new species', 'To test DNA from crime scenes', 'To store genetic material so that species and varieties are not lost forever', 'To sell seeds to farmers'], a: 2, why: 'Gene banks store seeds, tissue or cells so that endangered species and useful varieties could be grown again if they die out.' },
      { q: 'Which of these is most likely to cause a species to become extinct?', choices: ['A new predator or disease that it cannot adapt to', 'A mild winter', 'Plenty of food', 'Some variation within the population'], a: 0, why: 'If a species cannot adapt quickly enough to a new predator, disease or change in habitat, all its members may die out.' }
    ] },

  // ───────────────────────── CHEMISTRY ─────────────────────────

  { id: 'y7-particles', year: 7, strand: 'Chemistry', title: 'The particle model',
    learn: [
      'Solid: particles touch in a regular pattern and vibrate on the spot. Liquid: particles touch but can move past each other. Gas: particles are far apart and move quickly in all directions.',
      'Changes of state: melting (solid → liquid), freezing (liquid → solid), evaporating or boiling (liquid → gas), condensing (gas → liquid), sublimation (solid → gas). Mass is conserved — they are physical changes.',
      'Diffusion is the spreading out of particles from where there are lots of them to where there are fewer. It is faster in gases and at higher temperatures.',
      'Gas pressure is caused by particles hitting the walls of their container. Heating a gas makes the particles move faster, so the pressure increases.',
      'Density = mass ÷ volume (units g/cm³). Water has a density of 1 g/cm³; objects denser than water sink in it.'
    ],
    questions: [
      { q: 'Which statement describes the particles in a solid?', choices: ['Far apart and moving quickly', 'Touching in a regular pattern and vibrating on the spot', 'Touching but moving past each other', 'Far apart and not moving at all'], a: 1, why: 'Solid particles are held in fixed positions by strong forces, so they can only vibrate. That is why solids keep their shape.' },
      { q: 'What is the change of state from gas to liquid called?', choices: ['Evaporating', 'Melting', 'Sublimation', 'Condensing'], a: 3, why: 'Condensing happens when a gas cools and its particles slow down and come close together, e.g. steam forming droplets on a cold window.' },
      { q: 'What is the name for the spreading out of particles from an area of high concentration to an area of low concentration?', type: 'text', a: ['diffusion', 'diffusing'], why: 'Diffusion happens because particles move randomly, so they spread out until they are evenly mixed.' },
      { q: 'Why can you smell perfume from across a room?', choices: ['Perfume particles diffuse through the air', 'Air particles turn into perfume', 'Perfume particles are pulled by gravity', 'The perfume melts'], a: 0, why: 'Perfume particles evaporate and then move randomly between air particles, spreading across the room.' },
      { q: 'A sealed container of gas is heated. Why does the pressure increase?', choices: ['The particles get bigger', 'More particles are made', 'The particles move faster and hit the walls harder and more often', 'The particles stop moving'], a: 2, why: 'Heating gives the particles more energy, so they collide with the container walls more often and with more force.' },
      { q: 'A block has a mass of 60 g and a volume of 20 cm³. What is its density in g/cm³?', type: 'num', a: 3, unit: 'g/cm³', why: 'Density = mass ÷ volume = 60 ÷ 20 = 3 g/cm³.' },
      { q: 'A piece of metal has a density of 8 g/cm³ and a volume of 5 cm³. What is its mass in g?', type: 'num', a: 40, unit: 'g', why: 'Mass = density × volume = 8 × 5 = 40 g.' },
      { q: '10 g of ice melts completely. What is the mass of the water produced?', choices: ['Less than 10 g', 'Exactly 10 g', 'More than 10 g', 'It depends on how fast it melts'], a: 1, why: 'Melting is a physical change: no particles are gained or lost, so the mass stays at 10 g.' }
    ] },

  { id: 'y7-atoms', year: 7, strand: 'Chemistry', title: 'Atoms, elements and compounds',
    learn: [
      'An atom is the smallest particle of an element. An element contains only one type of atom. There are about 118 elements, shown in the periodic table.',
      'Each element has a symbol: H (hydrogen), O (oxygen), C (carbon), N (nitrogen), Na (sodium), Fe (iron), Cl (chlorine), K (potassium).',
      'A compound contains two or more different elements chemically joined, e.g. water (H₂O) and carbon dioxide (CO₂). A compound has different properties from the elements in it.',
      'A formula shows the atoms in a compound: H₂O has 2 hydrogen atoms and 1 oxygen atom. A molecule is two or more atoms joined together.',
      'A mixture contains substances that are not chemically joined (e.g. air, sea water), so it can be separated by physical methods.'
    ],
    questions: [
      { q: 'What is the chemical symbol for sodium?', choices: ['So', 'S', 'Na', 'Sd'], a: 2, why: 'Sodium\'s symbol Na comes from its Latin name, natrium. S is the symbol for sulfur.' },
      { q: 'Which of these is an element?', choices: ['Water', 'Iron', 'Salt', 'Air'], a: 1, why: 'Iron is made of only one type of atom (Fe). Water and salt are compounds, and air is a mixture.' },
      { q: 'How many atoms in total are there in one molecule of sulfuric acid, H₂SO₄?', type: 'num', a: 7, unit: 'atoms', why: '2 hydrogen + 1 sulfur + 4 oxygen = 7 atoms.' },
      { q: 'How many atoms in total are there in one molecule of glucose, C₆H₁₂O₆?', type: 'num', a: 24, unit: 'atoms', why: '6 carbon + 12 hydrogen + 6 oxygen = 24 atoms.' },
      { q: 'What is the difference between a compound and a mixture?', choices: ['In a compound the elements are chemically joined; in a mixture they are not', 'A mixture always contains only one element', 'A compound can be separated by filtering', 'There is no difference'], a: 0, why: 'The parts of a mixture are not chemically joined, so they can be separated physically. A compound can only be split up by a chemical reaction.' },
      { q: 'What is the chemical formula of water?', type: 'text', a: ['h2o', 'h₂o'], why: 'Each water molecule has 2 hydrogen atoms joined to 1 oxygen atom: H₂O.' },
      { q: 'Iron and sulfur are heated together to make iron sulfide. Which statement is true?', choices: ['Iron sulfide is a mixture that can be separated with a magnet', 'Iron sulfide is an element', 'Iron sulfide has the same properties as iron', 'Iron sulfide is a compound with different properties from iron and sulfur'], a: 3, why: 'A chemical reaction has joined the iron and sulfur atoms. Iron sulfide is a new substance and is not attracted to a magnet like iron is.' },
      { q: 'Which element has the symbol K?', choices: ['Potassium', 'Krypton', 'Calcium', 'Carbon'], a: 0, why: 'K comes from kalium, the Latin name for potassium. Krypton is Kr, calcium is Ca and carbon is C.' }
    ] },

  { id: 'y8-separating', year: 8, strand: 'Chemistry', title: 'Pure and impure substances',
    learn: [
      'A pure substance contains only one element or compound. Pure substances melt and boil at fixed temperatures (pure water boils at 100 °C). Impurities change these temperatures.',
      'A solute dissolves in a solvent to make a solution. A substance that dissolves is soluble; one that does not is insoluble. The solubility of most solids increases with temperature.',
      'Filtration separates an insoluble solid from a liquid (sand from water). Evaporation or crystallisation gets a dissolved solid back from a solution (salt from salt water).',
      'Distillation separates a liquid from a solution by boiling it and then condensing the vapour (pure water from sea water).',
      'Chromatography separates mixtures of dissolved substances such as inks and dyes. The more soluble a substance is in the solvent, the further it travels up the paper.'
    ],
    questions: [
      { q: 'Which method would you use to separate sand from water?', choices: ['Distillation', 'Chromatography', 'Filtration', 'Evaporation'], a: 2, why: 'Sand is insoluble, so it is trapped by the filter paper while the water passes through.' },
      { q: 'Which method would you use to get salt crystals from salt solution?', choices: ['Filtration', 'Evaporation (crystallisation)', 'Chromatography', 'Using a magnet'], a: 1, why: 'Heating the solution evaporates the water and leaves the dissolved salt behind as crystals. Filtering would not work because the salt is dissolved.' },
      { q: 'Which method would get pure drinking water from sea water?', choices: ['Distillation', 'Filtration', 'Chromatography', 'Using a sieve'], a: 0, why: 'In distillation the water boils off, then is cooled and condensed as pure water, leaving the salt behind.' },
      { q: 'In chromatography, why do different dyes in an ink travel different distances up the paper?', choices: ['They are different colours', 'Heavier dyes are pulled down by gravity', 'Some dyes are warmer than others', 'They have different solubilities in the solvent'], a: 3, why: 'Dyes that are more soluble in the solvent are carried further up the paper, so the dyes separate.' },
      { q: 'In salt water, the salt is the solute. What is the water called?', type: 'text', a: ['solvent', 'the solvent', 'a solvent'], why: 'The solvent is the liquid that the solute dissolves in. Together they make a solution.' },
      { q: 'A sample of water boils at 102 °C. What does this tell you?', choices: ['It is pure water', 'It has been distilled', 'It contains impurities, so it is not pure', 'It is a gas at room temperature'], a: 2, why: 'Pure water boils at exactly 100 °C. Impurities, such as dissolved salt, raise the boiling point.' },
      { q: 'A student dissolves 25 g of sugar in 100 g of water. What is the mass of the solution formed, in g?', type: 'num', a: 125, unit: 'g', why: 'Mass is conserved when dissolving: 25 g + 100 g = 125 g. The sugar particles are still there, just spread out.' },
      { q: 'What usually happens to the solubility of a solid in water as the temperature rises?', choices: ['It usually increases', 'It usually decreases', 'It stays exactly the same', 'The solid can no longer dissolve'], a: 0, why: 'For most solids, more can dissolve in hot water than in cold water — for example, sugar dissolves better in hot tea.' }
    ] },

  { id: 'y8-reactions', year: 8, strand: 'Chemistry', title: 'Chemical reactions',
    learn: [
      'In a chemical reaction new substances are made. Signs include a colour change, fizzing (a gas given off), a temperature change or a solid forming. Word equation: reactants → products.',
      'Combustion (burning) is a reaction with oxygen: methane + oxygen → carbon dioxide + water. Oxidation is when a substance gains oxygen: magnesium + oxygen → magnesium oxide.',
      'Thermal decomposition is when heat breaks a compound down into simpler substances: copper carbonate → copper oxide + carbon dioxide.',
      'Conservation of mass: atoms are not created or destroyed in a reaction, so the total mass of the reactants equals the total mass of the products.',
      'Exothermic reactions give out energy to the surroundings, so the temperature rises (e.g. combustion). Endothermic reactions take in energy, so the temperature falls (e.g. citric acid + sodium hydrogencarbonate).'
    ],
    questions: [
      { q: 'Which of these shows that a chemical reaction has happened?', choices: ['Ice melting', 'Bubbles of a new gas being given off', 'Sugar dissolving in tea', 'Water boiling'], a: 1, why: 'A new gas means a new substance has been made. Melting, dissolving and boiling are physical changes.' },
      { q: 'What are the products when methane burns completely in oxygen?', choices: ['Carbon dioxide and water', 'Carbon and hydrogen', 'Methane oxide', 'Carbon monoxide and oxygen'], a: 0, why: 'methane + oxygen → carbon dioxide + water. The carbon and hydrogen in methane both combine with oxygen.' },
      { q: 'Complete the word equation: magnesium + oxygen → ?', type: 'text', a: ['magnesium oxide', 'mgo'], why: 'Magnesium gains oxygen when it burns (oxidation), forming the compound magnesium oxide.' },
      { q: 'Heating copper carbonate makes copper oxide and carbon dioxide. What type of reaction is this?', choices: ['Combustion', 'Neutralisation', 'Thermal decomposition', 'Condensation'], a: 2, why: 'Heat breaks one compound down into two simpler substances — this is thermal decomposition.' },
      { q: '12 g of magnesium reacts completely with 8 g of oxygen. What mass of magnesium oxide is made, in g?', type: 'num', a: 20, unit: 'g', why: 'Mass is conserved: mass of products = mass of reactants = 12 + 8 = 20 g.' },
      { q: '50 g of calcium carbonate is heated and breaks down into calcium oxide and carbon dioxide. If 28 g of calcium oxide is made, what mass of carbon dioxide is given off, in g?', type: 'num', a: 22, unit: 'g', why: 'Total mass of products = 50 g, so carbon dioxide = 50 − 28 = 22 g.' },
      { q: 'During a reaction, the temperature of the test tube falls. What type of reaction is it?', choices: ['Exothermic', 'Combustion', 'Oxidation', 'Endothermic'], a: 3, why: 'Endothermic reactions take in energy from the surroundings, so the temperature drops.' },
      { q: 'Magnesium ribbon is burned in an open dish and the mass of the solid goes up. Why?', choices: ['Magnesium gains atoms from the dish', 'Oxygen atoms from the air have combined with the magnesium', 'Heat energy has mass', 'Mass is not conserved in this reaction'], a: 1, why: 'The oxygen that joins on comes from the air, so the solid magnesium oxide weighs more. Total mass is still conserved.' }
    ] },

  { id: 'y7-acids', year: 7, strand: 'Chemistry', title: 'Acids and alkalis',
    learn: [
      'The pH scale runs from 0 to 14. Below 7 is acidic, 7 is neutral and above 7 is alkaline. The further from 7, the stronger the acid or alkali.',
      'Indicators change colour in acids and alkalis. Universal indicator is red in strong acid, green when neutral and purple in strong alkali. Litmus turns red in acid and blue in alkali.',
      'Neutralisation: acid + alkali → salt + water, e.g. hydrochloric acid + sodium hydroxide → sodium chloride + water.',
      'Naming salts: hydrochloric acid makes chlorides, sulfuric acid makes sulfates and nitric acid makes nitrates.',
      'Acid + metal → salt + hydrogen. Acid + metal carbonate → salt + water + carbon dioxide. Concentrated acids and alkalis are corrosive, so wear eye protection.'
    ],
    questions: [
      { q: 'A solution has a pH of 2. What is it?', choices: ['A strong alkali', 'Neutral', 'A weak alkali', 'A strong acid'], a: 3, why: 'pH values well below 7 are strongly acidic. pH 2 could be dilute hydrochloric acid.' },
      { q: 'What colour does universal indicator turn in a neutral solution such as pure water?', choices: ['Red', 'Purple', 'Green', 'Orange'], a: 2, why: 'Universal indicator is green at pH 7 (neutral), red/orange in acids and blue/purple in alkalis.' },
      { q: 'What are the products when an acid neutralises an alkali?', choices: ['A salt and hydrogen', 'A salt and water', 'Carbon dioxide only', 'An acid and a base'], a: 1, why: 'acid + alkali → salt + water. Hydrogen is made when an acid reacts with a metal instead.' },
      { q: 'Which salt is made when sulfuric acid reacts with sodium hydroxide?', choices: ['Sodium chloride', 'Sodium nitrate', 'Sodium sulfate', 'Sodium sulfide'], a: 2, why: 'Sulfuric acid always makes sulfates, so the salt is sodium sulfate.' },
      { q: 'Complete the word equation: hydrochloric acid + potassium hydroxide → ? + water', type: 'text', a: ['potassium chloride', 'kcl'], why: 'The metal (potassium) comes from the alkali, and hydrochloric acid makes chlorides, so the salt is potassium chloride.' },
      { q: 'Which gas is produced when an acid reacts with a metal such as magnesium?', choices: ['Hydrogen', 'Oxygen', 'Carbon dioxide', 'Chlorine'], a: 0, why: 'acid + metal → salt + hydrogen. The hydrogen gas makes a squeaky pop with a lit splint.' },
      { q: 'Which of these has a pH greater than 7?', choices: ['Lemon juice', 'Vinegar', 'Pure water', 'Oven cleaner (sodium hydroxide)'], a: 3, why: 'Sodium hydroxide is a strong alkali, with a pH of about 13–14. Lemon juice and vinegar are acidic, and pure water is neutral.' },
      { q: 'A farmer\'s soil is too acidic for crops. What could she add to neutralise it?', choices: ['Vinegar', 'Lime (calcium hydroxide), which is a base', 'Lemon juice', 'Sulfuric acid'], a: 1, why: 'A base such as lime reacts with the acid in the soil and neutralises it. The other options are acids and would make it worse.' }
    ] },

  { id: 'y9-periodic-table', year: 9, strand: 'Chemistry', title: 'The periodic table',
    learn: [
      'Elements are arranged in order of atomic number. Columns are called groups (elements in a group have similar properties); rows are called periods.',
      'Metals are on the left and in the middle; non-metals are on the right. Metals are shiny, good conductors of heat and electricity, malleable and usually have high melting points.',
      'Group 1 (alkali metals: lithium, sodium, potassium) react with water to make hydrogen and an alkaline solution. They get more reactive going down the group.',
      'Group 7 (halogens: fluorine, chlorine, bromine, iodine) get less reactive and have higher melting and boiling points going down the group. Group 0 (noble gases: helium, neon, argon) are very unreactive.',
      'In 1869 Dmitri Mendeleev arranged the elements by their properties and atomic mass. He left gaps for undiscovered elements and correctly predicted their properties.'
    ],
    questions: [
      { q: 'What are the vertical columns of the periodic table called?', choices: ['Periods', 'Rows', 'Groups', 'Blocks'], a: 2, why: 'Columns are groups; elements in the same group have similar chemical properties. Rows are periods.' },
      { q: 'Which property is typical of a metal?', choices: ['Dull appearance', 'Poor conductor of heat', 'Brittle when hammered', 'Good conductor of electricity'], a: 3, why: 'Metals conduct electricity and heat well, are shiny and are malleable. The other properties are typical of non-metals.' },
      { q: 'What happens to the reactivity of group 1 metals as you go down the group?', choices: ['It decreases', 'It increases', 'It stays the same', 'It increases and then decreases'], a: 1, why: 'Lithium fizzes gently in water, sodium reacts faster and potassium reacts so violently it bursts into a lilac flame.' },
      { q: 'Which gas is produced when sodium reacts with water?', choices: ['Hydrogen', 'Oxygen', 'Chlorine', 'Carbon dioxide'], a: 0, why: 'sodium + water → sodium hydroxide + hydrogen. Sodium hydroxide makes the solution alkaline.' },
      { q: 'Which group 7 element is the most reactive?', choices: ['Fluorine', 'Chlorine', 'Bromine', 'Iodine'], a: 0, why: 'Halogens become less reactive going down the group, so fluorine, at the top, is the most reactive.' },
      { q: 'What name is given to the group 0 elements, such as helium, neon and argon?', type: 'text', a: ['noble gases', 'the noble gases', 'noble gas', 'inert gases', 'inert gas'], why: 'The noble gases are very unreactive, so they are used where a reaction must be avoided, e.g. argon in light bulbs and helium in balloons.' },
      { q: 'Why did Mendeleev leave gaps in his periodic table?', choices: ['He ran out of space', 'For elements he predicted had not yet been discovered', 'To separate the gases from the solids', 'Because some elements were too dangerous to include'], a: 1, why: 'Mendeleev predicted that undiscovered elements would fit the gaps. When elements such as gallium and germanium were found, their properties matched his predictions.' },
      { q: 'Element X is a dull, brittle solid that does not conduct electricity. It is on the right-hand side of the periodic table. What is it most likely to be?', choices: ['An alkali metal', 'A transition metal', 'A metal', 'A non-metal'], a: 3, why: 'Non-metals are found on the right of the periodic table and are usually dull, brittle and poor conductors.' }
    ] },

  { id: 'y9-earth', year: 9, strand: 'Chemistry', title: 'Earth and atmosphere',
    learn: [
      'Igneous rocks form when magma or lava cools and crystallises (granite, basalt). Sedimentary rocks form from layers of sediment that are compacted and cemented (sandstone, limestone). Metamorphic rocks form when heat and pressure change existing rock (marble, slate).',
      'The rock cycle links these through weathering, erosion, transport, deposition, burial, melting and cooling.',
      'Dry air is about 78% nitrogen, 21% oxygen, almost 1% argon and about 0.04% carbon dioxide.',
      'The carbon cycle: photosynthesis removes carbon dioxide from the air; respiration, combustion and decomposition return it.',
      'Carbon dioxide and methane are greenhouse gases that trap heat. Burning fossil fuels and cutting down forests add carbon dioxide, causing global warming and climate change. Recycling saves raw materials and energy.'
    ],
    questions: [
      { q: 'Granite is made of large interlocking crystals. How did it form?', choices: ['From layers of sediment pressed together', 'From magma that cooled slowly underground', 'From limestone heated under pressure', 'From the shells of sea creatures'], a: 1, why: 'Granite is an igneous rock. Magma cooling slowly underground gives crystals time to grow large.' },
      { q: 'Which of these is a metamorphic rock?', choices: ['Granite', 'Sandstone', 'Marble', 'Basalt'], a: 2, why: 'Marble forms when limestone is changed by heat and pressure. Granite and basalt are igneous; sandstone is sedimentary.' },
      { q: 'Why is recycling aluminium cans better than making new aluminium from ore?', choices: ['It uses much less energy and saves the ore', 'Recycled aluminium is a different element', 'It produces more carbon dioxide', 'It makes the cans heavier'], a: 0, why: 'Recycling aluminium uses a small fraction of the energy needed to extract it from its ore, and the limited ore lasts longer.' },
      { q: 'Which gas makes up about 78% of the air?', choices: ['Oxygen', 'Carbon dioxide', 'Argon', 'Nitrogen'], a: 3, why: 'Nitrogen makes up about 78% of the air. Oxygen is about 21%.' },
      { q: 'Air is about 21% oxygen. What volume of oxygen is in 500 cm³ of air, in cm³?', type: 'num', a: 105, unit: 'cm³', why: '21% of 500 = 21 ÷ 100 × 500 = 105 cm³.' },
      { q: 'Which process removes carbon dioxide from the atmosphere?', choices: ['Combustion', 'Photosynthesis', 'Respiration', 'Decomposition'], a: 1, why: 'Plants and algae take in carbon dioxide for photosynthesis. The other three processes release carbon dioxide.' },
      { q: 'How does burning fossil fuels contribute to climate change?', choices: ['It makes holes in the sky that let in more sunlight', 'It uses up the nitrogen in the air', 'It cools the oceans', 'It releases carbon dioxide, a greenhouse gas that traps heat in the atmosphere'], a: 3, why: 'Extra carbon dioxide increases the greenhouse effect, so more heat is trapped and the Earth\'s average temperature rises.' },
      { q: 'What is the name of the process in which rock is broken down into smaller pieces where it is, by wind, rain, ice or living things?', type: 'text', a: ['weathering'], why: 'Weathering breaks rock down without moving it (e.g. freeze–thaw). Erosion is when the pieces are worn away and carried off.' }
    ] },

  // ───────────────────────── PHYSICS ─────────────────────────

  { id: 'y8-forces', year: 8, strand: 'Physics', title: 'Forces and motion',
    learn: [
      'Forces are pushes or pulls, measured in newtons (N), e.g. weight, friction, air resistance and upthrust. Balanced forces: an object stays still or keeps moving at a steady speed. Unbalanced forces: it speeds up, slows down or changes direction.',
      'The resultant force is the overall force. Add forces acting in the same direction; subtract forces acting in opposite directions.',
      'Weight = mass × gravitational field strength (W = m × g). On Earth, g = 10 N/kg. Mass (kg) is the same everywhere; weight (N) changes with g.',
      'Speed = distance ÷ time (m/s). On a distance–time graph, a flat line means stationary, a straight sloping line means steady speed and a steeper line means faster.',
      'Pressure = force ÷ area (N/m², also called pascals, Pa). A sharp knife has a small area, so a large pressure; snowshoes have a large area, so a small pressure.'
    ],
    questions: [
      { q: 'What is the name of the force that acts when two surfaces slide or rub against each other, slowing objects down?', type: 'text', a: ['friction', 'frictional force', 'friction force', 'the friction force'], why: 'Friction acts in the opposite direction to the motion when surfaces rub together. Air resistance is a similar force caused by moving through air.' },
      { q: 'A car has a driving force of 800 N forwards and 300 N of friction and air resistance backwards. What is the resultant force?', choices: ['1100 N forwards', '500 N backwards', '0 N', '500 N forwards'], a: 3, why: 'The forces act in opposite directions, so subtract: 800 − 300 = 500 N in the direction of the larger force (forwards).' },
      { q: 'An apple has a mass of 0.2 kg. What is its weight in N? (Use g = 10 N/kg.)', type: 'num', a: 2, unit: 'N', why: 'W = m × g = 0.2 × 10 = 2 N.' },
      { q: 'A cyclist travels 300 m in 60 s. What is her average speed in m/s?', type: 'num', a: 5, unit: 'm/s', why: 'Speed = distance ÷ time = 300 ÷ 60 = 5 m/s.' },
      { q: 'On a distance–time graph, what does a horizontal (flat) line show?', choices: ['The object is speeding up', 'The object is moving at a steady speed', 'The object is stationary', 'The object is slowing down'], a: 2, why: 'A flat line means the distance is not changing as time passes, so the object is not moving.' },
      { q: 'A skydiver is falling at a steady speed. What can you say about the forces on her?', choices: ['Her weight and the air resistance are balanced', 'Her weight is bigger than the air resistance', 'The air resistance is bigger than her weight', 'There are no forces acting on her'], a: 0, why: 'A steady speed means the resultant force is zero, so air resistance upwards equals weight downwards. This is terminal velocity.' },
      { q: 'A box weighing 600 N rests on the floor on an area of 2 m². What pressure does it exert, in N/m²?', type: 'num', a: 300, unit: 'N/m²', why: 'Pressure = force ÷ area = 600 ÷ 2 = 300 N/m² (300 Pa).' },
      { q: 'Why do snowshoes stop you sinking into deep snow?', choices: ['They make you lighter', 'They melt the snow beneath you', 'They spread your weight over a larger area, so the pressure is lower', 'They increase the pressure on the snow'], a: 2, why: 'Pressure = force ÷ area. Your weight is the same, but a larger area means less pressure on the snow.' }
    ] },

  { id: 'y9-energy', year: 9, strand: 'Physics', title: 'Energy',
    learn: [
      'Energy is held in stores: kinetic, gravitational potential, elastic, thermal, chemical, magnetic, electrostatic and nuclear. It is transferred by heating, by forces, by electric current, and by light and sound.',
      'Conservation of energy: energy cannot be created or destroyed, only transferred between stores. Some is always wasted, usually to the thermal store of the surroundings.',
      'Power is the rate of energy transfer: power (W) = energy (J) ÷ time (s). 1 kilowatt (kW) = 1000 W.',
      'Fossil fuels (coal, oil, natural gas) are non-renewable and release carbon dioxide when burned. Renewable resources (solar, wind, hydroelectric, tidal, geothermal, biomass) will not run out.',
      'Cost of electricity = power (kW) × time (h) × price per kWh.'
    ],
    questions: [
      { q: 'Which energy store does a stretched elastic band have?', choices: ['Kinetic', 'Elastic', 'Chemical', 'Nuclear'], a: 1, why: 'Stretching or squashing an object stores energy in its elastic store, which is released when it springs back.' },
      { q: 'A ball rolls down a hill from rest. Which energy transfer mainly happens?', choices: ['Kinetic → gravitational potential', 'Chemical → thermal', 'Gravitational potential → kinetic', 'Elastic → chemical'], a: 2, why: 'As the ball loses height its gravitational potential store decreases, and as it speeds up its kinetic store increases.' },
      { q: 'What does the law of conservation of energy say?', choices: ['Energy can be created but not destroyed', 'Energy is used up when a device is switched on', 'We should switch off lights to save energy', 'Energy cannot be created or destroyed, only transferred between stores'], a: 3, why: 'The total amount of energy stays the same; it is just moved between stores, though some ends up wasted as thermal energy.' },
      { q: 'A kettle transfers 60 000 J of energy in 30 s. What is its power in W?', type: 'num', a: 2000, unit: 'W', why: 'Power = energy ÷ time = 60 000 ÷ 30 = 2000 W (2 kW).' },
      { q: 'A 2 kW heater is used for 3 hours. Electricity costs 30p per kWh. What is the cost, in pence?', type: 'num', a: 180, unit: 'p', why: 'Cost = power × time × price = 2 kW × 3 h × 30p = 180p (£1.80).' },
      { q: 'A 100 W lamp is switched on for 60 s. How much energy does it transfer, in J?', type: 'num', a: 6000, unit: 'J', why: 'Energy = power × time = 100 × 60 = 6000 J.' },
      { q: 'Which of these is a renewable energy resource?', choices: ['Wind', 'Coal', 'Natural gas', 'Oil'], a: 0, why: 'Wind will not run out. Coal, natural gas and oil are fossil fuels, which took millions of years to form and are non-renewable.' },
      { q: 'In most energy transfers some energy is wasted. Which store does wasted energy usually end up in?', type: 'text', a: ['thermal', 'thermal store', 'the thermal store', 'thermal energy', 'thermal energy store', 'heat', 'heat energy'], why: 'Wasted energy usually warms the surroundings, increasing their thermal store, e.g. a phone charger getting warm.' }
    ] },

  { id: 'y8-waves', year: 8, strand: 'Physics', title: 'Waves: sound and light',
    learn: [
      'Sound is caused by vibrations and needs a medium (solid, liquid or gas) to travel through — it cannot travel through a vacuum. In air it travels at about 340 m/s; it is fastest in solids.',
      'Frequency (waves per second, in hertz, Hz) sets the pitch: higher frequency = higher pitch. Amplitude sets the loudness: bigger amplitude = louder. Humans hear about 20 Hz to 20 000 Hz.',
      'Light can travel through a vacuum at 300 000 km/s — far faster than sound. That is why you see lightning before you hear thunder.',
      'Reflection: angle of incidence = angle of reflection (measured from the normal). Refraction: light changes speed and bends when it passes into a different material, e.g. from air into glass.',
      'White light is a mixture of colours (red, orange, yellow, green, blue, indigo, violet). Objects reflect their own colour and absorb the rest. A filter only lets its own colour through.'
    ],
    questions: [
      { q: 'A guitar string is made to vibrate with a higher frequency. How does the sound change?', choices: ['It gets higher in pitch', 'It gets louder', 'It gets quieter', 'It gets lower in pitch'], a: 0, why: 'Frequency controls pitch: more vibrations per second give a higher-pitched note.' },
      { q: 'What does the amplitude of a sound wave affect?', choices: ['Its pitch', 'Its speed in air', 'Its frequency', 'Its loudness'], a: 3, why: 'A bigger amplitude means bigger vibrations carrying more energy, so the sound is louder.' },
      { q: 'Why can sound not travel through space?', choices: ['Space is too cold', 'Gravity pulls the sound back', 'Space is a vacuum, so there are no particles to pass on the vibrations', 'Sunlight blocks the sound'], a: 2, why: 'Sound travels by particles passing vibrations to each other. In a vacuum there are no particles.' },
      { q: 'Sound travels at 340 m/s in air. How far does sound travel in 3 s, in m?', type: 'num', a: 1020, unit: 'm', why: 'Distance = speed × time = 340 × 3 = 1020 m.' },
      { q: 'During a storm, why do you see lightning before you hear the thunder?', choices: ['Light travels much faster than sound', 'Thunder is made after the lightning', 'Sound travels faster than light', 'Your eyes work faster than your ears'], a: 0, why: 'Both are made at the same moment, but light (300 000 km/s) arrives almost instantly while sound (about 340 m/s) takes longer.' },
      { q: 'A ray of light hits a mirror with an angle of incidence of 35°. What is the angle of reflection, in degrees?', type: 'num', a: 35, unit: '°', why: 'The law of reflection says angle of incidence = angle of reflection, so it is 35°.' },
      { q: 'White light passes through a green filter and then shines on a red apple. What colour does the apple look?', choices: ['Red', 'Green', 'Black', 'Yellow'], a: 2, why: 'Only green light gets through the filter. The red apple absorbs green and reflects only red, so no light is reflected and it looks black.' },
      { q: 'What is the name for the bending of light as it passes from one material into another, such as from air into water?', type: 'text', a: ['refraction', 'refracting'], why: 'Refraction happens because light changes speed when it enters a different material, which makes it change direction.' }
    ] },

  { id: 'y9-electricity', year: 9, strand: 'Physics', title: 'Electricity and magnetism',
    learn: [
      'Current is the flow of charge, measured in amps (A) with an ammeter connected in series. Potential difference (voltage) is measured in volts (V) with a voltmeter connected in parallel.',
      'Resistance (in ohms, Ω) is how much a component opposes the current: V = I × R, so R = V ÷ I and I = V ÷ R.',
      'Series circuit: the current is the same everywhere and the potential difference is shared between components. Parallel circuit: each branch gets the full potential difference and the current splits between branches.',
      'Like magnetic poles repel; unlike poles attract. Field lines go from north to south. Iron, nickel and cobalt are magnetic materials.',
      'An electromagnet is a coil of wire carrying a current, usually around an iron core. It can be switched off, and is made stronger with more turns, a bigger current or an iron core.'
    ],
    questions: [
      { q: 'A current of 2 A flows through a lamp with a resistance of 6 Ω. What is the potential difference across it, in V?', type: 'num', a: 12, unit: 'V', why: 'V = I × R = 2 × 6 = 12 V.' },
      { q: 'A resistor has a potential difference of 12 V across it and a current of 3 A through it. What is its resistance, in Ω?', type: 'num', a: 4, unit: 'Ω', why: 'R = V ÷ I = 12 ÷ 3 = 4 Ω.' },
      { q: 'Name one metal element that is attracted to a magnet.', type: 'text', a: ['iron', 'nickel', 'cobalt'], why: 'Iron, nickel and cobalt are the magnetic elements. Steel is magnetic because it is mostly iron. Most metals, such as copper and aluminium, are not magnetic.' },
      { q: 'How should an ammeter be connected to measure the current through a lamp?', choices: ['In series with the lamp', 'In parallel with the lamp', 'Either way gives the same reading', 'It is not connected; it is just held near the wire'], a: 0, why: 'The ammeter must be in series so that the same current that flows through the lamp also flows through the ammeter.' },
      { q: 'Two identical lamps are connected in series to a 6 V battery. What is the potential difference across each lamp?', choices: ['6 V', '12 V', '3 V', '0 V'], a: 2, why: 'In series the potential difference is shared. The lamps are identical, so each gets 6 ÷ 2 = 3 V.' },
      { q: 'Why are the lights in a house wired in parallel rather than in series?', choices: ['Because it uses less wire', 'So each light can be switched on and off separately, and if one bulb breaks the others stay on', 'So the lights share the voltage and glow more dimly', 'So the current is the same in every light'], a: 1, why: 'Each parallel branch has its own path to the supply, so lights can be controlled separately and each gets the full potential difference.' },
      { q: 'Which statement about magnets is correct?', choices: ['Like poles attract each other', 'Unlike poles repel each other', 'All metals are attracted to magnets', 'Magnetic field lines go from the north pole to the south pole'], a: 3, why: 'Field lines are drawn from north to south. Like poles repel, unlike poles attract, and only some metals are magnetic.' },
      { q: 'Which change would make an electromagnet weaker?', choices: ['Adding more turns of wire to the coil', 'Increasing the current', 'Removing the iron core', 'Using a battery with a higher voltage'], a: 2, why: 'An iron core greatly strengthens the magnetic field. The other three changes would make it stronger.' }
    ] },

  { id: 'y7-space', year: 7, strand: 'Physics', title: 'Space',
    learn: [
      'Gravity is a force of attraction between masses. The bigger the mass, the stronger its gravity; it gets weaker with distance. Gravity keeps planets in orbit around the Sun and moons around planets.',
      'Weight = mass × gravitational field strength. g is 10 N/kg on Earth but only about 1.6 N/kg on the Moon, so you weigh less there — but your mass stays the same.',
      'The Earth spins on its axis once every 24 hours, giving day and night. It orbits the Sun once every 365¼ days (one year). The Moon orbits the Earth about once a month.',
      'Seasons happen because the Earth\'s axis is tilted. In summer your hemisphere is tilted towards the Sun, so days are longer and sunlight is more concentrated.',
      'Our solar system has one star (the Sun) and 8 planets: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune. A light year is the distance light travels in one year — used to measure distances to stars and galaxies.'
    ],
    questions: [
      { q: 'An astronaut has a mass of 80 kg. What is her weight on Earth, in N? (Use g = 10 N/kg.)', type: 'num', a: 800, unit: 'N', why: 'W = m × g = 80 × 10 = 800 N.' },
      { q: 'On the Moon, g is 1.6 N/kg. What does a 50 kg astronaut weigh on the Moon, in N?', type: 'num', a: 80, unit: 'N', why: 'W = m × g = 50 × 1.6 = 80 N — much less than the 500 N she would weigh on Earth (using g = 10 N/kg).' },
      { q: 'An astronaut travels from the Earth to the Moon. What happens to her mass?', choices: ['It decreases', 'It stays the same', 'It increases', 'It becomes zero'], a: 1, why: 'Mass is the amount of matter in her body, which does not change. Only her weight changes, because g is smaller on the Moon.' },
      { q: 'What causes day and night on Earth?', choices: ['The Sun orbiting the Earth', 'The Moon blocking the Sun', 'The Earth orbiting the Sun', 'The Earth spinning on its axis'], a: 3, why: 'The Earth rotates once every 24 hours. The side facing the Sun has day; the side facing away has night.' },
      { q: 'What causes the seasons?', choices: ['The tilt of the Earth\'s axis as it orbits the Sun', 'The Earth getting much closer to the Sun in summer', 'The Sun getting hotter in summer', 'The Moon blocking sunlight in winter'], a: 0, why: 'Because of the tilt, each hemisphere leans towards the Sun for part of the year, giving longer days and more concentrated sunlight (summer).' },
      { q: 'What is a light year?', choices: ['The time it takes light to travel from the Sun to the Earth', 'The time it takes the Earth to orbit the Sun', 'The distance light travels in one year', 'A measure of how bright a star is'], a: 2, why: 'A light year is a distance (about 9.5 million million km), used because distances to stars are enormous.' },
      { q: 'Which planet is closest to the Sun?', choices: ['Venus', 'Mercury', 'Mars', 'Earth'], a: 1, why: 'The order from the Sun is Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.' },
      { q: 'What force keeps the planets in orbit around the Sun?', type: 'text', a: ['gravity', 'gravitational force', 'gravitational attraction', 'the force of gravity', 'gravitation'], why: 'The Sun\'s huge mass gives it strong gravity, which constantly pulls the planets towards it and keeps them moving in orbits.' }
    ] }
);
