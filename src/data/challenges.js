export const challenges = {
  python: [
    {
      id: "py-1",
      room: "reactor",
      title: "The Python Spark",
      description: "Initialize the core reactor. Print 'Reactor Online' to the console.",
      type: "code",
      starterCode: "# Write your code here\n",
      correctAnswer: "print('Reactor Online')",
      hints: ["Use the print() function.", "Ensure the string matches exactly."],
      xpReward: 100,
      difficulty: "Beginner",
      connections: ["py-2"]
    },
    {
      id: "py-2",
      room: "cafeteria",
      title: "Hungry Loops",
      description: "The crew is hungry. Create a list named 'menu' with 'pizza' and 'burger'.",
      type: "code",
      starterCode: "# Create the list\n",
      correctAnswer: "menu = ['pizza', 'burger']",
      hints: ["Use square brackets [] for lists.", "Assign it to the variable 'menu'."],
      xpReward: 150,
      difficulty: "Beginner",
      connections: ["py-3", "py-4"]
    },
    {
      id: "py-3",
      room: "nav",
      title: "Star Chart",
      description: "What is the result of 10 // 3 in Python?",
      type: "mcq",
      options: ["3.33", "3", "4", "0"],
      correctAnswer: "3",
      hints: ["// is the floor division operator."],
      xpReward: 50,
      difficulty: "Beginner",
      connections: ["py-5"]
    },
    {
      id: "py-4",
      room: "shields",
      title: "Energy Shield",
      description: "Fix the syntax: if energy = 100: print('Shields Up')",
      type: "debug",
      starterCode: "if energy = 100: print('Shields Up')",
      correctAnswer: "if energy == 100: print('Shields Up')",
      hints: ["Use == for comparison, not =."],
      xpReward: 120,
      difficulty: "Intermediate",
      connections: ["py-5"]
    },
    {
      id: "py-5",
      room: "admin",
      title: "Security Override",
      description: "Concatenate 'Access' and 'Granted' with a space in between.",
      type: "code",
      starterCode: "res = ",
      correctAnswer: "res = 'Access' + ' ' + 'Granted'",
      hints: ["Use the + operator for strings."],
      xpReward: 200,
      difficulty: "Beginner",
      connections: []
    }
  ],
  javascript: [
    {
      id: "js-1",
      room: "electrical",
      title: "Circuit Breaker",
      description: "Log 'Power Restored' to the console.",
      type: "code",
      starterCode: "// Write your code\n",
      correctAnswer: "console.log('Power Restored');",
      hints: ["Use console.log()."],
      xpReward: 100,
      difficulty: "Beginner",
      connections: ["js-2"]
    },
    {
      id: "js-2",
      room: "storage",
      title: "Inventory Check",
      description: "Create a constant 'items' set to 5.",
      type: "code",
      starterCode: "",
      correctAnswer: "const items = 5;",
      hints: ["Use 'const' keyword."],
      xpReward: 100,
      difficulty: "Beginner",
      connections: ["js-3"]
    },
    {
      id: "js-3",
      room: "comms",
      title: "Signal Signal",
      description: "Which keyword is used to define a function in JS?",
      type: "mcq",
      options: ["func", "function", "def", "method"],
      correctAnswer: "function",
      hints: ["It's the full word."],
      xpReward: 50,
      difficulty: "Beginner",
      connections: []
    }
  ],
  java: [
    {
      id: "java-1",
      room: "reactor",
      title: "Java Core",
      description: "Print 'System Online' in Java.",
      type: "code",
      starterCode: "System.out.println(",
      correctAnswer: "System.out.println('System Online')",
      hints: ["Don't forget the semicolon if needed, but here just complete the call."],
      xpReward: 100,
      difficulty: "Beginner",
      connections: []
    }
  ],
  cpp: [
    {
      id: "cpp-1",
      room: "weapons",
      title: "Heavy Artillery",
      description: "Output 'Target Locked' using cout.",
      type: "code",
      starterCode: "cout << ",
      correctAnswer: "cout << 'Target Locked' << endl;",
      hints: ["Use << operators."],
      xpReward: 100,
      difficulty: "Beginner",
      connections: []
    }
  ],
  html: [
    {
      id: "html-1",
      room: "cafeteria",
      title: "Menu Structure",
      description: "Create an <h1> tag with text 'Menu'.",
      type: "code",
      starterCode: "",
      correctAnswer: "<h1>Menu</h1>",
      hints: ["Tags start with < and end with >."],
      xpReward: 100,
      difficulty: "Beginner",
      connections: []
    }
  ],
  c: [
    {
      id: "c-1",
      room: "reactor",
      title: "C Core",
      description: "Return 0 from the main function.",
      type: "code",
      starterCode: "int main() {\n  return \n}",
      correctAnswer: "int main() {\n  return 0;\n}",
      hints: ["Standard success return is 0."],
      xpReward: 100,
      difficulty: "Beginner",
      connections: []
    }
  ],
  kotlin: [
    {
      id: "kotlin-1",
      room: "reactor",
      title: "Kotlin Kickoff",
      description: "Print 'Hello Kotlin' using println.",
      type: "code",
      starterCode: "fun main() {\n    \n}",
      correctAnswer: "fun main() {\n    println('Hello Kotlin')\n}",
      hints: ["Use println()."],
      xpReward: 100,
      difficulty: "Beginner",
      connections: []
    }
  ],
  go: [
    {
      id: "go-1",
      room: "reactor",
      title: "Go Gopher",
      description: "Import the 'fmt' package.",
      type: "code",
      starterCode: "package main\n\nimport ",
      correctAnswer: "package main\n\nimport 'fmt'",
      hints: ["Package name is fmt."],
      xpReward: 100,
      difficulty: "Beginner",
      connections: []
    }
  ]
};
