export const sections = [
  { id: 'daily', label: '日常词汇', instruction: '选出加粗单词在句中的意思。', tip: '先练预约、报名和费用词汇，试着用每个词复述一句通知。', skill: 'listening', action: '练预约场景' },
  { id: 'academic', label: '学术表达', instruction: '选出加粗单词在句中的意思。', tip: '整理趋势、证据和对比表达，再用两句话概括一张图表或一段论证。', skill: 'writing', action: '练写作表达' },
  { id: 'grammar', label: '语法与衔接', instruction: '选出最合适的选项补全句子。', tip: '按错题复习连接词、时态和主谓一致。先写两句短句，再把它们连成一段。', skill: 'writing', action: '练写作改句' },
  { id: 'reading', label: '短文阅读', instruction: '读完短文，按原文信息答题。', tip: '做完每道题都回原文找证据，圈出条件、例外和同义替换。', skill: 'reading', action: '练阅读定位' },
  { id: 'listening', label: '听力信息', instruction: '先读题，再播放录音。第一遍练习只听一次。', tip: '先做听力 Part 1，重点捕捉改口后的时间、费用和地点。核对后再跟读。', skill: 'listening', action: '练听力 Part 1' },
];

// Each card gives the meaning targeted in the diagnostic, plus an original example.
export const vocabulary = {
  refund: ['退款', 'You can request a refund within seven days.'],
  reschedule: ['重新安排时间', 'Could we reschedule the interview for Friday?'],
  available: ['可用的；可预约的', 'The room is available after two.'],
  deposit: ['押金；订金', 'A small deposit is needed to reserve a bike.'],
  eligible: ['符合资格的', 'Full-time students are eligible for the discount.'],
  compulsory: ['强制的；必修的', 'The safety briefing is compulsory.'],
  receipt: ['收据', 'Keep the receipt in case you need to return the item.'],
  appointment: ['预约', 'I have an appointment with my tutor at noon.'],
  deadline: ['截止期限', 'The deadline for applications is next Monday.'],
  confirm: ['确认', 'Please confirm your booking by email.'],
  decline: ['下降；减少', 'Bus use declined during the holiday.'],
  evidence: ['证据', 'The report gives evidence of a change in travel habits.'],
  whereas: ['而；用于对比', 'Car use fell, whereas cycling increased.'],
  significant: ['显著的；重要的', 'The city saw a significant increase in demand.'],
  contribute: ['促成；起作用', 'Better transport can contribute to lower emissions.'],
  indicate: ['表明；显示', 'The figures indicate a gradual recovery.'],
  proportion: ['比例', 'The proportion of people working from home increased.'],
  consequence: ['后果；结果', 'One consequence was a rise in journey times.'],
  assess: ['评估', 'The team will assess the impact of the new policy.'],
  trend: ['趋势', 'The graph shows a downward trend.'],
  although: ['虽然；引导让步从句', 'Although the course was difficult, she completed it.'],
  since: ['自从；标记起点', 'He has lived in Qingdao since 2022.'],
  'the number of': ['……的数量；作主语时通常接单数谓语', 'The number of available places is limited.'],
  recommend: ['建议；recommend doing something', 'I recommend checking the timetable first.'],
  despite: ['尽管；后接名词、代词或动名词', 'Despite the rain, the event went ahead.'],
  fewer: ['更少的；修饰可数名词复数', 'Fewer students came by car this year.'],
  unless: ['除非；如果不', 'The room stays locked unless a member of staff opens it.'],
  suggest: ['建议；suggest doing something', 'She suggested taking the earlier train.'],
  however: ['然而；表示转折', 'We planned to leave at nine. However, the bus was late.'],
  'because of': ['由于；后接名词、代词或动名词', 'The flight was delayed because of fog.'],
  advance: ['in advance · 提前', 'Please book your place in advance.'],
  initial: ['最初的', 'The initial price includes a helmet.'],
  'rather than': ['而不是；表示取舍或对比', 'They rented a bike rather than buying one.'],
  optional: ['可选的；非必需的', 'The afternoon tour is optional.'],
  supervise: ['监督；指导', 'A trained instructor will supervise the activity.'],
  feedback: ['反馈；意见', 'We received feedback after the workshop.'],
  exception: ['例外', 'There is one exception to this rule.'],
  identify: ['识别；找出', 'Try to identify the main point of each paragraph.'],
  entrance: ['入口', 'Meet me at the side entrance.'],
  extension: ['延长；分机号码', 'The phone extension is three one six.'],
  fee: ['费用', 'The fee covers the guide and the equipment.'],
  collect: ['领取；收集', 'You can collect your pass from the front desk.'],
  register: ['登记；注册', 'Register online before coming to the workshop.'],
  session: ['一场活动；一节课', 'The morning session starts at eleven.'],
  venue: ['活动地点；场地', 'The venue is next to the railway station.'],
  postpone: ['推迟', 'They postponed the visit until the following week.'],
};

export const reviewWords = {
  daily: ['receipt', 'appointment', 'deadline', 'confirm'],
  academic: ['proportion', 'consequence', 'assess', 'trend'],
  grammar: ['however', 'because of'],
  reading: ['exception', 'identify'],
  listening: ['venue', 'postpone'],
};

function question(prompt, options, answer, word, why) {
  return { prompt, options, answer, word, why };
}

export const versions = [
  {
    reading: 'Riverside Bike Hire offers a reduced rate on weekday mornings. Visitors must book in advance to get this rate. The initial price covers a bicycle and a helmet. A map is available for an extra charge. On rainy days most customers move their booking rather than cancel it.',
    recording: 'Hello, this is Grace from the photography club. I said your first class would meet at the main entrance, but it will now meet at the side entrance on Mill Road. If you get lost, call the centre and ask for extension three one six. The fee is fourteen pounds, including the materials. Please arrive ten minutes early.',
    questions: {
      daily: [
        question('The shop promised a <strong>refund</strong> if the item was faulty.', ['保修', '退款', '折扣'], 1, 'refund', '退回已支付的钱是 refund。'),
        question('I have a meeting at that time, so could we <strong>reschedule</strong> the interview?', ['重新安排时间', '结束讨论', '发送面试邀请'], 0, 'reschedule', '句中有时间冲突，所以请求另约时间。'),
        question('Only two seats are still <strong>available</strong> for the morning class.', ['已经取消的', '已经预订的', '还可预约的'], 2, 'available', '这里说明早班还有两个空位。'),
      ],
      academic: [
        question('The number of visitors began to <strong>decline</strong> after the summer.', ['稳定', '下降', '翻倍'], 1, 'decline', '这里的 decline 描述数量减少。'),
        question('The researchers found little <strong>evidence</strong> that the new rule had worked.', ['证据', '经费', '争论'], 0, 'evidence', 'little evidence 表示支持这一结论的证据很少。'),
        question('Train use rose, <strong>whereas</strong> bus use fell.', ['因此', '只要', '而（表示对比）'], 2, 'whereas', '句子对比了一个上升和一个下降的趋势。'),
      ],
      grammar: [
        question('___ the instructions were short, several people misunderstood them.', ['Because of', 'Although', 'Unless'], 1, 'although', 'although 引导完整的让步从句。'),
        question('Emma has worked here ___ 2021.', ['since', 'for', 'during'], 0, 'since', 'since 后接起始时间点，for 后接一段时间。'),
        question('The number of participants ___ higher this year.', ['are', 'have', 'is'], 2, 'the number of', '主语核心是 the number，谓语用单数。'),
        question('I recommend ___ the application form twice.', ['check', 'checking', 'to check'], 1, 'recommend', 'recommend 后可以直接接动名词。'),
      ],
      reading: [
        question('How can visitors get the lower weekday morning rate?', ['Book ahead', 'Bring their own helmets', 'Buy a map'], 0, 'advance', 'book in advance 与 book ahead 都表示提前预订。'),
        question('What is NOT included in the initial price?', ['A helmet', 'A bicycle', 'A map'], 2, 'initial', '第三、四句说明头盔和自行车包含在内，地图另外收费。'),
        question('What do most customers do when it rains?', ['Ask for a cheaper bike', 'Move their booking to another time', 'Cancel their booking'], 1, 'rather than', 'rather than 排除后面的 cancel，客户通常改期。'),
      ],
      listening: [
        question('Where will the class meet?', ['At the main entrance', 'Inside the photography room', 'At the side entrance'], 2, 'entrance', '开头提到旧地点，but 之后说实际改到侧门。'),
        question('Which extension should you ask for?', ['316', '360', '306'], 0, 'extension', '录音分别读出 three、one、six。'),
        question('How much is the fee?', ['£10', '£14', '£40'], 1, 'fee', '录音说 fourteen pounds，ten minutes 说的是提前到场时间。'),
      ],
    },
  },
  {
    reading: 'All new volunteers at the Beacon Community Centre attend a morning introduction. The afternoon tour is optional. During the first two weeks, experienced volunteers supervise new arrivals and show them how to answer common questions. At the end of the second week, new volunteers can provide written feedback about the training. They do not have to give their names.',
    recording: 'Welcome to the student volunteering programme. Please collect your pass at the information desk, not in the training room. Register online by Thursday evening so we can print your pass in time. The morning session was going to start at eleven, but the speaker asked for a later start. It will begin at eleven thirty. Bring a notebook if you want to take notes.',
    questions: {
      daily: [
        question('You need to pay a <strong>deposit</strong> to reserve the apartment.', ['押金或订金', '维修费', '全月工资'], 0, 'deposit', 'deposit 是为预留房屋先付的押金或订金。'),
        question('Only current students are <strong>eligible</strong> for this discount.', ['已经付款的', '负责发放优惠的', '符合资格的'], 2, 'eligible', 'eligible for 表示满足享受优惠的条件。'),
        question('The safety briefing is <strong>compulsory</strong> for new staff.', ['可选的', '必须参加的', '对外开放的'], 1, 'compulsory', 'compulsory 表示强制或必需。'),
      ],
      academic: [
        question('There was a <strong>significant</strong> rise in rent over the last decade.', ['显著的', '暂时的', '无法测量的'], 0, 'significant', '这里 significant 说明涨幅明显。'),
        question('Higher fuel prices may <strong>contribute</strong> to changes in travel habits.', ['证明', '阻止', '促成'], 2, 'contribute', 'contribute to 表示成为促成某事的因素之一。'),
        question('The results <strong>indicate</strong> that demand has increased.', ['拒绝', '表明', '替代'], 1, 'indicate', '主语 results 提供信息，indicate 表示显示或表明。'),
      ],
      grammar: [
        question('___ the heavy traffic, we arrived on time.', ['Although', 'Because', 'Despite'], 2, 'despite', 'despite 可以直接接名词短语 the heavy traffic。'),
        question('There were ___ buses on the road this Sunday.', ['fewer', 'less', 'little'], 0, 'fewer', 'buses 是可数名词复数，用 fewer。'),
        question('You cannot enter the building ___ you show your pass.', ['because', 'unless', 'while'], 1, 'unless', 'unless 表示除非出示通行证，否则不能进入。'),
        question('The teacher suggested ___ the article again before the test.', ['read', 'to read', 'reading'], 2, 'suggest', 'suggest 后可直接接动名词。'),
      ],
      reading: [
        question('Which activity can new volunteers choose to skip?', ['The morning introduction', 'The afternoon tour', 'The first two weeks'], 1, 'optional', 'optional 表示下午参观可选，上午介绍要参加。'),
        question('Who helps new arrivals during their first two weeks?', ['Experienced volunteers', 'Members of the public', 'The centre director'], 0, 'supervise', '文中说 experienced volunteers supervise new arrivals。'),
        question('What is true about the written feedback?', ['It is collected on the first day', 'It is only for experienced volunteers', 'It can be submitted without a name'], 2, 'feedback', '末句说不必写姓名，说明反馈可以匿名。'),
      ],
      listening: [
        question('Where can volunteers collect their passes?', ['The training room', 'The information desk', 'The speaker’s office'], 1, 'collect', '录音说明要在服务台领取通行证。'),
        question('When is the registration deadline?', ['Wednesday evening', 'Friday morning', 'Thursday evening'], 2, 'register', '录音说 Register online by Thursday evening。'),
        question('When does the morning session actually start?', ['11:30', '11:00', '10:30'], 0, 'session', '十一点是原定时间，实际改成十一点半。'),
      ],
    },
  },
];
