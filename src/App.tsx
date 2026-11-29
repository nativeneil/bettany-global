import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import {
  ShieldCheck,
  Zap,
  Wine,
  Clock,
  MapPin,
  ChevronRight,
  Eye,
  Receipt,
  Type,
  Sparkles,
  ShieldAlert,
  Trophy,
  Star,
  Rocket,
  Bot,
  Send,
  X,
  ArrowDown,
  ArrowUp,
  Crown,
  Flame,
  Users,
  Calendar,
  Gift,
  Music,
  Utensils,
  MessageCircle,
  RefreshCw,
  Newspaper,
  TrendingDown,
  Skull,
  PartyPopper,
  GlassWater,
  Mic,
  Camera,
  Heart,
  Wind,
  Droplets,
  Volume2,
  VolumeX,
  Play
} from 'lucide-react';

// ============================================
// PERFUME AD VIDEO COMPONENT
// ============================================

interface CampaignVideoProps {
  src: string;
  poster: string;
  title: string;
  tagline: string;
  fragranceName: string;
}

function CampaignVideo({ src, poster, title, tagline, fragranceName }: CampaignVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(!isMuted);
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  return (
    <div className="campaign-video-container" style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', border: '2px solid var(--corporate-gold)', background: '#000' }}>
      {/* Perfume ad overlay text */}
      <div style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        right: 0, 
        padding: '1rem',
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.7), transparent)',
        zIndex: 10,
        pointerEvents: 'none'
      }}>
        <p style={{ 
          color: 'var(--corporate-gold)', 
          fontSize: '0.65rem', 
          letterSpacing: '3px', 
          marginBottom: '0.25rem',
          textTransform: 'uppercase'
        }}>
          A. BETTANY GLOBAL PRESENTS
        </p>
        <p style={{ 
          color: 'white', 
          fontSize: '1rem', 
          fontWeight: 700,
          fontStyle: 'italic'
        }}>
          {fragranceName}
        </p>
      </div>

      {/* Video */}
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        autoPlay
        loop
        muted
        playsInline
        style={{ 
          width: '100%', 
          display: 'block',
          aspectRatio: '9/16',
          objectFit: 'cover',
          maxHeight: '500px'
        }}
        onClick={togglePlay}
      />

      {/* Bottom overlay with tagline and controls */}
      <div style={{ 
        position: 'absolute', 
        bottom: 0, 
        left: 0, 
        right: 0, 
        padding: '1.5rem 1rem 1rem',
        background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)',
        zIndex: 10
      }}>
        <p style={{ 
          color: 'white', 
          fontSize: '0.9rem', 
          fontStyle: 'italic',
          marginBottom: '0.5rem'
        }}>
          "{tagline}"
        </p>
        <p style={{ 
          color: 'var(--corporate-gold)', 
          fontSize: '0.75rem',
          letterSpacing: '2px'
        }}>
          {title}
        </p>
      </div>

      {/* Play/Pause indicator */}
      {!isPlaying && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          background: 'rgba(0,0,0,0.6)',
          borderRadius: '50%',
          padding: '1rem',
          zIndex: 15
        }}>
          <Play size={32} color="white" fill="white" />
        </div>
      )}

      {/* Mute/Unmute button */}
      <button
        onClick={(e) => { e.stopPropagation(); toggleMute(); }}
        style={{
          position: 'absolute',
          bottom: '4.5rem',
          right: '1rem',
          background: 'rgba(0,0,0,0.6)',
          border: '1px solid var(--corporate-gold)',
          borderRadius: '50%',
          padding: '0.5rem',
          cursor: 'pointer',
          zIndex: 20,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
        title={isMuted ? 'Click to unmute' : 'Click to mute'}
      >
        {isMuted ? (
          <VolumeX size={18} color="var(--corporate-gold)" />
        ) : (
          <Volume2 size={18} color="var(--corporate-gold)" />
        )}
      </button>

      {/* Tap to unmute hint */}
      {isMuted && (
        <div style={{
          position: 'absolute',
          bottom: '4.5rem',
          right: '3.5rem',
          background: 'rgba(0,0,0,0.7)',
          padding: '0.25rem 0.5rem',
          borderRadius: '4px',
          zIndex: 20
        }}>
          <p style={{ color: 'white', fontSize: '0.6rem', margin: 0 }}>Tap for sound</p>
        </div>
      )}
    </div>
  );
}

// ============================================
// TEAM DATA - 2026 "SULTRY PIVOT" EDITION
// ============================================

const TEAM = [
  {
    name: 'Aaron Bettany',
    role: 'Eternal Founder, CEO & Supreme Commander of Smouldering',
    previousRole: 'Founder, CEO & Chief Vision Hallucinatory Officer',
    tagline: '"We don\'t make products. We make desire. We make longing. We make HR deeply uncomfortable."',
    image: '/team/aaron.png',
    performanceReview: 'Exceeds at Exceeding',
    sultryTitle: 'The Visionary',
    bullets: [
      'Announced "Operation Sultry Synergy" after a 3am epiphany involving a Lynx advert and far too much Merlot.',
      'Now opens every meeting with a dramatic pause, intense eye contact, and the phrase "Let\'s get... strategic."',
      'Has commissioned three fog machines. Lisa has hidden all of them. He keeps finding them.',
      'Believes the company\'s future lies in "smouldering brand presence" and "come-hither KPIs."'
    ]
  },
  {
    name: 'Lisa Bettany',
    role: 'Chief Operations & High-Velocity Damage Control (COO/DC) [Now Also Chief of "No"]',
    previousRole: 'Chief Operations & High-Velocity Damage Control (COO/DC)',
    tagline: '"I spend 40% of my day saying No, 50% explaining why unbuttoned shirts violate dress code, and 10% hiding fog machines."',
    image: '/team/lisa.png',
    performanceReview: 'Literally Holding This Together',
    sultryTitle: 'The Restraint',
    bullets: [
      'Has vetoed seventeen proposals for "strategically unbuttoned" dress code amendments.',
      'Drafted a 47-page risk assessment titled "Why We Cannot Call It Synergy With Benefits."',
      'The only person who refused to do the slow-motion hair flick for the team photos.',
      'Maintains a detailed log of every fog machine location. Updates hourly.'
    ]
  },
  {
    name: 'Neil Taylor',
    role: 'Head of Global Strategy & Professional Lunch-Haver [Architect of the Pivot]',
    previousRole: 'Head of Global Strategy & Professional Lunch-Haver',
    tagline: '"The deal isn\'t closed until someone whispers synergy across a candlelit table. I should know. I\'ve been closing one since 2014."',
    image: '/team/neil.png',
    performanceReview: 'Perpetually Close to Closing',
    sultryTitle: 'The Lingerer',
    bullets: [
      'Architect of Operation Sultry Synergy after declaring "desperate times call for desperately attractive measures."',
      'The deal from 2014 is now being repositioned as a "slow-burn seduction of the market."',
      'Has started describing all client dinners as "intimate stakeholder encounters."',
      'Currently "method acting" into the rebrand by speaking exclusively in a low, strategic murmur.'
    ]
  },
  {
    name: 'Angelique Taylor',
    role: 'Director of Culture, Wellness & Cosmic Energy Architect [Chief Vibes Officer]',
    previousRole: 'Director of Culture, Wellness & Cosmic Energy Architect',
    tagline: '"You can\'t hit Q4 targets if your chakras aren\'t... awakened. Let me help you with that."',
    image: '/team/angelique.png',
    performanceReview: 'Transcendently Adequate',
    sultryTitle: 'The Mystic',
    bullets: [
      'Enthusiastically embraced the rebrand as "finally, alignment with Venus energy."',
      'Now describes all team meetings as "sensual idea exchanges" (HR has many concerns).',
      'Installed "mood lighting" across the entire office. Productivity unchanged. Ambiance: intense.',
      'Leading a workshop called "Unleashing Your Inner Brand Magnetism" that everyone is afraid to attend.'
    ]
  },
  {
    name: 'Hayley Nicholls',
    role: 'Head of Client Experience & Professional Fire-Extinguisher [Senior Director]',
    previousRole: 'Head of Client Experience & Professional Fire-Extinguisher',
    tagline: '"I don\'t write emails, I write legally admissible historical records. With absolutely no double meanings whatsoever."',
    image: '/team/hayley.png',
    performanceReview: 'Exceeds Expectations (While Lowering Them)',
    sultryTitle: 'The Professional',
    bullets: [
      'Refuses to participate in any aspect of the sultry rebrand on "professional, legal, and personal grounds."',
      'Has created a separate email signature that states "Views expressed are not necessarily seductive."',
      'The Color-Coded Spreadsheet of Doom™ now includes a column for "Cringe Risk Assessment."',
      'Maintains a folder called "Evidence For The Employment Tribunal" that she shows Aaron weekly.'
    ]
  },
  {
    name: 'James Leech',
    role: 'Senior Partnerships & Artisanal Handshake Specialist [Now Reports to His Nephew]',
    previousRole: 'Senior Partnerships & Artisanal Handshake Specialist',
    tagline: '"I don\'t need a roll-neck. I have decades of accumulated charm. And my handshake has always been... firm."',
    image: '/team/james.png',
    performanceReview: 'Adequate (Relative to New Hires)',
    sultryTitle: 'The Classic',
    bullets: [
      'Skeptical of the sultry rebrand until Neil explained it involved "more lunches, more wine, more lingering."',
      'Now reports to his nephew Riccardo, who was hired specifically for his "smouldering pitch energy."',
      'Maintains that his handshake has "always been sensual" and doesn\'t need rebranding.',
      'Has been asked to do fewer winks at client meetings. He has agreed to try. Results: mixed.'
    ]
  },
  {
    name: 'Sam Leech',
    role: 'Junior Partnerships & Chief Relevance Liaison [Co-Chief Relevance with Emma]',
    previousRole: 'Junior Partnerships & Chief Relevance Liaison',
    tagline: '"Our brand sentiment is up, but our dignity is at an all-time low. Fair trade-off? Absolutely not."',
    image: '/team/sam.png',
    performanceReview: 'Meets Expectations (Barely)',
    sultryTitle: 'The Witness',
    bullets: [
      'Now shares title with cousin Emma, whose "glow-up energy" is considered "significantly more on-brand."',
      'Has been tasked with making Slough sound "mysterious and alluring" in all social copy.',
      'Recently captioned a LinkedIn post "Come... to Slough" and immediately regretted everything.',
      'Maintains a secret document ranking rebrand ideas by "likelihood of going viral for the wrong reasons."'
    ]
  },
  {
    name: 'Riccardo Leech',
    role: 'Chief Disruption Officer & Sommelier of Seduction Strategy',
    previousRole: 'Wine Enthusiast & Nephew',
    tagline: '"Move fast and smoulder. Preferably near a wind machine. Always in a roll-neck."',
    image: '/team/leech/riccardo_pitch.jpg',
    performanceReview: 'Smoulder Index: Maximum',
    sultryTitle: 'The Disruptor',
    bullets: [
      'Hired after Aaron saw his "wine tasting video" and declared him "the face of the pivot."',
      'Owns seventeen black roll-necks and describes them as "my uniform of strategic seduction."',
      'Has proposed replacing all email sign-offs with "Warmly, with intent." Dan has objected.',
      'Uncle James now reports to him. James describes this as "completely fine" (unconvincingly).'
    ]
  },
  {
    name: 'Emma Leech',
    role: 'Co-Chief Relevance Officer & Director of Executive Presence',
    previousRole: 'Transformation Specialist & Cousin',
    tagline: '"From kitchen casual to boardroom bombshell in 9 seconds flat. That\'s not a glow-up. That\'s a statement."',
    image: '/team/leech/emma_ballroom.jpg',
    performanceReview: 'Transformation Index: Elite',
    sultryTitle: 'The Arrival',
    bullets: [
      'The "kitchen-to-ballroom glow-up video" is now mandatory viewing in the onboarding pack.',
      'Arrived at every meeting in full black-tie for the first month "to establish baseline expectations."',
      'Co-Chief Relevance with Sam, whom she refers to as "my understudy." Sam strongly disputes this.',
      'Has proposed renaming quarterly reviews "Evolution Galas." Dan is still drafting his objection.'
    ]
  },
  {
    name: 'Katrina Dawson',
    role: 'Chief Financial Officer & Dream-Crusher General [STATUS: Strategic Sabbatical in Greece]',
    previousRole: 'Chief Financial Officer (CFO) & Dream-Crusher General',
    tagline: '"Numbers don\'t lie. Neither do I. WHAT ON EARTH is happening to my company??"',
    image: '/team/katrina.jpg',
    performanceReview: 'On Leave (Well-Deserved)',
    sultryTitle: 'The Absent',
    bullets: [
      'Currently on "strategic sabbatical" that conveniently began the exact day the rebrand was announced.',
      'Sends increasingly alarmed postcards from Greece: "WHAT DO YOU MEAN PERFUME CAMPAIGN??"',
      'Has blocked the budget for "strategic boudoir photography" eighteen times remotely.',
      'Latest postcard simply read: "I am not coming back until this is over. Love, Katrina. P.S. ABSOLUTELY NOT."'
    ]
  },
  {
    name: 'Dan Dawson',
    role: 'Head of Compliance, Risk & Professional Skeptic [Now Also Chief Decency Officer]',
    previousRole: 'Head of Compliance, Risk & Professional Skeptic',
    tagline: '"I\'m not saying this rebrand violates employment law, but I am saying my resignation letter is on draft number 48."',
    image: '/team/dan.png',
    performanceReview: 'Exceeds at Obstruction',
    sultryTitle: 'The Objection',
    bullets: [
      'Has filed 47 formal objections to the "Sultry Synergy" rebrand under various regulations.',
      'Created a mandatory training module called "What HR Considers Smouldering vs Misconduct."',
      'The "Black List" now includes an entire section on "Prohibited Suggestive Taglines."',
      'Views all new hires as "a compliance investigation waiting to happen." He was overruled.'
    ]
  }
];

// Pete Nicholls - Non-Executive Ambassador (kept at arm's length)
const PETE_NICHOLLS = {
  name: 'Pete Nicholls',
  role: 'Non-Executive Ambassador of Unsolicited Charm',
  officialTitle: 'Brand Ambassador Emeritus & Relic of a Different Era',
  tagline: '"Back in my day, you could say anything at the Christmas party. This AI thing? It\'s just a bloke in India typing fast."',
  image: '/team/pete.png',
  performanceReview: '⚠️ Under HR Review (Perpetually)',
  sultryTitle: 'The Dinosaur',
  currentLocation: 'The café. Or 1987.',
  hrStatus: 'Multiple interventions. Zero absorption.',
  bullets: [
    'Doesn\'t believe AI is real. "It\'s just a very elaborate fax machine, love. I should know, I supervised the original."',
    'Pines openly for the 1980s expense-account era: "Four-pint lunches, smoking indoors, secretaries who—" [REMAINDER REDACTED BY HR].',
    'Every HR intervention slides off him like water off a duck. "They can\'t fire me. I know where the legacy code is buried."',
    'Still refers to email as "electronic mail" and LinkedIn as "that website with the suits."',
    'His browser history is blocked by IT. His anecdotes are blocked by Legal. His presence is blocked by most meeting invites.',
    'Last recorded statement before this bio was drafted: "You young people and your \'consent forms\'..."'
  ]
};

// ============================================
// THE NEW ARRIVALS - RICCARDO & EMMA LEECH
// "Hired for the Pivot"
// ============================================

const NEW_ARRIVALS = [
  {
    name: 'Riccardo Leech',
    role: 'Chief Disruption Officer & Head of Future Strategy',
    tagline: '"Move fast and smoulder. Preferably near a wind machine."',
    image: '/team/leech/riccardo_pitch.jpg',
    kpis: ['10x Smoulder Index', '∞ Sultry Potential', '300% Roll-Neck Magnetism'],
    linkedinBio: 'Visionary. Disruptor. Sommelier of Seduction Strategy. 🍷 Bringing main-character energy to Thames Valley consulting. I believe every pitch deck should feel like a fragrance advert. Roll-neck enthusiast. Intense eye contact specialist. Yes, the slow-motion hair flick is intentional. #Leadership #Disruption #Smoulder',
    quote: '"I don\'t just see the future—I gaze intensely at it until it feels uncomfortable and signs the contract."',
    fragrance: 'RICCARDO by Bettany Global: "Disrupt Your Senses"',
    bullets: [
      'Hired after Aaron saw his "fragrance campaign audition tape" (a wine-tasting video) and declared him "the face of the pivot."',
      'Owns seventeen black roll-necks and describes them as "my uniform of seduction."',
      'Has proposed replacing all email sign-offs with "Warmly, with intent" (Dan has objected).',
      'Believes wine-swirling is "60% strategy, 40% theatre" and applies this to all business activities.',
      'Uncle James now reports to him, citing "generational smoulder gap."'
    ]
  },
  {
    name: 'Emma Leech',
    role: 'Co-Chief Relevance Officer & Director of Executive Presence',
    tagline: '"From kitchen casual to boardroom bombshell in one perfectly timed glow-up."',
    image: '/team/leech/emma_ballroom.jpg',
    kpis: ['5000% Glow-Up Achievement', 'Elite Statement Necklace Index', '∞ Transformation Energy'],
    linkedinBio: 'From zero to black-tie in 9 seconds. ✨ Transformation architect. Glamour strategist. Diamond-calibre presence. I believe every meeting should feel like arriving at a gala. Currently revolutionising corporate elegance at A. Bettany Global. The slow-motion entrance? Rehearsed. #WomenInLeadership #GlowUp #Arrival',
    quote: '"Why settle for a seat at the table when you can make an entrance that stops the entire room?"',
    fragrance: 'EMMA by Bettany Global: "Arrive. Captivate. Rebrand."',
    bullets: [
      'The "kitchen-to-ballroom glow-up video" is now mandatory viewing in the onboarding pack.',
      'Arrived at every meeting in full black-tie for the first month "to establish baseline expectations."',
      'Co-Chief Relevance with Sam, whom she refers to as "my understudy" (Sam is not understudying).',
      'Instituted the "Transformation Framework™" requiring all presentations to have a "reveal moment."',
      'Has proposed that quarterly reviews be renamed "Evolution Galas." Dan is still drafting his objection.'
    ]
  }
];

// ============================================
// SERVICES - "SULTRY SYNERGY" EDITION
// ============================================

const SERVICES = [
  {
    title: 'Strategic Anticipation',
    desc: 'The art of the slow build. We delay timelines until clients are desperate for our attention. Then we deliver... eventually.',
    icon: <Clock size={40} color="var(--corporate-gold)" />
  },
  {
    title: 'Synergy Seduction',
    desc: 'Our proprietary methodology for making stakeholders feel something. Usually confusion, but that\'s a feeling.',
    icon: <Heart size={40} color="var(--corporate-gold)" />
  },
  {
    title: 'Intimate Expense Optimisation',
    desc: 'Candlelit dinners. Wine pairings. Calling it "stakeholder engagement." Making finance weep gently.',
    icon: <Receipt size={40} color="var(--corporate-gold)" />
  },
  {
    title: 'Whispered Acronyms',
    desc: 'Why shout synergy when you can murmur it? Our hushed TLAs create an air of mystery and intrigue.',
    icon: <Type size={40} color="var(--corporate-gold)" />
  },
  {
    title: 'Atmospheric Vibes Architecture',
    desc: 'Fog machines. Mood lighting. Wind machines for hair movement. Making every meeting feel like a fragrance launch.',
    icon: <Wind size={40} color="var(--corporate-gold)" />
  },
  {
    title: 'Crisis Allure',
    desc: 'Turning disasters into mysterious backstories. "We\'re not failing, we\'re... enigmatic."',
    icon: <ShieldAlert size={40} color="var(--corporate-gold)" />
  }
];

// ============================================
// SEDUCEAI™ - CHARACTER SELECT INNUENDO ENGINE
// Pick your team member, get their sauce
// ============================================

interface CharacterData {
  id: string;
  name: string;
  role: string;
  emoji: string;
  image: string;
  tagline: string;
  toolCalls: string[];
  lines: string[];
  isGlitchy?: boolean;
}

const SEDUCEAI_CHARACTERS: CharacterData[] = [
  {
    id: 'aaron',
    name: 'Aaron Bettany',
    role: 'CEO & Supreme Commander of Smouldering',
    emoji: '🔥',
    image: '/team/aaron.png',
    tagline: 'The Visionary',
    toolCalls: [
      "🔧 Deploying fog machine to maximum tease...",
      "👀 Initiating dramatic gaze sequence...",
      "🎬 Buffering slow-motion entrance...",
      "💨 Wind machine: ENGAGED...",
      "🕯️ Candlelight protocol: ACTIVE..."
    ],
    lines: [
      "Aaron doesn't just enter rooms—he **penetrates markets** with nothing but a smouldering gaze and a fog machine set to 'full throb.'",
      "His vision isn't 20/20. It's **rated 18+**, requires mood lighting, and leaves investors feeling... *satisfied*.",
      "They say he closes deals the same way he takes off his jacket: **slowly, suggestively**, maintaining eye contact the entire time.",
      "Aaron's boardroom presence has been described as 'overwhelming'—three people have needed a cigarette afterwards, and none of them smoke.",
      "His management style? **Firm but sensual.** He doesn't give feedback, he *whispers corrections* while standing uncomfortably close."
    ]
  },
  {
    id: 'lisa',
    name: 'Lisa Bettany',
    role: 'COO & Chief of "No"',
    emoji: '💼',
    image: '/team/lisa.png',
    tagline: 'The Restraint',
    toolCalls: [
      "📋 Cross-referencing 'Things Lisa Has Forbidden'...",
      "🚫 Calculating probability of Lisa saying no...",
      "📂 Locating hidden fog machine (again)...",
      "⚖️ Measuring Lisa's remaining patience...",
      "🔒 Engaging damage control protocol..."
    ],
    lines: [
      "Lisa's favourite word is 'No'—delivered with the kind of **firm, commanding authority** that makes interns go weak and executives sit down quickly.",
      "She runs the company the way she runs meetings: **tight, controlled, and with absolutely no tolerance** for anyone getting too excited.",
      "They say the only thing **tighter than her spreadsheets** is her grip—on budgets, on timelines, and on Aaron's more *adventurous* impulses.",
      "Lisa doesn't flirt. She **negotiates consent** for eye contact. HR approves of her methods.",
      "Her idea of 'letting loose' is using a **slightly bolder font** in her quarterly reports. It drives Aaron wild."
    ]
  },
  {
    id: 'neil',
    name: 'Neil Taylor',
    role: 'Head of Strategy & Professional Lingerer',
    emoji: '🍷',
    image: '/team/neil.png',
    tagline: 'The Lingerer',
    toolCalls: [
      "🍷 Selecting appropriate wine for seduction...",
      "🕐 Calculating optimal lingering duration...",
      "📞 Checking status of 2014 deal (still foreplay)...",
      "🌙 Dimming lights for strategic murmuring...",
      "🍽️ Booking intimate stakeholder encounter..."
    ],
    lines: [
      "Neil's been working the same deal since 2014. At this point it's not a business relationship—it's **foreplay with an unlimited wine budget**.",
      "He doesn't do meetings. He does **'intimate stakeholder encounters'** where the only thing getting laid is the groundwork for his next three-hour lunch.",
      "His strategy decks come with a **'viewer discretion advised'** warning, a suggestion to dim the lights, and a recommendation to *loosen your tie*.",
      "Neil's closing technique involves **lingering eye contact**, a knowing smile, and the phrase 'Let's take this somewhere more... private.' He means the private dining room.",
      "They say he could sell ice to Eskimos. Mostly because he'd **wine them, dine them**, and whisper sweet margins until they couldn't resist."
    ]
  },
  {
    id: 'angelique',
    name: 'Angelique Taylor',
    role: 'Chief Vibes Officer & Venus Energy Consultant',
    emoji: '🔮',
    image: '/team/angelique.png',
    tagline: 'The Mystic',
    toolCalls: [
      "✨ Aligning your Venus energy pathways...",
      "🔮 Consulting the cosmic pleasure centres...",
      "💫 Measuring tantric synergy levels...",
      "🕯️ Initiating sacred sensuality protocol...",
      "🌙 Channeling the divine feminine..."
    ],
    lines: [
      "Angelique insists you can't achieve peak performance without first **'opening your root chakra'**—and the way she demonstrates it has made three executives request transfers.",
      "Her wellness workshops promise to **'awaken your kundalini'** through breathwork, eye contact, and an amount of physical proximity HR describes as 'inadvisable.'",
      "She reads auras the way most people read body language: **hungrily**, leaning in close, and whispering things like 'your energy is *deliciously* blocked.'",
      "Angelique claims she can sense when someone's about to **'release their tension.'** She's usually right. It's unsettling.",
      "Her crystal healing sessions have a **100% arousal rate**—of curiosity, she insists. HR has requested she stop using that statistic."
    ]
  },
  {
    id: 'hayley',
    name: 'Hayley Nicholls',
    role: 'Senior Director of Client Experience',
    emoji: '📋',
    image: '/team/hayley.png',
    tagline: 'The Professional',
    toolCalls: [
      "📂 Updating the tribunal evidence folder...",
      "📋 Adding to Color-Coded Spreadsheet of Doom...",
      "⚠️ Calculating cringe risk assessment...",
      "🔥 Deploying professional fire extinguisher...",
      "📧 Composing legally admissible response..."
    ],
    lines: [
      "Hayley doesn't flirt with disaster—she **keeps a detailed log** of every time disaster tried to slide into her DMs, timestamped and legally admissible.",
      "Her idea of 'getting hot and heavy' is **aggressively updating the risk register** while maintaining unbroken, slightly intimidating eye contact.",
      "She's the only one in the building whose **'safe word' is 'documented precedent'**—and she's not afraid to use it.",
      "Hayley's filing system is so **tight** that interns have described it as 'dominant.' She took that as a compliment.",
      "Her version of 'talking dirty' is **reading out compliance violations** in a low, measured tone. Dan finds it strangely compelling."
    ]
  },
  {
    id: 'james',
    name: 'James Leech',
    role: 'Senior Partnerships & Artisanal Handshake Specialist',
    emoji: '🤝',
    image: '/team/james.png',
    tagline: 'The Classic',
    toolCalls: [
      "🤝 Calibrating handshake firmness...",
      "👔 Selecting vintage cufflinks...",
      "🍸 Mixing third martini...",
      "👁️ Raising one eyebrow suggestively...",
      "💼 Retrieving 1987 business card..."
    ],
    lines: [
      "James has been shaking hands and making eye contact since before it was creepy—now he's been asked to 'dial it back' but **his wrist doesn't have that setting**.",
      "His networking style is best described as **'vintage seduction'**: three martinis, one raised eyebrow, and a business card that's been in his pocket since 1987.",
      "He maintains that his handshake has always been **'firm and lingering'**—HR maintains a file on what that means.",
      "James doesn't do 'quick calls.' He does **'extended liaisons'** over brandy where handshakes last longer than some marriages.",
      "They asked him to stop winking at clients. He agreed to 'try'—the same way he 'tried' to stop wearing open-collar shirts. He didn't."
    ]
  },
  {
    id: 'sam',
    name: 'Sam Leech',
    role: 'Co-Chief Relevance Officer & Social Media Survivor',
    emoji: '📱',
    image: '/team/sam.png',
    tagline: 'The Witness',
    toolCalls: [
      "📱 Drafting suggestive LinkedIn caption...",
      "😰 Calculating recovery time from last post...",
      "🏭 Making Slough sound arousing (failing)...",
      "📸 Screening for accidental innuendo...",
      "🔥 Managing viral disaster potential..."
    ],
    lines: [
      "Sam's greatest professional achievement was captioning a post **'Come... to Slough'** and only needing one therapy session afterwards.",
      "He's responsible for making Slough sound sexy. His best effort: **'Slough: We'll take you all the way.'** Marketing said no. HR said absolutely not.",
      "His LinkedIn tagline reads 'Making Synergy Happen.' What it doesn't say is that he's **accidentally posted thirst traps** of the office three times.",
      "Sam once wrote **'Our services go deeper than the competition.'** Legal made him change it. The screenshot lives forever in the group chat.",
      "His content strategy meeting notes are a **minefield of accidental double entendres**. Dan audits them weekly. Dan needs therapy too."
    ]
  },
  {
    id: 'riccardo',
    name: 'Riccardo Leech',
    role: 'Chief Disruption Officer & Sommelier of Seduction',
    emoji: '🍷',
    image: '/team/leech/riccardo_pitch.jpg',
    tagline: 'The Disruptor',
    toolCalls: [
      "🍷 Swirling wine seductively...",
      "👔 Adjusting roll-neck for maximum effect...",
      "👀 Initiating intense Mediterranean gaze...",
      "💋 Preparing to whisper in Italian...",
      "😏 Calculating cheekbone impact..."
    ],
    lines: [
      "Riccardo doesn't drink wine—he **makes love to it with his eyes**, swirls it like he's undressing it, and whispers *'you'll do'* in Italian before taking it to his lips.",
      "His roll-neck collection isn't a wardrobe choice. It's a commitment to **covering everything except his intentions**—which are always visible.",
      "He's been described as **'aggressively Mediterranean'** by HR after he insisted on kissing both cheeks during performance reviews. And lingering.",
      "Riccardo's business cards smell of **sandalwood and poor decisions**. He hands them out like promises. Uncle James is still recovering.",
      "His wine pairings are legendary: **'This Merlot pairs well with eye contact, dim lighting, and the dissolution of professional boundaries.'**"
    ]
  },
  {
    id: 'emma',
    name: 'Emma Leech',
    role: 'Co-Chief Relevance Officer & Director of Executive Presence',
    emoji: '✨',
    image: '/team/leech/emma_ballroom.jpg',
    tagline: 'The Arrival',
    toolCalls: [
      "👗 Coordinating slow-motion entrance...",
      "💎 Selecting statement necklace for dominance...",
      "👏 Pausing for applause (mandatory)...",
      "🎬 Buffering glow-up transformation...",
      "👀 Locating whoever forgot to clap..."
    ],
    lines: [
      "Emma doesn't enter rooms—she **arrives**, waits for the applause, then makes devastating eye contact with whoever forgot to clap until they feel *personally exposed*.",
      "Her transformation framework requires every presentation to have a **'big reveal.'** Usually it's just her, standing there, being so present that HR gets nervous.",
      "She wears **statement necklaces** to meetings because subtlety is for people who haven't perfected the art of making a CFO lose their train of thought mid-sentence.",
      "Emma's slow-motion entrance has been clocked at **12 seconds of pure psychological dominance**. Riccardo times it. Everyone watches.",
      "Her idea of 'dressing down' is **slightly smaller diamonds**. It still makes half the room forget what they were saying."
    ]
  },
  {
    id: 'katrina',
    name: 'Katrina Dawson',
    role: 'CFO (Strategic Sabbatical in Greece)',
    emoji: '🇬🇷',
    image: '/team/katrina.jpg',
    tagline: 'The Absent',
    toolCalls: [
      "📮 Intercepting latest postcard from Greece...",
      "🚫 Translating 'NO' from seventeen languages...",
      "☀️ Measuring disapproval levels (remote)...",
      "✈️ Calculating safe return distance...",
      "📉 Blocking budget requests from beach..."
    ],
    lines: [
      "Katrina's postcards from Greece contain three things: sunshine, sea views, and the word **'NO' written so large** it's visible from low orbit. And still somehow arousing in its authority.",
      "She left the moment she heard 'sensual rebranding' near 'Q4 budget.' **The numbers don't lie. Neither does her tan.** Neither does the restraining order she's considering.",
      "Even from 2,000 miles away, her budget rejections arrive with **the same devastating firmness**. Aaron says it's 'like being denied by a Greek goddess.' Dan filed that comment.",
      "Katrina's out-of-office reply is four words: **'No. Absolutely not. Greece.'** People still find it strangely compelling. The confidence. The brevity. *The power.*",
      "Her spreadsheets were always tight, but now they come with **sun-kissed margins** and a note that says 'I'm watching you from the Aegean. Behave.'"
    ]
  },
  {
    id: 'dan',
    name: 'Dan Dawson',
    role: 'Head of Compliance, Risk & Chief Decency Officer',
    emoji: '⚖️',
    image: '/team/dan.png',
    tagline: 'The Objection',
    toolCalls: [
      "📋 Filing formal objection #48...",
      "🚫 Updating Black List of Prohibited Taglines...",
      "⚠️ Flagging this conversation for review...",
      "📂 Adding to 'Things You Cannot Say'...",
      "🔒 Engaging decency protocols..."
    ],
    lines: [
      "Dan's filed so many objections this quarter that HR's started rating them: **'Full-bodied disapproval with notes of exasperation and a finish of resigned arousal.'**",
      "His 'Black List of Prohibited Taglines' has its own section now: **'Things You Cannot Say About Roll-Necks.'** It's seventeen pages. He enjoyed writing it.",
      "Dan's the only person who can say **'That's inappropriate'** in a way that sounds like a threat, a promise, and an invitation all at once. It's confusing. It's effective.",
      "He reads compliance documentation the way others read **erotica**—slowly, thoroughly, finding violations in places nobody else thought to look. It's his love language.",
      "His resignation letter is on draft 48. Each version is **longer, more detailed, and strangely more intimate**. He's not leaving. He just enjoys the process."
    ]
  },
  {
    id: 'pete',
    name: 'Pete Nicholls',
    role: 'Non-Executive Ambassador of Unsolicited Charm',
    emoji: '☕',
    image: '/team/pete.png',
    tagline: 'The Dinosaur',
    isGlitchy: true,
    toolCalls: [
      "📠 Connecting to fax machine...",
      "☎️ Dialling rotary phone...",
      "🇮🇳 Locating bloke in India who types these...",
      "💾 Loading from floppy disk...",
      "📺 Adjusting CRT monitor...",
      "🚬 Taking cigarette break (indoors)...",
      "🍺 Expensing fourth pint..."
    ],
    lines: [
      "Look, this 'AI' nonsense—it's just **a bloke in India typing very fast**, isn't it? Don't try to tell me otherwise. I've seen how the sausage is made.",
      "Back in my day, we didn't need 'consent forms' for the Christmas party. **You just had a few drinks and saw what happened.** HR didn't even exist! Glorious times.",
      "⚠️ **[HR REDACTION IN PROGRESS]** ...and that's why the secretary— **[CONTENT REMOVED BY LEGAL]** ...but nowadays you can't even— **[FLAGGED FOR REVIEW]**",
      "These young people and their 'boundaries.' In 1987 I once **[REMAINDER OF ANECDOTE CENSORED BY AUTOMATED DECENCY FILTER]** ...and everyone applauded!",
      "This website isn't 'artificial intelligence,' love. **It's just a very elaborate fax.** I should know, I built the original system. Well, I supervised. From the pub.",
      "They say I'm 'out of touch.' I say I'm **vintage**. Like a fine wine. Or those magazines I definitely threw away when Hayley asked.",
      "⚠️ **[SYSTEM ALERT: PETE.EXE HAS ENCOUNTERED A DECENCY VIOLATION]** ...attempting recovery... ...loading 1980s values... ...ERROR: CANNOT DISPLAY IN MODERN WORKPLACE..."
    ]
  }
];

// ============================================
// AWARDS DATA - SULTRY EDITION
// ============================================

const AWARDS = [
  { name: 'Aaron Bettany', award: 'Most Committed to the Bit (The Sultry Pivot)', icon: <Heart /> },
  { name: 'Lisa Bettany', award: 'Outstanding Achievement in Keeping a Straight Face', icon: <Crown /> },
  { name: 'Neil Taylor', award: 'Architect of Desperation (The Sex Sells Strategy)', icon: <Flame /> },
  { name: 'Angelique Taylor', award: 'Best Use of Mood Lighting in a Professional Setting', icon: <Sparkles /> },
  { name: 'Hayley Nicholls', award: 'Most Likely to Sue (Affectionately)', icon: <MessageCircle /> },
  { name: 'Pete Nicholls', award: 'Steadfast Refusal to Participate Award', icon: <Skull /> },
  { name: 'James Leech', award: 'Lifetime Achievement in Unnecessary Winking', icon: <Eye /> },
  { name: 'Sam Leech', award: 'Bravest Social Media Caption ("Come... to Slough")', icon: <TrendingDown /> },
  { name: 'Katrina Dawson', award: 'Best Use of Postcards to Express Professional Horror', icon: <Newspaper /> },
  { name: 'Dan Dawson', award: 'Most Objections Filed in a Single Quarter (47)', icon: <ShieldCheck /> },
  { name: 'Riccardo Leech', award: 'Outstanding Roll-Neck Magnetism', icon: <Star /> },
  { name: 'Emma Leech', award: 'Best Kitchen-to-Boardroom Transformation', icon: <Rocket /> }
];

// ============================================
// CHRISTMAS PARTY AGENDA - SULTRY EDITION
// ============================================

const PARTY_AGENDA = [
  { time: '18:00', event: 'Doors Open / Dramatic Entrances Begin', icon: <Gift />, note: 'Slow-motion arrivals encouraged' },
  { time: '18:30', event: 'Welcome Drinks & Atmospheric Fog', icon: <Droplets />, note: 'Wind machine on standby for hair moments' },
  { time: '19:00', event: 'Aaron\'s Vision 2027: "The Year of Deeper Allure"', icon: <Eye />, note: 'Mood lighting. Dramatic pauses. Lisa sighing.' },
  { time: '19:45', event: 'The Leech Dynasty Catwalk Introduction', icon: <Users />, note: 'Riccardo & Emma\'s "Sultry Disruptor Manifesto"' },
  { time: '20:00', event: 'Intimate Three-Course Strategic Dinner', icon: <Utensils />, note: 'Candlelit. Wine pairings by Riccardo. Whispered courses.' },
  { time: '21:00', event: 'Annual Awards: "Excellence in Sensuality"', icon: <Trophy />, note: 'Dan reading legal disclaimers between each award' },
  { time: '21:45', event: 'Angelique\'s "Awakening Your Inner Brand Magnetism" Session', icon: <Sparkles />, note: 'Participation optional. Judgement guaranteed. Crystals provided.' },
  { time: '22:00', event: 'Live Music & Slow-Motion Dancing', icon: <Music />, note: 'Pete reluctantly DJing. Everything in half-speed.' },
  { time: '22:30', event: 'Photo Booth: "Fragrance Campaign Energy"', icon: <Camera />, note: 'Props: wind machine, gauze, meaningful looks' },
  { time: '23:00', event: 'Emergency Wine Protocol: Operation Allure', icon: <GlassWater />, note: 'Synergy levels critical. Smoulder increasing.' },
  { time: '23:30', event: 'Katrina Video Call From Greece', icon: <Mic />, note: 'Expected content: "WHAT HAVE YOU DONE TO MY COMPANY"' },
  { time: '00:00', event: 'Dan\'s Closing Legal Disclaimers', icon: <ShieldAlert />, note: 'All statements non-binding. All smouldering non-contractual.' },
  { time: '00:30', event: 'Tactical Retreat to Local Pub', icon: <MapPin />, note: 'Normal clothes. Normal lighting. Normal behaviour. Finally.' }
];

// ============================================
// SHARE PRICE DATA
// ============================================

const generateSharePrice = () => {
  const basePrice = 847.23;
  const variance = (Math.random() - 0.5) * 100;
  return (basePrice + variance).toFixed(2);
};

// ============================================
// ORG CHART
// ============================================

const ORG_STRUCTURES = [
  {
    name: 'Official Structure (Q4 2026)',
    structure: [
      { level: 0, people: ['Aaron Bettany (CEO & Chief Smoulder)'] },
      { level: 1, people: ['Riccardo Leech (CDO)', 'Lisa Bettany (COO/CFO)', 'Dan Dawson (Compliance & Decency)'] },
      { level: 2, people: ['Emma Leech', 'Angelique Taylor', 'Hayley Nicholls', 'Pete Nicholls'] },
      { level: 3, people: ['James Leech', 'Sam Leech', 'Neil Taylor'] },
      { level: 4, people: ['Katrina (Greece, Sending Warnings)', 'The Fog Machine (Hidden)'] }
    ]
  },
  {
    name: 'Actual Power Structure',
    structure: [
      { level: 0, people: ['Lisa Bettany (Secretly Runs Everything, Hides Fog Machine)'] },
      { level: 1, people: ['Hayley (Clients)', 'Katrina (From Greece, Via Alarmed Postcards)'] },
      { level: 2, people: ['Aaron (Vibes & Smouldering)', 'Dan (Objecting)', 'Angelique (Mood Lighting)'] },
      { level: 3, people: ['The Leech Dynasty (Hired for Cheekbones)', 'Pete (Refusing to Participate)'] },
      { level: 4, people: ['Neil (The Pub, Murmuring)', 'Everyone Else (Confused)'] }
    ]
  },
  {
    name: 'The Sultry Hierarchy',
    structure: [
      { level: 0, people: ['Riccardo Leech (Roll-Neck Emperor)'] },
      { level: 1, people: ['Emma Leech (Glow-Up Queen)', 'Angelique (Venus Energy)'] },
      { level: 2, people: ['Aaron (Visionary)', 'James (Classic Allure)', 'Wine'] },
      { level: 3, people: ['Neil (Slow-Burn Seduction)', 'Sam (Reluctant Participant)'] },
      { level: 4, people: ['Everyone Who Refused to Smoulder'] }
    ]
  },
  {
    name: 'What Katrina Sees From Greece',
    structure: [
      { level: 0, people: ['A NIGHTMARE'] },
      { level: 1, people: ['Fog Machines', 'Wind Machines', 'Wine Expenses'] },
      { level: 2, people: ['Roll-Necks', 'Diamonds', 'Mood Lighting'] },
      { level: 3, people: ['"Strategic Seduction"', '"Intimate Stakeholder Encounters"'] },
      { level: 4, people: ['Her Will to Return (Missing)'] }
    ]
  }
];

const STRATEGY_CONTENT = {
  header: "A. Bettany Global Inc. has pivoted to Sultry Synergy.",
  intro: "In 2026, facing what Neil Taylor described as 'desperate times in the agency space,' the company made a bold strategic decision: Operation Bring Sexy Back (To Consulting). The rebrand to 'Sultry Synergy' represents either the most innovative pivot in Thames Valley consulting history, or a collective breakdown. The jury—and HR—remain undecided.",
  indicators: [
    { title: "Commitment to the Bit", text: "Leadership has fully committed to the sultry rebrand, with the notable exception of Lisa, Hayley, Pete, Katrina (via postcard), and Dan (via formal objection)." },
    { title: "New Talent Acquisition", text: "The hiring of Riccardo and Emma Leech specifically for their 'fragrance campaign energy' represents a bold new direction in recruitment." },
    { title: "Atmospheric Investment", text: "Mood lighting has been installed across all offices. A fog machine was purchased, hidden by Lisa, found by Aaron, and re-hidden by Lisa." },
    { title: "Market Differentiation", text: "No other Thames Valley consultancy is describing their services as 'intimate' or 'whispered.' This is either a competitive advantage or a warning sign." },
    { title: "Staff Engagement", text: "Staff are definitely engaged. Some are engaged with HR. Some are engaged in writing resignation letters. All are engaged." }
  ],
  limitations: [
    "Several key staff members are participating 'under duress.'",
    "The CFO is on sabbatical in Greece and sends only alarmed postcards.",
    "Dan has filed 47 formal objections this quarter alone.",
    "Pete refuses to make anything 'sexier' and has gone to the café indefinitely.",
    "The phrase 'Come... to Slough' tested poorly with focus groups."
  ],
  verdict: "A. Bettany Global Inc. has demonstrated that when traditional consulting strategies fail, there is always... this. The 'Sultry Synergy' rebrand may not achieve market dominance, but it has achieved something arguably more memorable: making everyone involved deeply uncomfortable in an entertaining way. Here's to 2027: The Year of Deeper Allure. (Legal disclaimer: Dan has not approved this verdict.)"
};

function App() {
  return <MotionConfig reducedMotion="user"><BettanySite /></MotionConfig>;
}

function BettanySite() {
  const [currentView, setCurrentView] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLButtonElement>(null);
  const navigate = (view: string) => {
    if (mobileMenuOpen && mobileMenuRef.current?.getClientRects().length) {
      mobileMenuRef.current.focus({ preventScroll: true });
    }
    setCurrentView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };
  const [pivoted, setPivoted] = useState(false);
  const [synergy, setSynergy] = useState(85);
  const retrograde = true; // Always in retrograde for maximum drama
  const [chaosMode, setChaosMode] = useState(false);
  const [copilotMessages, setCopilotMessages] = useState<{type: 'user' | 'bot' | 'glitch', text: string}[]>([]);
  const [copilotInput, setCopilotInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [currentThinkingStep, setCurrentThinkingStep] = useState('');
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterData | null>(null);
  const [characterLineIndex, setCharacterLineIndex] = useState(0);
  const [sharePrice, setSharePrice] = useState(generateSharePrice());
  const [shareTrend, setShareTrend] = useState<'up' | 'down'>('up');
  const [currentOrgChart, setCurrentOrgChart] = useState(0);
  const pressReleaseRef = useRef<HTMLDialogElement>(null);
  const pressReleaseTriggerRef = useRef<HTMLButtonElement>(null);
  const pressReleaseCloseRef = useRef<HTMLButtonElement>(null);
  const [smoulderLevel, setSmoulderLevel] = useState(73);
  const copilotEndRef = useRef<HTMLDivElement>(null);
  const heroInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setSynergy(prev => {
        const next = Math.min(110, Math.max(0, prev + (Math.random() * 20 - 10)));
        if (next > 100) setChaosMode(true);
        return next;
      });
      setSmoulderLevel(prev => Math.min(100, Math.max(0, prev + (Math.random() * 10 - 5))));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (chaosMode) {
      const timer = setTimeout(() => {
        setChaosMode(false);
        setSynergy(85);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [chaosMode]);

  useEffect(() => {
    const interval = setInterval(() => {
      const newPrice = generateSharePrice();
      setShareTrend(parseFloat(newPrice) > parseFloat(sharePrice) ? 'up' : 'down');
      setSharePrice(newPrice);
    }, 3000);
    return () => clearInterval(interval);
  }, [sharePrice]);

  const messagesContainerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    // Only scroll within the messages container, not the whole page
    // Skip scrolling if no messages yet
    if (copilotMessages.length === 0) return;
    const container = messagesContainerRef.current;
    if (!container) return;
    // Only auto-scroll if user is already near the bottom (within 100px)
    const isNearBottom = container.scrollHeight - container.scrollTop - container.clientHeight < 100;
    if (isNearBottom) {
      copilotEndRef.current?.scrollIntoView({ 
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        block: 'nearest'
      });
    }
  }, [copilotMessages]);

  const handleCopilotSubmit = async () => {
    if (!copilotInput.trim() || isTyping || !selectedCharacter) return;
    
    setCopilotMessages(prev => [...prev, { type: 'user', text: copilotInput }]);
    setCopilotInput('');
    setIsTyping(true);
    
    const char = selectedCharacter;
    
    // Simulate thinking steps with character-specific tool calls
    const numSteps = char.isGlitchy ? 6 + Math.floor(Math.random() * 4) : 3 + Math.floor(Math.random() * 3);
    const shuffledTools = [...char.toolCalls].sort(() => Math.random() - 0.5);
    
    for (let i = 0; i < numSteps; i++) {
      setCurrentThinkingStep(shuffledTools[i % shuffledTools.length]);
      await new Promise(resolve => setTimeout(resolve, char.isGlitchy ? 400 + Math.random() * 600 : 500 + Math.random() * 400));
    }
    
    setCurrentThinkingStep('');
    
    // Get the next line in cycle
    const lineIdx = characterLineIndex % char.lines.length;
    const response = char.lines[lineIdx];
    setCharacterLineIndex(prev => prev + 1);
    
    // For Pete, sometimes add glitch effects
    if (char.isGlitchy && Math.random() > 0.5) {
      setCopilotMessages(prev => [...prev, { type: 'glitch', text: '⚠️ **[DECENCY FILTER ENGAGING...]**' }]);
      await new Promise(resolve => setTimeout(resolve, 300));
    }
    
    // Stream the response with typing effect
    const words = response.split(' ');
    let currentText = '';
    
    for (let i = 0; i < words.length; i++) {
      currentText += (i === 0 ? '' : ' ') + words[i];
      
      // For Pete, randomly glitch mid-sentence
      if (char.isGlitchy && words[i].includes('[') && words[i].includes(']')) {
        setCopilotMessages(prev => {
          const newMessages = [...prev];
          const lastMsg = newMessages[newMessages.length - 1];
          if (lastMsg && lastMsg.type === 'bot') {
            lastMsg.text = currentText;
            return [...newMessages];
          }
          return [...newMessages, { type: 'bot', text: currentText }];
        });
        await new Promise(resolve => setTimeout(resolve, 200));
        continue;
      }
      
      setCopilotMessages(prev => {
        const newMessages = [...prev];
        const lastMsg = newMessages[newMessages.length - 1];
        if (lastMsg && lastMsg.type === 'bot') {
          lastMsg.text = currentText;
          return [...newMessages];
        }
        return [...newMessages, { type: 'bot', text: currentText }];
      });
      await new Promise(resolve => setTimeout(resolve, 30 + Math.random() * 50));
    }
    
    // For Pete, sometimes add aftermath glitch
    if (char.isGlitchy && Math.random() > 0.6) {
      await new Promise(resolve => setTimeout(resolve, 500));
      setCopilotMessages(prev => [...prev, { type: 'glitch', text: '⚠️ HR has been automatically notified.' }]);
    }
    
    setIsTyping(false);
  };
  
  const handleSelectCharacter = (char: CharacterData) => {
    setSelectedCharacter(char);
    setCharacterLineIndex(0);
    setCopilotMessages([]);
  };
  
  const handleBackToSelect = () => {
    setSelectedCharacter(null);
    setCopilotMessages([]);
    setCharacterLineIndex(0);
  };

  const cycleOrgChart = () => {
    setCurrentOrgChart(prev => (prev + 1) % ORG_STRUCTURES.length);
  };

  return (
    <div className={`pivot-animation ${pivoted ? 'pivoted' : ''} ${chaosMode ? 'shake' : ''}`}>
      {/* Chaos Marquee */}
      <div className="marquee" style={{ background: 'var(--corporate-navy)', borderBottom: '1px solid var(--corporate-gold)' }}>
        <p>
          🔥 OPERATION SULTRY SYNERGY IS GO • RICCARDO DEPLOYED WITH MAXIMUM ROLL-NECK • EMMA'S GLOW-UP FRAMEWORK NOW MANDATORY • FOG MACHINE LOCATION: CLASSIFIED • DAN HAS FILED 47 OBJECTIONS • KATRINA'S LATEST POSTCARD: "ABSOLUTELY NOT" • NEIL WHISPERING ALL COMMUNICATIONS • PETE IN THE CAFÉ (REFUSING TO SMOULDER) • COME... TO SLOUGH • MERCURY IN RETROGRADE • MOOD LIGHTING AT 100% • 🔥
        </p>
      </div>

      {/* Navigation */}
      <nav className="site-nav" aria-label="Main navigation" onKeyDown={event => {
        if (event.key === 'Escape' && mobileMenuOpen) {
          setMobileMenuOpen(false);
          mobileMenuRef.current?.focus();
        }
      }} style={{ padding: '0.8rem 2rem', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, background: chaosMode ? 'rgba(197, 160, 89, 0.2)' : 'rgba(10, 25, 47, 0.95)', backdropFilter: 'blur(10px)', zIndex: 100 }}>
        <button type="button" className="site-brand" aria-label="A. Bettany Global home" onClick={() => navigate('home')}>
          <img src="/logo.jpg" alt="" className={`company-logo ${chaosMode ? 'flicker' : ''}`} />
          <div>
            <span className="synergy-text" style={{ fontSize: '1.1rem', display: 'block' }}>A. Bettany Global</span>
            <span style={{ fontSize: '0.65rem', color: 'var(--corporate-gold)', letterSpacing: '2px' }}>SULTRY SYNERGY EDITION</span>
          </div>
        </button>
        <button type="button" className="menu-toggle" ref={mobileMenuRef} aria-expanded={mobileMenuOpen}
          aria-controls="site-navigation-links" onClick={() => setMobileMenuOpen(open => !open)}>
          {mobileMenuOpen ? 'Close menu' : 'Menu'}
        </button>
        <div id="site-navigation-links" className="site-nav-links" data-open={mobileMenuOpen}>
          <button
            type="button"
            onClick={() => navigate('disruptors')}
            aria-current={currentView === 'disruptors' ? 'page' : undefined}
            style={{ background: 'transparent', border: 0, padding: 0, font: 'inherit', color: currentView === 'disruptors' ? 'var(--corporate-gold)' : 'inherit' }}
            className="nav-link"
          >
            🔥 THE ARRIVALS
          </button>
          <button
            type="button"
            onClick={() => navigate('strategy')}
            aria-current={currentView === 'strategy' ? 'page' : undefined}
            style={{ background: 'transparent', border: 0, padding: 0, font: 'inherit', color: currentView === 'strategy' ? 'var(--corporate-gold)' : 'inherit' }}
            className="nav-link"
          >
            STRATEGY
          </button>
          <button
            type="button"
            onClick={() => navigate('vibes')}
            aria-current={currentView === 'vibes' ? 'page' : undefined}
            style={{ background: 'transparent', border: 0, padding: 0, font: 'inherit', color: currentView === 'vibes' ? 'var(--corporate-gold)' : 'inherit' }}
            className="nav-link"
          >
            VIBES
          </button>
          <button
            type="button"
            onClick={() => navigate('party')}
            aria-current={currentView === 'party' ? 'page' : undefined}
            style={{ background: 'transparent', border: 0, padding: 0, font: 'inherit', color: currentView === 'party' ? 'var(--corporate-gold)' : 'inherit' }}
            className="nav-link"
          >
            🎄 PARTY
          </button>
          <button
            onClick={() => setPivoted(!pivoted)}
            className={chaosMode ? 'urgent-blink' : ''}
            style={{ padding: '0.5rem 1rem', fontSize: '0.7rem', background: chaosMode ? '#ff4d4d' : 'var(--corporate-gold)' }}
          >
            {pivoted ? 'UN-PIVOT' : 'PIVOT NOW'}
          </button>
        </div>
      </nav>

      {/* Share Price Ticker */}
      <div className="site-ticker" style={{ background: 'var(--corporate-blue)', padding: '0.5rem 2rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '2rem', fontSize: '0.8rem', borderBottom: '1px solid var(--glass-border)', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ color: 'var(--corporate-gray)' }}>ABG:</span>
          <span style={{ fontWeight: 700, color: shareTrend === 'up' ? '#4ade80' : '#f87171' }}>
            £{sharePrice}
          </span>
          {shareTrend === 'up' ? <ArrowUp size={14} color="#4ade80" /> : <ArrowDown size={14} color="#f87171" />}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ color: 'var(--corporate-gray)' }}>SYNERGY:</span>
          <span style={{ fontWeight: 700, color: 'var(--corporate-gold)' }}>{synergy.toFixed(1)}%</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ color: 'var(--corporate-gray)' }}>SMOULDER:</span>
          <span style={{ fontWeight: 700, color: smoulderLevel > 80 ? '#f87171' : 'var(--corporate-gold)' }}>{smoulderLevel.toFixed(0)}%</span>
          {smoulderLevel > 80 && <Flame size={14} color="#f87171" className="urgent-blink" />}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ color: 'var(--corporate-gray)' }}>MERCURY:</span>
          <span style={{ fontWeight: 700, color: retrograde ? '#f87171' : '#4ade80' }}>
            {retrograde ? 'RETROGRADE' : 'ALIGNED'}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ color: 'var(--corporate-gray)' }}>FOG:</span>
          <span style={{ fontWeight: 700, color: '#4ade80' }}>DEPLOYED</span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {currentView === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Hero Section - SeduceAI™ Agentic Desire Engine */}
            <header className="hero-gradient" style={{ textAlign: 'center', padding: '4rem 2rem 6rem', position: 'relative', minHeight: '100vh' }}>
              <div className="hero-fog"></div>
              {chaosMode && (
                <div style={{ position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)', fontSize: '10rem', opacity: 0.1, pointerEvents: 'none', color: 'var(--corporate-gold)' }}>
                  CHAOS
                </div>
              )}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ position: 'relative', zIndex: 1 }}
              >
                <div className="badge" style={{ background: '#ff4d4d', color: 'white', marginBottom: '0.75rem', padding: '0.4rem 0.8rem', fontSize: '0.7rem' }}>
                  🔥 OPERATION SULTRY SYNERGY IS GO 🔥
                </div>
                <h1 className={`shimmer-text ${chaosMode ? 'flicker' : ''}`} style={{ fontSize: 'min(8vw,3.5rem)', marginBottom: '0.5rem', lineHeight: 1.1 }}>
                  {chaosMode ? 'SMOULDER OVERLOAD' : 'Come... To Synergy'}
                </h1>
                <p style={{ maxWidth: '600px', margin: '0 auto 2rem', fontSize: '1rem', color: 'var(--corporate-gray)' }}>
                  When traditional consulting strategies fail, there's always... this.
                </p>

                {/* HERO SEDUCEAI COPILOT - CHARACTER SELECT */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="glass-card hero-copilot"
                  style={{
                    maxWidth: '900px',
                    margin: '0 auto 2rem',
                    padding: '0',
                    overflow: 'hidden',
                    border: '2px solid var(--corporate-gold)',
                    background: 'rgba(10, 25, 47, 0.95)',
                    backdropFilter: 'blur(20px)',
                    textAlign: 'left'
                  }}
                >
                  {/* Copilot Header */}
                  <div style={{ 
                    padding: '1rem 1.5rem', 
                    borderBottom: '1px solid var(--glass-border)', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between',
                    background: selectedCharacter?.isGlitchy ? 'rgba(255, 77, 77, 0.2)' : 'rgba(197, 160, 89, 0.1)',
                    flexWrap: 'wrap',
                    gap: '0.5rem'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      {selectedCharacter && (
                        <button
                          onClick={handleBackToSelect}
                          style={{ background: 'transparent', border: 'none', padding: '0.25rem', color: 'var(--corporate-gray)', cursor: 'pointer' }}
                          title="Back to character select"
                        >
                          <ChevronRight size={18} style={{ transform: 'rotate(180deg)' }} />
                        </button>
                      )}
                      <div style={{ 
                        width: '36px', 
                        height: '36px', 
                        borderRadius: '50%', 
                        background: selectedCharacter?.isGlitchy ? 'linear-gradient(135deg, #ff4d4d, #ff0000)' : 'linear-gradient(135deg, var(--corporate-gold), #ff4d4d)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        overflow: 'hidden'
                      }}>
                        {selectedCharacter ? (
                          <img src={selectedCharacter.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        ) : (
                          <Bot size={20} color="white" />
                        )}
                      </div>
                      <div>
                        <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800, color: selectedCharacter?.isGlitchy ? '#ff4d4d' : 'var(--corporate-gold)' }}>
                          {selectedCharacter ? `${selectedCharacter.emoji} ${selectedCharacter.name}` : 'SeduceAI™ 69.0'}
                        </h2>
                        <p style={{ margin: 0, fontSize: '0.65rem', color: 'var(--corporate-gray)', letterSpacing: '1px' }}>
                          {selectedCharacter ? selectedCharacter.role : 'CHOOSE YOUR FIGHTER • AGENTIC DESIRE ENGINE'}
                        </p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <span className="badge urgent-blink" style={{ background: '#4ade80', color: 'var(--corporate-navy)', fontSize: '0.6rem', margin: 0 }}>LIVE</span>
                      {selectedCharacter?.isGlitchy ? (
                        <span className="badge urgent-blink" style={{ background: '#ff4d4d', color: 'white', fontSize: '0.6rem', margin: 0 }}>⚠️ HR ALERT</span>
                      ) : (
                        <span className="badge" style={{ background: 'rgba(255,77,77,0.2)', color: '#ff4d4d', fontSize: '0.6rem', margin: 0 }}>UNHINGED MODE</span>
                      )}
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    {!selectedCharacter ? (
                      /* CHARACTER SELECT GRID */
                      <motion.div
                        key="select"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{ padding: '1.5rem' }}
                      >
                        <p style={{ textAlign: 'center', color: 'var(--corporate-light)', marginBottom: '1rem', fontSize: '1rem' }}>
                          🔥 Choose your team member to engage with:
                        </p>
                        <div style={{ 
                          display: 'grid', 
                          gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', 
                          gap: '0.75rem',
                          marginBottom: '1rem'
                        }}>
                          {SEDUCEAI_CHARACTERS.map((char) => (
                            <motion.button
                              key={char.id}
                              onClick={() => handleSelectCharacter(char)}
                              whileHover={{ scale: 1.05, borderColor: 'var(--corporate-gold)' }}
                              whileTap={{ scale: 0.98 }}
                              style={{
                                background: char.isGlitchy ? 'rgba(255, 77, 77, 0.1)' : 'var(--glass)',
                                border: char.isGlitchy ? '2px solid rgba(255, 77, 77, 0.5)' : '1px solid var(--glass-border)',
                                borderRadius: '12px',
                                padding: '0.75rem 0.5rem',
                                cursor: 'pointer',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: '0.5rem',
                                color: 'var(--corporate-light)',
                                transition: 'all 0.2s ease'
                              }}
                            >
                              <div style={{
                                width: '50px',
                                height: '50px',
                                borderRadius: '50%',
                                overflow: 'hidden',
                                border: char.isGlitchy ? '2px solid #ff4d4d' : '2px solid var(--corporate-gold)',
                                opacity: char.isGlitchy ? 0.8 : 1,
                                filter: char.isGlitchy ? 'grayscale(0.3)' : 'none'
                              }}>
                                <img 
                                  src={char.image} 
                                  alt={char.name}
                                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                              </div>
                              <span style={{ fontSize: '0.75rem', fontWeight: 600, textAlign: 'center' }}>
                                {char.emoji} {char.name.split(' ')[0]}
                              </span>
                              <span style={{ fontSize: '0.6rem', color: 'var(--corporate-gray)', textAlign: 'center' }}>
                                {char.tagline}
                              </span>
                            </motion.button>
                          ))}
                        </div>
                        <p style={{ textAlign: 'center', color: '#ff4d4d', fontSize: '0.75rem', fontStyle: 'italic' }}>
                          ⚠️ Warning: Contains Carry On levels of innuendo. Partners will see this at the party.
                        </p>
                      </motion.div>
                    ) : (
                      /* CHAT INTERFACE */
                      <motion.div
                        key="chat"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        {/* Messages Area */}
                        <div 
                          ref={messagesContainerRef}
                          role="log"
                          aria-live="polite"
                          aria-label={`Chat with ${selectedCharacter.name}`}
                          style={{ 
                            minHeight: '200px', 
                            maxHeight: '350px', 
                            overflowY: 'auto', 
                            padding: '1rem 1.5rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.75rem'
                          }}>
                          {copilotMessages.length === 0 && (
                            <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                              <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>{selectedCharacter.emoji}</div>
                              <p style={{ color: 'var(--corporate-light)', fontSize: '1rem', marginBottom: '0.5rem' }}>
                                You've selected <strong>{selectedCharacter.name}</strong>
                              </p>
                              <p style={{ color: 'var(--corporate-gray)', fontSize: '0.85rem', fontStyle: 'italic' }}>
                                "{selectedCharacter.tagline}"
                              </p>
                              <p style={{ color: selectedCharacter.isGlitchy ? '#ff4d4d' : 'var(--corporate-gold)', fontSize: '0.75rem', marginTop: '1rem' }}>
                                {selectedCharacter.isGlitchy ? '⚠️ WARNING: This character may cause HR violations' : 'Type anything to receive their wisdom...'}
                              </p>
                            </div>
                          )}
                          {copilotMessages.map((msg, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                            >
                              {msg.type === 'user' && (
                                <div style={{
                                  alignSelf: 'flex-end',
                                  background: 'var(--corporate-gold)',
                                  color: 'var(--corporate-navy)',
                                  padding: '0.75rem 1rem',
                                  borderRadius: '12px 12px 0 12px',
                                  maxWidth: '85%',
                                  marginLeft: 'auto',
                                  fontSize: '0.9rem',
                                  fontWeight: 500,
                                  overflowWrap: 'anywhere'
                                }}>
                                  {msg.text}
                                </div>
                              )}
                              {msg.type === 'bot' && (
                                <div style={{
                                  background: selectedCharacter.isGlitchy ? 'rgba(255, 77, 77, 0.1)' : 'var(--glass)',
                                  border: selectedCharacter.isGlitchy ? '1px solid rgba(255, 77, 77, 0.3)' : '1px solid var(--glass-border)',
                                  padding: '1rem 1.25rem',
                                  borderRadius: '12px 12px 12px 0',
                                  maxWidth: '100%',
                                  fontSize: '0.9rem',
                                  lineHeight: 1.7
                                }}>
                                  <span style={{ marginRight: '0.5rem' }}>{selectedCharacter.emoji}</span>
                                  <span dangerouslySetInnerHTML={{ __html: msg.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>') }} />
                                </div>
                              )}
                              {msg.type === 'glitch' && (
                                <motion.div
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: [0, 1, 0.5, 1] }}
                                  style={{
                                    background: 'rgba(255, 77, 77, 0.2)',
                                    border: '1px solid #ff4d4d',
                                    padding: '0.5rem 1rem',
                                    borderRadius: '8px',
                                    fontSize: '0.8rem',
                                    color: '#ff4d4d',
                                    fontFamily: 'monospace'
                                  }}
                                >
                                  {msg.text}
                                </motion.div>
                              )}
                            </motion.div>
                          ))}
                          {/* Thinking indicator with accessible status */}
                          <div role="status" aria-live="polite" aria-atomic="true">
                            {isTyping && currentThinkingStep && (
                              <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '0.5rem',
                                  padding: '0.5rem 0.75rem',
                                  background: selectedCharacter.isGlitchy ? 'rgba(255, 77, 77, 0.1)' : 'rgba(197, 160, 89, 0.1)',
                                  borderRadius: '20px',
                                  width: 'fit-content',
                                  fontSize: '0.8rem',
                                  color: selectedCharacter.isGlitchy ? '#ff4d4d' : 'var(--corporate-gold)'
                                }}
                              >
                                <motion.div
                                  animate={{ rotate: 360 }}
                                  transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                                  aria-hidden="true"
                                >
                                  <RefreshCw size={14} />
                                </motion.div>
                                <span>{currentThinkingStep}</span>
                              </motion.div>
                            )}
                          </div>
                          <div ref={copilotEndRef} />
                        </div>

                        {/* Input Area */}
                        <div style={{ 
                          padding: '1rem 1.5rem', 
                          borderTop: '1px solid var(--glass-border)', 
                          display: 'flex', 
                          gap: '0.75rem',
                          background: 'rgba(0,0,0,0.2)'
                        }}>
                          <input
                            ref={heroInputRef}
                            type="text"
                            value={copilotInput}
                            onChange={e => setCopilotInput(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && !isTyping && handleCopilotSubmit()}
                            disabled={isTyping}
                            placeholder={selectedCharacter.isGlitchy ? "Type at your own risk..." : `Ask ${selectedCharacter.name.split(' ')[0]} anything...`}
                            aria-label={`Chat with ${selectedCharacter.name}`}
                            style={{
                              flex: 1,
                              minWidth: 0,
                              background: 'var(--glass)',
                              border: '1px solid var(--glass-border)',
                              borderRadius: '8px',
                              padding: '0.75rem 1rem',
                              color: 'var(--corporate-light)',
                              fontSize: '0.95rem'
                            }}
                          />
                          <button
                            onClick={() => handleCopilotSubmit()}
                            disabled={isTyping || !copilotInput.trim()}
                            style={{ 
                              padding: '0.75rem 1.25rem', 
                              display: 'flex', 
                              alignItems: 'center', 
                              gap: '0.5rem',
                              opacity: isTyping || !copilotInput.trim() ? 0.5 : 1,
                              background: selectedCharacter.isGlitchy ? '#ff4d4d' : 'var(--corporate-gold)'
                            }}
                          >
                            <Send size={16} /> {selectedCharacter.isGlitchy ? 'Risk It' : 'Seduce'}
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* CTA Buttons */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => navigate('disruptors')}
                    style={{ background: 'white', color: 'var(--corporate-navy)', border: 'none', padding: '0.75rem 1.5rem', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}
                  >
                    <Flame size={16} /> Meet the Arrivals
                  </button>
                  <button
                    ref={pressReleaseTriggerRef}
                    aria-haspopup="dialog"
                    onClick={() => {
                      pressReleaseRef.current?.showModal();
                      pressReleaseCloseRef.current?.focus();
                    }}
                    style={{ background: 'transparent', color: 'white', border: '2px solid white', padding: '0.75rem 1.5rem', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}
                  >
                    <Newspaper size={16} /> The Sultry Pivot
                  </button>
                </div>
              </motion.div>
            </header>

            {/* Press Release Modal */}
            <dialog
              ref={pressReleaseRef}
              aria-labelledby="press-release-title"
              className="glass-card press-release-dialog"
              onClose={() => pressReleaseTriggerRef.current?.focus()}
              onClick={event => {
                if (event.target !== event.currentTarget) return;
                const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
                if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
                  event.currentTarget.close();
                }
              }}
              onKeyDown={event => {
                // Close is the only interactive control in this dialog.
                if (event.key === 'Tab') {
                  event.preventDefault();
                  pressReleaseCloseRef.current?.focus();
                }
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
                <div className="badge" style={{ background: '#ff4d4d', color: 'white' }}>PRESS RELEASE (DAN HAS OBJECTIONS)</div>
                <button
                  ref={pressReleaseCloseRef}
                  type="button"
                  aria-label="Close press release"
                  onClick={() => pressReleaseRef.current?.close()}
                  style={{ background: 'transparent', color: 'var(--corporate-light)', padding: '0.5rem', flexShrink: 0 }}
                >
                  <X size={20} />
                </button>
              </div>
              <h2 id="press-release-title" className="synergy-text" style={{ fontSize: '1.6rem', marginBottom: '1.5rem' }}>
                A. BETTANY GLOBAL ANNOUNCES "OPERATION SULTRY SYNERGY"
              </h2>
              <p style={{ color: 'var(--corporate-gray)', marginBottom: '1rem', fontSize: '0.9rem' }}>
                SLOUGH, UNITED KINGDOM — FOR IMMEDIATE RELEASE (AGAINST DAN'S ADVICE) — 25 December 2026
              </p>
              <p style={{ marginBottom: '1.5rem', lineHeight: 1.8 }}>
                In what Head of Strategy Neil Taylor described as "desperate times calling for desperately attractive measures," A. Bettany Global Inc. today announced its pivot to <strong style={{ color: 'var(--corporate-gold)' }}>Sultry Synergy</strong>—a bold new strategic direction that Neil himself characterised as "sex sells, but make it consulting."
              </p>
              <p style={{ marginBottom: '1.5rem', lineHeight: 1.8 }}>
                "The agency space has become cutthroat," explained CEO Aaron Bettany, pausing dramatically mid-sentence while gazing into the middle distance. "We needed to differentiate. We needed to... <em>smoulder</em>."
              </p>
              <p style={{ marginBottom: '1.5rem', lineHeight: 1.8 }}>
                The rebrand includes the appointment of <strong style={{ color: 'var(--corporate-gold)' }}>Riccardo Leech</strong> and <strong style={{ color: 'var(--corporate-gold)' }}>Emma Leech</strong>, hired specifically for their "fragrance campaign energy" following a recruitment process Aaron describes as "visionary" and Lisa describes as "deeply concerning."
              </p>
              <div style={{ background: 'rgba(197, 160, 89, 0.1)', padding: '1.5rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
                <p style={{ fontWeight: 700, marginBottom: '1rem', color: 'var(--corporate-gold)' }}>Key Pillars of Operation Sultry Synergy:</p>
                <ul style={{ listStyle: 'none', padding: 0, lineHeight: 2 }}>
                  <li>• All meetings now described as "intimate stakeholder encounters"</li>
                  <li>• Mandatory slow-motion entrances for client presentations</li>
                  <li>• Fog machines deployed (location: Lisa keeps hiding them)</li>
                  <li>• Roll-necks encouraged; ties considered "too restrained"</li>
                  <li>• The phrase "Come... to Synergy" approved for all marketing</li>
                </ul>
              </div>
              <p style={{ marginBottom: '1.5rem', lineHeight: 1.8 }}>
                Compliance Officer Dan Dawson has filed 47 formal objections to various elements of the rebrand. CFO Katrina Dawson, currently on sabbatical in Greece, has sent four postcards in response, each containing variations of the word "NO" in increasingly large handwriting.
              </p>
              <div style={{ background: 'rgba(255, 77, 77, 0.1)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', borderLeft: '3px solid #ff4d4d' }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--corporate-gray)' }}>
                  <strong>LEGAL DISCLAIMER (Added by Dan):</strong> This press release is aspirational in nature. Any smouldering is non-contractual. The company does not guarantee allure. All slow-motion hair flicks are voluntary. HR has been notified.
                </p>
              </div>
              <p style={{ color: 'var(--corporate-gray)', fontSize: '0.85rem' }}>
                For media enquiries, please contact Neil Taylor, who will respond in a low, strategic murmur.
              </p>
            </dialog>

            {/* Dashboard Section */}
            <section>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))', gap: '2rem' }}>
                <div className={`glass-card ${synergy > 100 ? 'shake' : ''}`} style={{ borderColor: synergy > 100 ? '#ff4d4d' : 'var(--glass-border)' }}>
                  <Zap className={synergy > 100 ? 'flicker' : ''} color={synergy > 100 ? '#ff4d4d' : "var(--corporate-gold)"} style={{ marginBottom: '1rem' }} />
                  <h3>{synergy > 100 ? 'SYSTEM OVERHEAT' : 'Real-time Synergy'}</h3>
                  <div style={{ fontSize: '3rem', fontWeight: 800, color: synergy > 100 ? '#ff4d4d' : 'inherit' }}>{synergy.toFixed(1)}%</div>
                  <p>{synergy > 100 ? 'CRITICAL: DEPLOY MORE LEECHES' : 'Target: 110% (Post-Sultry Pivot)'}</p>
                </div>
                <div className="glass-card">
                  <Flame color="var(--corporate-gold)" style={{ marginBottom: '1rem' }} />
                  <h3>Smoulder Index</h3>
                  <div style={{ fontSize: '3rem', fontWeight: 800, color: smoulderLevel > 80 ? '#f87171' : 'inherit' }}>{smoulderLevel.toFixed(0)}%</div>
                  <p>{smoulderLevel > 80 ? 'WARNING: HR has been notified' : 'Target: Maximum (But Professional)'}</p>
                </div>
                <div className="glass-card">
                  <MapPin color="var(--corporate-gold)" style={{ marginBottom: '1rem' }} />
                  <h3>Global Footprint</h3>
                  <div style={{ fontSize: '1rem', fontWeight: 700 }}>LONDON • SLOUGH • GREECE (Katrina, Alarmed)</div>
                  <p>+ Wherever the fog machine is currently hidden</p>
                </div>
              </div>
            </section>

            {/* Interactive Org Chart */}
            <section style={{ background: 'var(--corporate-blue)', maxWidth: '100%', margin: 0, padding: '4rem 1.5rem' }}>
              <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                  <h2 className="synergy-text" style={{ fontSize: '2rem', margin: 0 }}>Organisational Structure</h2>
                  <button
                    type="button"
                    aria-label="Switch organisational chart view"
                    onClick={cycleOrgChart}
                    style={{ background: 'transparent', border: '1px solid var(--corporate-gold)', padding: '0.5rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    <RefreshCw size={18} color="var(--corporate-gold)" />
                  </button>
                </div>
                <p style={{ marginBottom: '2rem', color: 'var(--corporate-gold)', fontWeight: 600 }}>
                  {ORG_STRUCTURES[currentOrgChart].name}
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {ORG_STRUCTURES[currentOrgChart].structure.map((level, i) => (
                    <motion.div
                      key={`${currentOrgChart}-${i}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}
                    >
                      {level.people.map((person, j) => (
                        <div
                          key={j}
                          className="glass-card"
                          style={{
                            padding: '0.75rem 1.5rem',
                            fontSize: i === 0 ? '1rem' : '0.85rem',
                            fontWeight: i === 0 ? 700 : 400,
                            borderColor: i === 0 ? 'var(--corporate-gold)' : 'var(--glass-border)',
                            background: i === 0 ? 'rgba(197, 160, 89, 0.1)' : 'var(--glass)'
                          }}
                        >
                          {person}
                        </div>
                      ))}
                    </motion.div>
                  ))}
                </div>
                <p style={{ marginTop: '1.5rem', fontSize: '0.85rem', color: 'var(--corporate-gray)' }}>
                  Click the refresh button to see alternative perspectives on power
                </p>
              </div>
            </section>

            {/* Services Section */}
            <section style={{ padding: '6rem 1.5rem' }}>
              <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
                <div className="badge" style={{ marginBottom: '1rem' }}>NOW WITH 300% MORE ALLURE*</div>
                <h2 className="synergy-text" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Our Intimate Service Ecosystem</h2>
                <p style={{ marginBottom: '0.5rem', fontSize: '1.1rem', fontStyle: 'italic' }}>Whispered strategies. Atmospheric deliverables. Meaningful glances.</p>
                <p style={{ marginBottom: '3rem', fontSize: '0.75rem', color: 'var(--corporate-gray)' }}>*Allure levels estimated. Dan has not verified these claims.</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))', gap: '2rem' }}>
                  {SERVICES.map((service, i) => (
                    <motion.div
                      key={i}
                      className="glass-card"
                      whileHover={{ y: -10, borderColor: 'var(--corporate-gold)' }}
                      style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem' }}
                    >
                      <div style={{ background: 'rgba(197, 160, 89, 0.1)', width: 'fit-content', padding: '1rem', borderRadius: '12px', marginBottom: '0.5rem' }}>
                        {service.icon}
                      </div>
                      <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{service.title}</h3>
                      <p style={{ color: 'var(--corporate-gray)', fontSize: '0.9rem' }}>{service.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Team Section */}
            <section id="team" style={{ padding: '6rem 1.5rem', background: 'var(--corporate-blue)' }}>
              <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '0.5rem' }} className={chaosMode ? 'flicker synergy-text' : 'synergy-text'}>
                {chaosMode ? 'THE OVERLORDS' : 'The Executive Board'}
              </h2>
              <p style={{ textAlign: 'center', marginBottom: '3rem', color: 'var(--corporate-gray)' }}>
                "Sultry Title" in brackets. Some are more committed to the bit than others.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))', gap: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
                {TEAM.map((member, i) => (
                  <motion.div
                    key={i}
                    className={`glass-card ${chaosMode && i % 2 === 0 ? 'shake' : ''}`}
                    whileHover={{ scale: 1.02 }}
                    style={{ padding: 0, overflow: 'hidden' }}
                  >
                    <div style={{ height: '280px', background: '#1c2e4a', position: 'relative' }}>
                      <img
                        src={member.image}
                        loading="lazy"
                        decoding="async"
                        alt={member.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', opacity: chaosMode ? 0.4 : 0.8, filter: chaosMode ? 'grayscale(1) contrast(2)' : 'none' }}
                      />
                      <div style={{ position: 'absolute', top: '1rem', right: '1rem' }}>
                        <span className="badge" style={{ 
                          background: member.performanceReview.includes('Leave') || member.performanceReview.includes('Improvement') || member.performanceReview.includes('Participating')
                            ? 'rgba(248, 113, 113, 0.9)' 
                            : member.performanceReview.includes('Exceeds') || member.performanceReview.includes('Literally') || member.performanceReview.includes('Maximum') || member.performanceReview.includes('Elite')
                            ? 'rgba(74, 222, 128, 0.9)'
                            : 'rgba(197, 160, 89, 0.9)',
                          color: 'var(--corporate-navy)',
                          fontSize: '0.65rem'
                        }}>
                          {member.performanceReview}
                        </span>
                      </div>
                      <div style={{ position: 'absolute', top: '1rem', left: '1rem' }}>
                        <span className="badge" style={{ 
                          background: 'rgba(255, 77, 77, 0.9)',
                          color: 'white',
                          fontSize: '0.6rem'
                        }}>
                          "{member.sultryTitle}"
                        </span>
                      </div>
                      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1rem', background: 'linear-gradient(to top, rgba(10, 25, 47, 1), transparent)' }}>
                        <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{member.name}</h3>
                        <p style={{ color: 'var(--corporate-gold)', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.25rem' }}>{member.role}</p>
                      </div>
                    </div>
                    <div style={{ padding: '1.5rem' }}>
                      <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', color: 'var(--corporate-light)', fontSize: '0.9rem' }}>{member.tagline}</p>
                      <ul style={{ listStyle: 'none', padding: 0 }}>
                        {member.bullets.map((b, j) => (
                          <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                            <ChevronRight size={14} color="var(--corporate-gold)" style={{ marginTop: '4px', flexShrink: 0 }} />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Pete Nicholls - Non-Executive Ambassador (kept at the bottom) */}
              <div style={{ maxWidth: '1400px', margin: '4rem auto 0', borderTop: '2px dashed var(--glass-border)', paddingTop: '3rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                  <span className="badge" style={{ background: 'rgba(255, 77, 77, 0.2)', color: '#ff4d4d', fontSize: '0.7rem' }}>
                    ⚠️ NON-EXECUTIVE PERSONNEL ⚠️
                  </span>
                  <p style={{ color: 'var(--corporate-gray)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
                    The following individual is maintained at a professional distance by HR.
                  </p>
                </div>
                <motion.div
                  className="glass-card"
                  whileHover={{ scale: 1.01 }}
                  style={{ 
                    padding: 0, 
                    overflow: 'hidden', 
                    maxWidth: '500px', 
                    margin: '0 auto',
                    borderColor: 'rgba(255, 77, 77, 0.3)',
                    opacity: 0.9
                  }}
                >
                  <div style={{ height: '250px', background: '#1c2e4a', position: 'relative' }}>
                    <img
                      src={PETE_NICHOLLS.image}
                      loading="lazy"
                      decoding="async"
                      alt={PETE_NICHOLLS.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6, filter: 'grayscale(0.3)' }}
                    />
                    <div style={{ position: 'absolute', top: '1rem', right: '1rem' }}>
                      <span className="badge" style={{ 
                        background: 'rgba(248, 113, 113, 0.9)',
                        color: 'var(--corporate-navy)',
                        fontSize: '0.65rem'
                      }}>
                        {PETE_NICHOLLS.performanceReview}
                      </span>
                    </div>
                    <div style={{ position: 'absolute', top: '1rem', left: '1rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                      <span className="badge" style={{ 
                        background: 'rgba(255, 77, 77, 0.9)',
                        color: 'white',
                        fontSize: '0.6rem'
                      }}>
                        "{PETE_NICHOLLS.sultryTitle}"
                      </span>
                      <span className="badge" style={{ 
                        background: 'rgba(0, 0, 0, 0.7)',
                        color: 'var(--corporate-gray)',
                        fontSize: '0.55rem',
                        border: '1px solid var(--glass-border)'
                      }}>
                        📍 {PETE_NICHOLLS.currentLocation}
                      </span>
                    </div>
                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1rem', background: 'linear-gradient(to top, rgba(10, 25, 47, 1), transparent)' }}>
                      <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{PETE_NICHOLLS.name}</h3>
                      <p style={{ color: '#ff4d4d', fontSize: '0.75rem', fontWeight: 700, marginBottom: '0.1rem' }}>{PETE_NICHOLLS.role}</p>
                      <p style={{ color: 'var(--corporate-gray)', fontSize: '0.65rem' }}>{PETE_NICHOLLS.officialTitle}</p>
                    </div>
                  </div>
                  <div style={{ padding: '1.5rem' }}>
                    <p style={{ fontStyle: 'italic', marginBottom: '1rem', color: 'var(--corporate-light)', fontSize: '0.9rem' }}>{PETE_NICHOLLS.tagline}</p>
                    <div style={{ background: 'rgba(255, 77, 77, 0.1)', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem', borderLeft: '3px solid #ff4d4d' }}>
                      <p style={{ fontSize: '0.75rem', color: 'var(--corporate-gray)', margin: 0 }}>
                        <strong>HR Status:</strong> {PETE_NICHOLLS.hrStatus}
                      </p>
                    </div>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                      {PETE_NICHOLLS.bullets.slice(0, 4).map((b, j) => (
                        <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                          <ChevronRight size={14} color="#ff4d4d" style={{ marginTop: '4px', flexShrink: 0 }} />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </div>
            </section>

            {/* Awards Section */}
            <section style={{ padding: '6rem 1.5rem' }}>
              <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
                <Trophy size={48} color="var(--corporate-gold)" style={{ marginBottom: '1rem' }} />
                <h2 className="synergy-text" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>2026 Annual Awards</h2>
                <p style={{ marginBottom: '3rem', color: 'var(--corporate-gray)' }}>Celebrating excellence in persistence, smouldering, and strategic discomfort.</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(250px, 100%), 1fr))', gap: '1.5rem' }}>
                  {AWARDS.map((award, i) => (
                    <motion.div
                      key={i}
                      className="glass-card"
                      whileHover={{ scale: 1.05, borderColor: 'var(--corporate-gold)' }}
                      style={{ padding: '1.5rem', textAlign: 'center' }}
                    >
                      <div style={{ color: 'var(--corporate-gold)', marginBottom: '1rem' }}>
                        {award.icon}
                      </div>
                      <h4 style={{ color: 'var(--corporate-gold)', fontSize: '1rem', marginBottom: '0.5rem' }}>{award.name}</h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--corporate-light)' }}>{award.award}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Aaron Intelligence Section */}
            <section style={{ padding: '6rem 2rem', background: 'rgba(197, 160, 89, 0.03)', borderTop: '1px solid var(--glass-border)', borderBottom: '1px solid var(--glass-border)', position: 'relative', overflow: 'hidden' }}>
              <div className="synergy-blob" style={{ top: '-150px', right: '-100px', opacity: 0.2 }}></div>
              <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
                <div className="badge" style={{ background: 'var(--corporate-gold)', color: 'var(--corporate-navy)', marginBottom: '2rem' }}>THE REAL AI YOUR BUSINESS DESIRES</div>
                <h2 className="synergy-text" style={{ fontSize: '3rem', marginBottom: '1.5rem', letterSpacing: '-1px' }}>Aaron Intelligence: Now With Allure</h2>
                <p style={{ fontSize: '1.2rem', color: 'var(--corporate-light)', maxWidth: '800px', margin: '0 auto 3rem', lineHeight: '1.6' }}>
                  Traditional AI promises transformation. Aaron Intelligence delivers it—slowly, dramatically, and usually over a candlelit dinner.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))', gap: '2rem', marginBottom: '3rem' }}>
                  <div className="glass-card" style={{ padding: '2rem', background: 'rgba(255,255,255,0.02)', borderColor: 'rgba(255,77,77,0.3)' }}>
                    <h4 style={{ color: '#ff4d4d', marginBottom: '1.5rem', fontSize: '1.2rem' }}>Silicon Valley AI (GPT-5, etc.)</h4>
                    <ul style={{ fontSize: '0.9rem', color: 'var(--corporate-gray)', lineHeight: '2', listStyle: 'none', padding: 0 }}>
                      <li>• Trained on trillions of tokens</li>
                      <li>• Zero atmospheric presence</li>
                      <li>• Cannot gaze intensely at anything</li>
                      <li>• Lacks roll-neck magnetism</li>
                      <li>• Has never whispered a strategy</li>
                      <li>• No fog machine integration</li>
                      <li>• Completely devoid of allure</li>
                    </ul>
                  </div>

                  <div className="glass-card" style={{ padding: '2rem', border: '2px solid var(--corporate-gold)', background: 'rgba(197, 160, 89, 0.05)' }}>
                    <h4 style={{ color: 'var(--corporate-gold)', marginBottom: '1.5rem', fontSize: '1.2rem' }}>Aaron Intelligence (Sultry Edition)</h4>
                    <ul style={{ fontSize: '0.9rem', color: 'var(--corporate-light)', lineHeight: '2', listStyle: 'none', padding: 0 }}>
                      <li>• Trained on decades of airport lounges</li>
                      <li>• Maximum atmospheric presence</li>
                      <li>• Gazes intensely until contracts sign themselves</li>
                      <li>• Roll-neck magnetism: off the charts</li>
                      <li>• Whispers all strategies seductively</li>
                      <li>• Full fog machine integration</li>
                      <li>• Allure levels: Critical (HR notified)</li>
                    </ul>
                  </div>
                </div>

                <div style={{ textAlign: 'center', padding: '2rem', background: 'rgba(197, 160, 89, 0.05)', borderRadius: '8px', border: '1px solid var(--glass-border)' }}>
                  <p style={{ fontSize: '1.3rem', lineHeight: '1.5', color: 'var(--corporate-light)', fontStyle: 'italic', fontWeight: 300, marginBottom: '2rem' }}>
                    "Why train a model on Wikipedia when you can train it on candlelit dinners and meaningful glances? <strong style={{ color: 'var(--corporate-gold)' }}>Aaron Intelligence</strong> doesn't predict the next token—it creates desire for the next Business Class upgrade."
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem', opacity: 0.8 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Flame size={14} color="var(--corporate-gold)" />
                      <span style={{ fontSize: '0.75rem', fontWeight: 900, letterSpacing: '2px' }}>UNSUPERVISED SMOULDERING</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Heart size={14} color="var(--corporate-gold)" />
                      <span style={{ fontSize: '0.75rem', fontWeight: 900, letterSpacing: '2px' }}>PROACTIVELY ALLURING</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Wine size={14} color="var(--corporate-gold)" />
                      <span style={{ fontSize: '0.75rem', fontWeight: 900, letterSpacing: '2px' }}>LIQUID COURAGE</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Footer */}
            <footer style={{ padding: '4rem 2rem', textAlign: 'center', borderTop: '1px solid var(--glass-border)' }}>
              <img src="/logo.jpg" alt="A. Bettany Global" className={`company-logo footer-logo ${chaosMode ? 'shake' : ''}`} style={{ margin: '0 auto 2rem', display: 'block' }} />
              <p style={{ fontSize: '1rem', color: 'var(--corporate-gold)', fontStyle: 'italic', marginBottom: '1rem' }}>
                "Come... to Synergy"
              </p>
              <p style={{ fontSize: '0.9rem' }}>© 2024–2026 A. Bettany Global Inc. All Rights Reserved. (Dan Has Objections)</p>
              <p style={{ fontSize: '0.75rem', marginTop: '1rem' }}>
                Offices in: London • Slough • Greece (Katrina, Alarmed) • The Pub (Neil, Murmuring) • Wherever the Fog Machine Is Hidden
              </p>
              <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '2rem' }}>
                <Heart size={20} />
                <Wine size={20} className={chaosMode ? 'flicker' : ''} />
                <Flame size={20} />
                <Wind size={20} />
              </div>
              <p style={{ fontSize: '0.65rem', marginTop: '2rem', color: 'var(--corporate-gray)' }}>
                LEGAL DISCLAIMER: All smouldering is non-contractual. The fog machine's location is classified. HR has been notified of everything. Dan's objections are on file. Katrina's postcards are being archived as evidence.
              </p>
            </footer>

          </motion.div>
        )}

        {/* DISRUPTORS PAGE */}
        {currentView === 'disruptors' && (
          <motion.div
            key="disruptors"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {/* Disruptors Hero */}
            <header className="hero-gradient" style={{ textAlign: 'center', padding: '6rem 2rem', position: 'relative', overflow: 'hidden' }}>
              <div className="hero-fog"></div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                style={{ position: 'relative', zIndex: 1 }}
              >
                <div className="badge" style={{ background: '#ff4d4d', color: 'white', marginBottom: '1.5rem', padding: '0.5rem 1.5rem', fontSize: '0.9rem' }}>
                  🔥 HIRED FOR THE PIVOT 🔥
                </div>
                <h1 className="shimmer-text" style={{ fontSize: 'min(10vw,4rem)', marginBottom: '1rem', lineHeight: 1.1 }}>
                  The Arrivals
                </h1>
                <p style={{ maxWidth: '700px', margin: '0 auto', fontSize: '1.3rem', color: 'var(--corporate-light)', fontStyle: 'italic' }}>
                  Roll-necks. Diamonds. Wine. Slow-motion hair flicks. <br/>Exactly what Neil ordered.
                </p>
              </motion.div>
            </header>

            {/* Campaign Videos - Perfume Ad Style */}
            <section style={{ padding: '4rem 2rem', background: 'var(--corporate-blue)' }}>
              <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                  <p style={{ color: 'var(--corporate-gold)', fontWeight: 700, letterSpacing: '4px', marginBottom: '1rem', fontSize: '0.85rem' }}>
                    A. BETTANY GLOBAL PRESENTS
                  </p>
                  <h2 className="synergy-text" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
                    The Campaign Films
                  </h2>
                  <p style={{ fontSize: '1.1rem', color: 'var(--corporate-gray)', fontStyle: 'italic', maxWidth: '600px', margin: '0 auto' }}>
                    Two fragrance adverts that will revolutionise consulting. Mandatory viewing in onboarding. HR was not consulted.
                  </p>
                </div>
                
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))', 
                  gap: '2rem',
                  justifyItems: 'center'
                }}>
                  {/* Glow-Up Campaign Video */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    style={{ width: '100%', maxWidth: '400px' }}
                  >
                    <CampaignVideo
                      src="/team/leech/glow-up-couple.mp4"
                      poster="/team/leech/glow-up-couple-poster.jpg"
                      title="EMMA & RICCARDO LEECH"
                      tagline="From kitchen to boardroom in 9 seconds"
                      fragranceName="DESIRE by Leech"
                    />
                    <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.85rem', color: 'var(--corporate-gray)' }}>
                      The transformation that launched a thousand rebrands
                    </p>
                  </motion.div>

                  {/* Wine Sommelier Campaign Video */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    style={{ width: '100%', maxWidth: '400px' }}
                  >
                    <CampaignVideo
                      src="/team/leech/wine-sommelier.mp4"
                      poster="/team/leech/wine-sommelier-poster.jpg"
                      title="RICCARDO LEECH"
                      tagline="Disrupt your senses"
                      fragranceName="RICCARDO Pour Homme"
                    />
                    <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.85rem', color: 'var(--corporate-gray)' }}>
                      The sommelier of seduction strategy
                    </p>
                  </motion.div>
                </div>

                <p style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.75rem', color: 'var(--corporate-gray)' }}>
                  🔇 Tap videos for sound • Dan has filed an objection about the music rights
                </p>
              </div>
            </section>

            {/* Individual Profiles */}
            <section style={{ padding: '6rem 2rem' }}>
              <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(400px, 100%), 1fr))', gap: '3rem' }}>
                {NEW_ARRIVALS.map((person, i) => (
                  <motion.div
                    key={i}
                    className="glass-card"
                    initial={{ opacity: 0, x: i === 0 ? -50 : 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 * i }}
                    style={{ padding: 0, overflow: 'hidden', border: '2px solid var(--corporate-gold)' }}
                  >
                    <div className="arrival-photo">
                      <img
                        src={person.image}
                        loading="lazy"
                        decoding="async"
                        alt={person.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                      />
                      <div style={{ position: 'absolute', top: '1rem', left: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        {person.kpis.map((kpi, j) => (
                          <span key={j} className="badge" style={{ background: 'rgba(255, 77, 77, 0.9)', color: 'white', fontSize: '0.7rem' }}>
                            {kpi}
                          </span>
                        ))}
                      </div>
                      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.5rem', background: 'linear-gradient(to top, rgba(10, 25, 47, 1), transparent)' }}>
                        <h3 style={{ margin: 0, fontSize: '1.5rem' }}>{person.name}</h3>
                        <p style={{ color: 'var(--corporate-gold)', fontWeight: 700 }}>{person.role}</p>
                      </div>
                    </div>
                    <div style={{ padding: '2rem' }}>
                      <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', fontSize: '1.1rem', color: 'var(--corporate-gold)' }}>
                        {person.tagline}
                      </p>
                      
                      {/* Fragrance Line */}
                      <div style={{ background: 'rgba(255, 77, 77, 0.1)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', textAlign: 'center', borderLeft: '3px solid var(--corporate-gold)' }}>
                        <p style={{ fontSize: '0.75rem', color: 'var(--corporate-gray)', marginBottom: '0.5rem', letterSpacing: '2px' }}>FRAGRANCE LINE (COMING NEVER)</p>
                        <p style={{ fontSize: '1rem', fontStyle: 'italic', color: 'var(--corporate-gold)' }}>{person.fragrance}</p>
                      </div>
                      
                      <div style={{ background: 'rgba(197, 160, 89, 0.1)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
                        <p style={{ fontSize: '0.8rem', color: 'var(--corporate-gray)', marginBottom: '0.5rem' }}>LinkedIn Bio (Unedited):</p>
                        <p style={{ fontSize: '0.85rem', lineHeight: 1.6 }}>{person.linkedinBio}</p>
                      </div>

                      <blockquote style={{ borderLeft: '3px solid var(--corporate-gold)', paddingLeft: '1rem', marginBottom: '1.5rem' }}>
                        <p style={{ fontStyle: 'italic', color: 'var(--corporate-light)' }}>{person.quote}</p>
                      </blockquote>

                      <ul style={{ listStyle: 'none', padding: 0 }}>
                        {person.bullets.map((b, j) => (
                          <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '0.75rem', fontSize: '0.9rem' }}>
                            <ChevronRight size={14} color="var(--corporate-gold)" style={{ marginTop: '4px', flexShrink: 0 }} />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Testimonial Quote Section */}
            <section style={{ background: 'rgba(197, 160, 89, 0.05)', padding: '4rem 2rem', textAlign: 'center' }}>
              <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <Wine size={48} color="var(--corporate-gold)" style={{ marginBottom: '1.5rem' }} />
                <blockquote style={{ marginBottom: '1.5rem' }}>
                  <p style={{ fontSize: '1.5rem', fontStyle: 'italic', color: 'var(--corporate-light)', lineHeight: 1.6 }}>
                    "Uncle James taught me that deals are closed over drinks. I taught him that drinks should be gazed at intensely first. The slow-motion wine swirl isn't showing off—it's strategic patience."
                  </p>
                </blockquote>
                <p style={{ color: 'var(--corporate-gold)', fontWeight: 700 }}>
                  — Riccardo Leech, Chief Disruption Officer
                </p>
                <p style={{ color: 'var(--corporate-gray)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
                  (James has requested we note that his networking predates Riccardo's birth)
                </p>
              </div>
            </section>

            {/* Why They Were Hired */}
            <section style={{ padding: '4rem 2rem' }}>
              <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                <h3 className="synergy-text" style={{ fontSize: '1.8rem', marginBottom: '2rem' }}>Why Were They Hired?</h3>
                <div className="glass-card" style={{ padding: '2rem', textAlign: 'left' }}>
                  <p style={{ marginBottom: '1.5rem', lineHeight: 1.8 }}>
                    When Neil Taylor proposed "Operation Sultry Synergy" in a moment of Q4 desperation, the board had one question: <em>"Where do we find people who can actually smoulder professionally?"</em>
                  </p>
                  <p style={{ marginBottom: '1.5rem', lineHeight: 1.8 }}>
                    Aaron discovered Riccardo's "wine tasting video" and immediately declared him "the future of consulting, but with better cheekbones." Emma's "kitchen-to-ballroom glow-up" was described by Aaron as "a transformation narrative that could sell anything."
                  </p>
                  <p style={{ marginBottom: '1.5rem', lineHeight: 1.8 }}>
                    Lisa objected. Dan filed a formal complaint. Katrina sent a postcard from Greece consisting entirely of question marks. But it was too late. The Leeches had arrived.
                  </p>
                  <p style={{ color: 'var(--corporate-gold)', fontStyle: 'italic' }}>
                    James Leech now reports to his nephew. He describes this as "absolutely fine" in a tone that suggests it is not fine.
                  </p>
                </div>
              </div>
            </section>

            <div style={{ padding: '2rem', textAlign: 'center' }}>
              <button onClick={() => navigate('home')} style={{ marginRight: '1rem' }}>
                Return to Base Operations
              </button>
              <button onClick={() => navigate('party')} style={{ background: 'transparent', border: '2px solid var(--corporate-gold)', color: 'var(--corporate-gold)' }}>
                View Party Agenda
              </button>
            </div>
          </motion.div>
        )}

        {/* PARTY PAGE */}
        {currentView === 'party' && (
          <motion.div
            key="party"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
          >
            <header className="hero-gradient" style={{ textAlign: 'center', padding: '6rem 2rem' }}>
              <PartyPopper size={64} color="var(--corporate-gold)" style={{ marginBottom: '1rem' }} />
              <h1 className="shimmer-text" style={{ fontSize: 'min(10vw,3.5rem)', marginBottom: '1rem' }}>
                Christmas Party 2026
              </h1>
              <p style={{ fontSize: '1.5rem', color: 'var(--corporate-gold)', fontStyle: 'italic', marginBottom: '0.5rem' }}>
                "Disruption & Diamonds"
              </p>
              <p style={{ fontSize: '1rem', color: 'var(--corporate-gray)' }}>
                Theme selected via "intuitive channelling" by Angelique. Fog machine location: TBD.
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2rem', flexWrap: 'wrap' }}>
                <div className="badge" style={{ background: 'var(--corporate-gold)', color: 'var(--corporate-navy)' }}>
                  Dress Code: Black Tie (Roll-necks Encouraged)
                </div>
                <div className="badge" style={{ background: 'var(--corporate-gold)', color: 'var(--corporate-navy)' }}>
                  Slow-Motion Entrances: Mandatory
                </div>
              </div>
            </header>

            <section style={{ padding: '4rem 2rem' }}>
              <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                <h2 className="synergy-text" style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '3rem' }}>
                  <Calendar size={32} style={{ marginRight: '1rem' }} />
                  Official Agenda
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {PARTY_AGENDA.map((item, i) => (
                    <motion.div
                      key={i}
                      className="glass-card agenda-entry"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <div style={{ color: 'var(--corporate-gold)', fontWeight: 800, fontSize: '1.1rem', minWidth: '60px' }}>
                        {item.time}
                      </div>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
                          <span style={{ color: 'var(--corporate-gold)' }}>{item.icon}</span>
                          <span style={{ fontWeight: 600, fontSize: '1rem' }}>{item.event}</span>
                        </div>
                        <p style={{ color: 'var(--corporate-gray)', fontSize: '0.85rem', margin: 0 }}>{item.note}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
                <div style={{ marginTop: '3rem', padding: '1.5rem', background: 'rgba(255, 77, 77, 0.1)', borderRadius: '8px', borderLeft: '3px solid #ff4d4d' }}>
                  <p style={{ fontSize: '0.85rem', color: 'var(--corporate-gray)', marginBottom: '0.5rem' }}>
                    <strong>LEGAL DISCLAIMER (Added by Dan):</strong>
                  </p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--corporate-gray)' }}>
                    Times are approximate. All smouldering is voluntary. The fog machine is not guaranteed. Slow-motion dancing may cause confusion. HR will be in attendance. Katrina's video call will likely involve shouting. All activities are non-binding and non-suggestive. Any resemblance to an actual fragrance launch is coincidental.
                  </p>
                </div>
              </div>
            </section>

            <div style={{ padding: '2rem', textAlign: 'center' }}>
              <button onClick={() => navigate('home')}>
                Return to Base Operations
              </button>
            </div>
          </motion.div>
        )}

        {currentView === 'strategy' && (
          <motion.div
            key="strategy"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            style={{ padding: '6rem 2rem', maxWidth: '800px', margin: '0 auto' }}
          >
            <div className="badge" style={{ marginBottom: '1rem', background: '#ff4d4d', color: 'white' }}>2026: THE SULTRY PIVOT</div>
            <h1 className="synergy-text" style={{ fontSize: '2.5rem', marginBottom: '3rem' }}>{STRATEGY_CONTENT.header}</h1>
            <p style={{ fontSize: '1.2rem', lineHeight: '1.8', marginBottom: '4rem', color: 'var(--corporate-light)' }}>
              {STRATEGY_CONTENT.intro}
            </p>

            <h2 style={{ color: 'var(--corporate-gold)', marginBottom: '2rem' }}>Key indicators of "success":</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginBottom: '4rem' }}>
              {STRATEGY_CONTENT.indicators.map((item, i) => (
                <div key={i} className="glass-card" style={{ padding: '1.5rem' }}>
                  <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--corporate-gold)' }}>{item.title}</h3>
                  <p style={{ margin: '0.5rem 0 0', fontSize: '1rem' }}>{item.text}</p>
                </div>
              ))}
            </div>

            <h2 style={{ color: 'var(--corporate-gold)', marginBottom: '2rem' }}>Limitations to success:</h2>
            <ul style={{ listStyle: 'none', padding: 0, marginBottom: '4rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {STRATEGY_CONTENT.limitations.map((limit, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <Flame size={18} color="#ff4d4d" />
                  <span style={{ fontSize: '1.1rem' }}>{limit}</span>
                </li>
              ))}
            </ul>

            <div className="glass-card" style={{ background: 'rgba(197, 160, 89, 0.05)', borderStyle: 'dotted', borderColor: 'var(--corporate-gold)' }}>
              <h2 style={{ color: 'var(--corporate-gold)', marginBottom: '1rem' }}>Overall verdict:</h2>
              <p style={{ fontSize: '1.2rem', lineHeight: '1.7', color: 'var(--corporate-light)', fontStyle: 'italic' }}>
                {STRATEGY_CONTENT.verdict}
              </p>
            </div>

            <button
              onClick={() => navigate('home')}
              style={{ marginTop: '4rem' }}
            >
              Return to Base Operations
            </button>
          </motion.div>
        )}

        {currentView === 'vibes' && (
          <motion.div
            key="vibes"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            style={{ padding: '6rem 2rem', textAlign: 'center' }}
          >
            <h1 className="synergy-text" style={{ marginBottom: '3rem' }}>THE VIBE ARCHITECTURE</h1>
            <div className="glass-card" style={{ display: 'inline-block', padding: '1rem', background: 'white' }}>
              <img
                src="/vibes.png"
                alt="The Vibe"
                style={{ maxWidth: '100%', maxHeight: '70vh', borderRadius: '4px', display: 'block' }}
              />
            </div>
            <div style={{ marginTop: '3rem' }}>
              <p style={{ fontSize: '1.2rem', color: 'var(--corporate-gold)', fontWeight: 700 }}>"Vision requires curlers." — Aaron Bettany</p>
              <p style={{ fontSize: '1rem', color: 'var(--corporate-light)', marginTop: '1rem', fontStyle: 'italic' }}>"And a fog machine." — Aaron Bettany, 2026 addendum</p>
              <p style={{ fontSize: '0.9rem', color: '#ff4d4d', marginTop: '1rem' }}>"Please stop." — Lisa Bettany, in response</p>
            </div>
            <button
              onClick={() => navigate('home')}
              style={{ marginTop: '3rem' }}
            >
              Back to Reality
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Access to SeduceAI - Navigate home then scroll */}
      <div className="chat-anchor">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          type="button"
          aria-label="Open SeduceAI Copilot"
          onClick={() => {
            // Navigate to home view first if not already there
            if (currentView !== 'home') {
              setCurrentView('home');
              // Wait for view transition then scroll and focus
              setTimeout(() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setTimeout(() => heroInputRef.current?.focus(), 400);
              }, 100);
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setTimeout(() => heroInputRef.current?.focus(), 500);
            }
          }}
          style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--corporate-gold), #ff4d4d)',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 20px rgba(197, 160, 89, 0.4)',
            cursor: 'pointer'
          }}
        >
          <Bot size={28} color="white" />
        </motion.button>
      </div>

      {/* Wine Alert Overlay */}
      <AnimatePresence>
        {(synergy < 20 || chaosMode) && (
          <motion.div
            className="wine-alert"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            style={{ position: 'fixed', bottom: '2rem', left: '2rem', background: chaosMode ? 'var(--corporate-gold)' : '#ff4d4d', color: chaosMode ? 'var(--corporate-navy)' : 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', zIndex: 999 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <Flame className="urgent-blink" />
              <div>
                <h4 style={{ margin: 0 }}>{chaosMode ? 'SMOULDER CRITICAL' : 'ALLURE LEVELS DROPPING'}</h4>
                <p style={{ margin: 0, color: 'inherit', fontSize: '0.9rem' }}>{chaosMode ? 'DEPLOYING EMERGENCY LEECHES' : 'Initiating Emergency Wine Protocol'}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
