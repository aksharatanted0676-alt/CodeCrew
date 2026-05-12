export const mcqData = {
  python: {
    easy: [
      {
        q: "What is the output of print(2 ** 3)?",
        o: ["6", "8", "9", "12"],
        a: "8",
        e: "2 ** 3 is 2 raised to the power of 3, which is 2 * 2 * 2 = 8."
      },
      {
        q: "Which keyword is used to create a function in Python?",
        o: ["function", "def", "func", "define"],
        a: "def",
        e: "In Python, 'def' is the keyword used to define a function."
      }
    ],
    medium: [
      {
        q: "What is the result of 10 // 3?",
        o: ["3.33", "3", "4", "3.0"],
        a: "3",
        e: "// is the floor division operator, which returns the integer part of the division."
      }
    ],
    hard: [
      {
        q: "What is the output of [i for i in range(5) if i % 2 == 0]?",
        o: ["[0, 1, 2, 3, 4]", "[0, 2, 4]", "[1, 3]", "[2, 4]"],
        a: "[0, 2, 4]",
        e: "This is a list comprehension that filters even numbers from 0 to 4."
      }
    ]
  },
  javascript: {
    easy: [
      {
        q: "Which keyword is used to declare a constant in JS?",
        o: ["var", "let", "const", "constant"],
        a: "const",
        e: "'const' is used to declare variables that cannot be reassigned."
      }
    ],
    medium: [
      {
        q: "What is the result of '5' + 2?",
        o: ["7", "52", "NaN", "undefined"],
        a: "52",
        e: "When adding a string and a number, JS converts the number to a string and concatenates them."
      }
    ],
    hard: [
      {
        q: "What does the 'bind' method do?",
        o: ["Calls a function immediately", "Creates a new function with a fixed 'this'", "Joins two arrays", "Deletes a property"],
        a: "Creates a new function with a fixed 'this'",
        e: ".bind() returns a new function that, when called, has its 'this' keyword set to the provided value."
      }
    ]
  }
};

export const flashcardData = {
  python: [
    { q: "What is a PEP 8?", a: "The official style guide for Python code." },
    { q: "What is a decorator?", a: "A function that modifies the behavior of another function." }
  ],
  javascript: [
    { q: "What is a closure?", a: "A function that remembers its outer variables even after the outer function has returned." },
    { q: "What is the Event Loop?", a: "The mechanism that allows JS to perform non-blocking I/O operations." }
  ]
};
