/* A. Bettany Global — shared comedy data + innuendo engine.
   Exposes window.ABG. Every direction reads this; none of them edit it. */
window.ABG = (function () {
  "use strict";

  var brand = {
    name: "A. Bettany Global",
    year: "2026",
    pivot: "Operation Sex Sells",
    taglines: [
      "Artificial intelligence. Genuine desperation.",
      "The machines took the thinking. We kept the thighs.",
      "Sex sells. Nothing else does.",
      "Now 100% human. We can only apologise."
    ],
    manifesto: [
      "For twenty years we sold thinking.",
      "Then thinking became free.",
      "So we asked what we have that a server in a shed off the A500 does not.",
      "The answer was bodies. Mostly over forty. Mostly lukewarm. But ours.",
      "AI can write the strategy. It cannot wear the roll-neck."
    ],
    agent: {
      name: "Agentic Come-merce™",
      model: "Large Longing Model",
      strap: "It goes all the way to checkout so you don’t have to.",
      placeholder: "Type anything. It will be made filthy.",
      prompts: ["brand strategy", "our Q4 budget", "a new logo", "synergy", "can you do it cheaper", "the Christmas party"]
    }
  };

  /* order matters: the two risers first, Pete last */
  var team = [
    {
      id: "riccardo", bloke: true, partner: "emma", name: "Riccardo Leech", short: "Rich", img: "img/riccardo.jpg", alt: "img/riccardo-wine.jpg",
      role: "Chief Disruption Officer", was: "Liked wine. That was the whole CV.", arche: "Golden Balls", riser: true,
      tag: "Move fast and smoulder.",
      lines: [
        "Rich doesn’t pitch. He decants. Gives the client twenty minutes to breathe, then goes in nose first.",
        "Aaron calls him ‘Golden Balls’. In meetings, in front of clients, and once in a eulogy. Rich has stopped correcting him and had them insured.",
        "He promised the board he’d disrupt the market from behind. Nobody asked a follow-up question, and the market hasn’t sat down since.",
        "Rich is Aaron’s great hope to save the business. He’s in Aaron’s will, Aaron’s succession plan and the Q4 forecast, where he is the only line still going up.",
        "He calls it penetration pricing. Katrina calls it giving it away. Both are correct, and he’s doing it by candlelight.",
        "Rich wants to make a name for himself. He’s gone back to ‘Riccardo’ and had it put on an office door in gold. Nobody is sure whose door it was.",
        "Rich and James are very close. Their desks are four feet apart and neither of them will move.",
        "Asked for his five-year plan, he swirled a glass for ninety seconds and said ‘full-bodied, with a long finish’. Aaron promoted him on the spot.",
        "Rich calls it disruption. He goes in hard, breaks something expensive and is gone before anyone wakes up. The clients keep asking for him by name."
      ],
      tpl: [
        "Rich heard “{q}” and loosened the roll-neck by one fold. That is the most he has ever loosened it for a client.",
        "He’d like to take “{q}” somewhere quiet, let it breathe, and disrupt it twice before the cheese course.",
        "Rich wants to disrupt “{q}” from the inside, quickly, while Aaron watches proudly and James pretends not to."
      ],
      steps: ["Swirling “{q}” for ninety seconds", "Adjusting roll-neck to Setting 3"],
      frag: { name: "DISRUPT", kind: "pour Homme", notes: ["Malbec, uncorked in a meeting", "Golden balls, lightly oaked", "Somebody else’s parking space"] },
      bio: { prompt: "Looking for", answer: "A market I can enter quickly and leave changed." },
      phone: { number: "0898 DISRUPT", pitch: "“I’ll tell you what I’m wearing. It’s a roll-neck. It’s always a roll-neck.”" },
      sticker: { was: "£1,400 a day", now: "£6.50", note: "New in. Opened. Still breathing." },
      sign: "LIVE DISRUPTION",
      replacedBy: "Cannot be automated. The model refuses to wear the roll-neck."
    },
    {
      id: "emma", partner: "riccardo", name: "Emma Leech", short: "Emma", img: "img/emma.jpg",
      role: "Director of Executive Presence", was: "It isn’t on LinkedIn.", arche: "Just Helping Out", riser: true,
      tag: "Leave it with me.",
      lines: [
        "Emma brought biscuits to the board meeting. Lovely touch. The board has since voted four times and can’t say what for.",
        "She offered to take the minutes. The minutes now say things nobody remembers agreeing to. Everyone has signed them.",
        "Emma remembers every birthday in the building, every child’s name, and every date Aaron said he was at the dentist.",
        "Rich fronts the pitch. Emma holds his coat. The contract is always in the coat.",
        "She asked Lisa, very nicely, where the spare keys were kept. Lisa told her. Lisa has not slept properly since.",
        "Emma has never asked for a promotion. Her job title has changed five times. HR can’t find the paperwork and has stopped looking.",
        "She’s ever so helpful. She helped James with his diary, Katrina with the banking log-in and Aaron out of his own office.",
        "Emma teaches executive presence. Three directors have had the one-to-one. None of them will say what was covered, and all of them now stand up when she comes in."
      ],
      tpl: [
        "Emma said “{q}” sounded lovely and made everyone a tea. By the time it had brewed, it was hers.",
        "“{Q}”? She’s already had a quick word with someone about that. She didn’t say who. They’ve cleared their desk.",
        "Emma will just pop “{q}” in her bag for safe keeping. Three things have gone in that bag this year. One was Sam’s parking space."
      ],
      steps: ["Emma has made everyone a tea", "Leaving “{q}” with Emma. Do not ask again"],
      frag: { name: "INCIDENTALLY", kind: "Eau de Parfum", notes: ["Fresh linen", "A door closing softly", "Three board members, in her handbag"] },
      bio: { prompt: "I’m weirdly attracted to", answer: "People who say ‘I probably shouldn’t tell you this’." },
      phone: { number: "0898 GO-ON", pitch: "“Go on. I’m listening. Take your time.” Forty minutes later you’ve signed something." },
      sticker: { was: "£1,250 a day", now: "£7.00", note: "Premium range. Holds its value. Holds yours too." },
      sign: "THE BACK ROOM · KNOCK TWICE",
      replacedBy: "Cannot be automated. The model tried. It now reports to her."
    },
    {
      id: "aaron", bloke: true, partner: "lisa", name: "Aaron Bettany", short: "Aaron", img: "img/aaron.jpg",
      role: "Founder, CEO & The Boss (ask Lisa)", was: "Founder & CEO", arche: "The Boss",
      tag: "Who else has seen this?",
      lines: [
        "Aaron has a vision. It’s long, it’s hard to get your head around, and he presents it to the whole company every Monday whether they’ve asked or not.",
        "Aaron still talks about 2014: three awards, a page in the Sentinel and a party that went on till Tuesday. He polishes the trophies most nights, alone, with the door locked.",
        "The Q4 forecast is down. Aaron says it happens to every founder eventually, it’s nothing to be ashamed of, and could everyone please stop looking at it.",
        "He owns three fog machines and one growth strategy. Only the fog machines have ever got anyone wet.",
        "Aaron has moved his desk so his back is to the wall and he can see James at all times. He says it’s feng shui. Angelique says it isn’t.",
        "He locks his laptop when he goes for a wee. Recently he has started taking it with him.",
        "He gave Rich the corner office next to his own. Aaron says the light is better for Rich’s skin.",
        "Aaron has read the articles of association four times this month. He has highlighted the word ‘removal’. James has asked to borrow the highlighter.",
        "Aaron still likes to open every pitch himself. These days he needs Rich to help him get it up on the screen."
      ],
      tpl: [
        "Aaron heard “{q}” and turned the fog machine to its highest setting, which is labelled ‘Throb’.",
        "Aaron loves “{q}”. Great idea. Whose was it. No reason. He’s just writing down whose it was.",
        "Aaron has put “{q}” in the Q4 forecast. It is now the only thing in there that’s still up. He has asked Rich to keep a hand on it."
      ],
      steps: ["Aaron is checking if the forecast is up yet", "Aaron is checking who was cc’d"],
      frag: { name: "FOUNDER", kind: "Intense", notes: ["Fog fluid", "Brasso, for the 2014 trophies", "A personal guarantee on the office lease"] },
      bio: { prompt: "A random fact I love", answer: "A founder can only be removed by a 75% vote. I checked." },
      phone: { number: "0898 VISION", pitch: "“Let me tell you about 2027. Slowly. …Who else is on this line?” Calls cost £1.50 a minute." },
      sticker: { was: "£2,000 a day", now: "£3.00", note: "Award-winning (2014). Nervous near other products." },
      sign: "VISIONS UPSTAIRS",
      replacedBy: "A fog machine on a timer. James has offered to install it."
    },
    {
      id: "lisa", partner: "aaron", name: "Lisa Bettany", short: "Lisa", img: "img/lisa.jpg",
      role: "COO. The actual boss.", was: "COO & Damage Control", arche: "The Power",
      tag: "No.",
      lines: [
        "Lisa runs a tight operation. Aaron has asked her to loosen it. She declined in writing twice, and once just by looking.",
        "Aaron is the front. Lisa is what’s behind the front, and she has had about enough of holding it up.",
        "Lisa says ‘no’ the way other people say ‘harder’: clearly, repeatedly, and to her husband.",
        "She’s on top of everything. Operations, people, the fog machine. Nobody else has been on top of anything since 2023.",
        "Lisa lets Aaron think he’s in charge. It’s the kindest thing anyone does in this building, and she does it nightly.",
        "She’s had her hands on everybody’s package this year. Redundancy packages. She does them firmly and without eye contact.",
        "Lisa does the performance reviews. Yours lasted four minutes. She says that’s about average and you’re not to take it personally."
      ],
      tpl: [
        "Lisa has reviewed your request for “{q}”. It’s a no. You may ask again, slower, with three quotes from approved suppliers.",
        "“{Q}” has been added to the list of things Aaron is not allowed to touch.",
        "She’ll allow “{q}” once, with the lights on, and Aaron is to be told it was his idea."
      ],
      steps: ["Asking Aaron. Aaron is asking Lisa", "Lisa said no. Asking again, slower"],
      frag: { name: "NON.", kind: "by Lisa", notes: ["Cold tea", "The real signature", "The word no, aged in oak"] },
      bio: { prompt: "The way to win me over", answer: "Do what I said the first time." },
      phone: { number: "0898 NO-NO-NO", pitch: "“I’m going to tell you no. Then I’m going to tell you why. Get comfortable.”" },
      sticker: { was: "£1,600 a day", now: "NOT FOR SALE", note: "She peeled the sticker off herself." },
      sign: "STRICT OPERATIONS",
      replacedBy: "Nothing. We tried. The agent said yes to everything and we lost £90k by lunch."
    },
    {
      id: "neil", bloke: true, partner: "angelique", name: "Neil Taylor", short: "Neil", img: "img/neil.jpg",
      role: "Head of Strategy & Chief AI Evangelist", was: "Head of Strategy. Used to read books.", arche: "The Believer",
      tag: "We are so early.",
      lines: [
        "Neil built this website with AI and tells everyone within nine seconds of meeting them. He is telling you now. This sentence was his idea.",
        "Neil has ‘gone deep on agents’. He has fourteen subscriptions, no clients and a newsletter with eleven readers. Nine of them are Neil.",
        "He says AI gives him ten times the output. Ten times nothing has been measured carefully and it is still nothing.",
        "Neil asked a chatbot to write Angelique’s anniversary card. She asked her crystals what to do about it. Neither of them got a straight answer.",
        "Neil calls himself a ‘builder’. The last thing he built by hand was a flat-pack wardrobe, and it leans.",
        "He wears the same grey T-shirt every day to ‘reduce decisions’. Angelique has reduced a decision of her own. It’s the spare room.",
        "The prompt for this website was four thousand words. The first thousand were about Neil.",
        "Neil is fully AI-pilled. He swallowed it in San Francisco, with something else, and came back saying he’d seen the future and it was vibrating.",
        "He microdoses before every client meeting. It’s the only thing at this firm that gets smaller when it’s supposed to.",
        "Neil says the agents can go all night. He has twelve running under his desk. Angelique says that’s eleven more than she’s ever seen him manage.",
        "He’ll explain the singularity for ninety minutes without drawing breath. Nobody finishes. Several people leave their bodies.",
        "Neil doesn’t drink. At the offsite he took a ‘heroic dose’ and tried to merge with the Q3 forecast. They were found together in the hot tub.",
        "He follows Elon’s every word. He named his standing desk after a rocket. It also goes up without warning and comes down in pieces.",
        "Neil automated his own job in March and hasn’t told anyone. Clients prefer the agent. It listens. It finishes.",
        "Neil has twelve agents doing his job and one doing his marriage. Angelique says the agent is more present and has asked if it does weekends."
      ],
      tpl: [
        "Neil put “{q}” into four different models at once and watched. He says it’s research. He has been watching for six hours.",
        "He says “{q}” is exactly what he saw on the retreat in Marin, except this time it has a pricing page.",
        "Neil wants to take “{q}” to San Francisco, give it a tab of something and see if it scales."
      ],
      steps: ["Neil is prompting. Neil is prompting harder", "Microdosing “{q}”"],
      frag: { name: "SINGULARITY", kind: "Eau de San Francisco", notes: ["Oat flat white", "A microdose, before the 9am", "The inside of a driverless taxi"] },
      bio: { prompt: "Typical Sunday", answer: "Cold plunge. Mushrooms. A four-hour podcast about rockets." },
      phone: { number: "0898 AGI-SOON", pitch: "“Don’t hang up. It’s two years away. It’s always two years away. Stay with me.”" },
      sticker: { was: "£1,500 a day", now: "£4.99", note: "Contains mushrooms. May cause founder mode." },
      sign: "LIVE AGENTS · ALL NIGHT",
      replacedBy: "Already has been. By his own agent, in March. He hasn’t noticed."
    },
    {
      id: "angelique", partner: "neil", name: "Angelique Taylor", short: "Angelique", img: "img/angelique.jpg",
      role: "Chief Vibes Officer", was: "Director of Culture & Wellness", arche: "The Mystic",
      tag: "Your energy is deliciously blocked.",
      lines: [
        "Angelique runs the breathwork session. Forty people, lights off, breathing heavily on a Teams call. The recording is available on request. Nobody has requested it.",
        "She’ll open your chakras one at a time, starting at the bottom. Most of the board tap out by the second.",
        "She says the company’s energy is blocked and she can release it by hand. She means reiki. She has stopped clarifying.",
        "Her wellness retreat promises a deep release. Katrina confirms that what gets released is £4,000 a head.",
        "Angelique can tell when you’re holding tension in your lower quarter. It’s Q4. It’s always Q4.",
        "She replaced the staff survey with a hands-on aura check. Engagement is up. So are complaints. So, she tells us, is Neil’s kundalini. We did not ask.",
        "Angelique checks the vibe in every room. If it’s stiff, she loosens it. If it’s flat, she lifts it. If it’s Neil, she opens a window."
      ],
      tpl: [
        "Angelique senses that “{q}” is holding a lot of tension. Lie back, breathe out, and let her work it loose.",
        "She has left “{q}” under the full moon with a rose quartz. By morning it will be moist with intention.",
        "“{Q}” is in retrograde. So is everyone’s bonus. Breathe through it."
      ],
      steps: ["Opening chakras, bottom first", "Charging “{q}” under a full moon"],
      frag: { name: "CHAKRA No. 7", kind: "Extrait", notes: ["Palo santo", "Forty people breathing on Teams", "A £4,000 release"] },
      bio: { prompt: "I’ll delete this app when", answer: "Mercury leaves retrograde." },
      phone: { number: "0898 AURA", pitch: "“Breathe in. Now tell me what your budget is wearing.”" },
      sticker: { was: "£6,500 a workshop", now: "£2.75", note: "Contains crystals. May contain nuts." },
      sign: "DEEP RELEASE · WALK-INS WELCOME",
      replacedBy: "A meditation app with the free trial expired."
    },
    {
      id: "hayley", partner: "pete", name: "Hayley Nicholls", short: "Hayley", img: "img/hayley.jpg",
      role: "Head of Client Experience (until 9pm)", was: "Head of Client Experience", arche: "The Professional",
      tag: "I’m only having the one.",
      lines: [
        "Hayley is the most sensible person in the firm until the first glass. After that she goes straight to eleven and takes the client with her.",
        "She has never once remembered a Christmas party. She has been thanked for four of them by people she couldn’t place.",
        "One drink: Head of Client Experience. Two drinks: the client is having an experience. Three: so is the table next door.",
        "Every January she asks what happened. Every January nobody will look at her.",
        "Sober Hayley is firm, patient and always finishes on time. Prosecco Hayley has never finished before 4am and has never done it quietly.",
        "She puts out fires all day. At 9pm she starts them. She would like both sentences struck from a record she can’t remember making.",
        "She’s married to Pete and is still the one HR worries about in December.",
        "Hayley’s client experience is excellent until nine o’clock. After nine it’s unforgettable, to everybody except Hayley."
      ],
      tpl: [
        "Hayley has reviewed “{q}” sensibly and will reply by Friday. Ask her again after one prosecco and she’ll do it on the table.",
        "“{Q}” is exactly what she shouted from the roof of a taxi last December. She doesn’t remember. The driver does.",
        "She can do “{q}” by Friday, sober and fully documented. Or tonight, at eleven, with no record at all."
      ],
      steps: ["Asking Hayley, sober", "Pouring Hayley one prosecco. Standing back"],
      frag: { name: "JUST THE ONE", kind: "Eau de Prosecco", notes: ["Sensible shoes", "The first glass", "No memory of the base notes"] },
      bio: { prompt: "Two truths and a lie", answer: "I’m only having one. I’ll be home by ten. I remember last year." },
      phone: { number: "0898 GOES-TO-11", pitch: "“Before 9pm this is a client helpline. After 9pm we can’t be held responsible, and neither can she.”" },
      sticker: { was: "£1,300 a day", now: "£5.25", note: "Store upright. Do not add alcohol." },
      sign: "CLIENT SERVICES · AFTER 9PM, STAND BACK",
      replacedBy: "A chatbot that is sensible at all hours. Clients say it’s not the same."
    },
    {
      id: "james", bloke: true, partner: "sam", name: "James Leech", short: "James", img: "img/james.jpg",
      role: "Senior Partnerships & Artisanal Handshakes", was: "Next in line, he tells people", arche: "The Successor",
      tag: "Let’s circle back.",
      lines: [
        "James has the firmest grip in partnerships. He holds on a little too long, looks you in the eye and asks if you’ve got the bandwidth.",
        "James touches base with every client before nine. Some of them twice. He calls it account management. HR has asked him to call it something else.",
        "He never goes for the low-hanging fruit. He says he likes a stretch. He says it while looking up at Aaron’s office.",
        "James likes a deep dive on every account. He goes in at the top, works his way down slowly, and doesn’t come up until he’s found the margin.",
        "In every pitch James offers to ‘drill down’. No client has ever asked him to. He does it anyway, slide by slide, with the lights off.",
        "He has measured Aaron’s office. He says he was just curious about the carpet. He has also chosen a new carpet.",
        "James has a five-year plan to be CEO. It’s confidential. It’s on the fridge.",
        "He asks after Aaron’s health every morning. In some detail. He writes it all down in a folder marked ‘Succession’.",
        "James practises his first speech as CEO in the car. It thanks Aaron warmly for laying the groundwork. It is entirely in the past tense.",
        "Other men have golf. James has succession planning: a forty-slide deck called ‘Day One’ and Aaron’s parking space as his lock screen.",
        "James introduces her as ‘my partner, Sam’ and then leaves a pause. Three clients now send Christmas cards to ‘James and his husband’. He has corrected none of them. One is a seven-figure account.",
        "He’s been doing it by hand for thirty years and doesn’t see why a machine should take over now. Taking over, he says, is a job for a human. He has one in mind.",
        "James likes to get into bed with a client early, align on deliverables and stay for the full engagement. He leaves a slide deck on the pillow."
      ],
      tpl: [
        "James would like to circle back on “{q}”. Then circle it again, slowly, and touch base with it properly before close of play.",
        "James would like to shake on “{q}”. Clear your afternoon. While he’s got your hand he’ll ask, quietly, how you’d feel about a change at the top.",
        "“{Q}”? Low-hanging fruit, says James. He’ll pick it personally, in the new financial year, from the bigger office."
      ],
      steps: ["James is touching base. Firmly", "James is trying Aaron’s chair for size"],
      frag: { name: "SYNERGY", kind: "Vintage 1987", notes: ["Three martinis", "Low-hanging fruit", "Aaron’s chair, still warm"] },
      bio: { prompt: "My love language", answer: "Touching base. Circling back. Taking it offline." },
      phone: { number: "0898 TOUCH-BASE", pitch: "“Let’s touch base. No, stay on the line, I want to circle back. Slowly. Have you got the bandwidth?”" },
      sticker: { was: "£1,350 a day", now: "£1.99", note: "Vintage. Firm grip. Eyeing the top shelf. Nectar Price with card: collect the whole board and the company is yours.", nectar: { price: "£1.49" } },
      sign: "TOUCHING BASE · DEEP DIVES DAILY",
      replacedBy: "A DocuSign link. It doesn’t wink, and it has no designs on Aaron’s office."
    },
    {
      id: "sam", partner: "james", name: "Sam Leech", short: "Sam", img: "img/sam.jpg",
      role: "Chief Relevance Officer. Not going anywhere.", was: "Chief Relevance Liaison", arche: "The Survivor",
      tag: "Define ‘too far’.",
      lines: [
        "Sam will do whatever it takes to stay on top. She has read that sentence back and stands by it.",
        "She has held the same position for six years and will not be moved off it by anyone, least of all a couple with a ring light.",
        "Her best post is still ‘Come… to Stoke.’ Reach was huge. Arrivals were zero. She blames Aaron.",
        "Sam wants her husband in the big chair and has a nine-point plan to get him there. Seven of the points are legal. One involves the fog machine.",
        "She has started bringing Aaron coffee. Aaron has started having it tested.",
        "Ask Sam how far is too far for a promotion and you get a long silence, then ‘define far’. Then she asks who wants to know.",
        "James calls her ‘my partner, Sam’. Half the client list thinks Sam is a man called Samuel. She has met them all, in person, and still not cleared it up. It tests well with procurement.",
        "As Chief Relevance Officer, Sam keeps the firm on top of whatever’s hot. This quarter it’s her. She has put it in the board pack."
      ],
      tpl: [
        "Sam wrote fourteen captions for “{q}”. The best is ‘{Q}: we’ll take you all the way.’ Legal is coming up the stairs.",
        "Sam will get “{q}” to the top by Friday. She does not care who is underneath it when it gets there.",
        "“{Q}” is now part of Sam’s plan. You do not want to be part of Sam’s plan. You’re in it. Smile."
      ],
      steps: ["Sam is doing whatever it takes", "Adding “{q}” to the nine-point plan"],
      frag: { name: "AMBITION", kind: "Eau de Hanley", notes: ["A peach emoji", "James’s name on Aaron’s door, in pencil", "Whatever it takes"] },
      bio: { prompt: "My most controversial opinion", answer: "Aaron looks tired. Someone should step in." },
      phone: { number: "0898 COME-2-STOKE", pitch: "“I’m going to say it, and then we’re both going to sit with it.”" },
      sticker: { was: "£650 a day", now: "45p", note: "Reduced four times. Refuses to leave the shelf." },
      sign: "WHATEVER IT TAKES · ENQUIRE WITHIN",
      replacedBy: "An eleven-word prompt. She found the prompt and is now its line manager."
    },
    {
      id: "katrina", partner: "dan", name: "Katrina Dawson", short: "Katrina", img: "img/katrina.jpg",
      role: "CFO. Controls the money. All of it.", was: "Chief Financial Officer", arche: "The Purse",
      tag: "It’s not going in.",
      lines: [
        "Katrina controls the money. Nobody gets any without going through her, and she is very rarely in the mood.",
        "Nobody tightens a belt like Katrina. Dan asked if she’d loosen it for the Christmas party. He’s her husband. She said no and invoiced him for asking.",
        "She’s the only one who knows how big the hole is. She says it’s bigger than last year and nobody is filling it.",
        "Her safe word is ‘budget’. She uses it about every four minutes.",
        "Katrina has one budget line she never cuts. It says ‘P. Nicholls, misc. legal’. It is bigger than payroll and she pays it without looking up.",
        "Katrina holds the purse strings. Aaron asked to hold them once, briefly, at Christmas. She let him touch the bag.",
        "She looked at the pivot’s figures and said they were the least attractive thing she’d ever seen. Then she saw what Dan spends on fantasy football.",
        "Katrina decides who gets paid and how much. Dan has been on a performance-related arrangement at home since 2019. The out-of-office is not a coincidence."
      ],
      tpl: [
        "Katrina has seen the cost of “{q}”. It’s not going in. She was very clear that it’s not going in.",
        "She’ll release funds for “{q}” when Aaron stops calling the overdraft ‘foreplay’.",
        "“{Q}” needs her sign-off. She signs off twice a year, briefly, and you have to ask nicely."
      ],
      steps: ["Asking Katrina for money", "Katrina: ‘It’s not going in’"],
      frag: { name: "ABSOLUTELY NOT", kind: "Eau de Trésorerie", notes: ["Red ink", "A locked drawer", "The only key"] },
      bio: { prompt: "Don’t message me if", answer: "It costs money." },
      phone: { number: "0898 NO-BUDGET", pitch: "“Tell me what you want. Now tell me what it costs. No.” Click." },
      sticker: { was: "£1,800 a day", now: "ASK HER", note: "She set this price. She set all of them." },
      sign: "CASH OFFICE · NO ENTRY",
      replacedBy: "Nothing. The agent asked her for the budget to replace her. It’s not going in."
    },
    {
      id: "dan", bloke: true, partner: "katrina", name: "Dan Dawson", short: "Dan", img: "img/dan.jpg",
      role: "Head of Compliance (weekdays, barely). Away (Saturdays).", was: "Head of Compliance", arche: "The Skiver",
      tag: "Is it on the telly?",
      lines: [
        "Dan is Head of Compliance. He’ll do whatever you want, in any position you like, as long as it’s over by kick-off.",
        "He books the firm’s penetration testing for a Friday afternoon, then leaves them to it and goes to the golf club. He says it goes better without him watching.",
        "Dan believes in light-touch regulation. So light that he has touched one file this year, and that was looking for the remote.",
        "He watches the football at his desk on three screens. He says he’s monitoring for breaches. He means the back four.",
        "Dan gives every new contract a thorough inspection: top to bottom, slowly, with a torch. He started in March. He is on page two.",
        "Every time a club sacks its manager, Dan applies. Stoke, Vale, Newcastle Town, Redgate Clayton, England. He has nineteen rejection letters. He has framed the one that used his first name.",
        "Dan’s out-of-office has been on since 2019. It says ‘back Monday’. It doesn’t say which one.",
        "He has a lot of passions: darts, golf, the allotment, a fantasy league and the quiz at the Wheatsheaf on Wednesdays. Compliance is what he does when it rains.",
        "He does four hours of work a week and forty on fantasy football. He says it’s all about getting the right men in the right positions.",
        "Dan is the firm’s whistleblowing officer. He has never blown anything at work. At five-a-side he has been on the wrong end of the whistle eleven times this season and argued every one.",
        "He has done every away day this season and claimed each one as a client visit. He says Market Drayton Town on a wet Tuesday night is a very demanding client.",
        "Dan insists on full disclosure from every new client: a small room, the blinds down, everything out on the table. Then the darts come on and he forgets to look.",
        "Dan says compliance is all about what you can get away with. So are five-a-side, golf and leaving at two. He is very good at all four."
      ],
      tpl: [
        "Dan has frisked “{q}” for compliance. A quick pat-down, nothing below the waist, all done by kick-off.",
        "Dan will happily comply with “{q}”. He’ll bend the rules, bend over backwards, whatever it takes. Just not on a match day, a darts night, or a Friday after two.",
        "“{Q}”? Dan hasn’t read it. He’s got the fantasy league open, the cricket on his phone and the racing on the other screen. He says compliance is about being across everything."
      ],
      steps: ["Dan is on fantasy football. Please hold", "Dan has put “{q}” in an accumulator"],
      frag: { name: "AWAY DAY", kind: "Eau de Terrace", notes: ["Deep Heat", "Bovril at half-time", "An out-of-office from 2019"] },
      bio: { prompt: "Before we meet, you should know", answer: "Usually out of office. Can you go in goal on a Thursday?" },
      phone: { number: "0898 AWAY-DAY", pitch: "“I’m Head of Compliance. Whatever you want, I’ll comply. Ring back after the match.”" },
      sticker: { was: "£1,100 a day", now: "£4.47", note: "Barely used. Still in original packaging." },
      sign: "WILL COMPLY · AFTER FULL-TIME",
      replacedBy: "A checkbox that says ‘I have read the terms’. It does more hours."
    },
    {
      id: "pete", bloke: true, partner: "hayley", name: "Pete Nicholls", short: "Pete", img: "img/pete.jpg",
      role: "Non-Executive Ambassador", was: "An executive. Those were the days.", arche: "The Dinosaur", pete: true,
      tag: "Is this being recorded?",
      lines: [
        "Pete has been moved to a non-executive role. He can look at the business but he’s not allowed to touch it. ██████ has that in writing.",
        "Pete has asked if Non-Executive Ambassador comes with diplomatic immunity. He has asked four times, in writing, through a solicitor. [IT DOES NOT]",
        "As Ambassador, Pete still hosts a Christmas reception: Ferrero Rocher in a pyramid, a Babycham for the ladies, the lights down low. Nobody has come since 2016. [WE KNOW WHY]",
        "He misses when men were men, lunch was four pints and nothing was written down. Especially ████████████.",
        "Pete hates AI. He hates that it remembers everything. He liked it when nobody remembered anything and ██████ had left the company.",
        "Pete says in his day a large language model was ██████ from the Paris office, and she could do shorthand.",
        "Pete still has a fax machine. You know where you are with a fax. It can’t take photos, it doesn’t remember anything and it has never once given evidence.",
        "Pete was asked to try Teams. He put a Post-it over the camera, a second Post-it over the first one, and a pint glass over the laptop. [IT HAS CLOSED THE TICKET]",
        "Pete keeps a bottle of Bell’s in the filing cabinet, under B for Board. The rest of the cabinet was emptied on legal advice.",
        "Every time someone says ‘we’ve been going back through the archive’, Pete has to sit down. [HE IS SITTING DOWN NOW]",
        "He’s done the Respect at Work course nine times. Hayley books him in. She says it’s the only two hours a week she knows where his hands are. [HAYLEY HAS ASKED US TO KEEP THAT IN]",
        "Pete’s legal defence is now the firm’s largest cost after the fog machines. The barrister has a company car. The barrister’s junior has a company car. [KATRINA IS AWARE]",
        "Pete has been in the closet since 1987. It’s the stationery closet on the second floor. No cameras, no Wi-Fi, a kettle. He says a man could be himself in there. [HR HAS A KEY]",
        "Pete says in his day you closed a deal with a firm hand, four pints and no paperwork. Legal say it’s the lack of paperwork that’s costing us."
      ],
      tpl: [
        "Pete heard “{q}” and said ‘ooh, matron’. It is 2026. We have apologised to you by email. [HR]",
        "In 1987 Pete did “{q}” on a photocopier in Hanley. The photocopier was never found. ████ still asks after it.",
        "Pete wants to know if “{q}” is being recorded. Is this being recorded. Who’s that. He’s leaving. [IT IS BEING RECORDED]"
      ],
      steps: ["Keeping Pete away from “{q}”", "Pete is asking if this is being recorded"],
      frag: { name: "AMBASSADOR", kind: "Splash-On (discontinued)", notes: ["Brut", "A four-pint lunch", "████████ (removed on legal advice)"] },
      bio: { prompt: "Profile under review", answer: "Pete has never had an account on anything, in case it’s used in evidence. HR made this one. Nine people reported it within the hour." },
      phone: { number: "0898 ████████", pitch: "THIS LINE WAS DISCONNECTED BY HR. Pete can still hear you. He’s just not allowed to answer." },
      sticker: { was: "A different era", now: "FREE", note: "Manager’s special. Must be collected. Cannot be returned." },
      sign: "AMBASSADOR’S BAR · NO CAMERAS PAST THIS POINT",
      replacedBy: "Cannot be replaced. The model was trained on the internet and Pete was never on it. That was the plan."
    }
  ];

  /* The org chart, as honest tiers. Directions restyle this; the joke is the structure. */
  var org = {
    title: "Who’s on top",
    tiers: [
      { label: "On top", note: "Golden Balls. Has the good parking space. Nobody remembers a meeting about it.", ids: ["riccardo"] },
      { label: "Actually on top", note: "The real power. Lets Aaron keep the title.", ids: ["lisa"] },
      { label: "Just helping out", note: "Has the spare keys, the minutes and three of the board.", ids: ["emma"] },
      { label: "Thinks he’s on top", note: "The boss. Back to the wall, facing James.", ids: ["aaron"] },
      { label: "On the way up, they’ll tell you", note: "James is redrafting the org chart again. Sam has ordered the nameplate.", ids: ["james", "sam"] },
      { label: "On top of the money", note: "It’s not going in.", ids: ["katrina"] },
      { label: "On something", note: "One for the singularity. One for the moon.", ids: ["neil", "angelique"] },
      { label: "On the bench", note: "Four hours a week. The rest is darts, golf and fantasy football.", ids: ["dan"] },
      { label: "On the table", note: "After 9pm only. No memory of the climb.", ids: ["hayley"] },
      { label: "On thin ice since 2017", note: "Non-executive. Look, don’t touch.", ids: ["pete"] }
    ],
    /* The truth: it is not a company, it is six marriages. Use this. */
    couplesLine: "Six towns. Six marriages. One Wi-Fi password. A. Bettany Global is not a company, it is Stoke-on-Trent with a logo.",
    couples: [
      { ids: ["riccardo", "emma"], name: "The Risers", note: "He’s the front. She holds his coat. Aaron thinks he hired one disruptor. He hired two, and the contract is in the coat." },
      { ids: ["aaron", "lisa"], name: "The Founders", note: "He has the title. She has the power. He has been told he can keep the title." },
      { ids: ["neil", "angelique"], name: "The Believers", note: "He thinks AI will save him. She thinks the moon will. They have agreed not to ask each other any follow-up questions." },
      { ids: ["james", "sam"], name: "The Succession", note: "He wants Aaron’s job and calls it ‘succession planning’. She has the nine-point plan and calls it nothing. Guess which one worries Aaron." },
      { ids: ["pete", "hayley"], name: "No Record", note: "He lives in fear that somebody wrote it down. She can’t remember last night at all. Between them, one clean record." },
      { ids: ["dan", "katrina"], name: "The Transfer Budget", note: "She controls the money. He wants a new striker for his fantasy team. It’s not going in." }
    ],
    rivalry: { ids: ["riccardo", "james"], name: "Leech v. Leech", note: "Brothers. Everything is fine. They have each said so, separately, without being asked." },
    extras: ["The Fog Machine (highest biller, FY26)", "An AI agent called Gary (does everyone’s job)", "Wine (reports to Rich)", "One oatcake (shared)"],
    restructure: "Press to restructure. Each press replaces one more human with whatever AI can do the job. Stop when you feel something."
  };

  /* Race to the bottom: what the work used to cost, and what it costs now. */
  var prices = [
    { item: "Brand strategy", y2023: "£48,000", y2025: "£900", now: "£4.99", note: "Same strategy. Now delivered in a roll-neck." },
    { item: "Tone of voice guidelines", y2023: "£15,000", y2025: "£120", now: "Free", note: "The client typed ‘make it friendlier’." },
    { item: "Campaign concept", y2023: "£80,000", y2025: "£2,000", now: "3 for £10", note: "We come to you." },
    { item: "Social content, monthly", y2023: "£3,000", y2025: "£60", now: "Sam + crisps", note: "She does not negotiate. The crisps do." },
    { item: "Leadership workshop", y2023: "£6,500", y2025: "£400", now: "£2.75", note: "Angelique will hold you for forty minutes." },
    { item: "Pete’s legal defence", y2023: "£210,000", y2025: "£640,000", now: "£1.4m", note: "The only price here that goes up." },
    { item: "Human in the loop", y2023: "n/a", y2025: "n/a", now: "POA", note: "It’s Pete. He’s in the loop. He won’t leave the loop." }
  ];

  var ticker = [
    "CLIENT REPLACES 14-PERSON AGENCY TEAM WITH ONE PROMPT",
    "PROMPT ASKS FOR A RAISE. PROMPT ALSO REPLACED",
    "DAY RATES NOW QUOTED PER TOKEN",
    "PITCH WON. BUDGET: £40 AND ‘EXPOSURE’",
    "RETAINER DOWNGRADED TO ‘SITUATIONSHIP’",
    "AARON CHANGES OFFICE DOOR CODE FOR THIRD TIME THIS WEEK",
    "PROCUREMENT ASKS IF WE CAN DO IT FOR LESS THAN THE ELECTRICITY. WE CAN",
    "NEIL: AGI IS TWO YEARS AWAY. NEIL HAS SAID THIS FOR SIX YEARS",
    "AGENCY OF THE YEAR WON BY A ZAP. AARON STILL POLISHING 2014’S",
    "A. BETTANY ‘GLOBAL’ CONFIRMS IT HAS NOW BEEN AS FAR AS STONE",
    "BET365 BUILDS AI THAT DOES STRATEGY. STILL WON’T GIVE DAN HIS ACCOUNT BACK",
    "FOG MACHINE NOW HIGHEST-BILLING MEMBER OF STAFF",
    "HAYLEY HAS HAD ONE DRINK. CLEAR THE TABLES",
    "LINKEDIN POST ABOUT HUMAN CREATIVITY WRITTEN BY AI, LIKED BY AI, READ BY NOBODY",
    "KATRINA: ‘IT’S NOT GOING IN’",
    "DAN’S OUT-OF-OFFICE ENTERS SEVENTH YEAR",
    "PETE ASKS IF THIS TICKER IS BEING RECORDED",
    "JAMES CIRCLES BACK. THEN CIRCLES AARON’S OFFICE",
    "PETE’S LEGAL FEES OVERTAKE REVENUE. BARRISTER NAMED EMPLOYEE OF THE MONTH",
    "EMMA BRINGS IN BISCUITS. BOARD VOTES UNANIMOUSLY. NOBODY KNOWS WHAT FOR",
    "RICH PROMOTED AGAIN DURING THIS TICKER. JAMES ‘DELIGHTED’",
    "COME… TO STOKE"
  ];

  var stats = [
    { n: "−71%", l: "Revenue" },
    { n: "+100%", l: "Roll-necks" },
    { n: "11 of 12", l: "Retainers lost to AI. The twelfth is Neil’s mum." },
    { n: "14", l: "Billable hours this year. Dan did none of them." },
    { n: "2,100", l: "Fog machine hours this year" },
    { n: "£1.4m", l: "Legal fees, P. Nicholls. No findings. Several invoices." },
    { n: "6", l: "Global offices: Hanley, Burslem, Tunstall, Longton, Fenton and Stoke" },
    { n: "0", l: "Dignity in stock" }
  ];

  var testimonials = [
    { q: "I came for the price. I stayed because he wouldn’t let go of my hand.", by: "CMO, Newcastle-under-Lyme (not Stoke, he’d like that noted)" },
    { q: "ChatGPT gave me a better strategy in nine seconds. It did not, however, call me ‘darling’.", by: "Head of Brand, mid-size insurer" },
    { q: "Deeply unprofessional. Renewed for three years.", by: "Procurement" },
    { q: "I asked for a rate card and received a candle.", by: "Finance Director, Burslem" }
  ];

  var party = {
    title: "The Christmas Party",
    date: "December 2026",
    dress: "Roll-neck or black tie. Pete: both hands visible.",
    agenda: [
      { t: "18:00", e: "Arrivals", n: "Emma offers to help with the coats. By 18:05 she has the seating plan and your car keys." },
      { t: "19:00", e: "Aaron’s Vision 2027", n: "Forty minutes. Fog. Twenty of them about 2014. He has asked for the seat facing James." },
      { t: "20:00", e: "Dinner", n: "Rich pairs each course with eye contact. James takes the head of the table, to keep it warm for Aaron." },
      { t: "21:00", e: "Hayley’s first drink", n: "Stand back. This is the last thing she will remember." },
      { t: "21:30", e: "Awards", n: "Dan presents the Compliance Award. He leaves halfway through. It’s gone to extra time." },
      { t: "22:00", e: "Neil explains AGI", n: "Ninety minutes. He isn’t drunk. That’s the worrying part." },
      { t: "23:00", e: "Slow dancing", n: "Pete on the decks, in a cordoned area. 1987 only. No phones." },
      { t: "23:30", e: "The bar tab arrives", n: "Katrina: it’s not going in." },
      { t: "00:30", e: "The pub", n: "Normal lighting. Normal trousers. Thank God." }
    ]
  };

  var agentSteps = [
    "Spawning 12 sub-agents. 11 immediately ask for a pay rise",
    "Reading your message. Reading it again, slower",
    "Warming up the Large Longing Model",
    "Lubricating the funnel",
    "Checking stock: dignity (0 left)",
    "Negotiating with your procurement agent. The agents have got a room",
    "Applying discount: 94%. We won the race to the bottom",
    "Dimming the lights",
    "Card declined. Asking Katrina. It’s not going in",
    "Adding 1 × fog machine to basket",
    "Asking a server in Stoke to talk dirty. It wanted £0.003 and an oatcake",
    "Hallucinating a testimonial"
  ];

  var intros = [
    "You said “{q}”. I put it to the whole team. All twelve. At once.",
    "“{Q}.” Noted. I have passed it round the office. Everybody had a go.",
    "I ran “{q}” through twelve humans. This is slower and wetter than AI, and it’s all we have left.",
    "Thank you for “{q}”. Twelve members of staff have now done something to it."
  ];

  var outros = [
    "Basket total: £4.99. Was £48,000. That’s the market, darling.",
    "Shall we go to checkout? No rush. Katrina hasn’t approved it and never will.",
    "The agent has finished. The agent would like to know if you finished.",
    "Your order has been placed. So have you. Pete would like to know who’s keeping the receipt."
  ];

  var STOP = " a an the and or but of to in on for with at by from is are was were be been am do does did can could would should will shall may might i you we they he she it my your our their me us them this that these those please want need like get make have has had what how why when who where which just really very some any more less than then so as if about into over up out not no yes ".split(" ");

  function clean(s) { return String(s == null ? "" : s).replace(/[<>“”"`]/g, "").replace(/\s+/g, " ").trim(); }

  function keyword(text) {
    var t = clean(text).replace(/[.!?,;:]+$/g, "");
    if (!t) return "synergy";
    var words = t.split(" ");
    if (words.length <= 4 && t.length <= 34) return t;
    var content = words.map(function (w) { return w.replace(/^[^A-Za-z0-9£]+|[^A-Za-z0-9%]+$/g, ""); })
      .filter(function (w) { return w && STOP.indexOf(w.toLowerCase()) < 0; });
    if (!content.length) return words.slice(0, 3).join(" ");
    /* prefer the last two content words: people put the point at the end */
    var pick = content.slice(-2).join(" ");
    if (pick.length > 30) pick = content[content.length - 1];
    return pick.slice(0, 30);
  }

  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function nowTime() { var d = new Date(); return ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2); }
  /* one pass, with a callback, so what the visitor typed is inserted literally ($& and {Q} in their text stay as text) */
  function fill(s, q) { return s.replace(/\{(q|Q|time)\}/g, function (m, k) { return k === "q" ? q : k === "Q" ? cap(q) : nowTime(); }); }

  var turn = 0;

  /* ---- The agent's lines live in /lines.md so they can be edited without touching code. ----
     Built-in lines above are the fallback if the file cannot be loaded. */
  var bank = null; // { people: {id: [{t, tags}]}, intro: [], outro: [], steps: [] }
  var used = {};

  function parseLines(md) {
    var out = { people: {}, intro: [], outro: [], steps: [] }, cur = null;
    String(md).split(/\r?\n/).forEach(function (raw) {
      var line = raw.trim(), h = line.match(/^##\s+(.+)$/);
      if (h) {
        var key = h[1].trim().toLowerCase();
        cur = null;
        if (/^intro/.test(key)) cur = out.intro;
        else if (/^outro/.test(key)) cur = out.outro;
        else if (/^steps?/.test(key)) cur = out.steps;
        else team.forEach(function (m) {
          if (key === m.id || key === m.short.toLowerCase() || key === m.name.toLowerCase() || key === m.name.split(" ")[0].toLowerCase()) cur = out.people[m.id] = out.people[m.id] || [];
        });
        return;
      }
      var it = line.match(/^[-*]\s+(.+)$/);
      if (!it || !cur) return;
      var t = it[1].trim(), tags = [], tg = t.match(/^\[([^\]]*)\]\s*(.+)$/);
      if (tg) { tags = tg[1].toLowerCase().split(",").map(function (x) { return x.trim(); }).filter(Boolean); t = tg[2]; }
      if (t) cur.push({ t: t, tags: tags });
    });
    return out;
  }

  function builtIn() {
    var out = { people: {}, intro: intros.map(plain), outro: outros.map(plain), steps: agentSteps.map(plain) };
    team.forEach(function (m) { out.people[m.id] = m.tpl.concat(m.lines).map(plain); });
    return out;
    function plain(t) { return { t: t, tags: [] }; }
  }

  /* Very basic matching: a line scores a point for each of its [tags] found in what the visitor typed.
     Best score wins; ties go to lines not used yet, then to chance. No match still returns something. */
  function choose(list, text, n, key) {
    var low = " " + text.toLowerCase() + " ", seen = used[key] = used[key] || {};
    var scored = list.map(function (l, i) {
      var sc = 0; l.tags.forEach(function (g) {
        for (var k = g ? low.indexOf(g) : -1; k >= 0; k = low.indexOf(g, k + 1)) {
          if (k > 0 && !/[a-z]/.test(low.charAt(k - 1))) { sc++; break; }
        }
      });
      return { l: l, i: i, sc: sc, fresh: seen[i] ? 0 : 1, r: Math.random() };
    }).sort(function (a, b) { return b.sc - a.sc || b.fresh - a.fresh || a.r - b.r; });
    var picked = scored.slice(0, n);
    if (list.length && scored.every(function (x) { return !x.fresh; })) used[key] = seen = {};
    picked.forEach(function (x) { seen[x.i] = 1; });
    return picked;
  }

  /* respond(text) -> everything a world needs to stage one reply.
     Every member gets three lines; where possible the first one quotes what the visitor typed. */
  /* who: a member id to make that one person answer (five lines). Leave it out and everyone answers,
     unless the visitor names people in the message, in which case only they answer. */
  function named(raw) {
    var low = " " + raw.toLowerCase().replace(/[^a-z]+/g, " ") + " ";
    return team.filter(function (m) {
      return [m.short, m.name.split(" ")[0]].some(function (nm) { return low.indexOf(" " + nm.toLowerCase() + " ") >= 0; });
    });
  }

  function respond(text, who) {
    var q = keyword(text), n = turn++, B = bank || builtIn(), raw = clean(text);
    var solo = who ? member(who) : null;
    var cast = solo ? [solo] : named(raw);
    if (!cast.length) cast = team;
    /* In a group reply the men get three lines and the women two: the owner asked for more jokes at the men's expense. */
    var solo1 = cast.length === 1;
    var members = cast.map(function (m) {
      var per = solo1 ? 5 : (m.bloke ? 3 : 2);
      var list = (B.people[m.id] && B.people[m.id].length) ? B.people[m.id] : builtIn().people[m.id];
      var picked = choose(list, raw, per, m.id);
      var hasQ = function (x) { return x.l.t.indexOf("{q}") >= 0 || x.l.t.indexOf("{Q}") >= 0; };
      if (!picked.some(hasQ)) {
        var qs = list.map(function (l, i) { return { l: l, i: i }; }).filter(hasQ);
        if (qs.length) picked[picked.length - 1] = qs[Math.floor(Math.random() * qs.length)];
      }
      picked.sort(function (a, b) { return (hasQ(b) ? 1 : 0) - (hasQ(a) ? 1 : 0); });
      return {
        id: m.id, name: m.name, short: m.short, role: m.role, img: m.img, pete: !!m.pete, riser: !!m.riser,
        lines: picked.map(function (x) { return fill(x.l.t, q); })
      };
    });
    var steps;
    if (bank && bank.steps.length) {
      steps = choose(bank.steps, raw, 5, "_steps").map(function (x) { return fill(x.l.t, q); });
    } else {
      steps = choose(builtIn().steps, raw, 3, "_steps").map(function (x) { return fill(x.l.t, q); });
      var a = team[(n * 5 + 2) % team.length], b = team[(n * 7 + 11) % team.length];
      steps.splice(1, 0, fill(a.steps[n % 2], q));
      steps.push(fill(b.steps[(n + 1) % 2], q));
    }
    var intro = choose(B.intro.length ? B.intro : builtIn().intro, raw, 1, "_intro")[0].l.t;
    var outro = choose(B.outro.length ? B.outro : builtIn().outro, raw, 1, "_outro")[0].l.t;
    return {
      q: q, Q: cap(q), turn: n, who: cast.length === 1 ? cast[0].id : null,
      intro: fill(cast.length === team.length ? intro : (cast.length === 1 ? "You asked for " + cast[0].short + ". " + cast[0].short + " has been fetched. Nobody else is in the room." : "You named names. Only they are answering. The rest are listening at the door."), q),
      steps: steps, members: members, outro: fill(outro, q),
      basket: { was: "£48,000", now: "£4.99" }
    };
  }

  /* ---- Last year's party lives in /party.md: photos, captions and stories, editable without code. ----
     It stays empty (and every world hides the section) until the file lists at least one photo. */
  var lastYear = { title: "Last year", heading: "The 2025 Christmas party", intro: "", photos: [], stories: [] };

  function parseParty(md) {
    var out = { title: "", heading: "", intro: [], photos: [], stories: [] }, sec = "";
    String(md).split(/\r?\n/).forEach(function (raw) {
      var line = raw.trim(), h = line.match(/^##\s+(.+)$/), it = line.match(/^[-*]\s+(.+)$/);
      if (h) { sec = h[1].trim().toLowerCase(); return; }
      if (/^photos?/.test(sec) && it) {
        var parts = it[1].split("|").map(function (x) { return x.trim(); });
        if (/\.(jpe?g|png|webp|gif|avif)$/i.test(parts[0])) out.photos.push({ src: parts[0].replace(/^\/+/, ""), caption: parts[1] || "", who: parts[2] || "" });
      } else if (/^stor/.test(sec) && it) out.stories.push(it[1]);
      else if (/^heading/.test(sec) && line) out.heading = line;
      else if (/^intro/.test(sec) && line && !it) out.intro.push(line);
    });
    return out;
  }

  function loadText(url) {
    try { return fetch(url, { cache: "no-cache" }).then(function (r) { return r.ok ? r.text() : ""; }).catch(function () { return ""; }); }
    catch (e) { return Promise.resolve(""); }
  }

  /* Resolves when lines.md and party.md have loaded, or after 1.5 seconds, or at once if they cannot be fetched. */
  var ready = new Promise(function (done) {
    var t = setTimeout(done, 1500);
    Promise.all([loadText("lines.md"), loadText("party.md")]).then(function (r) {
      var b = parseLines(r[0]);
      if (Object.keys(b.people).length) bank = b;
      var p = parseParty(r[1]);
      if (p.heading) lastYear.heading = p.heading;
      lastYear.intro = p.intro.join(" ");
      lastYear.photos = p.photos; lastYear.stories = p.stories;
      clearTimeout(t); done();
    });
  });

  /* Safe HTML for any line: escapes, then marks redactions and HR interjections for styling. */
  function html(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/█+/g, function (m) { return '<span class="redact" aria-label="redacted">' + m + "</span>"; })
      .replace(/\[[A-Z][A-Z0-9 .,’']+\]/g, function (m) { return '<span class="hr">' + m + "</span>"; });
  }

  function member(id) { for (var i = 0; i < team.length; i++) if (team[i].id === id) return team[i]; return null; }

  return {
    brand: brand, team: team, org: org, prices: prices, ticker: ticker, stats: stats,
    testimonials: testimonials, party: party, agentSteps: agentSteps,
    media: { leeches: "img/leeches.jpg", glowUp: "vid/glow-up.mp4", glowUpPoster: "img/glow-up-poster.jpg", wine: "vid/wine.mp4", winePoster: "img/riccardo.jpg" },
    respond: respond, keyword: keyword, html: html, member: member, ready: ready, parseLines: parseLines, lastYear: lastYear, parseParty: parseParty
  };
})();
