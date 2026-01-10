export interface Topic {
  id: string
  title: string
  description: string
  category: string
  videos?: string
  playlistLink?: string
}

export const categoryLinks: { [key: string]: string } = {
  'Section 1: Python Fundamentals': 'https://www.youtube.com/playlist?list=PLKnIA16_Rmvb1RYR-iTA_hzckhdONtSW4',
  'Section 3: Version Control (Git)': 'https://www.youtube.com/watch?v=q8EevlEpQ2A'
}

export const roadmapData: Topic[] = [
  // Section 1: Python Fundamentals
  {
    id: 'python-basics-foundations',
    title: 'Python Basics & Foundations',
    description: 'Print function, comments, data types, variables, keywords, user input, type conversion, and literals',
    category: 'Section 1: Python Fundamentals',
    videos: '1-8'
  },
  {
    id: 'python-operators-control',
    title: 'Operators & Control Flow',
    description: 'Operators, if-else statements, and indentation in Python',
    category: 'Section 1: Python Fundamentals',
    videos: '9-11'
  },
  {
    id: 'python-loops-flow',
    title: 'Loops & Flow Control',
    description: 'While loop, for loop, guessing game, nested loops, break, continue, pass',
    category: 'Section 1: Python Fundamentals',
    videos: '12-16'
  },
  {
    id: 'python-functions-modules',
    title: 'Functions & Modules',
    description: 'Built-in functions, modules, functions end-to-end, recursion, lambda, map, filter, reduce',
    category: 'Section 1: Python Fundamentals',
    videos: '17-18, 29-31'
  },
  {
    id: 'python-strings',
    title: 'Strings (In-depth)',
    description: 'Strings basics, indexing, slicing, editing, deleting, operations, and string functions',
    category: 'Section 1: Python Fundamentals',
    videos: '19-23'
  },
  {
    id: 'python-data-structures',
    title: 'Data Structures',
    description: 'Lists, tuples, sets, and dictionaries - store and manage data efficiently',
    category: 'Section 1: Python Fundamentals',
    videos: '24-27'
  },
  {
    id: 'python-internals-advanced',
    title: 'Python Internals & Advanced Concepts',
    description: 'Mutability, garbage collection, iterators, and generators',
    category: 'Section 1: Python Fundamentals',
    videos: '28, 35-36'
  },
  {
    id: 'python-problem-solving',
    title: 'Problem Solving & Practice',
    description: 'Threading, multiprocessing, and concurrency basics',
    category: 'Section 1: Python Fundamentals',
    videos: '34'
  },

  // Section 2: Data Science Libraries
  {
    id: 'numpy-library',
    title: 'NumPy',
    description: 'Numerical computing with arrays, mathematical operations, and linear algebra',
    category: 'Section 2: Data Science Libraries',
    playlistLink: 'https://www.youtube.com/playlist?list=PLjVLYmrlmjGfgBKkIFBkMNGG7qyRfo00W'
  },
  {
    id: 'pandas-library',
    title: 'Pandas',
    description: 'Data manipulation and analysis with DataFrames, series, and data processing',
    category: 'Section 2: Data Science Libraries',
    playlistLink: 'https://www.youtube.com/playlist?list=PLjVLYmrlmjGdEE2jFpL71LsVH5QjDP5s4'
  },
  {
    id: 'matplotlib-library',
    title: 'Matplotlib',
    description: 'Data visualization, plotting, charts, and graphs for data analysis',
    category: 'Section 2: Data Science Libraries',
    playlistLink: 'https://www.youtube.com/playlist?list=PLjVLYmrlmjGcC0B_FP3bkJ-JIPkV5GuZR'
  }
]

export const categories = [
  'Section 1: Python Fundamentals',
  'Section 2: Data Science Libraries',
  'Section 3: Version Control (Git)',
  'Coming Soon'
]