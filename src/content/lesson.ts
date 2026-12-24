import type {
  ComplaintPair, DialogueLine, LanguageGroup, ReorderSentence,
  Scenario, SlideMeta, VideoQuestion, VocabularyItem,
} from './types.ts';

export const lesson = {
  level: 'A2 Advanced',
  unit: 'Unit 4: Common Complaints',
  lesson: 'Lesson 2',
  title: 'Restaurant Complaints',
};

export const links = {
  home: 'https://bostonenglishcenter.com',
  materials: 'https://bostonenglishcenter.com/free-english-materials',
  trial: 'https://bostonenglishcenter.com/bookTrial/fr',
  advisor: 'https://bostonenglishcenter.com/book-advisor-meeting/fr',
};

export const slides: SlideMeta[] = [
  { id: 'cover', title: 'Restaurant Complaints', cue: 'Lift the cloche together. Ask: “What is wrong with this pasta? What would you say to the waiter?”' },
  { id: 'warm-up', title: 'Warm-up: Neighbour Complaints', cue: 'Revision of the last lesson. After matching, students read each pair aloud as tenant and neighbour.', activity: 'warmup' },
  { id: 'video', title: "Let's watch a video", cue: 'Play once without the transcript. Then open the transcript and let students read along or click a line to hear it again.' },
  { id: 'video-quiz', title: "Let's do the quiz", cue: 'The video stops by itself for each question. Ask students to explain their answer before they choose.', activity: 'video' },
  { id: 'vocabulary', title: 'New Vocabulary', cue: 'Listen and repeat each word. In the quick check, students answer before the pictures are discussed.', activity: 'vocabulary' },
  { id: 'new-language', title: 'New Language', cue: 'Role-play: one student is the waiter, one is the guest. Change the ending: accept, then refuse the apology.' },
  { id: 'reorder', title: "Let's practise!", cue: 'After each sentence, ask a student to answer it with an apology from slide 6.', activity: 'reorder' },
];

export const complaintPairs: ComplaintPair[] = [
  { id: 'music', complaint: 'Hi, excuse me. Your music is very loud at night. Could you please turn it down?', response: "Sorry! I'm having a small party tonight, but I'll lower the music.", hint: 'party' },
  { id: 'dog', complaint: "Your dog keeps barking very early in the morning. I can't sleep well.", response: "I'm sorry about that. I'll try to keep the dog inside at night.", hint: 'dog inside' },
  { id: 'smell', complaint: 'There is a bad smell coming from your apartment sometimes.', response: "Oh, I didn't realize that. I'll check the problem.", hint: 'check the problem' },
  { id: 'garage', complaint: 'Could you please stop parking in front of my garage?', response: "I'm really sorry. I'll park somewhere else from now on.", hint: 'park' },
  { id: 'laundry', complaint: 'The washing machine is very loud every evening. Can you do the laundry earlier?', response: 'Of course. That is a good idea. I will try to finish before 8 p.m.', hint: 'before 8 p.m.' },
];

export const video = {
  youtubeId: 'xrjELw1ZKe8',
  title: 'Complaining at a Restaurant',
  channel: 'Speak English with Lingbird',
  duration: 81,
  /** The dialogue ends here. The rest of the clip is the channel's outro. */
  dialogueEnd: 61.6,
};

export const dialogue: DialogueLine[] = [
  { at: 9.2, speaker: 'guest', text: 'Excuse me. Could I tell you something about my food?' },
  { at: 12.7, speaker: 'waiter', text: "Of course. What's the problem?" },
  { at: 14.6, speaker: 'guest', text: 'My chicken pasta is cold and the chicken looks a little undercooked.' },
  { at: 19.6, speaker: 'waiter', text: "I'm very sorry about that. That shouldn't happen. Let me take it back to the kitchen." },
  { at: 24.7, speaker: 'guest', text: 'Thank you.' },
  { at: 25.6, speaker: 'waiter', text: 'Would you like the same dish again or something different?' },
  { at: 28.7, speaker: 'guest', text: "The same dish is fine, but please make sure it's cooked well." },
  { at: 32.5, speaker: 'waiter', text: "No problem. I'll tell the chef. Thank you for your patience." },
  { at: 36.3, speaker: 'guest', text: 'Thanks for helping.' },
  { at: 37.5, speaker: 'waiter', text: 'While you wait, can I offer you a free drink? Maybe a soft drink or some water?' },
  { at: 42.4, speaker: 'guest', text: 'A glass of water would be great. Thank you.' },
  { at: 44.8, speaker: 'waiter', text: "Of course. I'll bring that right away." },
  { at: 47.3, speaker: 'waiter', text: "Here is your new chicken pasta. Could you check if it's okay now?" },
  { at: 51.3, speaker: 'guest', text: "Yes, it's hot and tastes good now." },
  { at: 53.7, speaker: 'waiter', text: 'Wonderful. We also removed it from your bill.' },
  { at: 56.7, speaker: 'guest', text: 'Oh, thank you very much.' },
  { at: 58.7, speaker: 'waiter', text: "You're welcome. Enjoy the rest of your meal." },
];

/** In the order they are asked: each one comes just after its answer is heard. */
export const videoQuestions: VideoQuestion[] = [
  { id: 'q1', kind: 'choice', at: 19.4, replayFrom: 14.4, prompt: 'What was wrong with the pasta?', options: ['It was too spicy', 'It was cold', 'It was expensive'], answer: 'It was cold', evidence: 'My chicken pasta is cold…' },
  { id: 'q4', kind: 'gap', at: 24.6, replayFrom: 14.4, prompt: 'The chicken pasta was ___.', answer: 'cold', evidence: 'My chicken pasta is cold…' },
  { id: 'q6', kind: 'boolean', at: 32.4, replayFrom: 25.5, prompt: 'The customer asked for a different dish.', answer: false, evidence: 'The same dish is fine…' },
  { id: 'q2', kind: 'choice', at: 42.3, replayFrom: 37.4, prompt: 'What did the waiter offer the customer?', options: ['A dessert', 'A free drink', 'Another table'], answer: 'A free drink', evidence: '…can I offer you a free drink?' },
  { id: 'q5', kind: 'gap', at: 47.1, replayFrom: 37.4, prompt: 'The waiter offered a free ___.', answer: 'drink', evidence: '…can I offer you a free drink?' },
  { id: 'q3', kind: 'choice', at: 56.6, replayFrom: 47.2, prompt: 'What happened at the end?', options: ['The customer left angry', 'The food stayed cold', 'The restaurant removed the dish from the bill'], answer: 'The restaurant removed the dish from the bill', evidence: 'We also removed it from your bill.' },
  { id: 'q7', kind: 'boolean', at: 61.4, replayFrom: 53.6, prompt: 'The waiter listened politely and solved the problem.', answer: true, evidence: "I'm very sorry about that… Let me take it back to the kitchen." },
];

export const vocabulary: VocabularyItem[] = [
  { id: 'undercooked', word: 'undercooked', meaning: 'not cooked enough', example: 'The chicken looks a little undercooked.' },
  { id: 'dish', word: 'dish', meaning: 'a type of prepared food', example: 'Would you like the same dish again?' },
  { id: 'kitchen', word: 'kitchen', meaning: 'the place where food is cooked', example: 'Let me take it back to the kitchen.' },
  { id: 'chef', word: 'chef', meaning: 'the main cook in a restaurant', example: "No problem. I'll tell the chef." },
  { id: 'patience', word: 'patience', meaning: 'waiting calmly', example: 'Thank you for your patience.' },
  { id: 'offer', word: 'offer', meaning: 'to give something', example: 'While you wait, can I offer you a free drink?' },
  { id: 'freeDrink', word: 'free drink', meaning: 'a drink with no cost', example: 'The waiter offered a free drink.' },
  { id: 'bill', word: 'bill', meaning: 'the paper showing the total cost', example: 'Could I have the bill, please?' },
  { id: 'removeBill', word: 'remove from the bill', meaning: 'not charge money for something', example: 'The restaurant removed the dish from the bill.' },
  { id: 'makeSure', word: 'make sure', meaning: 'check carefully', example: "Please make sure it's cooked well." },
];

export const languageGroups: LanguageGroup[] = [
  {
    id: 'apologizing', title: 'Apologizing', description: 'The staff apologizes for the problem.', speaker: 'waiter', mood: 'sorry',
    opener: "I'm very sorry about that.",
    expressions: ["I'm very sorry for the inconvenience.", 'I apologize for the mistake.', "That's our fault.", "I'm sorry we didn't meet your expectations.", 'Please accept our apologies.'],
    practice: 'Apologize sincerely and take responsibility.',
  },
  {
    id: 'accepting', title: 'Accepting an apology', description: 'The customer accepts the apology.', speaker: 'guest', mood: 'happy',
    opener: "That's okay, thank you.",
    expressions: ["That's okay.", 'Thank you.', 'I appreciate your apology.', "It's alright.", 'No worries.'],
    practice: 'Accept with kindness and keep the conversation positive.',
  },
  {
    id: 'refusing', title: 'Refusing an apology', description: 'The customer is not satisfied and does not accept yet.', speaker: 'guest', mood: 'upset',
    opener: "I'm still not satisfied with this.",
    expressions: ["I'm still not happy with this.", "That's not acceptable.", "I don't think that's enough.", 'I would like a better solution.', "I'm disappointed."],
    practice: 'Listen carefully and offer a better solution.',
  },
];

export const scenarios: Scenario[] = [
  { id: 'accepting', title: 'Accepting', mood: 'happy', waiter: "I'm sorry, your soup is cold. I'll replace it right away.", guest: "That's okay, thank you. I appreciate it.", question: 'What happened?', outcome: 'The staff apologized and fixed the issue. The customer accepted the apology.' },
  { id: 'refusing', title: 'Refusing', mood: 'upset', waiter: 'I apologize for the long wait. The kitchen was very busy.', guest: "I understand, but I've been waiting for 45 minutes. I'm still not satisfied.", question: 'What to do next?', outcome: 'Listen to the customer and offer another solution (discount, free item, faster service, etc.).' },
];

export const serviceTips = ['Listen attentively', 'Apologize sincerely', 'Solve the problem', 'Follow up', 'Thank the customer'];

export const reorderSentences: ReorderSentence[] = [
  { id: 'spicyDish', text: 'This dish is too spicy.' },
  { id: 'mistake', text: "There's a mistake with my order." },
  { id: 'sandwich', text: 'The chicken sandwich is too spicy.' },
  { id: 'cold', text: 'The food is completely cold.' },
  { id: 'overcooked', text: 'The steak is overcooked.' },
  { id: 'undercooked', text: 'The steak is undercooked.' },
  { id: 'wrongOrder', text: 'This is the wrong order.' },
];
