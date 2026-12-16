/*
 * Open Questions: the one place to edit.
 *
 * - One question per line: { cat, en, ko }. Add "featured: N" to show it on the
 *   main page (N = order there, 1 first). Remove it to take a question off.
 * - Optional, per question:
 *     take:   "..."   my current take or wild hypothesis, 1-2 lines (shown under the question)
 *     takeKo: "..."   the same in Korean (optional)
 *     origin: "..."   where the question came from (shown as a small "Where it came from" note)
 *   Example: { cat: "aliens", featured: 3, en: "Do aliens have LLMs?", ko: "...", take: "...", origin: "..." },
 * - Display numbers (Q1, Q2, ...) are counted automatically in this order,
 *   so you can insert, move or delete a line freely.
 * - To add a category, add it to CATEGORIES; its questions follow in the list below.
 * - Use <em>...</em> for italics. Keep straight quotes inside strings escaped (\").
 */
window.OPEN_QUESTIONS = {
  CATEGORIES: [
    { id: "intelligence", en: "Intelligence & Civilization", ko: "지능과 문명의 진화" },
    { id: "aliens",       en: "Alien Intelligence",          ko: "외계 문명과 우주" },
    { id: "reality",      en: "Reality & Simulation",        ko: "현실의 본질" },
    { id: "motion",       en: "Animals, Motion & Embodied Intelligence", ko: "내가 현재 연구하는 세계" },
    { id: "senses",       en: "The Future of Human Senses",  ko: "아직 디지털화되지 않은 세계" },
    { id: "immortality",  en: "Immortality, Consciousness & Dreams", ko: "영생, 의식, 꿈" },
    { id: "happiness",    en: "Happiness & Personalized Worlds", ko: "내가 궁극적으로 만들고 싶은 세계" },
    { id: "life",         en: "Ambition, Imagination & Life", ko: "어떻게 살아갈 것인가" }
  ],

  QUESTIONS: [
    // 01. Intelligence & Civilization
    { cat: "intelligence", en: "Is digitization an inevitable step in the evolution of every advanced civilization?", ko: "디지털화는 모든 고등 문명이 필연적으로 거치는 진화의 단계일까?" },
    { cat: "intelligence", featured: 4, en: "If humanity started over a million times, how often would we invent something like an LLM?", ko: "인류 문명을 백만 번 다시 시작한다면, 우리는 몇 번이나 LLM과 비슷한 것을 발명할까?" },
    { cat: "intelligence", en: "Are Transformers a fundamental discovery about intelligence, or simply a consequence of the hardware we happened to build?", ko: "트랜스포머는 지능에 관한 근본적인 발견일까? 아니면 우리가 우연히 발전시킨 하드웨어에 최적화된 결과물일까?" },
    { cat: "intelligence", en: "Can intelligence exist without language? What would it think in?", ko: "언어 없이 지능이 존재할 수 있을까? 그렇다면 무엇으로 생각할까?" },
    { cat: "intelligence", en: "If intelligence becomes as abundant as water, what becomes the most valuable human ability?", ko: "지능이 물처럼 풍부해진다면 인간의 어떤 능력이 가장 희소하고 가치 있어질까?" },
    { cat: "intelligence", en: "What will children born in 2100 find unbelievable about the way we live today?", ko: "2100년에 태어난 아이들은 지금 우리의 삶에서 무엇을 가장 믿기 어려워할까?" },

    // 02. Alien Intelligence
    { cat: "aliens", featured: 3, en: "Do aliens have LLMs?", ko: "외계인에게도 LLM이 있을까?" },
    { cat: "aliens", en: "If an alien civilization developed AI, what would its training data look like?", ko: "외계 문명이 AI를 개발했다면, 그들의 학습 데이터는 어떤 모습일까?" },
    { cat: "aliens", en: "If our AI met an alien AI, what would they talk about first?", ko: "우리의 AI와 외계인의 AI가 만난다면 가장 먼저 무슨 이야기를 나눌까?" },
    { cat: "aliens", en: "Could a civilization achieve interstellar travel without ever developing artificial intelligence?", ko: "인공지능을 한 번도 개발하지 않고 성간 여행에 도달하는 문명이 존재할 수 있을까?" },
    { cat: "aliens", en: "If we trained today's AI architectures on the entire scientific history of an advanced alien civilization, what would they be capable of?", ko: "고등 외계 문명의 모든 과학적 역사를 현재의 AI 아키텍처에 학습시킨다면 무엇이 가능할까?" },
    { cat: "aliens", featured: 6, en: "What if advanced civilizations stop exploring the universe because they learn how to create their own?", ko: "고등 문명이 우주 탐험을 멈추는 이유가 자신만의 우주를 창조하는 방법을 발견했기 때문이라면?" },
    { cat: "aliens", en: "Would a sufficiently advanced civilization still be curious about us?", ko: "충분히 발전한 문명도 여전히 우리에게 호기심을 느낄까?" },
    { cat: "aliens", en: "If we could ask an alien civilization just one question, what should it be?", ko: "외계 문명에게 단 하나의 질문만 할 수 있다면, 우리는 무엇을 물어봐야 할까?" },

    // 03. Reality & Simulation
    { cat: "reality", en: "If we are living in a simulation, is there any experiment we could run from the inside to find out?", ko: "우리가 시뮬레이션에 살고 있다면, 그 내부에서 이를 확인할 수 있는 실험이 존재할까?" },
    { cat: "reality", en: "If you were running a simulation of Earth, what would make you keep watching?", ko: "당신이 지구를 시뮬레이션하고 있다면, 무엇이 당신으로 하여금 계속 지켜보게 만들까?" },
    { cat: "reality", en: "If you found out tomorrow that this world was a simulation, would you change the way you live?", ko: "내일 이 세상이 시뮬레이션이라는 사실을 알게 된다면, 당신은 살아가는 방식을 바꿀 것인가?" },
    { cat: "reality", en: "How much of reality do we actually need to simulate for a human to believe it is real?", ko: "인간이 현실이라고 믿게 만들기 위해 실제로 얼마만큼의 현실을 시뮬레이션해야 할까?" },
    { cat: "reality", en: "If two people share the same virtual experience, what makes it less real than a physical one?", ko: "두 사람이 가상세계에서 같은 경험을 공유한다면, 그것이 물리적 경험보다 덜 현실적인 이유는 무엇일까?" },
    { cat: "reality", en: "If you could change one law of physics in your own universe, which one would you change?", ko: "당신만의 우주에서 물리 법칙 하나를 바꿀 수 있다면 무엇을 바꾸겠는가?" },

    // 04. Animals, Motion & Embodied Intelligence
    { cat: "motion", en: "Can we understand what an animal is thinking just by watching how it moves?", ko: "동물의 움직임만으로 그 동물이 무슨 생각을 하는지 이해할 수 있을까?" },
    { cat: "motion", featured: 1, en: "How much of intelligence is hidden in motion?", ko: "움직임 속에는 얼마나 많은 지능이 숨어 있을까?" },
    { cat: "motion", featured: 2, en: "What would it take for a virtual dog to feel like <em>your</em> dog?", ko: "가상의 강아지가 단순한 강아지가 아니라 당신의 강아지처럼 느껴지려면 무엇이 필요할까?" },
    { cat: "motion", en: "Could an AI discover the rules of social interaction without ever hearing a single word?", ko: "AI가 단 한 마디의 언어도 듣지 않고 사회적 상호작용의 규칙을 발견할 수 있을까?" },
    { cat: "motion", en: "If we could reconstruct every animal that ever lived, could we recreate an extinct ecosystem?", ko: "지금까지 존재했던 모든 동물을 복원할 수 있다면 멸종한 생태계까지 재현할 수 있을까?" },
    { cat: "motion", en: "Could studying animal intelligence teach us something about AGI that human language never will?", ko: "동물의 지능을 연구함으로써 인간의 언어만으로는 결코 발견할 수 없는 AGI의 원리를 발견할 수 있을까?" },
    { cat: "motion", en: "When does a simulated creature stop feeling like an animation and start feeling alive?", ko: "시뮬레이션된 생명체는 어느 순간부터 애니메이션이 아니라 살아 있는 존재처럼 느껴질까?" },

    // 05. The Future of Human Senses
    { cat: "senses", featured: 5, en: "Why can we send a photograph of a flower across the world in a second, but not its scent?", ko: "왜 꽃의 사진은 1초 만에 지구 반대편으로 보낼 수 있는데, 그 향기는 보낼 수 없을까?" },
    { cat: "senses", en: "Is there an equivalent of RGB for smell?", ko: "후각에도 RGB에 해당하는 표현 방식이 존재할까?" },
    { cat: "senses", en: "What would the internet smell like if it had a sense of smell?", ko: "인터넷에 후각이 존재한다면 인터넷은 어떤 냄새가 날까?" },
    { cat: "senses", en: "If you could record and replay one smell from your childhood, what would it be?", ko: "어린 시절의 냄새 하나를 녹화하고 다시 재생할 수 있다면 어떤 냄새를 선택하겠는가?" },
    { cat: "senses", en: "Could a perfume be a more powerful way to preserve a memory than a photograph?", ko: "향수는 사진보다 더 강력하게 기억을 보존하는 매체가 될 수 있을까?" },
    { cat: "senses", en: "Could AI create a scent that no human has ever experienced before?", ko: "AI가 지금까지 어떤 인간도 경험하지 못한 향기를 만들어낼 수 있을까?" },
    { cat: "senses", en: "If you could give humans an entirely new sense, what would it be?", ko: "인간에게 완전히 새로운 감각을 하나 추가할 수 있다면 무엇을 추가하겠는가?" },

    // 06. Immortality, Consciousness & Dreams
    { cat: "immortality", en: "Will the first human to live for 1,000 years be born, or built?", ko: "최초로 1,000년을 살아가는 인간은 태어나는 존재일까, 만들어지는 존재일까?" },
    { cat: "immortality", en: "If an exact digital copy of you continued living after your death, would you consider yourself immortal?", ko: "당신이 죽은 뒤 완벽한 디지털 복제본이 계속 살아간다면 당신은 영생을 얻은 것일까?" },
    { cat: "immortality", en: "If you could live for 10,000 years, what would you spend the next 100 years doing?", ko: "만 년을 살 수 있다면 앞으로 100년 동안 무엇을 하며 살겠는가?" },
    { cat: "immortality", en: "Could we ever learn to program our dreams?", ko: "우리는 언젠가 자신의 꿈을 프로그래밍할 수 있을까?" },
    { cat: "immortality", featured: 7, en: "If two people could share a dream, would it become a place?", ko: "두 사람이 하나의 꿈을 공유할 수 있다면, 그 꿈은 하나의 장소가 되는 것일까?" },
    { cat: "immortality", en: "If you could experience an entire lifetime in a single night's dream, would you want to?", ko: "하룻밤의 꿈에서 한 사람의 일생 전체를 경험할 수 있다면 그렇게 하고 싶은가?" },
    { cat: "immortality", en: "Would you still choose to be immortal if everyone you loved remained mortal?", ko: "당신이 사랑하는 모든 사람은 여전히 죽는다면, 그래도 당신은 영생을 선택하겠는가?" },

    // 07. Happiness & Personalized Worlds
    { cat: "happiness", featured: 8, en: "Is universal happiness an engineering problem?", ko: "모든 인류의 행복은 공학적으로 해결할 수 있는 문제일까?" },
    { cat: "happiness", en: "If physical resources are limited, could virtual worlds give everyone a life of abundance?", ko: "물리적 자원이 한정되어 있다면 가상세계는 모든 사람에게 풍요로운 삶을 제공할 수 있을까?" },
    { cat: "happiness", en: "Would you rather live an ordinary life in reality or an extraordinary life in a simulation?", ko: "평범한 현실의 삶과 비범한 시뮬레이션 속 삶 중 무엇을 선택하겠는가?" },
    { cat: "happiness", en: "If you could design your perfect world, would you include suffering?", ko: "당신만의 완벽한 세계를 설계할 수 있다면 그 안에 고통을 포함시키겠는가?" },
    { cat: "happiness", en: "If everyone had their own perfect universe, what would bring us back together?", ko: "모든 사람이 자신만의 완벽한 우주를 가지게 된다면, 무엇이 우리를 다시 만나게 만들까?" },
    { cat: "happiness", en: "If you could make everyone happy but couldn't tell them how, would you do it?", ko: "모든 사람을 행복하게 만들 수 있지만 그 방법을 그들에게 알릴 수 없다면, 그렇게 하겠는가?" },
    { cat: "happiness", en: "What parts of being human should we never try to optimize?", ko: "인간으로 살아가는 것 중 우리가 결코 최적화하려고 해서는 안 되는 것은 무엇일까?" },

    // 08. Ambition, Imagination & Life
    { cat: "life", en: "What would you attempt if you had 100 equally capable versions of yourself working in parallel?", ko: "나와 똑같은 능력을 가진 100명의 내가 병렬적으로 일할 수 있다면 무엇에 도전하겠는가?" },
    { cat: "life", en: "Which of your ten-year goals could actually be achieved in one year?", ko: "당신의 10년 목표 중 실제로는 1년 안에 달성할 수 있는 것은 무엇일까?" },
    { cat: "life", featured: 9, en: "If AI could execute almost anything you imagined, how would you train your imagination?", ko: "AI가 당신이 상상하는 거의 모든 것을 구현할 수 있다면, 당신은 어떻게 상상력을 훈련하겠는가?" },
    { cat: "life", featured: 10, en: "What are we not building simply because it sounds too ridiculous to propose?", ko: "제안하기에 너무 미친 소리 같다는 이유만으로 우리가 만들지 않고 있는 것은 무엇일까?" },
    { cat: "life", en: "If someone gave you a billion dollars but you could only spend it on one problem, what would you solve?", ko: "누군가 당신에게 10억 달러를 주지만 단 하나의 문제에만 사용할 수 있다면 무엇을 해결하겠는가?" },
    { cat: "life", en: "What would you still want to learn if it could never help your career?", ko: "당신의 커리어에 단 한 번도 도움이 되지 않더라도 여전히 배우고 싶은 것은 무엇인가?" },
    { cat: "life", en: "What do you find so interesting that you forget to check the time?", ko: "시간을 확인하는 것조차 잊을 정도로 당신을 몰입하게 만드는 것은 무엇인가?" },
    { cat: "life", en: "What is something you desperately want to see exist before you die?", ko: "죽기 전에 어떻게든 세상에 존재하는 것을 보고 싶은 것은 무엇인가?" }
  ]
};
