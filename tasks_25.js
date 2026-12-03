const TASKS_25 = [
  {
    id: "info-1-25",
    type: "info",
    label: "i",
    title: "Kartleggingsprøve i engelsk – NP5-ENG-25",
    text: "You are now going to take a listening test. You can listen to all the recordings twice. Good luck!",
    instructionAudio: "audio_25/instruks_start.mp3"
  },
  {
    id: "task-25-1",
    number: 1,
    type: "hotspot",
    prompt: "Listen to the recording. Look at the picture and click on the correct item, person or animal. You can listen to the recording twice.",
    instructionAudio: "audio_25/instruks_01.mp3",
    listeningAudio: "audio_25/01.mp3",
    maxPlays: 2,
    image: "bilder_25/01.png",
    targetArea: { xMin: 34, xMax: 40, yMin: 49, yMax: 62 }
  },
  {
    id: "task-25-2",
    number: 2,
    type: "hotspot",
    prompt: "Listen to the recording. Look at the picture and click on the correct item, person or animal. You can listen to the recording twice.",
    instructionAudio: "audio_25/instruks_02.mp3",
    listeningAudio: "audio_25/02.mp3",
    maxPlays: 2,
    image: "bilder_25/02.png",
    targetArea: { xMin: 73, xMax: 83, yMin: 82, yMax: 95 }
  },
  {
    id: "task-25-3",
    number: 3,
    type: "hotspot",
    prompt: "Listen to the recording. Look at the picture and click on the correct item or person. You can listen to the recording twice.",
    instructionAudio: "audio_25/instruks_03.mp3",
    listeningAudio: "audio_25/03.mp3",
    maxPlays: 2,
    image: "bilder_25/03.png",
    targetArea: { xMin: 0, xMax: 20, yMin: 60, yMax: 95 }
  },
  {
    id: "task-25-4",
    number: 4,
    type: "image-choice",
    prompt: "Listen to the recording and click on the correct picture. You can listen to the recording twice.",
    instructionAudio: "audio_25/instruks_04.mp3",
    listeningAudio: "audio_25/04.mp3",
    maxPlays: 2,
    options: [
      { id: "a", image: "bilder_25/04_a.png", alt: "Alternativ A" },
      { id: "b", image: "bilder_25/04_b.png", alt: "Alternativ B" },
      { id: "c", image: "bilder_25/04_c.png", alt: "Alternativ C" },
      { id: "d", image: "bilder_25/04_d.png", alt: "Hamburger with fried egg and sausages" }
    ],
    correctOption: "d"
  },
  {
    id: "task-25-5",
    number: 5,
    type: "image-choice",
    prompt: "Listen to the recording and click on the correct picture. You can listen to the recording twice.",
    instructionAudio: "audio_25/instruks_05.mp3",
    listeningAudio: "audio_25/05.mp3",
    maxPlays: 2,
    options: [
      { id: "a", image: "bilder_25/05_a.png", alt: "Alternativ A" },
      { id: "b", image: "bilder_25/05_b.png", alt: "Alternativ B" },
      { id: "c", image: "bilder_25/05_c.png", alt: "Elegant Fiona" },
      { id: "d", image: "bilder_25/05_d.png", alt: "Alternativ D" }
    ],
    correctOption: "c"
  },
  {
    id: "task-25-6",
    number: 6,
    type: "text-choice",
    prompt: "Listen to the recording. You can see the question on the screen while you listen. Click on the correct answer. You can listen to the recording twice.",
    instructionAudio: "audio_25/instruks_06.mp3",
    questionAudio: "audio_25/sporsmal_06.mp3",
    listeningAudio: "audio_25/06.mp3",
    maxPlays: 2,
    questionText: "What is class 5C going to do now?",
    options: [
      { id: "a", text: "Buy food" },
      { id: "b", text: "Plan lunch" },
      { id: "c", text: "Have a meal" },
      { id: "d", text: "Set up tables" }
    ],
    correctOption: "c"
  },
  {
    id: "task-25-7",
    number: 7,
    type: "text-choice",
    prompt: "Listen to the recording. You can see the question on the screen while you listen. Click on the correct answer. You can listen to the recording twice.",
    instructionAudio: "audio_25/instruks_07.mp3",
    questionAudio: "audio_25/sporsmal_07.mp3",
    listeningAudio: "audio_25/07.mp3",
    maxPlays: 2,
    questionText: "What are Sharon and Andy arguing about?",
    options: [
      { id: "a", text: "What to listen to" },
      { id: "b", text: "What to eat" },
      { id: "c", text: "Whose turn it is" },
      { id: "d", text: "Who's in charge" }
    ],
    correctOption: "c"
  },
  {
    id: "task-25-8",
    number: 8,
    type: "text-choice",
    prompt: "Listen to the recording. You can see the question on the screen while you listen. Click on the correct answer. You can listen to the recording twice.",
    instructionAudio: "audio_25/instruks_08.mp3",
    questionAudio: "audio_25/sporsmal_08.mp3",
    listeningAudio: "audio_25/08.mp3",
    maxPlays: 2,
    questionText: "What are Ann and Ben doing?",
    options: [
      { id: "a", text: "Visiting a hospital" },
      { id: "b", text: "Watching a race" },
      { id: "c", text: "Running fast" },
      { id: "d", text: "Saving money" }
    ],
    correctOption: "b"
  },
  {
    id: "task-25-9",
    number: 9,
    type: "text-choice",
    prompt: "Listen to the recording. You can see the question on the screen while you listen. Click on the correct answer. You can listen to the recording twice.",
    instructionAudio: "audio_25/instruks_09.mp3",
    questionAudio: "audio_25/sporsmal_09.mp3",
    listeningAudio: "audio_25/09.mp3",
    maxPlays: 2,
    questionText: "What is true about the squirrel in this text?",
    options: [
      { id: "a", text: "It was scared." },
      { id: "b", text: "It was hiding." },
      { id: "c", text: "It was curious." },
      { id: "d", text: "It was climbing." }
    ],
    correctOption: "c"
  },
  {
    id: "task-25-10",
    number: 10,
    type: "text-choice",
    prompt: "Listen to the recording. You can see the question on the screen while you listen. Click on the correct answer. You can listen to the recording twice.",
    instructionAudio: "audio_25/instruks_10.mp3",
    questionAudio: "audio_25/sporsmal_10.mp3",
    listeningAudio: "audio_25/10.mp3",
    maxPlays: 2,
    questionText: "Why is Tina meeting the headteacher?",
    options: [
      { id: "a", text: "She is full of ideas." },
      { id: "b", text: "She has misbehaved." },
      { id: "c", text: "She is doing an interview." },
      { id: "d", text: "She has argued with a teacher." }
    ],
    correctOption: "c"
  },
  {
    id: "task-25-11",
    number: 11,
    type: "text-choice",
    prompt: "Listen to the recording. You can see the question on the screen while you listen. Click on the correct answer. You can listen to the recording twice.",
    instructionAudio: "audio_25/instruks_11.mp3",
    questionAudio: "audio_25/sporsmal_11.mp3",
    listeningAudio: "audio_25/11.mp3",
    maxPlays: 2,
    questionText: "Which sport does Max play?",
    options: [
      { id: "a", text: "Tennis" },
      { id: "b", text: "Hockey" },
      { id: "c", text: "Football" },
      { id: "d", text: "Basketball" }
    ],
    correctOption: "d"
  },
  {
    id: "task-25-12",
    number: 12,
    type: "text-choice",
    prompt: "Listen to the recording. You can see the question on the screen while you listen. Click on the correct answer. You can listen to the recording twice.",
    instructionAudio: "audio_25/instruks_12.mp3",
    questionAudio: "audio_25/sporsmal_12.mp3",
    listeningAudio: "audio_25/12.mp3",
    maxPlays: 2,
    questionText: "What is this text mainly about?",
    options: [
      { id: "a", text: "A picnic" },
      { id: "b", text: "A family" },
      { id: "c", text: "A seed" },
      { id: "d", text: "A game" }
    ],
    correctOption: "d"
  },
  {
    id: "task-25-13",
    number: 13,
    type: "multi-text-choice",
    prompt: "Listen to the recording. You can see the questions on the screen while you listen. Answer the three questions. You can listen to the recording twice.",
    instructionAudio: "audio_25/instruks_13.mp3",
    listeningAudio: "audio_25/13.mp3",
    maxPlays: 2,
    questions: [
      {
        id: "q1",
        questionText: "1. What is true about both Keila and Aiden, based on the text?",
        options: [
          { id: "a", text: "They love animals." },
          { id: "b", text: "They are curious." },
          { id: "c", text: "They grow plants." },
          { id: "d", text: "They are thoughtful." }
        ],
        correctOption: "d"
      },
      {
        id: "q2",
        questionText: "2. What is Oscar doing in this podcast?",
        options: [
          { id: "a", text: "Playing games" },
          { id: "b", text: "Telling stories" },
          { id: "c", text: "Asking questions" },
          { id: "d", text: "Giving advice" }
        ],
        correctOption: "c"
      },
      {
        id: "q3",
        questionText: "3. What is this text mainly about?",
        options: [
          { id: "a", text: "Caring kids" },
          { id: "b", text: "Playful kids" },
          { id: "c", text: "Funny kids" },
          { id: "d", text: "Healthy kids" }
        ],
        correctOption: "a"
      }
    ]
  },
  {
    id: "task-25-14",
    number: 14,
    type: "image-order",
    prompt: "Listen to the recording. Click on the pictures and place them in the correct order. The first picture is given. You can move the pictures while you listen. You can listen to the recording twice.",
    instructionAudio: "audio_25/instruks_14.mp3",
    listeningAudio: "audio_25/14.mp3",
    maxPlays: 2,
    givenPicture: { image: "bilder_25/14.png" },
    items: [
      { id: "volleyball", image: "bilder_25/14_a.png", alt: "Volleyball" },
      { id: "running", image: "bilder_25/14_b.png", alt: "Running" },
      { id: "swimming", image: "bilder_25/14_c.png", alt: "Swimming" },
      { id: "surfing", image: "bilder_25/14_d.png", alt: "Surfing" },
      { id: "tennis", image: "bilder_25/14_e.png", alt: "Tennis" }
    ],
    correctOrder: ["surfing", "swimming", "tennis", "running", "volleyball"]
  },
  {
    id: "task-25-15",
    number: 15,
    type: "table-match",
    prompt: "Listen to the recording. Give your answer by clicking four of the boxes in the table. You can listen to the recording twice.",
    instructionAudio: "audio_25/instruks_15.mp3",
    listeningAudio: "audio_25/15.mp3",
    maxPlays: 2,
    questionText: "Match the lesson with the correct day.",
    helperText: "Du må lage opptil 4 koblinger",
    maxSelections: 4,
    columns: [
      { id: "monday", label: "Monday" },
      { id: "tuesday", label: "Tuesday" },
      { id: "wednesday", label: "Wednesday" },
      { id: "thursday", label: "Thursday" }
    ],
    rows: [
      { id: "art", label: "Art" },
      { id: "music", label: "Music" },
      { id: "math", label: "Math" },
      { id: "gym", label: "Gym" }
    ],
    correctPairs: ["art:tuesday", "music:tuesday", "math:thursday", "gym:monday"]
  },
  {
    id: "info-end-listening-25",
    type: "info",
    layout: "clean",
    label: "i",
    instructionAudio: "audio_25/slutt_lytting.mp3",
    maxPlays: 2,
    lines: [
      "This is the end of the listening test.",
      "Well done!"
    ]
  },
  {
    id: "info-start-reading-25",
    type: "info",
    layout: "clean",
    label: "i",
    lines: [
      "You are now going to take a reading test.",
      "Good luck!"
    ]
  },
  {
    id: "task-25-16",
    number: 16,
    type: "image-choice",
    prompt: "Read the text. Click on the correct picture.",
    readingText: "I'm reading a book about a boy who travels to South America to visit the pyramids there. He discovers a treasure map that leads him all over the world. He takes a fishing boat that drops him off close to a waterfall. He doesn't find the treasure there though, but in one of the tall buildings in the nearby city.",
    questionText: "Click on where the boy's adventure ends.",
    options: [
      { id: "a", image: "bilder_25/16_a.png", alt: "Waterfall" },
      { id: "b", image: "bilder_25/16_b.png", alt: "Fishing boats" },
      { id: "c", image: "bilder_25/16_c.png", alt: "Tall buildings" },
      { id: "d", image: "bilder_25/16_d.png", alt: "Pyramids" }
    ],
    correctOption: "c"
  },
  {
    id: "task-25-17",
    number: 17,
    type: "image-choice",
    prompt: "Read the text. Click on the correct picture.",
    readingText: "Charlotte is watching a video about making a birdhouse. It explains everything step by step.\nStep 1: Go outside and look for any material you can use for your birdhouse.\nStep 2: Buy the wood you need. Measure and cut the pieces. Remember to measure twice and cut once.\nStep 3: This step is the trickiest. Put all the pieces together to make the birdhouse.\nStep 4: Now for the fun part – decorating!",
    questionText: "Click on the step that is the most difficult for Charlotte.",
    options: [
      { id: "a", image: "bilder_25/17_a.png", alt: "Decorating birdhouse" },
      { id: "b", image: "bilder_25/17_b.png", alt: "Birdhouse put together" },
      { id: "c", image: "bilder_25/17_c.png", alt: "Measuring wood" },
      { id: "d", image: "bilder_25/17_d.png", alt: "Sawing wood" }
    ],
    correctOption: "b"
  },
  {
    id: "task-25-18",
    number: 18,
    type: "drag-to-hotspot",
    prompt: "Read the text. Click and drag.",
    readingText: "It is a beautiful day on the farm. A fox comes out from the woods and sniffs around the picnic table for food. Not finding anything to eat, it walks over to the little pond for a drink.",
    questionText: "Put the animal where it ends up.",
    image: "bilder_25/18.png",
    items: [
      { id: "moose", image: "bilder_25/18_a.png", alt: "Moose" },
      { id: "fox", image: "bilder_25/18_b.png", alt: "Fox" },
      { id: "rabbit", image: "bilder_25/18_c.png", alt: "Rabbit" },
      { id: "hedgehog", image: "bilder_25/18_d.png", alt: "Hedgehog" }
    ],
    correctItemId: "fox",
    targetArea: { xMin: 45, xMax: 100, yMin: 78, yMax: 100 }
  },
  {
    id: "task-25-19",
    number: 19,
    type: "drag-to-hotspot",
    prompt: "Read the text. Click and drag.",
    readingText: "Gloria is donating a bag of clothes. She wanted to put it in the charity bin in front of the shopping centre, but it was full. She placed it on top of the bin instead. She is about to take her daughter to the park when she realised that she must have put her phone down when she was petting the dog by the entrance. She rushes over to look for it.",
    questionText: "Put what Gloria is giving away where she left it.",
    image: "bilder_25/19.png",
    items: [
      { id: "books", image: "bilder_25/19_a.png", alt: "Books" },
      { id: "backpack", image: "bilder_25/19_b.png", alt: "Backpack" },
      { id: "phone", image: "bilder_25/19_c.png", alt: "Phone" },
      { id: "bag", image: "bilder_25/19_d.png", alt: "Bag of clothes" }
    ],
    correctItemId: "bag",
    targetArea: { xMin: 3, xMax: 16, yMin: 29, yMax: 50 }
  },
  {
    id: "task-25-20",
    number: 20,
    type: "cloze-dropdown",
    prompt: "Read the text. Click on the correct word.",
    segments: [
      "Do you complain when it rains? Do you want sunshine all year round? But remember this: nobody can ",
      { id: "b1", options: ["living", "lived", "lives", "live"], correct: "live" },
      " without water. And rain provides the earth with fresh water. You are very lucky to have clean drinking water. Most homes have access to all ",
      { id: "b2", options: ["this", "these", "the", "that"], correct: "the" },
      " water that is needed straight from the tap. In some areas, you can even drink clean water directly from rivers and creeks. This is not the case all over the world. So perhaps the next time you get ",
      { id: "b3", options: ["ourself", "yourself", "himself", "herself"], correct: "yourself" },
      " a glass of water, count your blessings, even when it rains."
    ]
  },
  {
    id: "task-25-21",
    number: 21,
    type: "text-choice",
    prompt: "Read the text. Click on the correct answer.",
    readingText: "Karina wanted to play a new board game, so she decided to call some friends to ask them over to her house. Her best friend, Jane, said she thought board games were boring and suggested they play basketball instead. Karina then called her friends Ben and Jo, who are twins. They said that they would rather go to the cinema. In the end, they all decided to play basketball together, since the weather was so nice.",
    questionText: "What did Karina do?",
    options: [
      { id: "a", text: "She played a board game." },
      { id: "b", text: "She saw a movie." },
      { id: "c", text: "She visited friends." },
      { id: "d", text: "She invited friends." }
    ],
    correctOption: "d"
  },
  {
    id: "task-25-22",
    number: 22,
    type: "text-choice",
    prompt: "Read the text. Click on the correct answer.",
    readingText: "Roy is a little boy with a big heart. He calls himself 'The Rescue Vet', because his favourite thing to do is to look for and save animals in need. A while back, he found a small bird that was so cold it couldn't fly. Roy kept it warm in a blanket and gave it a few pieces of apple until it got better and could fly again. Another time, he found a bumblebee that seemed malnourished. So Roy gave it some sugar water and, a few minutes later, it flew away by itself. He hopes to be able to help one animal every week for as long as he lives.",
    questionText: "What is true about the boy, according to the text?",
    options: [
      { id: "a", text: "He wants to be a vet." },
      { id: "b", text: "He looks for lost pets." },
      { id: "c", text: "He likes helping animals." },
      { id: "d", text: "He takes animals to the vet." }
    ],
    correctOption: "c"
  },
  {
    id: "task-25-23",
    number: 23,
    type: "text-choice",
    prompt: "Read the text. Click on the correct answer.",
    readingText: "Here is a cool idea to try with your friends or family. You can also do this online if you cannot meet in person. Find some funny videos for all of you to watch. This challenge is all about trying not to laugh. The first one to break gets a minus point for that round. The person who has the most points after a fixed set of rounds, wins the game. It's easier said than done!",
    questionText: "What is this text mainly about?",
    options: [
      { id: "a", text: "A good friend" },
      { id: "b", text: "A good joke" },
      { id: "c", text: "A funny video" },
      { id: "d", text: "A fun game" }
    ],
    correctOption: "d"
  },
  {
    id: "task-25-24",
    number: 24,
    type: "text-choice",
    prompt: "Read the text. Click on the correct answer.",
    readingText: "Penguins and polar bears are animals that have many things in common. They both live in very cold climates, are good swimmers and love eating fish. But even though their surroundings are similar with cold and ice, penguins and polar bears don't live together in the wild. Polar bears live in the Arctic, close to the North Pole. Penguins live in the southern hemisphere, closer to Antarctica, or the South Pole.\nThe North Pole and the South Pole are located as far away from each other as possible. They are, in fact, on opposite sides of the Earth. This is probably why when two people are described as being \"polar opposites\", it means they are very, very different.",
    questionText: "What is this text mainly about?",
    options: [
      { id: "a", text: "Animals that live far apart" },
      { id: "b", text: "Animals that are very different" },
      { id: "c", text: "Animals that often meet in the wild" },
      { id: "d", text: "Animals that live in different climates" }
    ],
    correctOption: "a"
  },
  {
    id: "task-25-25",
    number: 25,
    type: "multi-text-choice",
    columns: 2,
    prompt: "Read the text. Answer the two questions.",
    readingText: [
      "Have you ever wondered what to call a group of animals? For example, what do you say when you see a bunch of horses? You could say, \"Look, a lot of horses!\" But did you know there is a word you can use to describe a group of horses? These kinds of words are called collective nouns*.",
      "In fact, there are collective nouns for most kinds of animals. What can be a little confusing though, is that there are so many different collective nouns for animals. Some of them are rather strange. For example, a group of crows is called a murder! And some animals have more than one collective noun. A group of fish is called a school or shoal. You can say a colony of ants, or an army of ants.",
      "But back to the horses. The next time you see a group of horses, you can say, \"Look, a herd of horses!\""
    ],
    sideBox: {
      position: "below-text",
      lines: [
        "<strong>*Collective noun:</strong> the word used to describe a group of animals, people or things."
      ]
    },
    rightTable: {
      headers: ["ANIMAL", "COLLECTIVE NOUN"],
      rows: [
        ["DOLPHINS", "a pod"],
        ["JAGUARS", "a shadow"],
        ["LIONS", "a pride"],
        ["GORILLAS", "a band"],
        ["ELEPHANTS", "a herd, a parade"]
      ]
    },
    questions: [
      {
        id: "q1",
        questionText: "1. What is this text mainly about?",
        options: [
          { id: "a", text: "Naming animals" },
          { id: "b", text: "Collecting animals" },
          { id: "c", text: "Animal group names" },
          { id: "d", text: "Strange animal names" }
        ],
        correctOption: "c"
      },
      {
        id: "q2",
        questionText: "2. What are two animals that have the same collective noun?",
        options: [
          { id: "a", text: "Crows and ants" },
          { id: "b", text: "Jaguars and lions" },
          { id: "c", text: "Dolphins and fish" },
          { id: "d", text: "Horses and elephants" }
        ],
        correctOption: "d"
      }
    ]
  },
  {
    id: "task-25-26",
    number: 26,
    type: "multi-text-choice",
    columns: 2,
    prompt: "Read the text. Answer the two questions.",
    readingText: [
      "The Vikings are famous for travelling across the sea and invading faraway countries. But if you think life was all work for the Vikings, think again! Historians have found out that they had lots of ways of having fun!",
      "The Viking men liked to swim in rivers, and they organised wrestling matches and horse races. When the rivers froze over, the men skated on them. They also liked to go skiing. When they wanted to stay inside and keep warm, they often played board games.",
      "Viking children also had fun. They liked a lot of things children enjoy today, such as playing with various toys they made themselves. A Viking child might have had a toy boat to sail, or a wooden doll. They also seemed to have liked toys that could make noises, since whistles and humming toys made from animal bone have also been found."
    ],
    sideImage: "bilder_25/26.png",
    bottomBoxes: [
      {
        lines: [
          "<strong>Well-known Viking activities:</strong>",
          "Hunting",
          "Skiing",
          "Farming",
          "Sailing"
        ]
      },
      {
        lines: [
          "<strong>Little-known Viking facts:</strong>",
          "They sometimes bleached their hair",
          "They didn't wear horned helmets",
          "They had good hygiene",
          "They liked colourful clothing"
        ]
      }
    ],
    questions: [
      {
        id: "q1",
        questionText: "1. What is the main focus of this text?",
        options: [
          { id: "a", text: "Viking toys" },
          { id: "b", text: "Viking hobbies" },
          { id: "c", text: "Dangerous Vikings" },
          { id: "d", text: "Hard-working Vikings" }
        ],
        correctOption: "b"
      },
      {
        id: "q2",
        questionText: "2. What did the Vikings do that may surprise people?",
        options: [
          { id: "a", text: "They went hunting." },
          { id: "b", text: "They farmed crops." },
          { id: "c", text: "They sailed the oceans." },
          { id: "d", text: "They liked to dress in colours." }
        ],
        correctOption: "d"
      }
    ]
  },
  {
    id: "task-25-27",
    number: 27,
    type: "text-highlight-select",
    prompt: "Read the text. Click on the name of the person who could be speaking. This text will appear in five tasks.",
    questionText: "Who could say: \"I was happy I didn't hurt my thumb when putting the pieces of wood together\"?",
    selectableNames: ["Tina", "Lisa", "Ivanna", "Emma", "Liam", "Noel"],
    paragraphs: [
      "Tina is at summer camp with lots of her friends. Today, she will lead a team in the Summer Camp Challenge. All the teams consist of six people, and Tina's team includes Lisa, Ivanna, Emma, Liam and Noel. They will work in pairs, and each pair will do one task.",
      "Tina and Emma are first up. Tina is blindfolded and has to walk through a garden maze. Meanwhile, Emma is standing on a platform above the maze so she can guide Tina on the correct path, but only with the help of her voice. It's a bit difficult at the beginning, but they manage to finish in less than five minutes.",
      "Liam and Noel start the second challenge. Liam has to row a boat carrying him and Noel across a small lake. On the beach on the other side is a puzzle that Noel has to solve to complete the task. They have a rough start as Liam drops one of the oars in the water. Luckily, Noel is able to grab it and gives it back to Liam. The puzzle takes a few minutes, but Noel manages to solve it faster than anyone else in the camp's history.",
      "For the last task, Lisa and Ivanna have to build a birdhouse as fast as possible. It takes some time, but they work well together. Lisa measures and cuts the wood, while Ivanna puts it together using a hammer and nails. Lisa gets the honour of hanging the birdhouse on a tree.",
      "At the end of the day, Tina's team comes in second place. Everyone is happy with the result!"
    ],
    correctName: "Ivanna"
  },
  {
    id: "task-25-28",
    number: 28,
    type: "text-highlight-select",
    prompt: "Read the text. Click on the name of the person who could be speaking. This text will appear in five tasks.",
    questionText: "Who could say: \"Lisa cut everything perfectly, and it made my job easy\"?",
    selectableNames: ["Tina", "Lisa", "Ivanna", "Emma", "Liam", "Noel"],
    paragraphs: [
      "Tina is at summer camp with lots of her friends. Today, she will lead a team in the Summer Camp Challenge. All the teams consist of six people, and Tina's team includes Lisa, Ivanna, Emma, Liam and Noel. They will work in pairs, and each pair will do one task.",
      "Tina and Emma are first up. Tina is blindfolded and has to walk through a garden maze. Meanwhile, Emma is standing on a platform above the maze so she can guide Tina on the correct path, but only with the help of her voice. It's a bit difficult at the beginning, but they manage to finish in less than five minutes.",
      "Liam and Noel start the second challenge. Liam has to row a boat carrying him and Noel across a small lake. On the beach on the other side is a puzzle that Noel has to solve to complete the task. They have a rough start as Liam drops one of the oars in the water. Luckily, Noel is able to grab it and gives it back to Liam. The puzzle takes a few minutes, but Noel manages to solve it faster than anyone else in the camp's history.",
      "For the last task, Lisa and Ivanna have to build a birdhouse as fast as possible. It takes some time, but they work well together. Lisa measures and cuts the wood, while Ivanna puts it together using a hammer and nails. Lisa gets the honour of hanging the birdhouse on a tree.",
      "At the end of the day, Tina's team comes in second place. Everyone is happy with the result!"
    ],
    correctName: "Ivanna"
  },
  {
    id: "task-25-29",
    number: 29,
    type: "text-highlight-select",
    prompt: "Read the text. Click on the name of the person who could be speaking. This text will appear in five tasks.",
    questionText: "Who could say: \"It was a bit harder to focus as soon as my eyes were covered\"?",
    selectableNames: ["Tina", "Lisa", "Ivanna", "Emma", "Liam", "Noel"],
    paragraphs: [
      "Tina is at summer camp with lots of her friends. Today, she will lead a team in the Summer Camp Challenge. All the teams consist of six people, and Tina's team includes Lisa, Ivanna, Emma, Liam and Noel. They will work in pairs, and each pair will do one task.",
      "Tina and Emma are first up. Tina is blindfolded and has to walk through a garden maze. Meanwhile, Emma is standing on a platform above the maze so she can guide Tina on the correct path, but only with the help of her voice. It's a bit difficult at the beginning, but they manage to finish in less than five minutes.",
      "Liam and Noel start the second challenge. Liam has to row a boat carrying him and Noel across a small lake. On the beach on the other side is a puzzle that Noel has to solve to complete the task. They have a rough start as Liam drops one of the oars in the water. Luckily, Noel is able to grab it and gives it back to Liam. The puzzle takes a few minutes, but Noel manages to solve it faster than anyone else in the camp's history.",
      "For the last task, Lisa and Ivanna have to build a birdhouse as fast as possible. It takes some time, but they work well together. Lisa measures and cuts the wood, while Ivanna puts it together using a hammer and nails. Lisa gets the honour of hanging the birdhouse on a tree.",
      "At the end of the day, Tina's team comes in second place. Everyone is happy with the result!"
    ],
    correctName: "Tina"
  },
  {
    id: "task-25-30",
    number: 30,
    type: "text-highlight-select",
    prompt: "Read the text. Click on the name of the person who could be speaking. This text will appear in five tasks.",
    questionText: "Who could say: \"I was a bit clumsy in the beginning, before we managed to cross the lake\"?",
    selectableNames: ["Tina", "Lisa", "Ivanna", "Emma", "Liam", "Noel"],
    paragraphs: [
      "Tina is at summer camp with lots of her friends. Today, she will lead a team in the Summer Camp Challenge. All the teams consist of six people, and Tina's team includes Lisa, Ivanna, Emma, Liam and Noel. They will work in pairs, and each pair will do one task.",
      "Tina and Emma are first up. Tina is blindfolded and has to walk through a garden maze. Meanwhile, Emma is standing on a platform above the maze so she can guide Tina on the correct path, but only with the help of her voice. It's a bit difficult at the beginning, but they manage to finish in less than five minutes.",
      "Liam and Noel start the second challenge. Liam has to row a boat carrying him and Noel across a small lake. On the beach on the other side is a puzzle that Noel has to solve to complete the task. They have a rough start as Liam drops one of the oars in the water. Luckily, Noel is able to grab it and gives it back to Liam. The puzzle takes a few minutes, but Noel manages to solve it faster than anyone else in the camp's history.",
      "For the last task, Lisa and Ivanna have to build a birdhouse as fast as possible. It takes some time, but they work well together. Lisa measures and cuts the wood, while Ivanna puts it together using a hammer and nails. Lisa gets the honour of hanging the birdhouse on a tree.",
      "At the end of the day, Tina's team comes in second place. Everyone is happy with the result!"
    ],
    correctName: "Liam"
  },
  {
    id: "task-25-31",
    number: 31,
    type: "text-highlight-select",
    prompt: "Read the text. Click on the name of the person who could be speaking. This text will appear in five tasks.",
    questionText: "Who could say: \"I'm glad I've used a meterstick before\"?",
    selectableNames: ["Tina", "Lisa", "Ivanna", "Emma", "Liam", "Noel"],
    paragraphs: [
      "Tina is at summer camp with lots of her friends. Today, she will lead a team in the Summer Camp Challenge. All the teams consist of six people, and Tina's team includes Lisa, Ivanna, Emma, Liam and Noel. They will work in pairs, and each pair will do one task.",
      "Tina and Emma are first up. Tina is blindfolded and has to walk through a garden maze. Meanwhile, Emma is standing on a platform above the maze so she can guide Tina on the correct path, but only with the help of her voice. It's a bit difficult at the beginning, but they manage to finish in less than five minutes.",
      "Liam and Noel start the second challenge. Liam has to row a boat carrying him and Noel across a small lake. On the beach on the other side is a puzzle that Noel has to solve to complete the task. They have a rough start as Liam drops one of the oars in the water. Luckily, Noel is able to grab it and gives it back to Liam. The puzzle takes a few minutes, but Noel manages to solve it faster than anyone else in the camp's history.",
      "For the last task, Lisa and Ivanna have to build a birdhouse as fast as possible. It takes some time, but they work well together. Lisa measures and cuts the wood, while Ivanna puts it together using a hammer and nails. Lisa gets the honour of hanging the birdhouse on a tree.",
      "At the end of the day, Tina's team comes in second place. Everyone is happy with the result!"
    ],
    correctName: "Lisa"
  },
  {
    id: "task-25-32",
    number: 32,
    type: "cloze-text-input",
    prompt: "Complete the text using words from the table. Write one word in each gap.",
    wordBank: [
      ["am", "its", "but"],
      ["her", "is", "his"],
      ["for", "and", "are"]
    ],
    paragraphs: [
      [
        "Ada is interested in gardening. She lives in a big city, and the apartment building where she lives with ",
        { id: "g1", correct: "her" },
        " family is quite big. There ",
        { id: "g2", correct: "is" },
        " an area behind the building with a lawn and some trees. Ada has asked the janitor, Mrs Rose, if she can use some of the land to grow vegetables. Luckily she said yes! So this spring Ada will grow carrots, cauliflowers ",
        { id: "g3", correct: "and" },
        " potatoes. She hopes that she can grow all the vegetables her family needs!"
      ]
    ]
  },
  {
    id: "info-end-reading-25",
    type: "info",
    layout: "clean",
    label: "i",
    lines: [
      "This is the end of the reading test.",
      "Well done!"
    ]
  },
  {
    id: "info-answer-key-25",
    type: "info",
    layout: "answer-key",
    label: "i",
    title: "Answer key – NP5-ENG-25",
    rows: [
      { section: "LISTENING" },
      { task: "1.", format: "Click item", question: "Click on what my brother needed.", answer: "A spanner on the bottom shelf" },
      { task: "2.", format: "Click item", question: "Click on the toy that was mentioned.", answer: "A remote-controlled boat" },
      { task: "3.", format: "Click item", question: "Click on the second person mentioned.", answer: "The girl working out" },
      { task: "4.", format: "Click picture", question: "Click on the correct picture.", answer: "Hamburger with fried egg and sausages (option 4)" },
      { task: "5.", format: "Click picture", question: "Click on the correct picture.", answer: "Elegant Fiona (option 3)" },
      { task: "6.", format: "Multiple choice short", question: "What is class 5C going to do now?", answer: "Have a meal (option 3)" },
      { task: "7.", format: "Multiple choice short", question: "What are Sharon and Andy arguing about?", answer: "Whose turn it is (option 3)" },
      { task: "8.", format: "Multiple choice short", question: "What are Ann and Ben doing?", answer: "Watching a race (option 2)" },
      { task: "9.", format: "Multiple choice short", question: "What is true about the squirrel in this text?", answer: "It was curious. (option 3)" },
      { task: "10.", format: "Multiple choice short", question: "Why is Tina meeting the headteacher?", answer: "She is doing an interview. (option 3)" },
      { task: "11.", format: "Multiple choice short", question: "Which sport does Max play?", answer: "Basketball (option 4)" },
      { task: "12.", format: "Multiple choice short", question: "What is this text mainly about?", answer: "A game (option 4)" },
      { task: "13.", format: "Multiple choice long", question: "1. What is true about both Keila and Aiden, based on the text?<br>2. What is Oscar doing in this podcast?<br>3. What is this text mainly about?", answer: "1. They are thoughtful. (option 4)<br>2. Asking questions (option 3)<br>3. Caring kids (option 1)" },
      { task: "14.", format: "Ordering", question: "Click on the pictures and place them in the correct order.", answer: "Surfing, Swimming, Tennis, Running, Volleyball" },
      { task: "15.", format: "Matching", question: "Give your answer by clicking four of the boxes in the table.", answer: "Art - Tuesday<br>Music - Tuesday<br>Math - Thursday<br>Gym - Monday" },
      { section: "READING" },
      { task: "16.", format: "Click picture", question: "Click on the correct picture.", answer: "Tall buildings (option 3)" },
      { task: "17.", format: "Click picture", question: "Click on the correct picture.", answer: "Birdhouse put together (option 2)" },
      { task: "18.", format: "Click and drag", question: "Put the animal where it ends up.", answer: "Place the fox by the pond." },
      { task: "19.", format: "Click and drag", question: "Put what Gloria is giving away where she left it.", answer: "Place the bag on top of the bin." },
      { task: "20.", format: "Gap filling", question: "Click on the correct word.", answer: "Gap 1: live<br>Gap 2: the<br>Gap 3: yourself" },
      { task: "21.", format: "Multiple choice short", question: "What did Karina do?", answer: "She invited friends. (option 4)" },
      { task: "22.", format: "Multiple choice short", question: "What is true about the boy, according to the text?", answer: "He likes helping animals. (option 3)" },
      { task: "23.", format: "Multiple choice short", question: "What is this text mainly about?", answer: "A fun game (option 4)" },
      { task: "24.", format: "Multiple choice short", question: "What is this text mainly about?", answer: "Animals that live far apart (option 1)" },
      { task: "25.", format: "Multiple choice medium", question: "1. What is this text mainly about?<br>2. What are two animals that have the same collective noun?", answer: "1. Animal group names (option 3)<br>2. Horses and elephants (option 4)" },
      { task: "26.", format: "Multiple choice medium", question: "1. What is the main focus of this text?<br>2. What did the Vikings do that may surprise people?", answer: "1. Viking hobbies (option 2)<br>2. They liked to dress in colours. (option 4)" },
      { task: "27.", format: "Who could say", question: "Who could say: \"I was happy I didn't hurt my thumb when putting the pieces of wood together\"?", answer: "Ivanna" },
      { task: "28.", format: "Who could say", question: "Who could say: \"Lisa cut everything perfectly, and it made my job easy\"?", answer: "Ivanna" },
      { task: "29.", format: "Who could say", question: "Who could say: \"It was a bit harder to focus as soon as my eyes were covered\"?", answer: "Tina" },
      { task: "30.", format: "Who could say", question: "Who could say: \"I was a bit clumsy in the beginning, before we managed to cross the lake\"?", answer: "Liam" },
      { task: "31.", format: "Who could say", question: "Who could say: \"I'm glad I've used a meterstick before\"?", answer: "Lisa" },
      { task: "32.", format: "Write word", question: "Complete the text using words from the table. Write one word in each gap.", answer: "Gap 1: her<br>Gap 2: is<br>Gap 3: and" }
    ]
  }
];