/* =====================================================================
   1. KNOWLEDGE BASE (Pre-loaded Core Psychology Topics)
   Transparent, rule-based keywords so anyone inspecting the code can
   see exactly how check-ins map to articles & psychological reasoning.
   ===================================================================== */
export const ARTICLES_DB = [
  {
    id: 'cognitive-hypervigilance',
    topic: 'Hypervigilance',
    tag: 'Cognitive Hypervigilance',
    title: 'Why your inner critic feels stuck on high alert',
    readTime: '2 min read',
    teaser: 'When your brain keeps scanning for mistakes or judgment, ordinary days feel exhausting.',
    keywords: ['edge', 'judge', 'judging', 'mistake', 'critic', 'criticism', 'criticizing', 'alert', 'anxious', 'tension', 'tense', 'nervous', 'overthinking', 'wrong', 'perfection', 'worry'],
    popupBody: `
      <p style="margin-bottom: 10px;">Cognitive hypervigilance happens when your mind stays in threat-scanning mode long after a stressful moment has ended. With grades, social expectations, and constant feedback, it often shows up as a loud inner critic.</p>
      <p style="margin-bottom: 10px;">It is an overworked protection habit: your brain tries to spot embarrassment or failure early so it can prevent it.</p>
      <p>Instead of arguing with every thought, start by checking in with your body and slowing your breathing.</p>
    `,
    reasoning: 'You described spending extra energy scanning for small mistakes or social judgment. That background tension drains focus and makes rest harder to feel.',
    studies: [
      {
        title: 'Threat-Monitoring & Attentional Fatigue',
        note: 'Sustained self-monitoring narrows working memory, leaving less room for relaxed or creative thinking.'
      },
      {
        title: 'Self-Criticism & Threat Response',
        note: 'Harsh inner dialogue can trigger the same physical stress pathways as criticism from someone else.'
      }
    ],
    demoStat: {
      percent: 31,
      label: 'of 13–18 yo students report frequent self-monitoring or inner-critic fatigue.'
    },
    actions: [
      'Name the inner voice as a habit: "My brain is trying to protect me, not predict the future."',
      'Slow your breathing with 4 long exhales (longer out than in) to dial down the alert feeling.',
      'Write down one "good enough" standard for the task in front of you today.'
    ]
  },
  {
    id: 'digital-stress',
    topic: 'Digital Stress',
    tag: 'Digital Stress',
    title: 'The 4 PM scroll trap and post-school numbness',
    readTime: '2 min read',
    teaser: 'Opening short-form apps to unwind often leaves you feeling heavier instead of rested.',
    keywords: ['phone', 'scroll', 'scrolling', 'notification', 'app', 'social', 'media', 'numb', 'empty', 'emptiness', 'drained', 'screen', 'sns', 'compare', 'comparison', 'tiktok', 'instagram'],
    popupBody: `
      <p style="margin-bottom: 10px;">After a full school day, your self-regulation energy is low. Short-form feeds give you fast novelty that feels like a break, while the constant context-switching keeps your attention scattered.</p>
      <p style="margin-bottom: 10px;">That is why an hour of scrolling can leave you drained. That mix of overload and muted energy is often called <em>digital stress</em>.</p>
      <p>A quiet 3-minute pause between getting home and opening any feed helps reset your pace.</p>
    `,
    reasoning: 'Fast stimulation is hitting low energy here. Jumping between notifications and short clips keeps your mind passively busy, so it never gets a chance to rest.',
    studies: [
      {
        title: 'Attentional Switching & Mental Fatigue',
        note: 'Frequent notification checks and rapid feed scrolling are linked to higher perceived stress and lower task satisfaction.'
      },
      {
        title: 'Passive Recovery vs. Active Rest',
        note: 'Low-stimulation breaks like sitting quietly, walking, or stretching restore focus better than screen breaks.'
      }
    ],
    demoStat: {
      percent: 42,
      label: 'of high school students say scrolling leaves them more drained after school.'
    },
    actions: [
      'Take 5 quiet minutes right after getting home (water, a stretch, looking out a window).',
      'Mute non-human notifications for one hour while resetting after school.',
      'Before scrolling, write one sentence about how you feel right now.'
    ]
  },
  {
    id: 'circadian-disruption',
    topic: 'Circadian',
    tag: 'Circadian Disruption',
    title: 'When late nights turn small worries heavy',
    readTime: '2 min read',
    teaser: 'Shifted sleep rhythms amplify emotional reactivity and make your inner critic louder.',
    keywords: ['sleep', 'slept', 'tired', 'exhausted', 'night', 'late', 'racing', 'awake', 'insomnia', 'bed', 'morning', 'groggy', 'heavy', 'fatigue', 'clock'],
    popupBody: `
      <p style="margin-bottom: 10px;">During the teen years, your internal clock (circadian rhythm) shifts later, while school start times stay early. That mismatch builds sleep debt.</p>
      <p>Even one or two short nights make it harder for the prefrontal cortex to calm emotional reactions, so vague heaviness or self-doubt hits harder the next day. Morning daylight and a short wind-down routine help pull your rhythm back.</p>
    `,
    reasoning: 'Low sleep and a shifted body clock make you more reactive to small stressors and slower to shake off heavy feelings.',
    studies: [
      {
        title: 'Prefrontal-Amygdala Regulation & Sleep',
        note: 'Short sleep temporarily weakens the brain’s emotional braking system, making negative reads on events more likely.'
      },
      {
        title: 'Adolescent Circadian Phase Shift',
        note: 'Teenagers release melatonin later at night than younger kids or adults, which makes late-night racing thoughts common.'
      }
    ],
    demoStat: {
      percent: 38,
      label: 'of 13–18 yo students feel weekly mood heaviness tied to sleep shifts.'
    },
    actions: [
      'Get 5 to 10 minutes of daylight within an hour of waking to anchor your body clock.',
      'Do a 2-minute brain dump on paper before bed so racing thoughts have somewhere to go.',
      'On low-sleep days, remind yourself: "My mood is louder today because I am tired, not because everything is wrong."'
    ]
  },
  {
    id: 'task-paralysis',
    topic: 'Overwhelm',
    tag: 'Overwhelm & Task Paralysis',
    title: 'Why starting "simple" work can feel impossible',
    readTime: '2 min read',
    teaser: 'Task paralysis is usually an emotion-regulation freeze, not laziness or weak willpower.',
    keywords: ['stuck', 'homework', 'start', 'work', 'working', 'focus', 'overwhelm', 'overwhelmed', 'busy', 'clutter', 'cluttered', 'procrastinate', 'procrastination', 'freeze', 'cannot', "can't", 'basic', 'school'],
    popupBody: `
      <p style="margin-bottom: 10px;">When a task looks basic, stalling on it feels frustrating. Usually the stall has little to do with how hard the work is.</p>
      <p>Too many open loops hit at once, and your brain freezes to avoid discomfort or judgment. Shrink the first step until it feels easy to start.</p>
    `,
    reasoning: 'When every unfinished task feels urgent at the same time, your brain stalls instead of picking one place to start.',
    studies: [
      {
        title: 'Emotional Regulation & Procrastination',
        note: 'Procrastination often works as short-term relief from overwhelm or self-doubt rather than a time-management issue.'
      },
      {
        title: 'Activation Energy & Micro-Steps',
        note: 'Picking a concrete 2-minute first step makes it easier to get past avoidance.'
      }
    ],
    demoStat: {
      percent: 28,
      label: 'of students say starting basic tasks is hardest when they are stressed.'
    },
    actions: [
      'Pick the first 2-minute physical step (open the doc, write the title, nothing more).',
      'Write down the 3 loudest tasks in your head, then circle one to touch today.',
      'Allow yourself to stop after 10 minutes. Starting is the hardest part.'
    ]
  }
];
