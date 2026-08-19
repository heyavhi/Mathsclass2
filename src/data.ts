export type Concept = 'triangular' | 'square' | 'cube' | 'hexagonal' | 'mixed';

export interface LessonStep {
  id: string;
  type: 'teach' | 'question' | 'mastery';
  concept: Concept;
  title: string;
  text: string;
  audioScript: string;
  visualValue: number;
  question?: string;
  options?: (number | string)[];
  correctAnswer?: number | string;
  hint1?: string;
  hint2?: string;
  explanation?: string;
}

export const lessonData: LessonStep[] = [
  // TRIANGULAR
  {
    id: 't-1',
    type: 'teach',
    concept: 'triangular',
    title: 'Triangular Numbers',
    text: '1, 3, 6, 10, 15... Look at how the dots form a triangle. Each new term adds the next counting number.',
    audioScript: 'Look carefully. We started with one dot. Then we added two more, giving us three. Next, we add three more to get six. That\'s why these are called triangular numbers.',
    visualValue: 4
  },
  {
    id: 't-2',
    type: 'question',
    concept: 'triangular',
    title: 'Pattern Discovery',
    text: 'Let\'s see if you can spot the pattern.',
    audioScript: 'What number do you think comes next in this pattern?',
    visualValue: 4,
    question: 'What comes next? 1, 3, 6, 10, ?',
    options: [12, 15, 16, 18],
    correctAnswer: 15,
    hint1: 'Count how many new dots were added to get to 10.',
    hint2: 'To get 3, we added 2. To get 6, we added 3. To get 10, we added 4...',
    explanation: 'To find the next number, we add 5 to 10. 10 + 5 = 15!'
  },
  
  // SQUARE
  {
    id: 's-1',
    type: 'teach',
    concept: 'square',
    title: 'Square Numbers',
    text: '1, 4, 9, 16, 25... These form a square grid. Notice how n² = n × n.',
    audioScript: 'Now let\'s look at square numbers. See how the dots arrange into perfect squares? One by one, two by two, three by three.',
    visualValue: 4
  },
  {
    id: 's-2',
    type: 'question',
    concept: 'square',
    title: 'Find the Term',
    text: 'Apply the rule for square numbers.',
    audioScript: 'What is the 6th square number?',
    visualValue: 3,
    question: 'What is the 6th square number?',
    options: [24, 30, 36, 42],
    correctAnswer: 36,
    hint1: 'Remember the formula: n² = n × n.',
    hint2: 'Multiply 6 by itself.',
    explanation: 'The 6th square number is 6 × 6 = 36.'
  },
  {
    id: 's-3',
    type: 'question',
    concept: 'square',
    title: 'Application',
    text: 'Let\'s apply what we learned.',
    audioScript: 'A square arrangement has 8 dots along each side. How many dots are there altogether?',
    visualValue: 3,
    question: 'A square arrangement has 8 dots along each side. How many dots are there altogether?',
    options: [16, 64, 32, 48],
    correctAnswer: 64,
    hint1: 'Think of the grid size. It\'s 8 rows of 8 dots.',
    hint2: 'Calculate 8 × 8.',
    explanation: 'Since it\'s a square with side length 8, the total number of dots is 8 × 8 = 64.'
  },

  // CUBE
  {
    id: 'c-1',
    type: 'teach',
    concept: 'cube',
    title: 'Cube Numbers',
    text: '1, 8, 27, 64... Now we are in 3D! n³ = n × n × n.',
    audioScript: 'Welcome to the third dimension! Cube numbers grow much faster. Two times two times two gives us eight.',
    visualValue: 3
  },
  {
    id: 'c-2',
    type: 'question',
    concept: 'cube',
    title: 'Reasoning',
    text: 'Think about how these sequences grow.',
    audioScript: 'Which grows faster as n becomes larger: n squared or n cubed?',
    visualValue: 2,
    question: 'Which grows faster as n becomes larger?',
    options: ['n²', 'n³', 'They grow at the same rate'],
    correctAnswer: 'n³',
    hint1: 'Compare 3² (9) and 3³ (27).',
    hint2: 'Now compare 4² (16) and 4³ (64). Which difference is larger?',
    explanation: 'Because n³ multiplies by n one more time, it grows much faster than n².'
  },

  // HEXAGONAL
  {
    id: 'h-1',
    type: 'teach',
    concept: 'hexagonal',
    title: 'Hexagonal Numbers',
    text: '1, 7, 19, 37... These dots form hexagons that expand outward.',
    audioScript: 'Look at how these numbers grow. First we add 6, then 12, then 18. The differences themselves form a pattern!',
    visualValue: 3
  },
  {
    id: 'h-2',
    type: 'question',
    concept: 'hexagonal',
    title: 'Pattern Prediction',
    text: 'Let\'s find the next difference.',
    audioScript: 'Based on the pattern of adding 6, then 12, then 18... what comes next after 37?',
    visualValue: 4,
    question: 'What comes next? 1, 7, 19, 37, ?',
    options: [55, 61, 64, 73],
    correctAnswer: 61,
    hint1: 'The differences are +6, +12, +18. What is the next difference?',
    hint2: 'The next difference is +24. Add that to 37.',
    explanation: 'The differences are multiples of 6. The next is 24. 37 + 24 = 61.'
  },

  // MIXED PRACTICE / MASTERY
  {
    id: 'm-1',
    type: 'mastery',
    concept: 'mixed',
    title: 'Geometric Numbers Challenge',
    text: 'You\'ve learned about triangular, square, cube, and hexagonal numbers. Let\'s put it all together.',
    audioScript: 'Great job! Now for the final mastery challenge. Let\'s see what you\'ve learned.',
    visualValue: 2,
    question: 'Which sequence is triangular?',
    options: [
      '1, 4, 9, 16',
      '1, 3, 6, 10',
      '1, 8, 27, 64',
      '1, 7, 19, 37'
    ],
    correctAnswer: '1, 3, 6, 10',
    hint1: 'Remember the triangle: 1, 1+2, 1+2+3...',
    hint2: 'Triangular numbers are formed by adding the next counting number.',
    explanation: '1, 3, 6, 10 is the triangular sequence. 1, 4, 9, 16 are square. 1, 8, 27, 64 are cubes.'
  }
];
