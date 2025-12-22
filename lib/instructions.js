export const INSTRUCTIONS = {
  acquire_tool: {
    fitness: [
      {
        text: "Sign up for a gym membership today. Pick the closest gym. Don't overthink it. Just sign up online or walk in.",
        proofPrompt: "Paste your Amazon order number (format: 123-1234567-1234567):",
        proofType: "order_number"
      },
      {
        text: "Go to the gym TODAY. Walk in. Do 10 minutes on the treadmill or bike. That's it. Leave.",
        proofPrompt: "Type the author's name and what chapter 1 is called:",
        proofType: "text"
      },
      {
        text: "Post a gym selfie to Instagram/X/Facebook. Caption: 'Day 1. No excuses.' Make it public.",
        proofPrompt: "Paste the tweet URL or screenshot URL:",
        proofType: "url"
      },
      {
        text: "Set a daily 7am alarm labeled 'GYM'. Go tomorrow morning. Before work. Before excuses.",
        proofPrompt: "Upload screenshot of your alarm to imgur.com and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Go to the gym 7 days in a row. 20 minutes each time. Any exercise counts. Build the habit first.",
        proofPrompt: "Paste video URL (Twitter, Instagram, or imgur):",
        proofType: "url"
      }
    ],
    podcast: [
      {
        text: "Buy a USB microphone. The Blue Yeti is $99. Don't research for 3 weeks. Buy it now.",
        proofPrompt: "Paste your order number or receipt screenshot URL:",
        proofType: "order_number"
      },
      {
        text: "Record a 5-minute episode. Talk about something you know. Don't edit it.",
        proofPrompt: "Upload to Anchor or SoundCloud and paste the URL:",
        proofType: "url"
      },
      {
        text: "Submit it to Apple Podcasts. Use Anchor's free submission. Takes 5 minutes.",
        proofPrompt: "Screenshot your submission confirmation. Upload and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Share it on X/Twitter. Tag 3 people who might care. Don't wait for perfect.",
        proofPrompt: "Paste your tweet URL:",
        proofType: "url"
      },
      {
        text: "Record episode 2 tomorrow. Same topic. Build momentum.",
        proofPrompt: "Paste your second episode URL:",
        proofType: "url"
      }
    ],
    music: [
      {
        text: "Download Ableton Live Trial or GarageBand. Free. Do it now.",
        proofPrompt: "Screenshot your DAW open. Upload to imgur and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Make a 30-second beat. Use loops. Don't overthink it.",
        proofPrompt: "Upload to SoundCloud or YouTube and paste URL:",
        proofType: "url"
      },
      {
        text: "Post it on X/Twitter. Tag it #producer. Get your first listener.",
        proofPrompt: "Paste your tweet URL:",
        proofType: "url"
      },
      {
        text: "Make another beat tomorrow. Same vibe. Faster, not better.",
        proofPrompt: "Paste your second beat URL:",
        proofType: "url"
      },
      {
        text: "Get 3 people to listen. Friends, family, strangers. Screenshot feedback.",
        proofPrompt: "Paste screenshot URL of feedback (imgur or similar):",
        proofType: "screenshot"
      }
    ]
  },
  spend_money: {
    dating: [
      {
        text: "Pay for one month of Hinge Preferred ($34.99). Free apps let you hide. Paid forces you to use it.",
        proofPrompt: "Screenshot your Hinge Preferred confirmation. Upload to imgur and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Set 3 photos you already have. Don't wait for 'better ones'. Good enough is good enough.",
        proofPrompt: "Describe your 3 photos in one sentence each:",
        proofType: "text"
      },
      {
        text: "Write 'Looking for someone who calls me out on my bullshit' in your bio. Post it.",
        proofPrompt: "Screenshot your profile with this bio visible. Upload and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Send 10 likes with comments in the next hour. Make them specific, not generic.",
        proofPrompt: "Screenshot showing you sent 10+ likes. Upload and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Reply to every match within 5 minutes for the next 48 hours. Speed beats perfect.",
        proofPrompt: "How many matches did you get? How many replied? (be honest)",
        proofType: "text"
      }
    ],
    wardrobe: [
      {
        text: "Buy one outfit that makes you feel confident. Don't wait for a sale. Buy it today.",
        proofPrompt: "Screenshot your order confirmation. Upload to imgur and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Wear it tomorrow. Don't save it for a special occasion. Today is the occasion.",
        proofPrompt: "Take a photo of yourself wearing it. Upload to imgur and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Post it on social media. Tag it #outfit. Get comfortable being seen.",
        proofPrompt: "Paste your post URL:",
        proofType: "url"
      },
      {
        text: "Get feedback from 3 people. Friends, family, strangers. What do they think?",
        proofPrompt: "Paste screenshot URL of feedback (imgur or similar):",
        proofType: "screenshot"
      },
      {
        text: "Buy one more piece that complements it. Build a capsule, not a closet.",
        proofPrompt: "Paste your order confirmation screenshot URL:",
        proofType: "screenshot"
      }
    ]
  },
  publish_publicly: {
    writing: [
      {
        text: "Post 200 words on X/Twitter about something you know better than most people. No thread. One tweet.",
        proofPrompt: "Paste your tweet URL:",
        proofType: "url"
      },
      {
        text: "Write a 500-word article on Medium or Substack. Publish it. Don't edit it 20 times. Ship it broken.",
        proofPrompt: "Paste your published article URL:",
        proofType: "url"
      },
      {
        text: "Share that article in 3 Facebook groups or Reddit threads. Don't ask permission. Just post it.",
        proofPrompt: "Paste one of the post URLs:",
        proofType: "url"
      },
      {
        text: "Email 10 people you respect and ask them to read it. Include the link. Send it now.",
        proofPrompt: "Paste a screenshot of your sent email (blur names if needed):",
        proofType: "screenshot"
      },
      {
        text: "Write another 500-word article tomorrow. Same topic. Publish it. Build momentum, not perfection.",
        proofPrompt: "Paste your second article URL:",
        proofType: "url"
      }
    ],
    business: [
      {
        text: "Post your business idea on X/Twitter. No pitch deck. Just the idea. Get feedback.",
        proofPrompt: "Paste your tweet URL:",
        proofType: "url"
      },
      {
        text: "Create a landing page on Carrd or Framer. Free. One page. Describe what you're building.",
        proofPrompt: "Paste your landing page URL:",
        proofType: "url"
      },
      {
        text: "Share it in 3 relevant communities. Reddit, Facebook, Discord. Don't ask permission.",
        proofPrompt: "Paste one of the post URLs:",
        proofType: "url"
      },
      {
        text: "Get 5 email signups. Friends, family, strangers. Screenshot your email list.",
        proofPrompt: "Paste screenshot URL of your email list (blur emails if needed):",
        proofType: "screenshot"
      },
      {
        text: "Build the MVP. One feature. Deploy it. Broken is better than perfect-in-your-head.",
        proofPrompt: "Paste your live product URL:",
        proofType: "url"
      }
    ]
  },
  contact_human: {
    job_search: [
      {
        text: "Email 5 people who work at companies you want to join. Ask for 15 minutes. Send it now.",
        proofPrompt: "Paste screenshot of one sent email (blur names if needed):",
        proofType: "screenshot"
      },
      {
        text: "Apply to 10 jobs today. Don't customize each one perfectly. Apply to 10.",
        proofPrompt: "List the 10 companies you applied to (one per line):",
        proofType: "text"
      },
      {
        text: "Post on LinkedIn that you're looking. Be specific about what you want.",
        proofPrompt: "Paste your LinkedIn post URL:",
        proofType: "url"
      },
      {
        text: "Message 3 recruiters on LinkedIn. Don't wait for them to find you.",
        proofPrompt: "Paste screenshot of one message sent (blur names if needed):",
        proofType: "screenshot"
      },
      {
        text: "Follow up with everyone who didn't reply. One more email. One more message.",
        proofPrompt: "How many follow-ups did you send? (be honest)",
        proofType: "text"
      }
    ],
    mentorship: [
      {
        text: "Email 3 people you admire. Ask for 30 minutes. Be specific about what you want to learn.",
        proofPrompt: "Paste screenshot of one sent email (blur names if needed):",
        proofType: "screenshot"
      },
      {
        text: "Post on X/Twitter asking for advice. Be specific. Tag relevant people.",
        proofPrompt: "Paste your tweet URL:",
        proofType: "url"
      },
      {
        text: "Join 3 communities related to your goal. Discord, Slack, Facebook. Introduce yourself.",
        proofPrompt: "List the 3 communities you joined:",
        proofType: "text"
      },
      {
        text: "Ask one question in each community. Don't lurk. Participate.",
        proofPrompt: "Paste one of your question post URLs:",
        proofType: "url"
      },
      {
        text: "Follow up with everyone who helped. Thank them. Build relationships.",
        proofPrompt: "How many people did you thank? (be honest)",
        proofType: "text"
      }
    ]
  },
  commit_schedule: {
    gym: [
      {
        text: "Book a gym session for tomorrow at 6am. Pay for it. No refunds.",
        proofPrompt: "Screenshot your booking confirmation. Upload and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Set 3 alarms. 5:30am, 5:45am, 6am. Label them 'GYM TIME'.",
        proofPrompt: "Screenshot your alarms. Upload and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Go tomorrow. Even if you're tired. Even if you don't want to. Go.",
        proofPrompt: "Screenshot your gym check-in or selfie at the gym. Upload and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Book your next session before you leave. Same time. Same day.",
        proofPrompt: "Screenshot your next booking. Upload and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Do this for 2 weeks. 6am. Same time. Build the habit.",
        proofPrompt: "How many sessions did you complete? (be honest)",
        proofType: "text"
      }
    ],
    learning: [
      {
        text: "Sign up for one course. Coursera, Udemy, whatever. Pay for it. Start today.",
        proofPrompt: "Screenshot your course enrollment. Upload and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Watch the first lesson. Take notes. Don't skip ahead.",
        proofPrompt: "Screenshot your notes or completion certificate. Upload and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Set a daily reminder. 7pm. 'LEARN FOR 30 MIN'.",
        proofPrompt: "Screenshot your reminder. Upload and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Do 30 minutes tomorrow. No excuses. No skipping.",
        proofPrompt: "Screenshot your progress. Upload and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Complete the first module. Don't wait for motivation. Just finish it.",
        proofPrompt: "Screenshot your module completion. Upload and paste URL:",
        proofType: "screenshot"
      }
    ]
  },
  ship_ugly_version: {
    app: [
      {
        text: "Deploy your app to Vercel right now. Broken is better than perfect-in-your-head.",
        proofPrompt: "Paste your live app URL (ending in .vercel.app):",
        proofType: "url"
      },
      {
        text: "Share the link on X/Twitter. Tag it #buildinpublic. Get your first user today.",
        proofPrompt: "Paste your tweet URL:",
        proofType: "url"
      },
      {
        text: "Fix one critical bug. Deploy again. Don't add features. Just make it work.",
        proofPrompt: "Paste your updated Vercel deployment URL:",
        proofType: "url"
      },
      {
        text: "Get 3 people to use it. Friends, family, strangers. Screenshot their feedback.",
        proofPrompt: "Paste screenshot URL of feedback (imgur or similar):",
        proofType: "screenshot"
      },
      {
        text: "Add one feature based on their feedback. Deploy. Ship fast, not perfect.",
        proofPrompt: "Paste your final deployment URL with the new feature:",
        proofType: "url"
      }
    ],
    website: [
      {
        text: "Buy a domain. Namecheap, GoDaddy, whatever. $10. Buy it now.",
        proofPrompt: "Screenshot your domain purchase. Upload and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Build a one-page site. Carrd, Framer, Webflow. Deploy it today.",
        proofPrompt: "Paste your live website URL:",
        proofType: "url"
      },
      {
        text: "Share it on X/Twitter. Get your first visitor.",
        proofPrompt: "Paste your tweet URL:",
        proofType: "url"
      },
      {
        text: "Get 10 visitors. Friends, family, strangers. Screenshot your analytics.",
        proofPrompt: "Paste screenshot URL of your analytics (imgur or similar):",
        proofType: "screenshot"
      },
      {
        text: "Add one thing based on feedback. Update it. Ship fast.",
        proofPrompt: "Paste your updated website URL:",
        proofType: "url"
      }
    ]
  },
  remove_blocker: {
    productivity: [
      {
        text: "Delete one app that wastes your time. Instagram, TikTok, Twitter. Delete it now.",
        proofPrompt: "Screenshot your phone showing the app is deleted. Upload and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Turn off notifications for 3 apps. Email, Slack, whatever distracts you.",
        proofPrompt: "Screenshot your notification settings. Upload and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Set your phone to grayscale. Makes it less addictive. Do it now.",
        proofPrompt: "Screenshot your phone in grayscale mode. Upload and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Block one website for 24 hours. Reddit, YouTube, whatever you waste time on.",
        proofPrompt: "Screenshot your blocked website list. Upload and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Do one hour of deep work. No phone. No distractions. Just work.",
        proofPrompt: "What did you accomplish in that hour? (be honest)",
        proofType: "text"
      }
    ],
    health: [
      {
        text: "Delete your food delivery apps. Uber Eats, DoorDash, Grubhub. Delete them all.",
        proofPrompt: "Screenshot your phone showing the apps are deleted. Upload and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Meal prep for tomorrow. One meal. Don't overthink it. Just do it.",
        proofPrompt: "Screenshot your meal prep. Upload and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Set a bedtime alarm. 10pm. No phone after that. Just sleep.",
        proofPrompt: "Screenshot your bedtime alarm. Upload and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Drink water first thing tomorrow. Before coffee. Before anything.",
        proofPrompt: "Screenshot yourself drinking water or your water bottle. Upload and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Do this for 3 days. Build the habit. Remove the blockers.",
        proofPrompt: "How many days did you complete? (be honest)",
        proofType: "text"
      }
    ]
  },
  ask_for_money: {
    freelance: [
      {
        text: "Email 5 potential clients. Pitch your service. Ask for money. Send it now.",
        proofPrompt: "Paste screenshot of one sent email (blur names if needed):",
        proofType: "screenshot"
      },
      {
        text: "Post on X/Twitter that you're available for freelance work. Be specific.",
        proofPrompt: "Paste your tweet URL:",
        proofType: "url"
      },
      {
        text: "Set your rate. Don't undercharge. Post it publicly.",
        proofPrompt: "Paste screenshot of your rate posted somewhere. Upload and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Follow up with everyone who didn't reply. One more email. One more ask.",
        proofPrompt: "How many follow-ups did you send? (be honest)",
        proofType: "text"
      },
      {
        text: "Get one client. Even if it's small. Even if it's $100. Get paid.",
        proofPrompt: "Screenshot your payment confirmation. Upload and paste URL:",
        proofType: "screenshot"
      }
    ],
    raise: [
      {
        text: "Schedule a meeting with your boss. Ask for a raise. Don't wait for the 'right time'.",
        proofPrompt: "Screenshot your meeting invite. Upload and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Write down 3 reasons you deserve more. Be specific. Use numbers.",
        proofPrompt: "Paste your 3 reasons (one per line):",
        proofType: "text"
      },
      {
        text: "Practice asking. Out loud. 5 times. Get comfortable with the words.",
        proofPrompt: "Record yourself asking (audio or video). Upload and paste URL:",
        proofType: "url"
      },
      {
        text: "Have the conversation. Ask for the raise. Don't hint. Ask directly.",
        proofPrompt: "What happened? What did they say? (be honest)",
        proofType: "text"
      },
      {
        text: "Follow up in writing. Email them your request. Make it official.",
        proofPrompt: "Paste screenshot of your follow-up email (blur names if needed):",
        proofType: "screenshot"
      }
    ]
  },
  claim_identity: {
    personal_brand: [
      {
        text: "Update your LinkedIn headline. Make it specific. Make it bold.",
        proofPrompt: "Screenshot your new headline. Upload and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Post on X/Twitter about what you do. No humble brag. Just claim it.",
        proofPrompt: "Paste your tweet URL:",
        proofType: "url"
      },
      {
        text: "Update your bio everywhere. LinkedIn, Twitter, Instagram. Same message.",
        proofPrompt: "Screenshot one updated bio. Upload and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Share one thing you're working on. Publicly. Get comfortable being seen.",
        proofPrompt: "Paste your post URL:",
        proofType: "url"
      },
      {
        text: "Do this for a week. Post daily. Build your brand. Claim your identity.",
        proofPrompt: "How many posts did you make? (be honest)",
        proofType: "text"
      }
    ]
  },
  burn_ships: {
    career_change: [
      {
        text: "Write your resignation letter. Don't send it yet. Just write it.",
        proofPrompt: "Screenshot your resignation letter (blur company name if needed). Upload and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Apply to 10 jobs in your new field. Don't wait. Apply now.",
        proofPrompt: "List the 10 companies you applied to (one per line):",
        proofType: "text"
      },
      {
        text: "Tell 3 people you're quitting. Friends, family, mentors. Make it real.",
        proofPrompt: "Screenshot one conversation where you told someone. Upload and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Set your last day. Write it down. Make it official.",
        proofPrompt: "What's your last day? (be honest)",
        proofType: "text"
      },
      {
        text: "Send your resignation. Burn the ships. No going back.",
        proofPrompt: "Screenshot your sent resignation email (blur company name if needed). Upload and paste URL:",
        proofType: "screenshot"
      }
    ]
  },
  learn_by_failing: {
    sales: [
      {
        text: "Call 10 potential customers. Don't email. Call. Get rejected.",
        proofPrompt: "List the 10 people you called (first names only):",
        proofType: "text"
      },
      {
        text: "Get 9 'no's. Track them. Learn from each rejection.",
        proofPrompt: "List the 9 rejections and what you learned from each (one per line):",
        proofType: "text"
      },
      {
        text: "Get one 'yes'. Even if it's small. Even if it's $10. Get a sale.",
        proofPrompt: "Screenshot your sale confirmation. Upload and paste URL:",
        proofType: "screenshot"
      },
      {
        text: "Do 10 more calls tomorrow. Same script. Better execution.",
        proofPrompt: "How many calls did you make? How many sales? (be honest)",
        proofType: "text"
      },
      {
        text: "Track your numbers. Calls, rejections, sales. Learn by failing.",
        proofPrompt: "What are your numbers? Calls: X, Rejections: Y, Sales: Z",
        proofType: "text"
      }
    ]
  },
  start_ugly_habit: {
    content: [
      {
        text: "Post on X/Twitter every day for a week. No excuses. No skipping.",
        proofPrompt: "Paste your first tweet URL:",
        proofType: "url"
      },
      {
        text: "Post again tomorrow. Same time. Build the habit.",
        proofPrompt: "Paste your second tweet URL:",
        proofType: "url"
      },
      {
        text: "Post for 3 days straight. Don't wait for inspiration. Just post.",
        proofPrompt: "Paste your third tweet URL:",
        proofType: "url"
      },
      {
        text: "Post for 5 days. Build momentum. Don't break the streak.",
        proofPrompt: "Paste your fifth tweet URL:",
        proofType: "url"
      },
      {
        text: "Post for 7 days. One week. Build the habit. Start ugly, finish strong.",
        proofPrompt: "Paste your seventh tweet URL:",
        proofType: "url"
      }
    ]
  }
};

export function classifyIntent(intent) {
  const lower = intent.toLowerCase();
  
  // Helper function to check if any keyword matches
  const hasKeyword = (keywords) => keywords.some(keyword => lower.includes(keyword));
  
  // Fitness keywords
  const fitnessKeywords = [
    'gym', 'workout', 'fitness', 'exercise',
    'lose weight', 'get fit', 'in shape', 'muscles', 'strong', 'healthy', 
    'weight loss', 'run', 'lift', 'shape', 'weight', 'muscle', 'strength', 'health'
  ];
  
  // Writing/Content keywords
  const writingKeywords = [
    'write', 'writing', 'blog',
    'article', 'post', 'content', 'newsletter', 'book', 'author',
    'publish', 'essay', 'story'
  ];
  
  // Music/Creative keywords
  const musicKeywords = [
    'music', 'beat', 'produce',
    'song', 'track', 'album', 'audio', 'sound', 'recording'
  ];
  
  // App/Coding/Building keywords
  const codingKeywords = [
    'app', 'build', 'code',
    'website', 'software', 'program', 'develop', 'engineer', 'coding', 'programming',
    'product', 'startup', 'saas', 'deploy', 'developer'
  ];
  
  // Business/Startup keywords
  const businessKeywords = [
    'business', 'startup', 'idea',
    'company', 'entrepreneur', 'launch', 'product', 'saas', 'customers', 'revenue'
  ];
  
  // Career/Job keywords
  const careerKeywords = [
    'job', 'career',
    'hired', 'employment', 'work', 'promotion', 'raise', 'salary', 'interview', 'resume', 'cv'
  ];
  
  // Dating/Relationships keywords
  const datingKeywords = [
    'girlfriend', 'boyfriend', 'partner', 'romance', 'love', 'single', 
    'meet someone', 'date', 'dating', 'relationship', 'tinder', 'hinge', 'bumble'
  ];
  
  // Check dating first (maps to spend_money.dating)
  if (hasKeyword(datingKeywords)) {
    return {
      archetype: 'spend_money',
      domain: 'dating',
      instructions: INSTRUCTIONS.spend_money
    };
  }
  
  // Check fitness (maps to acquire_tool.fitness)
  if (hasKeyword(fitnessKeywords)) {
    return {
      archetype: 'acquire_tool',
      domain: 'fitness',
      instructions: INSTRUCTIONS.acquire_tool
    };
  }
  
  // Check writing/content (maps to publish_publicly.writing)
  if (hasKeyword(writingKeywords) || hasKeyword(musicKeywords)) {
    return {
      archetype: 'publish_publicly',
      domain: 'writing',
      instructions: INSTRUCTIONS.publish_publicly
    };
  }
  
  // Check app/coding/building (maps to ship_ugly_version.app)
  if (hasKeyword(codingKeywords) || hasKeyword(businessKeywords) || hasKeyword(careerKeywords)) {
    return {
      archetype: 'ship_ugly_version',
      domain: 'app',
      instructions: INSTRUCTIONS.ship_ugly_version
    };
  }
  
  // Default to writing if unclear
  return {
    archetype: 'publish_publicly',
    domain: 'writing',
    instructions: INSTRUCTIONS.publish_publicly
  };
}
