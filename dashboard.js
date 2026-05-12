'use strict';

// ─── CONSTANTS ───────────────────────────────
const CC = CREW_COLORS_MAP;
const LANGS = {
    python: { name: 'Python', emoji: '🐍', color: '#3776ab' },
    javascript: { name: 'JavaScript', emoji: '⚡', color: '#f9c22e' },
    java: { name: 'Java', emoji: '☕', color: '#b07219' },
    cpp: { name: 'C++', emoji: '⚙️', color: '#00599c' },
    html: { name: 'HTML/CSS', emoji: '🎨', color: '#e34c26' },
    c: { name: 'C Language', emoji: '🔧', color: '#888' },
    kotlin: { name: 'Kotlin', emoji: '🤖', color: '#7f52ff' },
    go: { name: 'Go', emoji: '🐹', color: '#00add8' },
};
const PT = { dashboard: 'DASHBOARD', mcq: 'MCQ BATTLE', levels: 'LEVEL MAP', flashcards: 'FLASHCARDS', daily: 'DAILY CHALLENGE', notes: 'MY NOTES', certs: 'CERTIFICATES', profile: 'PROFILE' };

function svg(color, size) { return crewSVG(color, size); }

// ─── MCQ DATA ────────────────────────────────
const MCQ = {
    python: {
        easy: [
            { q: "What is the output of print(2**3)?", opts: ["6", "8", "9", "4"], ans: 1, ex: "** is the exponent operator. 2**3 = 8." },
            { q: "Which keyword defines a function?", opts: ["function", "def", "func", "define"], ans: 1, ex: "'def' defines functions in Python." },
            { q: "What does len([1,2,3]) return?", opts: ["2", "3", "4", "Error"], ans: 1, ex: "len() counts items. [1,2,3] has 3 items." },
            { q: "How do you write a comment?", opts: ["//", "/*", "#", "--"], ans: 2, ex: "Python uses # for comments." },
            { q: "Which creates a list?", opts: ["(1,2,3)", "{1,2,3}", "[1,2,3]", "<1,2,3>"], ans: 2, ex: "Lists use square brackets []." },
            { q: "What type holds True/False?", opts: ["int", "string", "bool", "float"], ans: 2, ex: "bool is Python's boolean type." },
            { q: "What does print('Hi'*2) output?", opts: ["Hi2", "HiHi", "Hi Hi", "Error"], ans: 1, ex: "String * int repeats the string." },
            { q: "How do you get user input?", opts: ["get()", "input()", "scan()", "read()"], ans: 1, ex: "input() reads from the console." },
            { q: "What is None?", opts: ["An error", "Zero", "No value", "Empty string"], ans: 2, ex: "None represents the absence of a value." },
            { q: "Which is floor division?", opts: ["/", "//", "%", "**"], ans: 1, ex: "// returns the integer part of division." },
            { q: "What type is 3.14?", opts: ["int", "float", "double", "decimal"], ans: 1, ex: "Decimal numbers are float in Python." },
            { q: "What does range(5) produce?", opts: ["1-5", "0-5", "0-4", "1-4"], ans: 2, ex: "range(5) gives 0,1,2,3,4." },
            { q: "How to check if 5 is in a list?", opts: ["list.has(5)", "5 in list", "list.contains(5)", "in(list,5)"], ans: 1, ex: "The 'in' keyword checks membership." },
            { q: "What does type(42) return?", opts: ["int", "integer", "number", "float"], ans: 0, ex: "type() returns the type. 42 is int." },
            { q: "How do you add to a list?", opts: [".add()", ".insert()", ".push()", ".append()"], ans: 3, ex: ".append() adds to end of a list." },
        ],
        medium: [
            { q: "What does [x*2 for x in range(3)] return?", opts: ["[0,2,4]", "[2,4,6]", "[1,2,3]", "[0,1,2]"], ans: 0, ex: "range(3)=0,1,2. x*2=[0,2,4]." },
            { q: "What is a lambda function?", opts: ["Named function", "Anonymous function", "Recursive function", "Class method"], ans: 1, ex: "lambda creates small anonymous functions." },
            { q: "What does enumerate() return?", opts: ["Creates list", "(index,value) pairs", "Filters", "Sorts"], ans: 1, ex: "enumerate() adds index to iterable." },
            { q: "What is a Python dictionary?", opts: ["Ordered list", "Key-value store", "Sorted set", "Tuple"], ans: 1, ex: "Dicts store key-value pairs: {'key':'val'}" },
            { q: "What does try/except do?", opts: ["Loop", "Handle errors", "Define functions", "Import"], ans: 1, ex: "try/except catches and handles errors." },
            { q: "What is 'hello'[1:4]?", opts: ["hell", "ell", "ello", "hel"], ans: 1, ex: "Slicing [1:4] gets chars at index 1,2,3." },
            { q: "What does sorted([3,1,2]) return?", opts: ["[3,2,1]", "[1,2,3]", "None", "Error"], ans: 1, ex: "sorted() returns a new sorted list." },
            { q: "What is a Python set?", opts: ["Ordered list", "Unique unordered items", "Key-value store", "Mutable tuple"], ans: 1, ex: "Sets store unique, unordered items." },
            { q: "What does *args do?", opts: ["Named args", "Variable positional args", "Keyword args", "Return multiple"], ans: 1, ex: "*args collects extra positional args as a tuple." },
            { q: "What is string.split() for?", opts: ["Joins strings", "Splits into list", "Removes chars", "Finds substring"], ans: 1, ex: "split() divides string by separator into a list." },
        ],
        hard: [
            { q: "What is a decorator?", opts: ["Class modifier", "Function wrapping another function", "Type hint", "Loop wrapper"], ans: 1, ex: "Decorators modify function behavior with @syntax." },
            { q: "What does yield do?", opts: ["Returns and exits", "Pauses and yields a value", "Throws exception", "Loops"], ans: 1, ex: "yield makes a generator, pausing and yielding values." },
            { q: "What is the GIL?", opts: ["Graphics Layer", "Global Interpreter Lock", "Generic Import Library", "None"], ans: 1, ex: "GIL lets only one thread execute Python bytecode at a time." },
            { q: "What does __slots__ do?", opts: ["Reserved methods", "Limits attributes, saves memory", "Slot machine", "None"], ans: 1, ex: "__slots__ restricts attributes and reduces memory use." },
            { q: "What is defaultdict?", opts: ["Sorts by default", "Default value for missing keys", "Default list", "None"], ans: 1, ex: "defaultdict returns a default when a key is missing." },
        ]
    },
    javascript: {
        easy: [
            { q: "How to declare a constant?", opts: ["var", "let", "const", "dim"], ans: 2, ex: "const declares a read-only variable." },
            { q: "What does console.log() do?", opts: ["Save file", "Print to console", "Create popup", "Send request"], ans: 1, ex: "console.log() outputs to the browser console." },
            { q: "Which creates a template literal?", opts: ["'text'", '"text"', '`text`', "[text]"], ans: 2, ex: "Template literals use backticks and support ${expressions}." },
            { q: "What does === check?", opts: ["Assignment", "Loose equality", "Strict equality", "Greater than"], ans: 2, ex: "=== checks value AND type — no type coercion." },
            { q: "How to add to an array?", opts: [".add()", "+= []", ".push()", ".append()"], ans: 2, ex: ".push() adds to the end of an array." },
            { q: "What is typeof 42?", opts: ["int", "number", "integer", "float"], ans: 1, ex: "typeof returns 'number' for all JS numbers." },
            { q: "What is NaN?", opts: ["Not an Array", "Not a Number", "Null and None", "New entry"], ans: 1, ex: "NaN = Not-a-Number, result of invalid math." },
            { q: "Arrow function syntax?", opts: ["=> ()", "function =>", "(x) => x*2", "x -> x"], ans: 2, ex: "Arrow functions: (params) => expression" },
            { q: "What does Array.length return?", opts: ["Last index", "Number of items", "Memory size", "Type"], ans: 1, ex: ".length returns element count." },
            { q: "How to select element by ID?", opts: ["querySelector()", "getElementById()", "getElement()", "selectById()"], ans: 1, ex: "document.getElementById('id') returns the element." },
            { q: "What is a Promise?", opts: ["A comment", "Async operation handler", "A data type", "A loop"], ans: 1, ex: "A Promise represents an async operation." },
            { q: "What does JSON.parse() do?", opts: ["Converts to JSON", "Parses JSON to object", "Validates JSON", "Prints JSON"], ans: 1, ex: "JSON.parse() converts JSON string to JS object." },
            { q: "What is undefined?", opts: ["Null value", "Declared but not assigned", "An error", "Empty string"], ans: 1, ex: "undefined = declared but no value assigned." },
            { q: "Which loop iterates over values?", opts: ["for...in", "for...of", "while", "do...while"], ans: 1, ex: "for...of iterates over iterable values." },
            { q: "What does Math.round(4.6) return?", opts: ["4", "5", "4.6", "Error"], ans: 1, ex: "Math.round() rounds to nearest integer." },
        ],
        medium: [
            { q: "What does Array.map() do?", opts: ["Filters", "Creates new transformed array", "Finds item", "Sorts"], ans: 1, ex: "map() returns a new array with each element transformed." },
            { q: "What is a closure?", opts: ["Ending function", "Function accessing outer scope", "Importing", "Loop terminator"], ans: 1, ex: "A closure retains access to its outer scope." },
            { q: "What does Array.filter() return?", opts: ["First match", "New array with matches", "Boolean", "Index"], ans: 1, ex: "filter() returns elements passing the test." },
            { q: "What is destructuring?", opts: ["Deleting vars", "Extracting values from arrays/objects", "Building arrays", "Copying"], ans: 1, ex: "const {name} = obj; or const [first] = arr;" },
            { q: "What does spread operator do?", opts: ["Loops", "Expands iterables", "Multiplies", "Creates strings"], ans: 1, ex: "...arr spreads elements. [...a,...b] merges arrays." },
            { q: "What is async/await?", opts: ["Creates loops", "Cleaner Promise syntax", "Imports data", "Defines classes"], ans: 1, ex: "async/await makes async code look synchronous." },
            { q: "What does Array.reduce() do?", opts: ["Removes items", "Accumulates to single value", "Filters", "Sorts"], ans: 1, ex: "reduce() processes array into a single value." },
            { q: "What is event bubbling?", opts: ["Cancellation", "Events propagate up to parents", "Loading event", "Scroll"], ans: 1, ex: "Events bubble from target up through parent elements." },
            { q: "What does Object.keys() return?", opts: ["Values array", "Keys array", "Entries", "Length"], ans: 1, ex: "Object.keys() returns array of property names." },
            { q: "What is localStorage?", opts: ["Server storage", "Browser persistent key-value store", "Cookie", "Session"], ans: 1, ex: "localStorage persists data in browser across sessions." },
        ],
        hard: [
            { q: "What is the event loop?", opts: ["A for loop", "Async operation mechanism", "UI loop", "Class iterator"], ans: 1, ex: "Event loop processes call stack and callback queue." },
            { q: "What is prototype chain?", opts: ["Design pattern", "Inheritance via prototypes", "CSS selector", "API pattern"], ans: 1, ex: "JS uses prototype chains for inheritance." },
            { q: "What is memoization?", opts: ["Memory management", "Caching results for same inputs", "GC", "Module caching"], ans: 1, ex: "Memoization caches results to avoid repeated computation." },
            { q: "What is a WeakMap?", opts: ["Faster Map", "Weak refs allowing GC", "Typed Map", "Ordered Map"], ans: 1, ex: "WeakMap allows keys to be garbage collected." },
            { q: "What is a Symbol?", opts: ["Regex", "Unique immutable identifier", "String alias", "Number type"], ans: 1, ex: "Symbol() creates a guaranteed unique value." },
        ]
    }
};
MCQ['java'] = {
    easy: [
        { q: "Which keyword creates an object in Java?", opts: ["make", "create", "new", "build"], ans: 2, ex: "'new' allocates memory and creates an object." },
        { q: "What is the entry point of a Java program?", opts: ["start()", "run()", "init()", "main()"], ans: 3, ex: "public static void main(String[] args) is the entry point." },
        { q: "Which data type holds whole numbers in Java?", opts: ["float", "int", "char", "boolean"], ans: 1, ex: "int stores 32-bit whole numbers." },
        { q: "How do you print in Java?", opts: ["print()", "echo()", "System.out.println()", "console.log()"], ans: 2, ex: "System.out.println() prints to the console." },
        { q: "What does 'public' mean?", opts: ["Private access", "Accessible from anywhere", "Static method", "Final class"], ans: 1, ex: "public means the member is accessible from any class." },
        { q: "Which keyword stops a loop?", opts: ["stop", "exit", "break", "end"], ans: 2, ex: "break exits the current loop immediately." },
        { q: "What is a constructor?", opts: ["A method to delete objects", "A method called when creating an object", "A static variable", "An interface"], ans: 1, ex: "Constructors initialize objects when created with new." },
        { q: "What does 'static' mean?", opts: ["Belongs to an instance", "Cannot change", "Belongs to the class, not instance", "Runs on start"], ans: 2, ex: "static members belong to the class itself, not objects." },
        { q: "Which collection maintains insertion order?", opts: ["HashSet", "TreeSet", "ArrayList", "HashMap"], ans: 2, ex: "ArrayList maintains insertion order with index access." },
        { q: "What is the size of an int in Java?", opts: ["8 bits", "16 bits", "32 bits", "64 bits"], ans: 2, ex: "Java int is always 32 bits regardless of platform." },
        { q: "Which keyword defines a constant?", opts: ["const", "static", "final", "fixed"], ans: 2, ex: "'final' prevents a variable from being reassigned." },
        { q: "What does JVM stand for?", opts: ["Java Variable Method", "Java Virtual Machine", "Java Version Manager", "Java Verified Module"], ans: 1, ex: "JVM runs Java bytecode on any platform." },
        { q: "How do you cast a double to int?", opts: ["int(x)", "(int)x", "x.toInt()", "parseInt(x)"], ans: 1, ex: "(int)x truncates the decimal part." },
        { q: "Which loop runs at least once?", opts: ["for", "while", "do-while", "foreach"], ans: 2, ex: "do-while checks the condition after executing once." },
        { q: "What does 'extends' do?", opts: ["Implements interface", "Creates inheritance", "Imports a class", "Overrides method"], ans: 1, ex: "'extends' creates a subclass inheriting from a parent." },
    ],
    medium: [
        { q: "What is method overloading?", opts: ["Overriding parent method", "Same name, different params", "Static polymorphism only", "Calling super"], ans: 1, ex: "Overloading = same method name with different parameter lists." },
        { q: "What does the 'super' keyword do?", opts: ["Creates superclass", "Calls parent class constructor or method", "Declares abstract", "Final method call"], ans: 1, ex: "super() calls the parent constructor; super.method() calls parent method." },
        { q: "What is an interface in Java?", opts: ["A class with fields", "A blueprint with abstract methods", "A type of loop", "An array structure"], ans: 1, ex: "Interfaces define a contract — all methods are abstract by default." },
        { q: "What is autoboxing?", opts: ["Importing packages", "Auto-converting primitive to wrapper object", "Array auto-fill", "Casting double to int"], ans: 1, ex: "Autoboxing converts int → Integer automatically." },
        { q: "What is the purpose of 'throws'?", opts: ["Handles exception", "Declares method can throw exception", "Logs errors", "Creates exception"], ans: 1, ex: "'throws' declares which checked exceptions a method may throw." },
        { q: "What does HashMap store?", opts: ["Sorted keys only", "Key-value pairs", "Indexed items", "Unique values"], ans: 1, ex: "HashMap stores key-value pairs with O(1) average lookup." },
        { q: "What is an abstract class?", opts: ["Cannot have fields", "Cannot be instantiated; may have abstract methods", "Final class", "Static only class"], ans: 1, ex: "Abstract classes can't be instantiated but can have concrete and abstract methods." },
        { q: "What does 'instanceof' check?", opts: ["Object size", "Whether object is of a type", "Method exists", "Null check"], ans: 1, ex: "instanceof returns true if the object is an instance of the given class." },
        { q: "What are generics used for?", opts: ["Speed", "Type-safe collections and methods", "Memory saving", "Concurrency"], ans: 1, ex: "Generics like List<String> enforce type at compile time." },
        { q: "What is String.equals() vs ==?", opts: ["Same thing", "equals() compares content, == compares reference", "== is safer", "equals() is deprecated"], ans: 1, ex: "Always use .equals() for string content comparison." },
    ],
    hard: [
        { q: "What is the difference between Runnable and Thread?", opts: ["No difference", "Runnable is an interface; Thread is a class", "Thread is faster", "Runnable is deprecated"], ans: 1, ex: "Implementing Runnable is preferred as Java has single inheritance." },
        { q: "What does 'volatile' ensure?", opts: ["Thread safety for compound ops", "Visibility of variable across threads", "Immutability", "Synchronization"], ans: 1, ex: "volatile ensures a variable is read from main memory, not CPU cache." },
        { q: "What is the purpose of the Comparable interface?", opts: ["Cloning objects", "Defining natural ordering", "Serialization", "Reflection"], ans: 1, ex: "Comparable defines compareTo() for natural object ordering." },
        { q: "What is a functional interface?", opts: ["Has no methods", "Has exactly one abstract method", "Is final", "Returns void only"], ans: 1, ex: "Functional interfaces have one abstract method — enables lambda use." },
        { q: "What does Stream.collect(Collectors.toList()) do?", opts: ["Clears stream", "Gathers stream results into a List", "Filters stream", "Sorts stream"], ans: 1, ex: "collect() is a terminal operation that accumulates stream elements." },
    ]
};
MCQ['cpp'] = {
    easy: [
        { q: "How do you output text in C++?", opts: ["print()", "System.out.println()", "cout <<", "printf only"], ans: 2, ex: "cout << 'Hello'; outputs text to the console." },
        { q: "What does '#include' do?", opts: ["Defines a variable", "Imports a library/header", "Creates a class", "Declares namespace"], ans: 1, ex: "#include <iostream> imports the I/O stream library." },
        { q: "What is a pointer?", opts: ["A function", "A variable storing a memory address", "An array type", "A reference constant"], ans: 1, ex: "int* ptr stores the address of an int variable." },
        { q: "How do you dereference a pointer?", opts: ["ptr->val", "&ptr", "*ptr", "ptr.val"], ans: 2, ex: "*ptr accesses the value at the address stored in ptr." },
        { q: "Which operator gets an address?", opts: ["*", "&", "->", "::"], ans: 1, ex: "&x returns the memory address of variable x." },
        { q: "What is a class in C++?", opts: ["A function group", "A blueprint for objects", "A file type", "A data type"], ans: 1, ex: "Classes define data and methods bundled together." },
        { q: "What does 'void' mean as return type?", opts: ["Returns 0", "Returns null", "Returns nothing", "Unknown return"], ans: 2, ex: "void means the function does not return any value." },
        { q: "How do you create a constant?", opts: ["static int", "const int", "final int", "fixed int"], ans: 1, ex: "const int MAX = 100; creates a constant." },
        { q: "What is a reference in C++?", opts: ["A pointer", "An alias for a variable", "A copy of data", "A static variable"], ans: 1, ex: "int& ref = x; creates an alias — same memory location." },
        { q: "What does 'new' do in C++?", opts: ["Declares function", "Allocates heap memory", "Creates namespace", "Imports library"], ans: 1, ex: "int* p = new int(5); allocates on the heap." },
        { q: "What is the scope resolution operator?", opts: ["->", "::", ".", "&"], ans: 1, ex: ":: accesses class or namespace members, e.g. std::cout." },
        { q: "How do you free heap memory?", opts: ["free()", "remove()", "delete", "clear()"], ans: 2, ex: "delete ptr; releases memory allocated with new." },
        { q: "What does 'endl' do?", opts: ["Ends program", "Newline + flushes buffer", "Creates empty line only", "Terminates string"], ans: 1, ex: "endl inserts newline and flushes the output buffer." },
        { q: "What type stores a single character?", opts: ["string", "char", "byte", "letter"], ans: 1, ex: "char stores a single character, e.g. char c = 'A';" },
        { q: "What are access specifiers?", opts: ["Speed settings", "public/private/protected control access", "Memory settings", "Compiler flags"], ans: 1, ex: "Access specifiers control member visibility from outside the class." },
    ],
    medium: [
        { q: "What is a constructor in C++?", opts: ["Destructor alias", "Special method called on object creation", "Static function", "Friend function"], ans: 1, ex: "Constructors initialize objects; same name as class, no return type." },
        { q: "What is a destructor?", opts: ["Delete function", "Called when object is destroyed (~ClassName)", "Static cleanup", "Memory reset"], ans: 1, ex: "~MyClass() destructor runs when the object goes out of scope." },
        { q: "What is function overloading?", opts: ["Overriding virtual", "Same name, different params", "Recursive function", "Template use"], ans: 1, ex: "Multiple functions can share a name if they differ in parameters." },
        { q: "What is a virtual function?", opts: ["Inline function", "Allows runtime polymorphism via override", "Template function", "Private function"], ans: 1, ex: "virtual enables derived class override resolved at runtime." },
        { q: "What is a template in C++?", opts: ["Design document", "Generic type placeholder for functions/classes", "Preprocessor macro", "Header only code"], ans: 1, ex: "template<typename T> creates reusable code for any type." },
        { q: "What is RAII?", opts: ["Random Access II", "Resource tied to object lifetime", "Runtime Array Index", "Register Allocation"], ans: 1, ex: "RAII: acquire in constructor, release in destructor." },
        { q: "What is the difference between struct and class?", opts: ["No difference", "struct defaults to public; class to private", "struct has no methods", "class is faster"], ans: 1, ex: "struct members are public by default; class members are private." },
        { q: "What does std::vector provide?", opts: ["Fixed array", "Dynamic resizable array", "Linked list", "Hash map"], ans: 1, ex: "std::vector is a dynamic array that grows automatically." },
        { q: "What is a copy constructor?", opts: ["Destructor copy", "Creates object from another object of same type", "Template copy", "Operator= overload"], ans: 1, ex: "MyClass(const MyClass& other) copies from existing object." },
        { q: "What does 'inline' do?", opts: ["Reduces scope", "Suggests compiler insert function body at call site", "Forces recursion", "Hides function"], ans: 1, ex: "inline hints the compiler to expand the function body in-place." },
    ],
    hard: [
        { q: "What is a smart pointer?", opts: ["Faster raw pointer", "Automatic memory management (unique_ptr, shared_ptr)", "Const pointer", "Void pointer"], ans: 1, ex: "Smart pointers auto-delete memory when out of scope." },
        { q: "What is move semantics?", opts: ["Copy with offset", "Transfer resources without copying using &&", "Moving pointers", "Memory swap"], ans: 1, ex: "Move semantics transfer ownership using rvalue references (&&)." },
        { q: "What is a lambda in C++?", opts: ["Python-style function", "Anonymous inline function [capture](params){body}", "Template alias", "Inline class"], ans: 1, ex: "auto f = [x](int y){ return x + y; }; captures x from scope." },
        { q: "What does constexpr do?", opts: ["Runtime const check", "Evaluates expression at compile time", "Inline constant", "Static constness"], ans: 1, ex: "constexpr forces evaluation at compile time for optimization." },
        { q: "What is the Rule of Five?", opts: ["5 design patterns", "Define destructor, copy/move constructors and assignment ops", "5-layer inheritance", "Five access levels"], ans: 1, ex: "If you define destructor, define copy/move constructor+assignment too." },
    ]
};
MCQ['html'] = {
    easy: [
        { q: "What does HTML stand for?", opts: ["Hyper Text Markup Language", "High Tech Machine Learning", "Home Tool Markup Link", "Hyperlink Text Module Language"], ans: 0, ex: "HTML = HyperText Markup Language — the structure of webpages." },
        { q: "Which tag creates the largest heading?", opts: ["<h6>", "<heading>", "<h1>", "<title>"], ans: 2, ex: "<h1> is the biggest heading; <h6> is the smallest." },
        { q: "Which tag creates a hyperlink?", opts: ["<link>", "<a>", "<href>", "<url>"], ans: 1, ex: "<a href='url'>text</a> creates a clickable hyperlink." },
        { q: "Which CSS property changes text color?", opts: ["font-color", "text-color", "color", "foreground"], ans: 2, ex: "color: red; sets the text color." },
        { q: "What does CSS stand for?", opts: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style System", "Coded Style Script"], ans: 1, ex: "CSS = Cascading Style Sheets — controls styling." },
        { q: "Which tag creates an unordered list?", opts: ["<ol>", "<list>", "<li>", "<ul>"], ans: 3, ex: "<ul> creates a bulleted list; <ol> creates a numbered list." },
        { q: "What attribute sets an image source?", opts: ["href", "link", "src", "url"], ans: 2, ex: "<img src='image.png'> sets the image file path." },
        { q: "Which tag is used for a paragraph?", opts: ["<text>", "<p>", "<para>", "<span>"], ans: 1, ex: "<p> wraps a block of paragraph text." },
        { q: "What does 'display: flex' do?", opts: ["Hides element", "Makes element a flex container", "Adds animation", "Creates grid"], ans: 1, ex: "Flexbox enables easy 1D layout of children." },
        { q: "Which property adds space inside an element?", opts: ["margin", "border", "padding", "spacing"], ans: 2, ex: "padding adds space between content and border." },
        { q: "What does the <div> tag do?", opts: ["Creates a link", "Creates a table", "Generic block container", "Creates heading"], ans: 2, ex: "<div> is a generic block-level container with no semantic meaning." },
        { q: "Which HTML tag is used for a button?", opts: ["<input>", "<click>", "<btn>", "<button>"], ans: 3, ex: "<button>Click me</button> creates a clickable button." },
        { q: "What property changes background color?", opts: ["bg-color", "background", "background-color", "color-bg"], ans: 2, ex: "background-color: blue; sets the background." },
        { q: "What does 'margin: auto' do?", opts: ["Removes margin", "Centers block elements", "Adds padding", "Sets 0 margin"], ans: 1, ex: "margin: 0 auto; horizontally centers a block element." },
        { q: "Which tag makes text bold?", opts: ["<i>", "<em>", "<strong>", "<u>"], ans: 2, ex: "<strong> renders text in bold and adds semantic emphasis." },
    ],
    medium: [
        { q: "What is the CSS box model order from inside?", opts: ["margin → border → padding → content", "content → padding → border → margin", "padding → content → border → margin", "border → padding → content → margin"], ans: 1, ex: "Content > Padding > Border > Margin — inside to outside." },
        { q: "What is Flexbox's 'justify-content' for?", opts: ["Align on cross axis", "Align on main axis", "Wrap flex items", "Set flex direction"], ans: 1, ex: "justify-content controls alignment along the main axis." },
        { q: "What is CSS specificity?", opts: ["Load order", "Priority: inline > ID > class > element", "Alphabetical order", "File order"], ans: 1, ex: "Higher specificity wins. Inline > #id > .class > tag." },
        { q: "What is a media query?", opts: ["Fetches media files", "Applies styles at specific screen sizes", "Plays video", "Imports fonts"], ans: 1, ex: "@media (max-width: 768px) targets mobile screens." },
        { q: "What does position: absolute do?", opts: ["Positions relative to flow", "Positions relative to nearest positioned ancestor", "Fixed to viewport", "Centers element"], ans: 1, ex: "absolute removes the element from flow, positioned by parent." },
        { q: "What is a CSS pseudo-class?", opts: ["Fake class", "Style based on element state (:hover, :focus)", "Animation class", "Media query class"], ans: 1, ex: ":hover, :focus, :nth-child() target elements by state." },
        { q: "What does z-index control?", opts: ["Zoom level", "Stacking order of positioned elements", "Column count", "Opacity"], ans: 1, ex: "Higher z-index stacks elements on top. Requires positioning." },
        { q: "What is CSS Grid used for?", opts: ["1D layout", "2D rows and columns layout", "Animation", "Flexbox alternative only"], ans: 1, ex: "Grid handles 2D layouts with rows and columns simultaneously." },
        { q: "What is the difference between em and rem?", opts: ["Same thing", "em is relative to parent; rem to root element", "rem is pixels", "em is absolute"], ans: 1, ex: "em scales with parent font-size; rem always uses root (html) size." },
        { q: "What does 'overflow: hidden' do?", opts: ["Hides element", "Clips content that exceeds container", "Adds scroll", "Removes padding"], ans: 1, ex: "overflow: hidden clips anything outside the element's box." },
    ],
    hard: [
        { q: "What is CSS specificity score for '#nav .item a'?", opts: ["0,1,1,1", "0,1,1,0", "1,1,1,0", "0,0,1,1"], ans: 0, ex: "1 ID (0,1,0,0) + 1 class (0,0,1,0) + 1 element (0,0,0,1) = 0,1,1,1." },
        { q: "What is the CSS 'contain' property?", opts: ["Sets max-width", "Isolates element rendering for performance", "Hides overflow", "Creates stacking context"], ans: 1, ex: "contain: layout paint; tells the browser to isolate rendering." },
        { q: "What does 'will-change' hint?", opts: ["Sets animation delay", "Informs browser of upcoming transformation for optimization", "Prevents changes", "Triggers reflow"], ans: 1, ex: "will-change: transform; lets browser prepare for animation." },
        { q: "What is a BEM naming convention?", opts: ["Browser Event Model", "Block__Element--Modifier CSS naming", "Build Element Method", "Binary Event Map"], ans: 1, ex: "BEM: .card__title--highlighted — structured, scalable CSS naming." },
        { q: "What is a CSS custom property (variable)?", opts: ["Sass variable", "Declared with --name, used with var(--name)", "JS variable", "Preprocessor only"], ans: 1, ex: ":root { --color: blue; } then color: var(--color);" },
    ]
};
MCQ['c'] = {
    easy: [
        { q: "Which function prints to console in C?", opts: ["print()", "cout <<", "printf()", "console()"], ans: 2, ex: "printf('Hello'); outputs formatted text to stdout." },
        { q: "What is the file extension for C source files?", opts: [".cpp", ".c", ".cs", ".java"], ans: 1, ex: "C source files use the .c extension." },
        { q: "How do you declare an integer variable?", opts: ["integer x;", "var x;", "int x;", "num x;"], ans: 2, ex: "int x = 5; declares an integer variable named x." },
        { q: "What does #include <stdio.h> do?", opts: ["Creates main function", "Imports standard I/O library", "Defines int type", "Includes math functions"], ans: 1, ex: "stdio.h provides printf, scanf and other I/O functions." },
        { q: "What is a pointer?", opts: ["A loop counter", "A variable storing a memory address", "A constant", "A string type"], ans: 1, ex: "int *p = &x; stores the address of x." },
        { q: "Which operator gets the address of a variable?", opts: ["*", "->", "&", "::"], ans: 2, ex: "&x returns the memory address of variable x." },
        { q: "What does scanf() do?", opts: ["Prints output", "Reads formatted input from user", "Scans memory", "Allocates array"], ans: 1, ex: "scanf('%d', &x); reads an integer from the user." },
        { q: "How are arrays indexed in C?", opts: ["Starting at 1", "Starting at 0", "Depends on type", "Starting at -1"], ans: 1, ex: "Arrays in C are zero-indexed: arr[0] is the first element." },
        { q: "What terminates a C string?", opts: ["Space", "Newline", "Null character \\0", "EOF"], ans: 2, ex: "Strings in C end with the null terminator '\\0'." },
        { q: "Which keyword returns from a function?", opts: ["exit", "break", "return", "end"], ans: 2, ex: "return value; sends a value back and exits the function." },
        { q: "What is a struct in C?", opts: ["A function group", "A user-defined type grouping variables", "A class", "A pointer type"], ans: 1, ex: "struct Point { int x; int y; }; groups related data." },
        { q: "What does malloc() do?", opts: ["Frees memory", "Prints memory", "Allocates heap memory", "Declares array"], ans: 2, ex: "malloc(n) allocates n bytes on the heap; returns void*." },
        { q: "How do you free heap memory?", opts: ["delete(ptr)", "remove(ptr)", "free(ptr)", "clear(ptr)"], ans: 2, ex: "free(ptr) releases memory allocated with malloc." },
        { q: "What is the size of int typically?", opts: ["1 byte", "2 bytes", "4 bytes", "8 bytes"], ans: 2, ex: "int is typically 4 bytes (32 bits) on modern systems." },
        { q: "Which loop is guaranteed to execute at least once?", opts: ["for", "while", "do-while", "foreach"], ans: 2, ex: "do { ... } while(cond); executes the body before checking condition." },
    ],
    medium: [
        { q: "What is a function pointer?", opts: ["Pointer to variable", "Pointer that stores a function address", "Return type", "Array of functions"], ans: 1, ex: "int (*fp)(int) = &myFunc; stores the address of a function." },
        { q: "What does the -> operator do?", opts: ["Bitwise right shift", "Access struct member via pointer", "Cast operation", "Compare pointers"], ans: 1, ex: "ptr->member is equivalent to (*ptr).member." },
        { q: "What is a dangling pointer?", opts: ["Uninitialized pointer", "Pointer to freed memory", "Null pointer", "Void pointer"], ans: 1, ex: "After free(ptr), ptr becomes dangling — accessing it is undefined." },
        { q: "What is the purpose of typedef?", opts: ["Creates new data type", "Creates alias for existing type", "Imports library", "Defines macro"], ans: 1, ex: "typedef unsigned long size_t; creates a name alias." },
        { q: "What is a header file (.h)?", opts: ["Compiled binary", "Contains declarations to share between .c files", "Makefile", "Linker script"], ans: 1, ex: "Header files declare functions/types so other files can use them." },
        { q: "What does 'static' mean for a local variable?", opts: ["Global scope", "Preserves value between function calls", "Constant value", "Thread-safe"], ans: 1, ex: "static int count = 0; retains its value across function calls." },
        { q: "What is a buffer overflow?", opts: ["Too much output", "Writing past the end of an array", "Memory leak", "Stack underflow"], ans: 1, ex: "Writing beyond array bounds corrupts adjacent memory — major security risk." },
        { q: "What does 'const' do for a pointer parameter?", opts: ["Makes pointer NULL", "Prevents modifying pointed-to value", "Allocates const mem", "Makes pointer local"], ans: 1, ex: "const int *p prevents modifying *p through the pointer." },
        { q: "What is the difference between stack and heap?", opts: ["Stack is slower", "Stack is automatic/local; heap is manual/dynamic", "Heap is faster", "No difference"], ans: 1, ex: "Stack is automatic (local vars). Heap needs malloc/free." },
        { q: "What does the preprocessor do?", opts: ["Compiles code", "Processes # directives before compilation", "Links libraries", "Optimizes code"], ans: 1, ex: "#define, #include, #ifdef are processed before compiling." },
    ],
    hard: [
        { q: "What is undefined behavior in C?", opts: ["Compile error", "Code that the standard makes no guarantees about", "Runtime warning", "Segfault always"], ans: 1, ex: "UB includes: overflow signed int, dereference null/dangling, uninitialized read." },
        { q: "What is a memory leak?", opts: ["Stack overflow", "Allocated memory never freed", "Null dereference", "Array overflow"], ans: 1, ex: "Memory leaks exhaust heap over time — always free() what you malloc()." },
        { q: "What does volatile tell the compiler?", opts: ["Variable is constant", "Don't cache — re-read from memory each time", "Use register", "Make thread-safe"], ans: 1, ex: "volatile stops the compiler from caching the variable in a register." },
        { q: "What are C storage classes?", opts: ["int, float, char, double", "auto, static, extern, register", "local, global, heap, stack", "const, volatile, signed, unsigned"], ans: 1, ex: "auto (default), static (persists), extern (external), register (hint)." },
        { q: "What is the purpose of the restrict keyword?", opts: ["Limits scope", "Tells compiler pointer is the only alias for data", "Prevents writes", "Locks thread"], ans: 1, ex: "restrict enables aliasing optimizations — you promise no other pointer touches the data." },
    ]
};
MCQ['kotlin'] = {
    easy: [
        { q: "How do you declare a read-only variable?", opts: ["var", "let", "val", "const"], ans: 2, ex: "val is immutable (read-only); var is mutable." },
        { q: "How do you declare a mutable variable?", opts: ["val", "let", "var", "mut"], ans: 2, ex: "var allows reassignment; val does not." },
        { q: "What is the Kotlin null-safe call operator?", opts: ["!.", "?.", "->", "::"], ans: 1, ex: "obj?.method() only calls method if obj is not null." },
        { q: "How do you print in Kotlin?", opts: ["System.out.println()", "console.log()", "println()", "print.ln()"], ans: 2, ex: "println('Hello') prints to console with newline." },
        { q: "What is a data class?", opts: ["JSON class", "Auto-generates equals/hashCode/copy/toString", "Abstract class", "Singleton"], ans: 1, ex: "data class User(val name: String) gets useful methods auto-generated." },
        { q: "How are strings interpolated in Kotlin?", opts: ["+ operator", "${variable} inside string", "format()", "concat()"], ans: 1, ex: "'Hello ${name}!' embeds variable directly in string." },
        { q: "What is the Elvis operator (?:)?", opts: ["Ternary operator", "Null-coalescing default value", "Safe cast", "Type check"], ans: 1, ex: "val len = name?.length ?: 0 gives 0 if name is null." },
        { q: "What does 'fun' declare?", opts: ["Variable", "Function", "Class", "Interface"], ans: 1, ex: "fun greet(name: String): String { return 'Hi $name' }" },
        { q: "What is a companion object?", opts: ["Friend class", "Static-like members inside a class", "Interface implementation", "Singleton pattern"], ans: 1, ex: "companion object holds class-level (static-like) members." },
        { q: "What does 'is' check?", opts: ["Equality", "Type check (like instanceof)", "Null check", "Range check"], ans: 1, ex: "if (x is String) { } checks and smart-casts x." },
        { q: "What is a sealed class?", opts: ["Private class", "Restricted class hierarchy — all subclasses in same file", "Final class", "Abstract only"], ans: 1, ex: "Sealed classes are great for representing restricted type hierarchies." },
        { q: "What does '!!' do?", opts: ["Not-not operator", "Forces non-null, throws NullPointerException if null", "Double negative", "Boolean toggle"], ans: 1, ex: "val len = name!!.length throws NPE if name is null." },
        { q: "How do you create a list in Kotlin?", opts: ["new List()", "ArrayList()", "listOf(1,2,3)", "List[1,2,3]"], ans: 2, ex: "listOf(1,2,3) creates an immutable list." },
        { q: "What is smart casting?", opts: ["Fast type check", "Auto-cast after type check — no explicit cast needed", "Implicit conversion", "Compiler optimization"], ans: 1, ex: "After if(x is String), Kotlin auto-casts x to String." },
        { q: "What is the 'when' expression?", opts: ["While loop alias", "Kotlin's switch/match expression", "Exception handler", "Coroutine launcher"], ans: 1, ex: "when(x) { 1 -> ... else -> ... } replaces switch/if-else chains." },
    ],
    medium: [
        { q: "What is an extension function?", opts: ["Overriding method", "Adds function to existing class without modifying it", "Interface method", "Inline function"], ans: 1, ex: "fun String.shout() = uppercase() + '!' adds to String." },
        { q: "What are coroutines?", opts: ["Threads", "Lightweight concurrent tasks with suspend/resume", "Callbacks", "Futures"], ans: 1, ex: "Coroutines handle async with launch/async — lighter than threads." },
        { q: "What does 'suspend' mark?", opts: ["Paused coroutine variable", "Function that can be paused and resumed in coroutine", "Thread-blocking function", "Lazy property"], ans: 1, ex: "suspend fun fetchData() can pause without blocking the thread." },
        { q: "What is a higher-order function?", opts: ["Recursive function", "Function that takes or returns a function", "Top-level function", "Operator overload"], ans: 1, ex: "list.filter { it > 0 } — filter takes a lambda predicate." },
        { q: "What does 'lazy' do?", opts: ["Delays object creation until first use", "Makes variable nullable", "Creates async task", "Defers to companion"], ans: 0, ex: "val data by lazy { expensiveLoad() } runs only on first access." },
        { q: "What is destructuring in Kotlin?", opts: ["Deleting components", "val (a, b) = pair unpacks values", "Null unwrapping", "Data class copy"], ans: 1, ex: "val (name, age) = user; destructures a data class." },
        { q: "What is the difference between List and MutableList?", opts: ["Same", "List is read-only; MutableList allows add/remove", "MutableList is faster", "List allows nulls"], ans: 1, ex: "Use List for read-only; MutableList (mutableListOf) for modification." },
        { q: "What is an inline function?", opts: ["Runs faster always", "Lambda body copied at call site, avoiding object creation", "Static function", "Tail recursion"], ans: 1, ex: "inline fun run(block: () -> Unit) avoids lambda allocation overhead." },
        { q: "What is Kotlin Flow?", opts: ["List type", "Cold async stream of values", "Thread pool", "UI observer"], ans: 1, ex: "Flow emits multiple values over time, like a reactive stream." },
        { q: "What does 'object' declaration create?", opts: ["New class instance", "Singleton — one instance for entire app", "Anonymous class", "Interface object"], ans: 1, ex: "object Singleton { } creates a thread-safe singleton." },
    ],
    hard: [
        { q: "What is a reified type parameter?", opts: ["Type erasure workaround", "Preserves generic type at runtime with inline functions", "Const type", "Reflection alias"], ans: 1, ex: "inline fun <reified T> isA(x: Any) = x is T works because T is reified." },
        { q: "What is the difference between launch and async?", opts: ["Same", "launch fires and forgets; async returns Deferred result", "async is faster", "launch uses threads"], ans: 1, ex: "async { }.await() retrieves result; launch is fire-and-forget." },
        { q: "What is a delegated property?", opts: ["Abstract property", "Property that delegates get/set to another object", "Lazy property only", "Interface property"], ans: 1, ex: "val x: String by Delegates.observable('') { ... } delegates behavior." },
        { q: "What does 'crossinline' do?", opts: ["Prevents return from inline function", "Prevents non-local returns in lambda passed to inline", "Forces inline", "Marks suspend"], ans: 1, ex: "crossinline prevents lambda from using non-local return." },
        { q: "What is StateFlow vs SharedFlow?", opts: ["Same thing", "StateFlow holds current state; SharedFlow is a hot event stream", "StateFlow is cold", "SharedFlow has replay always"], ans: 1, ex: "StateFlow always has a value; SharedFlow can be configured for events." },
    ]
};
MCQ['go'] = {
    easy: [
        { q: "How do you print in Go?", opts: ["print()", "System.out.println()", "fmt.Println()", "console.log()"], ans: 2, ex: "fmt.Println('Hello') prints with a newline." },
        { q: "How do you declare and assign a variable in Go?", opts: ["var x = 5", "x := 5", "int x = 5", "Both A and B"], ans: 3, ex: "Both var x = 5 and x := 5 work. := is the short declaration." },
        { q: "What is a goroutine?", opts: ["A for loop", "A lightweight concurrent function", "An error type", "A package"], ans: 1, ex: "go myFunc() launches myFunc as a concurrent goroutine." },
        { q: "What is a channel?", opts: ["Network connection", "A pipe for communicating between goroutines", "Log output", "Buffer type"], ans: 1, ex: "ch := make(chan int) creates a channel for passing integers." },
        { q: "How do you import packages?", opts: ["#include", "using", "import 'fmt'", `import "fmt"`], ans: 3, ex: `import "fmt" imports the fmt package with double quotes.` },
        { q: "What is the zero value of an int in Go?", opts: ["null", "nil", "undefined", "0"], ans: 3, ex: "Uninitialized int is 0; string is ''; bool is false." },
        { q: "How do you create a slice?", opts: ["[]int{1,2,3}", "new int[]", "slice(1,2,3)", "Array(1,2,3)"], ans: 0, ex: "[]int{1,2,3} creates a slice with those values." },
        { q: "What is 'defer' used for?", opts: ["Delay import", "Run function when surrounding function returns", "Cancel goroutine", "Pause execution"], ans: 1, ex: "defer f.Close() ensures cleanup runs when the function exits." },
        { q: "What does 'nil' represent in Go?", opts: ["Zero integer", "False boolean", "Zero value for pointers/slices/maps/channels/interfaces", "Empty string"], ans: 2, ex: "nil is the zero value for pointer, slice, map, channel, and interface types." },
        { q: "How do you handle errors in Go?", opts: ["try/catch", "Exceptions", "Return error as last value and check it", "panic only"], ans: 2, ex: "if err != nil { return err } is the idiomatic Go error pattern." },
        { q: "What is a struct in Go?", opts: ["A loop", "A user-defined type grouping fields", "A function type", "A package"], ans: 1, ex: "type Point struct { X, Y int } groups fields." },
        { q: "What is the blank identifier (_)?", opts: ["Unused variable placeholder", "Private access", "Wildcard import", "Default case"], ans: 0, ex: "_ discards a value you don't need, e.g. _, err := f()." },
        { q: "What package is used for formatted I/O?", opts: ["io", "os", "fmt", "log"], ans: 2, ex: "fmt provides Printf, Println, Sprintf and more." },
        { q: "How do you create a map?", opts: ["map[string]int{}", "new Map()", "HashMap()", "dict()"], ans: 0, ex: `m := map[string]int{"a": 1} creates a map.` },
        { q: "What is 'go build' used for?", opts: ["Run tests", "Format code", "Compile the package", "Download deps"], ans: 2, ex: "go build compiles your Go program into an executable." },
    ],
    medium: [
        { q: "What is an interface in Go?", opts: ["A class blueprint", "A set of method signatures — implicit implementation", "A type alias", "A struct with methods"], ans: 1, ex: "Any type with the required methods satisfies the interface implicitly." },
        { q: "What is a goroutine leak?", opts: ["Memory leak in goroutine", "Goroutine that never terminates", "Goroutine panic", "Channel deadlock"], ans: 1, ex: "A goroutine leak occurs when a goroutine is stuck forever, wasting resources." },
        { q: "What does 'select' do in Go?", opts: ["SQL query", "Waits on multiple channel operations", "Selects goroutine", "Filters slice"], ans: 1, ex: "select { case v := <-ch: ... } handles multiple channels like a switch." },
        { q: "What is the difference between make and new?", opts: ["Same", "make initializes slices/maps/channels; new returns a zeroed pointer", "new is faster", "make is for structs"], ans: 1, ex: "make([]int, 5) creates usable slice; new(int) returns *int pointing to 0." },
        { q: "What is a closure in Go?", opts: ["Locked struct", "Function that captures surrounding variables", "Deferred function", "Anonymous interface"], ans: 1, ex: "func adder(x int) func(int) int { return func(y int) int { return x + y } }" },
        { q: "What is embedding in Go?", opts: ["Importing packages", "Including a type inside a struct for field/method promotion", "Nesting functions", "Inline assembly"], ans: 1, ex: "type Dog struct { Animal } promotes Animal's methods to Dog." },
        { q: "What does 'panic' do?", opts: ["Logs error", "Terminates program with a stack trace", "Recovers error", "Throws to goroutine"], ans: 1, ex: "panic() stops normal execution; use only for unrecoverable errors." },
        { q: "What does 'recover()' do?", opts: ["Restarts goroutine", "Regains control after a panic inside defer", "Resets variables", "Retries function"], ans: 1, ex: "recover() inside defer can catch a panic and prevent crash." },
        { q: "What is a buffered channel?", opts: ["Larger data type", "Channel with capacity to hold values without immediate receiver", "Async goroutine", "Thread-safe slice"], ans: 1, ex: "ch := make(chan int, 10) holds up to 10 values without blocking." },
        { q: "What is Go's approach to inheritance?", opts: ["Classical extends", "No inheritance; uses composition and interfaces", "Prototypal", "Mixin-based"], ans: 1, ex: "Go favors composition over inheritance — embed types and implement interfaces." },
    ],
    hard: [
        { q: "What is a race condition?", opts: ["Slow goroutine", "Two goroutines access shared data concurrently without sync", "Channel timeout", "Panic in goroutine"], ans: 1, ex: "Use sync.Mutex or channels to protect shared state." },
        { q: "What does sync.WaitGroup do?", opts: ["Limits goroutines", "Waits for a collection of goroutines to finish", "Syncs channels", "Locks shared data"], ans: 1, ex: "wg.Add(1) / wg.Done() / wg.Wait() coordinates goroutine completion." },
        { q: "What is context.Context used for?", opts: ["JSON marshaling", "Carries deadlines, cancellation, and values across goroutines", "Package init", "Interface context"], ans: 1, ex: "ctx.Done() signals cancellation; use with goroutines and I/O." },
        { q: "What does go vet do?", opts: ["Runs benchmarks", "Reports suspicious code that compiles but may be buggy", "Formats code", "Profiles CPU"], ans: 1, ex: "go vet catches common mistakes like incorrect printf format strings." },
        { q: "What is the escape analysis in Go?", opts: ["Panic escape", "Compiler decides if variable lives on stack or heap", "Goroutine detection", "Interface resolution"], ans: 1, ex: "If a variable escapes its function scope, Go moves it to the heap automatically." },
    ]
};

// ─── FLASHCARD DATA ──────────────────────────
const CARDS = {
    python: [
        { q: "What is a Python list?", a: "Mutable, ordered collection. Created with []. Example: [1,'hello',True]" },
        { q: "List vs Tuple?", a: "Lists are mutable using []. Tuples are immutable using ()." },
        { q: "What is a dictionary?", a: "Key-value pairs using {}. Example: {'name':'Alice','age':25}" },
        { q: "What is list comprehension?", a: "[expr for item in iterable if condition]. Example: [x**2 for x in range(10)]" },
        { q: "What is a decorator?", a: "Function wrapping another function using @syntax to extend behavior." },
        { q: "What does *args mean?", a: "Captures extra positional arguments as a tuple. **kwargs = keyword args as dict." },
        { q: "What is a generator?", a: "Function using 'yield'. Produces values lazily, saving memory." },
        { q: "What is duck typing?", a: "Python cares about what an object CAN DO, not its type." },
        { q: "What is PEP 8?", a: "Python's official style guide. 4-space indent, snake_case, 79-char lines." },
        { q: "What is enumerate()?", a: "Adds index to iterable: for i, val in enumerate(list). Returns (index, value) pairs." },
        { q: "What is a virtual environment?", a: "Isolated Python setup per project. Created: python -m venv myenv" },
        { q: "What does with statement do?", a: "Context manager — ensures resource cleanup. with open('f') as f: ..." },
    ],
    javascript: [
        { q: "What is hoisting?", a: "JS moves declarations to top of scope. var hoists as undefined; let/const in TDZ." },
        { q: "Explain 'this' keyword", a: "Refers to the executing object. Arrow functions inherit 'this' from parent scope." },
        { q: "What is the DOM?", a: "Document Object Model — tree of HTML. JS manipulates with getElementById etc." },
        { q: "What is event bubbling?", a: "Events propagate from target UP through parents. Stop with stopPropagation()." },
        { q: "What is a closure?", a: "Function retaining access to outer scope after the outer function finishes." },
        { q: "Explain async/await", a: "Syntactic sugar over Promises. Makes async code look synchronous." },
        { q: "What is spread operator?", a: "... expands iterables. Merge: [...a,...b]. Copy: {...obj}. Args: fn(...arr)" },
        { q: "What is prototypal inheritance?", a: "Objects inherit from objects via prototype chain. Every object has [[Prototype]]." },
        { q: "What is JSON?", a: "JavaScript Object Notation. Text format. JSON.stringify() and JSON.parse()." },
        { q: "What is a Promise?", a: "Represents future async value. States: pending → fulfilled/rejected." },
        { q: "What is Array.map()?", a: "Creates new array by transforming each element. Doesn't mutate original." },
        { q: "What is localStorage?", a: "Browser persistent key-value storage. setItem/getItem/removeItem." },
    ],
    java: [
        { q: "What is JVM?", a: "Java Virtual Machine runs bytecode. Provides platform independence." },
        { q: "== vs .equals()?", a: "== compares references. .equals() compares content. Use .equals() for Strings!" },
        { q: "What is polymorphism?", a: "One thing taking many forms. Overloading (same name, diff params) and Overriding." },
        { q: "What is an interface?", a: "Contract defining methods to implement. Uses 'implements' keyword." },
        { q: "What is an abstract class?", a: "Cannot be instantiated. Has abstract and concrete methods." },
        { q: "What are generics?", a: "Type parameters: ArrayList<String>. Type safety without casting." },
        { q: "What is the Stream API?", a: "Functional operations on collections (Java 8+): filter(), map(), reduce()" },
        { q: "ArrayList vs LinkedList?", a: "ArrayList: O(1) access, O(n) insert. LinkedList: O(n) access, O(1) insert at ends." },
        { q: "What is synchronized?", a: "Ensures one thread executes a method at a time. Prevents race conditions." },
        { q: "try-with-resources?", a: "Auto-closes resources. try(FileReader f = new FileReader('f')). Needs AutoCloseable." },
    ],
    cpp: [
        { q: "What is a pointer?", a: "Stores memory address. int* ptr = &x; Dereference: *ptr = 10;" },
        { q: "What is a reference?", a: "Alias for a variable. int& ref = x; Cannot be null or reassigned." },
        { q: "What is RAII?", a: "Resource tied to object lifetime. Constructor acquires, destructor releases." },
        { q: "What is a virtual function?", a: "Overrideable in derived classes. Enables runtime polymorphism via vtable." },
        { q: "What is a template?", a: "Blueprint with type params. template<typename T> T max(T a, T b)" },
        { q: "What is a smart pointer?", a: "Auto-manages heap memory. unique_ptr, shared_ptr, weak_ptr." },
        { q: "What is move semantics?", a: "Transfers resources without copying using std::move() and &&. Faster." },
        { q: "What is the STL?", a: "Standard Template Library. Containers (vector, map), algorithms (sort, find)." },
        { q: "What is const correctness?", a: "Using const to mark non-changing values. Prevents bugs and signals intent." },
        { q: "Stack vs Heap?", a: "Stack: automatic, fast, function-local. Heap: manual (new/delete), dynamic." },
    ],
    html: [
        { q: "What is the CSS box model?", a: "content → padding → border → margin. Every element is a rectangular box." },
        { q: "What is Flexbox?", a: "1D layout. display:flex. justify-content (main), align-items (cross axis)." },
        { q: "What is CSS Grid?", a: "2D layout. grid-template-columns/rows. Place items with grid-column/row." },
        { q: "Block vs Inline elements?", a: "Block: full width, new line (div, p). Inline: content width, same line (span, a)." },
        { q: "What are semantic elements?", a: "<header>,<nav>,<main>,<article>,<footer>. Meaningful names, better a11y." },
        { q: "What is CSS specificity?", a: "Priority: Inline > ID > Class > Element. Higher score wins." },
        { q: "What is a media query?", a: "@media(max-width:768px){...} — applies styles at specific screen sizes." },
        { q: "What is the z-index?", a: "Stacking order. Higher = on top. Only on positioned elements (not static)." },
        { q: "What is DOCTYPE?", a: "<!DOCTYPE html> tells browser the document type. Enables standards mode." },
        { q: "What is a pseudo-class?", a: "Targets element state: :hover, :focus, :nth-child(), :first-child, :not()" },
    ],
    c: [
        { q: "What is a pointer?", a: "Stores memory address. int *p = &x; Dereference: *p = 5;" },
        { q: "What is malloc()?", a: "Allocates heap memory. int *p = malloc(n*sizeof(int)); Free with free(p)." },
        { q: "Stack vs Heap in C?", a: "Stack: automatic, fast, function-scoped. Heap: manual malloc/free, persists." },
        { q: "What is a struct?", a: "User-defined type grouping variables. struct Point{int x;int y;}; Access with ." },
        { q: "What is a function pointer?", a: "Points to a function. int(*fp)(int)=&add; Enables callbacks." },
        { q: "What is the preprocessor?", a: "Processes # directives before compile. #include, #define, #ifdef." },
        { q: "What is buffer overflow?", a: "Writing past array bounds — corrupts adjacent memory. Major security risk." },
        { q: "C storage classes?", a: "auto (default), static (persists), extern (defined elsewhere), register." },
        { q: "What is sizeof()?", a: "Returns size of type in bytes. sizeof(int) is typically 4 bytes." },
        { q: "What are header files?", a: ".h files with declarations. #include connects them. Enables code organization." },
    ],
    kotlin: [
        { q: "What is null safety?", a: "Kotlin has nullable (String?) vs non-null (String). Use ?. for safe calls." },
        { q: "What is a data class?", a: "data class User(val name:String). Auto-generates equals/hashCode/copy/toString." },
        { q: "What are extension functions?", a: "Add to existing classes: fun String.shout()=uppercase()+'!'" },
        { q: "What is a sealed class?", a: "Restricted subclass hierarchy. All subclasses in same file." },
        { q: "val vs var?", a: "val = immutable (read-only). var = mutable. Prefer val." },
        { q: "What are coroutines?", a: "Kotlin's async solution. Lightweight threads. launch, async, await, suspend." },
        { q: "Higher-order function?", a: "Takes or returns functions. list.filter{it>0} — filter takes a lambda." },
        { q: "What is smart casting?", a: "After is-check, Kotlin auto-casts. if(x is String){x.length} — no cast needed." },
        { q: "What is the Elvis operator?", a: "?: gives default for null. val len = name?.length ?: 0" },
        { q: "What is a companion object?", a: "Singleton inside a class, like Java static. Accessed via class name." },
    ],
    go: [
        { q: "What are goroutines?", a: "Lightweight threads by Go runtime. Start with 'go': go myFunc()" },
        { q: "What are channels?", a: "Goroutine communication conduits. Send: ch<-val. Receive: val=<-ch" },
        { q: "What is defer?", a: "Defers call until function returns. LIFO order. Used for cleanup." },
        { q: "Go interfaces?", a: "Implicit — if type has required methods, it implements the interface." },
        { q: "What is a slice?", a: "Dynamic array view. Has len and cap. make([]int, 5)" },
        { q: "Error handling in Go?", a: "Functions return error as last value. Check: if err != nil. No exceptions." },
        { q: "What is a struct method?", a: "Function with receiver: func(u User) Greet() string." },
        { q: "What is init()?", a: "Called automatically before main(). Used for package initialization." },
        { q: "What is a map?", a: "Key-value store: map[string]int{}. Check: val,ok:=m[key]" },
        { q: "What is composition in Go?", a: "Go uses embedding, not inheritance. Embed types in structs." },
    ]
};

// ─── LEVEL DATA ──────────────────────────────
function buildLevels(lang) {
    const base = {
        python: [
            { t: "Hello Crewmate", d: "Print 'Hello, Crewmate!' to the console.", h: "Use: print('Hello, Crewmate!')", a: "print" },
            { t: "Power Up", d: "Calculate and print 2 to the power of 8.", h: "Python uses ** for exponents: print(2**8)", a: "256" },
            { t: "Make a List", d: "Create a list of 3 planet names and print the second one.", h: "list = ['Mars','Venus','Jupiter']\nprint(list[1])", a: "[" },
            { t: "Loop Mission", d: "Use a for loop to print numbers 1 through 5.", h: "for i in range(1, 6):\n    print(i)", a: "for" },
            { t: "If/Else Check", d: "Print 'Even' if 42 is even, else print 'Odd'.", h: "if 42 % 2 == 0:\n    print('Even')", a: "if" },
            { t: "Define Function", d: "Write a function 'add' that returns the sum of two numbers.", h: "def add(a, b):\n    return a + b", a: "def" },
            { t: "Dict Mission", d: "Create a dict with keys 'name' and 'role'. Print the name.", h: "d = {'name':'Alice', 'role':'Engineer'}\nprint(d['name'])", a: "{" },
            { t: "String Slice", d: "Print first 5 characters of 'crewmate'.", h: "print('crewmate'[0:5])", a: "0:5" },
            { t: "List Comp", d: "Use list comprehension to get squares of 0 through 4.", h: "result = [x**2 for x in range(5)]", a: "**2" },
            { t: "Try/Except", d: "Handle a ZeroDivisionError when dividing 10 by 0.", h: "try:\n    result = 10/0\nexcept ZeroDivisionError:\n    print('Cannot divide!')", a: "except" },
        ],
        javascript: [
            { t: "Console Ready", d: "Print 'Crewmate Online!' to the browser console.", h: "console.log('Crewmate Online!')", a: "log" },
            { t: "Const Variable", d: "Declare a constant 'shipName' with value 'Skeld'.", h: "const shipName = 'Skeld';", a: "const" },
            { t: "Arrow Function", d: "Write an arrow function that doubles a number.", h: "const double = (n) => n * 2;", a: "=>" },
            { t: "Array Filter", d: "Filter only even numbers from [1,2,3,4,5,6].", h: "const evens = [1,2,3,4,5,6].filter(x => x % 2 === 0);", a: "filter" },
            { t: "Template Literal", d: "Use a template literal to say hello to a variable 'name'.", h: "const msg = `Hello, ${name}!`;", a: "${" },
            { t: "DOM Target", d: "Change text of element id='task' to 'Done!'.", h: "document.getElementById('task').textContent = 'Done!';", a: "getElementById" },
            { t: "Spread Operator", d: "Merge two arrays [1,2] and [3,4] using spread.", h: "const merged = [...[1,2], ...[3,4]];", a: "..." },
            { t: "Destructuring", d: "Destructure 'name' and 'age' from an object.", h: "const {name, age} = person;", a: "{" },
            { t: "Async Fetch", d: "Write a fetch call to 'https://api.example.com/users'.", h: "fetch('https://api.example.com/users')\n  .then(r => r.json())\n  .then(data => console.log(data));", a: "fetch" },
            { t: "Class Creation", d: "Create a class 'Crewmate' with name and color in constructor.", h: "class Crewmate {\n  constructor(name, color) {\n    this.name = name;\n    this.color = color;\n  }\n}", a: "class" },
        ]
    };
    const src = base[lang] || base.python;
    return Array.from({ length: 50 }, (_, i) => i < src.length ? { title: src[i].t, desc: src[i].d, hint: src[i].h, ans: src[i].a } : {
        title: `Level ${i + 1}`,
        desc: `${LANGS[lang].name} Challenge ${i + 1}: Implement a solution using ${['recursion', 'loops', 'functions', 'classes', 'error handling', 'data structures', 'algorithms', 'OOP', 'patterns', 'optimization'][i % 10]} concepts.`,
        hint: `Break the problem into smaller steps. Think about the core syntax.`,
        ans: `${i}`
    });
}

// ─── APP STATE ───────────────────────────────
let CU = null;
let mcqS = { qs: [], cur: 0, score: 0, numQ: 5, tid: null, tLeft: 30 };
let flashS = { cards: [], idx: 0, known: [] };
let notesS = { notes: [], cur: -1 };

// ─── NAVIGATION ──────────────────────────────
function nav(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const target = document.getElementById('page-' + page);
    if (!target) { toast('Page not found', 'r'); return; }
    target.classList.add('active');
    document.querySelectorAll('.nav-btn[data-page]').forEach(b => b.classList.toggle('active', b.dataset.page === page));
    document.getElementById('tbTitle').textContent = PT[page] || page.toUpperCase();
    if (page === 'levels') renderMap();
    if (page === 'flashcards') loadFlash();
    if (page === 'certs') renderCerts();
    if (page === 'profile') renderProfile();
    if (page === 'dashboard') renderDash();
}
document.querySelectorAll('.nav-btn[data-page]').forEach(b => b.addEventListener('click', () => {
    snd('nav'); nav(b.dataset.page);
}));

// ─── INIT ────────────────────────────────────
function init() {
    try {
        const uname = localStorage.getItem('cc_current_user');
        if (!uname) { window.location.href = 'auth.html'; return; }
        const users = JSON.parse(localStorage.getItem('cc_users') || '[]');
        CU = users.find(u => u.username === uname);
        if (!CU) { window.location.href = 'auth.html'; return; }
        CU.xp = CU.xp || 0; CU.level = CU.level || 1; CU.streak = CU.streak || 0;
        CU.certs = CU.certs || {}; CU.completedMCQ = CU.completedMCQ || {};
        CU.completedLevels = CU.completedLevels || {}; CU.notes = CU.notes || [];
        CU.streakHistory = CU.streakHistory || []; CU.avatar = CU.avatar || 'red';
        CU.joined = CU.joined || new Date().toISOString();
        const today = new Date().toDateString();
        if (CU.lastLogin !== today) {
            const yest = new Date(); yest.setDate(yest.getDate() - 1);
            if (CU.lastLogin !== yest.toDateString()) CU.streak = 0;
            CU.lastLogin = today; CU.dailyDone = false; saveUser();
        }
        if (CU.theme) document.documentElement.setAttribute('data-theme', CU.theme);
        renderSidebar(); renderDash(); renderDaily(); loadNotes();
        try {
            document.getElementById('mcqLang')?.addEventListener('change', renderMCQSidebar);
            document.getElementById('mcqDiff')?.addEventListener('change', renderMCQSidebar);
            document.getElementById('mcqLang')?.addEventListener('change', renderMCQSnapshot);
            document.getElementById('mcqDiff')?.addEventListener('change', renderMCQSnapshot);
            renderMCQSidebar();
        } catch (e) { }
        try { renderMCQSnapshot(); } catch (e) { }
        spawnParticles();
        try {
            fitShipMap();
            let shipResizeTO = null;
            window.addEventListener('resize', () => {
                clearTimeout(shipResizeTO);
                shipResizeTO = setTimeout(() => { try { fitShipMap(); } catch (e) { } }, 60);
            }, { passive: true });
        } catch (e) { }
        snd('welcome');
        toast('👾 Welcome, ' + CU.username + '!', 'g');
    } catch (e) { console.error(e); toast('Error loading. Please re-login.', 'r'); }
}
function pad(n) { return String(n).padStart(2, '0'); }
function saveUser() {
    const users = JSON.parse(localStorage.getItem('cc_users') || '[]');
    const i = users.findIndex(u => u.username === CU.username);
    if (i >= 0) { users[i] = CU; localStorage.setItem('cc_users', JSON.stringify(users)); }
}
function addXP(n, ev) {
    const prevLevel = CU.level;
    CU.xp += n; CU.level = Math.floor(CU.xp / 500) + 1; saveUser(); updateSB();
    snd('xp');
    if (ev) showXPPopup(n, ev.clientX || window.innerWidth / 2, ev.clientY || 100);
    toast('+' + n + ' XP! 🌟', 'y');
    try { renderMCQSnapshot(); } catch (e) { }
    const tbXP = document.getElementById('tbXP');
    if (tbXP) tbXP.textContent = '⚡ ' + CU.xp + ' XP';
    if (CU.level > prevLevel) { setTimeout(() => { snd('levelup'); confetti(); toast('🎉 LEVEL UP! LVL ' + CU.level, 'y'); }, 300); }
    const fill = document.getElementById('xpFill');
    fill.classList.remove('flash'); void fill.offsetWidth; fill.classList.add('flash');
    setTimeout(() => fill.classList.remove('flash'), 700);
}
function updateSB() {
    document.getElementById('sbXP').textContent = CU.xp + ' XP';
    document.getElementById('xpFill').style.width = ((CU.xp % 500) / 5) + '%';
}

// ─── SIDEBAR ─────────────────────────────────
function renderSidebar() {
    const col = CC[CU.avatar] || '#c51111';
    document.getElementById('sbCrew').innerHTML = svg(col, 32);
    document.getElementById('sbAvatar').innerHTML = svg(col, 42);
    document.getElementById('sbName').textContent = CU.username.toUpperCase();
    updateSB();
    document.getElementById('streakPill').textContent = '🔥 ' + CU.streak + ' DAYS';
}

// ─── THEME ───────────────────────────────────
function toggleTheme() {
    const t = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', t); CU.theme = t; saveUser();
}

// ─── SOUND ENGINE ────────────────────────────
const AC = new (window.AudioContext || window.webkitAudioContext)();
function snd(type) {
    try {
        const g = AC.createGain(); g.connect(AC.destination);
        const now = AC.currentTime;
        const play = (freq, dur, vol = .18, wave = 'sine', startT = 0) => {
            const o = AC.createOscillator(), gn = AC.createGain();
            o.connect(gn); gn.connect(g);
            o.type = wave; o.frequency.value = freq;
            gn.gain.setValueAtTime(vol, now + startT);
            gn.gain.exponentialRampToValueAtTime(.001, now + startT + dur);
            o.start(now + startT); o.stop(now + startT + dur + .01);
        };
        switch (type) {
            case 'welcome': play(261, .3, .1, 'sine', 0); play(329, .3, .1, 'sine', .08); play(392, .3, .1, 'sine', .16); play(523, .5, .12, 'sine', .24); break;
            case 'correct': play(523, .15, .2, 'square', 0); play(659, .15, .2, 'square', .12); play(784, .4, .2, 'square', .24); break;
            case 'wrong': play(300, .08, .2, 'sawtooth', 0); play(200, .08, .2, 'sawtooth', .1); play(120, .3, .2, 'sawtooth', .2); break;
            case 'click': play(800, .05, .08, 'sine'); break;
            case 'nav': play(440, .06, .07, 'sine', 0); play(550, .08, .07, 'sine', .04); break;
            case 'xp': play(880, .06, .12, 'sine', 0); play(1100, .06, .12, 'sine', .05); play(1320, .2, .1, 'sine', .1); break;
            case 'flip': {
                const buf = AC.createBuffer(1, AC.sampleRate * .15, AC.sampleRate);
                const d = buf.getChannelData(0);
                for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2) * .3;
                const src = AC.createBufferSource(); src.buffer = buf; src.connect(g); src.start(); break;
            }
            case 'levelup': [523, 659, 784, 1047].forEach((f, i) => play(f, .2, .15, 'square', i * .12)); break;
            case 'unlock': play(440, .1, .12, 'sine', 0); play(554, .1, .12, 'sine', .1); play(659, .25, .12, 'sine', .2); break;
            case 'tick': play(1200, .03, .05, 'sine'); break;
            case 'urgent': play(600, .08, .1, 'sawtooth', 0); play(400, .08, .1, 'sawtooth', .1); break;
            case 'daily': [392, 494, 587, 784].forEach((f, i) => play(f, .15, .14, 'sine', i * .1)); break;
            case 'streak': play(660, .1, .15, 'sine', 0); play(880, .1, .15, 'sine', .1); play(1100, .4, .12, 'sine', .2); break;
        }
    } catch (e) { }
}
document.addEventListener('click', () => { if (AC.state === 'suspended') AC.resume(); }, { once: true });

// ─── RIPPLE ──────────────────────────────────
function addRipple(e) {
    const btn = e.currentTarget;
    const r = document.createElement('span'); r.className = 'ripple-el';
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    r.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - rect.left - size / 2}px;top:${e.clientY - rect.top - size / 2}px;`;
    btn.appendChild(r); setTimeout(() => r.remove(), 600);
}
document.querySelectorAll('.btn-p,.btn-out').forEach(b => b.addEventListener('click', addRipple));

// ─── XP POPUP ────────────────────────────────
function showXPPopup(n, x, y) {
    const el = document.createElement('div');
    el.className = 'xp-popup'; el.textContent = '+' + n + ' XP ⭐';
    el.style.cssText = `left:${x}px;top:${y}px;`;
    document.body.appendChild(el); setTimeout(() => el.remove(), 2000);
}

// ─── PARTICLES ───────────────────────────────
function spawnParticles() {
    const emojis = ['⭐', '🚀', '👾', '⚡', '💫', '🌟', '🔮'];
    for (let i = 0; i < 12; i++) {
        const el = document.createElement('div'); el.className = 'particle';
        el.textContent = emojis[i % emojis.length];
        el.style.cssText = `left:${Math.random() * 100}vw;top:${Math.random() * 100}vh;animation-delay:${Math.random() * 3}s;animation-duration:${3 + Math.random() * 3}s;font-size:${.7 + Math.random() * .6}rem;opacity:${.15 + Math.random() * .2};`;
        document.body.appendChild(el);
    }
}

// ─── DASHBOARD ───────────────────────────────
function renderDash() {
    document.getElementById('wName').textContent = CU.username.toUpperCase();
    // XP + level summary
    const nextLevelXP = (Math.floor(CU.xp / 500) + 1) * 500;
    const curLevelBase = Math.floor(CU.xp / 500) * 500;
    const inLevelXP = CU.xp - curLevelBase;
    const inLevelNeeded = nextLevelXP - curLevelBase;
    const pctInLevel = Math.max(0, Math.min(100, (inLevelXP / inLevelNeeded) * 100 || 0));
    const badge = document.getElementById('levelBadge');
    if (badge) badge.textContent = `LEVEL ${CU.level} • SPACE CADET`;
    const xpSummary = document.getElementById('xpSummary');
    if (xpSummary) xpSummary.textContent = `${inLevelXP} / ${inLevelNeeded} XP`;
    const xpTrack = document.getElementById('xpTrackFill');
    if (xpTrack) {
        xpTrack.classList.remove('is-animating');
        // Force reflow so animation can restart
        void xpTrack.offsetWidth;
        xpTrack.style.width = pctInLevel + '%';
        xpTrack.classList.add('is-animating');
    }
    document.getElementById('dailyQuick').textContent = CU.dailyDone ? '✅ Daily complete! See you tomorrow.' : '⚡ Challenge awaiting — keep your streak!';
    const lvls = Object.values(CU.completedLevels).reduce((a, b) => a + (b?.length || 0), 0);
    document.getElementById('statGrid').innerHTML = [
        { icon: '⚡', val: CU.xp, lbl: 'TOTAL XP' },
        { icon: '🔥', val: CU.streak, lbl: 'STREAK' },
        { icon: '📊', val: CU.level, lbl: 'RANK LVL' },
        { icon: '🗺️', val: lvls, lbl: 'LEVELS DONE' },
    ].map(s => `<div class="stat-card"><div class="stat-icon">${s.icon}</div><div class="stat-val" data-target="${s.val}">0</div><div class="stat-lbl">${s.lbl}</div></div>`).join('');
    // Animate stat numbers with smooth easing
    const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
    document.querySelectorAll('.stat-val').forEach(el => {
        const target = Number(el.dataset.target || 0);
        const duration = 600; // ms
        const start = performance.now();

        function tick(now) {
            const elapsed = now - start;
            const t = Math.min(1, elapsed / duration);
            const eased = easeOutCubic(t);
            const value = Math.round(target * eased);
            el.textContent = value;
            if (t < 1) requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
    });

    document.getElementById('dashLangs').innerHTML = Object.entries(LANGS).map(([id, L]) => {
        const done = (CU.completedLevels[id] || []).length, pct = Math.round(done / 50 * 100);
        const locked = pct === 0;
        return `<div class="lang-card${locked ? ' lang-card-locked' : ''}" onclick="nav('levels');document.getElementById('lvlLang').value='${id}';renderMap()">
      <div class="lang-emoji">${L.emoji}</div><div class="lang-name">${L.name}</div>
      <div class="prog-bar"><div class="prog-fill" style="width:${pct}%;background:${L.color}"></div></div>
      <div style="font-family:'Share Tech Mono';font-size:.88rem;color:var(--grey);margin-top:.28rem">${locked ? 'LOCKED' : pct + '% done'}</div>
      ${locked ? '<div style="margin-top:.3rem;font-size:.8rem;opacity:.9">🔒</div>' : ''}
    </div>`;
    }).join('');
    buildCal('streakCal');
}
function buildCal(id) {
    const el = document.getElementById(id); if (!el) return;
    el.innerHTML = ''; const today = new Date();
    for (let i = 29; i >= 0; i--) {
        const d = new Date(today); d.setDate(d.getDate() - i);
        const div = document.createElement('div');
        div.className = 's-day' + (i === 0 ? ' today' : (CU.streakHistory || []).includes(d.toDateString()) ? ' done' : '');
        div.title = d.toDateString(); el.appendChild(div);
    }
}

// ─── MCQ ─────────────────────────────────────
document.getElementById('numRow').addEventListener('click', e => {
    const chip = e.target.closest('.num-chip'); if (!chip) return;
    document.querySelectorAll('.num-chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    try { renderMCQSidebar(); } catch (e) { }
    try { renderMCQSnapshot(); } catch (e) { }
});
function getN() { return parseInt(document.querySelector('.num-chip.active')?.dataset.n || 5); }

function startMCQ() {
    snd('unlock');
    const lang = document.getElementById('mcqLang').value, diff = document.getElementById('mcqDiff').value;
    let bank = diff === 'mixed' ? [...(MCQ[lang]?.easy || []), ...(MCQ[lang]?.medium || []), ...(MCQ[lang]?.hard || [])] : MCQ[lang]?.[diff] || [];
    if (!bank.length) { toast('No questions!', 'r'); return; }
    const qs = [...bank].sort(() => Math.random() - .5).slice(0, getN());
    mcqS = { qs, cur: 0, score: 0, numQ: qs.length, tid: null, tLeft: 30 };
    document.getElementById('mcqCfg').style.display = 'none';
    const tips = document.getElementById('mcqTips');
    if (tips) tips.style.display = 'none';
    const snap = document.getElementById('mcqSnap');
    if (snap) snap.style.display = 'none';
    document.getElementById('mcqArena').style.display = 'block';
    document.getElementById('mcqRes').style.display = 'none';
    document.getElementById('langTag').textContent = LANGS[lang].name.toUpperCase();
    renderQ();
}
function getDiff(i) { const d = document.getElementById('mcqDiff').value; return d !== 'mixed' ? d : i < 5 ? 'easy' : i < 10 ? 'medium' : 'hard'; }
function renderQ() {
    const q = mcqS.qs[mcqS.cur], diff = getDiff(mcqS.cur);
    document.getElementById('mcqCtr').textContent = 'Q ' + (mcqS.cur + 1) + '/' + mcqS.numQ;
    document.getElementById('mcqSc').textContent = 'SCORE: ' + mcqS.score;
    document.getElementById('mcqProgF').style.width = (mcqS.cur / mcqS.numQ * 100) + '%';
    const dt = document.getElementById('dTag'); dt.textContent = diff.toUpperCase(); dt.className = 'diff-tag d-' + diff;
    document.getElementById('mcqQ').textContent = q.q;
    document.getElementById('mcqEx').style.display = 'none';
    document.querySelector('.mcq-next').style.display = 'none';
    document.getElementById('mcqOpts').innerHTML = q.opts.map((o, i) => `<button class="mcq-opt" onclick="ansQ(${i})">${String.fromCharCode(65 + i)}. ${o}</button>`).join('');
    clearInterval(mcqS.tid);
    mcqS.tLeft = diff === 'hard' ? 20 : diff === 'medium' ? 30 : 45;
    updTmr();
    mcqS.tid = setInterval(() => { mcqS.tLeft--; updTmr(); if (mcqS.tLeft <= 0) { clearInterval(mcqS.tid); ansQ(-1); } }, 1000);
}
function updTmr() {
    const e = document.getElementById('mcqTmr');
    e.textContent = mcqS.tLeft + 's';
    if (mcqS.tLeft <= 5) { e.style.color = 'var(--red)'; e.classList.add('urgent'); if (mcqS.tLeft > 0) snd('urgent'); }
    else if (mcqS.tLeft <= 10) { e.style.color = 'var(--yellow)'; e.classList.remove('urgent'); if (mcqS.tLeft % 2 === 0) snd('tick'); }
    else { e.style.color = 'var(--cyan)'; e.classList.remove('urgent'); }
}
function ansQ(chosen) {
    clearInterval(mcqS.tid);
    const q = mcqS.qs[mcqS.cur], opts = document.querySelectorAll('.mcq-opt');
    opts.forEach(o => o.disabled = true);
    const ok = chosen === q.ans;
    if (chosen >= 0) opts[chosen].classList.add(ok ? 'correct' : 'wrong');
    if (!ok && q.ans < opts.length) opts[q.ans].classList.add('correct');
    const arena = document.getElementById('mcqArena');
    if (ok) { mcqS.score++; snd('correct'); arena.classList.add('correct-bg'); setTimeout(() => arena.classList.remove('correct-bg'), 500); }
    else { snd('wrong'); arena.classList.add('wrong-bg'); setTimeout(() => arena.classList.remove('wrong-bg'), 500); arena.style.animation = 'shake .4s ease'; setTimeout(() => arena.style.animation = '', 400); }
    const ex = document.getElementById('mcqEx'); ex.textContent = '💡 ' + q.ex; ex.style.display = 'block';
    document.querySelector('.mcq-next').style.display = 'block';
}
function nextQ() { mcqS.cur++; if (mcqS.cur >= mcqS.numQ) endMCQ(); else renderQ(); }
function endMCQ() {
    clearInterval(mcqS.tid);
    document.getElementById('mcqArena').style.display = 'none';
    document.getElementById('mcqRes').style.display = 'block';
    document.getElementById('mcqRes').style.animation = 'pop-in .5s ease';
    snd('levelup');
    const pct = Math.round(mcqS.score / mcqS.numQ * 100);
    if (pct === 100) setTimeout(confetti, 400);
    document.getElementById('resScore').textContent = mcqS.score + '/' + mcqS.numQ;
    document.getElementById('resMsg').textContent = ['Keep going!', 'Getting better!', 'Decent work!', 'Good job! 👍', 'Great work! 🚀', 'PERFECT! 🏆'][Math.min(5, Math.floor(pct / 20))];
    const d = document.getElementById('mcqDiff').value;
    const mult = d === 'hard' ? 3 : d === 'medium' ? 2 : d === 'mixed' ? 2 : 1;
    const xp = mcqS.score * 10 * mult;
    document.getElementById('resXP').textContent = '+' + xp + ' XP EARNED';
    addXP(xp);

    // Save best run (per language/difficulty/question count)
    try {
        const lang = document.getElementById('mcqLang').value;
        const key = `${lang}:${d}:${mcqS.numQ}`;
        CU.bestMCQ = CU.bestMCQ || {};
        const prev = CU.bestMCQ[key] || { pct: 0 };
        if (pct > (prev.pct || 0)) {
            CU.bestMCQ[key] = { pct, score: mcqS.score, total: mcqS.numQ, ts: Date.now() };
            saveUser();
        }
        renderMCQSidebar();
    } catch (e) { }
}
function resetMCQ() {
    document.getElementById('mcqCfg').style.display = 'block';
    document.getElementById('mcqArena').style.display = 'none';
    document.getElementById('mcqRes').style.display = 'none';
    const tips = document.getElementById('mcqTips');
    if (tips) tips.style.display = 'block';
    const snap = document.getElementById('mcqSnap');
    if (snap) snap.style.display = 'block';
    renderMCQSidebar();
    try { renderMCQSnapshot(); } catch (e) { }
}

function renderMCQSidebar() {
    const lang = document.getElementById('mcqLang')?.value || 'python';
    const diff = document.getElementById('mcqDiff')?.value || 'easy';
    const num = getN();

    const L = LANGS[lang] || { name: 'Python', emoji: '🐍' };
    const diffLabel = { easy: 'Easy', medium: 'Medium', hard: 'Hard', mixed: 'Mixed' }[diff] || diff;
    const timePerQ = diff === 'hard' ? 20 : diff === 'medium' ? 30 : diff === 'easy' ? 45 : 30;
    const mult = diff === 'hard' ? 3 : diff === 'medium' ? 2 : diff === 'easy' ? 1 : 2;
    const maxXP = num * 10 * mult;

    const set = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    set('mcqMetaLang', `${L.emoji} ${L.name}`);
    set('mcqMetaDiff', diffLabel.toUpperCase());
    set('mcqMetaNum', `${num}`);
    set('mcqMetaTime', `${timePerQ}s`);
    set('mcqMetaXP', `UP TO ${maxXP} XP`);

    const bestEl = document.getElementById('mcqBest');
    if (bestEl && window.CU) {
        const key = `${lang}:${diff}:${num}`;
        const best = (CU.bestMCQ || {})[key];
        if (!best) bestEl.textContent = 'No runs yet. Start your first battle.';
        else {
            const when = new Date(best.ts || Date.now()).toLocaleDateString();
            bestEl.textContent = `Best: ${best.score}/${best.total} (${best.pct}%) • ${when}`;
        }
    }
}

function renderMCQSnapshot() {
    if (!window.CU) return;
    const xp = document.getElementById('mcqSnapXP');
    const st = document.getElementById('mcqSnapStreak');
    const lv = document.getElementById('mcqSnapLvl');
    if (xp) xp.textContent = CU.xp || 0;
    if (st) st.textContent = (CU.streak || 0) + ' DAYS';
    if (lv) lv.textContent = CU.level || 1;

    const note = document.getElementById('mcqSnapNote');
    if (note) {
        const diff = document.getElementById('mcqDiff')?.value || 'easy';
        const msg = diff === 'hard'
            ? 'Hard mode is high risk, high XP. Stay calm and read carefully.'
            : diff === 'medium'
                ? 'Medium mode is the best balance of speed + learning.'
                : diff === 'mixed'
                    ? 'Mixed mode is best for XP farming and real variety.'
                    : 'Easy mode warms you up. Build accuracy, then level up the difficulty.';
        note.textContent = msg;
    }
}

// ─── LEVEL MAP (AMONG US SHIP) ───────────────
const SHIP_ROOMS = [
    { id: 'cafeteria', name: 'CAFETERIA', x: 310, y: 20, w: 160, h: 100, color: '#00b4d8', levels: [0, 1, 2, 3, 4] },
    { id: 'weapons', name: 'WEAPONS', x: 530, y: 20, w: 130, h: 80, color: '#f9c22e', levels: [5, 6, 7, 8, 9] },
    { id: 'o2', name: 'O2', x: 190, y: 70, w: 100, h: 70, color: '#19ac45', levels: [10, 11, 12, 13, 14] },
    { id: 'nav', name: 'NAVIGATION', x: 690, y: 20, w: 155, h: 100, color: '#7f52ff', levels: [15, 16, 17, 18, 19] },
    { id: 'shields', name: 'SHIELDS', x: 670, y: 165, w: 150, h: 80, color: '#ed54ba', levels: [20, 21, 22, 23, 24] },
    { id: 'comms', name: 'COMMS', x: 620, y: 430, w: 130, h: 80, color: '#ef7d0e', levels: [25, 26, 27, 28, 29] },
    { id: 'storage', name: 'STORAGE', x: 360, y: 390, w: 160, h: 100, color: '#c51111', levels: [30, 31, 32, 33, 34] },
    { id: 'admin', name: 'ADMIN', x: 560, y: 270, w: 120, h: 80, color: '#00b4d8', levels: [35, 36, 37, 38, 39] },
    { id: 'electrical', name: 'ELECTRICAL', x: 130, y: 340, w: 130, h: 80, color: '#f9c22e', levels: [40, 41, 42, 43, 44] },
    { id: 'reactor', name: 'REACTOR', x: 20, y: 200, w: 140, h: 120, color: '#c51111', levels: [45, 46, 47, 48, 49] },
];
const CORRIDORS = [
    ['cafeteria', 'weapons'], ['weapons', 'nav'], ['cafeteria', 'o2'],
    ['cafeteria', 'shields'], ['nav', 'shields'], ['shields', 'comms'],
    ['comms', 'storage'], ['storage', 'admin'], ['admin', 'shields'],
    ['storage', 'electrical'], ['electrical', 'reactor'], ['o2', 'reactor'],
];

const SHIP_BASE_W = 860;
const SHIP_BASE_H = 580;

function hexToRgb(hex) {
    const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return `${r},${g},${b}`;
}

function fitShipMap() {
    const wrap = document.getElementById('shipMapWrap');
    const map = document.getElementById('shipMap');
    if (!wrap || !map) return;

    const w = wrap.clientWidth || SHIP_BASE_W;
    const scale = Math.min(1.35, Math.max(0.82, w / SHIP_BASE_W));
    const scaledW = SHIP_BASE_W * scale;

    map.style.transformOrigin = 'top left';
    map.style.transform = `scale(${scale})`;
    map.style.left = Math.max(0, Math.floor((w - scaledW) / 2)) + 'px';
    map.style.top = '0px';
    wrap.style.height = Math.ceil(SHIP_BASE_H * scale) + 'px';
}

function renderMap() {
    const lang = document.getElementById('lvlLang').value;
    const done = CU.completedLevels[lang] || [];
    const lvls = buildLevels(lang);
    document.getElementById('lvlProg').textContent = done.length + ' / 50 done';

    const canvas = document.getElementById('starCanvas');
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.floor(SHIP_BASE_W * dpr);
    canvas.height = Math.floor(SHIP_BASE_H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#04080f'; ctx.fillRect(0, 0, SHIP_BASE_W, SHIP_BASE_H);
    for (let i = 0; i < 180; i++) {
        const x = Math.random() * SHIP_BASE_W, y = Math.random() * SHIP_BASE_H, r = Math.random() * 1.4 + .3;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${Math.random() * .7 + .2})`; ctx.fill();
    }

    const svgEl = document.getElementById('shipSVG');
    let svgContent = `<defs>
    <filter id="glow"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="roomglow"><feGaussianBlur stdDeviation="6" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>`;

    CORRIDORS.forEach(([a, b]) => {
        const rA = SHIP_ROOMS.find(r => r.id === a), rB = SHIP_ROOMS.find(r => r.id === b);
        if (!rA || !rB) return;
        const ax = rA.x + rA.w / 2, ay = rA.y + rA.h / 2, bx = rB.x + rB.w / 2, by = rB.y + rB.h / 2;
        svgContent += `<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="rgba(0,180,216,0.13)" stroke-width="10" stroke-linecap="round"/>`;
        svgContent += `<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="rgba(0,180,216,0.34)" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="8,6" filter="url(#glow)"/>`;
        const mx = (ax + bx) / 2, my = (ay + by) / 2;
        svgContent += `<circle cx="${mx}" cy="${my}" r="5" fill="#1a2540" stroke="rgba(0,180,216,0.5)" stroke-width="1.5"/>`;
        svgContent += `<text x="${mx}" y="${my + 1}" text-anchor="middle" dominant-baseline="middle" font-size="6" fill="rgba(0,180,216,0.7)">⚡</text>`;
    });
    svgEl.innerHTML = svgContent;

    const roomsEl = document.getElementById('shipRooms');
    roomsEl.innerHTML = '';

    SHIP_ROOMS.forEach(room => {
        const roomLvls = room.levels.map(i => ({ idx: i, lvl: lvls[i] }));
        const roomDone = roomLvls.filter(l => done.includes(l.idx)).length;
        const roomTotal = roomLvls.length;
        const allDone = roomDone === roomTotal;
        const firstLvlIdx = room.levels[0];
        const isUnlocked = firstLvlIdx === 0 || done.includes(firstLvlIdx - 1) || done.some(d => room.levels.includes(d));
        const pct = Math.round(roomDone / roomTotal * 100);

        const div = document.createElement('div');
        div.style.cssText = `position:absolute;left:${room.x}px;top:${room.y}px;width:${room.w}px;height:${room.h}px;`;

        const borderCol = allDone ? 'var(--green)' : isUnlocked ? room.color : 'rgba(255,255,255,0.08)';
        const bgCol = allDone ? 'rgba(25,172,69,0.12)' : isUnlocked ? `rgba(${hexToRgb(room.color)},0.08)` : 'rgba(0,0,0,0.3)';

        div.innerHTML = `
      <div class="ship-room ${isUnlocked ? 'open' : ''} ${allDone ? 'done' : ''}"
           style="width:100%;height:100%;border:2px solid ${borderCol};border-radius:10px;background:${bgCol};
                  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.3rem;
                  cursor:${isUnlocked ? 'pointer' : 'not-allowed'};transition:all .25s;position:relative;overflow:hidden;
                  ${isUnlocked ? `box-shadow:0 0 18px rgba(${hexToRgb(room.color)},0.2);` : ''}"
           onclick="${isUnlocked ? `openRoomPanel('${room.id}','${lang}')` : ''}"
           onmouseover="this.style.transform='scale(1.04)'"
           onmouseout="this.style.transform='scale(1)'">
        <div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(255,255,255,0.015) 3px,rgba(255,255,255,0.015) 4px);pointer-events:none;border-radius:8px;"></div>
        ${allDone ? `<div style="position:absolute;top:4px;right:6px;font-size:.55rem;color:var(--green);font-family:'Press Start 2P'">✓</div>` : ''}
        ${!isUnlocked ? `<div style="font-size:1.1rem">🔒</div>` : ''}
        <div style="font-family:'Press Start 2P';font-size:.38rem;color:${isUnlocked ? room.color : 'var(--grey)'};text-align:center;letter-spacing:1px;line-height:1.6;padding:0 .4rem;">${room.name}</div>
        ${isUnlocked ? `
          <div style="font-family:'Share Tech Mono';font-size:.72rem;color:var(--grey)">${roomDone}/${roomTotal} done</div>
          <div style="width:70%;height:3px;background:rgba(255,255,255,0.08);border-radius:2px;margin-top:.2rem;">
            <div style="width:${pct}%;height:100%;background:${allDone ? 'var(--green)' : room.color};border-radius:2px;transition:width .4s;"></div>
          </div>
          <div style="display:flex;gap:.3rem;flex-wrap:wrap;justify-content:center;margin-top:.35rem;padding:0 .3rem;">
            ${room.levels.map(i => {
            const isDone = done.includes(i), isLkd = i > 0 && !done.includes(i - 1) && !done.includes(i);
            return `<div style="width:14px;height:14px;border-radius:50%;background:${isDone ? 'var(--green)' : isLkd ? 'rgba(255,255,255,.1)' : room.color};border:1px solid ${isDone ? 'var(--green)' : isLkd ? 'rgba(255,255,255,.15)' : room.color};opacity:${isDone ? 1 : .7};font-size:.42rem;display:flex;align-items:center;justify-content:center;color:${isDone ? 'var(--bg)' : 'transparent'}">${isDone ? '✓' : ''}</div>`;
        }).join('')}
          </div>
        ` : `<div style="font-family:'Share Tech Mono';font-size:.72rem;color:var(--grey)">LOCKED</div>`}
      </div>`;
        roomsEl.appendChild(div);
    });

    spawnShipCrew(lang, done);
    fitShipMap();
}

let crewWalkInterval = null;
function spawnShipCrew(lang, done) {
    const crewEl = document.getElementById('shipCrew');
    const col = CC[CU.avatar] || '#c51111';
    crewEl.innerHTML = svg(col, 32);
    crewEl.style.left = '370px'; crewEl.style.top = '50px';
    clearInterval(crewWalkInterval);
    crewWalkInterval = setInterval(() => {
        const r = SHIP_ROOMS[Math.floor(Math.random() * SHIP_ROOMS.length)];
        crewEl.style.left = (r.x + r.w / 2 - 16) + 'px';
        crewEl.style.top = (r.y + r.h / 2 - 19) + 'px';
    }, 3000);
}

function openRoomPanel(roomId, lang) {
    snd('unlock');
    const room = SHIP_ROOMS.find(r => r.id === roomId); if (!room) return;
    const lvls = buildLevels(lang), done = CU.completedLevels[lang] || [];
    const el = document.createElement('div'); el.id = 'roomPanelWrap';
    el.innerHTML = `
    <div style="position:fixed;inset:0;background:rgba(0,0,0,.88);z-index:600;display:flex;align-items:center;justify-content:center;padding:1rem;backdrop-filter:blur(8px);" id="roomPanel" onclick="if(event.target===this)closeRoomPanel()">
      <div style="max-width:600px;width:100%;background:var(--panel2);border:2px solid ${room.color};border-radius:16px;padding:2rem;box-shadow:0 0 50px rgba(${hexToRgb(room.color)},0.3);max-height:90vh;overflow-y:auto;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.4rem;">
          <div>
            <div style="font-family:'Press Start 2P';font-size:.42rem;color:var(--grey);margin-bottom:.3rem">${LANGS[lang].emoji} ${LANGS[lang].name.toUpperCase()}</div>
            <div style="font-family:'Press Start 2P';font-size:.75rem;color:${room.color}">${room.name}</div>
          </div>
          <button onclick="closeRoomPanel()" style="padding:.4rem .9rem;background:var(--red);border:none;border-radius:6px;color:#fff;font-family:'Press Start 2P';font-size:.38rem;cursor:pointer;">✕ CLOSE</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:.75rem;">
          ${room.levels.map(i => {
        const lvl = lvls[i], isDone = done.includes(i), isLkd = i > 0 && !done.includes(i - 1) && !isDone;
        return `<div onclick="${!isLkd ? `closeRoomPanel();openPuzzle('${lang}',${i},buildLevels('${lang}'))` : ''}"
                       style="padding:1rem;border:1px solid ${isDone ? 'var(--green)' : isLkd ? 'rgba(255,255,255,.08)' : room.color};border-radius:9px;
                              background:${isDone ? 'rgba(25,172,69,.1)' : isLkd ? 'rgba(0,0,0,.2)' : `rgba(${hexToRgb(room.color)},0.07)`};
                              cursor:${isLkd ? 'not-allowed' : 'pointer'};transition:all .2s;text-align:center;"
                       onmouseover="if(!${isLkd})this.style.transform='translateY(-3px)'"
                       onmouseout="this.style.transform='translateY(0)'">
              <div style="font-size:1.4rem;margin-bottom:.4rem">${isDone ? '✅' : isLkd ? '🔒' : '⚡'}</div>
              <div style="font-family:'Press Start 2P';font-size:.38rem;color:${isDone ? 'var(--green)' : isLkd ? 'var(--grey)' : room.color};margin-bottom:.3rem">LVL ${i + 1}</div>
              <div style="font-family:'Share Tech Mono';font-size:.62rem;color:var(--grey);line-height:1.5">${lvl.title}</div>
              ${isDone ? '<div style="font-family:\'Share Tech Mono\';font-size:.6rem;color:var(--green);margin-top:.3rem">⭐ COMPLETE</div>' : ''}
            </div>`;
    }).join('')}
        </div>
      </div>
    </div>`;
    document.body.appendChild(el);
}
function closeRoomPanel() { const el = document.getElementById('roomPanelWrap'); if (el) el.remove(); }

// ─── PUZZLE MODAL ────────────────────────────
let activePZ = {};
function openPuzzle(lang, idx, lvls) {
    activePZ = { lang, idx, lvl: lvls[idx] };
    document.getElementById('pzTag').textContent = LANGS[lang].name.toUpperCase() + ' • LEVEL ' + (idx + 1);
    document.getElementById('pzTitle').textContent = lvls[idx].title;
    document.getElementById('pzDesc').textContent = lvls[idx].desc;
    document.getElementById('pzAns').value = '';
    document.getElementById('hintBox').style.display = 'none';
    document.getElementById('hintBox').textContent = '';
    const fb = document.getElementById('pzFb'); fb.style.display = 'none'; fb.className = 'pz-fb'; fb.textContent = '';
    document.getElementById('pzOverlay').classList.add('open');
}
function closePuzzle() { document.getElementById('pzOverlay').classList.remove('open'); }
function showHint() { const h = document.getElementById('hintBox'); h.textContent = '💡 ' + activePZ.lvl.hint; h.style.display = 'block'; }
function submitPuzzle() {
    const ans = document.getElementById('pzAns').value.trim();
    const ok = ans.toLowerCase().includes(activePZ.lvl.ans.toLowerCase());
    const fb = document.getElementById('pzFb'); fb.style.display = 'block';
    if (ok) {
        fb.className = 'pz-fb ok'; fb.textContent = '🎉 Correct! Well done, Crewmate! +50 XP';
        snd('levelup');
        const { lang, idx } = activePZ;
        if (!CU.completedLevels[lang]) CU.completedLevels[lang] = [];
        if (!CU.completedLevels[lang].includes(idx)) { CU.completedLevels[lang].push(idx); addXP(50); saveUser(); confetti(); }
        setTimeout(() => { closePuzzle(); closeRoomPanel(); renderMap(); }, 1800);
    } else {
        fb.className = 'pz-fb fail'; fb.textContent = '❌ Not quite. Re-read the description and use the hint!';
        beep(false);
    }
}

// ─── FLASHCARDS ──────────────────────────────
function loadFlash() {
    const lang = document.getElementById('flashLang').value;
    flashS.cards = CARDS[lang] || []; flashS.idx = 0; flashS.known = new Array(flashS.cards.length).fill(null);
    renderCard(); renderDots();
}
function renderCard() {
    const c = flashS.cards[flashS.idx]; if (!c) return;
    document.getElementById('cQ').textContent = c.q;
    document.getElementById('cA').textContent = c.a;
    document.getElementById('flashCtr').textContent = (flashS.idx + 1) + ' / ' + flashS.cards.length;
    document.getElementById('flashCard').classList.remove('flipped');
}
function flipCard() { snd('flip'); document.getElementById('flashCard').classList.toggle('flipped'); }
function prevFlash() { if (flashS.idx > 0) { flashS.idx--; renderCard(); renderDots(); } }
function nextFlash() { if (flashS.idx < flashS.cards.length - 1) { flashS.idx++; renderCard(); renderDots(); } }
function rateCard(known) {
    snd(known ? 'correct' : 'wrong');
    flashS.known[flashS.idx] = known; renderDots(); nextFlash();
    if (flashS.known.every(k => k !== null)) { snd('daily'); toast('Deck complete! +20 XP 🎉', 'y'); addXP(20); }
}
function renderDots() {
    document.getElementById('flashDots').innerHTML = flashS.known.map((k, i) =>
        `<div class="f-dot${k === true ? ' known' : k === false ? ' unk' : ''}${i === flashS.idx ? ' cur' : ''}" onclick="flashS.idx=${i};renderCard();renderDots();" title="Card ${i + 1}"></div>`
    ).join('');
}

// ─── DAILY CHALLENGE ─────────────────────────
function renderDaily() {
    const day = new Date().getDate();
    const allQ = [...MCQ.python.easy, ...MCQ.javascript.easy, ...MCQ.python.medium];
    const q = allQ[day % allQ.length];
    document.getElementById('dailyQ').textContent = q.q;
    document.getElementById('streakNum').textContent = '🔥 ' + CU.streak + ' Days';
    buildCal('dailyCal');
    const tick = () => {
        const m = new Date(); m.setHours(24, 0, 0, 0); const d = m - new Date();
        const el = document.getElementById('dCdown');
        if (el) el.textContent = pad(Math.floor(d / 3600000)) + ':' + pad(Math.floor(d % 3600000 / 60000)) + ':' + pad(Math.floor(d % 60000 / 1000));
    };
    tick(); setInterval(tick, 1000);
    const optsEl = document.getElementById('dailyOpts');
    if (CU.dailyDone) {
        optsEl.innerHTML = '<div style="color:var(--green);font-family:\'Share Tech Mono\';padding:.8rem;border:1px solid var(--green);border-radius:8px">✅ Completed! Come back tomorrow.</div>';
        return;
    }
    optsEl.innerHTML = q.opts.map((o, i) => `<button class="d-opt" onclick="ansDaily(${i},${q.ans},'${q.ex.replace(/'/g, "\\'")}')">${String.fromCharCode(65 + i)}. ${o}</button>`).join('');
}
function ansDaily(chosen, correct, ex) {
    if (CU.dailyDone) return;
    const opts = document.querySelectorAll('.d-opt'); opts.forEach(o => o.disabled = true);
    const ok = chosen === correct;
    if (chosen < opts.length) opts[chosen].classList.add(ok ? 'correct' : 'wrong');
    if (!ok && correct < opts.length) opts[correct].classList.add('correct');
    const fb = document.getElementById('dailyFb'); fb.style.display = 'block';
    if (ok) {
        fb.style.cssText = 'background:rgba(25,172,69,.1);border-left:3px solid var(--green);color:var(--green);padding:.85rem;border-radius:8px';
        fb.textContent = '🔥 Correct! Streak maintained! 💡 ' + ex;
        CU.dailyDone = true; CU.streak = (CU.streak || 0) + 1;
        if (!CU.streakHistory.includes(new Date().toDateString())) CU.streakHistory.push(new Date().toDateString());
        document.getElementById('streakNum').textContent = '🔥 ' + CU.streak + ' Days';
        document.getElementById('streakPill').textContent = '🔥 ' + CU.streak + ' DAYS';
        snd('streak'); addXP(100); saveUser(); buildCal('dailyCal');
        sfx('daily'); setTimeout(confetti, 300);
    } else {
        fb.style.cssText = 'background:rgba(197,17,17,.1);border-left:3px solid var(--red);color:var(--red);padding:.85rem;border-radius:8px';
        fb.textContent = '❌ Not quite! 💡 ' + ex; beep(false);
    }
}

// ─── NOTES ───────────────────────────────────
function loadNotes() { notesS.notes = CU.notes || []; notesS.cur = notesS.notes.length > 0 ? 0 : -1; renderNotesList(); if (notesS.cur >= 0) openNote(notesS.cur); }
function renderNotesList() {
    const el = document.getElementById('notesList');
    if (!notesS.notes.length) { el.innerHTML = '<div style="font-family:\'Share Tech Mono\';font-size:.82rem;color:var(--grey);text-align:center;margin-top:2rem">No notes yet.</div>'; return; }
    el.innerHTML = notesS.notes.map((n, i) => `<div class="note-item${i === notesS.cur ? ' active' : ''}" onclick="openNote(${i})"><div class="note-t">${n.title || 'Untitled'}</div><div class="note-p">${(n.body || '').slice(0, 40) || '...'}</div></div>`).join('');
}
function newNote() { notesS.notes.unshift({ title: 'New Note', body: '', date: Date.now() }); notesS.cur = 0; CU.notes = notesS.notes; saveUser(); renderNotesList(); openNote(0); }
function openNote(i) { notesS.cur = i; const n = notesS.notes[i]; document.getElementById('ntTitle').value = n.title || ''; document.getElementById('ntBody').value = n.body || ''; renderNotesList(); }
let stid = null;
function schedSave() {
    document.getElementById('saveLbl').textContent = 'Saving...'; clearTimeout(stid);
    stid = setTimeout(() => {
        if (notesS.cur < 0) return;
        notesS.notes[notesS.cur] = { ...notesS.notes[notesS.cur], title: document.getElementById('ntTitle').value, body: document.getElementById('ntBody').value };
        CU.notes = notesS.notes; saveUser(); renderNotesList(); document.getElementById('saveLbl').textContent = 'Saved ✓';
    }, 700);
}
function deleteNote() {
    if (notesS.cur < 0) return;
    notesS.notes.splice(notesS.cur, 1); CU.notes = notesS.notes; saveUser();
    notesS.cur = notesS.notes.length > 0 ? 0 : -1;
    renderNotesList();
    if (notesS.cur >= 0) openNote(notesS.cur);
    else { document.getElementById('ntTitle').value = ''; document.getElementById('ntBody').value = ''; }
}

// ─── CERTS ───────────────────────────────────
function renderCerts() {
    document.getElementById('certGrid').innerHTML = Object.entries(LANGS).map(([id, L]) => {
        const lvlDone = (CU.completedLevels[id] || []).length;
        const pct = Math.min(100, Math.round(lvlDone / 50 * 100));
        const earned = pct >= 100;
        if (earned && !CU.certs[id]) { CU.certs[id] = true; saveUser(); }
        return `<div class="cert-card">${earned ? '<div class="cert-earned-badge">★ EARNED</div>' : ''}
      <div class="cert-emoji">${L.emoji}</div>
      <div class="cert-name">${L.name.toUpperCase()}</div>
      <div class="cert-req">Complete all 50 levels</div>
      <div class="cert-bar"><div class="cert-fill" style="width:${pct}%"></div></div>
      <div class="cert-pct">${pct}% complete</div>
      ${earned ? `<button class="btn-p" style="margin-top:.9rem;font-size:.4rem" onclick="dlCert('${id}')">⬇ DOWNLOAD</button>` : ''}
    </div>`;
    }).join('');
}
function dlCert(lang) {
    const L = LANGS[lang], c = document.createElement('canvas');
    c.width = 800; c.height = 500; const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 800, 500); g.addColorStop(0, '#060a14'); g.addColorStop(1, '#0d1526');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 800, 500);
    ctx.strokeStyle = '#00b4d8'; ctx.lineWidth = 4; ctx.strokeRect(20, 20, 760, 460);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f9c22e'; ctx.font = 'bold 18px monospace'; ctx.fillText('CODECREW CERTIFICATE OF COMPLETION', 400, 90);
    ctx.font = '44px monospace'; ctx.fillText(L.emoji, 400, 160);
    ctx.fillStyle = '#e8f4fd'; ctx.font = 'bold 26px monospace'; ctx.fillText(L.name.toUpperCase() + ' PROGRAMMING', 400, 225);
    ctx.fillStyle = '#8892a4'; ctx.font = '15px monospace'; ctx.fillText('This certifies that', 400, 275);
    ctx.fillStyle = '#00b4d8'; ctx.font = 'bold 24px monospace'; ctx.fillText(CU.username.toUpperCase(), 400, 315);
    ctx.fillStyle = '#8892a4'; ctx.font = '13px monospace'; ctx.fillText('has successfully completed all missions', 400, 355);
    ctx.fillText('Date: ' + new Date().toLocaleDateString() + '  |  CodeCrew Space Station', 400, 395);
    const a = document.createElement('a'); a.download = 'codecrew-' + lang + '-cert.png'; a.href = c.toDataURL(); a.click();
    toast('Certificate downloaded! 🏆', 'y');
}

// ─── PROFILE ─────────────────────────────────
function renderProfile() {
    const col = CC[CU.avatar] || '#c51111';
    document.getElementById('profAvatar').innerHTML = svg(col, 88);
    document.getElementById('profName').textContent = CU.username.toUpperCase();
    document.getElementById('profJoined').textContent = 'Joined: ' + new Date(CU.joined).toLocaleDateString();
    document.getElementById('profLevel').textContent = 'Level ' + CU.level + ' Crewmate';
    const lvls = Object.values(CU.completedLevels).reduce((a, b) => a + (b?.length || 0), 0);
    document.getElementById('profStats').innerHTML = [
        { val: CU.xp, lbl: 'TOTAL XP' }, { val: CU.streak, lbl: 'STREAK' },
        { val: lvls, lbl: 'LEVELS' }, { val: (CU.notes || []).length, lbl: 'NOTES' },
        { val: Object.values(CU.certs || {}).filter(Boolean).length, lbl: 'CERTS' }, { val: CU.level, lbl: 'LEVEL' },
    ].map(s => `<div class="ps"><div class="ps-val">${s.val}</div><div class="ps-lbl">${s.lbl}</div></div>`).join('');
    document.getElementById('avPicker').innerHTML = Object.entries(CC).map(([name, col]) =>
        `<div class="av-opt${CU.avatar === name ? ' sel' : ''}" onclick="changeAv('${name}')" title="${name}">${svg(col, 40)}</div>`).join('');
}
function changeAv(name) {
    CU.avatar = name; saveUser(); const col = CC[name];
    ['profAvatar', 'sbAvatar', 'sbCrew'].forEach((id, i) => { const s = [88, 42, 32][i]; document.getElementById(id).innerHTML = svg(col, s); });
    document.querySelectorAll('.av-opt').forEach(el => el.classList.toggle('sel', el.title === name));
    toast('Avatar updated! 👾', 'g');
}

function logout() { localStorage.removeItem('cc_current_user'); window.location.href = 'auth.html'; }

// ─── TOAST ───────────────────────────────────
let ttid = null;
function toast(msg, type = '') {
    const t = document.getElementById('toast'); t.textContent = msg; t.className = 'toast' + (type ? ' ' + type : '');
    t.classList.add('show'); clearTimeout(ttid); ttid = setTimeout(() => t.classList.remove('show'), 2500);
}

// ─── SOUND ALIASES ───────────────────────────
function sfx(name) { snd(name); }
function beep(ok) { snd(ok ? 'correct' : 'wrong'); }

// ─── CONFETTI ────────────────────────────────
function confetti() {
    const colors = ['#00b4d8', '#f9c22e', '#19ac45', '#c51111', '#6b2fbb', '#ed54ba'];
    for (let i = 0; i < 60; i++) {
        const el = document.createElement('div'), col = colors[Math.floor(Math.random() * colors.length)], size = Math.random() * 8 + 4;
        el.style.cssText = `position:fixed;top:-20px;left:${Math.random() * 100}vw;width:${size}px;height:${size}px;background:${col};border-radius:${Math.random() > .5 ? '50%' : '2px'};z-index:9997;pointer-events:none;animation:confettiFall ${1.5 + Math.random() * 2}s ease ${Math.random() * .8}s forwards;`;
        document.body.appendChild(el); setTimeout(() => el.remove(), 4000);
    }
}

// ─── PARTICLE SYSTEM ─────────────────────────
function initParticles() {
    const canvas = document.getElementById('spaceParticles'); if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W = canvas.width = window.innerWidth, H = canvas.height = window.innerHeight;
    window.addEventListener('resize', () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; });
    const particles = Array.from({ length: 35 }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3,
        r: Math.random() * 1.5 + .5, alpha: Math.random() * .6 + .2, twinkle: Math.random() * Math.PI * 2
    }));
    const shots = [];
    function addShot() {
        shots.push({ x: Math.random() * W, y: Math.random() * H * .4, vx: 3 + Math.random() * 4, vy: 1 + Math.random() * 2, life: 1, maxLife: 40 + Math.random() * 40 });
        setTimeout(addShot, 3000 + Math.random() * 5000);
    }
    addShot();
    (function loop() {
        ctx.clearRect(0, 0, W, H);
        particles.forEach(p => {
            p.twinkle += .04;
            const a = p.alpha * (0.6 + 0.4 * Math.sin(p.twinkle));
            ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(200,230,255,${a})`; ctx.fill();
            p.x += p.vx; p.y += p.vy;
            if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
            if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        });
        for (let i = shots.length - 1; i >= 0; i--) {
            const s = shots[i], a = s.life / s.maxLife;
            ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - s.vx * 8, s.y - s.vy * 8);
            ctx.strokeStyle = `rgba(150,220,255,${a * .8})`; ctx.lineWidth = 1.5; ctx.stroke();
            ctx.beginPath(); ctx.arc(s.x, s.y, 1.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(200,240,255,${a})`; ctx.fill();
            s.x += s.vx; s.y += s.vy; s.life--;
            if (s.life <= 0) shots.splice(i, 1);
        }
        requestAnimationFrame(loop);
    })();
}

// ─── GO! ─────────────────────────────────────
init();
setTimeout(initParticles, 50);
setTimeout(() => {
    if (window.CU && document.getElementById('tbXP'))
        document.getElementById('tbXP').textContent = '⚡ ' + CU.xp + ' XP';
}, 200);