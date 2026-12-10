/* =========================================================
   Clear Lines — task data for the AI Use Guidelines
   ========================================================= */

const CATEGORY_INFO = {
  allowed: {
    title: 'Allowed',
    line: 'You can usually use AI for this. The work you hand in is still yours.'
  },
  disclosure: {
    title: 'Allowed with disclosure',
    line: 'You can usually use AI for this, but add a short note saying how you used it.'
  },
  not: {
    title: 'Not allowed',
    line: 'Using AI for this usually counts as academic misconduct.'
  }
};

const TASKS = [
  {
    id: 'assignment-instructions',
    cat: 'allowed',
    name: 'Understanding the assignment instructions',
    hint: 'Ask AI what an assignment is asking you to do',
    keywords: 'instructions assignment explain understand outline task rubric',
    why: 'Asking AI to explain what an assignment is asking helps you understand the task. You’re not handing in anything AI wrote, so this is usually allowed.',
    fine: 'Pasting the instructions into ChatGPT and asking, “What is this assignment asking me to do?”',
    cross: 'Asking ChatGPT to complete the assignment after it explains the instructions.'
  },
  {
    id: 'course-concept',
    cat: 'allowed',
    name: 'Explaining a course concept',
    hint: 'Use AI like a tutor for ideas from lecture',
    keywords: 'concept explain tutor lecture learn understand idea',
    why: 'Using AI like a tutor to explain an idea from lecture helps you learn. As long as you write your own answers, this is usually allowed.',
    fine: 'Asking, “Can you explain supply and demand in simple words with an example?”',
    cross: 'Copying AI’s explanation into your assignment as your own answer.'
  },
  {
    id: 'practice-questions',
    cat: 'allowed',
    name: 'Making practice questions or flashcards',
    hint: 'Create study tools from your own notes',
    keywords: 'practice questions flashcards study quiz yourself exam prep notes review',
    why: 'Testing yourself is a proven way to study, and nothing AI makes here is handed in for marks.',
    fine: 'Asking, “Make 10 practice questions from my notes on chapter 4.”',
    cross: 'Using AI to answer questions on a real quiz or test.'
  },
  {
    id: 'reading-check',
    cat: 'allowed',
    name: 'Checking your understanding of a reading',
    hint: 'Compare your own summary with AI’s feedback',
    keywords: 'reading understanding check summary feedback article chapter',
    why: 'You did the reading yourself. AI helps you check what you understood, which supports your learning.',
    fine: '“Here is my summary of the reading. What key points did I miss?”',
    cross: 'Skipping the reading and relying only on AI’s version.'
  },
  {
    id: 'brainstorming',
    cat: 'disclosure',
    name: 'Brainstorming ideas or topics',
    hint: 'Get starting points, then choose your own',
    keywords: 'brainstorm ideas topics essay topic thesis starting point',
    why: 'AI can help you find starting points, but the ideas in your work should be your own choices. Many courses allow this if you say how you used it.',
    fine: 'Asking AI for five possible essay topics, then choosing and developing one yourself.',
    cross: 'Asking AI for every argument and using them as your own.',
    note: 'I used ChatGPT to brainstorm possible topics for this assignment. I chose the final topic and wrote all of the work myself.'
  },
  {
    id: 'outline',
    cat: 'disclosure',
    name: 'Making an outline',
    hint: 'Get a general structure, then fill in your own ideas',
    keywords: 'outline structure plan essay organize format',
    why: 'AI can suggest a general structure, but your arguments and evidence should come from you. Many students aren’t sure about this one, so say how you used AI.',
    fine: 'Asking, “What’s a common structure for a compare and contrast essay?” then filling in your own points.',
    cross: 'Asking AI for a full outline with your arguments and evidence and following it as your plan.',
    note: 'I used ChatGPT to suggest a general structure for this essay. The arguments, evidence and writing are my own.'
  },
  {
    id: 'summarizing',
    cat: 'disclosure',
    name: 'Summarizing a reading',
    hint: 'Use a summary as a guide, then read the original',
    keywords: 'summary summarize reading article chapter long',
    why: 'A summary can help with a long reading, but AI summaries can leave out or change key points. Use it as a guide, read the original, and say how you used it.',
    fine: 'Reading an AI summary first, then reading the full article to check it.',
    cross: 'Handing in an AI summary as your own reading response.',
    note: 'I used ChatGPT to summarize the assigned reading before reading it in full. All analysis and writing in this assignment are my own.'
  },
  {
    id: 'grammar',
    cat: 'disclosure',
    name: 'Fixing grammar and spelling',
    hint: 'Tools like Grammarly count as AI',
    keywords: 'grammar spelling grammarly proofread edit punctuation typos',
    why: 'Tools like Grammarly and ChatGPT count as AI. Fixing small errors is usually fine, but some courses want you to say you used them.',
    fine: 'Using Grammarly to fix spelling and punctuation in a paragraph you wrote.',
    cross: 'Asking AI to rewrite your whole paragraph so it sounds better.',
    note: 'I used Grammarly to check spelling and grammar. The ideas and wording in this assignment are my own.'
  },
  {
    id: 'writing-paragraphs',
    cat: 'not',
    name: 'Writing or rewriting paragraphs for you',
    hint: 'AI would be doing the work you’re graded on',
    keywords: 'write writing rewrite paragraph essay paraphrase reword draft',
    why: 'When AI writes or rewrites your sentences, it’s doing the work your grade is meant to measure. This usually counts as academic misconduct, even if you edit it afterwards.',
    fine: 'Writing your own paragraph, then asking AI which parts sound unclear, and fixing them yourself.',
    cross: 'Asking ChatGPT to write a paragraph and pasting it into your assignment.',
    instead: 'Write a first draft yourself. If you’re stuck, book a writing appointment at the Robert Gillespie Academic Skills Centre.',
    insteadLink: { href: 'resources.html#rgasc', label: 'See the RGASC on AI Resources' }
  },
  {
    id: 'quiz-test',
    cat: 'not',
    name: 'Answering quiz, test or exam questions',
    hint: 'AI would be answering what checks your knowledge',
    keywords: 'quiz test exam midterm final answer questions online',
    why: 'Quizzes and tests check what you know. Using AI during one means it is answering for you.',
    fine: 'Using AI to make practice questions before the test.',
    cross: 'Using AI during an online quiz or take-home test.',
    instead: 'Study with AI before the test, not during it.',
    insteadLink: { href: 'task.html?id=practice-questions', label: 'See “Making practice questions or flashcards”' }
  },
  {
    id: 'unchecked-sources',
    cat: 'not',
    name: 'Adding sources AI gave you without checking them',
    hint: 'AI can invent sources that look real',
    keywords: 'sources citations references research articles bibliography cite fake',
    why: 'AI can make up articles, authors and page numbers that look real. Citing a source you never checked misrepresents your research.',
    fine: 'Asking AI for search keywords, then finding real sources through UTM Library search.',
    cross: 'Copying citations from ChatGPT straight into your reference list.',
    instead: 'Check every source in UTM Library search or Google Scholar before you cite it.',
    insteadLink: { href: 'check-it-first.html', label: 'Practise with Check It First, Activity 2' }
  },
  {
    id: 'ai-code',
    cat: 'not',
    name: 'Submitting AI-written code without permission',
    hint: 'In coding courses, the code is the work',
    keywords: 'code coding programming python java computer science debug',
    why: 'In programming courses, writing the code is the skill being graded.',
    fine: 'Asking AI to explain an error message, then fixing the code yourself.',
    cross: 'Pasting AI-generated code into your assignment.',
    instead: 'Go to TA office hours or your course’s help sessions.'
  }
];
