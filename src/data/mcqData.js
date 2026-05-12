export const mcqData = {
  python: {
    easy: [
      { q: "What is the output of print(2 ** 3)?", o: ["6", "8", "9", "12"], a: "8", e: "2 ** 3 is 2 raised to the power of 3." },
      { q: "Which keyword is used for functions?", o: ["func", "def", "define", "function"], a: "def", e: "Python uses 'def' to define functions." },
      { q: "What is the output of print(len('ABC'))?", o: ["2", "3", "4", "Error"], a: "3", e: "len() returns the number of characters in a string." },
      { q: "How do you start a comment in Python?", o: ["//", "/*", "#", "--"], a: "#", e: "# is used for single-line comments." },
      { q: "Which data type is 'True'?", o: ["int", "string", "bool", "float"], a: "bool", e: "True and False are boolean values." }
    ],
    medium: [
      { q: "What is the result of 10 // 3?", o: ["3.33", "3", "4", "3.0"], a: "3", e: "Floor division returns the integer part." },
      { q: "What does 'self' refer to in a class?", o: ["The class itself", "The parent class", "The instance of the class", "Global scope"], a: "The instance of the class", e: "self represents the specific object instance." },
      { q: "Which method adds an element to the end of a list?", o: ["add()", "push()", "append()", "insert()"], a: "append()", e: "append() adds a single element to the end." }
    ],
    hard: [
      { q: "What is a decorator?", o: ["A class method", "A function modifier", "A variable type", "A loop type"], a: "A function modifier", e: "Decorators wrap functions to modify behavior." },
      { q: "What is __init__ in Python?", o: ["A constructor", "A destructor", "A loop", "A module"], a: "A constructor", e: "__init__ initializes new objects." }
    ]
  },
  javascript: {
    easy: [
      { q: "Which keyword is for constants?", o: ["var", "let", "const", "fixed"], a: "const", e: "const declares variables that cannot be reassigned." },
      { q: "What is 2 + '2' in JS?", o: ["4", "22", "NaN", "Error"], a: "22", e: "Numbers are coerced to strings during addition with strings." },
      { q: "How to write an arrow function?", o: ["=>", "->", "=>{}", "function=>"], a: "=>", e: "Arrow functions use the => syntax." },
      { q: "What is the value of 'null' type?", o: ["object", "null", "undefined", "number"], a: "object", e: "Historically, typeof null is 'object' in JS." },
      { q: "Which operator checks equality and type?", o: ["==", "===", "=", "!="], a: "===", e: "=== is the strict equality operator." }
    ],
    medium: [
      { q: "What is the Event Loop?", o: ["A way to loop arrays", "A concurrency model", "A math function", "A debugger"], a: "A concurrency model", e: "The Event Loop handles asynchronous callbacks." },
      { q: "What does 'this' refer to in a global arrow function?", o: ["The function", "The window object", "null", "undefined"], a: "The window object", e: "In non-strict mode, it's the global object." }
    ],
    hard: [
      { q: "What is a closure?", o: ["A function with access to its outer scope", "A way to close browser", "A private variable", "A callback"], a: "A function with access to its outer scope", e: "Closures allow access to outer variables after a function returns." }
    ]
  },
  java: {
    easy: [{ q: "Which keyword is used for a class?", o: ["struct", "class", "obj", "type"], a: "class", e: "Java uses 'class' keyword." }],
    medium: [{ q: "What is inheritance?", o: ["Copying code", "Creating subclasses", "Loops", "Private data"], a: "Creating subclasses", e: "Inheritance allows one class to derive from another." }],
    hard: [{ q: "What is JVM?", o: ["Java Variable Manager", "Java Virtual Machine", "Just Variable Machine", "None"], a: "Java Virtual Machine", e: "JVM executes Java bytecode." }]
  }
};

export const flashcardData = {
  python: [
    { q: "What is PEP 8?", a: "The official style guide for Python code." },
    { q: "What is a decorator?", a: "A function that modifies the behavior of another function." },
    { q: "What is slicing?", a: "A way to extract a portion of a sequence." },
    { q: "What is a list comprehension?", a: "A concise way to create lists." },
    { q: "What is __init__?", a: "The constructor method for a class." },
    { q: "What is a lambda?", a: "An anonymous one-line function." },
    { q: "What is a generator?", a: "A function that yields values one by one." },
    { q: "What is a tuple?", a: "An immutable sequence of elements." },
    { q: "What is docstring?", a: "A string used to document a module or function." },
    { q: "What is pickling?", a: "Serializing a Python object into a byte stream." }
  ],
  javascript: [
    { q: "What is a closure?", a: "A function paired with its lexical environment." },
    { q: "What is 'Hoisting'?", a: "Moving declarations to the top of the scope." },
    { q: "What is the DOM?", a: "Document Object Model, a tree of web elements." },
    { q: "What is 'this' keyword?", a: "Refers to the object the function belongs to." },
    { q: "What is a Promise?", a: "Represents the eventual completion of an async task." },
    { q: "What is NaN?", a: "Not a Number, result of invalid math." },
    { q: "What is 'use strict'?", a: "Enforces stricter parsing and error handling." },
    { q: "What is local storage?", a: "Browser storage that persists after refresh." },
    { q: "What is a callback?", a: "A function passed as an argument to another." },
    { q: "What is ES6?", a: "A major update to the JS language in 2015." }
  ],
  java: [
    { q: "What is JVM?", a: "Java Virtual Machine that runs bytecode." },
    { q: "What is JRE?", a: "Java Runtime Environment." },
    { q: "What is JDK?", a: "Java Development Kit." },
    { q: "What is a class?", a: "A blueprint for creating objects." },
    { q: "What is an object?", a: "An instance of a class." },
    { q: "What is 'static'?", a: "Belongs to the class, not an instance." },
    { q: "What is final?", a: "Keyword to prevent override or reassignment." },
    { q: "What is abstract?", a: "Class that cannot be instantiated." },
    { q: "What is an interface?", a: "A collection of abstract methods." },
    { q: "What is a thread?", a: "A lightweight process within a program." }
  ]
};
