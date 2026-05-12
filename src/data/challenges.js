export const challenges = {
  python: [
    {
      id: "py-1",
      room: "Reactor",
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
      room: "Cafeteria",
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
      room: "Navigation",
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
      room: "Shields",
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
      room: "Admin",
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
      room: "Electrical",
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
      room: "Storage",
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
      room: "Comms",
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
  ]
};
