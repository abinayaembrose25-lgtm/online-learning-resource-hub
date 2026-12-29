/* =========================================================
   LearnSpace — Interactive Vanilla JavaScript
   Features: Filtering, Live Search, Bookmarks (localStorage),
   Tutorial Progress Tracking, Modals, Paper Downloads,
   Scroll-Spy Navigation, Reveal Animations, Form Validation
   ========================================================= */

(() => {
  'use strict';

  /* ---------- Data Catalog ---------- */

  const SUBJECTS = [
    {
      id: 'cs',
      name: 'Computer Science',
      description: 'Core fundamentals covering algorithms, operating systems, DBMS, and computer networks.',
      count: 32,
      meta: '4 Semesters',
      bg: '#f5f3ff',
      iconBg: '#ede9fe',
      iconColor: '#6d28d9',
      accent: '#7c3aed',
      icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"></path></svg>`
    },
    {
      id: 'web',
      name: 'Web Technologies',
      description: 'Modern HTML5 semantics, responsive CSS3 layouts, JavaScript ES6+, and API essentials.',
      count: 28,
      meta: 'Project Ready',
      bg: '#eef2ff',
      iconBg: '#e0e7ff',
      iconColor: '#1e3a8a',
      accent: '#172554',
      icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`
    },
    {
      id: 'math',
      name: 'Mathematics',
      description: 'Discrete structures, probability, calculus, and linear algebra explained intuitively.',
      count: 24,
      meta: 'Solved Sets',
      bg: '#f0f9ff',
      iconBg: '#e0f2fe',
      iconColor: '#0369a1',
      accent: '#0284c7',
      icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="5" x2="5" y2="19"></line><circle cx="6.5" cy="6.5" r="2.5"></circle><circle cx="17.5" cy="17.5" r="2.5"></circle></svg>`
    },
    {
      id: 'ai',
      name: 'Data Science & AI',
      description: 'Data wrangling with Python, statistical thinking, visualization, and ML foundations.',
      count: 22,
      meta: 'Hands-on Labs',
      bg: '#faf5ff',
      iconBg: '#f3e8ff',
      iconColor: '#7e22ce',
      accent: '#9333ea',
      icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"></path><path d="M18 17V9"></path><path d="M13 17V5"></path><path d="M8 17v-3"></path></svg>`
    },
    {
      id: 'se',
      name: 'Software Engineering',
      description: 'Agile workflows, UML modeling, design patterns, software testing, and Git mastery.',
      count: 18,
      meta: 'Case Studies',
      bg: '#f0fdfa',
      iconBg: '#ccfbf1',
      iconColor: '#0f766e',
      accent: '#0d9488',
      icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>`
    },
    {
      id: 'elec',
      name: 'Electronics & Systems',
      description: 'Digital logic gates, Boolean simplification, computer organization, and microprocessors.',
      count: 16,
      meta: 'Diagrams Included',
      bg: '#f8fafc',
      iconBg: '#e2e8f0',
      iconColor: '#1e293b',
      accent: '#475569',
      icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>`
    }
  ];

  const RESOURCES = [
    {
      id: 'res-1',
      title: 'Modern HTML5 & Semantic Web Notes',
      subject: 'Web Technologies',
      type: 'Notes',
      duration: '18 min read',
      description: 'Comprehensive breakdown of semantic tags, accessibility landmarks, forms, and SEO-friendly structure.',
      thumbBg: 'linear-gradient(135deg, #ede9fe 0%, #dbeafe 100%)',
      badgeClass: 'badge-notes',
      icon: 'notes',
      highlights: [
        'Document outline and semantic landmark roles (<header>, <main>, <article>)',
        'Accessible HTML5 form validation attributes and ARIA labels',
        'Responsive media elements including <picture> and lazy loading',
        'Exam-ready comparison table of inline vs. block formatting'
      ],
      preview: 'Semantic HTML gives meaning to web content beyond visual presentation. Screen readers, search engines, and fellow developers rely on elements like <nav>, <section>, and <aside> to interpret page hierarchy accurately.'
    },
    {
      id: 'res-2',
      title: 'CSS Flexbox & Grid Visual Cheat Sheet',
      subject: 'Web Technologies',
      type: 'Cheat Sheet',
      duration: '6 min ref',
      description: 'Quick one-page visual guide covering alignment axes, auto-fit grids, gaps, and responsive breakpoints.',
      thumbBg: 'linear-gradient(135deg, #e0e7ff 0%, #ede9fe 100%)',
      badgeClass: 'badge-cheat',
      icon: 'sheet',
      highlights: [
        'Flexbox main axis vs. cross axis alignment rules',
        'CSS Grid repeat(auto-fit, minmax()) responsive card pattern',
        'When to choose Flexbox over Grid in real layouts',
        'Mobile-first media query sizing table'
      ],
      preview: 'Use Flexbox for one-dimensional rows or columns (navigation bars, button groups). Use CSS Grid for two-dimensional layouts (card galleries, dashboards, and full-page templates).'
    },
    {
      id: 'res-3',
      title: 'Data Structures & Big-O Video Series',
      subject: 'Computer Science',
      type: 'Video',
      duration: '2h 15m',
      description: 'Animated walkthroughs of arrays, linked lists, stacks, queues, trees, and asymptotic time complexity.',
      thumbBg: 'linear-gradient(135deg, #f3e8ff 0%, #e0e7ff 100%)',
      badgeClass: 'badge-video',
      icon: 'video',
      highlights: [
        'Intuitive memory layout diagrams for arrays vs. linked lists',
        'Step-by-step stack/queue dry runs with real exam questions',
        'Binary search tree traversal (Inorder, Preorder, Postorder)',
        'Time & space complexity quick-lookup sheet'
      ],
      preview: 'Mastering time complexity helps you spot bottlenecks immediately. O(1) lookups with hash maps contrast sharply with O(n²) nested loops when input sizes scale into the thousands.'
    },
    {
      id: 'res-4',
      title: 'Database Management & SQL E-Book',
      subject: 'Computer Science',
      type: 'E-Book',
      duration: '140 pages',
      description: 'Complete academic handbook covering ER diagrams, normalization (1NF–BCNF), joins, and ACID transactions.',
      thumbBg: 'linear-gradient(135deg, #ccfbf1 0%, #e0e7ff 100%)',
      badgeClass: 'badge-ebook',
      icon: 'book',
      highlights: [
        'ER to Relational schema conversion rules with worked examples',
        'Normalization steps from 1NF through BCNF explained clearly',
        'INNER, LEFT, RIGHT, and FULL OUTER JOIN visual queries',
        'Indexing, transactions, and concurrency control basics'
      ],
      preview: 'Relational normalization removes redundant data and prevents insertion, update, and deletion anomalies by splitting large tables into cohesive, well-keyed relations.'
    },
    {
      id: 'res-5',
      title: 'Discrete Mathematics Solved Notes',
      subject: 'Mathematics',
      type: 'Notes',
      duration: '25 min read',
      description: 'Sets, propositional logic, combinatorics, graph theory, and recurrence relations with step-by-step proofs.',
      thumbBg: 'linear-gradient(135deg, #e0f2fe 0%, #ede9fe 100%)',
      badgeClass: 'badge-notes',
      icon: 'notes',
      highlights: [
        'Truth tables, De Morgan’s laws, and logical equivalence proofs',
        'Mathematical induction templates for semester exams',
        'Eulerian vs. Hamiltonian paths and planar graph theorems',
        'Generating functions and basic recurrence solving'
      ],
      preview: 'Discrete mathematics underpins every branch of computer science — from Boolean circuits and SQL set operations to shortest-path graph algorithms.'
    },
    {
      id: 'res-6',
      title: 'JavaScript DOM & Events Lab Manual',
      subject: 'Web Technologies',
      type: 'Lab Manual',
      duration: '10 exercises',
      description: 'Practical lab programs for DOM selection, event delegation, fetch API handling, and localStorage apps.',
      thumbBg: 'linear-gradient(135deg, #ffedd5 0%, #ede9fe 100%)',
      badgeClass: 'badge-lab',
      icon: 'lab',
      highlights: [
        'Querying and mutating DOM nodes cleanly without innerHTML risks',
        'Event bubbling, capturing, and delegation patterns',
        'Asynchronous async/await fetch with error handling',
        'Client-side persistence using JSON + localStorage'
      ],
      preview: 'Event delegation attaches a single listener to a parent container rather than dozens of child buttons, boosting performance and automatically supporting dynamically added elements.'
    },
    {
      id: 'res-7',
      title: 'Python for Data Science Crash Guide',
      subject: 'Data Science & AI',
      type: 'Cheat Sheet',
      duration: '8 min ref',
      description: 'Concise reference for NumPy arrays, Pandas DataFrames, filtering, grouping, and Matplotlib chart syntax.',
      thumbBg: 'linear-gradient(135deg, #f3e8ff 0%, #dbeafe 100%)',
      badgeClass: 'badge-cheat',
      icon: 'sheet',
      highlights: [
        'Vectorized NumPy operations and broadcasting rules',
        'Pandas loc vs. iloc selection and missing-value cleanup',
        'GroupBy aggregations and pivot tables in 3 lines',
        'Clean Matplotlib styling defaults for reports'
      ],
      preview: 'Vectorized array operations in NumPy execute in optimized C loops, often running 20–50× faster than equivalent pure-Python for loops on large numerical datasets.'
    },
    {
      id: 'res-8',
      title: 'Operating Systems Core Concepts',
      subject: 'Computer Science',
      type: 'Notes',
      duration: '22 min read',
      description: 'Processes, threads, CPU scheduling algorithms, deadlock prevention, paging, and virtual memory demystified.',
      thumbBg: 'linear-gradient(135deg, #ede9fe 0%, #f1f5f9 100%)',
      badgeClass: 'badge-notes',
      icon: 'notes',
      highlights: [
        'FCFS, SJF, Round Robin, and Priority scheduling Gantt charts',
        'Four Coffman conditions for deadlock and Banker’s Algorithm',
        'Paging, TLB hit ratios, and page replacement (LRU, FIFO)',
        'Semaphores and producer-consumer synchronization'
      ],
      preview: 'The OS scheduler creates the illusion of simultaneous execution by rapidly switching the CPU among ready processes using fair, low-latency time-slicing policies.'
    },
    {
      id: 'res-9',
      title: 'Machine Learning Intuition Lectures',
      subject: 'Data Science & AI',
      type: 'Video',
      duration: '3h 10m',
      description: 'Visual explanation of linear regression, decision trees, clustering, gradient descent, and model evaluation.',
      thumbBg: 'linear-gradient(135deg, #e0e7ff 0%, #f3e8ff 100%)',
      badgeClass: 'badge-video',
      icon: 'video',
      highlights: [
        'Bias-variance tradeoff explained with visual curves',
        'Gradient descent intuition and learning-rate tuning',
        'Precision, Recall, F1-score, and ROC curves made easy',
        'Preventing overfitting with cross-validation'
      ],
      preview: 'Evaluating a classifier on accuracy alone can mislead on imbalanced datasets. Precision and recall reveal the exact cost of false positives versus false negatives.'
    },
    {
      id: 'res-10',
      title: 'Software Engineering & Agile E-Book',
      subject: 'Software Engineering',
      type: 'E-Book',
      duration: '115 pages',
      description: 'End-to-end guide to SDLC models, UML diagrams, requirement engineering, Git branching, and unit testing.',
      thumbBg: 'linear-gradient(135deg, #ccfbf1 0%, #ede9fe 100%)',
      badgeClass: 'badge-ebook',
      icon: 'book',
      highlights: [
        'Waterfall vs. Agile Scrum sprint ceremonies comparison',
        'Use-case, Class, and Sequence UML modeling examples',
        'Black-box vs. White-box software testing techniques',
        'Clean Git commit and pull-request workflows'
      ],
      preview: 'Iterative delivery reduces project risk by shipping small, testable increments early and incorporating stakeholder feedback before requirements drift.'
    },
    {
      id: 'res-11',
      title: 'Linear Algebra Formula Compendium',
      subject: 'Mathematics',
      type: 'Cheat Sheet',
      duration: '5 min ref',
      description: 'Matrices, determinants, eigenvalues, vector spaces, and orthogonality summarized for rapid exam revision.',
      thumbBg: 'linear-gradient(135deg, #e0f2fe 0%, #e0e7ff 100%)',
      badgeClass: 'badge-cheat',
      icon: 'sheet',
      highlights: [
        'Matrix inverse, rank-nullity theorem, and Gauss elimination',
        'Eigenvalue & eigenvector step-by-step calculation recipe',
        'Dot product, projections, and Gram-Schmidt process',
        'Applications in computer graphics and PCA'
      ],
      preview: 'Eigenvectors indicate directions that remain unchanged in orientation after a linear transformation, while their corresponding eigenvalues capture the scaling factor.'
    },
    {
      id: 'res-12',
      title: 'Digital Logic & Circuits Lab Manual',
      subject: 'Electronics & Systems',
      type: 'Lab Manual',
      duration: '12 labs',
      description: 'Truth tables, K-Map simplification, adders, multiplexers, flip-flops, and synchronous counter experiments.',
      thumbBg: 'linear-gradient(135deg, #fef3c7 0%, #ede9fe 100%)',
      badgeClass: 'badge-lab',
      icon: 'lab',
      highlights: [
        'Universal NAND/NOR gate realization experiments',
        '4-variable Karnaugh Map grouping guidelines',
        'Half-adder, full-adder, and 4:1 multiplexer pinouts',
        'JK and D flip-flop sequential timing diagrams'
      ],
      preview: 'Karnaugh Maps provide a visual method to minimize Boolean expressions directly into Sum-of-Products form, reducing both logic gate count and circuit propagation delay.'
    }
  ];

  const TUTORIALS = [
    {
      id: 'tut-python',
      title: 'Python',
      difficulty: 'Beginner',
      glyph: 'Py',
      hint: 'def greet(name): return f"Hi, {name}!"',
      bg: 'linear-gradient(135deg, #172554 0%, #4338ca 100%)',
      description: 'Master clean Python syntax, functions, collections, file handling, and object-oriented basics.',
      duration: '6 hrs',
      lessons: [
        { id: 'py-1', title: 'Variables, Data Types & I/O', duration: '18 min' },
        { id: 'py-2', title: 'Control Flow & Loops', duration: '24 min' },
        { id: 'py-3', title: 'Lists, Dictionaries & Comprehensions', duration: '30 min' },
        { id: 'py-4', title: 'Functions & Object-Oriented Basics', duration: '35 min' }
      ],
      codeFile: 'intro.py',
      code: `# Clean Python List Comprehension
scores = [78, 92, 65, 88, 95, 71]
high_scores = [s for s in scores if s >= 85]

average = sum(scores) / len(scores)
print(f"Average: {average:.1f}")
print("Top Scores:", high_scores)`
    },
    {
      id: 'tut-java',
      title: 'Java',
      difficulty: 'Intermediate',
      glyph: 'Jv',
      hint: 'public class LearnSpace { ... }',
      bg: 'linear-gradient(135deg, #1e1b4b 0%, #6d28d9 100%)',
      description: 'Build strong OOP foundations with classes, inheritance, interfaces, exception handling, and collections.',
      duration: '8 hrs',
      lessons: [
        { id: 'jv-1', title: 'Classes, Objects & Constructors', duration: '25 min' },
        { id: 'jv-2', title: 'Inheritance & Polymorphism', duration: '32 min' },
        { id: 'jv-3', title: 'Collections Framework (List & Map)', duration: '28 min' },
        { id: 'jv-4', title: 'Exception Handling & Streams', duration: '30 min' }
      ],
      codeFile: 'Student.java',
      code: `public class Student {
    private final String name;
    private final int score;

    public Student(String name, int score) {
        this.name = name;
        this.score = score;
    }

    public boolean isHonorRoll() {
        return score >= 85;
    }
}`
    },
    {
      id: 'tut-htmlcss',
      title: 'HTML & CSS',
      difficulty: 'Beginner',
      glyph: '</>',
      hint: 'display: grid; gap: 1.5rem;',
      bg: 'linear-gradient(135deg, #172554 0%, #7c3aed 100%)',
      description: 'Design modern, accessible, responsive websites from scratch using Flexbox, CSS Grid, and animations.',
      duration: '5 hrs',
      lessons: [
        { id: 'hc-1', title: 'Semantic HTML5 Page Architecture', duration: '20 min' },
        { id: 'hc-2', title: 'Box Model & Modern Typography', duration: '22 min' },
        { id: 'hc-3', title: 'Flexbox & CSS Grid Mastery', duration: '34 min' },
        { id: 'hc-4', title: 'Responsive Media Queries & Transitions', duration: '26 min' }
      ],
      codeFile: 'layout.css',
      code: `.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

.card:hover {
  transform: translateY(-6px);
  transition: transform 0.25s ease;
}`
    },
    {
      id: 'tut-js',
      title: 'JavaScript',
      difficulty: 'Intermediate',
      glyph: 'JS',
      hint: 'const data = await fetch(url);',
      bg: 'linear-gradient(135deg, #312e81 0%, #5b21b6 100%)',
      description: 'Unlock interactivity with ES6+ syntax, DOM manipulation, events, async/await, and browser storage.',
      duration: '9 hrs',
      lessons: [
        { id: 'js-1', title: 'ES6 Variables, Arrow Functions & Modules', duration: '24 min' },
        { id: 'js-2', title: 'DOM Traversal & Event Delegation', duration: '32 min' },
        { id: 'js-3', title: 'Promises, Async/Await & Fetch API', duration: '38 min' },
        { id: 'js-4', title: 'State Persistence with localStorage', duration: '22 min' }
      ],
      codeFile: 'bookmarks.js',
      code: `const saveBookmark = (id) => {
  const saved = JSON.parse(localStorage.getItem('bookmarks')) || [];
  const updated = saved.includes(id)
    ? saved.filter((item) => item !== id)
    : [...saved, id];

  localStorage.setItem('bookmarks', JSON.stringify(updated));
  return updated;
};`
    },
    {
      id: 'tut-dsa',
      title: 'Data Structures',
      difficulty: 'Advanced',
      glyph: 'DS',
      hint: 'O(log n) Binary Search & Trees',
      bg: 'linear-gradient(135deg, #0f172a 0%, #4c1d95 100%)',
      description: 'Prepare for exams and coding interviews with linked lists, stacks, queues, trees, graphs, and DP.',
      duration: '11 hrs',
      lessons: [
        { id: 'ds-1', title: 'Complexity Analysis & Big-O Notation', duration: '28 min' },
        { id: 'ds-2', title: 'Linked Lists, Stacks & Queues', duration: '40 min' },
        { id: 'ds-3', title: 'Binary Trees, Heaps & Traversals', duration: '42 min' },
        { id: 'ds-4', title: 'Graph BFS/DFS & Shortest Paths', duration: '45 min' }
      ],
      codeFile: 'binarySearch.js',
      code: `function binarySearch(arr, target) {
  let low = 0, high = arr.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}`
    },
    {
      id: 'tut-sql',
      title: 'SQL',
      difficulty: 'Beginner',
      glyph: 'SQL',
      hint: 'SELECT title FROM resources;',
      bg: 'linear-gradient(135deg, #1e3a8a 0%, #7c3aed 100%)',
      description: 'Write confident relational queries using joins, subqueries, aggregations, indexing, and schema design.',
      duration: '4.5 hrs',
      lessons: [
        { id: 'sq-1', title: 'SELECT, WHERE & ORDER BY Queries', duration: '18 min' },
        { id: 'sq-2', title: 'Aggregations with GROUP BY & HAVING', duration: '22 min' },
        { id: 'sq-3', title: 'Mastering INNER & LEFT JOINs', duration: '28 min' },
        { id: 'sq-4', title: 'Subqueries, Views & Indexing', duration: '26 min' }
      ],
      codeFile: 'queries.sql',
      code: `SELECT s.subject_name, COUNT(r.id) AS total_resources
FROM subjects s
LEFT JOIN resources r ON s.id = r.subject_id
GROUP BY s.subject_name
ORDER BY total_resources DESC;`
    }
  ];

  const QUESTION_PAPERS = [
    {
      id: 'qp-1',
      title: 'Web Essentials & Frontend Systems',
      code: 'CS304',
      semester: 'Semester 3',
      year: '2025–26',
      type: 'End Sem',
      size: '1.2 MB',
      marks: 100,
      sampleQuestions: [
        '1. Explain semantic HTML5 elements and their role in web accessibility. (10 Marks)',
        '2. Differentiate between CSS Flexbox and CSS Grid with practical layout code. (15 Marks)',
        '3. Write a JavaScript function to validate an email contact form and show inline errors. (15 Marks)',
        '4. Describe event delegation and demonstrate how localStorage preserves bookmarks. (10 Marks)'
      ]
    },
    {
      id: 'qp-2',
      title: 'Data Structures & Algorithms',
      code: 'CS301',
      semester: 'Semester 3',
      year: '2025–26',
      type: 'End Sem',
      size: '1.6 MB',
      marks: 100,
      sampleQuestions: [
        '1. Derive the worst-case and average-case time complexities of Quick Sort. (10 Marks)',
        '2. Implement insertion and deletion operations on a doubly linked list. (15 Marks)',
        '3. Construct a Binary Search Tree from the keys: 45, 22, 68, 12, 34, 59, 77. (15 Marks)',
        '4. Trace BFS and DFS traversals on a given weighted directed graph. (10 Marks)'
      ]
    },
    {
      id: 'qp-3',
      title: 'Database Management Systems',
      code: 'CS402',
      semester: 'Semester 4',
      year: '2024–25',
      type: 'End Sem',
      size: '1.4 MB',
      marks: 100,
      sampleQuestions: [
        '1. Normalize the given relation from 1NF up to BCNF showing functional dependencies. (15 Marks)',
        '2. Compare ACID properties and explain two-phase locking protocol. (10 Marks)',
        '3. Write SQL queries demonstrating INNER JOIN, GROUP BY, and correlated subqueries. (15 Marks)'
      ]
    },
    {
      id: 'qp-4',
      title: 'Operating Systems',
      code: 'CS405',
      semester: 'Semester 4',
      year: '2024–25',
      type: 'Mid Sem',
      size: '920 KB',
      marks: 50,
      sampleQuestions: [
        '1. Compute average waiting time using Round Robin (quantum = 3) and SJF. (15 Marks)',
        '2. Explain the four necessary conditions for deadlock and Banker’s Algorithm. (15 Marks)',
        '3. Compare LRU and FIFO page replacement with a reference string of length 12. (20 Marks)'
      ]
    },
    {
      id: 'qp-5',
      title: 'Discrete Mathematics',
      code: 'MA201',
      semester: 'Semester 2',
      year: '2024–25',
      type: 'End Sem',
      size: '1.1 MB',
      marks: 100,
      sampleQuestions: [
        '1. Prove equivalence of ¬(p ∨ q) and (¬p ∧ ¬q) using truth tables. (10 Marks)',
        '2. Use mathematical induction to prove the sum of first n odd integers equals n². (15 Marks)',
        '3. Define bipartite graphs and state Hall’s Marriage Theorem. (10 Marks)'
      ]
    },
    {
      id: 'qp-6',
      title: 'Programming in Python',
      code: 'CS102',
      semester: 'Semester 1',
      year: '2025–26',
      type: 'End Sem',
      size: '840 KB',
      marks: 100,
      sampleQuestions: [
        '1. Contrast lists, tuples, sets, and dictionaries with complexity notes. (10 Marks)',
        '2. Write a Python program to count word frequencies from a text file. (15 Marks)',
        '3. Explain inheritance and method overriding with an example class hierarchy. (15 Marks)'
      ]
    },
    {
      id: 'qp-7',
      title: 'Software Engineering & Testing',
      code: 'CS503',
      semester: 'Semester 5',
      year: '2023–24',
      type: 'End Sem',
      size: '1.3 MB',
      marks: 100,
      sampleQuestions: [
        '1. Compare Agile Scrum and Waterfall development methodologies. (10 Marks)',
        '2. Draw a UML Class Diagram and Sequence Diagram for a Library Management System. (20 Marks)',
        '3. Differentiate boundary value analysis and equivalence partitioning. (10 Marks)'
      ]
    },
    {
      id: 'qp-8',
      title: 'Machine Learning Fundamentals',
      code: 'AI601',
      semester: 'Semester 6',
      year: '2023–24',
      type: 'End Sem',
      size: '1.8 MB',
      marks: 100,
      sampleQuestions: [
        '1. Explain gradient descent and the impact of learning rate on convergence. (15 Marks)',
        '2. Calculate Precision, Recall, and F1-score from a given confusion matrix. (15 Marks)',
        '3. Compare supervised vs. unsupervised learning algorithms with real examples. (10 Marks)'
      ]
    }
  ];

  /* ---------- Persistent State ---------- */
  const STORAGE_BOOKMARKS = 'learnspace_bookmarks_v1';
  const STORAGE_PROGRESS = 'learnspace_tutorial_progress_v1';

  const loadJSON = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };

  const state = {
    bookmarks: new Set(loadJSON(STORAGE_BOOKMARKS, [])),
    progress: loadJSON(STORAGE_PROGRESS, {
      'py-1': true,
      'py-2': true,
      'hc-1': true,
      'hc-2': true,
      'hc-3': true,
      'js-1': true
    }),
    category: 'All',
    subject: 'All',
    query: '',
    paperSemester: 'All',
    paperYear: 'All'
  };

  const persistBookmarks = () => {
    try {
      localStorage.setItem(STORAGE_BOOKMARKS, JSON.stringify([...state.bookmarks]));
    } catch {
      // Ignore storage quota errors gracefully
    }
  };

  const persistProgress = () => {
    try {
      localStorage.setItem(STORAGE_PROGRESS, JSON.stringify(state.progress));
    } catch {
      // Ignore storage quota errors gracefully
    }
  };

  /* ---------- DOM References ---------- */
  const el = {
    scrollProgress: document.getElementById('scrollProgress'),
    navbar: document.getElementById('navbar'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileDrawer: document.getElementById('mobileDrawer'),
    navBookmarkCount: document.getElementById('navBookmarkCount'),
    mobileBookmarkCount: document.getElementById('mobileBookmarkCount'),
    heroSearchForm: document.getElementById('heroSearchForm'),
    heroSearchInput: document.getElementById('heroSearchInput'),
    heroQuickResults: document.getElementById('heroQuickResults'),
    subjectsGrid: document.getElementById('subjectsGrid'),
    resourceSearchInput: document.getElementById('resourceSearchInput'),
    subjectFilterSelect: document.getElementById('subjectFilterSelect'),
    categoryFilterPills: document.getElementById('categoryFilterPills'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    emptyResetBtn: document.getElementById('emptyResetBtn'),
    resourceResultsCount: document.getElementById('resourceResultsCount'),
    resourcesGrid: document.getElementById('resourcesGrid'),
    resourcesEmptyState: document.getElementById('resourcesEmptyState'),
    tutorialsGrid: document.getElementById('tutorialsGrid'),
    paperSemesterFilter: document.getElementById('paperSemesterFilter'),
    paperYearFilter: document.getElementById('paperYearFilter'),
    papersList: document.getElementById('papersList'),
    papersEmptyState: document.getElementById('papersEmptyState'),
    bookmarksGrid: document.getElementById('bookmarksGrid'),
    bookmarksEmptyState: document.getElementById('bookmarksEmptyState'),
    clearBookmarksBtn: document.getElementById('clearBookmarksBtn'),
    contactForm: document.getElementById('contactForm'),
    contactName: document.getElementById('contactName'),
    contactEmail: document.getElementById('contactEmail'),
    contactSubject: document.getElementById('contactSubject'),
    contactMessage: document.getElementById('contactMessage'),
    messageCharCount: document.getElementById('messageCharCount'),
    contactSuccess: document.getElementById('contactSuccess'),
    contactSuccessText: document.getElementById('contactSuccessText'),
    sendAnotherBtn: document.getElementById('sendAnotherBtn'),
    resourceModal: document.getElementById('resourceModal'),
    resourceModalContent: document.getElementById('resourceModalContent'),
    closeResourceModal: document.getElementById('closeResourceModal'),
    tutorialModal: document.getElementById('tutorialModal'),
    tutorialModalContent: document.getElementById('tutorialModalContent'),
    closeTutorialModal: document.getElementById('closeTutorialModal'),
    backToTopBtn: document.getElementById('backToTopBtn'),
    toastContainer: document.getElementById('toastContainer')
  };

  /* ---------- Icon Helpers ---------- */
  const getResourceIcon = (kind) => {
    const map = {
      notes: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>`,
      sheet: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>`,
      video: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`,
      book: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>`,
      lab: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"></path><path d="M10 9V3"></path><path d="M14 9V3"></path><path d="M10 9l-5.5 9.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9"></path></svg>`
    };
    return map[kind] || map.notes;
  };

  const bookmarkSVG = (filled) =>
    `<svg width="17" height="17" viewBox="0 0 24 24" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>`;

  const escapeHTML = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  /* ---------- Toast Notifications ---------- */
  const showToast = (message) => {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    el.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('toast-out');
      toast.addEventListener('transitionend', () => toast.remove(), { once: true });
    }, 2800);
  };

  /* ---------- Render Functions ---------- */
  const renderSubjects = () => {
    el.subjectsGrid.innerHTML = SUBJECTS.map(
      (subj) => `
      <article class="subject-card" style="--card-bg: ${subj.bg}; --icon-bg: ${subj.iconBg}; --icon-color: ${subj.iconColor}; --card-accent: ${subj.accent};">
        <div class="subject-top">
          <div class="subject-icon-wrap" aria-hidden="true">${subj.icon}</div>
          <span class="subject-count-pill">${subj.count} Resources</span>
        </div>
        <h3>${escapeHTML(subj.name)}</h3>
        <p>${escapeHTML(subj.description)}</p>
        <div class="subject-footer">
          <button type="button" class="subject-explore-btn" data-subject-explore="${escapeHTML(subj.name)}">
            <span>Explore</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
          <span class="subject-mini-meta">${escapeHTML(subj.meta)}</span>
        </div>
      </article>`
    ).join('');
  };

  const buildResourceCardHTML = (res) => {
    const isSaved = state.bookmarks.has(res.id);
    return `
      <article class="resource-card" data-resource-id="${res.id}">
        <div class="resource-thumb" style="--thumb-bg: ${res.thumbBg};">
          <div class="resource-thumb-top">
            <span class="type-badge ${res.badgeClass}">${escapeHTML(res.type)}</span>
            <button
              type="button"
              class="bookmark-btn ${isSaved ? 'saved' : ''}"
              data-bookmark-toggle="${res.id}"
              aria-label="${isSaved ? 'Remove bookmark for' : 'Bookmark'} ${escapeHTML(res.title)}"
              aria-pressed="${isSaved}"
              title="${isSaved ? 'Remove bookmark' : 'Save bookmark'}"
            >
              ${bookmarkSVG(isSaved)}
            </button>
          </div>
          <div class="resource-thumb-icon" aria-hidden="true">
            ${getResourceIcon(res.icon)}
          </div>
        </div>
        <div class="resource-body">
          <div class="resource-subject-row">
            <span class="resource-subject">${escapeHTML(res.subject)}</span>
            <span class="resource-duration">${escapeHTML(res.duration)}</span>
          </div>
          <h3 class="resource-title">${escapeHTML(res.title)}</h3>
          <p class="resource-desc">${escapeHTML(res.description)}</p>
          <div class="resource-footer">
            <button type="button" class="resource-view-btn" data-view-resource="${res.id}">
              <span>View Resource</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
            </button>
          </div>
        </div>
      </article>`;
  };

  const getFilteredResources = () => {
    const q = state.query.trim().toLowerCase();
    return RESOURCES.filter((res) => {
      const matchCat = state.category === 'All' || res.type === state.category;
      const matchSubj = state.subject === 'All' || res.subject === state.subject;
      const matchQuery =
        !q ||
        res.title.toLowerCase().includes(q) ||
        res.subject.toLowerCase().includes(q) ||
        res.type.toLowerCase().includes(q) ||
        res.description.toLowerCase().includes(q);
      return matchCat && matchSubj && matchQuery;
    });
  };

  const renderResources = () => {
    const filtered = getFilteredResources();
    el.resourceResultsCount.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'resource' : 'resources'}`;

    if (filtered.length === 0) {
      el.resourcesGrid.innerHTML = '';
      el.resourcesEmptyState.classList.remove('hidden');
      return;
    }

    el.resourcesEmptyState.classList.add('hidden');
    el.resourcesGrid.innerHTML = filtered.map(buildResourceCardHTML).join('');
  };

  const updateBookmarkBadges = () => {
    const count = state.bookmarks.size;
    [el.navBookmarkCount, el.mobileBookmarkCount].forEach((badge) => {
      if (!badge) return;
      badge.textContent = count;
      badge.classList.toggle('has-items', count > 0);
    });
  };

  const renderBookmarks = () => {
    updateBookmarkBadges();
    const savedItems = RESOURCES.filter((r) => state.bookmarks.has(r.id));

    if (savedItems.length === 0) {
      el.bookmarksGrid.innerHTML = '';
      el.bookmarksEmptyState.classList.remove('hidden');
      el.clearBookmarksBtn.classList.add('hidden');
      return;
    }

    el.bookmarksEmptyState.classList.add('hidden');
    el.clearBookmarksBtn.classList.remove('hidden');
    el.bookmarksGrid.innerHTML = savedItems.map(buildResourceCardHTML).join('');
  };

  const getTutorialProgress = (tutorial) => {
    const total = tutorial.lessons.length;
    const completed = tutorial.lessons.filter((l) => Boolean(state.progress[l.id])).length;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { completed, total, percent };
  };

  const renderTutorials = () => {
    el.tutorialsGrid.innerHTML = TUTORIALS.map((tut) => {
      const { completed, total, percent } = getTutorialProgress(tut);
      const ctaLabel = completed === total ? 'Review Track' : completed > 0 ? 'Continue Learning' : 'Start Learning';
      return `
        <article class="tutorial-card">
          <div class="tutorial-banner" style="--tut-bg: ${tut.bg};">
            <div class="tutorial-banner-top">
              <span class="tutorial-glyph" aria-hidden="true">${escapeHTML(tut.glyph)}</span>
              <span class="difficulty-badge">${escapeHTML(tut.difficulty)}</span>
            </div>
            <span class="tutorial-code-hint">${escapeHTML(tut.hint)}</span>
            <svg class="tutorial-banner-art" width="130" height="130" viewBox="0 0 120 120" fill="none" aria-hidden="true">
              <circle cx="60" cy="60" r="46" stroke="#FFFFFF" stroke-width="10" stroke-dasharray="14 10" />
              <circle cx="60" cy="60" r="24" stroke="#EDE9FE" stroke-width="6" />
            </svg>
          </div>
          <div class="tutorial-body">
            <h3>${escapeHTML(tut.title)}</h3>
            <p>${escapeHTML(tut.description)}</p>
            <div class="tutorial-meta-row">
              <span>${completed}/${total} lessons &middot; ${escapeHTML(tut.duration)}</span>
              <strong>${percent}%</strong>
            </div>
            <div class="progress-track" role="progressbar" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHTML(tut.title)} progress">
              <div class="progress-fill" data-width="${percent}%" style="width: ${percent}%;"></div>
            </div>
            <button type="button" class="btn btn-primary btn-sm btn-full" data-open-tutorial="${tut.id}">
              <span>${ctaLabel}</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>
        </article>`;
    }).join('');
  };

  const renderPapers = () => {
    const filtered = QUESTION_PAPERS.filter((paper) => {
      const matchSem = state.paperSemester === 'All' || paper.semester === state.paperSemester;
      const matchYr = state.paperYear === 'All' || paper.year === state.paperYear;
      return matchSem && matchYr;
    });

    if (filtered.length === 0) {
      el.papersList.innerHTML = '';
      el.papersEmptyState.classList.remove('hidden');
      return;
    }

    el.papersEmptyState.classList.add('hidden');
    el.papersList.innerHTML = filtered
      .map(
        (paper) => `
      <div class="paper-row">
        <div class="paper-info">
          <span class="pdf-icon" aria-hidden="true">PDF</span>
          <div>
            <div class="paper-title">${escapeHTML(paper.title)}</div>
            <div class="paper-code">${escapeHTML(paper.code)} &middot; ${escapeHTML(paper.size)} &middot; ${paper.marks} Marks</div>
          </div>
        </div>
        <div class="paper-cell">
          <span class="paper-label-mobile">Semester:</span>
          ${escapeHTML(paper.semester)}
        </div>
        <div class="paper-cell">
          <span class="paper-label-mobile">Year:</span>
          ${escapeHTML(paper.year)}
        </div>
        <div class="paper-cell">
          <span class="paper-type-pill">${escapeHTML(paper.type)}</span>
        </div>
        <div class="paper-actions">
          <button type="button" class="btn btn-ghost btn-sm" data-preview-paper="${paper.id}">Preview</button>
          <button type="button" class="btn btn-primary btn-sm" data-download-paper="${paper.id}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            <span>Download</span>
          </button>
        </div>
      </div>`
      )
      .join('');
  };

  /* ---------- Bookmark Toggle ---------- */
  const toggleBookmark = (resourceId, triggerBtn) => {
    const resource = RESOURCES.find((r) => r.id === resourceId);
    if (!resource) return;

    const wasSaved = state.bookmarks.has(resourceId);
    if (wasSaved) {
      state.bookmarks.delete(resourceId);
      showToast(`Removed "${resource.title}" from bookmarks`);
    } else {
      state.bookmarks.add(resourceId);
      showToast(`Saved "${resource.title}" to bookmarks`);
    }

    persistBookmarks();
    renderResources();
    renderBookmarks();

    if (triggerBtn) {
      const refreshed = document.querySelector(`[data-bookmark-toggle="${resourceId}"]`);
      if (refreshed) {
        refreshed.classList.add('pop');
        setTimeout(() => refreshed.classList.remove('pop'), 350);
      }
    }
  };

  /* ---------- Modals ---------- */
  const openModal = (overlay) => {
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = (overlay) => {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    if (!el.resourceModal.classList.contains('open') && !el.tutorialModal.classList.contains('open')) {
      document.body.style.overflow = '';
    }
  };

  const openResourceModal = (resourceId) => {
    const res = RESOURCES.find((r) => r.id === resourceId);
    if (!res) return;
    const isSaved = state.bookmarks.has(res.id);

    el.resourceModalContent.innerHTML = `
      <div class="modal-hero-strip" style="--modal-bg: ${res.thumbBg};">
        <div class="modal-meta-pills">
          <span class="type-badge ${res.badgeClass}">${escapeHTML(res.type)}</span>
          <span class="type-badge">${escapeHTML(res.subject)}</span>
          <span class="type-badge">${escapeHTML(res.duration)}</span>
        </div>
        <h3 id="resourceModalTitle">${escapeHTML(res.title)}</h3>
        <p>${escapeHTML(res.description)}</p>
      </div>
      <div class="modal-inner">
        <div class="modal-section-label">Key Topics Covered</div>
        <ul class="modal-list">
          ${res.highlights.map((item) => `<li>${escapeHTML(item)}</li>`).join('')}
        </ul>

        <div class="modal-section-label">Quick Study Preview</div>
        <div class="modal-preview-box">${escapeHTML(res.preview)}</div>

        <div class="modal-actions">
          <button type="button" class="btn btn-primary" id="modalDownloadSummary" data-res-id="${res.id}">
            Download Study Summary
          </button>
          <button type="button" class="btn btn-secondary" id="modalBookmarkBtn" data-res-id="${res.id}">
            ${bookmarkSVG(isSaved)}
            <span>${isSaved ? 'Bookmarked' : 'Save to Bookmarks'}</span>
          </button>
        </div>
      </div>
    `;

    openModal(el.resourceModal);

    document.getElementById('modalBookmarkBtn').addEventListener('click', (e) => {
      toggleBookmark(res.id);
      const savedNow = state.bookmarks.has(res.id);
      e.currentTarget.innerHTML = `${bookmarkSVG(savedNow)}<span>${savedNow ? 'Bookmarked' : 'Save to Bookmarks'}</span>`;
    });

    document.getElementById('modalDownloadSummary').addEventListener('click', () => {
      const content = [
        `LearnSpace — Study Resource Summary`,
        `===================================`,
        `Title: ${res.title}`,
        `Subject: ${res.subject}`,
        `Type: ${res.type} | Duration: ${res.duration}`,
        ``,
        `Overview:`,
        res.description,
        ``,
        `Key Topics Covered:`,
        ...res.highlights.map((h, i) => `${i + 1}. ${h}`),
        ``,
        `Quick Concept Note:`,
        res.preview,
        ``,
        `Downloaded from LearnSpace Online Learning Resource Hub.`
      ].join('\n');

      triggerTextDownload(`${res.id}-summary.txt`, content);
      showToast(`Downloaded summary for "${res.title}"`);
    });
  };

  const openPaperPreviewModal = (paperId) => {
    const paper = QUESTION_PAPERS.find((p) => p.id === paperId);
    if (!paper) return;

    el.resourceModalContent.innerHTML = `
      <div class="modal-hero-strip dark" style="--modal-bg: linear-gradient(135deg, #172554 0%, #312e81 100%);">
        <div class="modal-meta-pills">
          <span class="difficulty-badge">${escapeHTML(paper.code)}</span>
          <span class="difficulty-badge">${escapeHTML(paper.semester)}</span>
          <span class="difficulty-badge">${escapeHTML(paper.year)}</span>
          <span class="difficulty-badge">${escapeHTML(paper.type)}</span>
        </div>
        <h3 id="resourceModalTitle">${escapeHTML(paper.title)}</h3>
        <p>Maximum Marks: ${paper.marks} &middot; Duration: 3 Hours &middot; Sample Practice Sheet</p>
      </div>
      <div class="modal-inner">
        <div class="modal-section-label">Sample Questions Preview</div>
        <div class="modal-preview-box">
          ${paper.sampleQuestions.map((q) => `<p style="margin-bottom: 10px;">${escapeHTML(q)}</p>`).join('')}
        </div>
        <div class="modal-actions">
          <button type="button" class="btn btn-primary" id="modalPaperDownloadBtn">Download Question Paper</button>
          <button type="button" class="btn btn-secondary" id="modalPaperCloseBtn">Close Preview</button>
        </div>
      </div>
    `;

    openModal(el.resourceModal);

    document.getElementById('modalPaperDownloadBtn').addEventListener('click', () => downloadPaper(paper.id));
    document.getElementById('modalPaperCloseBtn').addEventListener('click', () => closeModal(el.resourceModal));
  };

  const openTutorialModal = (tutId) => {
    const tut = TUTORIALS.find((t) => t.id === tutId);
    if (!tut) return;

    const { completed, total, percent } = getTutorialProgress(tut);

    el.tutorialModalContent.innerHTML = `
      <div class="modal-hero-strip dark" style="--modal-bg: ${tut.bg};">
        <div class="modal-meta-pills">
          <span class="difficulty-badge">${escapeHTML(tut.difficulty)}</span>
          <span class="difficulty-badge">${escapeHTML(tut.duration)}</span>
          <span class="difficulty-badge" id="tutModalPercent">${percent}% Completed</span>
        </div>
        <h3 id="tutorialModalTitle">${escapeHTML(tut.title)} Tutorial Track</h3>
        <p>${escapeHTML(tut.description)}</p>
      </div>
      <div class="modal-inner">
        <div class="modal-section-label">Starter Code Example</div>
        <div class="code-window">
          <div class="code-window-head">
            <span>${escapeHTML(tut.codeFile)}</span>
            <button type="button" class="copy-code-btn" id="copyCodeBtn">Copy code</button>
          </div>
          <pre><code>${escapeHTML(tut.code)}</code></pre>
        </div>

        <div class="tutorial-meta-row">
          <span class="modal-section-label" style="margin-bottom:0;">Track Lessons Checklist</span>
          <span id="tutModalCount">${completed} of ${total} completed</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" id="tutModalBar" style="width: ${percent}%;"></div>
        </div>

        <div class="lesson-list">
          ${tut.lessons
            .map((lesson) => {
              const checked = Boolean(state.progress[lesson.id]);
              return `
              <label class="lesson-item ${checked ? 'completed' : ''}">
                <div class="lesson-item-left">
                  <input type="checkbox" class="lesson-checkbox" data-lesson-id="${lesson.id}" ${checked ? 'checked' : ''} />
                  <span class="lesson-title">${escapeHTML(lesson.title)}</span>
                </div>
                <span class="lesson-duration">${escapeHTML(lesson.duration)}</span>
              </label>`;
            })
            .join('')}
        </div>

        <div class="modal-actions">
          <button type="button" class="btn btn-primary" id="completeAllBtn">Mark All Complete</button>
          <button type="button" class="btn btn-secondary" id="doneTutBtn">Done</button>
        </div>
      </div>
    `;

    openModal(el.tutorialModal);

    const syncTutorialModalProgress = () => {
      const updated = getTutorialProgress(tut);
      document.getElementById('tutModalPercent').textContent = `${updated.percent}% Completed`;
      document.getElementById('tutModalCount').textContent = `${updated.completed} of ${updated.total} completed`;
      document.getElementById('tutModalBar').style.width = `${updated.percent}%`;
      persistProgress();
      renderTutorials();
    };

    document.getElementById('copyCodeBtn').addEventListener('click', (e) => {
      const btn = e.currentTarget;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(tut.code).then(
          () => {
            btn.textContent = 'Copied!';
            showToast(`Copied ${tut.codeFile} to clipboard`);
            setTimeout(() => (btn.textContent = 'Copy code'), 1800);
          },
          () => showToast('Copy not supported in this browser context')
        );
      } else {
        showToast('Copy not supported in this browser context');
      }
    });

    el.tutorialModalContent.querySelectorAll('.lesson-checkbox').forEach((checkbox) => {
      checkbox.addEventListener('change', (e) => {
        const lid = e.currentTarget.dataset.lessonId;
        state.progress[lid] = e.currentTarget.checked;
        e.currentTarget.closest('.lesson-item').classList.toggle('completed', e.currentTarget.checked);
        syncTutorialModalProgress();
      });
    });

    document.getElementById('completeAllBtn').addEventListener('click', () => {
      tut.lessons.forEach((l) => (state.progress[l.id] = true));
      el.tutorialModalContent.querySelectorAll('.lesson-checkbox').forEach((cb) => {
        cb.checked = true;
        cb.closest('.lesson-item').classList.add('completed');
      });
      syncTutorialModalProgress();
      showToast(`Completed all lessons in ${tut.title}!`);
    });

    document.getElementById('doneTutBtn').addEventListener('click', () => closeModal(el.tutorialModal));
  };

  /* ---------- File Downloads ---------- */
  const triggerTextDownload = (filename, content) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const downloadPaper = (paperId) => {
    const paper = QUESTION_PAPERS.find((p) => p.id === paperId);
    if (!paper) return;

    const text = [
      `LEARNSPACE QUESTION PAPER ARCHIVE`,
      `=================================`,
      `Subject: ${paper.title} (${paper.code})`,
      `Semester: ${paper.semester}`,
      `Academic Year: ${paper.year}`,
      `Exam Type: ${paper.type}`,
      `Maximum Marks: ${paper.marks}`,
      `Duration: 3 Hours`,
      ``,
      `Instructions:`,
      `- Answer all questions cleanly with diagrams wherever necessary.`,
      `- This is a curated sample practice paper for student preparation.`,
      ``,
      `QUESTIONS:`,
      ...paper.sampleQuestions,
      ``,
      `-- End of Paper | LearnSpace Academic Hub --`
    ].join('\n');

    const safeName = `${paper.code}-${paper.year.replace(/[^\w-]/g, '-')}.txt`;
    triggerTextDownload(safeName, text);
    showToast(`Downloading ${paper.code} — ${paper.title}`);
  };

  /* ---------- Filter Helpers ---------- */
  const syncFilterUI = () => {
    el.resourceSearchInput.value = state.query;
    el.subjectFilterSelect.value = state.subject;
    el.categoryFilterPills.querySelectorAll('.filter-pill').forEach((pill) => {
      const isActive = pill.dataset.category === state.category;
      pill.classList.toggle('active', isActive);
      pill.setAttribute('aria-selected', String(isActive));
    });
    renderResources();
  };

  const resetResourceFilters = () => {
    state.category = 'All';
    state.subject = 'All';
    state.query = '';
    el.heroSearchInput.value = '';
    syncFilterUI();
    showToast('Resource filters reset');
  };

  /* ---------- Hero Live Quick Search ---------- */
  const updateHeroQuickResults = () => {
    const q = el.heroSearchInput.value.trim().toLowerCase();
    if (!q) {
      el.heroQuickResults.classList.remove('show');
      el.heroQuickResults.innerHTML = '';
      return;
    }

    const matches = RESOURCES.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.subject.toLowerCase().includes(q) ||
        r.type.toLowerCase().includes(q)
    ).slice(0, 5);

    if (matches.length === 0) {
      el.heroQuickResults.innerHTML = `<div class="quick-result-item" style="cursor:default;"><div><span class="quick-result-title">No instant matches for "${escapeHTML(q)}"</span><span class="quick-result-meta">Press Enter to filter the full library</span></div></div>`;
      el.heroQuickResults.classList.add('show');
      return;
    }

    el.heroQuickResults.innerHTML = matches
      .map(
        (m) => `
      <button type="button" class="quick-result-item" data-quick-open="${m.id}">
        <div>
          <span class="quick-result-title">${escapeHTML(m.title)}</span>
          <span class="quick-result-meta">${escapeHTML(m.subject)} &middot; ${escapeHTML(m.duration)}</span>
        </div>
        <span class="quick-result-type">${escapeHTML(m.type)}</span>
      </button>`
      )
      .join('');
    el.heroQuickResults.classList.add('show');
  };

  /* ---------- Animated Hero Counters ---------- */
  const animateCounters = () => {
    const counters = document.querySelectorAll('.counter');
    counters.forEach((counter) => {
      const target = Number(counter.dataset.target || 0);
      const duration = 1100;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.floor(eased * target);
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          counter.textContent = String(target);
        }
      };

      requestAnimationFrame(step);
    });
  };

  /* ---------- Contact Form Validation ---------- */
  const setFieldError = (inputEl, errorId, message) => {
    const group = inputEl.closest('.form-group');
    const errEl = document.getElementById(errorId);
    if (message) {
      group.classList.add('has-error');
      errEl.textContent = message;
      return false;
    }
    group.classList.remove('has-error');
    errEl.textContent = '';
    return true;
  };

  const validateContactField = (field) => {
    const val = field.value.trim();
    if (field === el.contactName) {
      if (!val) return setFieldError(field, 'nameError', 'Please enter your full name.');
      if (val.length < 2) return setFieldError(field, 'nameError', 'Name must be at least 2 characters.');
      return setFieldError(field, 'nameError', '');
    }
    if (field === el.contactEmail) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!val) return setFieldError(field, 'emailError', 'Please enter your email address.');
      if (!emailRegex.test(val)) return setFieldError(field, 'emailError', 'Please enter a valid email address.');
      return setFieldError(field, 'emailError', '');
    }
    if (field === el.contactSubject) {
      if (!val) return setFieldError(field, 'subjectError', 'Please add a subject for your message.');
      if (val.length < 3) return setFieldError(field, 'subjectError', 'Subject must be at least 3 characters.');
      return setFieldError(field, 'subjectError', '');
    }
    if (field === el.contactMessage) {
      if (!val) return setFieldError(field, 'messageError', 'Please write a brief message.');
      if (val.length < 12) return setFieldError(field, 'messageError', 'Message should be at least 12 characters.');
      return setFieldError(field, 'messageError', '');
    }
    return true;
  };

  /* ---------- Event Wiring ---------- */
  const initEvents = () => {
    // Scroll Progress, Navbar Shadow & Back-to-Top
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      el.scrollProgress.style.width = `${pct}%`;
      el.navbar.classList.toggle('scrolled', scrollTop > 16);
      el.backToTopBtn.classList.toggle('show', scrollTop > 500);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Back to top
    el.backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Mobile Menu
    const setMobileOpen = (open) => {
      el.mobileMenuBtn.classList.toggle('open', open);
      el.mobileMenuBtn.setAttribute('aria-expanded', String(open));
      el.mobileDrawer.classList.toggle('open', open);
      el.mobileDrawer.setAttribute('aria-hidden', String(!open));
    };

    el.mobileMenuBtn.addEventListener('click', () => {
      setMobileOpen(!el.mobileDrawer.classList.contains('open'));
    });

    el.mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileOpen(false));
    });

    // Hero Search
    el.heroSearchInput.addEventListener('input', updateHeroQuickResults);
    el.heroSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      state.query = el.heroSearchInput.value.trim();
      state.category = 'All';
      state.subject = 'All';
      el.heroQuickResults.classList.remove('show');
      syncFilterUI();
      document.getElementById('resources').scrollIntoView({ behavior: 'smooth' });
    });

    el.heroQuickResults.addEventListener('click', (e) => {
      const item = e.target.closest('[data-quick-open]');
      if (!item) return;
      el.heroQuickResults.classList.remove('show');
      openResourceModal(item.dataset.quickOpen);
    });

    // Close hero quick results on outside click
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.hero-search-wrapper')) {
        el.heroQuickResults.classList.remove('show');
      }
    });

    // Keyboard Shortcuts ("/" to search, "Escape" to close modals/menu)
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
        e.preventDefault();
        el.heroSearchInput.focus();
      }
      if (e.key === 'Escape') {
        closeModal(el.resourceModal);
        closeModal(el.tutorialModal);
        setMobileOpen(false);
        el.heroQuickResults.classList.remove('show');
      }
    });

    // Subject Explore -> Jump & Filter Resources
    el.subjectsGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-subject-explore]');
      if (!btn) return;
      state.subject = btn.dataset.subjectExplore;
      state.category = 'All';
      state.query = '';
      syncFilterUI();
      document.getElementById('resources').scrollIntoView({ behavior: 'smooth' });
      showToast(`Filtered resources for ${state.subject}`);
    });

    // Footer Quick Category Links
    document.querySelectorAll('[data-footer-cat]').forEach((link) => {
      link.addEventListener('click', () => {
        state.category = link.dataset.footerCat;
        state.subject = 'All';
        syncFilterUI();
      });
    });

    // Resource Search & Filters
    el.resourceSearchInput.addEventListener('input', (e) => {
      state.query = e.target.value;
      renderResources();
    });

    el.subjectFilterSelect.addEventListener('change', (e) => {
      state.subject = e.target.value;
      renderResources();
    });

    el.categoryFilterPills.addEventListener('click', (e) => {
      const pill = e.target.closest('.filter-pill');
      if (!pill) return;
      state.category = pill.dataset.category;
      syncFilterUI();
    });

    el.resetFiltersBtn.addEventListener('click', resetResourceFilters);
    el.emptyResetBtn.addEventListener('click', resetResourceFilters);

    // Delegated clicks for Resource cards & Bookmarks grid
    const handleResourceGridClick = (e) => {
      const bookmarkBtn = e.target.closest('[data-bookmark-toggle]');
      if (bookmarkBtn) {
        toggleBookmark(bookmarkBtn.dataset.bookmarkToggle, bookmarkBtn);
        return;
      }
      const viewBtn = e.target.closest('[data-view-resource]');
      if (viewBtn) {
        openResourceModal(viewBtn.dataset.viewResource);
      }
    };

    el.resourcesGrid.addEventListener('click', handleResourceGridClick);
    el.bookmarksGrid.addEventListener('click', handleResourceGridClick);

    // Clear all bookmarks
    el.clearBookmarksBtn.addEventListener('click', () => {
      if (state.bookmarks.size === 0) return;
      state.bookmarks.clear();
      persistBookmarks();
      renderResources();
      renderBookmarks();
      showToast('Cleared all saved bookmarks');
    });

    // Tutorials Grid Click
    el.tutorialsGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-open-tutorial]');
      if (!btn) return;
      openTutorialModal(btn.dataset.openTutorial);
    });

    // Question Paper Filters & Actions
    el.paperSemesterFilter.addEventListener('change', (e) => {
      state.paperSemester = e.target.value;
      renderPapers();
    });

    el.paperYearFilter.addEventListener('change', (e) => {
      state.paperYear = e.target.value;
      renderPapers();
    });

    el.papersList.addEventListener('click', (e) => {
      const previewBtn = e.target.closest('[data-preview-paper]');
      if (previewBtn) {
        openPaperPreviewModal(previewBtn.dataset.previewPaper);
        return;
      }
      const downloadBtn = e.target.closest('[data-download-paper]');
      if (downloadBtn) {
        downloadPaper(downloadBtn.dataset.downloadPaper);
      }
    });

    // Modal Close Controls
    el.closeResourceModal.addEventListener('click', () => closeModal(el.resourceModal));
    el.closeTutorialModal.addEventListener('click', () => closeModal(el.tutorialModal));
    [el.resourceModal, el.tutorialModal].forEach((overlay) => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal(overlay);
      });
    });

    // Contact Form Real-Time Validation & Submission
    const formFields = [el.contactName, el.contactEmail, el.contactSubject, el.contactMessage];
    formFields.forEach((field) => {
      field.addEventListener('blur', () => validateContactField(field));
      field.addEventListener('input', () => {
        if (field.closest('.form-group').classList.contains('has-error')) {
          validateContactField(field);
        }
      });
    });

    el.contactMessage.addEventListener('input', () => {
      el.messageCharCount.textContent = `${el.contactMessage.value.length} / 500`;
    });

    el.contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const allValid = formFields.map(validateContactField).every(Boolean);
      if (!allValid) {
        showToast('Please fix the highlighted fields before submitting');
        const firstInvalid = el.contactForm.querySelector('.has-error input, .has-error textarea');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const senderName = el.contactName.value.trim();
      const senderEmail = el.contactEmail.value.trim();
      el.contactSuccessText.textContent = `Thanks, ${senderName}! We received your message and will reply to ${senderEmail} within 24 hours.`;
      el.contactForm.classList.add('hidden');
      el.contactSuccess.classList.remove('hidden');
      showToast('Message sent successfully!');
    });

    el.sendAnotherBtn.addEventListener('click', () => {
      el.contactForm.reset();
      el.messageCharCount.textContent = '0 / 500';
      formFields.forEach((f) => f.closest('.form-group').classList.remove('has-error'));
      el.contactSuccess.classList.add('hidden');
      el.contactForm.classList.remove('hidden');
      el.contactName.focus();
    });
  };

  /* ---------- Intersection Observers (Scroll Reveal & Nav Spy) ---------- */
  const initObservers = () => {
    // Reveal animation
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      revealEls.forEach((node) => revealObserver.observe(node));

      // Active navigation scroll-spy
      const sections = document.querySelectorAll('main section[id]');
      const desktopLinks = document.querySelectorAll('.nav-links .nav-link');
      const mobileLinks = document.querySelectorAll('.mobile-drawer .mobile-link');

      const setActiveLink = (id) => {
        [...desktopLinks, ...mobileLinks].forEach((link) => {
          const matches = link.getAttribute('href') === `#${id}`;
          link.classList.toggle('active', matches);
        });
      };

      const spyObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveLink(entry.target.id);
            }
          });
        },
        { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
      );

      sections.forEach((sec) => spyObserver.observe(sec));
    } else {
      revealEls.forEach((node) => node.classList.add('is-visible'));
    }
  };

  /* ---------- Boot ---------- */
  const init = () => {
    renderSubjects();
    renderResources();
    renderTutorials();
    renderPapers();
    renderBookmarks();
    initEvents();
    initObservers();
    animateCounters();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
