import type { QuestionItem } from '@/types/game';

export const QUESTION_BANK: QuestionItem[] = [
  // =========================================================
  // FOOD AND DRINKS (13)
  // =========================================================
  {
    id: 'fd-01',
    category: 'food_drinks',
    prompt: 'What is your non-negotiable comfort order after a long week?',
    partnerPrompt: 'What is {name}’s non-negotiable comfort order after a long week?',
    options: [
      'A steaming bowl of noodles or soup',
      'Wood-fired pizza or cheesy pasta',
      'Crispy street tacos or spicy takeout',
      'Breakfast food at dinner time',
    ],
  },
  {
    id: 'fd-02',
    category: 'food_drinks',
    prompt: 'Which morning beverage sets the tone for your best days?',
    partnerPrompt: 'Which morning beverage sets the tone for {name}’s best days?',
    options: [
      'Black coffee or strong espresso',
      'Iced latte with oat or dairy milk',
      'Spiced chai or loose-leaf tea',
      'Cold water or fresh citrus juice',
    ],
  },
  {
    id: 'fd-03',
    category: 'food_drinks',
    prompt: 'When a dessert menu arrives at the table, where do your eyes go first?',
    partnerPrompt: 'When a dessert menu arrives, where do {name}’s eyes go first?',
    options: [
      'Anything dark chocolate and rich',
      'Fruit tarts, gelato, or sorbet',
      'Warm baked pastry or cheesecake',
      'Skipping dessert for another savory bite',
    ],
  },
  {
    id: 'fd-04',
    category: 'food_drinks',
    prompt: 'What kind of midnight snack are you most likely to reach for?',
    partnerPrompt: 'What midnight snack is {name} most likely to reach for?',
    options: [
      'Salty chips, pretzels, or popcorn',
      'Cold leftovers straight from the fridge',
      'A spoonful of sweet spread or ice cream',
      'Toasted bread with butter or cheese',
    ],
  },
  {
    id: 'fd-05',
    category: 'food_drinks',
    prompt: 'How adventurous are you when ordering at an unfamiliar restaurant?',
    partnerPrompt: 'How adventurous is {name} when ordering at a new restaurant?',
    options: [
      'Always ask the server for the strangest dish',
      'Pick one wild item and one safe classic',
      'Study the menu thoroughly before committing',
      'Stick faithfully to a trusted favorite',
    ],
  },
  {
    id: 'fd-06',
    category: 'food_drinks',
    prompt: 'Which spice level genuinely makes a meal better for you?',
    partnerPrompt: 'Which spice level genuinely makes a meal better for {name}?',
    options: [
      'Mild and herbaceous—flavor over heat',
      'A gentle warmth that lingers',
      'Bold medium heat that wakes the palate',
      'Maximum heat until the eyes water',
    ],
  },
  {
    id: 'fd-07',
    category: 'food_drinks',
    prompt: 'Which Sunday brunch personality fits you best?',
    partnerPrompt: 'Which Sunday brunch personality fits {name} best?',
    options: [
      'Savory eggs, sourdough, and roasted potatoes',
      'Stacks of pancakes, waffles, or French toast',
      'A pastry and espresso standing at the counter',
      'Sleeping straight through to lunch',
    ],
  },
  {
    id: 'fd-08',
    category: 'food_drinks',
    prompt: 'If you had to cook one signature dish to impress someone, what would it be?',
    partnerPrompt:
      'If {name} cooked a signature dish to impress someone, what would it be?',
    options: [
      'Slow-simmered pasta or risotto from scratch',
      'A vibrant spice-layered curry or stir-fry',
      'Perfectly seared proteins and roasted greens',
      'A curated spread of cheeses, dips, and bread',
    ],
  },
  {
    id: 'fd-09',
    category: 'food_drinks',
    prompt: 'Which movie-night snack pairing feels closest to perfection?',
    partnerPrompt:
      'Which movie-night snack pairing feels closest to perfection for {name}?',
    options: [
      'Buttered popcorn and a crisp soda',
      'Sour candy and salted nuts',
      'Warm cookies and a glass of milk or tea',
      'Nachos or loaded fries',
    ],
  },
  {
    id: 'fd-10',
    category: 'food_drinks',
    prompt: 'What is your honest stance on pineapple on pizza?',
    partnerPrompt: 'What is {name}’s honest stance on pineapple on pizza?',
    options: [
      'Sweet and salty belongs together',
      'Fine if paired with jalapeños or heat',
      'Edible, though never my personal order',
      'Strictly off-limits on my slice',
    ],
  },
  {
    id: 'fd-11',
    category: 'food_drinks',
    prompt: 'Which seasonal drink feels like pure nostalgia to you?',
    partnerPrompt: 'Which seasonal drink feels like pure nostalgia to {name}?',
    options: [
      'Hot cocoa with whipped cream or spice',
      'Fresh lemonade on a sweltering afternoon',
      'Warm apple cider on a crisp evening',
      'Iced coffee even in the middle of winter',
    ],
  },
  {
    id: 'fd-12',
    category: 'food_drinks',
    prompt: 'When sharing fries with someone else, what is your unspoken rule?',
    partnerPrompt: 'When sharing fries, what is {name}’s unspoken rule?',
    options: [
      'Divide the plate evenly down the middle',
      'Hunt silently for the extra-crispy end pieces',
      'Drench everything in sauce immediately',
      'Order a second basket so nobody negotiates',
    ],
  },
  {
    id: 'fd-13',
    category: 'food_drinks',
    prompt: 'Which texture wins every time in your favorite foods?',
    partnerPrompt: 'Which texture wins every time in {name}’s favorite foods?',
    options: [
      'Crunchy, toasted, and crisp',
      'Velvety, creamy, and rich',
      'Chewy, baked, and pillowy',
      'Light, flaky, and delicate',
    ],
  },

  // =========================================================
  // MUSIC (13)
  // =========================================================
  {
    id: 'mu-01',
    category: 'music',
    prompt:
      'What kind of soundtrack plays when you are driving or commuting late at night?',
    partnerPrompt: 'What kind of soundtrack does {name} play late at night?',
    options: [
      'Atmospheric indie, synth, or ambient',
      'Classic acoustic ballads and soft rock',
      'Upbeat hip-hop, R&B, or electronic',
      'Complete silence to hear the road',
    ],
  },
  {
    id: 'mu-02',
    category: 'music',
    prompt: 'At a live concert, where do you naturally gravitate?',
    partnerPrompt: 'At a live concert, where does {name} naturally gravitate?',
    options: [
      'Right near the front barricade in the crowd',
      'Mid-floor with clear sightlines and room to move',
      'Seated balcony with clean acoustics',
      'Near the sound booth to watch the mix',
    ],
  },
  {
    id: 'mu-03',
    category: 'music',
    prompt: 'How do you usually organize the music you love?',
    partnerPrompt: 'How does {name} usually organize the music they love?',
    options: [
      'Hyper-specific playlists for every mood and hour',
      'One giant liked-songs library on permanent shuffle',
      'Full albums listened to from track one to end',
      'Whatever algorithmic radio hits the right vibe',
    ],
  },
  {
    id: 'mu-04',
    category: 'music',
    prompt: 'Which element hooks you into a song within the first ten seconds?',
    partnerPrompt: 'Which element hooks {name} into a song within the first ten seconds?',
    options: [
      'An unforgettable bassline or drum groove',
      'A haunting vocal tone or harmony',
      'Clever, poetic, or painfully honest lyrics',
      'A lush chord progression or synth texture',
    ],
  },
  {
    id: 'mu-05',
    category: 'music',
    prompt: 'When you are trying to focus deeply on work, what is in your headphones?',
    partnerPrompt: 'When {name} needs deep focus, what is playing in their headphones?',
    options: [
      'Film scores, classical piano, or lo-fi beats',
      'Familiar songs I already know by heart',
      'Ambient rain, static, or brown noise',
      'Nothing at all—quiet is my fuel',
    ],
  },
  {
    id: 'mu-06',
    category: 'music',
    prompt: 'What happens when a nostalgic favorite from ten years ago comes on?',
    partnerPrompt:
      'What does {name} do when a nostalgic favorite from ten years ago comes on?',
    options: [
      'Sing every word with theatrical conviction',
      'Smile quietly and replay it twice',
      'Immediately launch into the exact backstory',
      'Turn the volume up before anyone speaks',
    ],
  },
  {
    id: 'mu-07',
    category: 'music',
    prompt:
      'If you could master one instrument effortlessly overnight, which would you choose?',
    partnerPrompt:
      'If {name} could master one instrument overnight, which would they pick?',
    options: [
      'Grand piano for late-night melodies',
      'Acoustic or electric guitar',
      'Drums or intricate percussion',
      'Cello or saxophone for pure tone',
    ],
  },
  {
    id: 'mu-08',
    category: 'music',
    prompt: 'What is your approach to singing along in the car or shower?',
    partnerPrompt: 'What is {name}’s approach to singing along in the car or shower?',
    options: [
      'Full-volume concert performance, zero shame',
      'Hum the melody and nail only the chorus',
      'Wait until nobody else is within earshot',
      'Lip-sync dramatically while tapping the rhythm',
    ],
  },
  {
    id: 'mu-09',
    category: 'music',
    prompt: 'How do you react when a friend sends you a song recommendation?',
    partnerPrompt: 'How does {name} react when a friend sends a song recommendation?',
    options: [
      'Listen immediately and dissect it bar by bar',
      'Save it to a queue for a quiet walk later',
      'Reply with two songs that match the mood',
      'Forget for three days, then fall in love with it',
    ],
  },
  {
    id: 'mu-10',
    category: 'music',
    prompt: 'Which musical era holds your most replayed tracks?',
    partnerPrompt: 'Which musical era holds {name}’s most replayed tracks?',
    options: [
      '1970s and 1980s classics',
      '1990s alternative, hip-hop, and R&B',
      '2000s indie and pop anthems',
      '2010s to today’s fresh releases',
    ],
  },
  {
    id: 'mu-11',
    category: 'music',
    prompt: 'What kind of song instantly resets your mood on a gray day?',
    partnerPrompt: 'What kind of song instantly resets {name}’s mood on a gray day?',
    options: [
      'Bright, sun-soaked funk or disco',
      'High-energy rock or electronic',
      'Warm soul and uplifting gospel harmonies',
      'Gentle acoustic folk that matches the rain',
    ],
  },
  {
    id: 'mu-12',
    category: 'music',
    prompt: 'When you find an incredible new song, what do you do next?',
    partnerPrompt: 'When {name} finds an incredible new song, what do they do next?',
    options: [
      'Play it on repeat twenty times until it fades',
      'Explore the artist’s entire discography immediately',
      'Keep it tucked away like a small secret',
      'Share it with someone who will appreciate it',
    ],
  },
  {
    id: 'mu-13',
    category: 'music',
    prompt: 'Which live music setting sounds most magical to you?',
    partnerPrompt: 'Which live music setting sounds most magical to {name}?',
    options: [
      'An intimate candlelit jazz or acoustic cellar',
      'An open-air amphitheater under clear stars',
      'A packed festival stage at golden hour',
      'A historic symphony hall with soaring strings',
    ],
  },

  // =========================================================
  // MOVIES (13)
  // =========================================================
  {
    id: 'mv-01',
    category: 'movies',
    prompt: 'Which genre do you instinctively gravitate toward on a Friday night?',
    partnerPrompt: 'Which film genre does {name} instinctively choose on a Friday night?',
    options: [
      'Thought-provoking sci-fi or cosmic mystery',
      'Sharp comedy or warm feel-good drama',
      'Tense thriller or clever detective story',
      'Visually stunning animation or fantasy',
    ],
  },
  {
    id: 'mv-02',
    category: 'movies',
    prompt: 'What is your non-negotiable movie theater habit?',
    partnerPrompt: 'What is {name}’s non-negotiable movie theater habit?',
    options: [
      'Arriving early to catch every single trailer',
      'Choosing exact center-row seats weeks ahead',
      'Finishing snacks before the title card appears',
      'Staying through the credits for hidden scenes',
    ],
  },
  {
    id: 'mv-03',
    category: 'movies',
    prompt: 'What makes a film stay with you long after the credits roll?',
    partnerPrompt: 'What makes a film stay with {name} long after the credits roll?',
    options: [
      'Unforgettable cinematography and visual atmosphere',
      'Layered characters and quiet emotional truth',
      'An ending that invites an hour of debate',
      'A score that elevates every silent frame',
    ],
  },
  {
    id: 'mv-04',
    category: 'movies',
    prompt: 'How do you feel about reading spoilers before watching something?',
    partnerPrompt: 'How does {name} feel about spoilers before watching something?',
    options: [
      'Avoid the internet completely until I watch it',
      'Minor context is fine, just guard the ending',
      'I sometimes read the plot to calm the suspense',
      'Honestly, spoilers rarely ruin a great story for me',
    ],
  },
  {
    id: 'mv-05',
    category: 'movies',
    prompt: 'When browsing a streaming library for twenty minutes, what usually happens?',
    partnerPrompt:
      'After twenty minutes of browsing movies, what does {name} usually do?',
    options: [
      'Rewatch a beloved comfort film for the tenth time',
      'Commit to the boldest weird indie pick',
      'Switch to a short series episode instead',
      'Let someone else make the final executive call',
    ],
  },
  {
    id: 'mv-06',
    category: 'movies',
    prompt: 'What is your stance on subtitles when watching films in your own language?',
    partnerPrompt:
      'What is {name}’s stance on subtitles for films in their own language?',
    options: [
      'Always on—never want to miss a whispered line',
      'Only for complex plots or quiet dialogue',
      'Off—they pull my eyes away from the framing',
      'Neutral, as long as the font isn’t distracting',
    ],
  },
  {
    id: 'mv-07',
    category: 'movies',
    prompt: 'Which film setting instantly pulls you into the screen?',
    partnerPrompt: 'Which film setting instantly pulls {name} into the screen?',
    options: [
      'Rain-slicked neon cities at midnight',
      'Sunlit coastal towns and winding train routes',
      'Quiet space stations orbiting distant worlds',
      'Snowbound cabins with secrets inside',
    ],
  },
  {
    id: 'mv-08',
    category: 'movies',
    prompt: 'During an intense plot twist, what are you most likely doing?',
    partnerPrompt: 'During an intense plot twist, what is {name} most likely doing?',
    options: [
      'Sitting completely still in stunned silence',
      'Turning to look at whoever is beside me',
      'Whispering that I predicted it twenty minutes ago',
      'Rewinding immediately to spot the hidden clues',
    ],
  },
  {
    id: 'mv-09',
    category: 'movies',
    prompt: 'Which runtime feels ideal for a weekend watch?',
    partnerPrompt: 'Which movie runtime feels ideal to {name} for a weekend watch?',
    options: [
      'A tight, crisp 90 minutes',
      'A classic 2-hour arc',
      'An immersive 3-hour epic with an intermission',
      'Two shorter films back-to-back',
    ],
  },
  {
    id: 'mv-10',
    category: 'movies',
    prompt: 'How do you feel about horror and supernatural suspense?',
    partnerPrompt: 'How does {name} feel about horror and supernatural suspense?',
    options: [
      'Love atmospheric psychological dread',
      'Fun with friends if we can laugh at jump scares',
      'Prefer mystery without nightmares afterward',
      'Hard pass—give me daylight and peace',
    ],
  },
  {
    id: 'mv-11',
    category: 'movies',
    prompt: 'Which character archetype do you quietly root for most?',
    partnerPrompt: 'Which character archetype does {name} quietly root for most?',
    options: [
      'The reluctant explorer thrust into the unknown',
      'The dry-witted strategist three steps ahead',
      'The fiercely loyal friend who never folds',
      'The misunderstood rival with a compelling reason',
    ],
  },
  {
    id: 'mv-12',
    category: 'movies',
    prompt: 'What is your ideal way to watch an acclaimed trilogy?',
    partnerPrompt: 'What is {name}’s ideal way to watch an acclaimed trilogy?',
    options: [
      'Full-day marathon with themed snacks',
      'One film a night over a long weekend',
      'Space them out to let each chapter breathe',
      'Watch the first and decide from there',
    ],
  },
  {
    id: 'mv-13',
    category: 'movies',
    prompt: 'If your life had a cinematographer, what would the visual tone look like?',
    partnerPrompt:
      'If {name}’s life had a cinematographer, what would its tone look like?',
    options: [
      'Warm golden-hour 35mm film grain',
      'Crisp minimalist frames with cool blue shadows',
      'Playful symmetry and saturated pastel palettes',
      'Handheld documentary intimacy',
    ],
  },

  // =========================================================
  // TRAVEL (13)
  // =========================================================
  {
    id: 'tr-01',
    category: 'travel',
    prompt: 'Which landscape recharges your spirit fastest?',
    partnerPrompt: 'Which landscape recharges {name}’s spirit fastest?',
    options: [
      'Misty alpine peaks and pine forests',
      'A quiet coastline with crashing surf',
      'A bustling historic city full of hidden alleys',
      'Wide-open desert skies made for stargazing',
    ],
  },
  {
    id: 'tr-02',
    category: 'travel',
    prompt: 'How do you like to pack for a four-day trip?',
    partnerPrompt: 'How does {name} usually pack for a four-day trip?',
    options: [
      'One minimalist carry-on packed days in advance',
      'A carefully color-coordinated outfit list',
      'Throwing everything into a bag the night before',
      'Overpacking just in case the weather pivots',
    ],
  },
  {
    id: 'tr-03',
    category: 'travel',
    prompt: 'What is your favorite seat on a long flight or train?',
    partnerPrompt: 'What is {name}’s favorite seat on a long flight or train?',
    options: [
      'Window seat—skyline views and a place to lean',
      'Aisle seat—freedom to stretch and move',
      'Quiet carriage or upper deck if available',
      'Wherever has the extra legroom',
    ],
  },
  {
    id: 'tr-04',
    category: 'travel',
    prompt: 'On day one in a brand-new city, what do you do first?',
    partnerPrompt: 'On day one in a brand-new city, what does {name} do first?',
    options: [
      'Walk aimlessly for hours with no map',
      'Find a local café and watch the neighborhood wake up',
      'Check off the top museum or architectural landmark',
      'Hunt down the most recommended street food',
    ],
  },
  {
    id: 'tr-05',
    category: 'travel',
    prompt: 'Which trip itinerary style matches your ideal pace?',
    partnerPrompt: 'Which trip itinerary style matches {name}’s ideal pace?',
    options: [
      'Hour-by-hour spreadsheet so nothing is missed',
      'One anchor plan per day, wander the rest',
      'Total spontaneity decided over morning coffee',
      'Stay in one cozy spot and live like a local',
    ],
  },
  {
    id: 'tr-06',
    category: 'travel',
    prompt: 'What kind of souvenir actually comes home in your bag?',
    partnerPrompt: 'What kind of souvenir actually comes home in {name}’s bag?',
    options: [
      'Local spices, tea, or pantry treats',
      'Postcards, art prints, or a small ceramic piece',
      'Hundreds of candid photos and a journal note',
      'Nothing physical—just the stories',
    ],
  },
  {
    id: 'tr-07',
    category: 'travel',
    prompt: 'Which mode of slow travel appeals to you most?',
    partnerPrompt: 'Which mode of slow travel appeals to {name} most?',
    options: [
      'A scenic sleeper train across mountains',
      'A coastal road trip with good playlists',
      'A ferry gliding between quiet islands',
      'Cycling through countryside villages',
    ],
  },
  {
    id: 'tr-08',
    category: 'travel',
    prompt: 'When travel plans hit an unexpected delay, how do you respond?',
    partnerPrompt: 'When travel plans hit an unexpected delay, how does {name} respond?',
    options: [
      'Turn it into an impromptu detour adventure',
      'Find the quietest corner, headphones on, calm mode',
      'Immediately optimize alternate routes and backup plans',
      'Treat myself to a snack while waiting it out',
    ],
  },
  {
    id: 'tr-09',
    category: 'travel',
    prompt: 'Which time of year feels best for taking a long trip?',
    partnerPrompt: 'Which time of year feels best to {name} for taking a long trip?',
    options: [
      'Crisp autumn shoulder season with thin crowds',
      'Bright early summer with endless daylight',
      'Snowy winter for cozy lodges or warm escapes',
      'Blooming spring when cities feel fresh',
    ],
  },
  {
    id: 'tr-10',
    category: 'travel',
    prompt: 'What kind of accommodation makes a trip unforgettable?',
    partnerPrompt: 'What kind of accommodation makes a trip unforgettable for {name}?',
    options: [
      'A design-forward boutique hotel in the center',
      'A secluded glass cabin surrounded by trees',
      'A historic guesthouse with character and creaky floors',
      'Anywhere clean and simple—I’m barely indoors',
    ],
  },
  {
    id: 'tr-11',
    category: 'travel',
    prompt:
      'If you had a free weekend ticket leaving tomorrow morning, where would you point the compass?',
    partnerPrompt:
      'With a free weekend ticket tomorrow, where would {name} point the compass?',
    options: [
      'A misty mountain town with hot springs',
      'An art-filled metropolis with late-night galleries',
      'A quiet seaside village with fresh seafood',
      'A dark-sky reserve far from city lights',
    ],
  },
  {
    id: 'tr-12',
    category: 'travel',
    prompt: 'How early do you arrive at the airport or station?',
    partnerPrompt: 'How early does {name} arrive at the airport or station?',
    options: [
      'Three hours early—calmly browsing duty-free with coffee',
      'Right on the recommended two-hour mark',
      'Cutting it sleekly close with boarding pass ready',
      'Whenever my travel partner insists we leave',
    ],
  },
  {
    id: 'tr-13',
    category: 'travel',
    prompt: 'What is the very first thing you do after unpacking in a new room?',
    partnerPrompt: 'What is the first thing {name} does after reaching a new room?',
    options: [
      'Open the curtains or balcony to inspect the view',
      'Wash up, change clothes, and head straight outside',
      'Unpack neatly into drawers before relaxing',
      'Test the mattress with a five-minute horizontal reset',
    ],
  },

  // =========================================================
  // HOBBIES (13)
  // =========================================================
  {
    id: 'hb-01',
    category: 'hobbies',
    prompt:
      'With an unscheduled Saturday afternoon and zero obligations, what sounds best?',
    partnerPrompt: 'On an unscheduled Saturday afternoon, what sounds best to {name}?',
    options: [
      'Diving into a hands-on creative project',
      'Losing track of time in a bookstore or museum',
      'Going on a long walk, hike, or bike ride',
      'Getting absorbed in a deep video game or puzzle',
    ],
  },
  {
    id: 'hb-02',
    category: 'hobbies',
    prompt:
      'If you were given a studio space for six months to learn one craft, what would you pick?',
    partnerPrompt: 'Given a studio for six months, which craft would {name} learn?',
    options: [
      'Ceramics and wheel-thrown pottery',
      'Analog film photography and darkroom prints',
      'Woodworking or minimalist furniture design',
      'Digital illustration, music production, or synth design',
    ],
  },
  {
    id: 'hb-03',
    category: 'hobbies',
    prompt: 'Which kind of game brings out your favorite side at a table with friends?',
    partnerPrompt: 'Which kind of game brings out {name}’s favorite side with friends?',
    options: [
      'Deep strategy board games with clever rules',
      'Fast-paced word, guessing, or deduction games',
      'Cooperative adventures where everyone wins together',
      'Classic card games over casual conversation',
    ],
  },
  {
    id: 'hb-04',
    category: 'hobbies',
    prompt: 'How do you prefer to consume stories outside of screens?',
    partnerPrompt: 'How does {name} prefer to consume stories outside of screens?',
    options: [
      'Thick hardcover novels or literary fiction',
      'Long-form essays, biographies, or science writing',
      'Audiobooks or narrative podcasts on walks',
      'Graphic novels, magazines, and art books',
    ],
  },
  {
    id: 'hb-05',
    category: 'hobbies',
    prompt: 'When you get excited about a new rabbit-hole topic, what do you do?',
    partnerPrompt: 'When {name} falls down a new rabbit-hole topic, what do they do?',
    options: [
      'Watch five deep-dive video essays in one night',
      'Buy the starter gear before reading the manual',
      'Keep twenty browser tabs open for a month',
      'Explain everything I learned to the nearest person',
    ],
  },
  {
    id: 'hb-06',
    category: 'hobbies',
    prompt: 'Which outdoor activity feels closest to therapy for you?',
    partnerPrompt: 'Which outdoor activity feels closest to therapy for {name}?',
    options: [
      'Night-sky watching away from streetlights',
      'Tending plants, gardening, or sketching outdoors',
      'Early-morning runs or swimming laps',
      'Picnicking on grass with nothing urgent to do',
    ],
  },
  {
    id: 'hb-07',
    category: 'hobbies',
    prompt: 'Which kitchen hobby could you happily spend hours perfecting?',
    partnerPrompt: 'Which kitchen hobby could {name} happily spend hours perfecting?',
    options: [
      'Baking sourdough or laminated pastries',
      'Dialing in pour-over coffee or espresso',
      'Making fresh pasta or dumplings by hand',
      'Fermenting, pickling, or mixing craft mocktails',
    ],
  },
  {
    id: 'hb-08',
    category: 'hobbies',
    prompt: 'How do you handle unfinished creative or personal projects?',
    partnerPrompt: 'How does {name} handle unfinished creative or personal projects?',
    options: [
      'Refuse to start a new one until the current one ships',
      'Rotate gracefully among three parallel projects',
      'Keep a peaceful drawer of half-finished experiments',
      'Finish in one intense burst of midnight inspiration',
    ],
  },
  {
    id: 'hb-09',
    category: 'hobbies',
    prompt: 'Which puzzle format feels most satisfying to crack?',
    partnerPrompt: 'Which puzzle format feels most satisfying for {name} to crack?',
    options: [
      'Crosswords, wordplay, and cryptic clues',
      'Logic grids, Sudoku, or chess tactics',
      '1,000-piece tactile jigsaw puzzles',
      'Escape rooms and spatial riddles',
    ],
  },
  {
    id: 'hb-10',
    category: 'hobbies',
    prompt: 'When taking photos on a memorable day, what do you shoot most?',
    partnerPrompt: 'When taking photos on a memorable day, what does {name} shoot most?',
    options: [
      'Architecture, shadows, and quiet geometry',
      'Candid moments of friends laughing',
      'Skies, horizons, and changing light',
      'Close-ups of food, textures, and small details',
    ],
  },
  {
    id: 'hb-11',
    category: 'hobbies',
    prompt: 'Which movement practice matches your energy best?',
    partnerPrompt: 'Which movement practice matches {name}’s energy best?',
    options: [
      'Steady strength training or climbing',
      'Flowing yoga, stretching, or pilates',
      'Racket sports or brisk team games',
      'Long meandering city walks with music',
    ],
  },
  {
    id: 'hb-12',
    category: 'hobbies',
    prompt: 'If you collected one subtle, oddly specific thing, what would it be?',
    partnerPrompt: 'If {name} collected one subtle thing, what would it be?',
    options: [
      'Vintage matchboxes, tickets, or stamps',
      'Vinyl records or cassette tapes',
      'Fountain pens, notebooks, or mechanical keyboards',
      'Field guides, maps, or star charts',
    ],
  },
  {
    id: 'hb-13',
    category: 'hobbies',
    prompt: 'What motivates you most to stick with a hobby long-term?',
    partnerPrompt: 'What motivates {name} most to stick with a hobby long-term?',
    options: [
      'Seeing measurable mastery over months',
      'Having zero pressure to be good at it',
      'Sharing the ritual with someone close',
      'Making something tangible I can hold or gift',
    ],
  },

  // =========================================================
  // DAILY HABITS (13)
  // =========================================================
  {
    id: 'dh-01',
    category: 'daily_habits',
    prompt: 'What does your actual relationship with morning alarms look like?',
    partnerPrompt:
      'What does {name}’s actual relationship with morning alarms look like?',
    options: [
      'Up before the alarm even rings',
      'One alarm, out of bed within five minutes',
      'Three staggered alarms with strategic snoozing',
      'Five alarms across two devices just to be safe',
    ],
  },
  {
    id: 'dh-02',
    category: 'daily_habits',
    prompt: 'What is the state of your everyday workspace or desk?',
    partnerPrompt: 'What is the state of {name}’s everyday workspace or desk?',
    options: [
      'Spacious, minimal, everything aligned at right angles',
      'Clean surface, with two mugs and a stray notebook',
      'Organized chaos where I know where everything lives',
      'Changes completely depending on the week’s deadline',
    ],
  },
  {
    id: 'dh-03',
    category: 'daily_habits',
    prompt: 'When does your brain hit peak clarity and energy?',
    partnerPrompt: 'When does {name}’s brain hit peak clarity and energy?',
    options: [
      'Early dawn before the rest of the world wakes',
      'Late morning once the rhythm kicks in',
      'Late afternoon golden hour',
      'After midnight when everything goes quiet',
    ],
  },
  {
    id: 'dh-04',
    category: 'daily_habits',
    prompt: 'How do you track tasks, reminders, and small ideas?',
    partnerPrompt: 'How does {name} track tasks, reminders, and small ideas?',
    options: [
      'A sleek digital task app or calendar blocks',
      'A pocket paper notebook and pen',
      'Sticky notes and messages sent to myself',
      'Pure mental memory and last-minute intuition',
    ],
  },
  {
    id: 'dh-05',
    category: 'daily_habits',
    prompt:
      'How many unread notifications or emails are sitting on your phone right now?',
    partnerPrompt: 'How many unread notifications sit on {name}’s phone right now?',
    options: [
      'Zero—inbox zero is a point of pride',
      'A tidy handful waiting for proper replies',
      'Dozens, because badges are permanently muted',
      'Thousands—it is basically decorative at this point',
    ],
  },
  {
    id: 'dh-06',
    category: 'daily_habits',
    prompt: 'What is your evening wind-down ritual before sleep?',
    partnerPrompt: 'What is {name}’s evening wind-down ritual before sleep?',
    options: [
      'Reading a chapter in dim warm light',
      'Stretching, skincare, and herbal tea',
      'One final scroll or video essay in bed',
      'Checking tomorrow’s schedule so my mind rests',
    ],
  },
  {
    id: 'dh-07',
    category: 'daily_habits',
    prompt: 'How do you approach grocery shopping?',
    partnerPrompt: 'How does {name} approach grocery shopping?',
    options: [
      'Aisle-ordered list executed with precision',
      'Buy ingredients for three dinners and improvise',
      'Frequent quick trips for whatever sounds good today',
      'Online cart reordered from favorites',
    ],
  },
  {
    id: 'dh-08',
    category: 'daily_habits',
    prompt: 'How fast do you usually reply to casual text messages?',
    partnerPrompt: 'How fast does {name} usually reply to casual text messages?',
    options: [
      'Within sixty seconds if my phone is nearby',
      'In batches during natural breaks in the day',
      'Craft a thoughtful paragraph hours later',
      'Read it in my head, forget to hit send until tomorrow',
    ],
  },
  {
    id: 'dh-09',
    category: 'daily_habits',
    prompt: 'What does your phone battery percentage usually hover around?',
    partnerPrompt: 'What does {name}’s phone battery percentage usually hover around?',
    options: [
      'Always between 70% and 100%—charger in every room',
      'Charged overnight and fine until evening',
      'Living dangerously in Low Power Mode at 14%',
      'Carried with a power bank just in case',
    ],
  },
  {
    id: 'dh-10',
    category: 'daily_habits',
    prompt: 'What is your habit when arriving home at the end of the day?',
    partnerPrompt: 'What is {name}’s habit when arriving home at the end of the day?',
    options: [
      'Keys in exact tray, shoes aligned, immediate decompression',
      'Change into soft lounge clothes within thirty seconds',
      'Brew tea or grab cold water right away',
      'Drop my bag and sit quietly for ten minutes',
    ],
  },
  {
    id: 'dh-11',
    category: 'daily_habits',
    prompt: 'How do you treat open browser tabs on your computer?',
    partnerPrompt: 'How does {name} treat open browser tabs?',
    options: [
      'Close each tab the moment I’m finished with it',
      'Keep 5–10 organized pinned tabs',
      'Fifty tabs across three separate windows',
      'Bookmark everything into neat folders',
    ],
  },
  {
    id: 'dh-12',
    category: 'daily_habits',
    prompt: 'When tidying up your living space, what is your natural rhythm?',
    partnerPrompt: 'When tidying up their living space, what is {name}’s natural rhythm?',
    options: [
      'A 10-minute reset every single evening',
      'One focused weekend deep-clean with loud music',
      'Clean as I go so mess never accumulates',
      'Burst into action whenever guests are thirty minutes away',
    ],
  },
  {
    id: 'dh-13',
    category: 'daily_habits',
    prompt: 'What is your honest coffee-cup or water-bottle habit?',
    partnerPrompt: 'What is {name}’s honest cup or water-bottle habit?',
    options: [
      'One faithful insulated bottle carried everywhere',
      'Three half-finished glasses scattered around the room',
      'Forgetting to drink water until 4 PM',
      'Matching mug chosen carefully for the mood',
    ],
  },

  // =========================================================
  // PREFERENCES (13)
  // =========================================================
  {
    id: 'pr-01',
    category: 'preferences',
    prompt: 'Which season brings out the best version of you?',
    partnerPrompt: 'Which season brings out the best version of {name}?',
    options: [
      'Golden, crisp autumn with cool evenings',
      'Deep winter with warm coats and stillness',
      'Fresh, hopeful spring after rain',
      'Long, bright summer nights',
    ],
  },
  {
    id: 'pr-02',
    category: 'preferences',
    prompt: 'Which lighting atmosphere makes a room feel instantly inviting?',
    partnerPrompt: 'Which lighting atmosphere makes a room feel inviting to {name}?',
    options: [
      'Low amber floor lamps and warm pools of shadow',
      'Tall windows pouring in crisp natural daylight',
      'Soft indirect LED glow behind shelves',
      'Flickering candlelight and quiet darkness',
    ],
  },
  {
    id: 'pr-03',
    category: 'preferences',
    prompt: 'Which weather condition secretly delights you the most?',
    partnerPrompt: 'Which weather condition secretly delights {name} the most?',
    options: [
      'A heavy thunderstorm while safely indoors',
      'Soft morning fog hanging low over streets',
      'Dry, breezy 22°C sunshine with zero humidity',
      'The hush of fresh snowfall at night',
    ],
  },
  {
    id: 'pr-04',
    category: 'preferences',
    prompt: 'What kind of conversation feels effortless for you?',
    partnerPrompt: 'What kind of conversation feels effortless for {name}?',
    options: [
      'Late-night existential questions and big theories',
      'Quick-fire banter, wordplay, and shared jokes',
      'Swapping hyper-specific recommendations and craft details',
      'Gentle catch-ups with comfortable pauses',
    ],
  },
  {
    id: 'pr-05',
    category: 'preferences',
    prompt: 'When choosing everyday objects, what aesthetic pulls you in?',
    partnerPrompt: 'When choosing everyday objects, what aesthetic pulls {name} in?',
    options: [
      'Matte dark tones, brushed metal, and sharp lines',
      'Warm natural wood, linen, and earthy ceramics',
      'Retro mid-century color accents and tactile dials',
      'Playful bold silhouettes with bright contrast',
    ],
  },
  {
    id: 'pr-06',
    category: 'preferences',
    prompt: 'Which social gathering size feels like your sweet spot?',
    partnerPrompt: 'Which social gathering size feels like {name}’s sweet spot?',
    options: [
      'Deep one-on-one time with zero distractions',
      'A tight dinner table of three to five close friends',
      'A lively house gathering with rotating conversations',
      'A big celebration where energy fills the room',
    ],
  },
  {
    id: 'pr-07',
    category: 'preferences',
    prompt: 'Which soundscape could you listen to for hours?',
    partnerPrompt: 'Which soundscape could {name} listen to for hours?',
    options: [
      'Rain pattering on a tin roof or windowpane',
      'Gentle ocean waves rolling onto pebbles',
      'Crackling fireplace embers in a quiet room',
      'Distant café hum and clinking porcelain',
    ],
  },
  {
    id: 'pr-08',
    category: 'preferences',
    prompt: 'How do you prefer to receive thoughtful appreciation?',
    partnerPrompt: 'How does {name} prefer to receive thoughtful appreciation?',
    options: [
      'A handwritten note with specific words',
      'Quietly taking a chore or errand off my plate',
      'Uninterrupted quality time together',
      'A small surprise that proves you noticed a detail',
    ],
  },
  {
    id: 'pr-09',
    category: 'preferences',
    prompt: 'What is your ideal weekend morning pace?',
    partnerPrompt: 'What is {name}’s ideal weekend morning pace?',
    options: [
      'Out the door early to catch quiet empty streets',
      'Slow coffee in bed with zero clock-watching',
      'A brisk workout followed by a proper breakfast',
      'Reading or listening to music until noon',
    ],
  },
  {
    id: 'pr-10',
    category: 'preferences',
    prompt: 'Which scent instantly grounds you in a good memory?',
    partnerPrompt: 'Which scent instantly grounds {name} in a good memory?',
    options: [
      'Freshly ground coffee or warm cardamom',
      'Petrichor—earth right after the first rain',
      'Cedarwood, pine needles, or sea salt',
      'Old book pages and subtle vanilla',
    ],
  },
  {
    id: 'pr-11',
    category: 'preferences',
    prompt: 'When making a medium-stakes decision, what do you trust more?',
    partnerPrompt: 'When making a medium-stakes decision, what does {name} trust more?',
    options: [
      'Immediate gut instinct within five seconds',
      'Weighing pros, cons, and edge cases calmly',
      'Asking one trusted sounding board first',
      'Sleeping on it overnight for clarity',
    ],
  },
  {
    id: 'pr-12',
    category: 'preferences',
    prompt: 'Which seating spot do you claim at a quiet café?',
    partnerPrompt: 'Which seating spot does {name} claim at a quiet café?',
    options: [
      'Corner armchair facing the window',
      'Small two-top table against the back wall',
      'Outdoor sidewalk seat for people-watching',
      'Long communal wood table near power outlets',
    ],
  },
  {
    id: 'pr-13',
    category: 'preferences',
    prompt: 'What kind of compliment makes your whole week?',
    partnerPrompt: 'What kind of compliment makes {name}’s whole week?',
    options: [
      'Being told you made someone feel truly understood',
      'Recognition for thoughtful taste or attention to detail',
      'Hearing someone laughed about your joke days later',
      'Acknowledging quiet effort nobody else saw',
    ],
  },

  // =========================================================
  // CREATIVE SCENARIOS (13)
  // =========================================================
  {
    id: 'cs-01',
    category: 'creative_scenarios',
    prompt:
      'You discover an unmarked wooden door in an old observatory. What do you hope lies behind it?',
    partnerPrompt:
      'Behind an unmarked door in an old observatory, what would {name} hope to find?',
    options: [
      'A rooftop brass telescope aimed at a clear midnight sky',
      'A hidden library of hand-drawn star maps and journals',
      'A sunlit spiral staircase leading to a secret garden',
      'An antique mechanical planetarium still ticking softly',
    ],
  },
  {
    id: 'cs-02',
    category: 'creative_scenarios',
    prompt:
      'If you could pause time for two hours every Tuesday, how would you spend it?',
    partnerPrompt:
      'If {name} could pause time for two hours every Tuesday, how would they spend it?',
    options: [
      'Taking an unhurried walk through a silent, frozen city',
      'Catching up cleanly on sleep with zero guilt',
      'Finishing creative projects or reading undisturbed',
      'Setting up harmless tiny surprises for friends',
    ],
  },
  {
    id: 'cs-03',
    category: 'creative_scenarios',
    prompt:
      'You are asked to curate a museum exhibit made entirely of five objects. What is the theme?',
    partnerPrompt:
      'If {name} curated a five-object museum exhibit, what would the theme be?',
    options: [
      'Everyday tools that quietly changed human history',
      'Artifacts from vanished civilizations and sea voyages',
      'Objects from childhood that feel like time capsules',
      'Instruments designed to measure light and stars',
    ],
  },
  {
    id: 'cs-04',
    category: 'creative_scenarios',
    prompt: 'If you owned a tiny late-night bookshop café, what would make it famous?',
    partnerPrompt:
      'If {name} owned a tiny late-night bookshop café, what would make it famous?',
    options: [
      'Handwritten pairing notes linking every book to a drink',
      'Vinyl listening booths tucked between tall shelves',
      'A rooftop skylight made for rainy nights',
      'A rule that phones sleep in a basket by the door',
    ],
  },
  {
    id: 'cs-05',
    category: 'creative_scenarios',
    prompt: 'A distant exoplanet is named after you. What is its defining feature?',
    partnerPrompt:
      'If a distant exoplanet were named after {name}, what would define it?',
    options: [
      'Bioluminescent oceans that glow pale silver at dusk',
      'Two pale moons and endless twilight canyons',
      'Floating cloud archipelagos above quiet forests',
      'Crystal rings that cast faint rainbows across the horizon',
    ],
  },
  {
    id: 'cs-06',
    category: 'creative_scenarios',
    prompt:
      'You wake up fluent in every language on Earth for one month. What do you do first?',
    partnerPrompt: 'Fluent in every language for one month, what would {name} do first?',
    options: [
      'Fly somewhere remote and talk with locals at markets',
      'Read untranslated poetry and letters in their original ink',
      'Watch regional cinema without losing a single nuance',
      'Host a dinner table where everyone speaks their native tongue',
    ],
  },
  {
    id: 'cs-07',
    category: 'creative_scenarios',
    prompt:
      'You find a clean time-capsule envelope addressed to you ten years from now. What do you slip inside?',
    partnerPrompt:
      'In a time capsule for ten years from now, what would {name} slip inside?',
    options: [
      'A brutally honest letter about what matters right now',
      'A playlist tracklist and ticket stubs from this year',
      'Three bold predictions I hope I’m wrong or right about',
      'A single photograph and one short question',
    ],
  },
  {
    id: 'cs-08',
    category: 'creative_scenarios',
    prompt:
      'If you could witness any peaceful moment in history without changing it, where would you go?',
    partnerPrompt:
      'If {name} could witness one peaceful moment in history, where would they go?',
    options: [
      'An ancient astronomer charting constellations for the first time',
      'The quiet opening night of an iconic concert or film',
      'A centuries-old library before the printing press',
      'Standing on deck watching an uncharted coastline appear',
    ],
  },
  {
    id: 'cs-09',
    category: 'creative_scenarios',
    prompt:
      'You receive a blank passport valid for one impossible journey. Which passes through your mind first?',
    partnerPrompt: 'With a passport for one impossible journey, which would {name} pick?',
    options: [
      'Orbiting Earth once from a silent glass cupola',
      'Diving safely to the floor of an untouched ocean trench',
      'Walking through a city exactly as it stood 500 years ago',
      'Visiting the edge of a quiet polar aurora storm',
    ],
  },
  {
    id: 'cs-10',
    category: 'creative_scenarios',
    prompt:
      'If your intuition took the form of a physical compass, what would it point toward?',
    partnerPrompt:
      'If {name}’s intuition were a physical compass, what would it point toward?',
    options: [
      'Whatever feels most honest and unforced',
      'The unexplored path nobody else checked',
      'Calm order amidst noisy confusion',
      'The people who feel like home',
    ],
  },
  {
    id: 'cs-11',
    category: 'creative_scenarios',
    prompt:
      'A film composer offers to write a 3-minute overture inspired by your personality. How does it sound?',
    partnerPrompt:
      'How would a 3-minute overture inspired by {name}’s personality sound?',
    options: [
      'Warm solo cello rising into hopeful strings',
      'Minimalist pulsing piano with crisp percussion',
      'Playful woodwinds shifting into jazz brass',
      'Ambient analog synths swelling like sunrise',
    ],
  },
  {
    id: 'cs-12',
    category: 'creative_scenarios',
    prompt:
      'You are designing a small lighthouse on a quiet island. What detail do you insist on including?',
    partnerPrompt:
      'Designing a quiet island lighthouse, what detail would {name} insist on?',
    options: [
      'A wrap-around brass balcony for watching storms',
      'A circular study lined floor-to-ceiling with books',
      'A wood-fired stove and wide kitchen table',
      'A copper weathervane shaped like a star',
    ],
  },
  {
    id: 'cs-13',
    category: 'creative_scenarios',
    prompt:
      'If you could bottle one fleeting feeling to keep on a shelf, which one would it be?',
    partnerPrompt: 'If {name} could bottle one fleeting feeling, which one would it be?',
    options: [
      'The first breath of cool air after leaving a crowded hall',
      'Laughing so hard with someone that nobody can finish a sentence',
      'The quiet pride right after finishing something difficult',
      'Waking up early and realizing it’s still a holiday',
    ],
  },
];

export function formatPartnerPrompt(question: QuestionItem, partnerName: string): string {
  const safeName = partnerName.trim() || 'your partner';
  return question.partnerPrompt.replace(/\{name\}/g, safeName);
}
