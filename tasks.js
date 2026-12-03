const TASKS = [
  {
    id: "info-1",
    type: "info",
    label: "i",
    title: "Kartleggingsprøve i engelsk – 5. trinn",
    text: "You are now going to take a listening test. You can listen to all the recordings twice. Good luck!",
    instructionAudio: "audio/instruks_start.mp3"
  },
  {
    id: "task-1",
    number: 1,
    type: "hotspot",
    prompt: "Listen to the recording. Look at the picture and click on the correct item, person or animal. You can listen to the recording twice.",
    instructionAudio: "audio/instruks_01.mp3",
    listeningAudio: "audio/01.mp3",
    maxPlays: 2,
    image: "bilder/01.png",
    targetArea: { xMin: 41, xMax: 46, yMin: 38, yMax: 48 }
  },
  {
    id: "task-2",
    number: 2,
    type: "hotspot",
    prompt: "Listen to the recording. Look at the picture and click on the correct item, person or animal. You can listen to the recording twice.",
    instructionAudio: "audio/instruks_02.mp3",
    listeningAudio: "audio/02.mp3",
    maxPlays: 2,
    image: "bilder/02.png",
    targetArea: { xMin: 48, xMax: 54, yMin: 69, yMax: 81 }
  },
  {
    id: "task-3",
    number: 3,
    type: "hotspot",
    prompt: "Listen to the recording. Look at the picture and click on the correct item, person or animal. You can listen to the recording twice.",
    instructionAudio: "audio/instruks_03.mp3",
    listeningAudio: "audio/03.mp3",
    maxPlays: 2,
    image: "bilder/03.png",
    targetArea: { xMin: 78, xMax: 84, yMin: 35, yMax: 56 }
  },
  {
    id: "task-4",
    number: 4,
    type: "image-choice",
    prompt: "Listen to the recording and click on the correct picture. You can listen to the recording twice.",
    instructionAudio: "audio/instruks_04.mp3",
    listeningAudio: "audio/04.mp3",
    maxPlays: 2,
    options: [
      { id: "a", image: "bilder/04_a.png", alt: "Alternativ A" },
      { id: "b", image: "bilder/04_b.png", alt: "Alternativ B" },
      { id: "c", image: "bilder/04_c.png", alt: "Alternativ C" },
      { id: "d", image: "bilder/04_d.png", alt: "Backpack to carry his rabbit" }
    ],
    correctOption: "d"
  },
  {
    id: "task-5",
    number: 5,
    type: "image-choice",
    prompt: "Listen to the recording and click on the correct picture. You can listen to the recording twice.",
    instructionAudio: "audio/instruks_05.mp3",
    listeningAudio: "audio/05.mp3",
    maxPlays: 2,
    options: [
      { id: "a", image: "bilder/05_a.png", alt: "Alternativ A" },
      { id: "b", image: "bilder/05_b.png", alt: "Alternativ B" },
      { id: "c", image: "bilder/05_c.png", alt: "Alternativ C" },
      { id: "d", image: "bilder/05_d.png", alt: "Ironing" }
    ],
    correctOption: "d"
  },
  {
    id: "task-6",
    number: 6,
    type: "text-choice",
    prompt: "Listen to the recording. You can see the question on the screen while you listen. Click on the correct answer. You can listen to the recording twice.",
    instructionAudio: "audio/instruks_06.mp3",
    questionAudio: "audio/sporsmal_06.mp3",
    listeningAudio: "audio/06.mp3",
    maxPlays: 2,
    questionText: "What is true about Dad, based on the conversation?",
    options: [
      { id: "a", text: "He is an expert on plants." },
      { id: "b", text: "He is very practical." },
      { id: "c", text: "He offered unhelpful solutions." },
      { id: "d", text: "He planted some seeds." }
    ],
    correctOption: "c"
  },
  {
    id: "task-7",
    number: 7,
    type: "text-choice",
    prompt: "Listen to the recording. You can see the question on the screen while you listen. Click on the correct answer. You can listen to the recording twice.",
    instructionAudio: "audio/instruks_07.mp3",
    questionAudio: "audio/sporsmal_07.mp3",
    listeningAudio: "audio/07.mp3",
    maxPlays: 2,
    questionText: "Why is Liam saying he is sorry?",
    options: [
      { id: "a", text: "Because he broke the flower pot" },
      { id: "b", text: "Because he feels responsible" },
      { id: "c", text: "Because he hurt the cat" },
      { id: "d", text: "Because he told a lie" }
    ],
    correctOption: "a"
  },
  {
    id: "task-8",
    number: 8,
    type: "text-choice",
    prompt: "Listen to the recording. You can see the question on the screen while you listen. Click on the correct answer. You can listen to the recording twice.",
    instructionAudio: "audio/instruks_08.mp3",
    questionAudio: "audio/sporsmal_08.mp3",
    listeningAudio: "audio/08.mp3",
    maxPlays: 2,
    questionText: "What is true, based on the text?",
    options: [
      { id: "a", text: "Phoebe has settled in well." },
      { id: "b", text: "Phoebe misses her friends." },
      { id: "c", text: "The boy went to an emoji party." },
      { id: "d", text: "The boy likes that his sister is away." }
    ],
    correctOption: "a"
  },
  {
    id: "task-9",
    number: 9,
    type: "text-choice",
    prompt: "Listen to the recording. You can see the question on the screen while you listen. Click on the correct answer. You can listen to the recording twice.",
    instructionAudio: "audio/instruks_09.mp3",
    questionAudio: "audio/sporsmal_09.mp3",
    listeningAudio: "audio/09.mp3",
    maxPlays: 2,
    questionText: "What is true about Michael?",
    options: [
      { id: "a", text: "He avoids a tough decision." },
      { id: "b", text: "He prefers speaking Norwegian." },
      { id: "c", text: "He is going to Nigeria for the game." },
      { id: "d", text: "He has already chosen a team to support." }
    ],
    correctOption: "a"
  },
  {
    id: "task-10",
    number: 10,
    type: "text-choice",
    prompt: "Listen to the recording. You can see the question on the screen while you listen. Click on the correct answer. You can listen to the recording twice.",
    instructionAudio: "audio/instruks_10.mp3",
    questionAudio: "audio/sporsmal_10.mp3",
    listeningAudio: "audio/10.mp3",
    maxPlays: 2,
    questionText: "Why does the person have a problem with her gift?",
    options: [
      { id: "a", text: "It chooses the wrong music." },
      { id: "b", text: "It leads to disagreements." },
      { id: "c", text: "It makes choices difficult." },
      { id: "d", text: "It doesn't know her voice." }
    ],
    correctOption: "b"
  },
  {
    id: "task-11",
    number: 11,
    type: "text-choice",
    prompt: "Listen to the recording. You can see the question on the screen while you listen. Click on the correct answer. You can listen to the recording twice.",
    instructionAudio: "audio/instruks_11.mp3",
    questionAudio: "audio/sporsmal_11.mp3",
    listeningAudio: "audio/11.mp3",
    maxPlays: 2,
    questionText: "What is this news item mainly about?",
    options: [
      { id: "a", text: "A world record" },
      { id: "b", text: "A singles final" },
      { id: "c", text: "A winning athlete" },
      { id: "d", text: "A tennis court" }
    ],
    correctOption: "c"
  },
  {
    id: "task-12",
    number: 12,
    type: "text-choice",
    prompt: "Listen to the recording. You can see the question on the screen while you listen. Click on the correct answer. You can listen to the recording twice.",
    instructionAudio: "audio/instruks_12.mp3",
    questionAudio: "audio/sporsmal_12.mp3",
    listeningAudio: "audio/12.mp3",
    maxPlays: 2,
    questionText: "What is this announcement mainly about?",
    options: [
      { id: "a", text: "A rainy day" },
      { id: "b", text: "A free activity" },
      { id: "c", text: "A fun holiday" },
      { id: "d", text: "A heated pool" }
    ],
    correctOption: "b"
  },
  {
    id: "task-13",
    number: 13,
    type: "multi-text-choice",
    prompt: "Listen to the recording. You can see the questions on the screen while you listen. Answer the three questions. You can listen to the recording twice.",
    instructionAudio: "audio/instruks_13.mp3",
    listeningAudio: "audio/13.mp3",
    maxPlays: 2,
    questions: [
      {
        id: "q1",
        questionText: "1. What is true about Hossam, based on the text?",
        options: [
          { id: "a", text: "He is angry." },
          { id: "b", text: "He is brave." },
          { id: "c", text: "He is patient." },
          { id: "d", text: "He is scared." }
        ],
        correctOption: "b"
      },
      {
        id: "q2",
        questionText: "2. Which word best describes Mrs Martin, based on the text?",
        options: [
          { id: "a", text: "Calm" },
          { id: "b", text: "Polite" },
          { id: "c", text: "Funny" },
          { id: "d", text: "Helpful" }
        ],
        correctOption: "d"
      },
      {
        id: "q3",
        questionText: "3. What is this text mainly about?",
        options: [
          { id: "a", text: "Climbing a tree" },
          { id: "b", text: "Asking for help" },
          { id: "c", text: "Playing football" },
          { id: "d", text: "Solving a problem" }
        ],
        correctOption: "d"
      }
    ]
  },
  {
    id: "task-14",
    number: 14,
    type: "image-order",
    prompt: "Listen to the recording. Click on the pictures and place them in the correct order. The first picture is given. You can move the pictures while you listen. You can listen to the recording twice.",
    instructionAudio: "audio/instruks_14.mp3",
    listeningAudio: "audio/14.mp3",
    maxPlays: 2,
    givenPicture: { image: "bilder/14.png" },
    items: [
      { id: "umbrella", image: "bilder/14_a.png", alt: "Beach umbrella" },
      { id: "piano", image: "bilder/14_b.png", alt: "Piano" },
      { id: "watch", image: "bilder/14_c.png", alt: "Watch" },
      { id: "tools", image: "bilder/14_d.png", alt: "Tools" },
      { id: "flamingo", image: "bilder/14_e.png", alt: "Flamingo" }
    ],
    correctOrder: ["watch", "umbrella", "tools", "piano", "flamingo"]
  },
  {
    id: "task-15",
    number: 15,
    type: "table-match",
    prompt: "Listen to the recording. Give your answer by clicking four of the boxes in the table. You can listen to the recording twice.",
    instructionAudio: "audio/instruks_15.mp3",
    listeningAudio: "audio/15.mp3",
    maxPlays: 2,
    questionText: "Which of Alex's friends, if any, will do these activities with him?",
    helperText: "Du må lage opptil 4 koblinger",
    maxSelections: 4,
    columns: [
      { id: "ali", label: "Ali" },
      { id: "tom", label: "Tom" },
      { id: "billy", label: "Billy" },
      { id: "martha", label: "Martha" }
    ],
    rows: [
      { id: "football", image: "bilder/15_a.png", alt: "Football" },
      { id: "project", image: "bilder/15_b.png", alt: "School project" },
      { id: "sleepover", image: "bilder/15_c.png", alt: "Sleepover" },
      { id: "dinner", image: "bilder/15_d.png", alt: "Dinner" }
    ],
    correctPairs: ["football:martha", "project:ali", "dinner:ali", "sleepover:tom"]
  },
  {
    id: "info-end-listening",
    type: "info",
    layout: "clean",
    label: "i",
    instructionAudio: "audio/slutt_lytting.mp3",
    maxPlays: 2,
    lines: [
      "This is the end of the listening test.",
      "Well done!"
    ]
  },
  {
    id: "info-start-reading",
    type: "info",
    layout: "clean",
    label: "i",
    lines: [
      "You are now going to take a reading test.",
      "Good luck!"
    ]
  },
  {
    id: "task-16",
    number: 16,
    type: "image-choice",
    prompt: "Read the text. Click on the correct picture.",
    readingText: "Moh likes to visit his uncle Alan who lives in a remote forest. There is no mobile coverage there, so Alan has an old-fashioned landline. His telephone has a holder that can be fixed to the wall.",
    questionText: "Click on Alan's phone.",
    options: [
      { id: "a", image: "bilder/16_a.png", alt: "Smartphone" },
      { id: "b", image: "bilder/16_b.png", alt: "Flip phone" },
      { id: "c", image: "bilder/16_c.png", alt: "Landline with wall holder" },
      { id: "d", image: "bilder/16_d.png", alt: "Old brick mobile phone" }
    ],
    correctOption: "c"
  },
  {
    id: "task-17",
    number: 17,
    type: "image-choice",
    prompt: "Read the text. Click on the correct picture.",
    readingText: "Laura is entering a costume competition at her school. The categories to choose from are food, toys, sports, and weather. Laura loves baking, so a cupcake costume is an option. She has also considered making a Halloween pumpkin costume or dressing up as her favorite doll from when she was a baby. But in the end, she decides on the toy category.",
    questionText: "Click on Laura's costume.",
    options: [
      { id: "a", image: "bilder/17_a.png", alt: "Pumpkin costume" },
      { id: "b", image: "bilder/17_b.png", alt: "Cupcake costume" },
      { id: "c", image: "bilder/17_c.png", alt: "Doll costume" },
      { id: "d", image: "bilder/17_d.png", alt: "Rain cloud costume" }
    ],
    correctOption: "c"
  },
  {
    id: "task-18",
    number: 18,
    type: "drag-to-hotspot",
    prompt: "Read the text. Click and drag.",
    readingText: "Class 5G have had a brilliant day out at Stoleskogen. They have fished, picked flowers and even cooked a pizza on the bonfire. Now it's time to put the fire out, but the water bucket is full of holes. Luckily, Mr Bennett has taken a big glass jug of water that will do the job just fine.",
    questionText: "Help Mr Bennett put out the fire.",
    image: "bilder/18.png",
    items: [
      { id: "bucket_empty", image: "bilder/18_a.png", alt: "Empty bucket" },
      { id: "backpack", image: "bilder/18_b.png", alt: "Backpack" },
      { id: "glass_jug", image: "bilder/18_c.png", alt: "Glass jug of water" },
      { id: "pizza", image: "bilder/18_d.png", alt: "Pizza" },
      { id: "bucket_full", image: "bilder/18_e.png", alt: "Bucket" }
    ],
    correctItemId: "glass_jug",
    targetArea: { xMin: 77, xMax: 98, yMin: 72, yMax: 97 }
  },
  {
    id: "task-19",
    number: 19,
    type: "drag-to-hotspot",
    prompt: "Read the text. Click and drag.",
    readingText: "Sarah's mum is a police officer who works in the police station. After school, Sarah will go to meet her at work, because she wants to show her the new flower headband she made at school. But first she'll stop by her mum's favourite snack truck so she can bring her a little treat to eat at work.",
    questionText: "Place Sarah where she will go on the way to see her mum.",
    image: "bilder/19.png",
    items: [
      { id: "girl_hearts", image: "bilder/19_a.png", alt: "Girl with heart headband" },
      { id: "girl_flowers", image: "bilder/19_b.png", alt: "Girl with flower headband" },
      { id: "girl_bun", image: "bilder/19_c.png", alt: "Girl with bun" },
      { id: "girl_blonde", image: "bilder/19_d.png", alt: "Blonde girl" }
    ],
    correctItemId: "girl_flowers",
    targetArea: { xMin: 0, xMax: 12, yMin: 0, yMax: 16 }
  },
  {
    id: "task-20",
    number: 20,
    type: "cloze-dropdown",
    prompt: "Read the text. Click on the correct word.",
    segments: [
      "Ali was playing hide and seek on the playground with his friends, Tom and Sarah. It was ",
      { id: "b1", options: ["get", "gets", "getting", "got"], correct: "getting" },
      " dark, so it was not so easy to see each other. Sarah was hiding behind a big rock when she heard Ali yell: \"I can see you! You can come out now!\" Sarah came out from her hiding place ",
      { id: "b2", options: ["but", "and", "or"], correct: "and" },
      " walked over to Ali. Ali laughed when he saw ",
      { id: "b3", options: ["her", "him", "them"], correct: "her" },
      " : \"I didn't mean you, Sarah! I found Tom!\""
    ]
  },
  {
    id: "task-21",
    number: 21,
    type: "text-choice",
    prompt: "Read the text. Click on the correct answer.",
    readingText: "Carol's little brother, Leonard, is so sweet, and he says the cutest things sometimes. One morning, when he was getting ready for nursery, their mum told him that he had put his shoes on the wrong feet. He looked down, then at their mum, and said in a puzzled tone: \"What do you mean, Mum? These are the only two feet I've got!\" Carol and Mum burst out laughing, and, after a while, Leonard started laughing too.",
    questionText: "What does Carol think about Leonard?",
    options: [
      { id: "a", text: "He is good at getting dressed." },
      { id: "b", text: "He is hard to understand." },
      { id: "c", text: "He is a funny little boy." },
      { id: "d", text: "He is quite irritating." }
    ],
    correctOption: "c"
  },
  {
    id: "task-22",
    number: 22,
    type: "text-choice",
    prompt: "Read the text. Click on the correct answer.",
    readingText: "Michael Carmichael set a new Guinness World Record that, in a sense, involved watching paint dry. It all started in 1977 when he and his son wanted to do something unusual, just for fun. So they painted a baseball blue. A normal baseball is approximately 74 mm in diameter and weighs about 145 grams. But as Michael and his son kept painting the ball in ever-changing colours, it grew in size and weight. In 2004, it set a world record as the largest ball of paint. It had an estimated 18,000 layers of paint and was 2.7 metres in diameter.",
    questionText: "What is this text mainly about?",
    options: [
      { id: "a", text: "A boy setting a record on his own" },
      { id: "b", text: "An activity leading to a world record" },
      { id: "c", text: "A boy collecting baseballs" },
      { id: "d", text: "An activity involving many people" }
    ],
    correctOption: "b"
  },
  {
    id: "task-23",
    number: 23,
    type: "text-choice",
    prompt: "Read the text. Click on the correct answer.",
    readingText: "If you've ever played with Lego, you'll know that it can take a long time to build the models. Spare a thought then for the 32 people in the Czech Republic who built the biggest Lego model ever. They used over 5,000,000 bricks to build a life-size Star Wars spaceship, which took them over 17,000 hours. Once it was finished, it was packed into crates and shipped to New York to be displayed in Times Square. Afterwards, it was sent to a theme park in California. Luckily, everyone was careful, so the model didn't smash - imagine that repair job!",
    questionText: "What is true about the model in the text?",
    options: [
      { id: "a", text: "It was flown into space." },
      { id: "b", text: "It was built in New York." },
      { id: "c", text: "It smashed into pieces." },
      { id: "d", text: "It travelled internationally." }
    ],
    correctOption: "d"
  },
  {
    id: "task-24",
    number: 24,
    type: "text-choice",
    prompt: "Read the text. Click on the correct answer.",
    readingText: "James is very eager to get up this morning! His birthday party is today! His actual birthday was last week, during a school holiday. Then he celebrated with his family at a pizza restaurant. But today he has invited all the boys in his class. His dad has made a huge birthday cake, and James and his mum have planned fun games to play in the garden. It will be the best day ever!",
    questionText: "What is true, based on the text?",
    options: [
      { id: "a", text: "James has baked a birthday cake." },
      { id: "b", text: "James is having some guests visit." },
      { id: "c", text: "James went to a restaurant with friends." },
      { id: "d", text: "James feels excited for the school holiday." }
    ],
    correctOption: "b"
  },
  {
    id: "task-25",
    number: 25,
    type: "multi-text-choice",
    columns: 2,
    prompt: "Read the text. Answer the two questions.",
    readingText: [
      "Why not try making your own birthday cake? There are lots of different types of cakes, but why not try a cool-looking green sponge cake with avocado and lime? You can do pretty much anything with a green sponge cake and decorate it any way you like. Best of all, you can persuade your parents that it's kind of healthy because of the fruit!",
      "The cake is easy to make, but you may want to ask an adult to help you. Start by putting the avocados into a mixing bowl and use a stick blender to make them into a smooth puree. Then add all the wet ingredients to the mixture. Stir the dry ingredients together in another bowl before adding them to the avocado mixture. After all the ingredients are blended together, pour the cake batter into a cake tin and bake in the oven for around 30 minutes at 175 degrees."
    ],
    sideBox: {
      position: "middle",
      lines: [
        "<strong>Ingredients:</strong>",
        "250ml milk",
        "1-2 avocados",
        "35ml lime juice",
        "1 tablespoon grated lime peel",
        "160ml oil",
        "100-200g sugar",
        "375g flour",
        "1 teaspoon baking powder",
        "1 pinch salt"
      ]
    },
    sideImage: "bilder/25.png",
    questions: [
      {
        id: "q1",
        questionText: "1. Which ingredients does the text say are good for you?",
        options: [
          { id: "a", text: "Avocado and lime" },
          { id: "b", text: "Oil and lime" },
          { id: "c", text: "Avocado and milk" },
          { id: "d", text: "Milk and oil" }
        ],
        correctOption: "a"
      },
      {
        id: "q2",
        questionText: "2. What can readers get from this text?",
        options: [
          { id: "a", text: "A fun idea" },
          { id: "b", text: "Important news" },
          { id: "c", text: "Exciting information" },
          { id: "d", text: "An unbelievable story" }
        ],
        correctOption: "a"
      }
    ]
  },
  {
    id: "task-26",
    number: 26,
    type: "multi-text-choice",
    columns: 2,
    prompt: "Read the text. Answer the two questions.",
    readingText: [
      "In Ecuador, you can find some very special trees. They are just like fantasy creatures in a movie! We are talking about the fascinating walking palm trees.",
      "These trees can actually move two to three centimeters a day, and some can even \"walk\" up to an incredible 20 meters a year! They are able do this because they grow new roots that find new soil to grow in. This happens when the soil where the old roots were starts to erode.",
      "When these new roots have settled in more solid soil, the older roots let go of the old soil, and are slowly lifted into the air. This way the tree moves little by little to find itself a new space to thrive, in better sunlight and in better soil. Isn't nature just amazing?!"
    ],
    sideBox: {
      position: "below-text",
      lines: [
        "<strong>Erode:</strong> We say the soil erodes when it slowly wears away, or disappears.",
        "<strong>Thrive:</strong> When something or someone flourishes, or does well."
      ]
    },
    sideImage: "bilder/26.png",
    questions: [
      {
        id: "q1",
        questionText: "1. What would be the best title for this text?",
        options: [
          { id: "a", text: "Laws of nature!" },
          { id: "b", text: "Freaks of nature!" },
          { id: "c", text: "Nature's wonders!" },
          { id: "d", text: "Nature's problems!" }
        ],
        correctOption: "c"
      },
      {
        id: "q2",
        questionText: "2. What is true about these palm trees, according to the text?",
        options: [
          { id: "a", text: "Their roots are all underground." },
          { id: "b", text: "They can change location." },
          { id: "c", text: "They thrive in the shade." },
          { id: "d", text: "Their bark wears off." }
        ],
        correctOption: "b"
      }
    ]
  },
  {
    id: "task-27",
    number: 27,
    type: "text-highlight-select",
    prompt: "Read the text. Click on the name of the person who could be speaking. This text will appear in five tasks.",
    questionText: "Who could say: \"I always encourage the kids to work together\"?",
    selectableNames: ["Silvia", "Mr Smalley", "Mark", "Alia", "Jonah", "Milena"],
    paragraphs: [
      "Silvia was so excited! Her class was going on an excursion to the forest with their teacher, Mr Smalley. Their task was to look for different plants, leaves and moss and bring samples back to put in their class collection of dried plants, called a herbarium.",
      "The pupils were divided into groups of five. Silvia's group consisted of Mark, Alia, Jonah, Milena and herself. Each pupil was given a notebook, magnifying glass and a small bag to collect the samples.\n\"Let's split up and look for plants and meet back here in thirty minutes to show each other what we've found!\" Jonah suggested.\n\"Great idea!\" said Alia. Silvia didn't say anything, but she didn't feel like walking alone in the forest.\n\"Actually, wouldn't it be better if the whole group sticks together?\" Mark asked.\n\"I agree\", Silvia quickly replied.\n\"Ok\", Jonah said. \"Let's go together!\"",
      "\"Oh no!\", Alia shouted. \"I can't find my magnifying glass - it's gone!\"\n\"Let's look for it together\", Silvia said. The whole group walked around for five minutes with their eyes glued to the ground.\n\"There it is!\" Milena called out! It was lying under a small bush. Alia was happy to have all her equipment again, and the group finally started gathering plant samples.",
      "Silvia walked ahead, and soon found a meadow filled with spring flowers! Soon after, Alia found two types of moss, and Milena found seven different tree leaves for the group. When they came back to have lunch, Mr Smalley praised them for their good teamwork!"
    ],
    correctName: "Mr Smalley"
  },
  {
    id: "task-28",
    number: 28,
    type: "text-highlight-select",
    prompt: "Read the text. Click on the name of the person who could be speaking. This text will appear in five tasks.",
    questionText: "Who could say: \"I was happy I found what my friend had lost\"?",
    selectableNames: ["Silvia", "Mr Smalley", "Mark", "Alia", "Jonah", "Milena"],
    paragraphs: [
      "Silvia was so excited! Her class was going on an excursion to the forest with their teacher, Mr Smalley. Their task was to look for different plants, leaves and moss and bring samples back to put in their class collection of dried plants, called a herbarium.",
      "The pupils were divided into groups of five. Silvia's group consisted of Mark, Alia, Jonah, Milena and herself. Each pupil was given a notebook, magnifying glass and a small bag to collect the samples.\n\"Let's split up and look for plants and meet back here in thirty minutes to show each other what we've found!\" Jonah suggested.\n\"Great idea!\" said Alia. Silvia didn't say anything, but she didn't feel like walking alone in the forest.\n\"Actually, wouldn't it be better if the whole group sticks together?\" Mark asked.\n\"I agree\", Silvia quickly replied.\n\"Ok\", Jonah said. \"Let's go together!\"",
      "\"Oh no!\", Alia shouted. \"I can't find my magnifying glass - it's gone!\"\n\"Let's look for it together\", Silvia said. The whole group walked around for five minutes with their eyes glued to the ground.\n\"There it is!\" Milena called out! It was lying under a small bush. Alia was happy to have all her equipment again, and the group finally started gathering plant samples.",
      "Silvia walked ahead, and soon found a meadow filled with spring flowers! Soon after, Alia found two types of moss, and Milena found seven different tree leaves for the group. When they came back to have lunch, Mr Smalley praised them for their good teamwork!"
    ],
    correctName: "Milena"
  },
  {
    id: "task-29",
    number: 29,
    type: "text-highlight-select",
    prompt: "Read the text. Click on the name of the person who could be speaking. This text will appear in five tasks.",
    questionText: "Who could say: \"I was looking forward to the outing with my classmates\"?",
    selectableNames: ["Silvia", "Mr Smalley", "Mark", "Alia", "Jonah", "Milena"],
    paragraphs: [
      "Silvia was so excited! Her class was going on an excursion to the forest with their teacher, Mr Smalley. Their task was to look for different plants, leaves and moss and bring samples back to put in their class collection of dried plants, called a herbarium.",
      "The pupils were divided into groups of five. Silvia's group consisted of Mark, Alia, Jonah, Milena and herself. Each pupil was given a notebook, magnifying glass and a small bag to collect the samples.\n\"Let's split up and look for plants and meet back here in thirty minutes to show each other what we've found!\" Jonah suggested.\n\"Great idea!\" said Alia. Silvia didn't say anything, but she didn't feel like walking alone in the forest.\n\"Actually, wouldn't it be better if the whole group sticks together?\" Mark asked.\n\"I agree\", Silvia quickly replied.\n\"Ok\", Jonah said. \"Let's go together!\"",
      "\"Oh no!\", Alia shouted. \"I can't find my magnifying glass - it's gone!\"\n\"Let's look for it together\", Silvia said. The whole group walked around for five minutes with their eyes glued to the ground.\n\"There it is!\" Milena called out! It was lying under a small bush. Alia was happy to have all her equipment again, and the group finally started gathering plant samples.",
      "Silvia walked ahead, and soon found a meadow filled with spring flowers! Soon after, Alia found two types of moss, and Milena found seven different tree leaves for the group. When they came back to have lunch, Mr Smalley praised them for their good teamwork!"
    ],
    correctName: "Silvia"
  },
  {
    id: "task-30",
    number: 30,
    type: "text-highlight-select",
    prompt: "Read the text. Click on the name of the person who could be speaking. This text will appear in five tasks.",
    questionText: "Who could say: \"I was happy when I discovered the flower-filled field\"?",
    selectableNames: ["Silvia", "Mr Smalley", "Mark", "Alia", "Jonah", "Milena"],
    paragraphs: [
      "Silvia was so excited! Her class was going on an excursion to the forest with their teacher, Mr Smalley. Their task was to look for different plants, leaves and moss and bring samples back to put in their class collection of dried plants, called a herbarium.",
      "The pupils were divided into groups of five. Silvia's group consisted of Mark, Alia, Jonah, Milena and herself. Each pupil was given a notebook, magnifying glass and a small bag to collect the samples.\n\"Let's split up and look for plants and meet back here in thirty minutes to show each other what we've found!\" Jonah suggested.\n\"Great idea!\" said Alia. Silvia didn't say anything, but she didn't feel like walking alone in the forest.\n\"Actually, wouldn't it be better if the whole group sticks together?\" Mark asked.\n\"I agree\", Silvia quickly replied.\n\"Ok\", Jonah said. \"Let's go together!\"",
      "\"Oh no!\", Alia shouted. \"I can't find my magnifying glass - it's gone!\"\n\"Let's look for it together\", Silvia said. The whole group walked around for five minutes with their eyes glued to the ground.\n\"There it is!\" Milena called out! It was lying under a small bush. Alia was happy to have all her equipment again, and the group finally started gathering plant samples.",
      "Silvia walked ahead, and soon found a meadow filled with spring flowers! Soon after, Alia found two types of moss, and Milena found seven different tree leaves for the group. When they came back to have lunch, Mr Smalley praised them for their good teamwork!"
    ],
    correctName: "Silvia"
  },
  {
    id: "task-31",
    number: 31,
    type: "text-highlight-select",
    prompt: "Read the text. Click on the name of the person who could be speaking. This text will appear in five tasks.",
    questionText: "Who could say: \"I thought it was best that we did the task together, so I told my group\"?",
    selectableNames: ["Silvia", "Mr Smalley", "Mark", "Alia", "Jonah", "Milena"],
    paragraphs: [
      "Silvia was so excited! Her class was going on an excursion to the forest with their teacher, Mr Smalley. Their task was to look for different plants, leaves and moss and bring samples back to put in their class collection of dried plants, called a herbarium.",
      "The pupils were divided into groups of five. Silvia's group consisted of Mark, Alia, Jonah, Milena and herself. Each pupil was given a notebook, magnifying glass and a small bag to collect the samples.\n\"Let's split up and look for plants and meet back here in thirty minutes to show each other what we've found!\" Jonah suggested.\n\"Great idea!\" said Alia. Silvia didn't say anything, but she didn't feel like walking alone in the forest.\n\"Actually, wouldn't it be better if the whole group sticks together?\" Mark asked.\n\"I agree\", Silvia quickly replied.\n\"Ok\", Jonah said. \"Let's go together!\"",
      "\"Oh no!\", Alia shouted. \"I can't find my magnifying glass - it's gone!\"\n\"Let's look for it together\", Silvia said. The whole group walked around for five minutes with their eyes glued to the ground.\n\"There it is!\" Milena called out! It was lying under a small bush. Alia was happy to have all her equipment again, and the group finally started gathering plant samples.",
      "Silvia walked ahead, and soon found a meadow filled with spring flowers! Soon after, Alia found two types of moss, and Milena found seven different tree leaves for the group. When they came back to have lunch, Mr Smalley praised them for their good teamwork!"
    ],
    correctName: "Mark"
  },
  {
    id: "task-32",
    number: 32,
    type: "cloze-text-input",
    prompt: "Complete the text using words from the table. Write one word in each gap.",
    wordBank: [
      ["was", "those", "on"],
      ["off", "were", "the"],
      ["these", "are", "of"]
    ],
    paragraphs: [
      [
        "I love it when Grandma tells me what it was like when she was a child. She says that they spent a lot ",
        { id: "g1", correct: "of" },
        " time playing outdoors. As soon as she had finished doing her homework, she was told to go outside to play with other kids."
      ],
      [
        "Grandma tells me that, in those days, most parents ",
        { id: "g2", correct: "were" },
        " quite strict. Her mom sometimes made delicious rolls and other treats, but they were only allowed to eat them on weekends, and when they asked politely. Nowadays, my grandparents are very concerned about food being healthy, but that's ok. I really like ",
        { id: "g3", correct: "the" },
        " wholegrain bread we often bake together!"
      ]
    ]
  },
  {
    id: "info-end-reading",
    type: "info",
    layout: "clean",
    label: "i",
    lines: [
      "This is the end of the reading test.",
      "Well done!"
    ]
  },
{
    id: "info-answer-key",
    type: "info",
    layout: "answer-key",
    label: "i",
    title: "Answer key",
    rows: [
      { section: "LISTENING" },
      { task: "1.", format: "Click item", question: "Click on what he buys.", answer: "The alarm clock in the crate." },
      { task: "2.", format: "Click item", question: "Click on Dylan.", answer: "The person flying a kite." },
      { task: "3.", format: "Click item", question: "Click on Harold", answer: "The person juggling balls." },
      { task: "4.", format: "Click picture", question: "Click on the correct picture.<br><small>(Click on what Peter wants.)</small>", answer: "Backpack to carry his rabbit, with airholes, feels safe and look around (option 4)" },
      { task: "5.", format: "Click picture", question: "Click on the correct picture.<br><small>(Click on the chore Harry will begin with.)</small>", answer: "His mom told him to start with the ironing (option 4)" },
      { task: "6.", format: "Multiple choice short", question: "What is true about Dad, based on the conversation?", answer: "He offered unhelpful solutions. (option 3)" },
      { task: "7.", format: "Multiple choice short", question: "Why is Liam saying he is sorry?", answer: "Because he broke the flower pot (option 1)" },
      { task: "8.", format: "Multiple choice short", question: "What is true, based on the text?", answer: "Phoebe has settled in well. (option 1)" },
      { task: "9.", format: "Multiple choice short", question: "What is true about Michael?", answer: "He avoids a tough decision. (option 1)" },
      { task: "10.", format: "Multiple choice short", question: "Why does the person have a problem with her gift?", answer: "It leads to disagreements. (option 2)" },
      { task: "11.", format: "Multiple choice short", question: "What is this news item mainly about?", answer: "A winning athlete. (option 3)" },
      { task: "12.", format: "Multiple choice short", question: "What is this announcement mainly about?", answer: "A free activity (option 2)" },
      { task: "13.", format: "Multiple choice long", question: "1. What is true about Hossam, based on the text?<br>2. Which word best describes Mrs Martin, based on the text?<br>3. What is this text mainly about?", answer: "1. He is brave. (option 2)<br>2. Helpful (option 4)<br>3. Solving a problem (option 4)" },
      { task: "14.", format: "Ordering", question: "Click on the pictures and place them in the correct order.", answer: "Watch (time)<br>Beach umbrella (good weather)<br>Tools (hobby)<br>Piano (music)<br>Flamingo (animals)" },
      { task: "15.", format: "Matching", question: "Give your answer by clicking four of the boxes in the table.<br>Which of Alex's friends, if any, will do these activities with him?", answer: "Football - Martha<br>School project - Ali<br>Dinner - Ali<br>Sleepover - Tom" },
      { section: "READING" },
      { task: "16.", format: "Click picture", question: "Click on the correct picture.<br><small>(Click on Alan's phone.)</small>", answer: "Old-fashioned landline that has a holder that can be fixed to the wall (option 3)" },
      { task: "17.", format: "Click picture", question: "Click on the correct picture.<br><small>(Click on Laura's costume.)</small>", answer: "Doll costume (option 3)" },
      { task: "18.", format: "Click and drag", question: "Help Mr Bennett put out the fire.", answer: "Place the jug of water on the fire." },
      { task: "19.", format: "Click and drag", question: "Place Sarah where she will go on the way to see her mum.", answer: "Place Sarah, with the flower headband, on the snack truck." },
      { task: "20.", format: "Gap filling", question: "Click on the correct word.", answer: "Gap 1: getting<br>Gap 2: and<br>Gap 3: her" },
      { task: "21.", format: "Multiple choice short", question: "What does Carol think about Leonard?", answer: "He is a funny little boy. (option 3)" },
      { task: "22.", format: "Multiple choice short", question: "What is this text mainly about?", answer: "An activity leading to a world record (option 2)" },
      { task: "23.", format: "Multiple choice short", question: "What is true about the model in the text?", answer: "It travelled internationally. (option 4)" },
      { task: "24.", format: "Multiple choice short", question: "What is true, based on the text?", answer: "James is having some guests visit. (option 2)" },
      { task: "25.", format: "Multiple choice medium", question: "1. Which ingredients does the text say are good for you?<br>2. What can readers get from this text?", answer: "1. Avocado and lime (option 1)<br>2. A fun idea (option 1)" },
      { task: "26.", format: "Multiple choice medium", question: "1. What would be the best title for this text?<br>2. What is true about these palm trees, according to the text?", answer: "1. Nature's wonders! (option 3)<br>2. They can change location. (option 2)" },
      { task: "27.", format: "Who could say", question: "Who could say: \"I always encourage the kids to work together\"?", answer: "Mr Smalley" },
      { task: "28.", format: "Who could say", question: "Who could say: \"I was happy I found what my friend had lost\"?", answer: "Milena" },
      { task: "29.", format: "Who could say", question: "Who could say: \"I was looking forward to the outing with my classmates\"?", answer: "Silvia" },
      { task: "30.", format: "Who could say", question: "Who could say: \"I was happy when I discovered the flower-filled field\"?", answer: "Silvia" },
      { task: "31.", format: "Who could say", question: "Who could say: \"I thought it was best that we did the task together, so I told my group\"?", answer: "Mark" },
      { task: "32.", format: "Write word", question: "Complete the text using words from the table. Write one word in each gap.", answer: "Gap 1: of<br>Gap 2: were<br>Gap 3: the" }
    ]
  }
];