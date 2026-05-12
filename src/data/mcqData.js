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
    easy: [
      { q: "Which keyword is used for a class?", o: ["struct", "class", "obj", "type"], a: "class", e: "Java uses 'class' keyword." }
    ],
    medium: [
      { q: "What is inheritance?", o: ["Copying code", "Creating subclasses", "Loops", "Private data"], a: "Creating subclasses", e: "Inheritance allows one class to derive from another." }
    ],
    hard: [
      { q: "What is JVM?", o: ["Java Variable Manager", "Java Virtual Machine", "Just Variable Machine", "None"], a: "Java Virtual Machine", e: "JVM executes Java bytecode." },
      { q: "Which class is the root of all classes in Java?", o: ["Object", "System", "Main", "Root"], a: "Object", e: "Every class in Java inherits from the Object class." },
      { q: "What is an abstract class?", o: ["Cannot be instantiated", "Has no methods", "Is always static", "None"], a: "Cannot be instantiated", e: "Abstract classes are blueprints that cannot be turned into objects directly." }
    ]
  },
  cpp: {
    easy: [
      { q: "Who created C++?", o: ["Bjarne Stroustrup", "Dennis Ritchie", "James Gosling", "Guido van Rossum"], a: "Bjarne Stroustrup", e: "C++ was developed by Bjarne Stroustrup at Bell Labs." },
      { q: "Which operator is used for input?", o: ["<<", ">>", "<", ">"], a: ">>", e: "cin uses >> to read input." }
    ],
    medium: [
      { q: "What is a pointer?", o: ["A value", "A memory address", "A function", "A loop"], a: "A memory address", e: "Pointers store the memory address of another variable." }
    ],
    hard: [
      { q: "What is a virtual function?", o: ["A function that doesn't exist", "A function for polymorphism", "A static function", "A private function"], a: "A function for polymorphism", e: "Virtual functions allow for dynamic dispatch in derived classes." }
    ]
  },
  html: {
    easy: [
      { q: "What does HTML stand for?", o: ["HyperText Markup Language", "HighText Machine Language", "HyperText Main links", "None"], a: "HyperText Markup Language", e: "HTML is the standard markup language for documents designed to be displayed in a web browser." }
    ],
    medium: [
      { q: "Which tag is used for the largest heading?", o: ["<h6>", "<head>", "<h1>", "<heading>"], a: "<h1>", e: "<h1> defines the most important heading." }
    ],
    hard: [
      { q: "What is the purpose of the <canvas> element?", o: ["To display text", "To draw graphics via JS", "To play audio", "To create forms"], a: "To draw graphics via JS", e: "The <canvas> tag is used to draw graphics, on the fly, via scripting." }
    ]
  },
  c: {
    easy: [
      { q: "Which function is the entry point in C?", o: ["start()", "main()", "init()", "go()"], a: "main()", e: "Every C program starts execution from the main() function." }
    ],
    medium: [
      { q: "What is the size of an int in C?", o: ["2 bytes", "4 bytes", "Depends on compiler", "8 bytes"], a: "Depends on compiler", e: "The size of an int is typically 4 bytes on modern systems but can vary by platform." }
    ],
    hard: [
      { q: "What is a dangling pointer?", o: ["A pointer to null", "A pointer to deleted memory", "An uninitialized pointer", "None"], a: "A pointer to deleted memory", e: "A dangling pointer points to a memory location that has been deallocated." }
    ]
  },
  kotlin: {
    easy: [
      { q: "Which keyword is used to declare a read-only variable?", o: ["var", "val", "const", "let"], a: "val", e: "val creates an immutable reference." }
    ],
    medium: [
      { q: "What is null safety in Kotlin?", o: ["Checking for nulls", "Preventing NPEs via types", "Ignoring nulls", "None"], a: "Preventing NPEs via types", e: "Kotlin's type system distinguishes between nullable and non-nullable types." }
    ],
    hard: [
      { q: "What is a companion object?", o: ["A twin class", "A static-like object in a class", "A global object", "None"], a: "A static-like object in a class", e: "Companion objects provide static-like functionality within a class." }
    ]
  },
  go: {
    easy: [
      { q: "Who developed Go?", o: ["Google", "Facebook", "Microsoft", "Apple"], a: "Google", e: "Go (Golang) was created at Google." }
    ],
    medium: [
      { q: "What is a goroutine?", o: ["A process", "A lightweight thread", "A function", "A loop"], a: "A lightweight thread", e: "Goroutines are managed by the Go runtime and are very efficient." }
    ],
    hard: [
      { q: "What is a channel in Go?", o: ["A TV station", "A way to communicate between goroutines", "A data type", "None"], a: "A way to communicate between goroutines", e: "Channels allow goroutines to synchronize and exchange data safely." }
    ]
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
    { q: "What is a thread?", a: "A lightweight process within a program." },
    { q: "What is polymorphism?", a: "Ability of an object to take many forms." },
    { q: "What is encapsulation?", a: "Wrapping data and code into a single unit." },
    { q: "What is super?", a: "Keyword to refer to the parent class." },
    { q: "What is try-catch?", a: "Blocks used for exception handling." },
    { q: "What is a package?", a: "A grouping of related classes." }
  ],
  cpp: [
    { q: "What is a pointer?", a: "A variable that stores a memory address." },
    { q: "What is a reference?", a: "An alias for an existing variable." },
    { q: "What is STL?", a: "Standard Template Library." },
    { q: "What is a constructor?", a: "Method called when an object is created." },
    { q: "What is a destructor?", a: "Method called when an object is destroyed." },
    { q: "What is virtual keyword?", a: "Used for dynamic polymorphism." },
    { q: "What is 'new' operator?", a: "Used for dynamic memory allocation." },
    { q: "What is 'delete'?", a: "Used to free dynamic memory." },
    { q: "What is a namespace?", a: "A declarative region for identifiers." },
    { q: "What is multiple inheritance?", a: "Inheriting from more than one class." },
    { q: "What is 'this' pointer?", a: "Refers to the current object instance." },
    { q: "What is an inline function?", a: "Suggests the compiler expand the code at call site." },
    { q: "What is cout?", a: "Object used for standard output." },
    { q: "What is cin?", a: "Object used for standard input." },
    { q: "What is #include?", a: "Preprocessor directive for header files." }
  ],
  html: [
    { q: "What is HTML?", a: "HyperText Markup Language." },
    { q: "What is a tag?", a: "Building blocks used for elements (e.g., <div>)." },
    { q: "What is the <body> tag?", a: "Contains the visible content of the page." },
    { q: "What is an attribute?", a: "Provides additional info about an element." },
    { q: "What is href?", a: "Attribute used for links (<a> tag)." },
    { q: "What is alt attribute?", a: "Alternative text for images." },
    { q: "What is a semantic tag?", a: "A tag with meaning (e.g., <article>, <nav>)." },
    { q: "What is CSS?", a: "Cascading Style Sheets." },
    { q: "What is a selector?", a: "Pattern used to select elements for styling." },
    { q: "What is padding?", a: "Space inside the border of an element." },
    { q: "What is margin?", a: "Space outside the border of an element." },
    { q: "What is flexbox?", a: "A 1D layout model for space distribution." },
    { q: "What is grid?", a: "A 2D layout system for rows and columns." },
    { q: "What is Z-index?", a: "Controls the stacking order of elements." },
    { q: "What is media query?", a: "Used for responsive design based on viewport." }
  ],
  c: [
    { q: "What is C?", a: "A general-purpose procedural programming language." },
    { q: "What is a pointer in C?", a: "A variable that holds memory address." },
    { q: "What is printf()?", a: "Function for formatted output." },
    { q: "What is scanf()?", a: "Function for formatted input." },
    { q: "What is malloc()?", a: "Allocates memory dynamically." },
    { q: "What is free()?", a: "Deallocates dynamic memory." },
    { q: "What is a struct?", a: "A user-defined data type grouping different types." },
    { q: "What is an array?", a: "Collection of same-type elements." },
    { q: "What is a string in C?", a: "An array of characters ending with \\0." },
    { q: "What is recursion?", a: "A function calling itself." },
    { q: "What is a header file?", a: "File containing declarations (.h)." },
    { q: "What is a macro?", a: "A fragment of code with a given name." },
    { q: "What is 'static' in C?", a: "Preserves value across function calls." },
    { q: "What is 'enum'?", a: "A user-defined type for named integer constants." },
    { q: "What is the entry point?", a: "The main() function." }
  ],
  kotlin: [
    { q: "What is Kotlin?", a: "A modern static language for JVM and Android." },
    { q: "What is 'val'?", a: "Declares a read-only (immutable) variable." },
    { q: "What is 'var'?", a: "Declares a mutable variable." },
    { q: "What is Null Safety?", a: "Prevents null pointer exceptions using ?." },
    { q: "What is a Data Class?", a: "Class used primarily to hold data." },
    { q: "What is an Extension Function?", a: "Adds functionality to existing classes." },
    { q: "What is a Coroutine?", a: "A lightweight thread for async tasks." },
    { q: "What is a Sealed Class?", a: "Restricts class hierarchies." },
    { q: "What is a Primary Constructor?", a: "Part of the class header." },
    { q: "What is 'init' block?", a: "Initializes code when an object is created." },
    { q: "What is Smart Cast?", a: "Automatically casts type after check." },
    { q: "What is 'when' expression?", a: "Kotlin's replacement for switch-case." },
    { q: "What is a Higher-Order Function?", a: "Function that takes or returns functions." },
    { q: "What is a Companion Object?", a: "Singleton inside a class." },
    { q: "What is JVM target?", a: "Kotlin compiles to JVM bytecode." }
  ],
  go: [
    { q: "What is Go?", a: "A compiled, concurrent language by Google." },
    { q: "What is a Goroutine?", a: "A lightweight thread managed by Go runtime." },
    { q: "What is a Channel?", a: "Pipe used for communication between goroutines." },
    { q: "What is 'defer'?", a: "Delays function execution until return." },
    { q: "What is a Slice?", a: "A dynamic view into an array." },
    { q: "What is a Map in Go?", a: "A hash table of key-value pairs." },
    { q: "What is a Pointer in Go?", a: "Stores address but no pointer arithmetic." },
    { q: "What is an Interface in Go?", a: "Implicitly implemented set of methods." },
    { q: "What is 'go' keyword?", a: "Starts a new goroutine." },
    { q: "What is GOPATH?", a: "The workspace directory for Go projects." },
    { q: "What is a Struct?", a: "A collection of fields." },
    { q: "What is error handling in Go?", a: "Returning error as a value." },
    { q: "What is a Package in Go?", a: "Directory of source files." },
    { q: "What is 'make' function?", a: "Initializes slices, maps, and channels." },
    { q: "What is 'iota'?", a: "Used for creating incrementing constants." }
  ]
};
