export const skills = {
  listening: {
    name: '听力',
    guide: '四段录音依次是生活对话、生活独白、学习讨论、学术讲解。练习时先预读题目，第一遍只听一次，再对照原文复盘。',
  },
  reading: {
    name: '阅读',
    guide: 'A 类是三篇较长文章，G 类从生活、工作材料过渡到长文。先用题目定位原文，再检查同义替换与字数限制。',
  },
  writing: {
    name: '写作',
    guide: 'A 类 Task 1 写图表、流程或地图，G 类 Task 1 写信。两类都要写 Task 2 议论文，Task 2 权重为 Task 1 的两倍。',
  },
  speaking: {
    name: '口语',
    guide: 'Part 1 聊熟悉话题，Part 2 准备 1 分钟并陈述最多 2 分钟，Part 3 深入讨论。每次练习可回想是否说清观点、原因和例子。',
  },
};

const judgment = ['True', 'False', 'Not Given'];

export const listening = [
  {
    id: 'listening-1', label: 'Part 1', title: '预约自行车维修课', category: '生活对话 · 表格填空',
    instruction: 'Write ONE WORD AND/OR A NUMBER for each answer.',
    transcript: [
      ['Receptionist', 'Good morning, Harbour Cycle Centre. How can I help?'],
      ['Caller', 'I would like to book a bicycle repair class. Is there one on Saturday?'],
      ['Receptionist', 'Saturday is full, but we have a class on Sunday. It starts at ten fifteen.'],
      ['Caller', 'Sunday is fine. Is the class sixteen pounds?'],
      ['Receptionist', 'That was the old price. This year it costs eighteen pounds.'],
      ['Caller', 'All right. Where should I go?'],
      ['Receptionist', 'Use the back entrance on Market Street. That is Market, M A R K E T. We will meet you there.'],
    ],
    questions: [
      { prompt: 'Day of the class', answers: ['Sunday'], why: '周六已满，实际预约的是周日。' },
      { prompt: 'Current price £', answers: ['18', 'eighteen'], why: '16 英镑是旧价格，留意改口后的 18。' },
      { prompt: 'Back entrance on ___ Street', answers: ['Market'], why: '工作人员在最后逐字母拼出了 Market。' },
    ],
  },
  {
    id: 'listening-2', label: 'Part 2', title: '社区花园导览', category: '生活独白 · 单选与方位',
    instruction: 'Choose the correct option for each question.',
    transcript: [
      [null, 'Welcome to the community garden. Our free tour begins by the main gate, not by the car park. From the gate, walk straight to the glasshouse. The tool shed is opposite the glasshouse, and the cafe is just to its left. The toilets near the cafe are being repaired, so visitors should use the ones beside the pond today. Before you leave, please put all borrowed tools back in the shed.'],
    ],
    questions: [
      { prompt: 'Where does the tour start?', options: ['The car park', 'The main gate', 'The cafe'], answers: ['The main gate'], why: '开始地点是正门，录音特意排除了停车场。' },
      { prompt: 'What is opposite the glasshouse?', options: ['The pond', 'The cafe', 'The tool shed'], answers: ['The tool shed'], why: 'opposite 表示在正对面。' },
      { prompt: 'Which toilets should visitors use today?', options: ['The ones near the cafe', 'The ones beside the pond', 'The ones at the gate'], answers: ['The ones beside the pond'], why: '咖啡馆旁的厕所正在维修，今天用池塘旁边的。' },
    ],
  },
  {
    id: 'listening-3', label: 'Part 3', title: '讨论校园调研项目', category: '学术讨论 · 单选与信息匹配',
    instruction: 'Choose the correct option for each question.',
    transcript: [
      ['Tutor', 'Your survey now covers how students travel to campus. Why did you change the topic?'],
      ['Student', 'We wanted to study local air quality, but we could not borrow the equipment in time. A travel survey only needs a short questionnaire.'],
      ['Tutor', 'Good. Who will collect the responses?'],
      ['Student', 'Maya is designing the questions. I will collect the responses at the library, and Chen will put them into a spreadsheet.'],
      ['Tutor', 'Send me the draft questionnaire by Thursday, please. The presentation is on Monday, so you can use the weekend to finish your slides.'],
    ],
    questions: [
      { prompt: 'Why did the group change its topic?', options: ['The tutor rejected the idea', 'They did not have the equipment', 'The original survey was too short'], answers: ['They did not have the equipment'], why: '原项目需要设备，小组没能按时借到。' },
      { prompt: 'What will Chen do?', options: ['Design the questions', 'Collect the responses', 'Enter the results'], answers: ['Enter the results'], why: '把结果录入电子表格，是 enter the results 的同义表达。' },
      { prompt: 'When is the draft questionnaire due?', options: ['Thursday', 'Saturday', 'Monday'], answers: ['Thursday'], why: '周四交问卷草稿，周一做展示。' },
    ],
  },
  {
    id: 'listening-4', label: 'Part 4', title: '城市树木与夏季降温', category: '学术讲解 · 笔记填空',
    instruction: 'Write ONE WORD ONLY for each answer.',
    transcript: [
      [null, 'Today we will discuss how street trees cool cities. The first process is simple: leaves provide shade, so less sunlight reaches the pavement. The second process is the release of water through the leaves. During very dry periods, trees may release less water, which reduces this cooling effect. In our study we compared streets at noon, when most of the sidewalks received direct sunlight. We also recorded the width of each street because wide and narrow streets can heat up differently.'],
    ],
    questions: [
      { prompt: 'Leaves provide ___ that protects the pavement from the sun.', answers: ['shade'], why: 'provide shade 直接说明树叶的第一个作用。' },
      { prompt: 'Trees can cool the air by releasing ___.', answers: ['water'], why: '第二个机制是从树叶释放水分。' },
      { prompt: 'The team recorded the ___ of each street.', answers: ['width'], why: '研究者记录街道宽度，比较宽窄街道。' },
    ],
  },
];

export const reading = {
  academic: [{
    id: 'reading-academic', label: 'A 类练习', title: 'Cooling a City with Small Parks', category: '学术文章 · 判断、单选、填空',
    passage: [
      'Many cities become warmer than the countryside around them. Roads and buildings absorb heat during the day and release it slowly after sunset. Trees in small parks can lower temperatures by providing shade and releasing moisture. However, how much visitors benefit depends on where the trees are planted and how large their canopies are.',
      'A research team placed temperature sensors in six parks and on nearby streets. They measured air temperature in the afternoon for eight weeks. Sites with mature trees were generally cooler than exposed sites. The researchers did not record night-time temperatures, so the study could not establish whether the same pattern continued after dark.',
      'The team suggested putting trees near benches and walking routes, where shade could help the largest number of visitors. This could be more effective than planting evenly across the park. The researchers also noted that planting plans needed to allow for changes in sunlight throughout the day.',
    ],
    questions: [
      { prompt: 'The study covered six parks.', options: judgment, answers: ['True'], why: '第二段开头明确写了 six parks。' },
      { prompt: 'The team included night-time air temperature in the study.', options: judgment, answers: ['False'], why: '原文明确说 did not record night-time temperatures。' },
      { prompt: 'All six parks were the same size.', options: judgment, answers: ['Not Given'], why: '原文提到数量，未交代公园的面积。' },
      { prompt: 'Where does the team recommend planting trees?', options: ['On exposed streets only', 'Near benches and walking routes', 'At equal distances across each park'], answers: ['Near benches and walking routes'], why: '第三段开头给出建议，后面说明集中布置的理由。' },
      { prompt: 'The team gathered afternoon data for ___ weeks. (ONE WORD OR A NUMBER)', answers: ['eight', '8'], why: 'measured … for eight weeks 说的是研究持续时间。' },
    ],
  }],
  general: [{
    id: 'reading-general-1', label: 'Section 1', title: 'Riverside Library: Room Bookings', category: '生活告示 · 判断与填空',
    passage: [
      'Library members can reserve a study room for up to two hours per day. Rooms are free, but you must show your library card at reception. Please arrive within ten minutes of your booked time. After that, staff may offer the room to another visitor.',
      'Drinks with lids are allowed. Food must be left outside the study rooms. If you need a whiteboard pen, ask at reception. The library does not provide laptop chargers. To cancel a booking, sign in to your library account or call reception.',
    ],
    questions: [
      { prompt: 'Library members pay to book a study room.', options: judgment, answers: ['False'], why: 'Rooms are free 直接否定了收费说法。' },
      { prompt: 'Staff may release the room if you are more than ten minutes late.', options: judgment, answers: ['True'], why: '第一段最后一句说明迟到超过十分钟可能失去预约。' },
      { prompt: 'The rooms have internet access.', options: judgment, answers: ['Not Given'], why: '告示未提及网络。' },
      { prompt: 'Ask at reception for a whiteboard ___. (ONE WORD ONLY)', answers: ['pen'], why: '第二段直接提到 whiteboard pen。' },
    ],
  }, {
    id: 'reading-general-2', label: 'Section 2', title: 'Bicycle-to-Work Scheme', category: '工作场景 · 信息定位',
    passage: [
      'Employees who cycle to work can apply for a locker in the basement. The facilities team allocates lockers at the start of each month. Staff who only cycle occasionally may instead use the unlocked shelves next to the changing rooms. Towels are not supplied.',
      'Anyone attending the free bike maintenance workshop should register before Friday. The workshop takes place in the loading area at lunchtime next Tuesday. Bring a notebook. The instructor will supply all tools needed for the session.',
    ],
    questions: [
      { prompt: 'Which team allocates lockers?', options: ['The facilities team', 'The workshop instructor', 'The staff reception team'], answers: ['The facilities team'], why: '第一段把分配储物柜的职责交给设施管理团队。' },
      { prompt: 'Participants should bring a ___ to the workshop. (ONE WORD ONLY)', answers: ['notebook'], why: '工具由老师提供，学员只需自带笔记本。' },
    ],
  }, {
    id: 'reading-general-3', label: 'Section 3', title: 'When an Old Factory Became a Market', category: '一般兴趣文章 · 观点与细节',
    passage: [
      'After the Eastfield shoe factory closed, the building stood empty for twelve years. In 2018 a community group persuaded the owner to lend them the ground floor for a monthly market. The first event concentrated on local food, and the organisers hoped the market could eventually sustain itself through stall fees.',
      'The site soon attracted repair shops and second-hand booksellers. Its greatest difficulty was not finding sellers but getting visitors to come in winter. Rather than introduce heavier advertising, the organisers arranged to run free indoor workshops at the same time as the market. Many visitors who came for the workshops stayed to shop.',
      'Today the market is open every weekend. Although its original purpose was to bring an empty building back into use, one organiser argues that its biggest achievement is giving residents a regular place to meet.',
    ],
    questions: [
      { prompt: 'What initially helped the organisers access the building?', options: ['The owner let them use part of it', 'They bought it using stall fees', 'A new factory offered to pay the rent'], answers: ['The owner let them use part of it'], why: '第一段说明业主出借了底层的一部分空间。' },
      { prompt: 'How did the organisers address the winter problem?', options: ['They found more sellers', 'They advertised more', 'They ran free workshops'], answers: ['They ran free workshops'], why: '第二段说明工作坊带来了客流，广告是被放弃的方案。' },
      { prompt: 'What does one organiser now value most?', options: ['The amount of food sold', 'A regular meeting place for residents', 'The restoration of the building'], answers: ['A regular meeting place for residents'], why: '最后一句把现阶段最大的成就与最初目标作了区分。' },
    ],
  }],
};

export const writing = {
  academic: [{
    id: 'writing-academic-1', label: 'Task 1', title: '通勤方式变化', category: '图表描述', minutes: 20, words: 150,
    prompt: 'The table shows the percentage of employees travelling to work by different modes in a city in 2015 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    table: { headings: ['Mode', '2015', '2025'], rows: [['Car', '55%', '40%'], ['Bus', '25%', '30%'], ['Bicycle', '8%', '18%'], ['Walking', '12%', '12%']] },
    checks: ['开头改写题意，概述指出开车比例下降但仍居首。', '按类别比较数据，指出骑行的增幅和步行不变。', '用百分比和百分点准确表达变化，避免为趋势编造原因。'],
  }, {
    id: 'writing-academic-2', label: 'Task 2', title: '大学是否应要求跨学科学习？', category: '观点议论文', minutes: 40, words: 250,
    prompt: 'Some people think universities should require students to take courses outside their main subject. To what extent do you agree or disagree?',
    checks: ['开头明确同意程度，结尾保持立场一致。', '每个主体段围绕一个理由展开，解释其与大学必修课的关系。', '选择具体例子，例如工程学生学习写作对项目沟通的帮助。'],
  }],
  general: [{
    id: 'writing-general-1', label: 'Task 1', title: '写信申请更换课程时间', category: '半正式书信', minutes: 20, words: 150,
    prompt: 'You have enrolled in an evening course at a local training centre, but your work schedule has changed. Write a letter to the course coordinator. Explain why you cannot attend the current class, describe a suitable alternative, and ask what steps you need to take to switch.',
    checks: ['使用与收信人关系相符的称呼和落款。', '交代无法参加、替代时段、询问转班手续三点。', '开头说明来信目的，具体日期与请求保持清晰。'],
  }, {
    id: 'writing-general-2', label: 'Task 2', title: '员工是否应自行选择上下班时间？', category: '观点议论文', minutes: 40, words: 250,
    prompt: 'Some people believe that employers should allow staff to choose when they start and finish work. To what extent do you agree or disagree?',
    checks: ['表明你支持的弹性程度，写清适用条件。', '从职员和团队角度各举一个例子，例如照顾家人或跨团队协作。', '复读时检查主谓一致、代词指代和机械重复。'],
  }],
};

export const speaking = [
  {
    id: 'speaking-1', label: 'Part 1', title: '日常出行', category: '个人话题 · 4–5 分钟',
    prompts: ['How do you usually get around your city?', 'Did you travel to school in the same way when you were younger?', 'What is one thing you would change about public transport in your area?'],
    timers: [['练一轮', 240]],
    tip: '每题先直接回答，再补一个原因或具体细节。练习时保持自然语速。',
  },
  {
    id: 'speaking-2', label: 'Part 2', title: '一次印象深刻的短途旅行', category: '话题卡 · 1 分钟准备，最多 2 分钟作答',
    lead: 'Describe a short trip that you enjoyed.',
    prompts: ['Where you went', 'Who you went with', 'What you did there', 'Why you remember the trip'],
    timers: [['准备 1 分钟', 60], ['作答 2 分钟', 120]],
    tip: '准备时每个提示记 1–2 个英文关键词。叙述时按出发、经历、感受串起来。',
  },
  {
    id: 'speaking-3', label: 'Part 3', title: '旅行、交通与城市', category: '延伸讨论 · 4–5 分钟',
    prompts: ['Why do some people prefer short trips to long holidays?', 'How can local governments make tourism less harmful to residents?', 'Do you think people will travel more or less in the future? Why?'],
    timers: [['练一轮', 240]],
    tip: '先说观点，再解释机制或原因，最后举例。碰到复杂问题，可以比较不同情形。',
  },
];
