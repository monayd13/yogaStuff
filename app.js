// MMM - Moh Mindfulness Movement - app.js
// In-browser suggestion engine with asana library and pranayama practices.

// ========== PRANAYAMA LIBRARY ==========
// Eight Traditional Pranayama Techniques from Yoga Sutras
const PRANAYAMA = [
  {
    id: 'nadi_shodhana',
    name: 'Nadi Shodhana',
    english: 'Alternate Nostril Breathing',
    duration: '5-10 min',
    description: 'Balances left (Ida) and right (Pingala) energy channels, purifies nadis, calms the mind, and harmonizes the nervous system.',
    steps: [
      'Sit in a comfortable meditative posture with spine erect',
      'Use Vishnu Mudra: fold index and middle fingers toward palm',
      'Close right nostril with right thumb',
      'Inhale slowly and deeply through left nostril',
      'Close left nostril with ring finger, release right nostril',
      'Exhale slowly through right nostril',
      'Inhale through right nostril',
      'Close right, exhale through left - this completes one round',
      'Continue for 5-10 minutes, maintaining smooth, equal breath'
    ]
  },
  {
    id: 'ujjayi',
    name: 'Ujjayi Pranayama',
    english: 'Victorious Breath / Ocean Breath',
    duration: '5-10 min',
    description: 'Builds internal heat (tapas), improves concentration, calms nervous system, and enhances prana flow throughout the body.',
    steps: [
      'Sit in a comfortable position with spine straight',
      'Slightly constrict the back of your throat (glottis)',
      'Breathe in and out through nose only',
      'Create a soft ocean or whisper sound in the throat',
      'Keep breath smooth, steady, and controlled',
      'Maintain equal length of inhalation and exhalation',
      'Practice for 5-10 minutes with full awareness'
    ]
  },
  {
    id: 'bhastrika',
    name: 'Bhastrika Pranayama',
    english: 'Bellows Breath',
    duration: '3-5 min',
    description: 'Increases oxygen supply, energizes the body, clears respiratory passages, and awakens dormant energy.',
    steps: [
      'Sit with spine erect in a stable posture',
      'Take a deep breath in through both nostrils',
      'Exhale forcefully through both nostrils',
      'Immediately inhale forcefully with equal force',
      'Continue rapid, forceful breathing like bellows',
      'Start with 10 rounds, rest, then repeat',
      'Gradually increase to 3 sets of 20 rounds',
      'Always end with normal breathing'
    ]
  },
  {
    id: 'kapalabhati',
    name: 'Kapalabhati',
    english: 'Skull Shining Breath',
    duration: '5-7 min',
    description: 'Purifies frontal brain region, energizes entire body, clears mind, detoxifies respiratory system, and strengthens abdominal muscles.',
    steps: [
      'Sit with spine erect and hands on knees',
      'Take a deep breath in',
      'Exhale forcefully through nose by contracting abdomen sharply',
      'Let inhalation happen passively and naturally',
      'Focus on forceful exhalation only',
      'Start with 20 strokes, gradually increase to 60-120',
      'Practice 3 rounds with rest in between',
      'Breathe normally between rounds'
    ]
  },
  {
    id: 'bhramari',
    name: 'Bhramari Pranayama',
    english: 'Humming Bee Breath',
    duration: '5-7 min',
    description: 'Reduces stress and anxiety, lowers blood pressure, calms the mind, improves concentration, and promotes deep relaxation.',
    steps: [
      'Sit comfortably with spine straight and eyes closed',
      'Place index fingers gently on ears (Shanmukhi Mudra - optional)',
      'Inhale deeply through nose',
      'Exhale slowly while making a steady humming sound like a bee',
      'Feel the vibration resonating in your head',
      'Keep the sound smooth and continuous',
      'Repeat 5-10 times',
      'Sit quietly afterward to absorb the effects'
    ]
  },
  {
    id: 'surya_bhedana',
    name: 'Surya Bhedana',
    english: 'Sun Piercing Breath',
    duration: '5-7 min',
    description: 'Activates solar energy (Pingala nadi), increases body heat, improves digestion, energizes the body, and enhances vitality.',
    steps: [
      'Sit in a meditative posture with spine erect',
      'Close left nostril with ring finger',
      'Inhale slowly and deeply through right nostril only',
      'Close both nostrils and retain breath comfortably',
      'Release left nostril and exhale slowly',
      'Keep left nostril open, close right, and repeat',
      'Always inhale through right, exhale through left',
      'Practice 10-15 rounds'
    ]
  },
  {
    id: 'chandra_bhedana',
    name: 'Chandra Bhedana',
    english: 'Moon Piercing Breath',
    duration: '5-7 min',
    description: 'Activates lunar energy (Ida nadi), cools the body, calms the mind, reduces stress, and promotes relaxation and sleep.',
    steps: [
      'Sit comfortably with spine straight',
      'Close right nostril with right thumb',
      'Inhale slowly and deeply through left nostril only',
      'Close both nostrils and retain breath gently',
      'Release right nostril and exhale slowly',
      'Keep right nostril open, close left, and repeat',
      'Always inhale through left, exhale through right',
      'Practice 10-15 rounds, especially before sleep'
    ]
  },
  {
    id: 'sheetali',
    name: 'Sheetali Pranayama',
    english: 'Cooling Breath',
    duration: '5-7 min',
    description: 'Cools the body and mind, reduces anger and stress, lowers blood pressure, purifies blood, and quenches thirst.',
    steps: [
      'Sit in a comfortable position with spine erect',
      'Roll your tongue into a tube (or purse lips if unable)',
      'Inhale slowly and deeply through the rolled tongue',
      'Feel the cool air entering',
      'Close mouth and exhale through nose',
      'Feel the cooling sensation throughout body',
      'Repeat 10-15 times',
      'Especially beneficial in hot weather or when feeling heated'
    ]
  }
];

// ========== ASANA LIBRARY ==========

const ASANAS = [
  {
    id: 'tadasana',
    name: 'Tadasana',
    sanskrit: 'Mountain Pose',
    levels: ['beginner', 'intermediate', 'advanced'],
    goals: ['balance', 'strength', 'energy', 'relaxation'],
    areas: ['full_body', 'back'],
    intensity: ['gentle', 'moderate'],
    tags: ['foundation', 'posture', 'grounding'],
    tips: 'Feet hip-width, engage thighs, lengthen through crown, steady breath.',
    steps: [
      'Stand with feet hip-width apart, toes pointing forward',
      'Distribute weight evenly across both feet',
      'Engage your thigh muscles and lift kneecaps',
      'Lengthen your tailbone toward the floor',
      'Roll shoulders back and down, arms at sides',
      'Lengthen through the crown of your head',
      'Breathe steadily, hold for 30-60 seconds'
    ],
    benefits: [
      'Improves posture and body awareness',
      'Strengthens thighs, knees, and ankles',
      'Firms abdomen and buttocks',
      'Reduces flat feet',
      'Develops focus and concentration'
    ],
    contraindications: [
      'Low blood pressure (may cause dizziness)'
    ]
  },
  {
    id: 'balasana',
    name: 'Balasana',
    sanskrit: 'Child\'s Pose',
    levels: ['beginner', 'intermediate', 'advanced'],
    goals: ['relaxation', 'back_pain', 'flexibility'],
    areas: ['back', 'hips'],
    intensity: ['gentle'],
    tags: ['restorative', 'soothing'],
    tips: 'Knees wide or together, support forehead, soften shoulders.',
    steps: [
      'Kneel on the floor with big toes touching',
      'Sit back on your heels',
      'Separate knee hip-width or wider',
      'Exhale and lay torso down between thighs',
      'Extend arms forward or alongside body',
      'Rest forehead on mat or a block',
      'Breathe deeply, hold for 1-3 minutes'
    ],
    benefits: [
      'Gently stretches hips, thighs, and ankles',
      'Calms the brain and relieves stress',
      'Relieves back and neck pain',
      'Massages internal organs',
      'Promotes feelings of safety and comfort'
    ],
    contraindications: [
      'Diarrhea',
      'Pregnancy (use wide-knee variation)',
      'Knee injury (use props for support)'
    ]
  },
  {
    id: 'marjaryasana_bitilasana',
    name: 'Cat-Cow',
    sanskrit: 'Marjaryasana–Bitilasana',
    levels: ['beginner', 'intermediate', 'advanced'],
    goals: ['flexibility', 'back_pain', 'energy'],
    areas: ['back', 'neck_shoulders'],
    intensity: ['gentle', 'moderate'],
    tags: ['spinal mobility', 'warm-up'],
    tips: 'Coordinate breath with movement, spread fingers, press through palms.',
    steps: [
      'Start on hands and knees in tabletop position',
      'Align wrists under shoulders, knees under hips',
      'Inhale: drop belly, lift chest and tailbone (Cow)',
      'Exhale: round spine, tuck chin and tailbone (Cat)',
      'Continue flowing between poses with breath',
      'Repeat 5-10 rounds'
    ],
    benefits: [
      'Increases spinal flexibility',
      'Stretches back and neck',
      'Massages internal organs',
      'Relieves stress and calms the mind',
      'Improves posture and balance'
    ],
    contraindications: [
      'Neck injury (keep head neutral)',
      'Wrist pain (use fists or forearms)'
    ]
  },
  {
    id: 'adho_mukha_svanasana',
    name: 'Downward-Facing Dog',
    sanskrit: 'Adho Mukha Svanasana',
    levels: ['beginner', 'intermediate', 'advanced'],
    goals: ['strength', 'flexibility', 'energy'],
    areas: ['hamstrings', 'shoulders', 'full_body'],
    intensity: ['moderate', 'strong'],
    tags: ['inversion', 'lengthening'],
    tips: 'Bend knees as needed, long spine, press through hands, relax neck.',
    steps: [
      'Start on hands and knees',
      'Tuck toes and lift hips up and back',
      'Press hands firmly into mat, fingers spread',
      'Straighten legs as much as comfortable',
      'Lengthen spine, relax neck',
      'Press heels toward floor',
      'Hold for 5-10 breaths'
    ],
    benefits: [
      'Strengthens arms, shoulders, and legs',
      'Stretches hamstrings, calves, and spine',
      'Energizes the body',
      'Relieves headaches and insomnia',
      'Improves digestion'
    ],
    contraindications: [
      'Carpal tunnel syndrome',
      'High blood pressure',
      'Late-term pregnancy',
      'Severe headache'
    ]
  },
  {
    id: 'virabhadrasana_ii',
    name: 'Warrior II',
    sanskrit: 'Virabhadrasana II',
    levels: ['beginner', 'intermediate', 'advanced'],
    goals: ['strength', 'balance', 'energy'],
    areas: ['hips', 'legs', 'core'],
    intensity: ['moderate', 'strong'],
    tags: ['focus', 'stability'],
    tips: 'Front knee over ankle, back leg strong, gaze over front hand.',
    steps: [
      'Stand with feet wide apart (3-4 feet)',
      'Turn right foot out 90 degrees, left foot slightly in',
      'Bend right knee over ankle',
      'Extend arms parallel to floor',
      'Gaze over right fingertips',
      'Keep torso upright, shoulders over hips',
      'Hold 30-60 seconds, repeat other side'
    ],
    benefits: [
      'Strengthens legs, ankles, and core',
      'Opens hips and chest',
      'Improves stamina and concentration',
      'Stimulates abdominal organs',
      'Builds confidence and focus'
    ],
    contraindications: [
      'Diarrhea',
      'High blood pressure (avoid if severe)',
      'Neck problems (look forward, not over hand)'
    ]
  },
  {
    id: 'trikonasana',
    name: 'Trikonasana',
    sanskrit: 'Triangle Pose',
    levels: ['beginner', 'intermediate', 'advanced'],
    goals: ['flexibility', 'balance'],
    areas: ['hamstrings', 'hips', 'back'],
    intensity: ['gentle', 'moderate'],
    tags: ['side-body opening', 'alignment'],
    tips: 'Lengthen both sides of the torso, stack shoulders, micro-bend knees.',
    steps: [
      'Stand with feet wide, arms extended',
      'Turn right foot out, left foot slightly in',
      'Reach right arm forward, then down to shin/block',
      'Extend left arm up, stack shoulders',
      'Lengthen both sides of torso equally',
      'Gaze up, forward, or down',
      'Hold 30-60 seconds, repeat other side'
    ],
    benefits: [
      'Stretches legs, hips, and spine',
      'Opens chest and shoulders',
      'Stimulates abdominal organs',
      'Relieves stress and anxiety',
      'Improves balance and stability'
    ],
    contraindications: [
      'Diarrhea',
      'Headache',
      'Low blood pressure',
      'Neck problems (look down or forward)'
    ]
  },
  {
    id: 'setu_bandhasana',
    name: 'Bridge Pose',
    sanskrit: 'Setu Bandhasana',
    levels: ['beginner', 'intermediate', 'advanced'],
    goals: ['strength', 'back_pain', 'energy'],
    areas: ['back', 'glutes', 'core'],
    intensity: ['gentle', 'moderate'],
    tags: ['heart opener', 'backbend'],
    tips: 'Press feet firmly, lengthen tailbone toward knees, keep neck neutral.',
    steps: [
      'Lie on back, knees bent, feet hip-width',
      'Arms alongside body, palms down',
      'Press feet and arms into floor',
      'Lift hips toward ceiling',
      'Interlace fingers under back (optional)',
      'Keep neck neutral, don\'t turn head',
      'Hold 30-60 seconds, lower slowly'
    ],
    benefits: [
      'Strengthens back, glutes, and legs',
      'Stretches chest, neck, and spine',
      'Calms the brain and reduces anxiety',
      'Stimulates thyroid and abdominal organs',
      'Improves digestion'
    ],
    contraindications: [
      'Neck injury',
      'Knee injury (use props)',
      'Pregnancy (use supported variation)'
    ]
  },
  {
    id: 'savasana',
    name: 'Savasana',
    sanskrit: 'Corpse Pose',
    levels: ['beginner', 'intermediate', 'advanced'],
    goals: ['relaxation'],
    areas: ['full_body'],
    intensity: ['gentle'],
    tags: ['integration', 'rest'],
    tips: 'Support under knees if helpful, relax jaw and eyes, steady breath.',
    steps: [
      'Lie on back with legs extended',
      'Arms at sides, palms facing up',
      'Close eyes and relax entire body',
      'Let feet fall open naturally',
      'Soften jaw, tongue, and eyes',
      'Breathe naturally and deeply',
      'Rest for 5-15 minutes'
    ],
    benefits: [
      'Reduces stress and anxiety',
      'Lowers blood pressure',
      'Promotes deep relaxation',
      'Integrates benefits of practice',
      'Improves sleep quality'
    ],
    contraindications: [
      'Late pregnancy (lie on left side)',
      'Back injury (use props for support)'
    ]
  },
  {
    id: 'uttanasana',
    name: 'Uttanasana',
    sanskrit: 'Standing Forward Bend',
    levels: ['beginner', 'intermediate', 'advanced'],
    goals: ['flexibility', 'relaxation', 'back_pain'],
    areas: ['hamstrings', 'back', 'neck_shoulders'],
    intensity: ['gentle', 'moderate'],
    tags: ['forward fold', 'calming'],
    tips: 'Bend knees if needed, let head hang heavy, breathe into back body.',
    steps: [
      'Stand in Tadasana with feet hip-width apart',
      'Inhale and lengthen spine',
      'Exhale and fold forward from hips',
      'Let arms hang or hold opposite elbows',
      'Bend knees slightly if hamstrings are tight',
      'Relax head and neck completely',
      'Hold for 5-10 breaths'
    ],
    benefits: [
      'Stretches hamstrings, calves, and hips',
      'Strengthens thighs and knees',
      'Calms the mind and relieves stress',
      'Stimulates liver and kidneys',
      'Improves digestion'
    ],
    contraindications: [
      'Back injury (keep knees bent)',
      'High blood pressure (use support)',
      'Glaucoma or detached retina'
    ]
  },
  {
    id: 'virabhadrasana_i',
    name: 'Warrior I',
    sanskrit: 'Virabhadrasana I',
    levels: ['beginner', 'intermediate', 'advanced'],
    goals: ['strength', 'balance', 'energy'],
    areas: ['legs', 'hips', 'shoulders', 'core'],
    intensity: ['moderate', 'strong'],
    tags: ['standing', 'strength building'],
    tips: 'Square hips forward, back heel grounded, arms reach up strongly.',
    steps: [
      'Step right foot forward, left foot back',
      'Turn left foot out 45 degrees',
      'Bend right knee over ankle',
      'Square hips to face forward',
      'Raise arms overhead, palms facing',
      'Gaze up toward hands',
      'Hold 30-60 seconds, repeat other side'
    ],
    benefits: [
      'Strengthens legs, arms, and back',
      'Opens chest and shoulders',
      'Improves focus and balance',
      'Stretches hip flexors',
      'Builds stamina and confidence'
    ],
    contraindications: [
      'High blood pressure (keep arms at heart)',
      'Shoulder problems (keep arms lower)',
      'Knee injury (reduce bend)'
    ]
  },
  {
    id: 'virabhadrasana_iii',
    name: 'Warrior III',
    sanskrit: 'Virabhadrasana III',
    levels: ['intermediate', 'advanced'],
    goals: ['balance', 'strength', 'focus'],
    areas: ['legs', 'core', 'back', 'shoulders'],
    intensity: ['moderate', 'strong'],
    tags: ['balance', 'core strength'],
    tips: 'Engage core, flex back foot, keep hips level, gaze down.',
    steps: [
      'Start in Warrior I position',
      'Shift weight onto front foot',
      'Lean torso forward as back leg lifts',
      'Extend arms forward or at sides',
      'Create one straight line from fingertips to back heel',
      'Keep hips level and squared',
      'Hold 5-10 breaths, repeat other side'
    ],
    benefits: [
      'Strengthens legs, ankles, and core',
      'Improves balance and coordination',
      'Tones abdominal muscles',
      'Enhances focus and concentration',
      'Improves posture'
    ],
    contraindications: [
      'High blood pressure',
      'Balance issues (use wall support)',
      'Recent leg or hip injury'
    ]
  },
  {
    id: 'utthita_trikonasana',
    name: 'Extended Triangle',
    sanskrit: 'Utthita Trikonasana',
    levels: ['beginner', 'intermediate', 'advanced'],
    goals: ['flexibility', 'strength', 'balance'],
    areas: ['legs', 'hips', 'back', 'core'],
    intensity: ['moderate'],
    tags: ['standing', 'side stretch'],
    tips: 'Keep both legs straight, lengthen spine, open chest toward ceiling.',
    steps: [
      'Stand with feet wide, arms extended',
      'Turn right foot out 90 degrees',
      'Reach right arm toward right foot',
      'Place hand on shin, ankle, or floor',
      'Extend left arm straight up',
      'Stack shoulders, open chest',
      'Hold 30-60 seconds, repeat other side'
    ],
    benefits: [
      'Stretches legs, groins, and hips',
      'Opens chest and shoulders',
      'Strengthens legs and core',
      'Stimulates abdominal organs',
      'Relieves back pain and sciatica'
    ],
    contraindications: [
      'Diarrhea',
      'Headache or migraine',
      'Low blood pressure',
      'Neck injury (look forward, not up)'
    ]
  },
  {
    id: 'paschimottanasana',
    name: 'Seated Forward Bend',
    sanskrit: 'Paschimottanasana',
    levels: ['beginner', 'intermediate', 'advanced'],
    goals: ['flexibility', 'relaxation', 'back_pain'],
    areas: ['hamstrings', 'back'],
    intensity: ['gentle', 'moderate'],
    tags: ['seated', 'forward fold', 'calming'],
    tips: 'Lead with chest, not head. Bend knees if needed. Breathe into stretch.',
    steps: [
      'Sit with legs extended straight',
      'Flex feet, engage thighs',
      'Inhale and lengthen spine',
      'Exhale and fold forward from hips',
      'Reach for feet, ankles, or shins',
      'Keep spine long, chest open',
      'Hold 1-3 minutes, breathing deeply'
    ],
    benefits: [
      'Stretches spine, shoulders, and hamstrings',
      'Calms the mind and relieves stress',
      'Stimulates liver, kidneys, and digestive organs',
      'Improves digestion',
      'Therapeutic for high blood pressure'
    ],
    contraindications: [
      'Back injury or herniated disc',
      'Asthma (avoid deep forward fold)',
      'Diarrhea'
    ]
  },
  {
    id: 'bhujangasana',
    name: 'Cobra Pose',
    sanskrit: 'Bhujangasana',
    levels: ['beginner', 'intermediate', 'advanced'],
    goals: ['flexibility', 'strength', 'back_pain'],
    areas: ['back', 'core', 'shoulders'],
    intensity: ['gentle', 'moderate'],
    tags: ['backbend', 'heart opener'],
    tips: 'Use back muscles more than arms, keep elbows slightly bent, shoulders down.',
    steps: [
      'Lie face down, legs extended',
      'Place hands under shoulders',
      'Press tops of feet into floor',
      'Inhale and lift chest off floor',
      'Keep elbows close to body',
      'Draw shoulders back and down',
      'Hold 15-30 seconds, repeat 2-3 times'
    ],
    benefits: [
      'Strengthens spine and back muscles',
      'Opens chest and lungs',
      'Stimulates abdominal organs',
      'Relieves stress and fatigue',
      'Therapeutic for asthma'
    ],
    contraindications: [
      'Back injury or herniated disc',
      'Carpal tunnel syndrome',
      'Headache',
      'Pregnancy'
    ]
  },
  {
    id: 'urdhva_mukha_svanasana',
    name: 'Upward-Facing Dog',
    sanskrit: 'Urdhva Mukha Svanasana',
    levels: ['intermediate', 'advanced'],
    goals: ['strength', 'flexibility', 'energy'],
    areas: ['back', 'core', 'shoulders', 'arms'],
    intensity: ['moderate', 'strong'],
    tags: ['backbend', 'energizing'],
    tips: 'Lift thighs off floor, press through hands, open chest fully.',
    steps: [
      'Start lying face down',
      'Place hands beside lower ribs',
      'Press into hands and tops of feet',
      'Straighten arms and lift body',
      'Only hands and tops of feet touch floor',
      'Roll shoulders back, lift chest',
      'Hold 15-30 seconds'
    ],
    benefits: [
      'Strengthens spine, arms, and wrists',
      'Opens chest and lungs deeply',
      'Stimulates abdominal organs',
      'Improves posture',
      'Energizes and invigorates'
    ],
    contraindications: [
      'Back injury',
      'Carpal tunnel syndrome',
      'Headache',
      'Pregnancy'
    ]
  },
  {
    id: 'navasana',
    name: 'Boat Pose',
    sanskrit: 'Navasana',
    levels: ['intermediate', 'advanced'],
    goals: ['strength', 'balance', 'core'],
    areas: ['core', 'hip_flexors', 'legs'],
    intensity: ['strong'],
    tags: ['core strength', 'balance'],
    tips: 'Keep spine straight, breathe steadily, modify by bending knees.',
    steps: [
      'Sit with knees bent, feet flat',
      'Lean back slightly, lift feet',
      'Extend legs to 45-degree angle',
      'Reach arms forward parallel to floor',
      'Keep spine straight, chest lifted',
      'Balance on sitting bones',
      'Hold 10-20 seconds, repeat 3-5 times'
    ],
    benefits: [
      'Strengthens core and hip flexors',
      'Improves balance and stability',
      'Stimulates kidneys and intestines',
      'Tones abdominal muscles',
      'Improves digestion'
    ],
    contraindications: [
      'Neck or back injury',
      'Low blood pressure',
      'Headache or migraine',
      'Pregnancy (after first trimester)'
    ]
  },
  {
    id: 'ardha_matsyendrasana',
    name: 'Half Lord of the Fishes',
    sanskrit: 'Ardha Matsyendrasana',
    levels: ['intermediate', 'advanced'],
    goals: ['flexibility', 'back_pain'],
    areas: ['back', 'hips', 'neck_shoulders'],
    intensity: ['moderate'],
    tags: ['twist', 'seated'],
    tips: 'Lengthen spine on inhale, twist deeper on exhale, keep both sit bones grounded.',
    steps: [
      'Sit with legs extended',
      'Bend right knee, place foot outside left thigh',
      'Bend left knee, tuck foot near right hip',
      'Inhale and lengthen spine',
      'Exhale and twist to the right',
      'Left elbow presses against right knee',
      'Hold 30-60 seconds, repeat other side'
    ],
    benefits: [
      'Stretches shoulders, hips, and neck',
      'Stimulates digestive organs',
      'Energizes the spine',
      'Relieves back pain and fatigue',
      'Improves spinal flexibility'
    ],
    contraindications: [
      'Back or spine injury',
      'Recent abdominal surgery',
      'Pregnancy (modify significantly)'
    ]
  },
  {
    id: 'halasana',
    name: 'Plow Pose',
    sanskrit: 'Halasana',
    levels: ['intermediate', 'advanced'],
    goals: ['flexibility', 'relaxation'],
    areas: ['back', 'neck_shoulders', 'hamstrings'],
    intensity: ['moderate', 'strong'],
    tags: ['inversion', 'calming'],
    tips: 'Never turn head in this pose, use blanket under shoulders, exit slowly.',
    steps: [
      'Lie on back, arms at sides',
      'Lift legs overhead to 90 degrees',
      'Press hands into floor for support',
      'Continue lifting hips, bring legs over head',
      'Touch toes to floor behind head',
      'Interlace fingers, straighten arms',
      'Hold 1-5 minutes, exit slowly'
    ],
    benefits: [
      'Stretches shoulders and spine',
      'Calms the nervous system',
      'Stimulates thyroid and abdominal organs',
      'Reduces stress and fatigue',
      'Therapeutic for insomnia'
    ],
    contraindications: [
      'Neck injury',
      'High blood pressure',
      'Menstruation',
      'Pregnancy',
      'Diarrhea'
    ]
  },
  {
    id: 'sarvangasana',
    name: 'Shoulder Stand',
    sanskrit: 'Sarvangasana',
    levels: ['advanced'],
    goals: ['strength', 'balance', 'energy'],
    areas: ['shoulders', 'core', 'full_body'],
    intensity: ['strong'],
    tags: ['inversion', 'energizing'],
    tips: 'Use blankets under shoulders, never turn head, practice with guidance first.',
    steps: [
      'Lie on back with blanket under shoulders',
      'Lift legs to 90 degrees',
      'Press hands into lower back for support',
      'Lift hips and bring legs overhead',
      'Walk hands up back toward shoulder blades',
      'Straighten legs vertically',
      'Hold 30 seconds to 3 minutes'
    ],
    benefits: [
      'Calms the mind and nervous system',
      'Stimulates thyroid and metabolism',
      'Strengthens shoulders and core',
      'Improves circulation',
      'Therapeutic for insomnia and anxiety'
    ],
    contraindications: [
      'Neck injury',
      'High blood pressure',
      'Heart conditions',
      'Menstruation',
      'Pregnancy',
      'Glaucoma'
    ]
  },
  {
    id: 'sirsasana',
    name: 'Headstand',
    sanskrit: 'Sirsasana',
    levels: ['advanced'],
    goals: ['strength', 'balance', 'focus'],
    areas: ['core', 'shoulders', 'arms', 'full_body'],
    intensity: ['strong'],
    tags: ['inversion', 'king of asanas'],
    tips: 'Learn with qualified teacher, use wall for support, build up gradually.',
    steps: [
      'Kneel and interlace fingers on mat',
      'Place crown of head on floor',
      'Cup back of head with hands',
      'Straighten legs, walk feet toward head',
      'Engage core and lift legs up',
      'Stack hips over shoulders',
      'Hold 10 seconds to 5 minutes',
      'Exit slowly with control'
    ],
    benefits: [
      'Increases blood flow to brain',
      'Strengthens core, shoulders, and arms',
      'Improves focus and mental clarity',
      'Stimulates pituitary and pineal glands',
      'Builds confidence and courage'
    ],
    contraindications: [
      'Neck or back injury',
      'High blood pressure',
      'Heart conditions',
      'Headache or migraine',
      'Menstruation',
      'Pregnancy',
      'Glaucoma'
    ]
  },
];

function byId(id) { return document.getElementById(id); }

function getFormValues() {
  const goal = byId('goal').value;
  const level = byId('level').value;
  const duration = Number(byId('duration').value || 30);
  const asanaQuery = (byId('asana').value || '').trim().toLowerCase();
  const notes = (byId('notes').value || '').trim();
  const areas = Array.from(document.querySelectorAll('input[name="areas"]:checked')).map(i => i.value);
  const intensity = (document.querySelector('input[name="intensity"]:checked') || {}).value || 'gentle';
  return { goal, level, duration, areas, intensity, asanaQuery, notes };
}

function scoreAsana(a, prefs) {
  let score = 0;
  if (a.levels.includes(prefs.level)) score += 3;
  if (a.goals.includes(prefs.goal)) score += 4;
  if (a.intensity.includes(prefs.intensity)) score += 2;
  if (prefs.areas.length) {
    const overlap = prefs.areas.filter(x => a.areas.includes(x)).length;
    score += overlap * 2;
  }
  if (prefs.asanaQuery) {
    const hay = (a.name + ' ' + a.sanskrit + ' ' + a.tags.join(' ')).toLowerCase();
    if (hay.includes(prefs.asanaQuery)) score += 5;
  }
  return score;
}

function suggestAsanas(prefs, limit = 8) {
  const scored = ASANAS
    .map(a => ({ a, s: scoreAsana(a, prefs) }))
    .filter(x => x.s > 0)
    .sort((x, y) => y.s - x.s)
    .slice(0, limit)
    .map(x => x.a);
  return scored.length ? scored : [ASANAS.find(a => a.id === 'balasana'), ASANAS.find(a => a.id === 'tadasana')];
}

function renderResults(list) {
  const container = byId('results');
  container.innerHTML = '';
  if (!list || !list.length) {
    const p = document.createElement('p');
    p.className = 'empty';
    p.textContent = 'No suggestions yet. Fill the form and hit Get Suggestions.';
    container.appendChild(p);
    return;
  }
  list.forEach(a => {
    const card = document.createElement('article');
    card.className = 'asana-card';
    card.innerHTML = `
      <h3>${a.name}</h3>
      <p class="sub">${a.sanskrit}</p>
      <div class="badges">
        ${a.levels.map(l => `<span class="badge">${l}</span>`).join('')}
        ${a.tags.map(t => `<span class="badge">${t}</span>`).join('')}
      </div>
      <p>${a.tips}</p>
    `;
    card.addEventListener('click', () => showAsanaDetail(a));
    container.appendChild(card);
  });
}

function renderPranayama() {
  const container = byId('pranayama-list');
  container.innerHTML = '';
  PRANAYAMA.forEach(p => {
    const item = document.createElement('div');
    item.className = 'pranayama-item';
    item.innerHTML = `
      <h3>${p.name}</h3>
      <p class="duration">${p.duration}</p>
      <p>${p.description}</p>
    `;
    item.addEventListener('click', () => showPranayamaDetail(p));
    container.appendChild(item);
  });
}

function showAsanaDetail(asana) {
  const modal = byId('asana-modal');
  const detail = byId('asana-detail');
  
  detail.innerHTML = `
    <h2 id="modal-title">${asana.name}</h2>
    <p class="sanskrit">${asana.sanskrit}</p>
    
    <div class="detail-section">
      <h3>Step-by-Step Instructions</h3>
      <ol class="steps">
        ${asana.steps.map(step => `<li>${step}</li>`).join('')}
      </ol>
    </div>
    
    <div class="detail-section">
      <h3>Benefits</h3>
      <ul>
        ${asana.benefits.map(b => `<li>${b}</li>`).join('')}
      </ul>
    </div>
    
    <div class="detail-section">
      <h3>Contraindications</h3>
      <ul>
        ${asana.contraindications.map(c => `<li>${c}</li>`).join('')}
      </ul>
    </div>
  `;
  
  modal.hidden = false;
}

function showPranayamaDetail(prana) {
  const modal = byId('asana-modal');
  const detail = byId('asana-detail');
  
  detail.innerHTML = `
    <h2 id="modal-title">${prana.name}</h2>
    <p class="sanskrit">${prana.english} • ${prana.duration}</p>
    
    <div class="detail-section">
      <p><strong>${prana.description}</strong></p>
    </div>
    
    <div class="detail-section">
      <h3>How to Practice</h3>
      <ol class="steps">
        ${prana.steps.map(step => `<li>${step}</li>`).join('')}
      </ol>
    </div>
  `;
  
  modal.hidden = false;
}

function closeModal() {
  const modal = byId('asana-modal');
  modal.hidden = true;
}

function handleSubmit(e) {
  e.preventDefault();
  const prefs = getFormValues();
  const results = suggestAsanas(prefs);
  renderResults(results);
}

function restoreFromHash() {
  try {
    const hash = location.hash.slice(1);
    if (!hash) return;
    const data = JSON.parse(decodeURIComponent(hash));
    if (data.goal) byId('goal').value = data.goal;
    if (data.level) byId('level').value = data.level;
    if (data.duration) byId('duration').value = String(data.duration);
    if (Array.isArray(data.areas)) {
      document.querySelectorAll('input[name="areas"]').forEach(i => {
        i.checked = data.areas.includes(i.value);
      });
    }
    if (data.intensity) {
      const r = document.querySelector(`input[name="intensity"][value="${data.intensity}"]`);
      if (r) r.checked = true;
    }
    if (data.asanaQuery) byId('asana').value = data.asanaQuery;
    if (data.notes) byId('notes').value = data.notes;
  } catch {}
}

function persistToHash() {
  const prefs = getFormValues();
  const compact = {
    goal: prefs.goal,
    level: prefs.level,
    duration: prefs.duration,
    areas: prefs.areas,
    intensity: prefs.intensity,
    asanaQuery: prefs.asanaQuery,
  };
  location.hash = encodeURIComponent(JSON.stringify(compact));
}

// Tab switching
function switchTab(tabName) {
  // Hide all tab contents
  document.querySelectorAll('.tab-content').forEach(tab => {
    tab.classList.remove('active');
  });
  
  // Remove active class from all nav links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
  });
  
  // Show selected tab
  const selectedTab = document.getElementById(`${tabName}-section`);
  if (selectedTab) {
    selectedTab.classList.add('active');
  }
  
  // Add active class to corresponding nav link
  const selectedLink = document.querySelector(`[data-tab="${tabName}"]`);
  if (selectedLink) {
    selectedLink.classList.add('active');
  }
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Make switchTab available globally
window.switchTab = switchTab;

function init() {
  const form = document.getElementById('needs-form');
  if (form) {
    form.addEventListener('submit', handleSubmit);
    form.addEventListener('change', persistToHash);
    restoreFromHash();
  }
  
  // Render pranayama section
  renderPranayama();
  
  // Initial empty state for asanas
  renderResults([]);
  
  // Modal close handlers
  const modal = byId('asana-modal');
  document.querySelectorAll('[data-close]').forEach(el => {
    el.addEventListener('click', closeModal);
  });
  
  // Close modal on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
  
  // Mobile menu toggle
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const navTabs = document.querySelector('.nav-tabs');
  
  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
      mobileMenuToggle.classList.toggle('active');
      navTabs.classList.toggle('active');
      const isExpanded = navTabs.classList.contains('active');
      mobileMenuToggle.setAttribute('aria-expanded', isExpanded);
    });
  }
  
  // Tab navigation
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const tab = link.getAttribute('data-tab');
      switchTab(tab);
      
      // Close mobile menu after selection
      if (navTabs && navTabs.classList.contains('active')) {
        navTabs.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });
  
  // Handle initial hash
  const hash = window.location.hash.slice(1);
  if (hash && ['home', 'asanas', 'pranayama', 'about'].includes(hash)) {
    switchTab(hash);
  }
  
  // FAQ Accordion
  document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
      const faqItem = question.parentElement;
      const isActive = faqItem.classList.contains('active');
      
      // Close all FAQ items
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
      });
      
      // Open clicked item if it wasn't already open
      if (!isActive) {
        faqItem.classList.add('active');
      }
    });
  });
  
  // Scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);
  
  // Observe all elements with scroll animation classes
  document.querySelectorAll('.scroll-fade-in, .scroll-slide-left, .scroll-slide-right').forEach(el => {
    observer.observe(el);
  });
}

document.addEventListener('DOMContentLoaded', init);
