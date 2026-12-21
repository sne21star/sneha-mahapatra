/* Goal Island chatter: a big, per-goal bank of hellos & pep talks.
   Each goal = hand-written lines + a "kit" (actions, names for the goal, payoffs, emoji)
   that gets mixed into the templates below → 100+ unique lines per character. */
(function () {
  var KIT = {
    castle: {
      lines: ["Scotland, here we come! 🏰", "Castles & cozy rain ☔", "Highlands are calling!", "Book those flights ✈️", "Kilts, castles, & you 💙",
        "I'm saving you a tower 🏰", "Edinburgh at golden hour… 🌇", "Misty mountains await ⛰️", "Pack a raincoat! ☔", "Loch Ness selfie? 📸",
        "Scones & tea for two ☕", "Isle of Skye dreams 🌄", "Every adventure starts with a plan", "Fairytale mode: ON ✨", "Bagpipes in the distance 🎶",
        "Explore like a royal 👑", "Hike Arthur's Seat! 🥾", "Cozy pub nights ahead 🍲", "Wander more, worry less", "Castle count: soon to be many!"],
      act: ["price out flights", "pick your travel dates", "save $20 for Scotland", "make a Scotland Pinterest board", "look up the Isle of Skye", "pick 3 castles to visit", "research Edinburgh stays", "plan a Highlands route", "check your passport date", "watch a Scotland travel vlog", "start a trip fund", "map out a 10-day trip"],
      noun: ["Scotland", "the Highlands", "your castle trip", "Edinburgh", "the Isle of Skye"],
      feel: ["sipping tea in a castle", "hiking misty hills", "a real-life fairytale", "wandering Edinburgh", "windswept & happy"],
      e: ["🏰", "⛰️", "✈️", "☔", "🌄"]
    },
    running_shoe: {
      lines: ["Every mile counts! 👟", "10:00 → 9:59 💨", "Run like the wind!", "Lace up, let's go!", "Speed is built slowly 🐢→🐇",
        "Intervals are your friend ⏱️", "Breathe, stride, repeat", "Your legs are stronger than you think", "Fast feet, happy heart 💙", "Chase the clock! ⏱️",
        "Warm up first! 🔥", "Hydrate like a champ 💧", "Short strides, quick feet 👟", "Strong lungs, strong you", "One more lap!",
        "Sub-10 is SO close", "Today's run > no run", "Tempo Tuesday? 😉", "Run the mile you have today", "Speedy Sneha incoming 💨"],
      act: ["do 4 sprint intervals", "time one mile today", "go for an easy jog", "stretch your calves", "try a tempo run", "do 10 minutes of strides", "run 1 mile hard", "lay out running clothes", "do a hill repeat", "log today's run", "foam roll your legs", "run a little faster than last time"],
      noun: ["a 10-minute mile", "sub-10 pace", "your fastest mile", "that mile PR", "the 9:59 mile"],
      feel: ["flying down the track", "breezy & fast", "lighter on your feet", "zooming past 10:00", "proud & out of breath"],
      e: ["👟", "💨", "⏱️", "🏃‍♀️", "🔥"]
    },
    money_bag: {
      lines: ["Every dollar counts 💰", "Pay yourself first!", "Small saves = big wins", "Future you says thanks!", "Skip one splurge today 😉",
        "Savings grow like coconuts 🥥", "Budget = freedom", "Watch it stack up 📚💵", "Automate it & forget it", "A penny saved… you know 😄",
        "Emergency fund = peace of mind", "Cook at home tonight? 🍳", "Your goal is closer than you think", "Money loves a plan", "Rich in habits 💙",
        "Check that balance grow!", "No-spend day challenge? 🙅‍♀️", "Saving is self-care", "Treat yourself… to savings 😏", "Ka-ching! 💰"],
      act: ["move $25 to savings", "set up an auto-transfer", "check your budget", "cancel one subscription", "pack lunch tomorrow", "do a no-spend day", "round up today's purchases", "review last month's spending", "name your savings account", "sell something you don't use", "skip one takeout order", "update your savings tracker"],
      noun: ["your savings goal", "that $X", "your money bag", "your safety net", "your savings jar"],
      feel: ["calm about money", "financially free", "secure & stress-free", "proud of your balance", "ready for anything"],
      e: ["💰", "💵", "🐷", "📈", "✨"]
    },
    scroll: {
      lines: ["One page at a time ✍️", "Your story matters!", "Messy drafts are allowed", "300 words today?", "The world needs your book 📖",
        "Write badly, edit later", "Your characters miss you!", "Plot twist: you finish it 😉", "Butt in chair, hands on keys", "Chapter by chapter 📜",
        "Every author started with a draft", "Don't edit, just write!", "Your voice is unique ✨", "Words become worlds 🌍", "Ink & imagination 🖋️",
        "What happens next? 👀", "A draft is a gift to future you", "Tiny words, big story", "Show up for your story", "The end is near (literally!) 📜"],
      act: ["write 300 words", "write for 15 minutes", "outline your next chapter", "write one scene", "reread your last page", "name a new character", "write the scene you're scared of", "do a 10-minute sprint", "jot down a plot idea", "finish one paragraph", "write before checking your phone", "set a word count goal"],
      noun: ["your novel", "that first draft", "your book", "your story", "the final chapter"],
      feel: ["typing THE END", "a real author", "holding your draft", "proud of every page", "in love with your story"],
      e: ["✍️", "📜", "📖", "🖋️", "✨"]
    },
    handshake: {
      lines: ["Say hi to someone new 🤝", "Coffee chat this week?", "Your network is your net worth", "Stay curious!", "Connections open doors 🚪",
        "Who inspires you? Reach out!", "Every friend was once a stranger", "Ask great questions 💬", "Be the one who says hi", "One message can change everything",
        "Curiosity is your superpower", "Meetups are magic ✨", "Share your story!", "Give before you ask 💙", "Networking = making friends",
        "LinkedIn says hello 👋", "Who's doing cool stuff? Ask them!", "Be brave, hit send!", "New people, new ideas", "Expand your circle ⭕"],
      act: ["message one new person", "go to a local meetup", "comment on someone's post", "ask for a coffee chat", "update your LinkedIn", "follow up with an old contact", "join a community group", "write a friendly intro note", "attend a virtual event", "introduce two friends", "share something you learned", "say yes to an invite"],
      noun: ["a new connection", "your outside network", "a coffee chat", "a new mentor", "your circle"],
      feel: ["connected & inspired", "full of new ideas", "seen & supported", "excited by new people", "part of something bigger"],
      e: ["🤝", "☕", "💬", "👋", "🌍"]
    },
    mobile_phone: {
      lines: ["Pitch it with confidence 📱", "Your idea is worth sharing!", "Practice makes pitch-perfect", "Dream big, demo bigger!", "Founders start somewhere 🚀",
        "Who needs this app? Tell them!", "Your app could help millions", "Tell the story, not the features", "Problem → solution → wow", "Slides can be simple ✨",
        "Confidence is a skill 💪", "Practice in the mirror 🪞", "Your passion is contagious", "Pitch, learn, repeat", "Every 'no' gets you closer",
        "Know your why 💙", "The best pitch is honest", "30 seconds to wow", "Believe in your idea!", "App store, here we come 📲"],
      act: ["write your 30-sec pitch", "make 3 pitch slides", "practice out loud once", "list who you could pitch to", "sketch your app screens", "write your 'why'", "record a pitch video", "ask a friend for feedback", "define the problem in one line", "book a pitch slot", "polish your demo", "time your pitch"],
      noun: ["your goal app", "the pitch", "your big idea", "the app demo", "your startup dream"],
      feel: ["nailing the pitch", "the room loving your idea", "a confident founder", "proud of your demo", "launching something real"],
      e: ["📱", "🚀", "💡", "🎤", "✨"]
    },
    books: {
      lines: ["20 books, you got this 📚", "Just one more chapter…", "Readers are leaders!", "What are we reading next?", "Books are tiny vacations 🏝️",
        "Read before bed tonight? 🌙", "A chapter a day!", "Audiobooks count too 🎧", "Your TBR pile misses you", "Get lost in a good book",
        "Reading is a superpower 🦸‍♀️", "Library card = treasure 🗝️", "Swap scrolling for reading?", "New worlds await 🌍", "Cozy reading nook time ☕",
        "Every page makes you wiser", "Book club? 👀", "Finish what you started 😉", "Bookmark it & come back", "Book #20 will feel amazing!"],
      act: ["read 10 pages", "pick your next book", "read for 20 minutes", "start an audiobook", "visit the library", "log your last book", "read before bed", "swap 15 min of scrolling for reading", "write a 1-line review", "add 3 books to your list", "finish your current chapter", "carry a book today"],
      noun: ["20 books", "your reading goal", "book #20", "your reading list", "your next great read"],
      feel: ["curled up with a book", "smarter every chapter", "inspired by stories", "proud of your bookshelf", "lost in a good story"],
      e: ["📚", "📖", "🎧", "☕", "🌙"]
    },
    balance_scale: {
      lines: ["Progress, not perfection ⚖️", "Drink your water! 💧", "Small habits, big change", "Be kind to your body 💙", "Eat the rainbow 🌈",
        "Sleep is a superpower 😴", "Veggies first! 🥦", "Move a little every day", "You're worth taking care of", "Consistency beats intensity",
        "Celebrate non-scale wins!", "Protein is your pal 🍳", "Walk after dinner? 🚶‍♀️", "Listen to your body", "Healthy & happy 💚",
        "Fuel, don't restrict", "One good meal at a time", "Feel good from the inside out", "You're glowing already ✨", "Slow progress is still progress"],
      act: ["drink 8 glasses of water", "take a 20-min walk", "add veggies to lunch", "meal-prep for tomorrow", "sleep 8 hours tonight", "log today's meals", "swap soda for sparkling water", "eat a protein breakfast", "take the stairs", "check in with your body", "plan healthy snacks", "stretch for 10 minutes"],
      noun: ["your goal weight", "your health goal", "a healthier you", "your best body", "feeling strong"],
      feel: ["energized & strong", "comfy in your skin", "light & healthy", "proud of your habits", "glowing with health"],
      e: ["⚖️", "💧", "🥦", "💚", "🌈"]
    },
    crayon: {
      lines: ["Doodle time! 🖍️", "Mini Doodz incoming!", "Create something cute today", "Art is never wasted", "Your doodles make people smile 😊",
        "Color outside the lines!", "Tiny drawings, big joy", "Make it cute, make it you", "Sketch first, perfect later", "Your style is special ✨",
        "Share your doodz with the world!", "One doodle a day 🎨", "Cute is a superpower 💖", "Draw what makes you happy", "Little characters, big hearts",
        "Mini Doodz fan club 🙋‍♀️", "Post a doodle today!", "Silly doodles welcome 😜", "Art feeds the soul", "Doodle like no one's watching"],
      act: ["draw one Mini Doodz", "sketch for 10 minutes", "post a doodle", "design a page header", "pick a color palette", "draw a new character", "write the page's about me", "scan 3 doodles", "set up the Mini Doodz page", "doodle on your break", "doodle your mood", "share a doodle with a friend"],
      noun: ["Mini Doodz", "your doodle page", "the Doodz gallery", "your cute creations", "your art page"],
      feel: ["sharing your art proudly", "surrounded by cute doodz", "a happy little artist", "full of color", "making people smile"],
      e: ["🖍️", "🎨", "💖", "✏️", "🌈"]
    },
    fire: {
      lines: ["Hit post! 🔥", "500K, here we come!", "Be bold, be you", "One video can change it all", "The algorithm loves consistency",
        "Hook them in 3 seconds ⚡", "Trends + you = 🔥", "Your vibe is magnetic", "Post, learn, repeat", "Go viral, stay humble 😎",
        "Authentic > perfect", "What made you laugh today? Film it!", "Your story deserves views", "Don't overthink, just post", "Batch film this weekend? 🎥",
        "Engagement is a conversation 💬", "Comment back to your fans!", "Viral energy only ⚡", "Lights, camera, Sneha! 🎬", "Main character energy ✨"],
      act: ["post one TikTok", "film 3 short clips", "try a trending sound", "write 5 video hooks", "reply to comments", "study a viral video", "batch-film this weekend", "post at peak hours", "make a part 2", "collab with a creator", "edit a fun clip", "share a behind-the-scenes"],
      noun: ["500K views", "going viral", "your TikTok", "your big moment", "your audience"],
      feel: ["watching views roll in", "famous on FYPs", "unstoppable online", "buzzing with notifications", "main-character energy"],
      e: ["🔥", "🎬", "📱", "⚡", "🎥"]
    },
    ballet_shoes: {
      lines: ["Stretch a little every day 🩰", "Flexibility takes patience", "Breathe into it…", "Splits soon!", "Slow & steady stretches",
        "Your hips will thank you", "Warm muscles stretch better 🔥", "Never force it, just flow", "An inch closer each week", "Graceful like a dancer 💃",
        "Stretch while watching TV? 📺", "Flexibility is freedom", "Exhale & sink deeper", "Hamstrings, we love you 😅", "Ballerina mode 🩰",
        "Consistency > intensity", "Your body is learning", "Yoga flow tonight? 🧘‍♀️", "Feel the stretch, not the pain", "Split happens 😜"],
      act: ["stretch for 10 minutes", "hold a lunge for 60s", "do a hip opener flow", "stretch while watching TV", "warm up then stretch", "try a yoga class", "measure your split gap", "do pigeon pose", "stretch your hamstrings", "follow a splits video", "stretch after your run", "breathe through a deep stretch"],
      noun: ["the splits", "your full split", "flexibility", "a perfect split", "your split goal"],
      feel: ["graceful & bendy", "flat on the floor", "a flexible dancer", "light & limber", "proud of every inch"],
      e: ["🩰", "🧘‍♀️", "💃", "🤸‍♀️", "✨"]
    },
    light_bulb: {
      lines: ["Your ideas are worth protecting 💡", "Patent pending… soon!", "Write that idea down!", "Brilliant mind alert!", "Inventors change the world 🌍",
        "Document everything 📝", "Your work is original ✨", "Big ideas, bright future", "Talk to the patent team!", "Your brain is a lightbulb factory",
        "Innovation looks good on you", "Ideas are meant to be shared (& protected)", "Every invention started as a doodle", "Ding! Another idea 💡", "Keep a notebook handy",
        "Genius at work 🧠", "Protect your spark", "Novel + useful = patentable", "Proud inventor vibes", "Light up the world ✨"],
      act: ["write down your invention", "draft an invention disclosure", "talk to the patent team", "sketch a diagram", "list what makes it novel", "search existing patents", "set a patent meeting", "describe it in 3 sentences", "gather your notes", "ask a mentor for advice", "pick a filing date", "brainstorm 3 new ideas"],
      noun: ["your patent", "your invention", "that big idea", "your filing", "your name on a patent"],
      feel: ["a certified inventor", "proud of your idea", "recognized for your genius", "framing your patent", "lit up with ideas"],
      e: ["💡", "🧠", "📝", "✨", "🔬"]
    },
    glowing_star: {
      lines: ["You're doing amazing ⭐", "Show up & shine!", "Have a great work day!", "So proud of you!", "You make it look easy",
        "Teamwork makes the dream work", "Celebrate the small wins 🎉", "Coffee & focus ☕", "Inbox zero? Maybe 😄", "Your work matters",
        "Take a stretch break!", "Shine bright today ✨", "Lead with kindness", "You're a star at work ⭐", "Deep work mode 🎧",
        "Ask for what you need", "Boundaries are healthy 💙", "Log off on time tonight!", "Impact > hours", "Red, yellow, blue, green — go! 🌈"],
      act: ["pick your top 3 tasks", "block focus time", "celebrate a teammate", "take a real lunch break", "clear 10 emails", "write your weekly wins", "ask for feedback", "take a walking meeting", "log off on time", "update your work journal", "help someone on your team", "plan tomorrow tonight"],
      noun: ["work", "your career", "this week's goals", "your impact", "your next promotion"],
      feel: ["proud of your work", "a shining star", "balanced & focused", "recognized for your impact", "glowing at work"],
      e: ["⭐", "✨", "🌈", "💼", "🎉"]
    },
    chart_increasing: {
      lines: ["Invest in future you 📈", "Time in the market wins", "Compound magic ✨", "Stay the course!", "Up and to the right 📈",
        "Diversify, darling 💅", "Don't panic, stay invested", "Your money works while you sleep 😴", "Long-term thinking wins", "Index funds are cozy 🛋️",
        "Start small, start now", "Every dollar is a seed 🌱", "Rebalance & relax", "Wealth is built slowly", "Investor era 📊",
        "Max that 401(k)! 💪", "Dips are discounts 🛍️", "Patience pays dividends", "Grow, money, grow! 🌳", "Future millionaire vibes 💸"],
      act: ["invest $50 this week", "check your 401(k) match", "set up auto-invest", "read one investing article", "review your portfolio", "open a Roth IRA", "learn what an index fund is", "check your fees", "rebalance your accounts", "set a yearly invest goal", "talk to a financial advisor", "track your net worth"],
      noun: ["your investment goal", "that $X", "your portfolio", "compound interest", "your future wealth"],
      feel: ["watching it grow", "financially free", "a savvy investor", "calm & compounding", "proud of your portfolio"],
      e: ["📈", "💸", "🌱", "📊", "✨"]
    },
    lotion_bottle: {
      lines: ["Skincare is self-care 🧴", "SPF every day! ☀️", "Book that appointment!", "Glow mode on ✨", "Healthy skin, happy you",
        "Your skin deserves an expert", "Moisturize & shine 💧", "Hydrate inside & out", "Check those reviews!", "Take care of your glow",
        "Sunscreen is the best anti-aging", "Find a derm you trust", "Clean face, clear mind", "Little routines, big glow", "Pamper yourself 💆‍♀️",
        "Health first 💙", "Call during your lunch break?", "Night routine time 🌙", "Glow getter ✨", "Your future skin says thanks!"],
      act: ["search for dermatologists", "check your insurance list", "read derm reviews", "call to book a visit", "wear SPF today", "write down skin questions", "do your night routine", "ask a friend for a referral", "drink more water", "pick an appointment date", "moisturize tonight", "take skin progress pics"],
      noun: ["a dermatologist", "your derm appointment", "glowing skin", "your skin goal", "a great derm"],
      feel: ["glowing & healthy", "confident in your skin", "taken care of", "radiant ✨", "fresh-faced & happy"],
      e: ["🧴", "☀️", "💧", "✨", "💆‍♀️"]
    },
    framed_picture: {
      lines: ["Big canvas, big dreams 🖼️", "Let the colors flow 🎨", "3 ft × 2 ft of magic!", "Every stroke counts", "Glass + light = wow ✨",
        "Mistakes become texture", "Paint what you feel", "Your art belongs on a wall", "Sunlight through your painting 🌞", "Bold colors, bold you",
        "Gather your paints!", "Sketch it first ✏️", "Layer by layer 🖌️", "Your masterpiece awaits", "Art takes time & that's okay",
        "Picture it hanging up 🏡", "Play with color 🌈", "Create fearlessly", "Paint night? 🍷", "Gallery-ready vibes 🖼️"],
      act: ["buy glass paints", "sketch your design", "get a 3×2 ft glass panel", "pick a color palette", "paint for 30 minutes", "find inspiration online", "practice on a small piece", "outline the design", "set up your paint space", "paint one section", "test colors on scrap glass", "plan where it'll hang"],
      noun: ["your glass painting", "the big canvas", "your masterpiece", "your 3×2 piece", "your art wall"],
      feel: ["glowing in sunlight", "proud of your art", "a real artist", "lit up with color", "hanging it up proudly"],
      e: ["🖼️", "🎨", "🖌️", "🌈", "✨"]
    },
    glasses: {
      lines: ["See the future clearly 👓", "Book that eye exam!", "Clear eyes, full heart", "Healthy eyes, happy you", "Your eyes work hard 💙",
        "20/20 vision for 2027!", "Screens are tough on eyes", "Find a doc you love", "Blink, breathe, relax 😌", "Eye health is health",
        "New frames? 👀", "Check your insurance!", "Look away from the screen 👀", "Eye spy a goal!", "See your goals clearly",
        "Clarity is a gift", "Rest your eyes tonight", "Take care of your peepers", "Eyes on the prize 🏆", "A clear view ahead"],
      act: ["search for eye doctors", "check your vision insurance", "read eye doc reviews", "call to book an exam", "do the 20-20-20 rule", "write down vision questions", "ask coworkers for a referral", "pick an appointment day", "try on new frames", "take a screen break", "update your prescription", "set a reminder to call"],
      noun: ["a vision doctor", "your eye exam", "clear vision", "your eye doc", "healthy eyes"],
      feel: ["seeing crystal clear", "taken care of", "confident in new frames", "rested & refreshed", "seeing your goals clearly"],
      e: ["👓", "👀", "💙", "✨", "🏆"]
    },
    shopping_bags: {
      lines: ["Customer #1 is out there! 🛍️", "10 customers, let's go!", "Share your site today!", "Your work helps people!", "Every sale is a 'yes' to you 💙",
        "Ask for testimonials ⭐", "Tell everyone what you do!", "Word of mouth is magic", "Value first, sales follow", "Small business, big heart",
        "Your resume site changes lives", "Hustle with heart", "Make the offer!", "Ka-ching 🛍️", "Help one person, then ten",
        "Pricing is confidence 💪", "Follow up = more sales", "Post a success story!", "Entrepreneur energy ✨", "You're building something real"],
      act: ["share your website once", "DM a potential customer", "post a before/after", "ask for a testimonial", "follow up with a lead", "polish your pricing page", "offer a launch deal", "post in a job-seeker group", "add a contact form", "email 5 people", "write a success story", "improve one page"],
      noun: ["10 paying customers", "your resume website", "your first customer", "your business", "customer #10"],
      feel: ["a real business owner", "helping people land jobs", "proud of your sales", "earning from your work", "celebrating customer #10"],
      e: ["🛍️", "💼", "⭐", "💸", "🚀"]
    },
    airplane: {
      lines: ["Mabuhay! 🌴", "Island hopping soon ✈️", "Coron is calling! 🏝️", "Pack the sunscreen! ☀️", "Wedding vibes 💍",
        "Turquoise water dreams 🌊", "Mango shakes await 🥭", "Snorkel time! 🤿", "Max & you on an adventure 💙", "Lagoons & limestone cliffs",
        "Boat days ahead ⛵", "Halo-halo, anyone? 🍧", "Jet lag is worth it", "Sunsets in paradise 🌅", "Pack light, travel bright",
        "Passport ready? 🛂", "Beach hair, don't care", "Kayak through lagoons 🛶", "January can't come soon enough!", "Salamat for the memories! 💙"],
      act: ["check your passport", "make a packing list", "book the island tours", "pack reef-safe sunscreen", "confirm your flights", "plan the wedding outfit", "download offline maps", "exchange some pesos", "plan Coron day trips", "pack snorkel gear", "save travel docs offline", "count down the days"],
      noun: ["the Philippines", "Coron", "the wedding trip", "island hopping", "your beach days"],
      feel: ["floating in a lagoon", "sun-kissed & happy", "dancing at the wedding", "sipping mango shakes", "island-hopping with Max"],
      e: ["✈️", "🏝️", "🌊", "🌴", "☀️"]
    },
    flexed_biceps: {
      lines: ["Hold it… hold it… 💪", "Bodyweight = superpower", "Strong is beautiful", "Control beats momentum", "Lock out those elbows!",
        "Squeeze that core! ⏱️", "Every second counts", "Strength looks good on you", "Shake means it's working ✨", "Gravity who? 😎",
        "Consistency builds holds", "Protein = gains 🍗", "Breathe through the burn 🔥", "Your core is your powerhouse", "Upside down is the right side 🤸‍♀️",
        "Tuck now, straddle later", "Rest days count too 😴", "Grip it like you mean it", "You're defying gravity! 🚀", "L-sit loading… ⏳"],
      act: ["do a 30s L-sit", "practice a wall handstand", "hold a hollow body", "do scapula pull-ups", "train a tuck planche", "do a 60s plank", "hit your protein goal", "stretch your wrists", "hang from a bar for 45s", "film your hold for form", "do a 10-min core blast", "practice a crow pose"],
      noun: ["a calisthenics hold", "your L-sit", "a freestanding handstand", "your hold goal", "a rock-solid hold"],
      feel: ["strong & in control", "proud on camera", "powerful from the core", "light as air", "holding it like a pro"],
      e: ["💪", "🔥", "🤸‍♀️", "✨", "⏱️"]
    },
    house: {
      lines: ["New home, new chapter 🏡", "Dream it, then move it!", "Home is where you grow", "Keep saving for it!", "Picture your cozy corner 🛋️",
        "Declutter = lighter move", "Your dream home awaits", "Open houses are fun! 👀", "Room for all your plants 🪴", "Make a must-have list",
        "Fresh start energy ✨", "Boxes, tape, & big dreams 📦", "A home that fits you", "Cozy vibes incoming", "Home sweet (new) home",
        "Location, location, location!", "Big windows, big light 🌞", "Space to create 🎨", "Moving day will be magic", "Keys in hand soon 🔑"],
      act: ["browse listings", "make a must-have list", "declutter one drawer", "save for moving costs", "visit an open house", "check neighborhoods", "set a move-in budget", "talk to a realtor", "pin decor ideas", "donate stuff you don't need", "check your credit score", "plan a moving timeline"],
      noun: ["a new house", "your dream home", "moving day", "your next home", "your new place"],
      feel: ["unpacking in your new home", "cozy in your new space", "holding new keys", "home sweet home", "settled & happy"],
      e: ["🏡", "🔑", "📦", "🪴", "✨"]
    },
    robot: {
      lines: ["Beep boop! You got this 🤖", "Building my brain…", "Motivation loading… 100%!", "Let's build together!", "Code me some courage 💾",
        "Bugs are just features in disguise 🐛", "Ship it! 🚀", "Hello, world! 👋", "I run on encouragement ⚡", "Your goals, my mission",
        "Beep! Reminder: you're awesome", "01101000 01101001 = hi! 💙", "Prototype first, perfect later", "Debugging my dance moves 💃", "Robots love goal-getters",
        "Compiling motivation…", "Upgrade complete ✨", "Let's automate success 🤖", "Battery: fully charged ⚡", "Make me real, please! 🥺"],
      act: ["sketch the robot design", "write the first prompt", "build a tiny prototype", "list robot features", "pick a microcontroller", "write 20 lines of code", "test one feature", "name your robot", "design its personality", "make it say hello", "connect it to your goals", "demo it to a friend"],
      noun: ["your motivation robot", "your robot buddy", "the goal-bot", "your AI helper", "your robot"],
      feel: ["chatting with your robot", "a proud robot parent", "beep-boop happy", "building the future", "cheered on by your bot"],
      e: ["🤖", "⚡", "💾", "🚀", "✨"]
    },
    necktie: {
      lines: ["Shoot your shot! 👔", "Ask for that coffee chat", "Leaders love curious people", "Be brave, reach up!", "Senior folks were juniors once",
        "Your questions are valuable", "Show up prepared 📋", "Confidence is quiet power", "Ask for mentorship 💙", "Skip-level? Why not!",
        "They'll be glad you asked", "Learn from the best", "Your growth is worth it", "Big leaders, big lessons", "Be bold & curious",
        "Network up, glow up ✨", "Visibility matters", "Share your wins!", "Leadership starts with asking", "Level up! ⬆️"],
      act: ["pick a leader to reach out to", "draft a coffee chat note", "prep 3 great questions", "book a skip-level", "share a recent win", "ask your manager for an intro", "attend a leadership talk", "follow up with a thank-you", "find a mentor", "write your career goals", "speak up in a meeting", "send that message"],
      noun: ["a 3-level-up chat", "your mentor meeting", "that big coffee chat", "senior leadership", "your career growth"],
      feel: ["seen by senior leaders", "inspired by mentors", "on the fast track", "confident & connected", "leveling up"],
      e: ["👔", "☕", "⬆️", "💼", "✨"]
    },
    hourglass_done: {
      lines: ["Put the phone down 📵", "Go touch grass 🌿", "1.5 hours max!", "Look up, life's out here!", "Your time is precious ⏳",
        "Scroll less, live more", "Notifications can wait", "Real life is HD 🌅", "Phone in another room?", "Boredom sparks creativity",
        "Read instead of scroll 📚", "Your eyes say thanks 👀", "Be present 💙", "App limits are your friend", "Unplug & recharge 🔋",
        "What would you do with 2 extra hours?", "Grayscale mode = less scroll", "Doomscroll? No thanks", "Time well spent ⏳", "Live in the moment ✨"],
      act: ["set app time limits", "charge your phone outside the bedroom", "turn on grayscale", "take a phone-free walk", "check your screen time", "delete one app", "turn off notifications", "read instead of scrolling", "have a phone-free dinner", "use Focus mode", "leave your phone home once", "do a digital detox hour"],
      noun: ["1.5 hours a day", "your screen time goal", "less scrolling", "a phone-free life", "more real life"],
      feel: ["present & peaceful", "free from the scroll", "more time for joy", "calm & focused", "living in the moment"],
      e: ["⏳", "📵", "🌿", "🔋", "✨"]
    },
    sports_medal: {
      lines: ["10K, let's do it! 🏅", "Finish lines feel amazing", "Train smart, run strong", "Medal-ready!", "6.2 miles of pure grit",
        "Sign up for a race!", "Long run Sunday? 🏃‍♀️", "Pace yourself, then fly", "Every run builds endurance", "Crowd cheers await 📣",
        "Race day outfit? 👀", "Hydrate & fuel!", "Mile by mile 🛣️", "The medal is waiting for you", "Endurance is built slowly",
        "Cross that finish line! 🏁", "Run with joy 💙", "Your legs can do it", "Strong mind, strong miles", "Bling incoming 🏅"],
      act: ["sign up for a 10K", "do a long run", "follow a training plan", "run 3 miles today", "buy new running socks", "plan race-day fuel", "add 1 mile to your long run", "run with a friend", "practice your race pace", "rest & recover today", "map a 10K route", "do a cross-training day"],
      noun: ["a 10K", "the finish line", "your race medal", "6.2 miles", "race day"],
      feel: ["crossing the finish line", "wearing your medal", "proud & sweaty", "strong for 6.2 miles", "cheered on by the crowd"],
      e: ["🏅", "🏁", "🏃‍♀️", "📣", "💪"]
    }
  };

  // {A} = action, {a} = action lowercase, {N}/{n} = name for the goal, {f} = payoff, {e} = emoji
  var T_ACT = ["Tiny step: {a} {e}", "What if you {a} today?", "{A}. Future you says thanks! {e}", "Psst… {a} 👀", "Reminder: {a} {e}",
    "5-minute win: {a}!", "Quick quest: {a} 🗺️", "{A}? I believe in you!", "Today's mission: {a}", "Could you {a} right now? {e}",
    "Bingo idea: {a} 🎯", "Easy one: {a} 💙"];
  var T_NOUN = ["{N} is getting closer {e}", "I believe in you & {n}!", "You + {n} = 💙", "{N}, here we come! {e}", "Every day closer to {n}",
    "{N} won't know what hit it 😎", "Dreaming about {n} {e}"];
  var T_FEEL = ["Imagine: {f} {e}", "Picture it… {f} ✨", "Soon: {f} 💙", "2027 you: {f} {e}"];

  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function fill(tpl, k, i, x) {
    return tpl.replace(/\{A\}/g, cap(x)).replace(/\{a\}/g, x).replace(/\{N\}/g, cap(x)).replace(/\{n\}/g, x).replace(/\{f\}/g, x)
              .replace(/\{e\}/g, k.e[i % k.e.length]);
  }
  function build(k) {
    var out = k.lines.slice(), i = 0;
    k.act.forEach(function (x) { T_ACT.forEach(function (t) { out.push(fill(t, k, i++, x)); }); });
    k.noun.forEach(function (x) { T_NOUN.forEach(function (t) { out.push(fill(t, k, i++, x)); }); });
    k.feel.forEach(function (x) { T_FEEL.forEach(function (t) { out.push(fill(t, k, i++, x)); }); });
    return out;
  }

  var BANK = {}, total = 0;
  for (var key in KIT) { BANK[key] = build(KIT[key]); total += BANK[key].length; }
  window.BINGO_SAY = BANK;
  window.BINGO_SAY_TOTAL = total;
})();
