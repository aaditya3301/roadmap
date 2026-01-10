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
    id: 'python-variables-datatypes',
    title: 'Variables and Data Types',
    description: 'Understanding Python variables, integers, floats, strings, booleans, and type conversion',
    category: 'Section 1: Python Fundamentals',
    videos: '1-8'
  },
  {
    id: 'python-loops-conditionals',
    title: 'Loops and Conditional Statements',
    description: 'For loops, while loops, if/elif/else statements, and control flow',
    category: 'Section 1: Python Fundamentals',
    videos: '9-16'
  },
  {
    id: 'python-functions-scope',
    title: 'Functions and Scope',
    description: 'Defining functions, parameters, return values, local vs global scope',
    category: 'Section 1: Python Fundamentals',
    videos: '17-18'
  },
  {
    id: 'python-data-structures',
    title: 'Data Structures',
    description: 'Arrays, lists, tuples, sets, stacks, queues, and dictionaries',
    category: 'Section 1: Python Fundamentals',
    videos: '24-27'
  },
  {
    id: 'python-generators',
    title: 'Generator Expressions',
    description: 'Creating and using generator expressions for memory-efficient iteration',
    category: 'Section 1: Python Fundamentals',
    videos: '35-36'
  },
  {
    id: 'python-functional-programming',
    title: 'Functional Programming',
    description: 'Lambda functions, map, reduce, filter, and functional programming concepts',
    category: 'Section 1: Python Fundamentals',
    videos: '29-31'
  },
  {
    id: 'python-modules-packages',
    title: 'Modules and Packages',
    description: 'Creating modules, managing packages with pip/pipenv, virtual environments',
    category: 'Section 1: Python Fundamentals',
    videos: '17-18'
  },
  {
    id: 'python-standard-library',
    title: 'Python Standard Library',
    description: 'Working with paths, files, directories, CSV/JSON, date/time, random values',
    category: 'Section 1: Python Fundamentals',
    videos: '19-23'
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