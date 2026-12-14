// Jotter reading passages for Years 1–5 (levels 1–5). All original writing.
(window.READING = window.READING || []).push(

  // ───────────────────────────── LEVEL 1 ─────────────────────────────
  { id: 'l1-muddy-boots', level: 1, genre: 'Fiction', title: 'Muddy Boots',
    blurb: 'Ana’s new red boots meet a very big puddle, and Grandad makes a splashy mistake!',
    sections: [
      'Ana has new red boots. It is raining.\n\n“Can we go out?” asks Ana.\n\n“Yes,” says Grandad. “We can go to the park.”',
      'At the park there is a big puddle. Ana jumps in. Splash!\n\nGrandad jumps in too. But Grandad has his slippers on! SPLOSH! Mud gets on his socks. Ana laughs and laughs.',
      'At home, the red boots are brown. Grandad’s socks are brown too.\n\nAna wipes her boots with a cloth. Grandad puts his socks in the wash. Then they sit by the fire and have hot toast.'
    ],
    checks: [
      { q: 'What colour are Ana’s new boots?', choices: ['Blue', 'Red', 'Yellow'], a: 1 },
      { q: 'What did Grandad have on his feet?', choices: ['Slippers', 'Boots', 'Trainers'], a: 0 },
      { q: 'What did Ana and Grandad have by the fire?', choices: ['Hot soup', 'Cake', 'Hot toast'], a: 2 }
    ],
    questions: [
      { q: 'Where do Ana and Grandad go?', choices: ['To the shop', 'To the park', 'To the beach'], a: 1, skill: 'retrieve',
        why: 'Grandad says, “We can go to the park.”' },
      { q: 'Why does Ana laugh and laugh?', choices: ['Grandad jumped in the puddle in his slippers', 'Ana fell over', 'A dog jumped in the puddle'], a: 0, skill: 'infer',
        why: 'Grandad had his slippers on, not boots, so mud got on his socks. That is very funny!' },
      { q: 'What is a “puddle”?', choices: ['A big hill', 'A kind of boot', 'A small pool of water on the ground'], a: 2, skill: 'vocab',
        why: 'It is raining, and when Ana jumps in the puddle it goes “Splash!”, so it must be water on the ground.' },
      { q: 'What happens first?', choices: ['Ana wipes her boots', 'Ana jumps in the puddle', 'They have hot toast'], a: 1, skill: 'sequence',
        why: 'Ana jumps in the puddle at the park. She wipes her boots and has toast later, when she is back at home.' }
    ],
    write: { prompt: 'What was the funniest part of the story? Write 1 or 2 sentences and say why.', minWords: 8,
      success: ['Say which part was funny', 'Give a reason using “because”', 'Use a capital letter and a full stop'],
      keywords: ['grandad', 'slippers', 'puddle', 'socks', 'because', 'funny'],
      model: 'The funniest part was when Grandad jumped in the puddle in his slippers. It was funny because his socks got muddy.' },
    vocab: [
      { word: 'puddle', meaning: 'a small pool of rainwater on the ground' },
      { word: 'slippers', meaning: 'soft shoes you wear inside the house' },
      { word: 'cloth', meaning: 'a piece of soft material for wiping and cleaning' }
    ] },

  { id: 'l1-hedgehogs', level: 1, genre: 'Non-fiction', title: 'Hedgehogs',
    blurb: 'Spiky, snuffly and out at night: find out about hedgehogs and how you can help them.',
    sections: [
      'A hedgehog is a small animal. It has lots of spikes on its back. The spikes are called spines.\n\nIf a hedgehog is scared, it rolls up into a spiky ball.',
      'Hedgehogs sleep in the day. At night they wake up to find food. They eat slugs, worms and beetles.\n\nIn winter, hedgehogs sleep in a nest of leaves. This long sleep is called hibernation.',
      'You can help hedgehogs. Leave a small gap under your fence, so they can go from garden to garden.\n\nDo not give them milk. It makes them ill. Give them water.'
    ],
    checks: [
      { q: 'What are a hedgehog’s spikes called?', choices: ['Spines', 'Hairs', 'Horns'], a: 0 },
      { q: 'When do hedgehogs look for food?', choices: ['In the morning', 'At night', 'At lunchtime'], a: 1 },
      { q: 'What should you give a hedgehog to drink?', choices: ['Milk', 'Juice', 'Water'], a: 2 }
    ],
    questions: [
      { q: 'What does a hedgehog do if it is scared?', choices: ['It runs up a tree', 'It rolls into a spiky ball', 'It hides in a pond'], a: 1, skill: 'retrieve',
        why: 'The text says, “If a hedgehog is scared, it rolls up into a spiky ball.”' },
      { q: 'What does “hibernation” mean?', choices: ['A big meal', 'A nest of sticks', 'A long sleep in winter'], a: 2, skill: 'vocab',
        why: 'The text says hedgehogs sleep in winter, and “this long sleep is called hibernation.”' },
      { q: 'Why might a gardener be happy to see a hedgehog?', choices: ['It eats slugs that nibble plants', 'It digs up the weeds', 'It waters the flowers'], a: 0, skill: 'infer',
        why: 'The text says hedgehogs eat slugs. Slugs nibble plants, so a hedgehog helps the garden.' },
      { q: 'What is this text mostly about?', choices: ['How to build a fence', 'Facts about hedgehogs', 'A hedgehog called Spike'], a: 1, skill: 'summarise',
        why: 'The text gives lots of facts: what hedgehogs look like, what they eat, when they sleep and how to help them.' }
    ],
    write: { prompt: 'Write 1 or 2 sentences telling a friend how they can help hedgehogs. Use facts from the text.', minWords: 8,
      success: ['Give one way to help hedgehogs', 'Use a fact from the text', 'Use capital letters and full stops'],
      keywords: ['gap', 'fence', 'water', 'milk', 'garden', 'help'],
      model: 'You can help hedgehogs by leaving a gap under your fence. Give them water, but not milk, because milk makes them ill.' },
    vocab: [
      { word: 'spines', meaning: 'the sharp spikes on a hedgehog’s back' },
      { word: 'hibernation', meaning: 'a long, deep sleep that some animals have all through the winter' },
      { word: 'beetles', meaning: 'small insects with hard, shiny backs' }
    ] },

  { id: 'l1-wobbly-tooth', level: 1, genre: 'Fiction', title: 'The Wobbly Tooth',
    blurb: 'Kemi’s tooth is very wobbly. Where will it end up?',
    sections: [
      'Kemi has a wobbly tooth. It wiggles when she talks. It wiggles when she eats.\n\n“Will it come out?” she asks Mum.\n\n“Soon,” says Mum.',
      'At lunch, Kemi has a big green apple. She takes a big bite. Crunch!\n\nThen she stops. Her tooth is not wobbly. It is not there at all!',
      'Kemi looks on the floor. She looks under the table. No tooth!\n\nThen Mum points at the apple. There is the tooth, stuck in the apple!\n\nKemi grins. “Can the tooth fairy have the apple too?” she asks.'
    ],
    checks: [
      { q: 'What does Kemi’s tooth do when she talks?', choices: ['It wiggles', 'It hurts', 'It shines'], a: 0 },
      { q: 'What does Kemi have at lunch?', choices: ['A banana', 'A big green apple', 'A sandwich'], a: 1 },
      { q: 'Where is the tooth?', choices: ['On the floor', 'Under the table', 'Stuck in the apple'], a: 2 }
    ],
    questions: [
      { q: 'What colour is the apple?', choices: ['Red', 'Green', 'Yellow'], a: 1, skill: 'retrieve',
        why: 'The text says Kemi has “a big green apple”.' },
      { q: 'How does Kemi feel at the end?', choices: ['Sad', 'Cross', 'Happy'], a: 2, skill: 'infer',
        why: 'Kemi grins. A grin is a big smile, so she is happy.' },
      { q: 'What does “wobbly” mean?', choices: ['Loose and moving a little', 'Very white', 'Very sore'], a: 0, skill: 'vocab',
        why: 'The tooth “wiggles” when Kemi talks and eats, so it must be loose.' },
      { q: 'What will Kemi probably do with her tooth tonight?', choices: ['Throw it in the bin', 'Put it under her pillow for the tooth fairy', 'Plant it in the garden'], a: 1, skill: 'predict',
        why: 'Kemi talks about the tooth fairy, so she will probably leave the tooth for her.' }
    ],
    write: { prompt: 'How did Kemi feel when she found her tooth in the apple? Write 1 or 2 sentences.', minWords: 8,
      success: ['Say how Kemi felt', 'Give a reason using “because”', 'Use a capital letter and a full stop'],
      keywords: ['happy', 'surprised', 'tooth', 'apple', 'grins', 'because'],
      model: 'Kemi felt happy because her tooth came out at last. She was surprised to see it stuck in the apple!' },
    vocab: [
      { word: 'wobbly', meaning: 'loose and moving a little from side to side' },
      { word: 'grins', meaning: 'smiles a big smile' },
      { word: 'crunch', meaning: 'the noise you hear when you bite something hard' }
    ] },

  // ───────────────────────────── LEVEL 2 ─────────────────────────────
  { id: 'l2-snail-race', level: 2, genre: 'Fiction', title: 'The Great Snail Race',
    blurb: 'Lightning versus Sir Slime: the slowest race in history is about to begin!',
    sections: [
      'After the rain, the garden was full of snails. Priya and Josh each picked one.\n\n“Mine is called Lightning,” said Priya. “He is super fast.”\n\n“Mine is called Sir Slime,” said Josh. “He is a champion.”\n\nThey drew a start line and a finish line on the path with chalk.',
      '“Ready, steady, GO!” shouted Priya.\n\nNothing happened. The snails just sat there. Then, very slowly, Lightning poked out his feelers. Sir Slime stretched his body out of his shell.\n\n“Come on!” cried Josh. “Go, go, go!”\n\nAt last, Lightning began to slide forward... and then he turned round and slid the wrong way.',
      'Ten minutes later, the snails had hardly moved at all. Josh had an idea. He put a juicy lettuce leaf just past the finish line. Sir Slime waved his feelers and turned towards it.\n\n“That’s cheating!” said Priya.\n\nBut Sir Slime did not care. He slid over the finish line and munched the leaf. Lightning had gone to sleep in his shell.'
    ],
    checks: [
      { q: 'What did Priya and Josh use to draw the lines?', choices: ['Paint', 'Chalk', 'Crayons'], a: 1 },
      { q: 'Which way did Lightning slide?', choices: ['The wrong way', 'Straight to the finish', 'Up the fence'], a: 0 },
      { q: 'What did Josh put past the finish line?', choices: ['A carrot', 'A stone', 'A lettuce leaf'], a: 2 }
    ],
    questions: [
      { q: 'When did the children find the snails?', choices: ['On a snowy day', 'After the rain', 'At bedtime'], a: 1, skill: 'retrieve',
        why: 'The first sentence says, “After the rain, the garden was full of snails.”' },
      { q: 'What happened straight after Priya shouted “GO!”?', choices: ['Nothing happened', 'Sir Slime won the race', 'Josh put down a leaf'], a: 0, skill: 'sequence',
        why: 'The text says, “Nothing happened. The snails just sat there.” The leaf and the win came much later.' },
      { q: 'Why did Priya say, “That’s cheating!”?', choices: ['Josh picked up his snail and carried it', 'Josh used a leaf to tempt his snail to the finish', 'Josh moved the finish line'], a: 1, skill: 'infer',
        why: 'Josh put a lettuce leaf past the finish line so that Sir Slime would slide towards it. Priya thinks that is not fair.' },
      { q: 'Sir Slime “munched” the leaf. What does “munched” mean?', choices: ['Hid under his shell', 'Threw it away', 'Ate it with big, noisy bites'], a: 2, skill: 'vocab',
        why: 'Sir Slime wanted the juicy leaf, so he ate it. “Munched” means chewing in a busy, noisy way.' },
      { q: 'Why is it funny that Priya’s snail is called Lightning?', choices: ['Because it was a stormy day', 'Because lightning is very fast, but her snail is very slow', 'Because lightning is bright yellow'], a: 1, skill: 'author',
        why: 'Priya says he is “super fast”, but Lightning slid the wrong way and fell asleep. His name is the opposite of what he is like.' }
    ],
    write: { prompt: 'Who do you think should win the snail race? Write 2 or 3 sentences and give reasons from the story.', minWords: 15,
      success: ['Say who you think should win', 'Give a reason using “because”', 'Use something that happened in the story', 'Use capital letters and full stops'],
      keywords: ['sir slime', 'lightning', 'leaf', 'cheating', 'because', 'finish line', 'fair'],
      model: 'I think the race should be a draw. Sir Slime crossed the finish line, but only because Josh cheated with a lettuce leaf. Lightning went the wrong way and fell asleep, so he did not win either.' },
    vocab: [
      { word: 'champion', meaning: 'the very best; a winner' },
      { word: 'feelers', meaning: 'the long, soft stalks on a snail’s head' },
      { word: 'munched', meaning: 'ate with big, noisy bites' }
    ] },

  { id: 'l2-busy-bees', level: 2, genre: 'Non-fiction', title: 'Busy Bees',
    blurb: 'Meet the hard-working honeybees and find out how they make honey and talk to each other.',
    sections: [
      'Honeybees live together in a home called a hive. One hive can have thousands of bees in it!\n\nEach hive has one queen bee. Her job is to lay eggs. Most of the other bees are worker bees, and they are very busy indeed.',
      'Worker bees fly from flower to flower. They suck up a sweet juice called nectar. They also collect a yellow dust called pollen, which sticks to their furry bodies.\n\nWhen a bee lands on the next flower, some of the pollen rubs off. This helps the plant to make seeds and fruit.',
      'Back at the hive, the bees turn the nectar into honey. They keep it in tiny wax rooms that have six sides.\n\nIf a bee finds lots of flowers, it does a special waggle dance. The dance shows the other bees which way to fly to find the food!'
    ],
    checks: [
      { q: 'What is the queen bee’s job?', choices: ['To make wax', 'To lay eggs', 'To guard the door'], a: 1 },
      { q: 'What is the sweet juice inside flowers called?', choices: ['Nectar', 'Pollen', 'Wax'], a: 0 },
      { q: 'What does the waggle dance show the other bees?', choices: ['When to go to sleep', 'Where the queen is', 'Which way to fly to find food'], a: 2 }
    ],
    questions: [
      { q: 'What is a honeybee’s home called?', choices: ['A nest', 'A burrow', 'A den', 'A hive'], a: 3, skill: 'retrieve',
        why: 'The text says honeybees “live together in a home called a hive”.' },
      { q: 'What is “pollen”?', choices: ['A yellow dust made by flowers', 'A sweet juice inside flowers', 'A kind of honey'], a: 0, skill: 'vocab',
        why: 'The text says bees “collect a yellow dust called pollen”. The sweet juice is nectar.' },
      { q: 'Why are bees important to fruit farmers?', choices: ['They eat the bad fruit', 'They carry pollen that helps plants make fruit', 'They scare birds away', 'They water the trees'], a: 1, skill: 'infer',
        why: 'When pollen rubs off on the next flower, it “helps the plant to make seeds and fruit”. No bees means less fruit.' },
      { q: 'What do worker bees do with nectar after they collect it?', choices: ['Turn it into honey back at the hive', 'Give it back to the flowers', 'Throw it on the ground'], a: 0, skill: 'sequence',
        why: 'The text says, “Back at the hive, the bees turn the nectar into honey.”' },
      { q: 'Which would be the best new title for this text?', choices: ['My Pet Bee', 'The Biggest Flower in the World', 'How Honeybees Live and Work'], a: 2, skill: 'summarise',
        why: 'The whole text is about how honeybees live in hives, collect nectar and pollen, make honey and dance.' }
    ],
    write: { prompt: 'Write 2 or 3 sentences explaining why bees are important. Use facts from the text.', minWords: 15,
      success: ['Explain one thing bees do', 'Use a fact from the text', 'Use “because” or “so” to explain', 'Use capital letters and full stops'],
      keywords: ['pollen', 'honey', 'flowers', 'fruit', 'seeds', 'nectar', 'because'],
      model: 'Bees are important because they carry pollen from flower to flower. This helps plants to make seeds and fruit. Bees also turn nectar into honey, which we can eat.' },
    vocab: [
      { word: 'hive', meaning: 'a home where a big group of bees lives' },
      { word: 'nectar', meaning: 'a sweet juice found inside flowers' },
      { word: 'pollen', meaning: 'a fine yellow dust made by flowers' },
      { word: 'wax', meaning: 'a soft material that bees make to build the rooms in their hive' }
    ] },

  { id: 'l2-wet-play', level: 2, genre: 'Poetry', title: 'Wet Play',
    blurb: 'A rhyming poem about the rainiest, noisiest, most unfair playtime ever.',
    sections: [
      'The rain is drumming on the roof,\nIt’s streaming down the glass.\nOur teacher says, “It’s wet play, folks!”\nAnd groans go round the class.\n\nNo skipping ropes, no football games,\nNo racing round the yard.\nWe have to stay inside today,\nAnd sitting still is hard!',
      'So Leo builds a tower of bricks\nThat wobbles near the sink,\nAnd Maya draws a dragon\nThat is purple, green and pink.\n\nThe board games tumble off the shelf,\nBut half the bits have gone,\nAnd Sam and Ruby squabble\nOver who has really won.',
      'At last we hear the ringing bell.\nWe tidy up the floor.\nThen someone shouts, “Hey, look outside!”\nWe crowd around the door.\n\nThe clouds have gone, the sky is blue,\nThe sun is shining bright...\nBut playtime’s over! Back to maths!\nIt really isn’t right!'
    ],
    checks: [
      { q: 'What is the rain doing on the roof?', choices: ['Drumming', 'Dripping', 'Dancing'], a: 0 },
      { q: 'What colours is Maya’s dragon?', choices: ['Red, gold and black', 'Purple, green and pink', 'Blue and silver'], a: 1 },
      { q: 'What is the sky like at the end?', choices: ['Dark and stormy', 'Full of snow', 'Blue, with the sun shining'], a: 2 }
    ],
    questions: [
      { q: 'Which games can the children NOT play at wet play?', choices: ['Board games', 'Skipping and football', 'Drawing'], a: 1, skill: 'retrieve',
        why: 'The poem says, “No skipping ropes, no football games”. They still play board games and draw inside.' },
      { q: 'How do the children feel when the teacher says it is wet play?', choices: ['Fed up', 'Excited', 'Scared'], a: 0, skill: 'infer',
        why: '“Groans go round the class.” People groan when they are fed up or disappointed.' },
      { q: 'Sam and Ruby “squabble”. What does “squabble” mean?', choices: ['Hug', 'Sing', 'Argue'], a: 2, skill: 'vocab',
        why: 'They squabble “over who has really won”, so they are arguing about the game.' },
      { q: 'Why do you think the poet ends with “It really isn’t right!”?', choices: ['To say the maths answers are wrong', 'To show the children think it is unfair that the sun comes out just as playtime ends', 'To say the bell is broken'], a: 1, skill: 'author',
        why: 'The sun comes out when playtime is over, so the children cannot go outside after all. They think that is unfair.' },
      { q: 'What do the children do just after the bell rings?', choices: ['They tidy up the floor', 'Leo builds a tower', 'They play football'], a: 0, skill: 'sequence',
        why: 'The poem says, “At last we hear the ringing bell. / We tidy up the floor.”' }
    ],
    write: { prompt: 'How do the children feel at the end of the poem? Write 2 or 3 sentences and use words from the poem to explain why.', minWords: 15,
      success: ['Say how the children feel', 'Explain why using “because”', 'Use a word or line from the poem', 'Use capital letters and full stops'],
      keywords: ['sun', 'playtime', 'over', 'maths', 'unfair', 'cross', 'because', 'fed up'],
      model: 'At the end of the poem the children feel cross. This is because the sun comes out just when playtime is over. The poem says “It really isn’t right!” so they think it is unfair.' },
    vocab: [
      { word: 'drumming', meaning: 'making a beating sound again and again, like a drum' },
      { word: 'groans', meaning: 'low, unhappy sounds' },
      { word: 'squabble', meaning: 'argue about something small' }
    ] },

  // ───────────────────────────── LEVEL 3 ─────────────────────────────
  { id: 'l3-strawberry-thief', level: 3, genre: 'Fiction', title: 'The Strawberry Thief',
    blurb: 'Someone is stealing Grandad Joe’s strawberries. Can Detective Isla crack the case?',
    sections: [
      'Every Saturday, Isla helped Grandad Joe on his allotment. Her favourite job was checking the strawberries. This week, though, something was wrong.\n\n“Grandad!” she shouted. “Someone has been eating our strawberries!”\n\nGrandad Joe hurried over. Three of the biggest, reddest strawberries had holes in them. One had been nibbled almost to nothing. Grandad scratched his beard. “We have a thief,” he said gravely.',
      'Isla took out her notebook. If there was a thief, she would be the detective. She wrote down the clues.\n\nClue one: the holes were small and pointed, as if something had stabbed the fruit.\n\nClue two: a small black feather lay on the straw.\n\nClue three: one half-eaten strawberry had been dropped on the path, far away from the bed.\n\n“A slug couldn’t carry a strawberry that far,” said Isla slowly. “Our thief must be fast. Maybe it can even fly.”',
      'Isla and Grandad hid behind the shed and waited. Ten minutes passed. Then twenty. Isla’s legs began to ache.\n\nSuddenly, a black bird with a bright orange beak landed on the fence. It hopped down, looked left and right, and jabbed its beak straight into the juiciest strawberry.\n\n“A blackbird!” whispered Isla. “Those holes were beak marks!”\n\nGrandad chuckled. “Case solved, Detective Isla. Now, let’s go and find a net.”'
    ],
    checks: [
      { q: 'What was wrong with the strawberries?', choices: ['They had holes in them', 'They were still green', 'They had all been picked'], a: 0 },
      { q: 'Where did Isla write down the clues?', choices: ['On her hand', 'In her notebook', 'On the shed door'], a: 1 },
      { q: 'Where did Isla and Grandad hide?', choices: ['In the greenhouse', 'Under a tree', 'Behind the shed'], a: 2 }
    ],
    questions: [
      { q: 'What did Isla find lying on the straw?', choices: ['A muddy footprint', 'A slimy slug trail', 'A small black feather'], a: 2, skill: 'retrieve',
        why: 'Clue two says, “a small black feather lay on the straw.”' },
      { q: 'Grandad says “We have a thief” gravely. What does “gravely” mean?', choices: ['Happily', 'In a serious way', 'Very loudly'], a: 1, skill: 'vocab',
        why: 'Grandad is worried that his best strawberries are being eaten, so he speaks seriously.' },
      { q: 'Why did Isla decide the thief was not a slug?', choices: ['Slugs don’t like strawberries', 'Slugs only come out in winter', 'Grandad told her it was a bird', 'A slug couldn’t carry a strawberry all the way to the path'], a: 3, skill: 'infer',
        why: 'One strawberry was dropped on the path, far from the bed. Isla says, “A slug couldn’t carry a strawberry that far.”' },
      { q: 'Why do you think the writer calls Isla “Detective Isla” at the end?', choices: ['Because she used clues to solve the mystery, just like a real detective', 'Because she is a police officer', 'Because it is written on her notebook'], a: 0, skill: 'author',
        why: 'Isla wrote down clues, worked out that the thief might fly, and then watched to catch it. That is exactly what a detective does.' },
      { q: 'What will Isla and Grandad most likely do next?', choices: ['Plant more carrots', 'Put a net over the strawberries to keep birds off', 'Give up growing strawberries'], a: 1, skill: 'predict',
        why: 'Grandad says, “Now, let’s go and find a net,” so they will probably cover the strawberries to protect them from the blackbird.' }
    ],
    write: { prompt: 'Imagine you are Isla. Write a short detective report explaining how you solved the mystery. Use the clues from the story.', minWords: 30,
      success: ['Name the thief', 'Explain at least two of the clues', 'Use time words like “first”, “then” or “finally”', 'Use capital letters and full stops'],
      keywords: ['blackbird', 'beak', 'feather', 'holes', 'clue', 'path', 'shed', 'fly'],
      model: 'First, I saw small pointed holes in the strawberries. Then I found a black feather on the straw and a strawberry dropped on the path, so I knew the thief could fly. Finally, Grandad and I hid behind the shed and saw a blackbird jab its beak into a strawberry. Case solved!' },
    vocab: [
      { word: 'allotment', meaning: 'a small piece of land that people rent to grow fruit and vegetables' },
      { word: 'gravely', meaning: 'in a serious way' },
      { word: 'detective', meaning: 'someone who solves mysteries by looking for clues' },
      { word: 'chuckled', meaning: 'laughed quietly' }
    ] },

  { id: 'l3-great-fire', level: 3, genre: 'Non-fiction', title: 'The Great Fire of London',
    blurb: 'In 1666, a spark in a bakery started a fire that changed London for ever.',
    sections: [
      'In 1666, London was a crowded, busy city. Most houses were made of wood, and they were packed tightly together along narrow streets. The summer had been long and hot, so everything was very dry.\n\nIn the early hours of Sunday 2nd September, a fire started in a bakery on Pudding Lane. The baker was called Thomas Farriner. Nobody knows exactly how it began, but a spark from his oven may have set something alight.',
      'A strong wind blew the flames from house to house. People threw water from leather buckets, but the fire was far too big. Many families grabbed whatever they could carry and escaped in boats along the River Thames.\n\nTo stop the fire spreading, people pulled down houses with long hooks. Later, gunpowder was used to blow up buildings, so that the flames had nothing left to burn.',
      'The fire burned for about four days. It destroyed more than 13,000 houses and the old St Paul’s Cathedral.\n\nWe know a lot about the fire because a man called Samuel Pepys wrote about it in his diary. He even buried his cheese in his garden to keep it safe!\n\nAfterwards, London was rebuilt with brick and stone instead of wood. The new St Paul’s Cathedral was designed by Christopher Wren, and it still stands today.'
    ],
    checks: [
      { q: 'Where did the fire start?', choices: ['In a church', 'In a bakery on Pudding Lane', 'Beside the River Thames'], a: 1 },
      { q: 'How did people try to stop the fire spreading?', choices: ['They pulled down houses', 'They waited for rain', 'They built a stone wall'], a: 0 },
      { q: 'Who wrote about the fire in his diary?', choices: ['Christopher Wren', 'Thomas Farriner', 'Samuel Pepys'], a: 2 }
    ],
    questions: [
      { q: 'How long did the fire burn for?', choices: ['About one day', 'About four days', 'About two weeks', 'About a month'], a: 1, skill: 'retrieve',
        why: 'The text says, “The fire burned for about four days.”' },
      { q: 'Why did the fire spread so quickly?', choices: ['The River Thames had dried up', 'The houses were made of stone', 'The houses were wooden, dry and close together, and the wind was strong', 'Nobody tried to stop it'], a: 2, skill: 'infer',
        why: 'The houses were wooden and “packed tightly together”, the summer had made everything dry, and “a strong wind blew the flames from house to house”.' },
      { q: 'The fire “destroyed” more than 13,000 houses. What does “destroyed” mean?', choices: ['Ruined completely', 'Painted black', 'Moved somewhere else'], a: 0, skill: 'vocab',
        why: 'The houses burned down, so they were ruined and could not be used any more.' },
      { q: 'Why do you think the writer included the fact that Samuel Pepys buried his cheese?', choices: ['To give the reader a recipe', 'To show that cheese can start fires', 'To tell us that Pepys was a baker', 'To add a surprising detail that shows how desperate people were to save their things'], a: 3, skill: 'author',
        why: 'It is an unusual, memorable fact that makes the text more interesting. It shows people were trying to save anything they could, even food.' },
      { q: 'Which of these happened LAST?', choices: ['A fire started in a bakery', 'Houses were pulled down with hooks', 'London was rebuilt with brick and stone'], a: 2, skill: 'sequence',
        why: 'London was rebuilt “afterwards”, once the fire was over.' }
    ],
    write: { prompt: 'Imagine you lived in London in 1666. Write a diary entry about the day of the fire, like Samuel Pepys. Use facts from the text.', minWords: 30,
      success: ['Write in the first person (I, we, my)', 'Include at least two facts from the text', 'Say how you felt', 'Use time words like “first”, “then” and “later”'],
      keywords: ['pudding lane', 'bakery', 'wind', 'river thames', 'boat', 'buckets', 'scared', 'houses'],
      model: 'Sunday 2nd September 1666. Early this morning, I woke up to shouting. A fire had started in a bakery on Pudding Lane. The strong wind blew the flames from house to house. First we threw buckets of water, but it was no use. Later, we escaped in a boat along the River Thames. I was so scared.' },
    vocab: [
      { word: 'crowded', meaning: 'full of people, with very little space' },
      { word: 'destroyed', meaning: 'damaged so badly that it is completely ruined' },
      { word: 'diary', meaning: 'a book where you write about what happens each day' },
      { word: 'cathedral', meaning: 'a very large and important church' }
    ] },

  { id: 'l3-parrot-bus', level: 3, genre: 'Fiction', title: 'The Parrot on the Number 12',
    blurb: 'Who keeps ringing the bell on the Number 12 bus? Amara is about to find out.',
    sections: [
      'On Saturday morning, Amara and her big brother Femi caught the Number 12 bus into town to visit the library. The bus was warm and steamy, and rain trickled down the windows.\n\nAmara was watching two raindrops race each other when she heard a voice behind her.\n\n“Ding ding! Next stop, please!”\n\nThe bus slowed down and the doors hissed open. But nobody got off.',
      '“Ding ding!” said the voice again. The driver stopped the bus once more and frowned into his mirror.\n\nAmara turned round. Sitting on the back of a seat was a grey parrot with a bright red tail. It bobbed its head and seemed to wink at her.\n\n“Femi,” she hissed. “It’s the parrot! The parrot is ringing the bell!”\n\nThe passengers began to giggle. The driver did not.',
      'Femi spotted a little metal ring on the parrot’s leg. On it was a name, Pickle, and a phone number. He called the number straight away, while Amara kept an eye on Pickle.\n\nTen minutes later, a man in a dressing gown and slippers was waiting at the next bus stop, puffing and panting.\n\n“Pickle, you rascal!” he said. “You flew out of my kitchen window!”\n\nPickle hopped onto his shoulder. “Ding ding!” it squawked. “Home time!”'
    ],
    checks: [
      { q: 'What was the weather like?', choices: ['Sunny', 'Rainy', 'Snowy'], a: 1 },
      { q: 'What did the parrot look like?', choices: ['Green with a yellow beak', 'Blue and gold', 'Grey with a bright red tail'], a: 2 },
      { q: 'What was written on the ring on the parrot’s leg?', choices: ['A name and a phone number', 'An address', 'The bus number'], a: 0 }
    ],
    questions: [
      { q: 'Who was Amara travelling with?', choices: ['Her mum', 'Her big brother Femi', 'Her friend Pickle', 'Her teacher'], a: 1, skill: 'retrieve',
        why: 'The first sentence says, “Amara and her big brother Femi caught the Number 12 bus into town.”' },
      { q: 'Why did the bus keep stopping?', choices: ['The bus had broken down', 'The driver was lost', 'The parrot copied the sound of the bell, so the driver thought someone wanted to get off'], a: 2, skill: 'infer',
        why: 'Each time the parrot said “Ding ding! Next stop, please!” the bus stopped, “but nobody got off.”' },
      { q: 'Why does the writer use the very short sentence “The driver did not.”?', choices: ['To show the driver was not amused, which makes the moment funnier', 'To show the driver had fallen asleep', 'Because the writer could not think of anything else to say'], a: 0, skill: 'author',
        why: 'It comes straight after “The passengers began to giggle.” The short sentence shows the driver was not finding it funny at all, and the contrast makes us laugh.' },
      { q: 'The man calls Pickle a “rascal”. What does “rascal” mean?', choices: ['A brave hero', 'A kind of bird', 'Someone who is cheeky and naughty', 'A very good singer'], a: 2, skill: 'vocab',
        why: 'Pickle escaped through a window and caused trouble on the bus. The man is telling him off, but in a fond way.' },
      { q: 'Why was the man wearing a dressing gown and slippers at the bus stop?', choices: ['It was his work uniform', 'He was going to a pyjama party', 'He always dresses like that on buses', 'He rushed out of the house in a hurry to get Pickle back'], a: 3, skill: 'infer',
        why: 'He arrived “puffing and panting” only ten minutes after Femi phoned, so he must have dashed out without getting dressed.' }
    ],
    write: { prompt: 'Imagine you are the bus driver. Write what you would tell your family about your strange day at work. Use details from the story.', minWords: 30,
      success: ['Write as the bus driver, using “I”', 'Include at least two details from the story', 'Say how you felt and why', 'Use capital letters and full stops'],
      keywords: ['parrot', 'ding ding', 'bell', 'stop', 'pickle', 'passengers', 'giggle', 'cross'],
      model: 'Today a parrot rode on my bus! It kept saying “Ding ding!” just like the bell, so I kept stopping the bus. I was cross because nobody got off, and the passengers giggled at me. Then a man in his slippers came to collect the parrot. It was called Pickle.' },
    vocab: [
      { word: 'trickled', meaning: 'flowed slowly in thin lines' },
      { word: 'hissed', meaning: 'said something quietly and sharply' },
      { word: 'passengers', meaning: 'people travelling on a bus, train, boat or plane' },
      { word: 'rascal', meaning: 'a cheeky, naughty person or animal' }
    ] },

  // ───────────────────────────── LEVEL 4 ─────────────────────────────
  { id: 'l4-turning-tide', level: 4, genre: 'Fiction', title: 'The Turning Tide',
    blurb: 'The rock pools are full of treasures, but Jas has forgotten Nana Pearl’s one golden rule.',
    sections: [
      'Nana Pearl had lived by the sea all her life, and she had one rule that was never, ever broken.\n\n“Always check the tide,” she said, tapping the chart pinned up outside the beach café. “Low tide is at eleven. After that, the sea comes back in fast, and it comes in quietly.”\n\nJas nodded, but she was hardly listening. She was already pulling on her jelly shoes, her bucket swinging from her wrist. The rock pools were waiting.',
      'The pools were even better than she remembered. In one, a crab no bigger than a coin scuttled under a ledge. In another, a red sea anemone waved its tentacles like a tiny underwater flower. Jas crouched lower, holding her breath, as a shrimp darted through the seaweed.\n\nShe followed the pools further and further round the rocks. Each one seemed to hide something new. She didn’t notice the gulls rising from the sand. She didn’t notice the gentle slap of water creeping closer.\n\nThen a cold wave washed over her feet.',
      'Jas looked up. The strip of sand she had walked along was gone. Water swirled where it had been, deeper with every wave. Her heart thumped.\n\n“Jas!” Nana Pearl was on the cliff path above, waving both arms. “The steps! Behind you!”\n\nJas spun round. Cut into the rock was a set of old stone steps. She scrambled up them, her bucket clanking, until Nana grabbed her hand.\n\nFor a moment, neither of them spoke. Below, the sea had swallowed the rock pools completely.\n\n“Always check the tide,” said Jas quietly.\n\nNana squeezed her hand. “Always.”'
    ],
    checks: [
      { q: 'What time was low tide?', choices: ['Nine o’clock', 'Eleven o’clock', 'Two o’clock'], a: 1 },
      { q: 'How big was the crab that Jas saw?', choices: ['As big as a plate', 'As big as her bucket', 'No bigger than a coin'], a: 2 },
      { q: 'How did Jas get away from the water?', choices: ['She climbed some old stone steps', 'She swam back to the beach', 'A boat picked her up'], a: 0 }
    ],
    questions: [
      { q: 'At the start, why was Jas “hardly listening” to Nana?', choices: ['She was cross with Nana', 'She was too excited about the rock pools', 'She couldn’t hear because of the waves', 'She was very tired'], a: 1, skill: 'infer',
        why: 'She was “already pulling on her jelly shoes” and “the rock pools were waiting”. Her mind was on exploring, not on Nana’s rule.' },
      { q: 'The crab “scuttled under a ledge”. What does “scuttled” mean?', choices: ['Moved quickly with short steps', 'Swam slowly', 'Fell asleep', 'Changed colour'], a: 0, skill: 'vocab',
        why: 'Crabs hurry sideways on lots of little legs. “Scuttled” describes that quick, hurried movement.' },
      { q: 'The writer repeats “She didn’t notice...” twice. Why?', choices: ['To show that Jas was very clever', 'To describe what gulls like to eat', 'To build tension, because the reader can sense danger that Jas has not spotted'], a: 2, skill: 'author',
        why: 'The repetition makes us feel uneasy. We can tell the water is “creeping closer”, but Jas is too busy to see it, so we start to worry.' },
      { q: 'At the end, “neither of them spoke”. What does this suggest?', choices: ['They were cross with each other', 'They were bored', 'They were tired from swimming', 'They were shaken by how close Jas had come to danger'], a: 3, skill: 'infer',
        why: 'They had just had a big scare. Being silent shows how shocked and relieved they both felt.' },
      { q: 'What is the main message of the story?', choices: ['Crabs can be dangerous', 'Always check the tide when you explore the beach', 'Rock pools are boring', 'Gulls are noisy birds'], a: 1, skill: 'summarise',
        why: 'The story begins and ends with the rule “Always check the tide”, and Jas nearly gets trapped because she ignored it.' }
    ],
    write: { prompt: 'Jas learned an important lesson. Write a paragraph explaining what went wrong and what she learned. Use evidence from the story.', minWords: 40,
      success: ['Explain what Jas did wrong', 'Use evidence or a quotation from the story', 'Say what lesson she learned', 'Use linking words like “because”, “so” and “however”'],
      keywords: ['tide', 'listening', 'rock pools', 'steps', 'nana', 'check', 'water', 'notice'],
      model: 'Jas did not listen properly when Nana told her to check the tide, because she was too excited about the rock pools. She followed the pools further and further and “didn’t notice” the water creeping closer. When a wave washed over her feet, the sand had gone, so she had to scramble up the old steps. She learned that you must always check the tide, because the sea comes in fast and quietly.' },
    vocab: [
      { word: 'tide', meaning: 'the rising and falling of the sea, which happens about twice a day' },
      { word: 'scuttled', meaning: 'moved quickly with short, hurried steps' },
      { word: 'anemone', meaning: 'a soft sea creature that looks like a flower' },
      { word: 'scrambled', meaning: 'climbed quickly and clumsily, using hands and feet' }
    ] },

  { id: 'l4-octopus', level: 4, genre: 'Non-fiction', title: 'The Astonishing Octopus',
    blurb: 'Three hearts, blue blood and brains in its arms: meet the cleverest creature in the sea.',
    sections: [
      'Imagine an animal with three hearts, blue blood and eight bendy arms. It sounds like something from a science-fiction film, but it is real: it is the octopus!\n\nTwo of an octopus’s hearts pump blood through its gills, and the third pumps it around the rest of its body. Its blood is blue because it contains copper, rather than the iron that makes our blood red.\n\nThere are around 300 different kinds of octopus. The smallest could sit on your fingertip, while the giant Pacific octopus can stretch wider than a car.',
      'An octopus has no bones at all. This means it can squeeze through any gap bigger than its beak, which is the only hard part of its body. Each arm is covered in suckers that can both grip and taste. In other words, an octopus can taste things just by touching them!\n\nOctopuses are also masters of disguise. Special cells in their skin let them change colour in less than a second. Some can even make their skin bumpy to match the rocks and seaweed around them.',
      'If a predator such as a shark or a seal comes too close, an octopus can squirt a cloud of dark ink and jet away while its enemy is confused.\n\nScientists believe octopuses are among the cleverest animals without a backbone. In aquariums, some have learned to unscrew jar lids to reach a tasty crab inside, and a few have even escaped from their tanks at night! Perhaps the most astonishing fact of all is that most of an octopus’s brain cells are not in its head, but in its arms.'
    ],
    checks: [
      { q: 'How many hearts does an octopus have?', choices: ['One', 'Two', 'Three'], a: 2 },
      { q: 'What can an octopus’s suckers do?', choices: ['Grip and taste', 'See and hear', 'Breathe air'], a: 0 },
      { q: 'What have some octopuses in aquariums learned to do?', choices: ['Play with a ball', 'Unscrew jar lids', 'Count to ten'], a: 1 }
    ],
    questions: [
      { q: 'What is the only hard part of an octopus’s body?', choices: ['Its arms', 'Its beak', 'Its suckers', 'Its skin'], a: 1, skill: 'retrieve',
        why: 'The text says it can squeeze through any gap bigger than “its beak, which is the only hard part of its body.”' },
      { q: 'The text calls octopuses “masters of disguise”. What does this phrase mean?', choices: ['They are very good at hiding by changing how they look', 'They are good at wearing hats', 'They teach other sea creatures', 'They are very fast swimmers'], a: 0, skill: 'vocab',
        why: 'The next sentences explain that they change colour and make their skin bumpy to match the rocks, so they are experts at disguising themselves.' },
      { q: 'Why might changing colour help an octopus to survive?', choices: ['It helps it keep warm', 'It makes it taste nasty', 'It helps it grow faster', 'It helps it hide from predators and sneak up on prey'], a: 3, skill: 'infer',
        why: 'If an octopus matches the rocks and seaweed, sharks and seals are less likely to spot it, and the creatures it hunts will not see it coming.' },
      { q: 'Why does the writer begin with “Imagine an animal with three hearts, blue blood and eight bendy arms”?', choices: ['To tell a story about aliens', 'To explain how human hearts work', 'To grab the reader’s interest by making them picture something strange', 'To show the writer is not sure the facts are true'], a: 2, skill: 'author',
        why: 'Asking the reader to “imagine” something weird makes them curious. Then the writer reveals that it is a real animal.' },
      { q: 'Which sentence best sums up the text?', choices: ['Octopuses are dangerous to humans', 'The octopus is an amazing, clever animal with many unusual features', 'Octopuses only live in coral reefs', 'Sharks like to eat octopuses'], a: 1, skill: 'summarise',
        why: 'Every part of the text describes something surprising about octopuses: their hearts, blood, bodies, skin, ink and brains.' }
    ],
    write: { prompt: 'Which octopus fact do you think is the most amazing? Write a paragraph explaining your choice, using at least two facts from the text.', minWords: 40,
      success: ['Name the fact you chose', 'Explain why it amazes you', 'Use at least two facts from the text', 'Use connectives such as “because”, “also” or “in addition”'],
      keywords: ['three hearts', 'blue blood', 'ink', 'colour', 'brain', 'arms', 'squeeze', 'because'],
      model: 'I think the most amazing fact is that most of an octopus’s brain cells are in its arms, not its head. This means each arm can almost think for itself! I also love the fact that it can change colour in less than a second, because that would be a brilliant way to hide from a shark. In addition, it has three hearts and blue blood. The octopus really is astonishing.' },
    vocab: [
      { word: 'astonishing', meaning: 'very surprising and amazing' },
      { word: 'disguise', meaning: 'a way of changing how you look so that you are not recognised' },
      { word: 'predator', meaning: 'an animal that hunts other animals for food' },
      { word: 'backbone', meaning: 'the line of bones down the middle of an animal’s back' }
    ] },

  { id: 'l4-night-fox', level: 4, genre: 'Poetry', title: 'The Night Fox',
    blurb: 'When the town is asleep, a secret queen comes out to explore. A poem about a city fox.',
    sections: [
      'When the last bus has rumbled home and the streetlights hum and glow,\nWhen the town has drawn its curtains and the clocks are ticking slow,\nI kneel up at my window with my duvet round my head,\nAnd I wait for the fox who comes out when I should be in bed.\n\nShe slides beneath the broken fence as silent as the snow,\nA flicker of orange, a flash of white, her nose held close and low.\nShe trots across the frosty lawn on neat and narrow feet,\nAnd sniffs at every flowerpot from the back door to the street.',
      'She visits all the wheelie bins like a shopper on a spree,\nShe nudges up a wobbly lid to see what she can see.\nA chicken bone, a crust of pie, a soggy bag of chips:\nShe chooses just the tastiest and licks her clever lips.\n\nA car sweeps past with blazing eyes. She freezes, stiff and still,\nHer ears pricked up like two dark sails, her breath a frosty chill.\nThen quick as a struck match she’s gone, a shadow down the wall,\nAnd somewhere far behind the shops I hear her eerie call.',
      'Some grown-ups grumble foxes are a nuisance and a pest,\nThey spill the rubbish down the road and never let folk rest.\nBut I think she’s a secret queen who rules the sleeping town,\nWith the moon for a lantern and the frost for her silver crown.\n\nWhen morning creeps across the roofs and paints the chimneys gold,\nI tiptoe out in my dressing gown, ignoring all the cold.\nAnd there, like a secret message, pressed into the frost,\nAre tiny paw prints, neat and small, and a crust of pie she lost.'
    ],
    checks: [
      { q: 'Where does the child watch the fox from?', choices: ['The garden shed', 'Their bedroom window', 'The bus stop'], a: 1 },
      { q: 'What does the fox look inside?', choices: ['The wheelie bins', 'The pond', 'The car'], a: 0 },
      { q: 'What does the child find in the morning?', choices: ['A sleeping fox', 'A note on the door', 'Paw prints in the frost and a crust of pie'], a: 2 }
    ],
    questions: [
      { q: '“I hear her eerie call.” What does “eerie” mean?', choices: ['Strange and a little bit spooky', 'Loud and cheerful', 'Soft and sleepy', 'Very short'], a: 0, skill: 'vocab',
        why: 'The call comes from “somewhere far behind the shops” in the dark. Foxes make a strange, shrieking sound at night that can feel spooky.' },
      { q: 'Why does the poet say the fox visits the bins “like a shopper on a spree”?', choices: ['To show the fox has lots of money', 'To show the fox is eager and choosy, picking out what she wants', 'To show the fox is lost'], a: 1, skill: 'author',
        why: 'A shopper on a spree goes from shop to shop picking things. The fox goes from bin to bin and “chooses just the tastiest”.' },
      { q: 'How does the child feel about the fox?', choices: ['They are scared of her', 'They want her to go away', 'They think she is a pest', 'They admire her and think she is special'], a: 3, skill: 'infer',
        why: 'The child stays up to watch her and says, “I think she’s a secret queen.” This shows they admire her, even though some grown-ups call foxes pests.' },
      { q: 'What happens just after the fox freezes in the car’s lights?', choices: ['She disappears like a shadow down the wall', 'She eats the chicken bone', 'She knocks over all the wheelie bins'], a: 0, skill: 'sequence',
        why: 'The poem says, “Then quick as a struck match she’s gone, a shadow down the wall”.' },
      { q: 'Why does the poet write “with the moon for a lantern and the frost for her silver crown”?', choices: ['To show that the fox is cold', 'To describe the weather forecast', 'To make the fox seem magical and royal, like a queen of the night'], a: 2, skill: 'author',
        why: 'A crown belongs to a queen. By giving the fox a crown of frost and a moon lantern, the poet makes her sound grand and magical.' }
    ],
    write: { prompt: 'Write a paragraph describing the fox. Use at least two phrases from the poem as evidence, and explain what each one shows about her.', minWords: 40,
      success: ['Describe how the fox looks or moves', 'Quote at least two phrases from the poem', 'Explain what each phrase shows', 'Use interesting adjectives'],
      keywords: ['silent', 'orange', 'clever', 'queen', 'freezes', 'shadow', 'bins', 'night'],
      model: 'The fox in the poem is quiet and clever. She slides under the fence “as silent as the snow”, which shows she moves without making a sound. She is also choosy, because she “chooses just the tastiest” food from the bins. When a car comes, she freezes and then vanishes like “a shadow down the wall”. The poet makes her seem like a “secret queen” who rules the town at night.' },
    vocab: [
      { word: 'eerie', meaning: 'strange and a little bit frightening' },
      { word: 'spree', meaning: 'a short time of doing lots of one thing, like shopping' },
      { word: 'nuisance', meaning: 'something that annoys people or causes trouble' },
      { word: 'lantern', meaning: 'a lamp with a case around it, often carried in the hand' }
    ] },

  // ───────────────────────────── LEVEL 5 ─────────────────────────────
  { id: 'l5-behind-the-wallpaper', level: 5, genre: 'Fiction', title: 'Behind the Wallpaper',
    blurb: 'Stripping old wallpaper is boring, until Kai finds a message that has waited seventy years to be read.',
    sections: [
      'The wallpaper in Kai’s new bedroom was the colour of cold porridge, and it was covered in faded brown roses.\n\n“It’s got to go,” said Dad, handing him a scraper. “Gently, mind. This house is over a hundred years old.”\n\nKai worked his way along the wall, strip by curling strip. Underneath the roses was an older layer, patterned with tiny green sailing ships, and underneath that was bare plaster. That was where he found it: a folded square of paper, tucked into a crack beside the window frame.',
      'Kai unfolded it carefully. The writing was in pencil, loopy and old-fashioned.\n\nTo whoever finds this,\nMy name is Peggy Hollis and I am ten years old. Today is 2nd June 1953, the day of the Queen’s Coronation. Our whole street is having a party with bunting and jelly. We watched the crowning on Mr Ellis’s television, because nobody else on the street has one.\nI have hidden my best treasure under the third floorboard from the fireplace. If you find it, please look after it.\nPeggy',
      'Kai stared at the fireplace. Then he stared at Dad.\n\n“Go on,” said Dad, grinning. “I won’t tell you off.”\n\nThe third board wobbled when Kai pressed it. With Dad’s screwdriver, he eased it up, and dust swirled in the sunlight. In the dark gap beneath lay a small tin, its red paint flaking away. Inside, wrapped in a handkerchief, were a heavy coin showing the young Queen on horseback, a blue glass marble and a photograph of a laughing girl with plaits, standing beside a long table piled with cakes.',
      'That evening, Kai couldn’t stop thinking about Peggy. Was she still alive? She would be over eighty by now.\n\nMrs Okoro next door had lived on the street for fifty years. When Kai showed her the photograph, her eyebrows shot up.\n\n“Peggy Hollis? That’s Peggy Marsh now. She lives in the flats by the library. She still comes to our street party every summer!”\n\nKai looked down at the tin in his hands. Peggy had asked whoever found it to look after her treasure. But perhaps, he thought, the best way to look after it was to take it home.'
    ],
    checks: [
      { q: 'What was the wallpaper in Kai’s bedroom covered in?', choices: ['Faded brown roses', 'Bright blue stars', 'Green stripes'], a: 0 },
      { q: 'Why was Peggy’s street having a party?', choices: ['It was her birthday', 'It was the Queen’s Coronation', 'It was the last day of school'], a: 1 },
      { q: 'What was inside the tin?', choices: ['A key and a map', 'Some old sweets', 'A coin, a marble and a photograph'], a: 2 },
      { q: 'Who told Kai where Peggy lives now?', choices: ['Dad', 'Mrs Okoro next door', 'The librarian'], a: 1 }
    ],
    questions: [
      { q: 'Kai “eased” the floorboard up. What does “eased” mean here?', choices: ['Smashed it', 'Moved it slowly and carefully', 'Painted it', 'Hid it'], a: 1, skill: 'vocab',
        why: 'He used a screwdriver on an old, wobbly board and did not want to break what was underneath, so he lifted it gently.' },
      { q: 'Why do you think Peggy wrote the note and hid her treasure?', choices: ['She was hiding it from a burglar', 'Her teacher told her to', 'She wanted someone in the future to find it, a bit like a time capsule', 'She had lost it and wanted help'], a: 2, skill: 'infer',
        why: 'Her note begins “To whoever finds this” and asks the finder to “look after it”, so she was writing to someone in the future.' },
      { q: 'Why does the writer describe the wallpaper as “the colour of cold porridge”?', choices: ['To show that it was dull and unappealing, so we understand why it has to go', 'To show that it was brand new', 'To make the reader feel hungry'], a: 0, skill: 'author',
        why: 'Cold porridge is grey, lumpy and unpleasant. The comparison tells us the wallpaper is dull and old-fashioned in a funny, vivid way.' },
      { q: 'Which sentence from Peggy’s note shows that televisions were rare in 1953?', choices: ['“Our whole street is having a party with bunting and jelly.”', '“My name is Peggy Hollis and I am ten years old.”', '“We watched the crowning on Mr Ellis’s television, because nobody else on the street has one.”'], a: 2, skill: 'retrieve',
        why: 'Only one family on the whole street owned a television, so everyone had to share it.' },
      { q: 'What do you think Kai will do next?', choices: ['Sell the coin to a shop', 'Put the tin back under the floor', 'Keep everything hidden in his bedroom', 'Take the tin to Peggy at her flat'], a: 3, skill: 'predict',
        why: 'Kai now knows where Peggy lives, and he thinks “the best way to look after it was to take it home”, meaning back to Peggy.' }
    ],
    write: { prompt: 'Imagine you are Kai. Write a letter to Peggy telling her what you found and how you felt. Use details from the story.', minWords: 50,
      success: ['Start and end your letter correctly (Dear... / From...)', 'Describe what you found using details from the story', 'Explain how you felt and why', 'Use different types of sentence, including a question'],
      keywords: ['wallpaper', 'floorboard', 'tin', 'coin', 'marble', 'photograph', 'coronation', 'treasure'],
      model: 'Dear Mrs Marsh,\nMy name is Kai and I live in your old house! While I was scraping the wallpaper off my bedroom wall, I found the note you wrote on Coronation Day in 1953. I could hardly believe it. Dad helped me lift the third floorboard, and there was your tin with the heavy coin, the blue marble and the photograph. I have looked after your treasure, just as you asked. Would you like me to bring it to you?\nFrom Kai' },
    vocab: [
      { word: 'plaster', meaning: 'the smooth layer that covers the inside walls of a house' },
      { word: 'Coronation', meaning: 'the ceremony when a king or queen is crowned' },
      { word: 'bunting', meaning: 'strings of small flags hung up for a celebration' },
      { word: 'flaking', meaning: 'coming off in small, thin pieces' }
    ] },

  { id: 'l5-mary-anning', level: 5, genre: 'Non-fiction', title: 'Mary Anning: Fossil Hunter',
    blurb: 'A poor girl with a hammer, a dangerous beach and a discovery that astonished the scientists of Europe.',
    sections: [
      'Two hundred years ago, in the seaside town of Lyme Regis in Dorset, a girl with a basket and a hammer could often be seen walking along the beach beneath the crumbling cliffs. Her name was Mary Anning, and she would become one of the most important fossil hunters in history.\n\nMary was born in 1799. Her family was poor. Her father, Richard, was a carpenter who collected fossils and sold them to visitors as “curiosities”. He taught Mary and her brother Joseph how to find them. When he died in 1810, the family needed money more than ever, so the children kept on hunting.',
      'The cliffs around Lyme Regis are packed with fossils from the time of the dinosaurs. Storms and landslides wash away the rock and uncover them, but they also make the cliffs dangerous, and Mary had to work quickly before the tide carried her finds away.\n\nIn about 1811, Joseph discovered a strange skull. Over the following months, Mary carefully dug out the rest of the skeleton. It belonged to a sea creature with a long snout and enormous eyes. It was not a dinosaur but a sea reptile, later named Ichthyosaurus, which means “fish lizard”.',
      'Mary’s greatest discoveries were still to come. In 1823, she found the first complete skeleton of a plesiosaur, a sea reptile with a tiny head, a very long neck and four flippers. At first, some experts did not believe it was real! A few years later, she uncovered the first pterosaur, a flying reptile, ever found in Britain.\n\nScientists travelled to Lyme Regis to buy her fossils and ask her advice. Yet Mary was not allowed to join the Geological Society of London, because it did not accept women. Often, the men who bought her fossils wrote about them without even mentioning her name.',
      'Mary Anning died in 1847, and for many years she was almost forgotten. Today, however, she is celebrated as a pioneer. Her discoveries helped scientists to understand that animals could become extinct, and that life on Earth had changed over millions of years. Some of her fossils can still be seen at the Natural History Museum in London. In 2022, a statue of Mary, with her hammer and her faithful dog, Tray, was unveiled in Lyme Regis, looking out over the beach where she made her name.'
    ],
    checks: [
      { q: 'Where did Mary Anning live?', choices: ['London', 'Lyme Regis in Dorset', 'Edinburgh'], a: 1 },
      { q: 'What does “Ichthyosaurus” mean?', choices: ['Fish lizard', 'Flying lizard', 'Sea dragon'], a: 0 },
      { q: 'Why couldn’t Mary join the Geological Society of London?', choices: ['She was too young', 'She lived too far away', 'It did not accept women'], a: 2 },
      { q: 'When was the statue of Mary unveiled?', choices: ['2022', '1847', '1810'], a: 0 }
    ],
    questions: [
      { q: 'What did Mary find in 1823?', choices: ['The first complete skeleton of a plesiosaur', 'A dinosaur egg', 'The skull of an Ichthyosaurus', 'A gold coin'], a: 0, skill: 'retrieve',
        why: 'The text says, “In 1823, she found the first complete skeleton of a plesiosaur.” The Ichthyosaurus skull was found by Joseph in about 1811.' },
      { q: 'Why did the Anning family need money “more than ever” after 1810?', choices: ['Their house fell into the sea', 'Mary’s father, who earned money for the family, had died', 'Visitors stopped coming to Lyme Regis', 'Mary had to pay for school'], a: 1, skill: 'infer',
        why: 'Richard Anning died in 1810. He had been a carpenter and fossil seller, so without him the poor family lost the money he earned.' },
      { q: 'Mary is described as “a pioneer”. What does “pioneer” mean here?', choices: ['A person who sells fossils', 'A type of sea reptile', 'Someone who climbs cliffs', 'Someone who is among the first to discover or do something'], a: 3, skill: 'vocab',
        why: 'Mary made discoveries no one had made before, such as the first complete plesiosaur, and these helped scientists form new ideas.' },
      { q: 'Why do you think the writer included the fact that men wrote about her fossils “without even mentioning her name”?', choices: ['To show Mary did not like writing', 'To explain how fossils get their names', 'To show that Mary was treated unfairly and did not get the credit she deserved', 'To show the men were her friends'], a: 2, skill: 'author',
        why: 'The word “even” shows the writer thinks this was wrong. Together with the Geological Society not accepting women, it shows how unfairly she was treated.' },
      { q: 'Which sentence best summarises the text?', choices: ['Lyme Regis has dangerous cliffs and big storms.', 'Mary Anning was a poor girl whose fossil discoveries changed science, even though she was not properly recognised in her lifetime.', 'Plesiosaurs had tiny heads and very long necks.', 'Mary Anning sold seashells to tourists.'], a: 1, skill: 'summarise',
        why: 'The text covers her childhood, her discoveries, how she was treated unfairly and how she is celebrated now. Only this choice covers all of that.' }
    ],
    write: { prompt: 'Do you think Mary Anning was treated fairly? Write a paragraph giving your opinion, backed up with evidence from the text.', minWords: 50,
      success: ['Clearly state your opinion', 'Give at least two pieces of evidence from the text', 'Explain how each piece of evidence supports your view', 'Use linking words such as “however”, “because” and “for example”'],
      keywords: ['unfair', 'geological society', 'women', 'name', 'fossils', 'plesiosaur', 'statue', 'because'],
      model: 'I do not think Mary Anning was treated fairly. She made amazing discoveries, for example the first complete plesiosaur skeleton, yet she was not allowed to join the Geological Society of London because it did not accept women. Even worse, the men who bought her fossils often wrote about them without mentioning her name. However, things have changed, because in 2022 a statue of her was unveiled in Lyme Regis. At last, she is getting the credit she deserves.' },
    vocab: [
      { word: 'fossil', meaning: 'the remains or shape of an ancient plant or animal, preserved in rock' },
      { word: 'curiosities', meaning: 'unusual objects that people find interesting' },
      { word: 'extinct', meaning: 'when a kind of animal or plant has died out completely' },
      { word: 'pioneer', meaning: 'one of the first people to do or discover something' },
      { word: 'unveiled', meaning: 'shown to the public for the first time' }
    ] },

  { id: 'l5-salty-sea', level: 5, genre: 'Non-fiction', title: 'Why Is the Sea Salty?',
    blurb: 'Rivers taste fresh, so why does the sea taste so salty? The answer begins with rain and rocks.',
    sections: [
      'If you have ever swallowed a mouthful of seawater while swimming, you will know that it tastes horribly salty. Yet rivers and most lakes taste fresh. So where does all the salt in the sea come from? Surprisingly, the answer begins with rain.\n\nAs rain falls, it picks up a tiny amount of a gas called carbon dioxide from the air. This makes rainwater very slightly acidic. It is far too weak to hurt you, but over thousands of years it slowly wears away rock.',
      'As the rain breaks down the rock, it releases tiny particles of minerals, including salts. Streams and rivers then carry these minerals all the way to the sea. River water does contain a little salt, but there is so little that we cannot taste it.\n\nSalt also enters the ocean from below. On the sea floor there are cracks called hydrothermal vents, where scorching water gushes out from deep inside the Earth, carrying minerals with it. Underwater volcanoes add even more.',
      'So why doesn’t the salt disappear again? The answer is evaporation. When the sun heats the sea, some of the water turns into water vapour and rises into the air to form clouds. The salt, however, cannot evaporate, so it stays behind. Over millions of years, the salt has built up and up, making the sea as salty as it is today.\n\nOn average, every litre of seawater contains about 35 grams of salt, which is roughly six or seven teaspoons.',
      'Some bodies of water are even saltier than the ocean. The Dead Sea, a huge salt lake in the Middle East, is almost ten times saltier. Its water is so dense that people do not sink in it. Instead, they bob on the surface as if they were lying on a lilo, and some visitors even read a newspaper while floating!\n\nSo the next time you get a salty splash at the seaside, remember: you are tasting rocks that have travelled from the mountains to the ocean over millions of years.'
    ],
    checks: [
      { q: 'Which gas does rain pick up from the air?', choices: ['Oxygen', 'Carbon dioxide', 'Helium'], a: 1 },
      { q: 'What are hydrothermal vents?', choices: ['Cracks in the sea floor where very hot water gushes out', 'Holes in the bottom of a boat', 'Rivers that flow uphill'], a: 0 },
      { q: 'What happens to the salt when seawater evaporates?', choices: ['It floats up into the clouds', 'It turns into sand', 'It stays behind in the sea'], a: 2 },
      { q: 'Where is the Dead Sea?', choices: ['In the Middle East', 'In Scotland', 'In Antarctica'], a: 0 }
    ],
    questions: [
      { q: 'About how much salt is in one litre of seawater?', choices: ['3.5 grams', '35 grams', '350 grams', 'A whole kilogram'], a: 1, skill: 'retrieve',
        why: 'The text says, “every litre of seawater contains about 35 grams of salt”.' },
      { q: 'Which shows the steps in the right order?', choices: ['Salt builds up in the sea, then rain wears away rock, then rivers carry minerals', 'Rivers carry minerals, then rain falls, then new rocks are made', 'Rain wears away rock, then rivers carry the minerals to the sea, then the salt is left behind when water evaporates'], a: 2, skill: 'sequence',
        why: 'The text explains the journey in order: rain wears away rock, rivers carry the minerals to the sea, and evaporation leaves the salt behind.' },
      { q: 'The text says rainwater is “slightly acidic”. What does this mean?', choices: ['Very sweet', 'Boiling hot', 'Frozen solid', 'Containing a weak acid that can slowly wear away rock'], a: 3, skill: 'vocab',
        why: 'The text says the rain is “far too weak to hurt you, but over thousands of years it slowly wears away rock”.' },
      { q: 'Why can people float so easily in the Dead Sea?', choices: ['The water is so salty and dense that it holds them up', 'The water is very shallow', 'The water is very warm', 'Everybody wears armbands there'], a: 0, skill: 'infer',
        why: 'The Dead Sea is “almost ten times saltier” than the ocean, and its water is “so dense that people do not sink in it”.' },
      { q: 'Why does the writer ask, “So where does all the salt in the sea come from?” near the start?', choices: ['Because the writer does not know the answer', 'To make the reader curious about what the text will explain', 'To trick the reader', 'To start telling a story'], a: 1, skill: 'author',
        why: 'A question makes the reader want to know the answer. The rest of the text then explains it, step by step.' }
    ],
    write: { prompt: 'Explain to a younger child why the sea is salty. Write a paragraph in your own words, using at least three facts from the text and connectives to show the steps in order.', minWords: 50,
      success: ['Explain the steps in the right order', 'Use at least three facts from the text', 'Use connectives such as “first”, “then”, “after that” and “finally”', 'Explain any tricky words for a younger reader'],
      keywords: ['rain', 'rocks', 'rivers', 'minerals', 'evaporates', 'stays behind', 'millions of years', 'sea floor'],
      model: 'The sea is salty because of rocks! First, rain falls on the land. The rain is very slightly acidic, so over thousands of years it wears away rocks and releases tiny bits of salt. Then rivers carry the salt to the sea. After that, the sun heats the sea and some water evaporates, which means it turns into vapour and floats up to make clouds. However, the salt stays behind. Finally, after millions of years, lots of salt has built up, so the sea tastes salty.' },
    vocab: [
      { word: 'acidic', meaning: 'containing acid, which can slowly wear things away' },
      { word: 'minerals', meaning: 'natural substances found in rocks and soil, such as salt' },
      { word: 'evaporation', meaning: 'when a liquid is heated and turns into a gas' },
      { word: 'dense', meaning: 'tightly packed and heavy for its size' }
    ] }
);

(window.READING_PLACEMENT = window.READING_PLACEMENT || []).push(
  // Level 1
  { id: 'p1a', level: 1,
    text: 'Raj has a cat. The cat is called Bob. Bob is big and fat. Bob likes to sit on the mat.\n\nOne day, Bob sat on Raj’s hat! Now the hat is flat. Raj is not happy.',
    questions: [
      { q: 'What is the cat called?', choices: ['Raj', 'Bob', 'Mat'], a: 1 },
      { q: 'Where did Bob sit one day?', choices: ['On the bed', 'In a box', 'On Raj’s hat'], a: 2 },
      { q: 'How does Raj feel?', choices: ['Cross', 'Happy', 'Sleepy'], a: 0 }
    ] },
  { id: 'p1b', level: 1,
    text: 'It is hot. Mia and Dad go to the beach. Mia digs in the sand. She makes a big sandcastle.\n\nThen a wave comes. Splash! The sandcastle is gone. Mia laughs. “Let’s make a new one!” she says.',
    questions: [
      { q: 'Who goes to the beach with Mia?', choices: ['Mum', 'Dad', 'Gran'], a: 1 },
      { q: 'What happens to the sandcastle?', choices: ['A wave washes it away', 'A dog sits on it', 'Dad kicks it'], a: 0 },
      { q: 'What kind of girl is Mia?', choices: ['She gives up easily', 'She is scared of the sea', 'She is cheerful and tries again'], a: 2 }
    ] },
  // Level 2
  { id: 'p2a', level: 2,
    text: 'Oscar’s class was growing sunflowers. Each child planted a seed in a pot and put it on the windowsill. Every day, Oscar gave his seed a little water.\n\nAfter a week, a tiny green shoot poked out of the soil. After a month, his sunflower was taller than his ruler, and it was leaning towards the glass. “It’s trying to reach the sun!” Oscar said.',
    questions: [
      { q: 'Where did the children put their pots?', choices: ['On the windowsill', 'In the playground', 'In a cupboard'], a: 0 },
      { q: 'What did Oscar do every day?', choices: ['Measured his plant', 'Gave his seed a little water', 'Sang to his plant'], a: 1 },
      { q: 'Why was the sunflower leaning towards the window?', choices: ['Oscar pushed it', 'It wanted to go outside to play', 'Plants grow towards the light'], a: 2 }
    ] },
  { id: 'p2b', level: 2,
    text: 'Owls are birds that hunt at night. They have big eyes to help them see in the dark, and they can hear very well too.\n\nAn owl can turn its head almost all the way round to look behind it. Owls have very soft feathers, so they fly without making a sound. This means the mice they hunt cannot hear them coming.',
    questions: [
      { q: 'When do owls hunt?', choices: ['In the morning', 'At night', 'At lunchtime'], a: 1 },
      { q: 'Why can owls fly so quietly?', choices: ['They have very soft feathers', 'They fly very slowly', 'They hold their breath'], a: 0 },
      { q: 'Why is it useful for an owl to turn its head so far?', choices: ['It helps it sleep', 'It keeps it warm', 'It can look behind without moving its body'], a: 2 }
    ] },
  // Level 3
  { id: 'p3a', level: 3,
    text: 'Nadia stood at the very end of the diving board, her toes curled over the edge. The water below looked a long, long way down. Behind her, the queue was growing.\n\n“You can do it!” called her swimming teacher.\n\nNadia took a deep breath, held her nose and stepped off. For a second she was flying. Then, SPLASH, she was under the water, with bubbles fizzing all around her. When she came up, she was grinning from ear to ear.\n\n“Can I go again?” she spluttered.',
    questions: [
      { q: 'Where was Nadia standing at the start?', choices: ['At the end of the diving board', 'At the back of the queue', 'At the side of the pool'], a: 0 },
      { q: 'How did Nadia feel at the start?', choices: ['Bored', 'Nervous', 'Angry'], a: 1 },
      { q: 'What does “grinning from ear to ear” tell us?', choices: ['Her ears hurt from the water', 'She was cold', 'She was delighted with what she had done'], a: 2 }
    ] },
  { id: 'p3b', level: 3,
    text: 'The Romans ruled much of Britain for nearly 400 years, and they were excellent builders. They built long, straight roads so that their soldiers could march quickly from place to place. Some of our modern roads still follow the same routes today.\n\nThe Romans also built towns with public baths, where people went to wash, chat and relax. In the north of England, the Emperor Hadrian ordered a huge stone wall to be built. Hadrian’s Wall stretched for about 73 miles, from one coast to the other.',
    questions: [
      { q: 'Why did the Romans build straight roads?', choices: ['So that soldiers could march quickly', 'So that chariots could race', 'Because they had no maps'], a: 0 },
      { q: 'How long was Hadrian’s Wall?', choices: ['About 7 miles', 'About 73 miles', 'About 730 miles'], a: 1 },
      { q: 'Which word best describes Roman builders, according to the text?', choices: ['Lazy', 'Careless', 'Skilful'], a: 2 }
    ] },
  // Level 4
  { id: 'p4a', level: 4,
    text: 'The old house at the end of Willow Lane had been empty for years. Its windows were grey with dust, its garden was wild with brambles, and the children in the village swore it was haunted. So when Ellie saw a light flickering in the attic window, her stomach did a somersault.\n\nShe told her brother Marcus, who rolled his eyes. “It’s probably just a reflection,” he said. But that night, he stood at the window beside her for a long time, saying nothing at all.\n\nIn the morning, a removal van was parked outside the house, and a girl about Ellie’s age was carrying a box of books up the path.',
    questions: [
      { q: 'Where did Ellie see the light?', choices: ['In the attic window', 'In the garden', 'In the kitchen'], a: 0 },
      { q: 'What does Marcus standing at the window “saying nothing at all” suggest?', choices: ['He was angry with Ellie', 'He was curious or a little worried too, even though he pretended not to be', 'He had fallen asleep standing up', 'He could not see anything'], a: 1 },
      { q: 'What is the most likely explanation for the light?', choices: ['A ghost', 'A firework', 'Marcus was playing a trick', 'A new family was moving into the house'], a: 3 }
    ] },
  { id: 'p4b', level: 4,
    text: 'Penguins are birds, but they cannot fly. Instead, their wings have become stiff flippers that make them superb swimmers. Some can dive hundreds of metres below the surface to catch fish, squid and krill.\n\nEmperor penguins, the largest kind, live in Antarctica, one of the coldest places on Earth. To survive the winter storms, the males huddle together in a giant group, taking turns to stand on the freezing outside edge. While they do this, each father balances an egg on his feet, keeping it warm under a fold of skin called a brood pouch. During this time, he does not eat for more than two months.',
    questions: [
      { q: 'Where do emperor penguins live?', choices: ['The Arctic', 'Antarctica', 'Australia'], a: 1 },
      { q: 'Why do the males huddle together?', choices: ['To keep warm in the winter storms', 'To play a game', 'To hide from polar bears'], a: 0 },
      { q: 'Why does the father keep the egg on his feet instead of on the ground?', choices: ['So he can count it', 'So other penguins can see it', 'Because the freezing ice would make the egg too cold'], a: 2 }
    ] },
  // Level 5
  { id: 'p5a', level: 5,
    text: 'Grandpa Ade’s workshop smelled of sawdust and engine oil. For as long as Tunde could remember, it had been out of bounds: a place of sharp tools and half-finished projects hidden under dust sheets. So when Grandpa handed him a key on a piece of string, Tunde could only stare.\n\n“It’s time,” Grandpa said simply.\n\nInside, beneath the largest sheet, was a bicycle. Not just any bicycle: its frame was hand-painted in deep green, with a gold stripe along the crossbar. Tunde recognised it at once from the faded photograph on the mantelpiece, the one of a young man grinning on a seafront.\n\n“I rode that to Brighton and back when I was sixteen,” said Grandpa. His voice wobbled slightly. “My knees aren’t up to it any more. But yours are.”',
    questions: [
      { q: 'What did the bicycle’s frame look like?', choices: ['Red with a silver stripe', 'Deep green with a gold stripe', 'Plain black and rusty'], a: 1 },
      { q: 'Who is the young man in the photograph most likely to be?', choices: ['Tunde’s dad', 'A stranger', 'A famous cyclist', 'Grandpa when he was young'], a: 3 },
      { q: 'Why did Grandpa’s voice wobble?', choices: ['He felt emotional about passing on something precious from his youth', 'He had a bad cold', 'He was angry with Tunde', 'He was trying not to laugh'], a: 0 }
    ] },
  { id: 'p5b', level: 5,
    text: 'Hidden in a clump of damp moss, there may be thousands of creatures so tiny that you would need a microscope to see them. They are called tardigrades, though many people prefer their nickname: water bears. With their plump bodies and eight stubby legs, each tipped with tiny claws, they really do look like miniature bears lumbering along.\n\nWhat makes tardigrades remarkable is not their looks but their toughness. When their surroundings dry out, they pull in their legs, curl up and lose almost all the water in their bodies. In this state, they can survive for years. Scientists have frozen them, heated them and, in 2007, even sent them into space. Astonishingly, some survived and went on to lay eggs. Add a drop of water, and a dried-out tardigrade can come back to life within hours.',
    questions: [
      { q: 'Where might you find tardigrades?', choices: ['Only in hot deserts', 'In damp moss', 'Inside volcanoes'], a: 1 },
      { q: 'What do tardigrades do when their surroundings dry out?', choices: ['They curl up and lose almost all the water in their bodies', 'They dig deep burrows', 'They swim away to find water', 'They grow a thick coat of fur'], a: 0 },
      { q: 'Why do you think scientists find tardigrades so interesting?', choices: ['Because they are the biggest animals on Earth', 'Because they are easy to see', 'Because they make honey', 'Because they can survive conditions that would kill almost any other animal'], a: 3 }
    ] }
);
