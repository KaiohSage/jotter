// Jotter — original reading passages for Years 6–9 (ages 10–14), plus placement snippets.
// All passages are original writing. Apostrophes inside text use ’ so the JS strings stay valid.
(window.READING = window.READING || []).push(

  // ───────────────────────────── LEVEL 6 ─────────────────────────────

  { id: 'l6-the-night-the-river-rose', level: 6, genre: 'Fiction', title: 'The Night the River Rose',
    blurb: 'A flood, a precious boat and a frightened neighbour. Kofi has one minute to choose.',
    sections: [
      'The rain had been falling for three days when Kofi woke to a sound he had never heard before: the river talking.\n\nNormally the Wend slid past the bottom of Grandad’s garden as quietly as a cat. Tonight it was gurgling and slapping, as if it were angry about something. Kofi pulled back the curtain. Under the orange glow of the streetlight, the lawn had vanished. In its place lay a sheet of black water, wrinkled by the wind, and it was creeping towards the house.\n\nAt the end of the garden, Grandad’s rowing boat was straining at its rope like a dog on a lead.',
      'Kofi knew how much that boat mattered. Grandad had built it himself, plank by plank, the summer before Grandma died, and he had painted her name on the side in careful blue letters: AMA. Every Sunday he rowed it up to the old mill and back, whistling the same tune. If the rope snapped, the boat would be swept away for ever.\n\nKofi didn’t stop to wake him. He pulled his wellies on over his pyjamas, grabbed the torch from its hook and slipped out of the back door. The icy water swallowed his boots at once. He waded down the garden, his torch beam bouncing, and had almost reached the boat when he heard it: a thin, frightened voice calling for help.',
      'It came from next door. Mrs Hollis was eighty-seven and used a walking frame. Her bungalow sat lower than Grandad’s house, and Kofi could see water already lapping at her front step. A candle flickered in her window.\n\nKofi looked at the boat. The knot was slipping; he could see it. One minute — that was all he needed to tie it tighter. But Mrs Hollis called again, and this time her voice cracked.\n\nHe turned his back on the boat.\n\nBy the time he had banged on her door, helped her up from her armchair and guided her, step by careful step, through the water to Grandad’s house, the end of the garden was empty. The rope trailed loose in the current. Ama was gone.',
      'Grandad was standing in the hallway in his dressing gown, his face grey. Kofi waited for him to shout. Instead, Grandad wrapped a towel round Mrs Hollis, put the kettle on, and then pulled Kofi into a hug so tight that it squeezed the breath out of him.\n\n“A boat is just wood and paint,” he said quietly. “Your grandma would have done exactly the same.”\n\nThe next morning, the water drained away, leaving a stinking brown tidemark on every wall. And there, three gardens away, sitting upside down in the vicar’s hedge without a single scratch on her, was Ama.'
    ],
    checks: [
      { q: 'What woke Kofi up?', choices: ['A clap of thunder', 'Grandad calling his name', 'The sound of the river'], a: 2 },
      { q: 'Who built the rowing boat?', choices: ['Grandad', 'Kofi', 'The vicar'], a: 0 },
      { q: 'What did Mrs Hollis use to help her walk?', choices: ['A stick', 'A walking frame', 'A wheelchair'], a: 1 },
      { q: 'Where was the boat found the next morning?', choices: ['At the old mill', 'Floating in the river', 'In the vicar’s hedge'], a: 2 }
    ],
    questions: [
      { q: 'The boat was “straining at its rope like a dog on a lead”. What does “straining” suggest?', choices: ['The boat was sinking slowly', 'The boat was pulling hard to break free', 'The boat was perfectly still', 'The rope was old and dirty'], a: 1, skill: 'vocab',
        why: 'To strain is to pull with great effort. The simile of a dog pulling on its lead shows the boat being tugged hard by the water, as if it wants to escape.' },
      { q: 'The writer describes the river as “talking” and “angry”. What is the effect of this?', choices: ['It shows the river is calm and friendly', 'It tells us Kofi is still dreaming', 'It makes the river seem small and harmless', 'It makes the river seem alive and threatening'], a: 3, skill: 'author',
        why: 'This is personification. Giving the river human feelings like anger makes it seem like a dangerous creature, which builds tension from the very first line.' },
      { q: 'Why was the boat especially precious to Grandad?', choices: ['It was the fastest boat on the river', 'He built it before Grandma died and named it after her', 'It cost him a lot of money', 'He needed it to get to work'], a: 1, skill: 'infer',
        why: 'The text says he built it “the summer before Grandma died” and painted “her name on the side”. The boat is a way of remembering her, so losing it would be like losing part of her.' },
      { q: 'Why has the writer put “He turned his back on the boat.” in a paragraph on its own?', choices: ['To show this is a less important moment', 'To describe what the boat looked like', 'To make Kofi’s decision stand out as the turning point', 'To slow down the flood'], a: 2, skill: 'author',
        why: 'A one-sentence paragraph stands out on the page. It makes the reader pause on the exact moment Kofi chooses Mrs Hollis over the boat.' },
      { q: 'Kofi “waited for him to shout”. What does this tell us about how Kofi felt?', choices: ['He was worried Grandad would be angry about the boat', 'He was excited to tell Grandad his news', 'He thought Grandad was still asleep', 'He was cross with Mrs Hollis'], a: 0, skill: 'infer',
        why: 'Kofi expects shouting because he knows how much the boat meant. He is nervous that Grandad will be upset with him for losing it.' },
      { q: 'Which sentence best sums up the message of the story?', choices: ['Rivers are dangerous at night', 'Always tie knots properly', 'Never leave the house in a storm', 'People matter more than possessions'], a: 3, skill: 'summarise',
        why: 'Kofi chooses to help a person instead of saving the boat, and Grandad agrees: “A boat is just wood and paint.” The story shows that people matter more than things.' }
    ],
    write: { prompt: 'How does the writer make the moment when Kofi chooses between the boat and Mrs Hollis tense? Use at least one quotation from the text.', minWords: 50,
      success: ['Make a clear point about how tension is built', 'Use a short quotation from the text', 'Explain how the words make the reader feel', 'Write in full sentences with accurate punctuation'],
      keywords: ['tension', 'suggests', 'reader', 'slipping', 'one minute', 'short sentence', 'choice'],
      model: 'The writer builds tension by showing that Kofi has very little time. The knot “was slipping”, and Kofi thinks, “One minute — that was all he needed.” This suggests that he could still save the boat, so the reader is desperate to know what he will choose. Then Mrs Hollis’s “voice cracked”, which shows she is really frightened. Finally, the short sentence “He turned his back on the boat.” sits on its own, which makes the reader stop and feel how hard the decision was.' },
    vocab: [
      { word: 'straining', meaning: 'pulling or pushing with a lot of effort' },
      { word: 'current', meaning: 'the flow of water moving in one direction' },
      { word: 'bungalow', meaning: 'a house with only one floor' },
      { word: 'tidemark', meaning: 'a dirty line showing how high water reached' }
    ] },

  { id: 'l6-meet-the-water-bear', level: 6, genre: 'Non-fiction', title: 'Meet the Water Bear',
    blurb: 'It is barely visible without a microscope, has eight legs and has survived a trip into space.',
    sections: [
      'Imagine an animal that can survive being frozen, dried out and even sent into space. It is not a superhero from a comic. It is real, it has eight legs, and there could be thousands of them living in the moss outside your front door.\n\nMeet the tardigrade, also known as the water bear. Most tardigrades are about half a millimetre long, so you would need a microscope to see one properly. Under the lens, they look oddly cute: a plump, wrinkled body, a round little head and eight stubby legs, each ending in tiny claws. They waddle along like miniature bears, which is how they earned their nickname.',
      'The first person to describe them was a German pastor called Johann Goeze, in 1773. He called them “little water bears”, and the name stuck. Since then, scientists have found more than a thousand different species. They live almost everywhere: in moss and lichen, on high mountains, in hot springs, at the bottom of the deep sea and even in Antarctica.\n\nTardigrades need a thin film of water around them to move, feed and breed. So what happens when their home dries out? This is where their real superpower begins.',
      'As the water disappears, a tardigrade pulls in its head and legs and curls up into a dry, shrivelled ball called a tun. It loses almost all the water in its body, and its life processes slow down until they have nearly stopped. In this state, it can wait for years. Add water, and within hours the tun swells, the legs reappear and the water bear wanders off as if nothing has happened.\n\nIn 2007, scientists sent dried-out tardigrades into orbit and exposed them to space for ten days. When they came back to Earth and were given water, many of them woke up. Some even laid eggs that hatched. In 2016, researchers in Japan reported that they had revived tardigrades frozen in a sample of Antarctic moss for more than thirty years.',
      'Tardigrades are not completely indestructible. When they are active, they are quite delicate. However, their talent for shutting down and waiting out danger has made them famous. Scientists are now studying the special proteins that protect their bodies while they are dried out. They hope these could one day help us store vaccines and medicines without needing a fridge.\n\nIf you want to meet a water bear yourself, collect a little moss, soak it in water overnight and look at the water under a microscope. Be patient. One of the toughest animals on Earth might be waving its tiny claws back at you.'
    ],
    checks: [
      { q: 'How many legs does a tardigrade have?', choices: ['Six', 'Eight', 'Ten'], a: 1 },
      { q: 'Who first described tardigrades in 1773?', choices: ['A German pastor', 'A Japanese scientist', 'An astronaut'], a: 0 },
      { q: 'What is a “tun”?', choices: ['A type of moss', 'A tardigrade egg', 'A dry, curled-up ball'], a: 2 },
      { q: 'What do scientists hope tardigrade proteins could help us store?', choices: ['Food for astronauts', 'Vaccines and medicines', 'Water in deserts'], a: 1 }
    ],
    questions: [
      { q: '“They waddle along like miniature bears.” What does “waddle” mean here?', choices: ['Run very fast', 'Swim through water', 'Walk with short, swaying steps', 'Jump from place to place'], a: 2, skill: 'vocab',
        why: 'To waddle is to walk with short steps while swaying from side to side, like a duck or a chubby bear cub. It fits the tardigrade’s “plump” body and “stubby legs”.' },
      { q: 'Why does the writer begin with “Imagine an animal that can survive being frozen, dried out and even sent into space”?', choices: ['To hook the reader by making them curious', 'To explain how to use a microscope', 'To prove that tardigrades are superheroes', 'To list where tardigrades live'], a: 0, skill: 'author',
        why: 'Asking the reader to “imagine” something amazing grabs their attention and makes them want to find out which animal could possibly do all of this.' },
      { q: '“This is where their real superpower begins.” What is the effect of this sentence at the end of the second section?', choices: ['It tells the reader the article is finished', 'It shows tardigrades are not real', 'It explains exactly what a tun is', 'It makes the reader want to read on to discover the superpower'], a: 3, skill: 'author',
        why: 'It is a cliffhanger. The writer hints that something exciting is coming but does not explain it yet, so the reader keeps reading.' },
      { q: 'Why did the scientists give the tardigrades water when they came back from space?', choices: ['To clean the dust off them', 'To see if they would come back to life from their dried-out state', 'Because they were thirsty after the flight', 'To make them grow bigger'], a: 1, skill: 'infer',
        why: 'The tardigrades were sent up “dried-out”, as tuns. The third section explains that adding water wakes a tun up, so the scientists were testing whether they had survived.' },
      { q: '“Tardigrades are not completely indestructible.” What does “indestructible” mean?', choices: ['Impossible to destroy', 'Impossible to find', 'Very tiny', 'Able to fly'], a: 0, skill: 'vocab',
        why: 'The prefix “in-” means “not”, and “destructible” means able to be destroyed. The writer is reminding us that, although tough, tardigrades can still die.' },
      { q: 'Which would be the best subheading for the third section?', choices: ['Where water bears live', 'Who named the water bear', 'How water bears survive drying out', 'How to find a water bear'], a: 2, skill: 'summarise',
        why: 'The third section explains how a tardigrade becomes a tun, waits for years and then wakes up, and gives examples from space and Antarctica. It is all about surviving.' }
    ],
    write: { prompt: 'Write an information paragraph for a younger child explaining why tardigrades are so amazing. Use at least three facts from the text, in your own words.', minWords: 50,
      success: ['Start with a hook to grab the reader’s interest', 'Include at least three accurate facts from the text', 'Put the facts in your own words', 'Use clear sentences and accurate punctuation'],
      keywords: ['tardigrade', 'water bear', 'eight legs', 'tun', 'space', 'microscope', 'survive'],
      model: 'Did you know there is a tiny animal that can survive in space? It is called a tardigrade, or water bear. It is so small that you need a microscope to see it, and it has eight chubby legs with little claws. When its home dries out, it curls up into a ball called a tun and waits, sometimes for years, until water comes back. Scientists even sent some into space, and many of them woke up again afterwards!' },
    vocab: [
      { word: 'plump', meaning: 'rounded and slightly fat' },
      { word: 'lichen', meaning: 'a crusty, plant-like growth found on rocks, walls and trees' },
      { word: 'species', meaning: 'a group of living things of the same kind that can breed together' },
      { word: 'revived', meaning: 'brought back to life or to full strength' },
      { word: 'delicate', meaning: 'easily damaged or hurt' }
    ] },

  { id: 'l6-operation-cake', level: 6, genre: 'Fiction', title: 'Operation Cake',
    blurb: 'A surprise party, a very greedy spaniel and sixty-six minutes to fix a disaster.',
    sections: [
      'There are lots of ways to ruin a surprise party. Forgetting to invite anyone is one. Shouting “SURPRISE!” at the postman is another. But my little brother Leo and I found a brand-new way, and it involved a dog, a door and a cake that cost forty-five pounds.\n\nThe cake was for Mum’s fortieth birthday. Dad had ordered it specially: three layers of chocolate sponge, covered in glossy icing, with MUM in silver letters on top. It sat on the kitchen table, waiting. Dad had gone to collect Grandma. Mum was at her yoga class. Leo and I had two jobs: keep the house tidy and keep the kitchen door shut.',
      'We did the first job brilliantly.\n\nThe second job went wrong at 3.52 p.m., when Leo went to fetch a juice and forgot to close the door behind him. By 3.54 p.m., Biscuit, our extremely greedy spaniel, was standing on a kitchen chair with chocolate on his ears. Half the cake was gone. The other half looked as if it had been dragged through a hedge backwards. The silver letters now just said U.\n\nLeo stared at it. “Maybe she won’t notice,” he whispered.\n\n“Leo,” I said, “there is a dog-shaped hole in it.”\n\nMum would be home at five o’clock. We had sixty-six minutes.',
      'Our first plan was to fix it. We scooped out the slobbery bit and filled the gap with digestive biscuits and squirty cream. It looked like a crime scene.\n\nOur second plan was to bake a brand-new cake. We found a recipe on the back of a flour bag, tipped flour, sugar and eggs into a bowl and stirred as if our lives depended on it. Some of the flour ended up on the ceiling. I still don’t know how. Unfortunately, neither of us had ever baked anything before, and we had forgotten to turn the oven on.\n\nAt twenty to five, we heard a key in the front door. Mum was home. Early.',
      'She walked into the kitchen and froze. There was flour on the ceiling. There was a bowl of grey, lumpy mixture on the table. There was a cake with a dog-shaped hole in it, and there was Biscuit, licking his nose and looking extremely pleased with himself.\n\nI waited for the explosion. Instead, Mum started to laugh. She laughed so hard that she had to sit down on the floor, and Biscuit climbed into her lap to join in.\n\n“This,” she gasped, “is the best birthday present anyone has ever given me.”\n\nWhen Dad, Grandma and the guests arrived, they found Mum, Leo and me sitting on the kitchen floor, eating the last un-licked corner of cake with our fingers. Biscuit was not allowed any.'
    ],
    checks: [
      { q: 'Why had Dad ordered the cake?', choices: ['For Leo’s birthday', 'For Mum’s fortieth birthday', 'For a school fair'], a: 1 },
      { q: 'What kind of dog is Biscuit?', choices: ['A spaniel', 'A poodle', 'A terrier'], a: 0 },
      { q: 'What had the children forgotten to do when baking?', choices: ['Add the eggs', 'Buy more sugar', 'Turn the oven on'], a: 2 },
      { q: 'How did Mum react when she saw the kitchen?', choices: ['She shouted at them', 'She burst into tears', 'She laughed until she had to sit down'], a: 2 }
    ],
    questions: [
      { q: 'Why does the writer begin with a list of “ways to ruin a surprise party”?', choices: ['To give advice about planning parties', 'To create humour and make the reader curious about what went wrong', 'To show that the narrator is a careful planner', 'To describe the cake in detail'], a: 1, skill: 'author',
        why: 'The silly examples, like shouting “SURPRISE!” at the postman, are funny. Then the narrator says they found “a brand-new way”, which makes us want to know what happened.' },
      { q: '“We did the first job brilliantly.” What does this short sentence suggest?', choices: ['That the second job went badly', 'That everything went perfectly', 'That Leo did all the work', 'That the house was very messy'], a: 0, skill: 'infer',
        why: 'By saying only the first job went well, the narrator hints that the second job (keeping the door shut) did not. The very next paragraph proves it.' },
      { q: 'What does it mean that the cake looked “as if it had been dragged through a hedge backwards”?', choices: ['It had leaves stuck on it', 'It had been cut very neatly', 'It had been left outside', 'It was very messy and damaged'], a: 3, skill: 'vocab',
        why: '“Dragged through a hedge backwards” is a saying used for something that looks very untidy. Here it tells us the remaining half of the cake was a wreck.' },
      { q: 'Which of these happened FIRST?', choices: ['Mum came home early', 'Leo forgot to close the kitchen door', 'The children filled the gap with biscuits and cream', 'Mum sat on the floor laughing'], a: 1, skill: 'sequence',
        why: 'Leo leaving the door open at 3.52 p.m. caused everything else: Biscuit ate the cake, the children tried to fix it, and then Mum came home.' },
      { q: 'In the last section, the writer begins three sentences with “There was…”. What is the effect?', choices: ['It makes the kitchen sound tidy', 'It slows the story down because nothing is happening', 'It builds up a list of disasters, so we see the chaos through Mum’s eyes', 'It shows the narrator is confused'], a: 2, skill: 'author',
        why: 'Repeating “There was…” piles up one disaster after another, like Mum noticing each one as she looks around. The list gets funnier as it goes, ending with the dog.' },
      { q: 'Biscuit is “looking extremely pleased with himself”. Why is this funny?', choices: ['The dog caused the whole disaster but seems proud of it', 'The dog is wearing a party hat', 'The dog helped bake the new cake', 'The dog is sad and hungry'], a: 0, skill: 'infer',
        why: 'Biscuit ate half the cake and made the mess possible, yet he looks smug instead of guilty. The contrast between the disaster and his happy face makes us laugh.' }
    ],
    write: { prompt: 'Write a short diary entry from Mum’s point of view about coming home to the kitchen. Show how her feelings change from shock to laughter.', minWords: 50,
      success: ['Write in the first person as Mum', 'Show how her feelings change', 'Include details from the story', 'Use paragraphs and accurate punctuation'],
      keywords: ['shocked', 'flour', 'biscuit', 'laughed', 'cake', 'kitchen', 'birthday'],
      model: 'Dear Diary,\n\nToday was my fortieth birthday, and I will never forget it. When I opened the kitchen door, I froze. There was flour on the ceiling, a bowl of grey sludge on the table and a cake with a dog-shaped hole in it. Biscuit looked very proud of himself.\n\nFor a second I felt furious. Then I saw the children’s worried faces and the squirty cream, and I started to laugh. I laughed so much I had to sit on the floor. It was the best present ever.' },
    vocab: [
      { word: 'glossy', meaning: 'smooth and shiny' },
      { word: 'extremely', meaning: 'very, very; to a great degree' },
      { word: 'crime scene', meaning: 'a place where something bad has happened (used here as a joke)' },
      { word: 'explosion', meaning: 'here, a sudden burst of anger' }
    ] },

  // ───────────────────────────── LEVEL 7 ─────────────────────────────

  { id: 'l7-the-map-behind-the-wallpaper', level: 7, genre: 'Fiction', title: 'The Map Behind the Wallpaper',
    blurb: 'Under the old wallpaper, Zara finds a pencil map drawn by a boy in 1941. X marks the spot.',
    sections: [
      'The wallpaper in Zara’s new bedroom was the colour of weak tea, with brown roses that seemed to stare at her. On their first Saturday in the house, Dad handed her a scraper and said, “Go on. Destroy it.”\n\nIt was the best job she had ever been given. The paper came away in long, satisfying strips, revealing pale grey plaster underneath. Zara was halfway along the wall by the window when she noticed the pencil marks.\n\nAt first she thought they were cracks. Then she saw the tiny drawn house, the wiggly line of a path, and a tree with a large, careful X beneath it. Along the top, in faded capital letters, someone had written: SECRET MAP OF ARTHUR BELL, AGED 9. 1941. DO NOT TELL GERALD.',
      'Zara read it three times. Then she ran next door for Daniel.\n\nDaniel was eleven, wore glasses held together with tape and took mysteries very seriously. He studied the map for a full minute without speaking.\n\n“The house is this house,” he said finally. “See the back door? And the path goes down the yard to the wall.”\n\n“But there’s no tree,” said Zara.\n\nThey went outside to check. The yard was mostly cracked paving, sprouting weeds. But in the far corner, exactly where the map showed the tree, there was a low, round stump, almost hidden under a tangle of ivy. Someone had cut the tree down long ago. Zara felt a prickle at the back of her neck. Whatever Arthur had buried, it might still be there.',
      'Dad lent them a trowel on one condition: they had to fill the hole in afterwards. Luckily, the ground beside the stump was bare soil.\n\nThey took turns digging. The earth was hard and full of stones, and after twenty minutes Zara’s arms ached. She was about to give up when the trowel struck something with a dull clunk.\n\nIt was a biscuit tin, its lid rusted shut and its painted pattern almost worn away. Daniel prised the lid open with a screwdriver. Inside, wrapped in a square of oilcloth, they found a toy soldier with a chipped helmet, three glass marbles, a photograph of a man in uniform and a folded piece of paper.',
      'Zara unfolded it with trembling fingers. The handwriting matched the map.\n\nTo whoever finds this, it said. My dad is away fighting, and Mum says we might be sent to the countryside because of the bombs. I am burying my best things so nothing happens to them. When Dad comes home, we will dig them up together. If you find them first, please look after them. Arthur Bell.\n\nNeither of them spoke. A blackbird sang on the wall.\n\n“He never came back for it,” Daniel said at last.\n\nZara looked at the photograph. The man was smiling, his cap pushed back on his head. She did a quick calculation. If Arthur was still alive, he would be in his nineties. It was old — but it was not impossible.\n\nZara picked up the tin. “Daniel,” she said, “how good are you at finding people?”'
    ],
    checks: [
      { q: 'What did Zara find under the wallpaper?', choices: ['A hidden door', 'A pencil-drawn map', 'An old photograph'], a: 1 },
      { q: 'What was in the corner of the yard where the map showed a tree?', choices: ['A garden shed', 'A small pond', 'An old tree stump'], a: 2 },
      { q: 'What container did they dig up?', choices: ['A biscuit tin', 'A wooden box', 'A glass jar'], a: 0 },
      { q: 'Why had Arthur buried his things?', choices: ['To hide them from his teacher', 'To keep them safe while his dad was away and bombs were falling', 'Because his mum told him to throw them away'], a: 1 }
    ],
    questions: [
      { q: 'The wallpaper roses “seemed to stare at her”. What does this suggest about how Zara felt about the room?', choices: ['She loved the old-fashioned flowers', 'She found the room slightly creepy and unwelcoming', 'She thought there were real eyes in the wall', 'She wanted to keep the wallpaper'], a: 1, skill: 'author',
        why: 'Personifying the roses as “staring” makes them sound unfriendly and watchful. It explains why Zara is so happy to “destroy” the wallpaper.' },
      { q: 'What does “DO NOT TELL GERALD” suggest about Arthur?', choices: ['Gerald was his father', 'Gerald drew the map for him', 'There was someone, perhaps a brother or friend, he wanted to keep his secret from', 'He was afraid of Gerald'], a: 2, skill: 'infer',
        why: 'People write warnings like this about someone close by who might go snooping, such as a brother. It makes Arthur feel like a real nine-year-old with real secrets.' },
      { q: '“Daniel prised the lid open with a screwdriver.” What does “prised” mean?', choices: ['Gently lifted', 'Forced open using a tool as a lever', 'Smashed into pieces', 'Carefully painted'], a: 1, skill: 'vocab',
        why: 'To prise something is to force it open by pushing a tool into a gap and levering. The lid was “rusted shut”, so it needed force.' },
      { q: '“He never came back for it,” Daniel said. What might Daniel be quietly worried about?', choices: ['That Arthur’s father did not come home from the war', 'That the tin is worth lots of money', 'That Gerald stole the treasure', 'That they will get into trouble for digging'], a: 0, skill: 'infer',
        why: 'Arthur planned to dig the tin up “when Dad comes home”. As it was never dug up, Daniel may be wondering whether Arthur’s dad was killed. The silence and the photograph add to this feeling.' },
      { q: 'Why does the writer include the detail “A blackbird sang on the wall.”?', choices: ['To show that it was early morning', 'To explain how Zara found the map', 'To show that the yard was noisy', 'To create a quiet pause that lets the sad letter sink in'], a: 3, skill: 'author',
        why: 'After the letter, “Neither of them spoke.” The small, peaceful detail of birdsong fills the silence and gives the reader time to feel the emotion of Arthur’s words.' },
      { q: 'What is Zara most likely to do next?', choices: ['Bury the tin again where she found it', 'Throw the map away', 'Try to find Arthur Bell and return his things', 'Sell the toy soldier'], a: 2, skill: 'predict',
        why: 'Zara works out Arthur might still be alive and asks Daniel “how good are you at finding people?” Arthur’s letter also asked the finder to “look after” his things.' }
    ],
    write: { prompt: 'Write the next part of the story, in which Zara and Daniel try to find Arthur Bell. Keep the same characters and build a sense of mystery.', minWords: 70,
      success: ['Carry on from where the story ends', 'Keep Zara and Daniel’s personalities consistent', 'Build suspense so the reader wonders what will happen', 'Use paragraphs and punctuate speech correctly'],
      keywords: ['arthur', 'tin', 'daniel', 'photograph', 'search', 'heart', 'door'],
      model: 'Daniel pushed his taped glasses up his nose. “Leave it to me,” he said.\n\nBy Monday he had filled half a notebook. There were three Arthur Bells in the city, but two were far too young. The third lived at Elmwood Court, a care home only four streets away.\n\nOn Saturday, Zara carried the tin up the steps, her heart thudding. A nurse led them down a corridor to a room where an old man sat by the window.\n\n“Mr Bell?” Zara asked. “I think we found something of yours.”\n\nHe looked at the rusty tin, and his hands began to shake.' },
    vocab: [
      { word: 'satisfying', meaning: 'giving a pleasant feeling of having done something well' },
      { word: 'revealing', meaning: 'showing something that was hidden' },
      { word: 'prised', meaning: 'forced open using a tool as a lever' },
      { word: 'oilcloth', meaning: 'cloth coated in oil to make it waterproof' },
      { word: 'calculation', meaning: 'working something out using numbers' }
    ] },

  { id: 'l7-the-village-the-storm-uncovered', level: 7, genre: 'Non-fiction', title: 'The Village the Storm Uncovered',
    blurb: 'In 1850, a storm in Orkney ripped open a sand dune and revealed a village older than the pyramids.',
    sections: [
      'In the winter of 1850, a ferocious storm battered Orkney, a group of islands off the northern tip of Scotland. Wind and waves pounded the Bay of Skaill. When the weather finally calmed, local people walked down to the shore to inspect the damage — and found something astonishing.\n\nThe storm had torn the grass and sand off a large mound near the beach. Sticking out of it were stone walls, neatly built from flat slabs, with no mortar holding them together. Someone, long ago, had lived here.',
      'The local landowner, William Watt, began to dig. Over the following years, he uncovered the remains of four stone houses. Later excavations revealed more, until it became clear that this was a whole village, with houses connected by low, covered passageways. It became known as Skara Brae.\n\nAt first, nobody realised how old it was. Today, using a scientific technique called radiocarbon dating, archaeologists believe that people lived there from around 3180 BC to about 2500 BC. That makes Skara Brae older than Stonehenge and older than the Great Pyramids of Giza. It is one of the best-preserved Stone Age villages in Europe.',
      'What makes Skara Brae so remarkable is its furniture. Orkney had very few trees, so the villagers built almost everything from the flat stone found along the coast. Each house was a single room with a hearth in the middle for warmth and cooking. Facing the door stood a stone dresser with shelves, perhaps to display the family’s most precious objects. On either side of the fire were box beds, which may once have been filled with heather or straw. Small stone-lined tanks set into the floor might have been used to keep shellfish fresh.\n\nThe villagers were clever builders, too. They packed their homes into midden — a thick heap of their own rubbish, such as shells, bones and ash — which acted as insulation against the bitter Atlantic wind.',
      'Nobody knows exactly why the people of Skara Brae eventually left. Some experts think the climate grew colder and wetter; others believe the community simply drifted away over time. Whatever the reason, sand slowly covered the empty houses and hid them for more than four thousand years.\n\nToday, Skara Brae is part of a UNESCO World Heritage Site, and thousands of visitors come every year to peer into homes where people cooked, slept and talked five thousand years ago. Yet the village faces a new danger. Rising sea levels and fiercer storms are eating away at the coastline. The same sea that revealed Skara Brae may one day take it back.'
    ],
    checks: [
      { q: 'When did the storm uncover the village?', choices: ['The summer of 1925', 'The spring of 1750', 'The winter of 1850'], a: 2 },
      { q: 'Who began digging at the site?', choices: ['A famous archaeologist from London', 'The local landowner, William Watt', 'A group of schoolchildren'], a: 1 },
      { q: 'Why did the villagers make their furniture from stone?', choices: ['Orkney had very few trees', 'Stone was warmer than wood', 'Wood was too expensive to buy'], a: 0 },
      { q: 'What danger does Skara Brae face today?', choices: ['Too many tourists', 'Rising sea levels and fiercer storms', 'A new road being built over it'], a: 1 }
    ],
    questions: [
      { q: '“A ferocious storm battered Orkney.” What does “battered” suggest?', choices: ['Gently washed the islands', 'Struck them again and again with great force', 'Covered them in snow', 'Passed by quickly'], a: 1, skill: 'vocab',
        why: 'To batter is to hit something repeatedly and hard. Together with “ferocious”, it shows how violent and powerful the storm was.' },
      { q: 'Why did local people find the sight “astonishing”?', choices: ['The storm had flattened their homes', 'Gold coins were scattered on the beach', 'They had not expected an ancient village to be hidden inside the mound', 'The beach had completely disappeared'], a: 2, skill: 'infer',
        why: 'They had gone to “inspect the damage” and instead found neatly built walls where they thought there was only a grassy mound. Nobody knew a village was there.' },
      { q: 'Why does the writer compare Skara Brae to Stonehenge and the Great Pyramids?', choices: ['To help readers understand how incredibly old it is by comparing it to famous ancient sites', 'To show that the same people built all three', 'To argue that Skara Brae is bigger than both', 'To persuade readers to visit Egypt'], a: 0, skill: 'author',
        why: 'Dates like “3180 BC” are hard to picture. Most readers know the pyramids are very ancient, so saying Skara Brae is even older makes its age feel real and impressive.' },
      { q: 'What does the stone dresser suggest about the people who lived there?', choices: ['They owned no possessions at all', 'They cared about some objects enough to display them', 'They were rich merchants', 'They never cooked indoors'], a: 1, skill: 'infer',
        why: 'The dresser faced the door, “perhaps to display the family’s most precious objects”. This suggests they valued certain belongings and wanted visitors to see them.' },
      { q: 'The midden “acted as insulation”. What does “insulation” mean here?', choices: ['A type of decoration', 'A pile of food for winter', 'A wall to keep animals out', 'A layer that keeps warmth in and cold out'], a: 3, skill: 'vocab',
        why: 'The sentence says it protected the homes “against the bitter Atlantic wind”. Insulation is material that stops heat escaping and cold getting in.' },
      { q: '“The same sea that revealed Skara Brae may one day take it back.” Why is this an effective ending?', choices: ['It gives the article a happy ending', 'It explains how the houses were built', 'It tells the reader when to visit', 'It links back to the storm at the start and leaves the reader with a worrying thought'], a: 3, skill: 'author',
        why: 'The article began with the sea uncovering the village and ends with the sea threatening it. This circular structure makes the danger feel powerful and memorable.' }
    ],
    write: { prompt: 'How does the writer make Skara Brae seem remarkable? Refer to at least two details from the text and explain their effect on the reader.', minWords: 60,
      success: ['Make clear points about how the writer creates interest', 'Support each point with a detail or short quotation', 'Explain the effect on the reader', 'Use paragraphs and linking words'],
      keywords: ['remarkable', 'older than', 'furniture', 'suggests', 'reader', 'evidence', 'storm'],
      model: 'The writer makes Skara Brae seem remarkable by showing how ancient it is. The text says it is “older than Stonehenge and older than the Great Pyramids of Giza”. This suggests it is one of the oldest homes anywhere, and comparing it to famous places helps the reader feel amazed.\n\nThe writer also describes the stone furniture in detail, such as the “stone dresser with shelves” and “box beds”. These everyday objects make the reader imagine real families living there five thousand years ago, which makes the village feel close and personal.' },
    vocab: [
      { word: 'ferocious', meaning: 'fierce, violent and powerful' },
      { word: 'mortar', meaning: 'a paste used to stick bricks or stones together' },
      { word: 'excavations', meaning: 'careful digging to uncover things buried in the ground' },
      { word: 'midden', meaning: 'an ancient rubbish heap' },
      { word: 'insulation', meaning: 'material that stops heat escaping or cold getting in' }
    ] },

  { id: 'l7-night-shift', level: 7, genre: 'Poetry', title: 'Night Shift',
    blurb: 'A poem about the people who keep a city running while everyone else is asleep.',
    sections: [
      'While you sleep, the city does not sleep.\nIt only lowers its voice,\npulls its orange streetlights round its shoulders\nlike a blanket that does not quite fit,\nand carries on working.\n\nWhile you sleep, in a bakery on Mill Lane,\nMr Adeyemi is up to his elbows in dough.\nHe folds it, presses it, folds it again,\nas if he is teaching it to be patient.\nFlour settles on his eyebrows like early snow.\nThe radio hums old songs to the ovens.\nBy the time your alarm goes off,\nfour hundred loaves will be cooling on the racks,\ntheir crusts crackling softly\nlike a fire that nobody lit.',
      'While you sleep, on Ward Six,\nNurse Kaur walks the long corridor\nin soft shoes that whisper on the polished floor.\nShe knows which bed creaks,\nwhich patient cannot sleep without the radio on,\nwhich old man calls out for his wife\nat three o’clock every morning,\nand how to answer him so gently\nthat he settles back into his pillow\nlike a leaf coming to rest on water.\n\nHer feet ache. Her eyes sting.\nHer tea goes cold on the desk.\nIt always does.\nNobody writes poems about cold tea,\nbut perhaps somebody should.',
      'While you sleep, at the empty station,\na woman called Dorota\nsweeps up the day that everyone left behind:\nthe crisp packets, the crumpled tickets,\nthe single lost glove\nstill waving goodbye to its owner.\nThe departure boards blink at nobody.\nThe trains are tucked up in their sidings,\ndreaming of tomorrow’s timetable.\nShe mops the floor in long, wide arcs\nuntil it shines like a lake at dawn,\nand for one moment, before the doors are opened,\nthe whole echoing station belongs to her.\n\nWhile you sleep, the night bus\nrocks along the empty high street,\na lit-up room on wheels\ncarrying five strangers home:\na security guard, a student with a cello,\na grandmother knitting something blue,\ntwo sisters back from a wedding\nwith their sparkly shoes in their hands.\nThe driver, Sam, says goodnight to every one of them,\nthough it is nearly morning.',
      'And then, slowly, the sky changes\nfrom ink, to pewter, to the pale gold of toast.\nYou stretch. You yawn. You reach\nfor the bread that someone baked,\nwalk across the floor that someone mopped,\nwake in a city that someone kept\nwarm and safe and running through the dark,\nand you never once see them.\n\nThey are going home now,\nagainst the tide of people going out.\nThey are drawing their curtains against the sun.\nThey are closing their eyes as yours are opening.\n\nSo here is what I ask.\nWhile they sleep,\nremember them.'
    ],
    checks: [
      { q: 'What is Mr Adeyemi’s job?', choices: ['A nurse', 'A bus driver', 'A baker'], a: 2 },
      { q: 'What happens to Nurse Kaur’s tea?', choices: ['It goes cold on the desk', 'A patient drinks it', 'She spills it'], a: 0 },
      { q: 'What were the two sisters on the night bus carrying?', choices: ['Wedding cake', 'Their sparkly shoes', 'A cello'], a: 1 },
      { q: 'What are the night workers doing at the end of the poem?', choices: ['Starting a new shift', 'Eating breakfast together', 'Going home to sleep'], a: 2 }
    ],
    questions: [
      { q: 'The poet repeats “While you sleep” at the start of many stanzas. What is the main effect?', choices: ['It shows the poet is feeling sleepy', 'It keeps reminding the reader of all the work going on without them knowing', 'It makes every line of the poem rhyme', 'It tells us the poem is a lullaby for babies'], a: 1, skill: 'author',
        why: 'The repeated phrase works like a drumbeat. Each time it introduces another hidden worker, building up a picture of everything that happens while “you” are unaware.' },
      { q: 'The city “pulls its orange streetlights round its shoulders / like a blanket”. What does this image suggest about the city at night?', choices: ['It is on fire', 'It is cold and dangerous', 'It is quieter and cosier, but still awake', 'It has completely shut down'], a: 2, skill: 'author',
        why: 'Personification and simile make the city seem like a person wrapping up for the night. Yet it “carries on working”, so it is resting, not asleep.' },
      { q: 'Nurse Kaur’s shoes “whisper on the polished floor”. What does “whisper” suggest?', choices: ['She moves very quietly so she does not disturb the patients', 'Her shoes are old and squeaky', 'She is talking to herself', 'The floor is slippery'], a: 0, skill: 'vocab',
        why: 'A whisper is a very soft sound. The word shows how carefully and quietly she moves through the ward at night.' },
      { q: '“Nobody writes poems about cold tea, / but perhaps somebody should.” What is the poet suggesting?', choices: ['Cold tea tastes better than hot tea', 'Nurses should take longer breaks', 'Poems should only be about important events', 'The small sacrifices of night workers deserve to be noticed'], a: 3, skill: 'infer',
        why: 'Her tea goes cold because she is always too busy caring for others to drink it. The poet suggests this tiny, unnoticed sacrifice is worth celebrating — which is exactly what this poem does.' },
      { q: 'The lost glove is “still waving goodbye to its owner”. What effect does this personification create?', choices: ['It makes the station seem busy and noisy', 'It makes an ordinary object seem lonely and a little sad', 'It shows that Dorota is waving to someone', 'It explains why the station is closed'], a: 1, skill: 'author',
        why: 'A glove looks a bit like a hand, so the poet imagines it waving. This makes the empty station feel lonely and shows Dorota noticing the small things people leave behind.' },
      { q: 'Which statement best sums up the message of the poem?', choices: ['Cities are dangerous places at night', 'Everyone should try working at night', 'Night workers are unseen by most people but keep our lives running', 'Buses are the best way to travel'], a: 2, skill: 'summarise',
        why: 'The poem shows bakers, nurses, cleaners and drivers working while we sleep, notes that “you never once see them”, and ends by asking us to “remember them”.' }
    ],
    write: { prompt: 'Choose ONE of the night workers in the poem. Explain how the poet uses language to make the reader admire or feel sympathy for them. Use at least two quotations.', minWords: 60,
      success: ['Make a clear point about the worker you have chosen', 'Use at least two short quotations', 'Name a technique such as simile or personification', 'Explain how the language makes the reader feel'],
      keywords: ['simile', 'personification', 'suggests', 'reader', 'sympathy', 'admire', 'gently'],
      model: 'The poet makes the reader feel sympathy for Nurse Kaur. Her shoes “whisper on the polished floor”, which suggests she moves quietly so she does not wake her patients. She answers the old man “so gently” that he settles “like a leaf coming to rest on water”. This simile shows how calm and kind she is, so the reader admires her. However, “Her feet ache. Her eyes sting.” These short sentences show how tired she is, and her cold tea suggests she never has time for herself.' },
    vocab: [
      { word: 'sidings', meaning: 'short sections of track where trains are parked when not in use' },
      { word: 'arcs', meaning: 'curved lines, like part of a circle' },
      { word: 'pewter', meaning: 'a dull silvery-grey metal; here, a grey colour' },
      { word: 'departure boards', meaning: 'screens at a station showing when trains leave' }
    ] },

  // ───────────────────────────── LEVEL 8 ─────────────────────────────

  { id: 'l8-the-summer-of-the-great-stink', level: 8, genre: 'Fiction', title: 'The Summer of the Great Stink',
    blurb: 'London, 1858. The Thames reeks, Parliament is choking, and one girl starts asking awkward questions.',
    sections: [
      '16th June 1858\n\nThe heat continues without mercy, and with it the smell. I hardly know how to describe it, dear diary, except to say that it is as if every drain in London had been emptied into the Thames at once — which, Papa says, is very nearly the truth. The river, which lies not two streets from our door, has become a thick brown soup that steams in the sun. Cook keeps every window shut and stuffs the gaps with rags, yet still the odour creeps in like an uninvited guest. This morning it was in my bread and butter. I could not finish my breakfast.',
      '25th June\n\nPapa read to us from The Times at supper. It appears that even the gentlemen of Parliament cannot escape. Their fine new building stands right upon the river, and the stench in the committee rooms is so abominable that the curtains have been soaked in chloride of lime to sweeten the air. There is talk of Parliament abandoning Westminster altogether.\n\n“And so they should,” said Papa. “That air is poison. It is the miasma that carries disease, and this summer it will carry off half of London, mark my words.”\n\nMamma shuddered and sent my little brother Edmund to bed with a camphor bag tied about his neck.',
      '8th July\n\nA month of this foul air, and something puzzles me. If Papa is right, and the smell itself brings sickness, then why is nobody ill? Not Edmund, not Cook, not the Pratt children next door, who play on the river stairs every day and are as rosy as apples. I counted on my fingers in church: every family on our street is well.\n\nI remembered a notice Papa read aloud last month, of a Dr Snow who had lately died. Some years ago, he had claimed that cholera was not carried in foul air at all, but in dirty water. Most doctors thought him quite mistaken.\n\nI ventured to mention this at dinner. Papa put down his fork and said that young ladies should not trouble themselves with drains, and that I would do better to attend to my needlework. Mamma said nothing, but I saw her look at me thoughtfully.',
      '3rd August\n\nIt is done. In barely three weeks, Parliament has passed a law allowing a vast new system of sewers to be built, to the designs of an engineer called Mr Bazalgette. They will carry the filth of London far downstream, away from the city, instead of letting it pour into the river beside our homes. Papa says it will take many years and cost a fortune, and that it is all to rid us of the smell.\n\nI said, very politely, that perhaps it will also rid us of the dirty water, and that this may prove the greater blessing. Papa laughed and called me his little philosopher.\n\nThis evening Mamma came to my room and gave me a notebook bound in green leather. “For your observations,” she said, and kissed my forehead. I shall begin tomorrow.'
    ],
    checks: [
      { q: 'Where did the diarist notice the smell that morning?', choices: ['In her bedroom', 'In her bread and butter', 'At church'], a: 1 },
      { q: 'What were Parliament’s curtains soaked in?', choices: ['Rose water', 'Vinegar', 'Chloride of lime'], a: 2 },
      { q: 'Who had claimed that cholera was carried in dirty water?', choices: ['Dr Snow', 'Papa', 'Mr Bazalgette'], a: 0 },
      { q: 'What did Mamma give her at the end?', choices: ['A camphor bag', 'A notebook bound in green leather', 'A copy of The Times'], a: 1 }
    ],
    questions: [
      { q: '“The heat continues without mercy.” What does “without mercy” suggest about the weather?', choices: ['It is pleasantly warm', 'It is cruel and relentless, with no relief', 'It is beginning to cool down', 'It changes every day'], a: 1, skill: 'vocab',
        why: 'Mercy means kindness or letting someone off. Saying the heat has none makes it sound like a cruel enemy that refuses to stop tormenting the city.' },
      { q: 'The Thames is described as “a thick brown soup that steams in the sun”. What is the effect of this metaphor?', choices: ['It makes the river sound appetising', 'It shows the river is good for cooking', 'It makes the river seem disgusting by turning something we eat into filth', 'It shows the river is frozen'], a: 2, skill: 'author',
        why: 'Soup is something we eat, so comparing the sewage-filled river to soup is revolting. “Thick”, “brown” and “steams” appeal to sight and smell, making the reader almost feel sick.' },
      { q: 'Why does the diarist begin to doubt Papa’s belief in “miasma”?', choices: ['Despite the terrible smell, nobody on her street has fallen ill', 'She read about it in The Times', 'Dr Snow wrote her a letter', 'Mamma told her Papa was wrong'], a: 0, skill: 'infer',
        why: 'Papa says the smell is “poison”, yet she counts every family on her street and finds them all well. Her own careful observation contradicts the theory.' },
      { q: '“I ventured to mention this at dinner.” What does “ventured” tell us?', choices: ['She shouted it confidently', 'She mentioned it carelessly', 'She refused to say it', 'She dared to say it, knowing it might not be welcome'], a: 3, skill: 'vocab',
        why: 'To venture something is to risk saying or doing it. The word shows she knew it was bold for a girl to question her father’s opinion.' },
      { q: 'What does Papa’s reply — that “young ladies should not trouble themselves with drains” — reveal?', choices: ['He agrees that his daughter is right', 'He is worried about her catching a disease', 'He does not take a girl’s ideas seriously, reflecting attitudes of the time', 'He thinks drains are a suitable hobby for her'], a: 2, skill: 'infer',
        why: 'He dismisses her reasoning without answering it and sends her back to “needlework”. This shows how girls in the 1850s were often discouraged from science.' },
      { q: 'How does the diary form help the reader understand this period of history?', choices: ['It lists facts in alphabetical order', 'It lets us follow one girl’s thoughts as events unfold, making history feel personal', 'It proves that every detail is true', 'It hides the narrator’s feelings'], a: 1, skill: 'author',
        why: 'Dated entries show the summer passing, and the first person lets us share her disgust, curiosity and frustration, so a historical event feels real and close.' }
    ],
    write: { prompt: 'How does the writer present the diarist as a curious and intelligent girl whose ideas are not taken seriously? Write a PEEL paragraph (or two) using quotations.', minWords: 80,
      success: ['Make clear points about her character', 'Support each point with a well-chosen quotation', 'Explain what the quotation suggests, zooming in on key words', 'Link back to the question and to the time period'],
      keywords: ['curious', 'intelligent', 'observes', 'suggests', 'dismissed', 'reader', 'evidence', 'however'],
      model: 'The writer presents the diarist as curious and scientific. She notices that “nobody is ill” and “counted on my fingers in church” to check every family on her street. This suggests she tests ideas against evidence instead of simply believing what adults say, which is exactly how a scientist thinks.\n\nHowever, her ideas are dismissed. Her father says “young ladies should not trouble themselves with drains”. The word “ladies” suggests he thinks science is not suitable for girls, so the reader feels frustrated for her. Yet Mamma’s gift of a notebook “For your observations” hints that her curiosity will not be silenced.' },
    vocab: [
      { word: 'abominable', meaning: 'extremely unpleasant; disgusting' },
      { word: 'miasma', meaning: 'bad-smelling air, once wrongly believed to spread disease' },
      { word: 'ventured', meaning: 'dared to say or do something risky' },
      { word: 'camphor', meaning: 'a strong-smelling substance once thought to protect against illness' },
      { word: 'philosopher', meaning: 'a person who thinks deeply about ideas and questions' }
    ] },

  { id: 'l8-how-your-phone-knows-where-you-are', level: 8, genre: 'Non-fiction', title: 'How Does Your Phone Know Where You Are?',
    blurb: 'Satellites, atomic clocks and a little help from Einstein: the hidden science behind the blue dot.',
    sections: [
      'Open a map on a phone and, within seconds, a little blue dot appears, showing exactly where you are standing. It feels like magic. In fact, it is the result of a silent exchange between your phone and a group of satellites more than 20,000 kilometres above your head — an exchange that depends on measuring time with astonishing precision.\n\nThe system most phones use is called GPS, which stands for Global Positioning System. It was developed by the United States military, and the first satellite was launched in 1978. Today, around thirty GPS satellites circle the Earth, each completing two orbits every day. They are arranged so that, wherever you are on the planet, several of them are always above the horizon.',
      'Each satellite carries extremely accurate atomic clocks. Over and over again, it broadcasts a radio signal that says, in effect: “I am this satellite, this is where I am, and this is the exact time I sent this message.”\n\nYour phone does not send anything back. It simply listens. Radio signals travel at the speed of light — about 300,000 kilometres per second — so a signal from a GPS satellite takes roughly seven hundredths of a second to arrive. By comparing the time the message was sent with the time it arrived, your phone can work out how far away that satellite is.',
      'Knowing your distance from one satellite is not enough. It only tells you that you are somewhere on the surface of an enormous imaginary sphere with the satellite at its centre. Add a second satellite and the possible positions shrink to a circle where the two spheres overlap. A third narrows it down to just two points, and one of those is usually far out in space, so it can be ignored. This process is called trilateration.\n\nThere is a catch, though. Your phone’s clock is nowhere near as accurate as an atomic clock, and in this system tiny errors matter enormously. Because the signal travels so fast, a timing mistake of just one millionth of a second would put your position out by about 300 metres. So your phone listens to a fourth satellite and uses the extra information to correct its own clock.',
      'Strangest of all, GPS has to take account of Albert Einstein’s theories of relativity. Because the satellites are further from Earth’s gravity, their clocks tick slightly faster than clocks on the ground; because they move so fast, they also tick slightly slower. The two effects do not cancel out, and overall the satellite clocks gain about 38 millionths of a second each day. It sounds tiny, but if engineers did not correct for it, GPS positions would drift by roughly ten kilometres every single day.\n\nGPS is no longer the only system in the sky. Europe has Galileo, Russia has GLONASS and China has BeiDou, and many phones listen to several at once. Indoors, where signals are weak, phones also use nearby Wi-Fi networks and mobile phone masts to help.\n\nSo the next time that blue dot appears, remember what it took: dozens of satellites, clocks that count in billionths of a second, and a little help from Einstein.'
    ],
    checks: [
      { q: 'When was the first GPS satellite launched?', choices: ['1958', '1998', '1978'], a: 2 },
      { q: 'What does your phone send back to the satellites?', choices: ['Nothing — it only listens', 'Its exact location', 'A timing signal'], a: 0 },
      { q: 'Why does your phone listen to a fourth satellite?', choices: ['To save battery', 'To correct its own clock', 'To send a text message'], a: 1 },
      { q: 'Whose theories of relativity must GPS take into account?', choices: ['Isaac Newton’s', 'Charles Darwin’s', 'Albert Einstein’s'], a: 2 }
    ],
    questions: [
      { q: '“It feels like magic. In fact…” Why does the writer start this way?', choices: ['To suggest that GPS really is a magic trick', 'To connect with the reader’s everyday experience before revealing the real science', 'To show that the writer does not understand GPS', 'To make the article sound like a fairy tale'], a: 1, skill: 'author',
        why: 'Most readers have seen the blue dot appear and been impressed. The writer acknowledges that feeling, then uses “In fact” to turn towards the scientific explanation, which hooks the reader.' },
      { q: '“Measuring time with astonishing precision.” What does “precision” mean?', choices: ['Exactness and accuracy', 'Great speed', 'Loudness', 'Difficulty'], a: 0, skill: 'vocab',
        why: 'Precision means being exact. The rest of the article shows why: a mistake of a millionth of a second can shift your position by hundreds of metres.' },
      { q: 'Why do several satellites need to be “always above the horizon” wherever you are?', choices: ['So that people can see them at night', 'So that they do not crash into each other', 'Because a phone needs signals from at least four satellites at once', 'Because satellites need sunlight to work'], a: 2, skill: 'infer',
        why: 'Later sections explain that three satellites are needed to find a position and a fourth to correct the clock. If only one or two were visible, the system would not work.' },
      { q: 'Why does the writer include the example that a one-millionth-of-a-second error would put you out by about 300 metres?', choices: ['To show how tiny timing errors have huge effects, explaining why accuracy matters', 'To prove that phones are useless indoors', 'To suggest the reader should buy an atomic clock', 'To show how fast phones can calculate'], a: 0, skill: 'author',
        why: 'A millionth of a second sounds like nothing, but 300 metres could be the wrong street. The concrete example makes an abstract idea easy to grasp.' },
      { q: '“There is a catch, though.” What does “a catch” mean here?', choices: ['Something that has been thrown', 'A lock on a door', 'A hidden problem or difficulty', 'A lucky discovery'], a: 2, skill: 'vocab',
        why: 'A catch is a hidden snag. Just after explaining trilateration, the writer reveals the problem: the phone’s clock is not accurate enough.' },
      { q: 'Which sentence best summarises how GPS finds your position?', choices: ['Your phone sends signals to satellites, which then tell it where it is', 'Your phone measures how long signals take to arrive from several satellites, then works out where the distances meet', 'Satellites take photographs of the Earth and spot your phone', 'Mobile phone masts measure your speed and direction'], a: 1, skill: 'summarise',
        why: 'The phone only “listens”. It uses the travel time of each signal to find its distance from each satellite, then trilateration finds the single point where those distances overlap.' }
    ],
    write: { prompt: 'How does the writer make a complicated scientific topic easy for readers to understand? Refer to at least two techniques, using quotations.', minWords: 80,
      success: ['Identify at least two techniques (e.g. direct address, examples, step-by-step structure)', 'Support each with a quotation', 'Explain how each one helps the reader understand', 'Write in clear paragraphs using subject vocabulary'],
      keywords: ['explains', 'example', 'reader', 'you', 'step by step', 'suggests', 'technical', 'comparison'],
      model: 'The writer makes GPS easier to understand by speaking directly to the reader. The article opens with “Open a map on a phone”, which uses the second person and an everyday experience, so the reader feels involved before the science begins.\n\nThe writer also explains the process step by step. One satellite tells you that you are on “an enormous imaginary sphere”, then “a second satellite” shrinks this to a circle, and “a third” narrows it to two points. Building up the idea gradually stops the reader feeling overwhelmed.\n\nFinally, the writer uses concrete examples, such as an error of “one millionth of a second” moving you “about 300 metres”. This turns a tiny, abstract number into something the reader can picture.' },
    vocab: [
      { word: 'precision', meaning: 'being exact and accurate' },
      { word: 'broadcasts', meaning: 'sends out a signal for anyone to receive' },
      { word: 'trilateration', meaning: 'finding a position by measuring distances from three or more known points' },
      { word: 'horizon', meaning: 'the line where the sky seems to meet the land or sea' },
      { word: 'drift', meaning: 'slowly move away from the correct position' }
    ] },

  { id: 'l8-second-place', level: 8, genre: 'Fiction', title: 'Second Place',
    blurb: 'Your best friend just cheated to win. Only you saw. Now the official is asking questions.',
    sections: [
      'Everyone thinks the hardest part of cross-country is the hills. It isn’t. The hardest part is the moment, about two-thirds of the way round, when your legs turn to wet sand and a small voice in your head starts listing all the reasons you could stop.\n\nAt the County Championships last March, that voice was louder than ever. The course looped twice through Hartley Woods: through mud, over a stream, up the long climb everyone called the Beast. The first girl home would win a place on the regional squad. Everyone knew it was between Ruby and me.\n\nRuby has been my best friend since Year 2. We have run together through every season. She is faster on the flat; I am stronger on the hills. Usually, that makes us even.',
      'On the second lap, I was ten metres behind her as we went into the trees. The path there makes a wide, muddy loop around a pond before it comes back almost to the same spot. The marshal who was meant to stand at the corner had gone to help a girl with a twisted ankle. The woods were empty except for the two of us.\n\nThen Ruby did something I have replayed a thousand times since. She glanced back over her shoulder — straight at me — and stepped off the path. Between the trees, there was a narrow gap where the loop doubled back on itself. She slipped through it and was gone.\n\nI stood still. Actually stood still, in the middle of a race, with my lungs burning. Then I ran the whole loop, the way we were supposed to, every squelching metre of it.',
      'By the time I came out of the woods, Ruby was forty metres ahead. I never caught her. She crossed the line with her arms in the air, and the crowd roared, and her mum, who works nights at the hospital and had swapped three shifts to be there, burst into tears.\n\nI came second. Ruby found me by the water table and threw her arms round me. “We did it,” she said. “One and two!”\n\nI looked at her face. She was smiling, but her eyes would not quite meet mine.\n\nHere is the part I have never told anyone. Standing there, part of me was furious with her for cheating. But another part, a smaller and meaner part, was glad. Because now I had something on her. Now I could take it all away.',
      'The official came over with her clipboard. She was a brisk woman with a whistle round her neck, and she smiled at both of us.\n\n“Lovely running, girls. Just a formality — did either of you see anything unusual out there? Any problems with the course?”\n\nRuby went very still beside me.\n\nI thought about the gap in the trees. I thought about Ruby’s mum and her three swapped shifts. I thought about every training run, every freezing morning, every time Ruby had waited for me at the top of a hill. And I thought about the regional squad, and the place that should — maybe — have been mine.\n\nHonesty is supposed to be simple. Everyone says so. Tell the truth, and you can’t go wrong.\n\nI opened my mouth to answer. Even now, I am not sure which words were about to come out.'
    ],
    checks: [
      { q: 'What would the first girl home win?', choices: ['A trophy and a medal', 'A place on the regional squad', 'A new pair of running shoes'], a: 1 },
      { q: 'Why was there no marshal at the corner?', choices: ['The marshal was helping a girl with a twisted ankle', 'It was the marshal’s lunch break', 'Nobody had been given that job'], a: 0 },
      { q: 'Where did Ruby find the narrator after the race?', choices: ['In the car park', 'At the finish line', 'By the water table'], a: 2 },
      { q: 'What did the official ask the girls?', choices: ['What their names were', 'Whether they wanted a drink', 'Whether they had seen anything unusual'], a: 2 }
    ],
    questions: [
      { q: '“Everyone thinks the hardest part of cross-country is the hills. It isn’t.” What does this opening hint about the story?', choices: ['That the course is completely flat', 'That the real challenge will be in the narrator’s mind, not her legs', 'That the narrator dislikes running', 'That the story is mainly about how to train'], a: 1, skill: 'author',
        why: 'The writer immediately challenges an expectation. By saying the hardest part is a “voice in your head”, the opening prepares us for a story about an inner, moral struggle.' },
      { q: 'Her legs “turn to wet sand”. What does this metaphor suggest?', choices: ['Her legs feel heavy and weak, as if they might collapse', 'She has fallen onto a beach', 'Her legs are covered in mud', 'She is running faster than ever'], a: 0, skill: 'vocab',
        why: 'Wet sand is heavy and shapeless; it cannot hold itself up. The metaphor captures the exhausted, collapsing feeling in a runner’s legs late in a race.' },
      { q: 'Ruby “glanced back over her shoulder — straight at me” before stepping off the path. What does this suggest?', choices: ['She was checking for the marshal', 'She was lost in the woods', 'She did not realise anyone was behind her', 'She knew her friend had seen her cut the course'], a: 3, skill: 'infer',
        why: 'She looks “straight at” the narrator, so she cannot pretend she was unseen. This makes her decision even more shocking — she cheats in front of her best friend.' },
      { q: '“Her eyes would not quite meet mine.” What does this reveal about Ruby?', choices: ['She was exhausted', 'She felt guilty about what she had done', 'She was looking for her mum', 'She was angry with the narrator'], a: 1, skill: 'infer',
        why: 'Avoiding eye contact often shows guilt or shame. Ruby is outwardly celebrating, but her eyes give away that she knows she did wrong.' },
      { q: 'Why does the narrator admit that “a smaller and meaner part” of her was glad?', choices: ['To show she never really liked Ruby', 'To prove that Ruby deserved to lose', 'To make her an honest, complicated narrator whose motives are not purely good', 'To explain the rules of the race'], a: 2, skill: 'author',
        why: 'By confessing a selfish feeling, the narrator becomes more believable and more human. It also makes the dilemma harder: would telling the truth be about fairness or revenge?' },
      { q: 'Why does the writer end the story without telling us what the narrator said?', choices: ['To leave the reader to decide what the right choice would be', 'Because the narrator forgot', 'Because the official walked away', 'To show that the narrator said nothing at all'], a: 0, skill: 'author',
        why: 'The open ending puts the dilemma in the reader’s hands. We must weigh honesty, loyalty and fairness ourselves, just as the narrator has to.' }
    ],
    write: { prompt: 'What should the narrator say to the official? Explain both sides of her dilemma, using evidence from the story, then give your own conclusion.', minWords: 80,
      success: ['Explain the argument for telling the truth', 'Explain the argument for staying silent', 'Support each side with evidence from the story', 'Reach a clear, reasoned conclusion'],
      keywords: ['honesty', 'loyalty', 'fair', 'however', 'evidence', 'cheated', 'friendship', 'conclusion'],
      model: 'On one hand, the narrator should tell the truth. Ruby “stepped off the path” and skipped a whole loop, so the result is not fair. The narrator ran “every squelching metre” and may have lost her own place on the squad because of it.\n\nOn the other hand, Ruby is her best friend, and her mum “had swapped three shifts” to watch. Speaking up could end their friendship.\n\nIn conclusion, I think she should not lie to the official, but she could first talk to Ruby and give her the chance to own up herself. That way she is honest without acting out of the “meaner part” of her.' },
    vocab: [
      { word: 'marshal', meaning: 'an official who guides people and checks the rules at an event' },
      { word: 'replayed', meaning: 'gone over again and again in your mind' },
      { word: 'brisk', meaning: 'quick, practical and businesslike' },
      { word: 'formality', meaning: 'something done because it is the rule, not because anything is expected to be wrong' },
      { word: 'squad', meaning: 'a selected team of players or athletes' }
    ] },

  // ───────────────────────────── LEVEL 9 ─────────────────────────────

  { id: 'l9-the-brass-scholar', level: 9, genre: 'Fiction', title: 'The Brass Scholar',
    blurb: 'Edinburgh, 1868. A chess-playing machine that never loses — and a young woman who notices too much.',
    sections: [
      '14 Heriot Row, Edinburgh\n12th November 1868\n\nMy dear Thomas,\n\nYour letter from Valparaíso arrived on Tuesday, a little stained with salt, and I have read it so often that the folds are wearing through. I am glad the ship is sound and that you have not yet been eaten by a shark, though I confess Aunt Margaret seemed faintly disappointed by the latter.\n\nI have news of my own, and I hardly know whether it is a triumph or a trouble. You will remember the posters that appeared all over the city in October, announcing THE BRASS SCHOLAR, A MECHANICAL MARVEL, WHICH PLAYS AT CHESS AND HAS NEVER BEEN DEFEATED. On Saturday, Aunt Margaret at last consented to take me to see it.',
      'The Scholar sits behind a large wooden cabinet: a life-sized brass figure in a scholar’s gown, with glass eyes and a face of the utmost solemnity. Before each game, its owner, a Mr Fennimore, flings open the cabinet doors with a great flourish, so that the audience may see the gleaming wheels and cogs within, and satisfy themselves that no person is concealed there.\n\nI played against it, Thomas. Papa taught me well, as you know, and I lasted forty moves — longer than any gentleman that afternoon, which caused a certain amount of muttering. Yet it beat me in the end, its brass arm creaking across the board with dreadful patience.\n\nIt was while I sat there, defeated, that I began to notice things.',
      'First, Mr Fennimore never opened all the cabinet doors at once. He opened the left, then closed it; then the right, then closed it. Second, the Scholar’s moves came quickly when the hall was noisy, but slowly when it was quiet, as if someone within were listening for something. And third — of this I am certain — just as the Scholar placed my king in checkmate, I heard, from somewhere inside that cabinet, a small, stifled cough.\n\nThat evening I persuaded Aunt Margaret to walk home by the lane behind the hall. There, by the stage door, I saw Mr Fennimore lead out a boy of perhaps ten years old, pale and thin as a candle, who could scarcely straighten his back. He was coughing. Mr Fennimore pressed a coin into his hand and sent him off into the dark.\n\nSo there it is. The famous mechanical marvel is a child folded into a box.',
      'My first impulse was to write at once to The Scotsman and expose the whole contemptible business. But then I thought of the boy. If the trick is revealed, Mr Fennimore will be ruined, and he deserves to be. Yet the boy will lose the only wage he has, and I fear that a child who plays chess like that has nobody else in the world to look after him.\n\nI have therefore resolved upon a plan, which you will think either very foolish or very clever. Tomorrow I shall return to the hall and challenge the Scholar again. This time I intend to lose rather quickly. And when the game is done, I shall slip a folded note into the drawer where the chessmen are kept. It will say: If you would like honest work, a warm bed and an opponent worthy of you, come to 14 Heriot Row and ask for Miss Whitlow.\n\nAunt Margaret does not yet know. Wish me luck.\n\nYour loving sister,\nClara'
    ],
    checks: [
      { q: 'Where had Thomas’s letter been sent from?', choices: ['London', 'Valparaíso', 'Bombay'], a: 1 },
      { q: 'How many moves did Clara last against the Scholar?', choices: ['Twelve', 'A hundred', 'Forty'], a: 2 },
      { q: 'What sound did Clara hear from inside the cabinet?', choices: ['A small, stifled cough', 'A ticking clock', 'A whisper'], a: 0 },
      { q: 'Where does Clara plan to leave her note?', choices: ['In the Scholar’s brass hand', 'Under the stage door', 'In the drawer where the chessmen are kept'], a: 2 }
    ],
    questions: [
      { q: 'What can we infer about Clara and Thomas’s relationship from the opening paragraph?', choices: ['They rarely write to each other', 'They are close and share a teasing sense of humour', 'Thomas disapproves of Clara', 'They are rivals for Aunt Margaret’s attention'], a: 1, skill: 'infer',
        why: 'She has read his letter “so often that the folds are wearing through”, which shows affection. The joke about Aunt Margaret being disappointed he was not eaten by a shark shows they share a playful humour.' },
      { q: '“A face of the utmost solemnity.” What does “solemnity” mean?', choices: ['Cheerfulness', 'Ugliness', 'Seriousness and dignity', 'Confusion'], a: 2, skill: 'vocab',
        why: 'Solemnity means a serious, dignified manner. Combined with “utmost” (greatest possible), it shows the figure was designed to look wise and impressive.' },
      { q: 'Clara sets out her observations as “First… Second… And third…”. What does this structure suggest about her?', choices: ['She is easily confused', 'She is logical and methodical, building her case like a detective', 'She is bored and listing things to pass the time', 'She cannot remember things in order'], a: 1, skill: 'author',
        why: 'Numbering her evidence shows a clear, logical mind. Each clue builds on the last, leading the reader step by step to the same conclusion she reaches.' },
      { q: 'Why did the Scholar’s moves come “slowly when it was quiet”?', choices: ['The machine needed winding up', 'It was thinking harder in quiet rooms', 'Mr Fennimore was too tired to work it', 'The hidden operator had to move carefully so as not to be heard'], a: 3, skill: 'infer',
        why: 'In a noisy hall, small sounds from inside the cabinet would be hidden. In silence, the boy would have to move slowly and carefully to avoid giving himself away.' },
      { q: '“The famous mechanical marvel is a child folded into a box.” What is the effect of this sentence?', choices: ['Its blunt simplicity contrasts with the grand posters and shocks the reader with the cruel truth', 'It makes the trick seem clever and harmless', 'It shows Clara admires Mr Fennimore', 'It suggests the boy enjoys his work'], a: 0, skill: 'author',
        why: 'After the showy capital letters of the poster, this short, plain sentence strips away the glamour. The verb “folded” makes the boy sound like an object, highlighting how cruelly he is treated.' },
      { q: '“Expose the whole contemptible business.” What does “contemptible” mean?', choices: ['Complicated and clever', 'Deserving scorn; shameful', 'Profitable', 'Secret and mysterious'], a: 1, skill: 'vocab',
        why: 'Something contemptible deserves contempt — strong disapproval and disgust. Clara is outraged that a child is being used this way for profit.' }
    ],
    write: { prompt: 'How does the writer present Clara as both clever and compassionate? Write a PEEL response using at least two quotations, and comment on the writer’s language choices.', minWords: 100,
      success: ['Make two clear points: one about her cleverness, one about her compassion', 'Support each with an embedded quotation', 'Analyse specific words or techniques and their effect', 'Link your points back to the question in a conclusion'],
      keywords: ['clever', 'compassionate', 'methodical', 'suggests', 'reader', 'dilemma', 'contrast', 'boy'],
      model: 'The writer presents Clara as clever through her careful reasoning. She lists her evidence — “First… Second… And third” — like a detective presenting a case. This methodical structure suggests she does not leap to conclusions, and the reader trusts her judgement. She even lasted “forty moves — longer than any gentleman”, which hints that she is underestimated because she is a woman.\n\nHowever, Clara is also compassionate. Although her “first impulse” is to “expose the whole contemptible business”, she stops because she “thought of the boy”. The word “But” marks a turning point: she puts the child’s welfare before her own wish for justice. Her plan to “lose rather quickly” is a kindness, sparing the boy a long game inside the cramped box.\n\nOverall, Clara combines a sharp mind with a warm heart, which makes her an admirable heroine.' },
    vocab: [
      { word: 'consented', meaning: 'agreed to do something or gave permission' },
      { word: 'solemnity', meaning: 'a serious and dignified manner' },
      { word: 'flourish', meaning: 'a bold, showy movement intended to impress' },
      { word: 'stifled', meaning: 'held back or muffled' },
      { word: 'contemptible', meaning: 'deserving scorn; shameful' },
      { word: 'resolved', meaning: 'firmly decided' }
    ] },

  { id: 'l9-let-them-be-bored', level: 9, genre: 'Non-fiction', title: 'Let Them Be Bored',
    blurb: 'A persuasive article arguing that doing nothing might be the most useful thing a young person can do.',
    sections: [
      'Last summer, my eleven-year-old nephew came to stay for a week. On the first morning, our Wi-Fi broke. You would have thought the sky had fallen in.\n\n“There’s nothing to do,” he announced, flopping on to the sofa with the despair of a shipwrecked sailor. By lunchtime he had said it eleven times. I counted.\n\nBy Wednesday, however, something remarkable had happened. He had built a marble run out of toilet-roll tubes that stretched from the landing to the kitchen. He had invented a card game with rules so complicated that only he understood them. He had read two books, written a terrible but brilliant comic about a hamster detective, and learned to make pancakes. He did not mention the Wi-Fi once.\n\nI am convinced that what changed him was not the marble run. It was the boredom that came before it.',
      'We live in an age that treats boredom as an emergency. The moment a child sighs, an adult rushes to fix it: a screen, a club, a trip, a tablet in the back of the car. Every minute is filled, scheduled and entertained. We mean well. But in protecting young people from boredom, we may be robbing them of something precious.\n\nBoredom is uncomfortable, and that is exactly the point. It is the mind’s way of saying, “Find something to do.” A child who is never bored never has to answer that call. A child who is allowed to be bored must look inward, poke around in their own imagination and discover what they are capable of. Boredom, in other words, is not an empty space. It is a launch pad.',
      'Psychologists have taken this idea seriously. In one well-known experiment in 2014, researchers in Lancashire asked some volunteers to copy out numbers from a telephone directory — a task so dull it is almost impressive. Afterwards, the volunteers were asked to think of as many uses as they could for a pair of plastic cups. Those who had been bored came up with more ideas than those who had not. A wandering mind, it seems, is often a creative one.\n\nOf course, some will argue that young people work hard enough at school and deserve to relax. They are right — and relaxing is precisely what I am recommending. Scrolling through endless videos is not rest; it is a different kind of busy, with every thought supplied ready-made by somebody else. Others worry that bored children will get into mischief. Some will. But mischief, within reason, is simply creativity that has not yet learned its manners.',
      'So here is my modest proposal. Once a week, give the young people in your life a few hours with nothing planned at all. No screens, no clubs, no rescue. Expect complaints. Expect sighs so deep they seem to come from the soles of their feet. Do not give in.\n\nAnd if you are a young person reading this, try it yourself. Put the phone in a drawer. Lie on the grass. Stare at the ceiling until the ceiling becomes interesting. It will feel strange at first, and then — if you wait long enough — it will feel like freedom.\n\nMy nephew went home with a suitcase full of toilet-roll tubes and a plan for a second comic. When his mother asked what he had enjoyed most, he thought for a moment and said, “The bit where there was nothing to do.”\n\nI rest my case.'
    ],
    checks: [
      { q: 'What broke on the first morning of the nephew’s stay?', choices: ['The television', 'His phone', 'The Wi-Fi'], a: 2 },
      { q: 'According to the writer, boredom is the mind’s way of saying what?', choices: ['“Find something to do.”', '“Go to sleep.”', '“Ask an adult.”'], a: 0 },
      { q: 'In the experiment, what did volunteers think of uses for?', choices: ['A cardboard box', 'A pair of plastic cups', 'A telephone directory'], a: 1 },
      { q: 'What did the nephew say he enjoyed most?', choices: ['Making pancakes', 'The marble run', 'The bit where there was nothing to do'], a: 2 }
    ],
    questions: [
      { q: 'Why does the writer open with the story of the nephew?', choices: ['To complain about the nephew’s behaviour', 'To give a vivid, relatable example that makes the argument feel real before it is stated', 'To explain how to fix Wi-Fi', 'To prove that all children hate the internet'], a: 1, skill: 'author',
        why: 'An anecdote draws readers in like a story and gives living proof of the argument: the bored boy became wonderfully creative. By the time the writer states the case directly, we have already seen it work.' },
      { q: '“Boredom… is not an empty space. It is a launch pad.” What does the metaphor “launch pad” suggest?', choices: ['Boredom is a place where nothing ever happens', 'Boredom is dangerous, like a rocket', 'Boredom is a starting point from which creativity can take off', 'Boredom is something to escape from quickly'], a: 2, skill: 'vocab',
        why: 'A launch pad is where rockets begin their journey upwards. The metaphor turns boredom from something negative (“empty”) into the place where ideas begin.' },
      { q: '“Scrolling through endless videos is not rest; it is a different kind of busy.” What is the writer implying?', choices: ['Screens keep the mind filled with other people’s ideas, so it never gets the chance to wander and create', 'Videos are too short to be relaxing', 'Young people should watch longer videos', 'Scrolling is good exercise for the brain'], a: 0, skill: 'infer',
        why: 'The writer adds that every thought is “supplied ready-made by somebody else”. The implication is that real rest lets your own mind fill the gap, while scrolling fills it for you.' },
      { q: 'How does the writer deal with the view that young people “deserve to relax”?', choices: ['By ignoring it completely', 'By mocking those who hold it', 'By admitting the whole argument is wrong', 'By agreeing with it, then turning it into support for the writer’s own argument'], a: 3, skill: 'author',
        why: 'This is a counter-argument and rebuttal. The writer says “They are right” and then argues that unstructured time is real relaxation, so the opposing point ends up strengthening the case.' },
      { q: '“Mischief, within reason, is simply creativity that has not yet learned its manners.” What does “within reason” mean here?', choices: ['As long as it is not extreme or harmful', 'Only when there is a good excuse', 'When it is done secretly', 'If an adult gives permission'], a: 0, skill: 'vocab',
        why: '“Within reason” means within sensible limits. The writer accepts some mild mischief but is not defending anything harmful.' },
      { q: 'Why does the article end with “I rest my case.”?', choices: ['To admit that the writer is tired', 'To borrow a courtroom phrase, suggesting the nephew’s words are the final proof', 'To introduce a new argument', 'To show that the writer is a lawyer'], a: 1, skill: 'author',
        why: 'Lawyers say “I rest my case” when they have finished presenting evidence. Placing it after the nephew’s quotation suggests his own words prove the argument beyond doubt, and the short line ends with confident humour.' }
    ],
    write: { prompt: 'Write a short persuasive article arguing that young people should (or should not) have a weekly “nothing day”. Use at least three persuasive techniques, such as an anecdote, a rhetorical question, a counter-argument or a memorable ending.', minWords: 100,
      success: ['State a clear point of view and keep to it', 'Use at least three persuasive techniques', 'Include and answer a counter-argument', 'Finish with a strong, memorable ending'],
      keywords: ['should', 'imagine', 'however', 'some people argue', 'you', 'creative', 'evidence', 'surely'],
      model: 'Imagine a whole day with nothing on the calendar. No clubs, no homework timetable, no notifications. Does that sound terrifying? It should not.\n\nLast term, our tutor group tried a “nothing hour” every Friday. At first, people complained. By week three, someone had started a chess league and two friends had written a song. When we stopped filling every minute, we started to fill it ourselves.\n\nSome people argue that young people need structure to stay out of trouble. However, structure is exactly what we have every other day of the week. Surely one day of freedom is not too much to ask?\n\nGive us a nothing day. You might be amazed by what we make of it.' },
    vocab: [
      { word: 'despair', meaning: 'a complete loss of hope' },
      { word: 'remarkable', meaning: 'unusual and worth noticing' },
      { word: 'precisely', meaning: 'exactly' },
      { word: 'mischief', meaning: 'playful bad behaviour that is not seriously harmful' },
      { word: 'modest', meaning: 'small and not too demanding' },
      { word: 'proposal', meaning: 'a plan or suggestion put forward for others to consider' }
    ] },

  { id: 'l9-what-the-cliffs-give-up', level: 9, genre: 'Poetry', title: 'What the Cliffs Give Up',
    blurb: 'A poem in the voice of Mary Anning, the fossil hunter who changed science but was almost written out of it.',
    sections: [
      'Mary Anning (1799–1847) spent her life searching the crumbling cliffs of Lyme Regis, in Dorset, for fossils. Her discoveries changed how scientists understood the ancient world, yet for much of her life she was given little credit. In this poem, she speaks.\n\nThey tell you I was struck by lightning\nbefore I could walk —\nthree women under an elm tree, a baby in their arms,\nand only the baby lived.\nPeople in Lyme said it made me sharp.\nPerhaps it did. Or perhaps\nI was simply a girl who looked down\nwhen everyone else looked out to sea.\n\nMy father made cabinets,\nbut whenever he could, he made me a hunter.\nHe taught me how the cliffs crack open after rain,\nhow to read the grey layers like the pages of a book\nleft out in the weather.\nWhen I was eleven, he died\nand left us nothing but debts\nand a table of curiosities\nto sell to the summer visitors.',
      'The year after, my brother Joseph found a skull\ngrinning out of the rock, all teeth and staring eye.\nIt took me months to find the rest:\na backbone like a string of beads,\npaddles where a fish has fins,\na creature longer than our kitchen\nthat swam when there was no one\nin the world to give it a name.\nSome said it was a crocodile.\nLater they called it Ichthyosaurus — fish-lizard.\nThey did not call it mine.\n\nThen came the one with the neck —\na neck so long, so wrong, so impossible\nthat the great Cuvier in Paris\nsuspected it was a fake,\nas if I had stitched a serpent to a turtle\nand sold the joke for money.\nThey argued over it in London\nin a room I was not allowed to enter.\nIn the end, he agreed that it was real.\nWhen the paper on it was read aloud,\nmy name was not mentioned at all.',
      'I found a dragon with wings,\nthe first of its kind ever found in England.\nI noticed the strange smooth stones\nthat lay where a creature’s belly had been,\nand broke them open, and found inside\nfish scales and tiny bones —\nlast dinners, turned to stone on the way out.\nA gentleman from Oxford gave them a grand Greek name.\nI had a plainer word for them,\nand kept it to myself.\n\nAnd I had Tray, my dog,\nblack and white and always at my heels,\nuntil the day the cliff came down\nin front of me\nand took him in a moment,\nalmost at my feet.\nThe cliff gives, and the cliff takes.\nI have always known that.\nKnowing does not make it easier.',
      'They had a Society in London\nfor the study of the rocks I knew by heart.\nNo woman could join it.\nSo the gentlemen came to Lyme in their good boots\nand bought my fossils, and went home,\nand wrote their clever papers,\nand stood up in that room to read them,\nand the applause, I imagine,\nwas very loud.\n\nI am not bitter. Or rather,\nI am bitter the way the sea is salt:\nit is in me, and I go on.\n\nHere is what the cliffs have taught me.\nEverything is buried for a while.\nBones. Names. Girls.\nBut weather comes, and the rock splits,\nand the patient ones are waiting with a hammer.\n\nSo if you walk the shore at Lyme\nwhen the tide is out and the rain has been,\nlook down.\nI am still there, in a way,\nin every curl of stone that someone else\nwas too busy looking out to sea to notice.'
    ],
    checks: [
      { q: 'What did Mary’s father make for a living?', choices: ['Fishing nets', 'Cabinets', 'Hammers'], a: 1 },
      { q: 'Who found the skull of the first creature?', choices: ['Mary’s brother Joseph', 'Mary herself', 'Cuvier'], a: 0 },
      { q: 'What happened to Mary’s dog, Tray?', choices: ['He ran away to sea', 'He dug up a fossil', 'He was killed when the cliff came down'], a: 2 },
      { q: 'Why could Mary not join the Society in London?', choices: ['It was too expensive', 'No woman could join it', 'She lived too far away'], a: 1 }
    ],
    questions: [
      { q: 'Mary’s family sold “a table of curiosities”. In this context, what are “curiosities”?', choices: ['Questions that visitors asked', 'Nosy neighbours', 'Unusual objects, such as fossils, sold to collectors and visitors', 'Children’s toys'], a: 2, skill: 'vocab',
        why: 'A curiosity can mean a strange or rare object. After her father’s death, the family sold fossils and odd finds to tourists to survive — “nothing but debts” shows they badly needed the money.' },
      { q: '“They did not call it mine.” What is Mary suggesting?', choices: ['She did not want the fossil', 'She was not given credit for her discovery', 'She had sold the fossil to her brother', 'Nobody believed the fossil existed'], a: 1, skill: 'infer',
        why: 'The line follows a list of names that others gave the creature. Its short, flat statement shows that, while men named and studied it, her part in finding it was ignored.' },
      { q: '“I am bitter the way the sea is salt: / it is in me, and I go on.” What does this suggest about Mary’s feelings?', choices: ['Her resentment is a natural, permanent part of her, but it does not stop her', 'She has completely forgiven everyone', 'She wants to leave Lyme and go to sea', 'She dislikes the taste of seawater'], a: 0, skill: 'vocab',
        why: 'Salt is part of what the sea is; it cannot be removed. The simile shows her bitterness is built into her after years of unfairness — yet “I go on” shows she keeps working regardless.' },
      { q: 'In “Bones. Names. Girls.” the poet uses three one-word sentences. What is the effect?', choices: ['It slows the poem down because the poet ran out of ideas', 'It lists the fossils that Mary found', 'It shows that Mary was confused', 'It links fossils to forgotten people, suggesting women like Mary were also buried by history'], a: 3, skill: 'author',
        why: 'The list moves from objects to people. Placing “Girls” alongside “Bones” suggests that women’s achievements, like fossils, were hidden for a long time — but, like fossils, they can be uncovered.' },
      { q: '“And the applause, I imagine, / was very loud.” What tone is Mary using here?', choices: ['Ironic — she resents that others were praised for her work', 'Joyful — she is proud of the gentlemen', 'Confused — she does not understand applause', 'Frightened — she dislikes loud noises'], a: 0, skill: 'infer',
        why: '“I imagine” reminds us she was not allowed in the room. Picturing loud applause for papers based on her fossils is quietly sarcastic and highlights the injustice.' },
      { q: 'The poem begins with Mary as a girl “who looked down / when everyone else looked out to sea” and ends with the reader being told to “look down”. Why has the poet structured it this way?', choices: ['To show that Mary was afraid of the sea', 'To create a circular structure that turns Mary’s way of seeing into a lesson for the reader', 'To repeat the opening because the poem is a song', 'To suggest that Mary disliked travelling'], a: 1, skill: 'author',
        why: 'The repeated image frames the whole poem. At the start, looking down is what made Mary different; at the end, she asks us to do the same, so the reader is invited to notice what others overlook — including Mary herself.' }
    ],
    write: { prompt: 'How does the poet present Mary Anning as someone who was treated unfairly but remained determined? Refer closely to language and structure, using at least two quotations.', minWords: 100,
      success: ['Make clear points about both unfairness and determination', 'Embed short quotations as evidence', 'Analyse the effect of specific language and structural choices', 'Write in well-linked paragraphs with a conclusion'],
      keywords: ['unfair', 'determined', 'credit', 'suggests', 'repetition', 'structure', 'simile', 'reader'],
      model: 'The poet presents the unfair treatment of Mary Anning through repeated images of exclusion. After listing the names others gave her fossil, she states, “They did not call it mine.” This short, blunt line suggests that her discovery was taken from her, and its position at the end of the stanza makes the injustice land heavily. Similarly, she describes debates held “in a room I was not allowed to enter”, which emphasises that she was shut out simply for being a woman.\n\nHowever, Mary is also presented as determined. The simile “I am bitter the way the sea is salt: / it is in me, and I go on” admits her anger but insists she keeps going. The final stanzas use a circular structure: she began as the girl who “looked down”, and she ends by urging the reader to “look down” too. This suggests her patience has outlasted the people who ignored her, leaving the reader admiring her quiet strength.' },
    vocab: [
      { word: 'curiosities', meaning: 'rare or unusual objects that people collect' },
      { word: 'debts', meaning: 'money that is owed to other people' },
      { word: 'suspected', meaning: 'believed something was probably true without proof' },
      { word: 'Society', meaning: 'here, a formal club for people interested in a subject' },
      { word: 'applause', meaning: 'clapping to show approval' }
    ] }
);

(window.READING_PLACEMENT = window.READING_PLACEMENT || []).push(

  { id: 'p6a', level: 6,
    text: 'Jayden had practised the solo a hundred times in his bedroom. He knew every note. But now, standing in the wings of the school hall, his fingers felt as if they belonged to someone else. Through a gap in the curtain he could see the rows of plastic chairs, all full. Somebody’s baby was crying. His mum was in the third row, already holding up her phone, even though nothing was happening yet.\n\nMr Okonjo appeared beside him and crouched down. “Nervous?” he asked.\n\nJayden nodded. His mouth was too dry to speak.\n\n“Good,” said Mr Okonjo. “It means you care. The best players I know are terrified every single time.” He stood up and straightened Jayden’s collar. “Now go and show them what you’ve been hiding in that bedroom.”\n\nJayden took a deep breath, lifted his trumpet and stepped into the light.',
    questions: [
      { q: 'How is Jayden feeling at the start of the passage?', choices: ['Bored', 'Angry', 'Nervous', 'Sleepy'], a: 2 },
      { q: 'Jayden is “standing in the wings”. What are “the wings”?', choices: ['The sides of the stage, out of sight of the audience', 'The front row of seats', 'The car park outside the hall', 'The feathers on a costume'], a: 0 },
      { q: 'Why does the writer say his fingers “felt as if they belonged to someone else”?', choices: ['To show he had hurt his hand', 'To show he was wearing gloves', 'To show he was holding someone else’s trumpet', 'To show his nerves made it hard to control his body'], a: 3 }
    ] },

  { id: 'p6b', level: 6,
    text: 'The octopus may be one of the strangest animals on the planet. It has three hearts: two pump blood through its gills, and the third sends blood around the rest of its body. Its blood is blue, not red, because it uses copper rather than iron to carry oxygen.\n\nAn octopus has no bones at all, so it can squeeze through any gap larger than its beak, which is the only hard part of its body. Each of its eight arms is lined with suckers that can taste as well as grip. Amazingly, a large share of an octopus’s nerve cells are found in its arms rather than its brain, so each arm can explore almost on its own.\n\nOctopuses are also escape artists. In aquariums, they have been known to unscrew lids, slip out of tanks and wriggle through narrow pipes. Clever, curious and slippery, they are a zookeeper’s puzzle.',
    questions: [
      { q: '“Octopuses are also escape artists.” What does “escape artists” mean here?', choices: ['Animals that like to paint', 'Animals that are skilled at getting out of enclosed spaces', 'Animals that perform tricks for visitors', 'Animals that hide by changing colour'], a: 1 },
      { q: 'Why might an octopus be “a zookeeper’s puzzle”?', choices: ['It is hard to keep in its tank because it is clever and can escape', 'It is difficult to feed', 'Nobody knows what it looks like', 'It sleeps all day'], a: 0 },
      { q: 'Why does the writer use the word “Amazingly” at the start of a sentence?', choices: ['To show the fact is untrue', 'To introduce a new animal', 'To show the writer finds the fact surprising and wants the reader to feel the same', 'To end the paragraph'], a: 2 }
    ] },

  { id: 'p7a', level: 7,
    text: 'The bell had rung four minutes ago, and Lina was still standing outside Room 14, reading the timetable in her hand for the tenth time. Room 14. Geography. Ms Price. She was in the right place. She simply could not make her hand open the door.\n\nAt her old school in Lisbon, everyone had known her name, and her grandmother’s name, and the name of the scruffy dog that followed her to the gate every morning. Here, nobody knew anything about her except that she was new, and that her English, though good, came out slowly when she was nervous.\n\nThrough the small window in the door she could see thirty heads bent over their books. A boy near the front was spinning a pen. Nobody had noticed she was missing.\n\nThen footsteps came pounding down the corridor. A tall girl with a sports bag skidded to a halt beside her. “Are you late too?” she said, grinning. “Come on. If we go in together, she can only shout at us once.”',
    questions: [
      { q: 'Why can Lina not make herself open the door?', choices: ['The door is locked', 'She is anxious about walking into a room full of strangers', 'She is in the wrong classroom', 'She does not like geography'], a: 1 },
      { q: 'Why does the writer describe Lina’s old school in Lisbon?', choices: ['To explain how to travel to Portugal', 'To show that her old school was bigger', 'To contrast feeling known there with feeling invisible in her new school', 'To show she did not like her old school'], a: 2 },
      { q: '“She can only shout at us once.” What does this suggest about the tall girl?', choices: ['She is rude to teachers', 'She is frightened of Ms Price', 'She wants Lina to get into trouble', 'She is friendly and uses humour to put Lina at ease'], a: 3 }
    ] },

  { id: 'p7b', level: 7,
    text: 'For centuries, a group of ravens has lived at the Tower of London, and they are taken very seriously indeed. According to legend, if the ravens ever leave the Tower, the kingdom will fall. Nobody is quite sure where the story began — some historians suspect it is much younger than it claims — but nobody is keen to test it either.\n\nToday, at least six ravens are kept at the Tower at all times, along with a spare or two. They are cared for by a Yeoman Warder known as the Ravenmaster, who feeds them and keeps a close eye on their health. Their wing feathers are lightly trimmed so that they do not stray too far.\n\nEach raven has its own name and personality, and not all of them behave. One raven, George, was even dismissed from royal service in 1986 for repeatedly attacking television aerials. He was sent to live at a zoo in Wales.',
    questions: [
      { q: '“Nobody is keen to test it either.” What does “keen” mean here?', choices: ['Eager', 'Sharp', 'Able', 'Afraid'], a: 0 },
      { q: 'Why might the Tower keep “a spare or two”?', choices: ['So that visitors have more birds to photograph', 'So there are always at least six, even if one dies or flies away', 'Because ravens get lonely in pairs', 'Because the Ravenmaster likes birds'], a: 1 },
      { q: 'Why does the writer include the story of George being “dismissed from royal service”?', choices: ['To warn readers about television aerials', 'To prove the legend is true', 'To add humour by describing a bird as if it were a badly behaved employee', 'To explain how ravens are trained'], a: 2 }
    ] },

  { id: 'p8a', level: 8,
    text: 'The fog came down faster than the forecast had promised. One minute, Tomasz could see the whole valley spread out below him like a map; the next, the world had shrunk to a grey circle five metres wide. The path, which had been so obvious, split into three thin trails, each disappearing into nothing.\n\nHe stopped. Somewhere to his left, a sheep coughed, a strangely human sound. His phone showed one bar of signal, then none.\n\nThink, he told himself. Don’t panic. Panic is what gets people hurt.\n\nHe remembered his grandfather’s voice, patient and dry: If you’re lost on a mountain, the mountain isn’t going anywhere. Neither should you. Tomasz sat down on a flat rock, zipped his coat up to his chin and pulled out the flask of tea his mother had insisted on packing. For the first time all day, he was grateful that she worried so much.\n\nFar below, faint but unmistakable, a dog began to bark.',
    questions: [
      { q: 'Why does the writer describe the valley “like a map” and then the world shrinking to “a grey circle”?', choices: ['To show how suddenly Tomasz loses his view and his sense of direction', 'To explain how to read a map', 'To show the weather is improving', 'To describe the shape of the mountain'], a: 0 },
      { q: '“Faint but unmistakable.” What does “unmistakable” mean?', choices: ['Very loud', 'Imaginary', 'Frightening', 'Impossible to confuse with anything else'], a: 3 },
      { q: 'What does the final sentence suggest?', choices: ['Tomasz is about to be attacked', 'People, and possibly help, may be closer than he thought', 'The fog has completely cleared', 'His grandfather has come to find him'], a: 1 }
    ] },

  { id: 'p8b', level: 8,
    text: 'If you find it almost impossible to get up for school, there may be a scientific reason — and it is not laziness. During adolescence, the body’s internal clock shifts. The brain starts releasing melatonin, the hormone that makes us feel sleepy, later in the evening than it did in childhood. As a result, many teenagers simply do not feel tired until late at night, yet they still need around eight to ten hours of sleep.\n\nThe problem is that school does not shift with them. A teenager who cannot fall asleep until eleven but must wake at half past six is losing hours of rest, night after night. Researchers have linked long-term lack of sleep to poorer concentration, low mood and weaker memory.\n\nSome schools have experimented with later start times, and several have reported that students arrive more alert. Critics point out that later starts can cause problems for families and transport. The debate continues. In the meantime, scientists offer one piece of advice that costs nothing: put your phone away an hour before bed.',
    questions: [
      { q: '“During adolescence, the body’s internal clock shifts.” What does “adolescence” mean?', choices: ['Early childhood', 'Old age', 'The years of growing from a child into an adult', 'The school holidays'], a: 2 },
      { q: 'Why does the writer begin with “If you find it almost impossible to get up for school”?', choices: ['To blame teenagers for being lazy', 'To address teenage readers directly and link the topic to their own experience', 'To advertise a new alarm clock', 'To tell a story about the writer’s childhood'], a: 1 },
      { q: 'What is the writer’s attitude to later school start times?', choices: ['Strongly against them', 'Balanced — giving evidence for them and the concerns of critics', 'Mocking — treating the idea as a joke', 'Certain that every school must change immediately'], a: 1 }
    ] },

  { id: 'p9a', level: 9,
    text: 'It was on the evening of the fourteenth of November that I first beheld Thornmere House, and I confess that my spirits, already much depressed by a long and jolting journey, sank lower still at the sight of it. The house stood alone upon a bare rise of ground, its grey walls streaked black by years of rain, and its many windows — of which only one showed any light — gazed out over the moor with an expression I can only describe as reproachful. A row of stunted fir trees, bent double by the wind, appeared to be fleeing from the place, and could hardly be blamed for it.\n\nThe coachman, a taciturn fellow who had not spoken above six words to me in as many hours, set down my trunk upon the gravel and departed with an alacrity that did little to reassure me. I stood for some moments in the gathering dusk, resolving to be sensible. A house, I told myself, is merely stone and timber. It can harbour no ill will.\n\nThen the single lighted window went dark.',
    questions: [
      { q: 'The coachman “departed with an alacrity”. What does “alacrity” mean?', choices: ['Eager speed', 'Great sadness', 'Careful politeness', 'A loud noise'], a: 0 },
      { q: 'The fir trees “appeared to be fleeing from the place, and could hardly be blamed for it”. What is the effect of this?', choices: ['It shows the trees are being cut down', 'It uses personification with dry humour, suggesting even nature wants to escape the house', 'It describes a storm that is about to begin', 'It shows the narrator loves the countryside'], a: 1 },
      { q: 'Why does the narrator tell herself that a house “can harbour no ill will”?', choices: ['She is an expert on buildings', 'She wants to buy the house', 'She is frightened and is trying to reason herself out of it', 'She is explaining the house’s history'], a: 2 }
    ] },

  { id: 'p9b', level: 9,
    text: 'My brother says I exaggerate, which is the most ridiculous thing anyone has ever said in the entire history of the world. I simply notice things that other people are too busy to see.\n\nFor instance, I noticed that Mr Gallagher at number 9 has started bringing his bins in at exactly 6.42 every evening, which is suspicious, because for three years he brought them in whenever he felt like it. I noticed that he has bought a new padlock for his shed. And I noticed — this is the important part — that last Tuesday he came home carrying a shovel.\n\nI have recorded all of this in a notebook, which I have labelled DOSSIER.\n\nMy brother says Mr Gallagher is probably just growing tomatoes. My brother also once thought a slow-worm was a snake, so I don’t think we need to take his opinion very seriously.\n\nTonight, I am going to watch the shed. I have biscuits, a torch and an extremely good hiding place behind the recycling. If anything happens, I will be ready. If nothing happens, that will be suspicious too.',
    questions: [
      { q: 'The narrator says that calling her an exaggerator is “the most ridiculous thing anyone has ever said in the entire history of the world”. What is the effect?', choices: ['It proves her brother is wrong', 'It is ironic: she exaggerates while denying that she exaggerates, which makes her funny and unreliable', 'It shows that she is a calm, balanced narrator', 'It suggests her brother is a famous liar'], a: 1 },
      { q: 'She labels her notebook “DOSSIER”. What is a dossier?', choices: ['A diary of private feelings', 'A shopping list', 'A secret code', 'A collection of documents about a person or subject'], a: 3 },
      { q: '“If nothing happens, that will be suspicious too.” What does this reveal about the narrator?', choices: ['She has already decided Mr Gallagher is guilty and will twist any evidence to fit', 'She thinks Mr Gallagher is innocent', 'She is too scared to watch the shed', 'She is planning to apologise to Mr Gallagher'], a: 0 }
    ] }
);
