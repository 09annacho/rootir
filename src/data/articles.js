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
    teaser: 'When your brain scans constantly for mistakes or judgment, even ordinary days feel exhausting.',
    keywords: ['edge', 'judge', 'judging', 'mistake', 'critic', 'criticism', 'criticizing', 'alert', 'anxious', 'tension', 'tense', 'nervous', 'overthinking', 'wrong', 'perfection', 'worry'],
    popupBody: `
      <p style="margin-bottom: 10px;">Cognitive hypervigilance happens when your mind stays in threat-scanning mode long after a stressful moment has passed. For students juggling grades, social expectations, and constant feedback, it often sounds like an unusually loud inner critic.</p>
      <p style="margin-bottom: 10px;">Rather than meaning something is "wrong" with you, it is an overworked protection habit: your brain tries to spot embarrassment or failure early so it can prevent it.</p>
      <p><strong>What helps most:</strong> Shifting from fighting the thought to noticing your nervous system state first.</p>
    `,
    reasoning: 'Your description points to a brain that is spending extra energy scanning for small mistakes or social judgment. That background tension drains focus and makes rest feel less restful.',
    studies: [
      {
        title: 'Threat-Monitoring & Attentional Fatigue',
        note: 'Research on attentional bias shows that sustained self-monitoring narrows working memory, leaving less cognitive capacity for creative or relaxed thinking.'
      },
      {
        title: 'Self-Criticism vs. Threat Response',
        note: 'Psychologists note that harsh inner dialogue activates the same sympathetic stress pathways as external criticism.'
      }
    ],
    demoStat: {
      percent: 31,
      label: 'of 13–18 yo students report frequent self-monitoring or inner-critic fatigue.'
    },
    actions: [
      'Name the inner voice as a habit: "My brain is trying to protect me, not predict the future."',
      'Lower the physical alert signal with 4 slow exhales (longer exhale than inhale).',
      'Write down one "good enough" standard for the task in front of you today.'
    ]
  },
  {
    id: 'digital-stress',
    topic: 'Digital Stress',
    tag: 'Digital Stress',
    title: 'The 4 PM scroll trap and post-school numbness',
    readTime: '2 min read',
    teaser: 'Why opening short-form apps to unwind often leaves you feeling heavier instead of rested.',
    keywords: ['phone', 'scroll', 'scrolling', 'notification', 'app', 'social', 'media', 'numb', 'empty', 'emptiness', 'drained', 'screen', 'sns', 'compare', 'comparison', 'tiktok', 'instagram'],
    popupBody: `
      <p style="margin-bottom: 10px;">After a full day at school, your brain is low on self-regulation energy. Short-form feeds offer fast novelty, which feels like a break—but rapid context-switching keeps your attention fragmented.</p>
      <p style="margin-bottom: 10px;">That is why you can spend an hour scrolling without feeling truly restored. Psychologists often call this combination of overload and muted energy <em>digital stress</em>.</p>
      <p><strong>What helps most:</strong> Inserting a tiny, quiet 3-minute buffer between getting home and opening any feed.</p>
    `,
    reasoning: 'Your check-in reflects rapid stimulation meeting low energy. When your attention jumps between notifications and short clips, your mind stays passively busy without actually recovering.',
    studies: [
      {
        title: 'Attentional Switching & Mental Fatigue',
        note: 'Studies on media multitasking link frequent notification checks and rapid feed scrolling to higher perceived stress and lower task satisfaction.'
      },
      {
        title: 'Passive Recovery vs. Active Rest',
        note: 'Neuroscience research suggests low-stimulation breaks (quiet sitting, walking, stretching) restore executive focus far better than screen-based breaks.'
      }
    ],
    demoStat: {
      percent: 42,
      label: 'of high school students say phone scrolling leaves them more drained after school.'
    },
    actions: [
      'Take a 5-minute low-stimulation transition right after getting home (water, stretch, window light).',
      'Mute non-human notifications for one hour while resetting after school.',
      'Swap the first scroll impulse with writing one sentence about what you actually feel.'
    ]
  },
  {
    id: 'circadian-disruption',
    topic: 'Circadian',
    tag: 'Circadian Disruption',
    title: 'When late nights turn small worries heavy',
    readTime: '2 min read',
    teaser: 'How shifted sleep rhythms amplify emotional reactivity and make the inner critic louder.',
    keywords: ['sleep', 'slept', 'tired', 'exhausted', 'night', 'late', 'racing', 'awake', 'insomnia', 'bed', 'morning', 'groggy', 'heavy', 'fatigue', 'clock'],
    popupBody: `
      <p style="margin-bottom: 10px;">During the teen years, the body's internal clock (circadian rhythm) naturally shifts later—while school start times stay early. That mismatch creates ongoing sleep debt.</p>
      <p style="margin-bottom: 10px;">Even one or two short nights reduce how smoothly the prefrontal cortex calms down emotional alarms, so vague heaviness or self-doubt hits much harder the next day.</p>
      <p><strong>What helps most:</strong> Protecting morning light cues and giving your mind a quiet wind-down ramp.</p>
    `,
    reasoning: 'Your response connects closely to circadian disruption and sleep debt. When your body clock is out of sync, your brain becomes more reactive to small stressors and slower to shake off heavy feelings.',
    studies: [
      {
        title: 'Prefrontal-Amygdala Regulation & Sleep',
        note: 'Sleep research shows that sleep restriction temporarily weakens the brain’s emotional braking system, amplifying negative interpretations.'
      },
      {
        title: 'Adolescent Circadian Phase Shift',
        note: 'Developmental sleep studies show teenagers naturally release melatonin later at night, making late-night racing thoughts especially common.'
      }
    ],
    demoStat: {
      percent: 38,
      label: 'of 13–18 yo students experience weekly mood heaviness tied to sleep shifts.'
    },
    actions: [
      'Get 5–10 minutes of natural daylight within an hour of waking to anchor your body clock.',
      'Do a 2-minute "brain dump" on paper before bed so racing thoughts have a place to sit.',
      'Remind yourself on low-sleep days: "My mood is louder today because I am tired, not because everything is wrong."'
    ]
  },
  {
    id: 'task-paralysis',
    topic: 'Overwhelm',
    tag: 'Overwhelm & Task Paralysis',
    title: 'Why starting "simple" work can feel impossible',
    readTime: '2 min read',
    teaser: 'Task paralysis is usually an emotion-regulation freeze—not laziness or a lack of willpower.',
    keywords: ['stuck', 'homework', 'start', 'work', 'working', 'focus', 'overwhelm', 'overwhelmed', 'busy', 'clutter', 'cluttered', 'procrastinate', 'procrastination', 'freeze', 'cannot', "can't", 'basic', 'school'],
    popupBody: `
      <p style="margin-bottom: 10px;">Knowing a task is "basic" and still being unable to begin is one of the most frustrating student loops. Usually, the stall is not about the difficulty of the work itself.</p>
      <p style="margin-bottom: 10px;">It happens when your mind feels overwhelmed by too many open loops at once, triggering a quiet freeze response to avoid discomfort or judgment.</p>
      <p><strong>What helps most:</strong> Shrinking the first step until it feels almost laughably small.</p>
    `,
    reasoning: 'Your note points to task paralysis fueled by mental overload. When every unfinished task feels urgent at the same time, the brain protects itself by freezing instead of picking one step.',
    studies: [
      {
        title: 'Emotional Regulation & Procrastination',
        note: 'Behavioral research frames procrastination less as poor time management and more as short-term mood repair from overwhelm or self-doubt.'
      },
      {
        title: 'Activation Energy & Micro-Steps',
        note: 'Goal-setting studies show that defining a concrete 2-minute starting action sharply reduces avoidance.'
      }
    ],
    demoStat: {
      percent: 28,
      label: 'of students in peer surveys struggle most with starting basic tasks when stressed.'
    },
    actions: [
      'Pick just the first 2-minute physical step (open the document, write the title—nothing more).',
      'Write down the 3 loudest tasks in your head, then circle only one to touch today.',
      'Give yourself permission to stop after 10 minutes—starting is the hardest part.'
    ]
  }
];
