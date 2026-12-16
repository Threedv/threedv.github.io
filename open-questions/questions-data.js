/*
 * Open Questions: the one place to edit.
 *
 * - One question per line: { cat, en }. Add "featured: N" to show it on the
 *   main page (N = order there, 1 first). Remove it to take a question off.
 * - Optional, per question:
 *     take:   "..."   my current take or wild hypothesis, 1-2 lines (shown under the question)
 *     origin: "..."   where the question came from (shown as a small "Where it came from" note)
 *   Example: { cat: "aliens", featured: 3, en: "Do aliens have LLMs?", take: "...", origin: "..." },
 * - Display numbers (Q1, Q2, ...) are counted automatically in this order,
 *   so you can insert, move or delete a line freely.
 * - To add a category, add it to CATEGORIES; its questions follow in the list below.
 * - Use <em>...</em> for italics. Keep straight quotes inside strings escaped (\").
 */
window.OPEN_QUESTIONS = {
  CATEGORIES: [
    { id: "intelligence", en: "Intelligence & Civilization" },
    { id: "aliens",       en: "Alien Intelligence" },
    { id: "reality",      en: "Reality & Simulation" },
    { id: "motion",       en: "Animals, Motion & Embodied Intelligence" },
    { id: "senses",       en: "The Future of Human Senses" },
    { id: "immortality",  en: "Immortality, Consciousness & Dreams" },
    { id: "happiness",    en: "Happiness & Personalized Worlds" },
    { id: "life",         en: "Ambition, Imagination & Life" }
  ],

  QUESTIONS: [
    // 01. Intelligence & Civilization
    { cat: "intelligence", en: "Is digitization an inevitable step in the evolution of every advanced civilization?" },
    { cat: "intelligence", featured: 4, en: "If humanity started over a million times, how often would we invent something like an LLM?" },
    { cat: "intelligence", en: "Are Transformers a fundamental discovery about intelligence, or simply a consequence of the hardware we happened to build?" },
    { cat: "intelligence", en: "Can intelligence exist without language? What would it think in?" },
    { cat: "intelligence", en: "If intelligence becomes as abundant as water, what becomes the most valuable human ability?" },
    { cat: "intelligence", en: "What will children born in 2100 find unbelievable about the way we live today?" },

    // 02. Alien Intelligence
    { cat: "aliens", featured: 3, en: "Do aliens have LLMs?" },
    { cat: "aliens", en: "If an alien civilization developed AI, what would its training data look like?" },
    { cat: "aliens", en: "If our AI met an alien AI, what would they talk about first?" },
    { cat: "aliens", en: "Could a civilization achieve interstellar travel without ever developing artificial intelligence?" },
    { cat: "aliens", en: "If we trained today's AI architectures on the entire scientific history of an advanced alien civilization, what would they be capable of?" },
    { cat: "aliens", featured: 6, en: "What if advanced civilizations stop exploring the universe because they learn how to create their own?" },
    { cat: "aliens", en: "Would a sufficiently advanced civilization still be curious about us?" },
    { cat: "aliens", en: "If we could ask an alien civilization just one question, what should it be?" },

    // 03. Reality & Simulation
    { cat: "reality", en: "If we are living in a simulation, is there any experiment we could run from the inside to find out?" },
    { cat: "reality", en: "If you were running a simulation of Earth, what would make you keep watching?" },
    { cat: "reality", en: "If you found out tomorrow that this world was a simulation, would you change the way you live?" },
    { cat: "reality", en: "How much of reality do we actually need to simulate for a human to believe it is real?" },
    { cat: "reality", en: "If two people share the same virtual experience, what makes it less real than a physical one?" },
    { cat: "reality", en: "If you could change one law of physics in your own universe, which one would you change?" },

    // 04. Animals, Motion & Embodied Intelligence
    { cat: "motion", en: "Can we understand what an animal is thinking just by watching how it moves?" },
    { cat: "motion", featured: 1, en: "How much of intelligence is hidden in motion?" },
    { cat: "motion", featured: 2, en: "What would it take for a virtual dog to feel like <em>your</em> dog?" },
    { cat: "motion", en: "Could an AI discover the rules of social interaction without ever hearing a single word?" },
    { cat: "motion", en: "If we could reconstruct every animal that ever lived, could we recreate an extinct ecosystem?" },
    { cat: "motion", en: "Could studying animal intelligence teach us something about AGI that human language never will?" },
    { cat: "motion", en: "When does a simulated creature stop feeling like an animation and start feeling alive?" },

    // 05. The Future of Human Senses
    { cat: "senses", featured: 5, en: "Why can we send a photograph of a flower across the world in a second, but not its scent?" },
    { cat: "senses", en: "Is there an equivalent of RGB for smell?" },
    { cat: "senses", en: "What would the internet smell like if it had a sense of smell?" },
    { cat: "senses", en: "If you could record and replay one smell from your childhood, what would it be?" },
    { cat: "senses", en: "Could a perfume be a more powerful way to preserve a memory than a photograph?" },
    { cat: "senses", en: "Could AI create a scent that no human has ever experienced before?" },
    { cat: "senses", en: "If you could give humans an entirely new sense, what would it be?" },

    // 06. Immortality, Consciousness & Dreams
    { cat: "immortality", en: "Will the first human to live for 1,000 years be born, or built?" },
    { cat: "immortality", en: "If an exact digital copy of you continued living after your death, would you consider yourself immortal?" },
    { cat: "immortality", en: "If you could live for 10,000 years, what would you spend the next 100 years doing?" },
    { cat: "immortality", en: "Could we ever learn to program our dreams?" },
    { cat: "immortality", featured: 7, en: "If two people could share a dream, would it become a place?" },
    { cat: "immortality", en: "If you could experience an entire lifetime in a single night's dream, would you want to?" },
    { cat: "immortality", en: "Would you still choose to be immortal if everyone you loved remained mortal?" },

    // 07. Happiness & Personalized Worlds
    { cat: "happiness", featured: 8, en: "Is universal happiness an engineering problem?" },
    { cat: "happiness", en: "If physical resources are limited, could virtual worlds give everyone a life of abundance?" },
    { cat: "happiness", en: "Would you rather live an ordinary life in reality or an extraordinary life in a simulation?" },
    { cat: "happiness", en: "If you could design your perfect world, would you include suffering?" },
    { cat: "happiness", en: "If everyone had their own perfect universe, what would bring us back together?" },
    { cat: "happiness", en: "If you could make everyone happy but couldn't tell them how, would you do it?" },
    { cat: "happiness", en: "What parts of being human should we never try to optimize?" },

    // 08. Ambition, Imagination & Life
    { cat: "life", en: "What would you attempt if you had 100 equally capable versions of yourself working in parallel?" },
    { cat: "life", en: "Which of your ten-year goals could actually be achieved in one year?" },
    { cat: "life", featured: 9, en: "If AI could execute almost anything you imagined, how would you train your imagination?" },
    { cat: "life", featured: 10, en: "What are we not building simply because it sounds too ridiculous to propose?" },
    { cat: "life", en: "If someone gave you a billion dollars but you could only spend it on one problem, what would you solve?" },
    { cat: "life", en: "What would you still want to learn if it could never help your career?" },
    { cat: "life", en: "What do you find so interesting that you forget to check the time?" },
    { cat: "life", en: "What is something you desperately want to see exist before you die?" }
  ]
};
