const Q = (q,o,a,e) => ({q,o,a,e});

export const mcqData = {
  python: {
    easy: [
      Q("What is the output of print(2 ** 3)?",["6","8","9","12"],"8","2**3 = 8."),
      Q("Which keyword defines a function?",["func","def","define","function"],"def","Python uses 'def'."),
      Q("What is print(len('ABC'))?",["2","3","4","Error"],"3","len() counts characters."),
      Q("How to start a comment?",["//","/*","#","--"],"#","# for comments."),
      Q("Which type is 'True'?",["int","string","bool","float"],"bool","True/False are bool.")
    ],
    medium: [
      Q("Result of 10 // 3?",["3.33","3","4","3.0"],"3","Floor division."),
      Q("What does 'self' refer to?",["The class","Parent class","Instance of class","Global"],"Instance of class","self = instance."),
      Q("Which adds to end of list?",["add()","push()","append()","insert()"],"append()","append() adds to end."),
      Q("What is a list comprehension?",["A loop","Concise list creation","A class","A module"],"Concise list creation","[x for x in range(5)]."),
      Q("What does 'pass' do?",["Exits loop","Does nothing","Returns None","Skips iteration"],"Does nothing","pass is a no-op placeholder.")
    ],
    hard: [
      Q("What is a decorator?",["A class method","A function modifier","A variable type","A loop"],"A function modifier","Decorators wrap functions."),
      Q("What is __init__?",["A constructor","A destructor","A loop","A module"],"A constructor","__init__ initializes objects."),
      Q("What is a generator?",["A list","A function with yield","A class","A decorator"],"A function with yield","Generators yield values lazily."),
      Q("What does *args do?",["Named args","Variable positional args","Default args","Keyword args"],"Variable positional args","*args captures extra positional args."),
      Q("What is GIL?",["A library","Global Interpreter Lock","A data type","A framework"],"Global Interpreter Lock","GIL prevents true multithreading.")
    ]
  },
  javascript: {
    easy: [
      Q("Which keyword is for constants?",["var","let","const","fixed"],"const","const can't be reassigned."),
      Q("What is 2 + '2' in JS?",["4","22","NaN","Error"],"22","String concatenation wins."),
      Q("Which checks equality and type?",["==","===","=","!="],"===","Strict equality."),
      Q("What is typeof null?",["object","null","undefined","number"],"object","Historical JS quirk."),
      Q("How to declare a variable?",["var","let","const","All of these"],"All of these","var, let, const all work.")
    ],
    medium: [
      Q("What is the Event Loop?",["Loop arrays","Concurrency model","Math function","Debugger"],"Concurrency model","Handles async callbacks."),
      Q("What is 'this' in arrow fn?",["The function","Enclosing scope","null","undefined"],"Enclosing scope","Arrow fns inherit 'this'."),
      Q("What is a Promise?",["A callback","Async result wrapper","A loop","A variable"],"Async result wrapper","Promises handle async ops."),
      Q("What does Array.map() do?",["Filters array","Transforms each element","Sorts array","Finds element"],"Transforms each element","map returns new transformed array."),
      Q("What is NaN === NaN?",["true","false","Error","undefined"],"false","NaN is not equal to itself.")
    ],
    hard: [
      Q("What is a closure?",["Fn with outer scope access","Close browser","Private var","Callback"],"Fn with outer scope access","Closures retain outer scope."),
      Q("What is prototypal inheritance?",["Class-based","Object delegates to prototype","Copying props","None"],"Object delegates to prototype","JS uses prototype chain."),
      Q("What is the temporal dead zone?",["Memory leak","let/const before declaration","A timeout","Event phase"],"let/const before declaration","TDZ prevents early access."),
      Q("What does Symbol() create?",["A string","A unique identifier","A number","An object"],"A unique identifier","Symbols are unique primitives."),
      Q("What is event delegation?",["Direct binding","Parent handles child events","Async events","None"],"Parent handles child events","Uses event bubbling.")
    ]
  },
  java: {
    easy: [
      Q("Which keyword defines a class?",["struct","class","obj","type"],"class","Java uses 'class'."),
      Q("What prints output in Java?",["print()","echo()","System.out.println()","console.log()"],"System.out.println()","Standard Java output."),
      Q("Which is a primitive type?",["String","int","Array","Object"],"int","int is primitive."),
      Q("What is the entry point?",["start()","main()","init()","run()"],"main()","public static void main."),
      Q("Which keyword prevents inheritance?",["static","final","private","abstract"],"final","final class can't be extended.")
    ],
    medium: [
      Q("What is inheritance?",["Copying code","Creating subclasses","Loops","Private data"],"Creating subclasses","Subclass derives from superclass."),
      Q("What is polymorphism?",["Many forms","One type","Static method","A loop"],"Many forms","Same interface, different behavior."),
      Q("What is an interface?",["A class","Abstract method collection","A variable","A package"],"Abstract method collection","Interfaces define contracts."),
      Q("What does 'static' mean?",["Instance-level","Class-level","Private","Final"],"Class-level","Belongs to class not instance."),
      Q("What is autoboxing?",["Manual casting","Auto primitive to wrapper","A design pattern","Error handling"],"Auto primitive to wrapper","int -> Integer automatically.")
    ],
    hard: [
      Q("What is JVM?",["Java Variable Manager","Java Virtual Machine","Just Variable Machine","None"],"Java Virtual Machine","JVM executes bytecode."),
      Q("What is an abstract class?",["Cannot be instantiated","Has no methods","Always static","None"],"Cannot be instantiated","Blueprint class."),
      Q("What is the diamond problem?",["Memory issue","Multiple inheritance ambiguity","Null pointer","Threading"],"Multiple inheritance ambiguity","Solved with interfaces."),
      Q("What are generics?",["Generic classes","Type parameters","Wildcards","All of these"],"All of these","Generics enable type safety."),
      Q("What is reflection?",["Mirror class","Runtime class inspection","Error handling","Logging"],"Runtime class inspection","Inspect classes at runtime.")
    ]
  },
  cpp: {
    easy: [
      Q("Who created C++?",["Bjarne Stroustrup","Dennis Ritchie","James Gosling","Guido"],"Bjarne Stroustrup","Created at Bell Labs."),
      Q("Which operator for input?",["<<",">>","<",">"],">>","cin >> var."),
      Q("Which header for I/O?",["stdio.h","iostream","conio.h","io.h"],"iostream","#include <iostream>."),
      Q("What is cout?",["Input object","Output object","A function","A variable"],"Output object","cout << outputs data."),
      Q("How to end a statement?",[".",":",";"," "],";" ,"Semicolons end statements.")
    ],
    medium: [
      Q("What is a pointer?",["A value","Memory address","A function","A loop"],"Memory address","Stores address of variable."),
      Q("What is a reference?",["A copy","An alias","A pointer","A class"],"An alias","Alias for existing variable."),
      Q("What is STL?",["Standard Template Library","Simple Type Library","Static Thread Library","None"],"Standard Template Library","Contains containers & algorithms."),
      Q("What is operator overloading?",["Redefining operators","Creating operators","Deleting operators","None"],"Redefining operators","Custom behavior for operators."),
      Q("What is a constructor?",["Destructor","Init method on creation","A loop","A template"],"Init method on creation","Called when object is created.")
    ],
    hard: [
      Q("What is a virtual function?",["Doesn't exist","For polymorphism","Static function","Private function"],"For polymorphism","Enables dynamic dispatch."),
      Q("What is RAII?",["A library","Resource Acquisition Is Initialization","A pattern","None"],"Resource Acquisition Is Initialization","Ties resource to object lifetime."),
      Q("What is a smart pointer?",["Raw pointer","Auto-managed pointer","A reference","None"],"Auto-managed pointer","unique_ptr, shared_ptr."),
      Q("What is multiple inheritance?",["Single parent","Multiple parent classes","Interface only","None"],"Multiple parent classes","Class inherits from many."),
      Q("What is a template?",["A class","Generic programming","A macro","A typedef"],"Generic programming","Templates enable generics in C++.")
    ]
  },
  html: {
    easy: [
      Q("What does HTML stand for?",["HyperText Markup Language","HighText Machine Language","HyperText Main Links","None"],"HyperText Markup Language","Standard markup language."),
      Q("Which tag for largest heading?",["<h6>","<head>","<h1>","<heading>"],"<h1>","h1 is largest."),
      Q("Which tag creates a link?",["<link>","<a>","<href>","<url>"],"<a>","<a href='url'>."),
      Q("Which tag for images?",["<img>","<image>","<pic>","<photo>"],"<img>","<img src='url'>."),
      Q("Which tag for a paragraph?",["<para>","<p>","<text>","<pg>"],"<p>","<p> for paragraphs.")
    ],
    medium: [
      Q("What is semantic HTML?",["Styled HTML","Meaningful tags","JavaScript HTML","Old HTML"],"Meaningful tags","Tags like <article>, <nav>."),
      Q("What does CSS stand for?",["Creative Style Sheets","Cascading Style Sheets","Computer Style Sheets","None"],"Cascading Style Sheets","Styles web pages."),
      Q("What is flexbox?",["A grid","1D layout model","A framework","A tag"],"1D layout model","Flexible box layout."),
      Q("What is the box model?",["Content+padding+border+margin","A CSS framework","A JS library","None"],"Content+padding+border+margin","Every element is a box."),
      Q("Which property changes text color?",["font-color","text-color","color","fg-color"],"color","color: red;")
    ],
    hard: [
      Q("What is <canvas> for?",["Display text","Draw graphics via JS","Play audio","Create forms"],"Draw graphics via JS","Scripted graphics."),
      Q("What is the shadow DOM?",["A dark theme","Encapsulated DOM tree","A JS framework","None"],"Encapsulated DOM tree","Scoped styles and markup."),
      Q("What is specificity?",["CSS priority system","A JS concept","HTML attribute","None"],"CSS priority system","Determines which rule applies."),
      Q("What is a media query?",["JS function","Responsive CSS rule","HTML tag","None"],"Responsive CSS rule","@media for breakpoints."),
      Q("What is z-index?",["Font size","Stacking order","Opacity","Position"],"Stacking order","Controls element layering.")
    ]
  },
  c: {
    easy: [
      Q("Entry point in C?",["start()","main()","init()","go()"],"main()","Every C program starts at main()."),
      Q("Which for formatted output?",["print()","printf()","cout","echo()"],"printf()","printf() outputs formatted text."),
      Q("Which header for I/O?",["iostream","stdio.h","stdlib.h","io.h"],"stdio.h","#include <stdio.h>."),
      Q("How to declare an integer?",["integer x","int x","num x","var x"],"int x","int is the type keyword."),
      Q("Which ends a statement?",[".",":",";"," "],";" ,"Semicolons required.")
    ],
    medium: [
      Q("Size of int in C?",["2 bytes","4 bytes","Depends on compiler","8 bytes"],"Depends on compiler","Typically 4 bytes but varies."),
      Q("What is a struct?",["A function","User-defined type","A loop","A pointer"],"User-defined type","Groups different types."),
      Q("What does malloc() do?",["Frees memory","Allocates memory","Copies memory","None"],"Allocates memory","Dynamic memory allocation."),
      Q("What is a pointer?",["A value","Holds memory address","A function","An array"],"Holds memory address","Points to memory location."),
      Q("What is recursion?",["A loop","Function calling itself","A struct","A macro"],"Function calling itself","Base case stops recursion.")
    ],
    hard: [
      Q("What is a dangling pointer?",["Null pointer","Pointer to deleted memory","Uninitialized pointer","None"],"Pointer to deleted memory","Points to freed memory."),
      Q("What is a memory leak?",["Freed memory","Unreleased allocated memory","Stack overflow","None"],"Unreleased allocated memory","Allocated but never freed."),
      Q("What is undefined behavior?",["A bug","Compiler-specific outcome","A warning","None"],"Compiler-specific outcome","No guaranteed result."),
      Q("What is volatile keyword?",["Constant","Prevents optimization","A type","A macro"],"Prevents optimization","Tells compiler value may change."),
      Q("What is a function pointer?",["A callback","Pointer to a function","A macro","None"],"Pointer to a function","Stores address of function.")
    ]
  },
  kotlin: {
    easy: [
      Q("Read-only variable keyword?",["var","val","const","let"],"val","val is immutable."),
      Q("Who developed Kotlin?",["Google","JetBrains","Oracle","Microsoft"],"JetBrains","JetBrains created Kotlin."),
      Q("Kotlin runs on?",["Python VM","JVM","CLR",".NET"],"JVM","Compiles to JVM bytecode."),
      Q("Print in Kotlin?",["print()","println()","echo()","System.out"],"println()","println() outputs with newline."),
      Q("String template syntax?",["#{var}","${var}","%var","@var"],"${var}","$var or ${expr}.")
    ],
    medium: [
      Q("What is null safety?",["Checking nulls","Preventing NPEs via types","Ignoring nulls","None"],"Preventing NPEs via types","Type system prevents NPEs."),
      Q("What is a data class?",["UI class","Class for holding data","Abstract class","Enum"],"Class for holding data","Auto equals/hashCode/toString."),
      Q("What is 'when' expression?",["A loop","Switch replacement","If-else","Try-catch"],"Switch replacement","Pattern matching."),
      Q("What is an extension function?",["Override","Add function to existing class","A lambda","A constructor"],"Add function to existing class","Extend without inheriting."),
      Q("What is a coroutine?",["A thread","Lightweight async task","A class","A loop"],"Lightweight async task","Suspend and resume execution.")
    ],
    hard: [
      Q("What is a companion object?",["Twin class","Static-like object in class","Global object","None"],"Static-like object in class","Provides static-like members."),
      Q("What is a sealed class?",["Final class","Restricted class hierarchy","Abstract class","Data class"],"Restricted class hierarchy","Limited subclassing."),
      Q("What is reified type?",["Erased type","Preserved generic type","A class","None"],"Preserved generic type","Available at runtime with inline."),
      Q("What is delegation in Kotlin?",["Inheritance","Forwarding to another object","A loop","None"],"Forwarding to another object","'by' keyword for delegation."),
      Q("What is inline function?",["Normal function","Function body inserted at call site","A lambda","None"],"Function body inserted at call site","Reduces lambda overhead.")
    ]
  },
  go: {
    easy: [
      Q("Who developed Go?",["Google","Facebook","Microsoft","Apple"],"Google","Go created at Google."),
      Q("File extension for Go?",["*.go","*.gol","*.golang","*.g"],"*.go","Go files end in .go."),
      Q("How to declare variable?",["var x int","int x","let x","dim x"],"var x int","var keyword or :=."),
      Q("Print in Go?",["print()","fmt.Println()","console.log()","echo()"],"fmt.Println()","fmt package for output."),
      Q("What is := in Go?",["Assignment","Short variable declaration","Comparison","None"],"Short variable declaration","Declares and assigns.")
    ],
    medium: [
      Q("What is a goroutine?",["A process","Lightweight thread","A function","A loop"],"Lightweight thread","Managed by Go runtime."),
      Q("What is a slice?",["An array","Dynamic view into array","A string","A map"],"Dynamic view into array","Flexible array wrapper."),
      Q("What is defer?",["Skip function","Delay until return","A loop","Error handler"],"Delay until return","Deferred execution."),
      Q("What is a map in Go?",["A function","Hash table key-value","An array","A struct"],"Hash table key-value","map[string]int{}."),
      Q("What is an interface in Go?",["A class","Implicit method set","A struct","A package"],"Implicit method set","No explicit implements.")
    ],
    hard: [
      Q("What is a channel?",["TV station","Goroutine communication","Data type","None"],"Goroutine communication","Sync between goroutines."),
      Q("What is select statement?",["Switch for channels","A loop","Error handling","None"],"Switch for channels","Multiplexes channel ops."),
      Q("What is a mutex?",["A channel","Mutual exclusion lock","A goroutine","None"],"Mutual exclusion lock","sync.Mutex for locking."),
      Q("What is context package?",["Logging","Cancellation and deadlines","Networking","None"],"Cancellation and deadlines","context.Context for control."),
      Q("What is embedding in Go?",["Inheritance","Composition via struct embedding","A package","None"],"Composition via struct embedding","Promotes fields/methods.")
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
    { q: "What is polymorphism?", a: "Ability of an object to take many forms." }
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
    { q: "What is multiple inheritance?", a: "Inheriting from more than one class." }
  ],
  html: [
    { q: "What is HTML?", a: "HyperText Markup Language." },
    { q: "What is a tag?", a: "Building blocks used for elements." },
    { q: "What is the <body> tag?", a: "Contains the visible content of the page." },
    { q: "What is an attribute?", a: "Provides additional info about an element." },
    { q: "What is href?", a: "Attribute used for links (<a> tag)." },
    { q: "What is a semantic tag?", a: "A tag with meaning (e.g., <article>, <nav>)." },
    { q: "What is CSS?", a: "Cascading Style Sheets." },
    { q: "What is flexbox?", a: "A 1D layout model for space distribution." },
    { q: "What is grid?", a: "A 2D layout system for rows and columns." },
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
    { q: "What is recursion?", a: "A function calling itself." },
    { q: "What is a header file?", a: "File containing declarations (.h)." }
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
    { q: "What is 'when' expression?", a: "Kotlin's replacement for switch-case." },
    { q: "What is a Companion Object?", a: "Singleton inside a class." }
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
    { q: "What is a Struct?", a: "A collection of fields." }
  ]
};
