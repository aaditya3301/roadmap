export interface Topic {
  id: string
  title: string
  description: string
  category: string
}

export const roadmapData: Topic[] = [
  // Section 1: Python Fundamentals
  {
    id: 'python-variables-datatypes',
    title: 'Variables and Data Types',
    description: 'Understanding Python variables, integers, floats, strings, booleans, and type conversion',
    category: 'Section 1: Python Fundamentals'
  },
  {
    id: 'python-loops-conditionals',
    title: 'Loops and Conditional Statements',
    description: 'For loops, while loops, if/elif/else statements, and control flow',
    category: 'Section 1: Python Fundamentals'
  },
  {
    id: 'python-functions-scope',
    title: 'Functions and Scope',
    description: 'Defining functions, parameters, return values, local vs global scope',
    category: 'Section 1: Python Fundamentals'
  },
  {
    id: 'python-data-structures',
    title: 'Data Structures',
    description: 'Arrays, lists, tuples, sets, stacks, queues, and dictionaries',
    category: 'Section 1: Python Fundamentals'
  },
  {
    id: 'python-comprehensions',
    title: 'Comprehensions',
    description: 'List comprehensions, dictionary comprehensions, and set comprehensions',
    category: 'Section 1: Python Fundamentals'
  },
  {
    id: 'python-generators',
    title: 'Generator Expressions',
    description: 'Creating and using generator expressions for memory-efficient iteration',
    category: 'Section 1: Python Fundamentals'
  },
  {
    id: 'python-exception-handling',
    title: 'Exception Handling',
    description: 'Try/except blocks, raising exceptions, and error handling best practices',
    category: 'Section 1: Python Fundamentals'
  },
  {
    id: 'python-functional-programming',
    title: 'Functional Programming',
    description: 'Lambda functions, map, reduce, filter, and functional programming concepts',
    category: 'Section 1: Python Fundamentals'
  },
  {
    id: 'python-oop',
    title: 'Object-Oriented Programming',
    description: 'Classes, objects, inheritance, polymorphism, and OOP principles',
    category: 'Section 1: Python Fundamentals'
  },
  {
    id: 'python-modules-packages',
    title: 'Modules and Packages',
    description: 'Creating modules, managing packages with pip/pipenv, virtual environments',
    category: 'Section 1: Python Fundamentals'
  },
  {
    id: 'python-standard-library',
    title: 'Python Standard Library',
    description: 'Working with paths, files, directories, CSV/JSON, date/time, random values',
    category: 'Section 1: Python Fundamentals'
  },
  {
    id: 'python-data-science-libraries',
    title: 'Data Science Libraries Introduction',
    description: 'Familiarity with NumPy, Pandas, and Matplotlib basics',
    category: 'Section 1: Python Fundamentals'
  },

  // Section 2: Version Control (Git)
  {
    id: 'git-setup-config',
    title: 'Git Setup and Configuration',
    description: 'Git init, clone, config - setting up Git for your projects',
    category: 'Section 2: Version Control (Git)'
  },
  {
    id: 'git-staging',
    title: 'Git Staging',
    description: 'Status, add, rm, mv, commit, reset - managing your working directory',
    category: 'Section 2: Version Control (Git)'
  },
  {
    id: 'git-inspect-compare',
    title: 'Inspect and Compare',
    description: 'Log, diff, show - examining your project history and changes',
    category: 'Section 2: Version Control (Git)'
  },
  {
    id: 'git-branching',
    title: 'Git Branching',
    description: 'Branch, checkout, merge - managing parallel development workflows',
    category: 'Section 2: Version Control (Git)'
  },
  {
    id: 'git-remote-repositories',
    title: 'Remote Repositories',
    description: 'Remote, fetch, pull, push - collaborating with remote repositories',
    category: 'Section 2: Version Control (Git)'
  },
  {
    id: 'git-temporary-commits',
    title: 'Temporary Commits',
    description: 'Git stash - temporarily storing changes without committing',
    category: 'Section 2: Version Control (Git)'
  },
  {
    id: 'github-collaboration',
    title: 'GitHub Collaboration',
    description: 'Fork, pull requests, code reviews - collaborating on GitHub',
    category: 'Section 2: Version Control (Git)'
  }
]

export const categories = [
  'Section 1: Python Fundamentals',
  'Section 2: Version Control (Git)',
  'Coming Soon'
]