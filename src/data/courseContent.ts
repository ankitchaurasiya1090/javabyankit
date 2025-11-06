import javaFundamentals from "@/assets/java-fundamentals.jpg";
import dataStructures from "@/assets/data-structures.jpg";
import springFramework from "@/assets/spring-framework.jpg";
import systemDesign from "@/assets/system-design.jpg";
import multithreading from "@/assets/multithreading.jpg";
import database from "@/assets/database.jpg";
import oopDesign from "@/assets/oop-design.jpg";
import git from "@/assets/git.jpg";

export interface ContentSection {
  title: string;
  content: string;
  codeExample?: string;
  keyPoints?: string[];
  image?: string;
}

export interface TopicContent {
  overview: string;
  sections: ContentSection[];
  practiceProblems?: {
    title: string;
    difficulty: string;
    description: string;
    solution?: string;
  }[];
}

export const courseContent: Record<string, TopicContent> = {
  "core-java": {
    overview: "Master the complete Java programming language from ground up. This comprehensive module covers everything from basic syntax to advanced features, preparing you to write production-ready Java applications. Java is the foundation of enterprise software development and a must-have skill for any SDE role.",
    sections: [
      {
        title: "Introduction to Java Programming",
        image: javaFundamentals,
        content: `Java is a powerful, platform-independent, object-oriented programming language developed by Sun Microsystems (now owned by Oracle) in 1995. The philosophy behind Java was "Write Once, Run Anywhere" (WORA), meaning compiled Java code can run on all platforms that support Java without recompilation.

**Why Java for SDE Roles?**
Java dominates enterprise software development, Android app development, cloud computing, big data technologies, and distributed systems. Companies like Google, Amazon, Netflix, and LinkedIn heavily rely on Java for their backend systems. Understanding Java deeply is essential for cracking SDE interviews at top tech companies.

**Java Platform Architecture:**
- **JDK (Java Development Kit)**: Complete toolkit for developing Java applications, includes JRE + development tools (javac compiler, debugger, etc.)
- **JRE (Java Runtime Environment)**: Provides runtime environment to execute Java applications, includes JVM + core libraries
- **JVM (Java Virtual Machine)**: Abstract machine that enables Java's platform independence by converting bytecode to machine-specific instructions

**How Java Works:**
1. Write Java source code (.java files)
2. Java compiler (javac) converts source code to bytecode (.class files)
3. JVM loads and executes bytecode
4. JIT (Just-In-Time) compiler optimizes bytecode to native machine code during runtime

**Java's Key Features:**
- **Platform Independent**: Bytecode runs on any platform with JVM
- **Object-Oriented**: Everything is an object (except primitives)
- **Robust**: Strong memory management, exception handling, type checking
- **Secure**: No explicit pointers, bytecode verification, security manager
- **Multithreaded**: Built-in support for concurrent programming
- **Distributed**: Rich APIs for networking and remote method invocation`,
        keyPoints: [
          "Java uses both compiler and interpreter - source code → bytecode → machine code",
          "JVM provides automatic memory management through Garbage Collection",
          "Java is strongly typed - all variables must have declared types",
          "Platform independence achieved through JVM abstraction layer",
          "Java 8+ introduced functional programming features (lambdas, streams)"
        ]
      },
      {
        title: "Java Basics & Syntax",
        content: `Every Java program must have at least one class. The execution starts from the main method, which serves as the entry point. Java syntax is clean, readable, and strongly enforces type safety.

**Basic Program Structure:**
A Java program consists of classes, and classes contain methods and variables. The 'public static void main(String[] args)' method is the starting point of execution.

**Data Types in Java:**

**Primitive Types (8 types):**
- byte: 8-bit signed integer (-128 to 127)
- short: 16-bit signed integer (-32,768 to 32,767)
- int: 32-bit signed integer (most commonly used for integers)
- long: 64-bit signed integer (use 'L' suffix: 100L)
- float: 32-bit floating point (use 'f' suffix: 3.14f)
- double: 64-bit floating point (default for decimals)
- char: 16-bit Unicode character ('A', 'b', '1')
- boolean: true or false

**Reference Types:**
- Classes, Interfaces, Arrays, Enums
- Store references (memory addresses) to objects, not actual objects
- Default value is null

**Variables:**
- **Local variables**: Declared inside methods, must be initialized before use
- **Instance variables**: Declared in class but outside methods, get default values
- **Static variables**: Class-level variables shared across all instances

**Operators:**
- Arithmetic: +, -, *, /, % (modulo)
- Relational: ==, !=, >, <, >=, <=
- Logical: && (AND), || (OR), ! (NOT)
- Assignment: =, +=, -=, *=, /=
- Bitwise: &, |, ^, ~, <<, >>
- Ternary: condition ? value1 : value2`,
        codeExample: `// Complete Java Program Structure
package com.example.basics;  // Package declaration (optional)

import java.util.Scanner;     // Import statements

/**
 * JavaBasics demonstrates core Java concepts
 * @author SDE Learner
 * @version 1.0
 */
public class JavaBasics {
    
    // Static variable (class-level)
    static int counter = 0;
    
    // Instance variable
    private String name;
    
    /**
     * Main method - entry point of program
     * public: accessible from anywhere
     * static: can be called without creating object
     * void: doesn't return any value
     * String[] args: command-line arguments
     */
    public static void main(String[] args) {
        // ========== VARIABLES AND DATA TYPES ==========
        
        // Primitive types
        byte age = 25;                    // 8-bit integer
        short year = 2024;                // 16-bit integer
        int salary = 1000000;             // 32-bit integer
        long worldPopulation = 8000000000L;  // 64-bit (note the L)
        
        float percentage = 85.5f;         // 32-bit float (note the f)
        double pi = 3.14159265359;        // 64-bit double
        
        char grade = 'A';                 // Single character
        boolean isPassed = true;          // true or false
        
        // Reference types
        String message = "Hello, Java!";  // String is immutable
        int[] numbers = {1, 2, 3, 4, 5}; // Array
        
        // Type casting
        int intValue = 100;
        long longValue = intValue;        // Automatic widening
        int backToInt = (int) longValue;  // Explicit narrowing
        
        // ========== OPERATORS ==========
        
        int a = 10, b = 3;
        System.out.println("Addition: " + (a + b));       // 13
        System.out.println("Division: " + (a / b));       // 3 (integer division)
        System.out.println("Modulo: " + (a % b));         // 1
        
        // Increment/Decrement
        int x = 5;
        System.out.println("Post-increment: " + x++);  // Prints 5, then x becomes 6
        System.out.println("Pre-increment: " + ++x);   // x becomes 7, then prints 7
        
        // Ternary operator
        String result = (age >= 18) ? "Adult" : "Minor";
        
        // ========== CONTROL FLOW ==========
        
        // If-else statement
        int score = 85;
        if (score >= 90) {
            System.out.println("Grade: A");
        } else if (score >= 80) {
            System.out.println("Grade: B");
        } else if (score >= 70) {
            System.out.println("Grade: C");
        } else {
            System.out.println("Grade: D");
        }
        
        // Switch statement (Java 14+ enhanced syntax)
        String day = "Monday";
        String typeOfDay = switch (day) {
            case "Monday", "Tuesday", "Wednesday", "Thursday", "Friday" -> "Weekday";
            case "Saturday", "Sunday" -> "Weekend";
            default -> "Invalid day";
        };
        
        // ========== LOOPS ==========
        
        // For loop
        for (int i = 0; i < 5; i++) {
            System.out.println("Iteration: " + i);
        }
        
        // Enhanced for loop (for-each)
        String[] languages = {"Java", "Python", "JavaScript"};
        for (String lang : languages) {
            System.out.println("Language: " + lang);
        }
        
        // While loop
        int count = 0;
        while (count < 3) {
            System.out.println("Count: " + count);
            count++;
        }
        
        // Do-while loop (executes at least once)
        int num = 0;
        do {
            System.out.println("Number: " + num);
            num++;
        } while (num < 3);
        
        // ========== STRING OPERATIONS ==========
        
        String str1 = "Hello";
        String str2 = "World";
        
        // String concatenation
        String combined = str1 + " " + str2;
        
        // String methods
        System.out.println(combined.length());           // 11
        System.out.println(combined.toUpperCase());      // HELLO WORLD
        System.out.println(combined.substring(0, 5));    // Hello
        System.out.println(combined.contains("World"));  // true
        System.out.println(combined.replace("World", "Java")); // Hello Java
        
        // String comparison (IMPORTANT!)
        String s1 = "Hello";
        String s2 = "Hello";
        String s3 = new String("Hello");
        
        System.out.println(s1 == s2);        // true (same reference in string pool)
        System.out.println(s1 == s3);        // false (different objects)
        System.out.println(s1.equals(s3));   // true (same content)
        
        // StringBuilder for mutable strings
        StringBuilder sb = new StringBuilder("Java");
        sb.append(" Programming");
        sb.insert(4, " 17");
        sb.delete(0, 4);
        System.out.println(sb.toString());   // " 17 Programming"
        
        // ========== ARRAYS ==========
        
        // Array declaration and initialization
        int[] arr1 = new int[5];              // Array of size 5, default values 0
        int[] arr2 = {1, 2, 3, 4, 5};        // Array literal
        
        // Accessing elements
        System.out.println(arr2[0]);          // 1 (zero-indexed)
        arr2[2] = 10;                         // Modify element
        
        // Array length
        System.out.println(arr2.length);      // 5
        
        // Multi-dimensional arrays
        int[][] matrix = {
            {1, 2, 3},
            {4, 5, 6},
            {7, 8, 9}
        };
        System.out.println(matrix[1][2]);     // 6
        
        // Iterating arrays
        for (int i = 0; i < arr2.length; i++) {
            System.out.println(arr2[i]);
        }
    }
    
    /**
     * Method demonstrating various concepts
     */
    public static int calculateSum(int a, int b) {
        return a + b;  // Return statement
    }
    
    /**
     * Method with variable arguments (varargs)
     */
    public static int sum(int... numbers) {
        int total = 0;
        for (int num : numbers) {
            total += num;
        }
        return total;
    }
}`,
        keyPoints: [
          "Java is case-sensitive: 'Main' and 'main' are different",
          "Statements must end with semicolon (;)",
          "Strings are immutable; use StringBuilder/StringBuffer for mutable strings",
          "Arrays have fixed size; use ArrayList for dynamic size",
          "Always use .equals() for String comparison, not ==",
          "Integer division truncates: 5/2 = 2, not 2.5",
          "Variables must be initialized before use (compiler enforces this)",
          "Switch statement in Java 14+ supports expressions and multiple labels"
        ]
      },
      {
        title: "Object-Oriented Programming Principles",
        content: `Java is fundamentally object-oriented. Understanding OOP is crucial not just for writing Java code, but for acing SDE interviews. The four pillars of OOP are: Encapsulation, Inheritance, Polymorphism, and Abstraction.

**1. ENCAPSULATION:**
Bundling data (variables) and methods that operate on that data within a single unit (class), while hiding internal implementation details. This is achieved using access modifiers:
- **private**: Accessible only within the same class
- **default** (no modifier): Accessible within the same package
- **protected**: Accessible within package and subclasses
- **public**: Accessible from anywhere

Benefits: Data hiding, flexibility, maintainability, security

**2. INHERITANCE:**
Mechanism where one class (child/subclass) acquires properties and methods of another class (parent/superclass). Promotes code reusability and establishes IS-A relationship.

- **Single Inheritance**: One class extends another
- **Multilevel Inheritance**: A chain of inheritance (A → B → C)
- **Hierarchical Inheritance**: Multiple classes extend one parent
- **Multiple Inheritance**: NOT supported in Java through classes (use interfaces)

Key keywords:
- **extends**: For class inheritance
- **super**: Access parent class members
- **this**: Reference to current object

**3. POLYMORPHISM:**
"Many forms" - same method/operation behaves differently based on context.

**Compile-time Polymorphism (Static):**
- Method Overloading: Same method name, different parameters
- Resolved at compile time

**Runtime Polymorphism (Dynamic):**
- Method Overriding: Child class provides specific implementation of parent method
- Resolved at runtime using dynamic method dispatch
- Enables loose coupling and flexibility

**4. ABSTRACTION:**
Hiding implementation details and showing only essential features. Achieved through:
- **Abstract classes**: Can have abstract and concrete methods
- **Interfaces**: All methods are abstract by default (until Java 8)

**Abstract Class vs Interface:**
- Abstract class: Partial abstraction, can have constructors, instance variables
- Interface: Complete abstraction (traditionally), multiple inheritance support
- Java 8+: Interfaces can have default and static methods
- Java 9+: Interfaces can have private methods`,
        codeExample: `// ========== ENCAPSULATION EXAMPLE ==========

public class BankAccount {
    // Private variables - cannot be accessed directly from outside
    private String accountNumber;
    private double balance;
    private String accountHolder;
    
    // Constructor
    public BankAccount(String accountNumber, String accountHolder, double initialBalance) {
        this.accountNumber = accountNumber;
        this.accountHolder = accountHolder;
        this.balance = initialBalance;
    }
    
    // Public getters - controlled access to private data
    public String getAccountNumber() {
        return accountNumber;
    }
    
    public double getBalance() {
        return balance;
    }
    
    public String getAccountHolder() {
        return accountHolder;
    }
    
    // Public setters - controlled modification with validation
    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
            System.out.println("Deposited: " + amount);
        } else {
            System.out.println("Invalid amount!");
        }
    }
    
    public void withdraw(double amount) {
        if (amount > 0 && amount <= balance) {
            balance -= amount;
            System.out.println("Withdrawn: " + amount);
        } else {
            System.out.println("Insufficient balance or invalid amount!");
        }
    }
    
    // Private helper method
    private void logTransaction(String type, double amount) {
        System.out.println("Transaction: " + type + " - " + amount);
    }
}

// ========== INHERITANCE EXAMPLE ==========

// Parent class (Superclass)
class Animal {
    protected String name;
    protected int age;
    
    public Animal(String name, int age) {
        this.name = name;
        this.age = age;
    }
    
    // Method to be inherited
    public void eat() {
        System.out.println(name + " is eating");
    }
    
    // Method to be overridden
    public void makeSound() {
        System.out.println("Animal makes a sound");
    }
    
    public void displayInfo() {
        System.out.println("Name: " + name + ", Age: " + age);
    }
}

// Child class (Subclass)
class Dog extends Animal {
    private String breed;
    
    // Constructor must call parent constructor
    public Dog(String name, int age, String breed) {
        super(name, age);  // Call parent constructor
        this.breed = breed;
    }
    
    // Method Overriding - providing specific implementation
    @Override
    public void makeSound() {
        System.out.println(name + " barks: Woof! Woof!");
    }
    
    // New method specific to Dog
    public void fetch() {
        System.out.println(name + " is fetching the ball");
    }
    
    // Overriding and extending parent method
    @Override
    public void displayInfo() {
        super.displayInfo();  // Call parent method
        System.out.println("Breed: " + breed);
    }
}

class Cat extends Animal {
    private boolean isIndoor;
    
    public Cat(String name, int age, boolean isIndoor) {
        super(name, age);
        this.isIndoor = isIndoor;
    }
    
    @Override
    public void makeSound() {
        System.out.println(name + " meows: Meow!");
    }
    
    public void scratch() {
        System.out.println(name + " is scratching");
    }
}

// ========== POLYMORPHISM EXAMPLE ==========

class Calculator {
    // Method Overloading (Compile-time Polymorphism)
    
    // Different number of parameters
    public int add(int a, int b) {
        return a + b;
    }
    
    public int add(int a, int b, int c) {
        return a + b + c;
    }
    
    // Different types of parameters
    public double add(double a, double b) {
        return a + b;
    }
    
    // Different order of parameters
    public String add(String a, int b) {
        return a + b;
    }
    
    public String add(int a, String b) {
        return a + b;
    }
}

// Runtime Polymorphism Demonstration
class PolymorphismDemo {
    public static void main(String[] args) {
        // Parent reference, child object
        Animal animal1 = new Dog("Buddy", 3, "Golden Retriever");
        Animal animal2 = new Cat("Whiskers", 2, true);
        
        // Polymorphic behavior - which method executes depends on actual object type
        animal1.makeSound();  // Calls Dog's makeSound() -> "Buddy barks: Woof! Woof!"
        animal2.makeSound();  // Calls Cat's makeSound() -> "Whiskers meows: Meow!"
        
        // This won't compile - parent reference can't access child-specific methods
        // animal1.fetch();  // Error! Animal doesn't have fetch()
        
        // Type checking and casting
        if (animal1 instanceof Dog) {
            Dog dog = (Dog) animal1;  // Downcasting
            dog.fetch();  // Now we can call Dog-specific method
        }
        
        // Array of parent type holding different child objects
        Animal[] animals = {
            new Dog("Max", 5, "Labrador"),
            new Cat("Luna", 1, false),
            new Dog("Charlie", 2, "Beagle")
        };
        
        // Polymorphic method calls
        for (Animal animal : animals) {
            animal.makeSound();  // Different behavior based on actual object
        }
    }
}

// ========== ABSTRACTION EXAMPLE ==========

// Abstract class - cannot be instantiated
abstract class Shape {
    protected String color;
    
    public Shape(String color) {
        this.color = color;
    }
    
    // Abstract method - no implementation, must be overridden by child classes
    public abstract double calculateArea();
    public abstract double calculatePerimeter();
    
    // Concrete method - has implementation, can be used as-is or overridden
    public void display() {
        System.out.println("This is a " + color + " shape");
        System.out.println("Area: " + calculateArea());
        System.out.println("Perimeter: " + calculatePerimeter());
    }
}

class Circle extends Shape {
    private double radius;
    
    public Circle(String color, double radius) {
        super(color);
        this.radius = radius;
    }
    
    @Override
    public double calculateArea() {
        return Math.PI * radius * radius;
    }
    
    @Override
    public double calculatePerimeter() {
        return 2 * Math.PI * radius;
    }
}

class Rectangle extends Shape {
    private double length;
    private double width;
    
    public Rectangle(String color, double length, double width) {
        super(color);
        this.length = length;
        this.width = width;
    }
    
    @Override
    public double calculateArea() {
        return length * width;
    }
    
    @Override
    public double calculatePerimeter() {
        return 2 * (length + width);
    }
}

// Interface - complete abstraction
interface Drawable {
    // All methods are public abstract by default
    void draw();
    
    // Java 8+ default methods
    default void print() {
        System.out.println("Printing the drawable object");
    }
    
    // Java 8+ static methods
    static void showInfo() {
        System.out.println("This is a Drawable interface");
    }
}

interface Resizable {
    void resize(double factor);
}

// A class can implement multiple interfaces (multiple inheritance)
class Image implements Drawable, Resizable {
    private String filename;
    private int width;
    private int height;
    
    public Image(String filename, int width, int height) {
        this.filename = filename;
        this.width = width;
        this.height = height;
    }
    
    @Override
    public void draw() {
        System.out.println("Drawing image: " + filename);
    }
    
    @Override
    public void resize(double factor) {
        width *= factor;
        height *= factor;
        System.out.println("Resized to: " + width + "x" + height);
    }
}

// ========== ADVANCED OOP CONCEPTS ==========

// Final keyword
final class ImmutableClass {
    // final class cannot be extended
    private final int value;  // final variable cannot be reassigned
    
    public ImmutableClass(int value) {
        this.value = value;
    }
    
    public int getValue() {
        return value;
    }
    
    // final method cannot be overridden
    public final void display() {
        System.out.println("Value: " + value);
    }
}

// Static members
class MathUtils {
    // Static variable - shared across all instances
    public static final double PI = 3.14159;
    private static int callCount = 0;
    
    // Static method - can be called without creating object
    public static int max(int a, int b) {
        callCount++;
        return (a > b) ? a : b;
    }
    
    public static int getCallCount() {
        return callCount;
    }
    
    // Static block - executed once when class is loaded
    static {
        System.out.println("MathUtils class loaded");
        callCount = 0;
    }
}

// Usage:
// int result = MathUtils.max(10, 20);  // No object needed
// double pi = MathUtils.PI;`,
        keyPoints: [
          "Encapsulation provides data hiding and controlled access through getters/setters",
          "Inheritance establishes IS-A relationship (Dog IS-A Animal)",
          "Method overloading: same name, different signature (compile-time)",
          "Method overriding: same signature in child class (runtime)",
          "@Override annotation helps catch errors at compile time",
          "Abstract classes can have 0-100% abstraction, interfaces traditionally 100%",
          "A class can extend only one class but implement multiple interfaces",
          "Use 'super' to access parent class members, 'this' for current class",
          "Final classes can't be extended, final methods can't be overridden",
          "Static members belong to class, not instances"
        ]
      },
      {
        title: "Collections Framework - Deep Dive",
        content: `The Java Collections Framework is one of the most important topics for SDE interviews. It provides data structures and algorithms to store, retrieve, and manipulate groups of objects efficiently.

**Collection Hierarchy:**

Collection (Interface)
├── List (Interface) - Ordered, allows duplicates
│   ├── ArrayList - Dynamic array, fast random access
│   ├── LinkedList - Doubly linked list, fast insertion/deletion
│   └── Vector - Synchronized ArrayList (legacy)
│       └── Stack - LIFO structure (legacy, use Deque instead)
│
├── Set (Interface) - No duplicates
│   ├── HashSet - Unordered, O(1) operations, backed by HashMap
│   ├── LinkedHashSet - Maintains insertion order
│   └── TreeSet - Sorted set, O(log n) operations, implements NavigableSet
│
└── Queue (Interface) - FIFO operations
    ├── LinkedList - Also implements Queue
    ├── PriorityQueue - Elements ordered by priority
    └── Deque (Interface) - Double-ended queue
        └── ArrayDeque - Resizable array implementation

Map (Interface) - Key-value pairs (separate hierarchy)
├── HashMap - O(1) operations, unordered, one null key
├── LinkedHashMap - Maintains insertion order
├── TreeMap - Sorted by keys, O(log n) operations
└── Hashtable - Synchronized HashMap (legacy)

**Time Complexities:**

ArrayList:
- get(index): O(1)
- add(element): O(1) amortized
- add(index, element): O(n)
- remove(index): O(n)
- contains(element): O(n)

LinkedList:
- get(index): O(n)
- addFirst/addLast: O(1)
- add(index, element): O(n)
- removeFirst/removeLast: O(1)
- contains(element): O(n)

HashSet/HashMap:
- add/put: O(1) average
- contains/get: O(1) average
- remove: O(1) average
- Worst case: O(n) when hash collisions occur

TreeSet/TreeMap:
- add/put: O(log n)
- contains/get: O(log n)
- remove: O(log n)
- Maintains sorted order

**When to Use What:**

Use ArrayList when:
- Need fast random access by index
- More reads than writes
- Don't need thread safety

Use LinkedList when:
- Frequent insertions/deletions at beginning/end
- Implementing Queue or Deque
- Don't need random access

Use HashSet when:
- Need unique elements
- Don't care about order
- Need fast lookups

Use TreeSet when:
- Need sorted unique elements
- Need navigable set operations (floor, ceiling, etc.)

Use HashMap when:
- Need key-value mapping
- Don't need sorted keys
- Need fast lookups by key

Use TreeMap when:
- Need sorted key-value pairs
- Need navigable map operations
- Need range operations on keys`,
        codeExample: `import java.util.*;
import java.util.stream.Collectors;

public class CollectionsComprehensive {
    
    public static void main(String[] args) {
        arrayListExamples();
        linkedListExamples();
        hashSetExamples();
        treeSetExamples();
        hashMapExamples();
        treeMapExamples();
        queueExamples();
        collectionOperations();
        advancedExamples();
    }
    
    // ========== ARRAYLIST EXAMPLES ==========
    static void arrayListExamples() {
        System.out.println("\\n=== ArrayList Examples ===");
        
        // Creating ArrayList
        ArrayList<String> fruits = new ArrayList<>();
        
        // Adding elements
        fruits.add("Apple");
        fruits.add("Banana");
        fruits.add("Cherry");
        fruits.add(1, "Avocado");  // Insert at index
        
        // Accessing elements
        System.out.println("First fruit: " + fruits.get(0));
        System.out.println("Size: " + fruits.size());
        
        // Updating elements
        fruits.set(0, "Apricot");
        
        // Removing elements
        fruits.remove("Banana");  // Remove by object
        fruits.remove(0);          // Remove by index
        
        // Checking existence
        boolean hasCherry = fruits.contains("Cherry");
        
        // Iterating
        for (String fruit : fruits) {
            System.out.println(fruit);
        }
        
        // Lambda iteration
        fruits.forEach(fruit -> System.out.println(fruit));
        
        // Converting array to list
        String[] arr = {"A", "B", "C"};
        List<String> list = Arrays.asList(arr);  // Fixed-size list
        List<String> mutableList = new ArrayList<>(Arrays.asList(arr));  // Mutable list
        
        // Sorting
        Collections.sort(fruits);
        fruits.sort(Comparator.naturalOrder());
        fruits.sort(Comparator.reverseOrder());
        
        // Searching
        int index = Collections.binarySearch(fruits, "Cherry");
        
        // Converting to array
        String[] fruitsArray = fruits.toArray(new String[0]);
    }
    
    // ========== LINKEDLIST EXAMPLES ==========
    static void linkedListExamples() {
        System.out.println("\\n=== LinkedList Examples ===");
        
        LinkedList<Integer> numbers = new LinkedList<>();
        
        // Adding elements
        numbers.add(1);
        numbers.add(2);
        numbers.add(3);
        
        // LinkedList specific methods
        numbers.addFirst(0);   // Add at beginning
        numbers.addLast(4);    // Add at end
        
        // Get first and last
        int first = numbers.getFirst();
        int last = numbers.getLast();
        
        // Remove first and last
        numbers.removeFirst();
        numbers.removeLast();
        
        // Use as Stack (LIFO)
        numbers.push(10);  // Add to top
        int top = numbers.pop();  // Remove from top
        
        // Use as Queue (FIFO)
        numbers.offer(20);  // Add to end
        int front = numbers.poll();  // Remove from beginning
        
        // Peek without removing
        int peeked = numbers.peek();
    }
    
    // ========== HASHSET EXAMPLES ==========
    static void hashSetExamples() {
        System.out.println("\\n=== HashSet Examples ===");
        
        HashSet<String> set = new HashSet<>();
        
        // Adding elements (duplicates ignored)
        set.add("Java");
        set.add("Python");
        set.add("JavaScript");
        set.add("Java");  // Duplicate, won't be added
        
        System.out.println("Size: " + set.size());  // 3, not 4
        
        // Checking existence
        boolean hasJava = set.contains("Java");
        
        // Removing elements
        set.remove("Python");
        
        // Set operations
        HashSet<String> set1 = new HashSet<>(Arrays.asList("A", "B", "C"));
        HashSet<String> set2 = new HashSet<>(Arrays.asList("B", "C", "D"));
        
        // Union
        HashSet<String> union = new HashSet<>(set1);
        union.addAll(set2);  // {A, B, C, D}
        
        // Intersection
        HashSet<String> intersection = new HashSet<>(set1);
        intersection.retainAll(set2);  // {B, C}
        
        // Difference
        HashSet<String> difference = new HashSet<>(set1);
        difference.removeAll(set2);  // {A}
        
        // Iterating
        for (String item : set) {
            System.out.println(item);
        }
    }
    
    // ========== TREESET EXAMPLES ==========
    static void treeSetExamples() {
        System.out.println("\\n=== TreeSet Examples ===");
        
        TreeSet<Integer> sortedSet = new TreeSet<>();
        
        sortedSet.add(5);
        sortedSet.add(2);
        sortedSet.add(8);
        sortedSet.add(1);
        
        // Elements are automatically sorted
        System.out.println(sortedSet);  // [1, 2, 5, 8]
        
        // NavigableSet operations
        System.out.println("First: " + sortedSet.first());  // 1
        System.out.println("Last: " + sortedSet.last());    // 8
        
        System.out.println("Higher than 5: " + sortedSet.higher(5));  // 8
        System.out.println("Lower than 5: " + sortedSet.lower(5));    // 2
        
        System.out.println("Ceiling of 3: " + sortedSet.ceiling(3));  // 5
        System.out.println("Floor of 7: " + sortedSet.floor(7));      // 5
        
        // Subset operations
        SortedSet<Integer> headSet = sortedSet.headSet(5);  // Elements < 5
        SortedSet<Integer> tailSet = sortedSet.tailSet(5);  // Elements >= 5
        SortedSet<Integer> subSet = sortedSet.subSet(2, 8); // Elements >= 2 and < 8
        
        // Custom comparator
        TreeSet<String> reverseSet = new TreeSet<>(Comparator.reverseOrder());
        reverseSet.addAll(Arrays.asList("A", "B", "C", "D"));
        System.out.println(reverseSet);  // [D, C, B, A]
    }
    
    // ========== HASHMAP EXAMPLES ==========
    static void hashMapExamples() {
        System.out.println("\\n=== HashMap Examples ===");
        
        HashMap<String, Integer> ages = new HashMap<>();
        
        // Adding key-value pairs
        ages.put("Alice", 25);
        ages.put("Bob", 30);
        ages.put("Charlie", 35);
        
        // Get value by key
        int aliceAge = ages.get("Alice");
        int defaultAge = ages.getOrDefault("David", 0);  // Returns 0 if key not found
        
        // Update value
        ages.put("Alice", 26);  // Overwrites previous value
        
        // Check if key or value exists
        boolean hasAlice = ages.containsKey("Alice");
        boolean has25 = ages.containsValue(25);
        
        // Remove entry
        ages.remove("Bob");
        
        // Size
        int size = ages.size();
        
        // Iterating HashMap
        
        // Method 1: Using entrySet()
        for (Map.Entry<String, Integer> entry : ages.entrySet()) {
            System.out.println(entry.getKey() + ": " + entry.getValue());
        }
        
        // Method 2: Using keySet()
        for (String name : ages.keySet()) {
            System.out.println(name + ": " + ages.get(name));
        }
        
        // Method 3: Using values()
        for (Integer age : ages.values()) {
            System.out.println(age);
        }
        
        // Method 4: Using forEach (Java 8+)
        ages.forEach((name, age) -> System.out.println(name + ": " + age));
        
        // Compute operations (Java 8+)
        ages.putIfAbsent("David", 40);  // Add only if key doesn't exist
        ages.computeIfAbsent("Eve", k -> 45);  // Compute value if key absent
        ages.computeIfPresent("Alice", (k, v) -> v + 1);  // Increment Alice's age
        ages.merge("Bob", 1, Integer::sum);  // Add 1 to Bob's age (or create with 1)
        
        // Replace operations
        ages.replace("Alice", 30);
        ages.replace("Alice", 30, 31);  // Replace only if current value is 30
    }
    
    // ========== TREEMAP EXAMPLES ==========
    static void treeMapExamples() {
        System.out.println("\\n=== TreeMap Examples ===");
        
        TreeMap<String, Integer> sortedMap = new TreeMap<>();
        
        sortedMap.put("Zebra", 1);
        sortedMap.put("Apple", 2);
        sortedMap.put("Mango", 3);
        sortedMap.put("Banana", 4);
        
        // Keys are automatically sorted
        System.out.println(sortedMap);  // {Apple=2, Banana=4, Mango=3, Zebra=1}
        
        // NavigableMap operations
        System.out.println("First key: " + sortedMap.firstKey());
        System.out.println("Last key: " + sortedMap.lastKey());
        
        System.out.println("Higher key than Mango: " + sortedMap.higherKey("Mango"));
        System.out.println("Lower key than Mango: " + sortedMap.lowerKey("Mango"));
        
        // Submap operations
        SortedMap<String, Integer> headMap = sortedMap.headMap("Mango");
        SortedMap<String, Integer> tailMap = sortedMap.tailMap("Mango");
        SortedMap<String, Integer> subMap = sortedMap.subMap("Banana", "Zebra");
    }
    
    // ========== QUEUE EXAMPLES ==========
    static void queueExamples() {
        System.out.println("\\n=== Queue Examples ===");
        
        // PriorityQueue - elements ordered by natural ordering or comparator
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        minHeap.offer(5);
        minHeap.offer(2);
        minHeap.offer(8);
        minHeap.offer(1);
        
        // Elements come out in sorted order
        System.out.println(minHeap.poll());  // 1
        System.out.println(minHeap.poll());  // 2
        
        // Max heap using custom comparator
        PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Comparator.reverseOrder());
        
        // ArrayDeque - better than Stack
        Deque<String> stack = new ArrayDeque<>();
        stack.push("A");
        stack.push("B");
        stack.push("C");
        System.out.println(stack.pop());  // C (LIFO)
        
        // ArrayDeque as Queue
        Deque<String> queue = new ArrayDeque<>();
        queue.offer("First");
        queue.offer("Second");
        queue.offer("Third");
        System.out.println(queue.poll());  // First (FIFO)
    }
    
    // ========== COLLECTION OPERATIONS ==========
    static void collectionOperations() {
        System.out.println("\\n=== Collection Operations ===");
        
        List<Integer> numbers = Arrays.asList(5, 2, 8, 1, 9, 3, 7, 4, 6);
        
        // Sorting
        Collections.sort(numbers);
        Collections.reverse(numbers);
        
        // Searching (list must be sorted)
        int index = Collections.binarySearch(numbers, 5);
        
        // Finding min/max
        int max = Collections.max(numbers);
        int min = Collections.min(numbers);
        
        // Frequency
        int freq = Collections.frequency(numbers, 5);
        
        // Shuffle
        Collections.shuffle(numbers);
        
        // Fill
        Collections.fill(numbers, 0);
        
        // Replace all occurrences
        Collections.replaceAll(numbers, 0, 1);
        
        // Rotate
        Collections.rotate(numbers, 2);
        
        // Unmodifiable collection
        List<Integer> immutableList = Collections.unmodifiableList(numbers);
        
        // Synchronized collection
        List<Integer> syncList = Collections.synchronizedList(numbers);
    }
    
    // ========== ADVANCED EXAMPLES ==========
    static void advancedExamples() {
        System.out.println("\\n=== Advanced Examples ===");
        
        // Custom objects in collections
        class Person {
            String name;
            int age;
            
            Person(String name, int age) {
                this.name = name;
                this.age = age;
            }
            
            @Override
            public boolean equals(Object obj) {
                if (this == obj) return true;
                if (obj == null || getClass() != obj.getClass()) return false;
                Person person = (Person) obj;
                return age == person.age && Objects.equals(name, person.name);
            }
            
            @Override
            public int hashCode() {
                return Objects.hash(name, age);
            }
            
            @Override
            public String toString() {
                return name + "(" + age + ")";
            }
        }
        
        // TreeSet with custom comparator
        TreeSet<Person> sortedPeople = new TreeSet<>(
            Comparator.comparingInt((Person p) -> p.age)
                     .thenComparing(p -> p.name)
        );
        
        sortedPeople.add(new Person("Alice", 25));
        sortedPeople.add(new Person("Bob", 30));
        sortedPeople.add(new Person("Charlie", 25));
        
        // HashMap with custom objects
        HashMap<Person, String> personMap = new HashMap<>();
        personMap.put(new Person("Alice", 25), "Engineer");
        personMap.put(new Person("Bob", 30), "Manager");
        
        // Stream operations
        List<String> names = sortedPeople.stream()
            .map(p -> p.name)
            .collect(Collectors.toList());
        
        int totalAge = sortedPeople.stream()
            .mapToInt(p -> p.age)
            .sum();
        
        Optional<Person> oldest = sortedPeople.stream()
            .max(Comparator.comparingInt(p -> p.age));
    }
}`,
        keyPoints: [
          "ArrayList for fast random access, LinkedList for fast insertion/deletion at ends",
          "HashSet for O(1) lookups with no duplicates, TreeSet for sorted unique elements",
          "HashMap for O(1) key-value lookups, TreeMap for sorted key-value pairs",
          "Use ArrayDeque instead of Stack for LIFO operations",
          "PriorityQueue implements min-heap by default, use custom comparator for max-heap",
          "Collections.sort() is stable (maintains relative order of equal elements)",
          "HashMap allows one null key and multiple null values",
          "TreeMap and TreeSet don't allow null keys (NullPointerException)",
          "Override equals() and hashCode() when using custom objects in HashSet/HashMap",
          "Use immutable collections when you don't want modifications"
        ]
      },
      {
        title: "Exception Handling - Robust Error Management",
        content: `Exception handling is crucial for building robust, production-grade applications. It allows programs to gracefully handle runtime errors and maintain application stability.

**Exception Hierarchy:**

Throwable (root class)
├── Error (System-level errors, not meant to be caught)
│   ├── OutOfMemoryError
│   ├── StackOverflowError
│   └── VirtualMachineError
│
└── Exception (Application-level exceptions)
    ├── RuntimeException (Unchecked Exceptions)
    │   ├── NullPointerException
    │   ├── ArrayIndexOutOfBoundsException
    │   ├── ArithmeticException
    │   ├── ClassCastException
    │   └── IllegalArgumentException
    │
    └── Checked Exceptions (Must be handled)
        ├── IOException
        ├── SQLException
        ├── ClassNotFoundException
        └── InterruptedException

**Checked vs Unchecked Exceptions:**

**Checked Exceptions:**
- Checked at compile-time
- Must be either caught or declared in method signature using throws
- Represent recoverable conditions (file not found, network error)
- Examples: IOException, SQLException, FileNotFoundException

**Unchecked Exceptions (RuntimeException):**
- Not checked at compile-time
- Usually indicate programming errors
- Don't need to be explicitly handled
- Examples: NullPointerException, ArrayIndexOutOfBoundsException

**Exception Handling Keywords:**
- **try**: Contains code that might throw an exception
- **catch**: Handles specific exception types
- **finally**: Always executes, regardless of exception occurrence
- **throw**: Manually throws an exception
- **throws**: Declares exceptions that a method might throw

**Best Practices:**
1. Catch specific exceptions, not generic Exception
2. Never leave catch blocks empty
3. Use finally for resource cleanup (or try-with-resources)
4. Don't catch Error or Throwable
5. Create custom exceptions for domain-specific errors
6. Log exceptions with proper context
7. Don't use exceptions for control flow
8. Rethrow exceptions when you can't handle them properly

**Try-with-resources (Java 7+):**
Automatically closes resources that implement AutoCloseable interface, eliminating need for finally blocks for resource management.`,
        codeExample: `import java.io.*;
import java.util.*;

public class ExceptionHandlingComplete {
    
    // ========== BASIC TRY-CATCH-FINALLY ==========
    
    public static void basicExceptionHandling() {
        System.out.println("\\n=== Basic Exception Handling ===");
        
        try {
            int[] numbers = {1, 2, 3};
            System.out.println(numbers[5]);  // ArrayIndexOutOfBoundsException
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Array index out of bounds: " + e.getMessage());
            e.printStackTrace();  // Print stack trace for debugging
        } finally {
            // Always executes, even if exception occurs
            System.out.println("Finally block executed");
        }
        
        System.out.println("Program continues...");
    }
    
    // ========== MULTIPLE CATCH BLOCKS ==========
    
    public static void multipleCatchBlocks(String input) {
        try {
            int number = Integer.parseInt(input);  // NumberFormatException
            int result = 100 / number;             // ArithmeticException
            int[] arr = new int[number];           // NegativeArraySizeException
            System.out.println("Result: " + result);
            
        } catch (NumberFormatException e) {
            System.out.println("Invalid number format: " + input);
            
        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero");
            
        } catch (NegativeArraySizeException e) {
            System.out.println("Array size cannot be negative");
            
        } catch (Exception e) {
            // Generic catch-all (should be last)
            System.out.println("Unknown error: " + e.getMessage());
        }
    }
    
    // ========== MULTI-CATCH (Java 7+) ==========
    
    public static void multiCatch(String input) {
        try {
            int number = Integer.parseInt(input);
            int result = 100 / number;
            System.out.println(result);
            
        } catch (NumberFormatException | ArithmeticException e) {
            // Handle multiple exceptions in single block
            System.out.println("Error: " + e.getMessage());
        }
    }
    
    // ========== TRY-WITH-RESOURCES ==========
    
    /**
     * Try-with-resources automatically closes resources
     * Resources must implement AutoCloseable interface
     */
    public static void readFileWithResources(String filename) {
        // Resources declared in try() are auto-closed
        try (BufferedReader reader = new BufferedReader(new FileReader(filename))) {
            String line;
            while ((line = reader.readLine()) != null) {
                System.out.println(line);
            }
            // No need for finally block to close reader!
            
        } catch (FileNotFoundException e) {
            System.out.println("File not found: " + filename);
            
        } catch (IOException e) {
            System.out.println("Error reading file: " + e.getMessage());
        }
    }
    
    /**
     * Multiple resources in try-with-resources
     */
    public static void copyFile(String source, String destination) {
        try (
            FileInputStream fis = new FileInputStream(source);
            FileOutputStream fos = new FileOutputStream(destination)
        ) {
            byte[] buffer = new byte[1024];
            int length;
            while ((length = fis.read(buffer)) > 0) {
                fos.write(buffer, 0, length);
            }
            System.out.println("File copied successfully");
            
        } catch (IOException e) {
            System.out.println("Copy failed: " + e.getMessage());
        }
        // Both streams automatically closed
    }
    
    // ========== THROWING EXCEPTIONS ==========
    
    /**
     * Method that throws checked exception
     * Must declare using 'throws' keyword
     */
    public static void validateAge(int age) throws InvalidAgeException {
        if (age < 0) {
            throw new InvalidAgeException("Age cannot be negative: " + age);
        }
        if (age > 150) {
            throw new InvalidAgeException("Age too high: " + age);
        }
        System.out.println("Valid age: " + age);
    }
    
    /**
     * Method that throws unchecked exception
     * No need to declare in method signature
     */
    public static int divide(int a, int b) {
        if (b == 0) {
            throw new IllegalArgumentException("Divisor cannot be zero");
        }
        return a / b;
    }
    
    // ========== EXCEPTION CHAINING ==========
    
    public static void processData(String data) throws DataProcessingException {
        try {
            // Some processing that might fail
            int value = Integer.parseInt(data);
            performComplexOperation(value);
            
        } catch (NumberFormatException e) {
            // Wrap low-level exception in domain-specific exception
            throw new DataProcessingException("Failed to process data: " + data, e);
            
        } catch (Exception e) {
            throw new DataProcessingException("Unexpected error", e);
        }
    }
    
    private static void performComplexOperation(int value) {
        if (value < 0) {
            throw new IllegalArgumentException("Value must be positive");
        }
        // Complex operation logic
    }
    
    // ========== CUSTOM EXCEPTIONS ==========
    
    /**
     * Custom checked exception
     * Extends Exception class
     */
    static class InvalidAgeException extends Exception {
        private int age;
        
        public InvalidAgeException(String message) {
            super(message);
        }
        
        public InvalidAgeException(String message, int age) {
            super(message);
            this.age = age;
        }
        
        public int getAge() {
            return age;
        }
    }
    
    /**
     * Custom unchecked exception
     * Extends RuntimeException
     */
    static class DataProcessingException extends RuntimeException {
        public DataProcessingException(String message) {
            super(message);
        }
        
        public DataProcessingException(String message, Throwable cause) {
            super(message, cause);  // Exception chaining
        }
    }
    
    // ========== SUPPRESSED EXCEPTIONS ==========
    
    /**
     * Demonstrates suppressed exceptions in try-with-resources
     */
    static class Resource implements AutoCloseable {
        private String name;
        private boolean failOnClose;
        
        public Resource(String name, boolean failOnClose) {
            this.name = name;
            this.failOnClose = failOnClose;
            System.out.println("Opening resource: " + name);
        }
        
        public void doWork() throws Exception {
            System.out.println("Working with: " + name);
            throw new Exception("Error in doWork");
        }
        
        @Override
        public void close() throws Exception {
            System.out.println("Closing resource: " + name);
            if (failOnClose) {
                throw new Exception("Error closing " + name);
            }
        }
    }
    
    public static void demonstrateSuppressedExceptions() {
        try (Resource res = new Resource("MyResource", true)) {
            res.doWork();  // Throws exception
            
        } catch (Exception e) {
            System.out.println("Main exception: " + e.getMessage());
            
            // Get suppressed exceptions (from close())
            Throwable[] suppressed = e.getSuppressed();
            for (Throwable t : suppressed) {
                System.out.println("Suppressed: " + t.getMessage());
            }
        }
    }
    
    // ========== BEST PRACTICES EXAMPLES ==========
    
    /**
     * ❌ BAD: Empty catch block
     */
    public static void badPractice1() {
        try {
            int result = 10 / 0;
        } catch (ArithmeticException e) {
            // Empty - silently swallows exception
        }
    }
    
    /**
     * ✅ GOOD: Proper exception handling
     */
    public static void goodPractice1() {
        try {
            int result = 10 / 0;
        } catch (ArithmeticException e) {
            System.err.println("Division error: " + e.getMessage());
            // Log the exception
            // Or rethrow if can't handle
        }
    }
    
    /**
     * ❌ BAD: Catching generic Exception
     */
    public static void badPractice2() throws Exception {
        try {
            // Some code
        } catch (Exception e) {
            throw e;  // Loses specific exception type
        }
    }
    
    /**
     * ✅ GOOD: Catch specific exceptions
     */
    public static void goodPractice2() throws IOException {
        try {
            FileReader reader = new FileReader("file.txt");
        } catch (FileNotFoundException e) {
            // Handle file not found specifically
            throw new IOException("Config file missing", e);
        }
    }
    
    /**
     * ✅ GOOD: Using Optional to avoid NullPointerException
     */
    public static void usingOptional(String input) {
        Optional<String> optional = Optional.ofNullable(input);
        
        // Safe way to handle potentially null values
        String result = optional
            .map(String::toUpperCase)
            .orElse("DEFAULT_VALUE");
        
        System.out.println(result);
    }
    
    // ========== TESTING EXCEPTIONS IN METHODS ==========
    
    public static void main(String[] args) {
        // Basic exception handling
        basicExceptionHandling();
        
        // Multiple catches
        multipleCatchBlocks("abc");
        multipleCatchBlocks("0");
        
        // Try-with-resources
        readFileWithResources("data.txt");
        
        // Custom exceptions
        try {
            validateAge(200);
        } catch (InvalidAgeException e) {
            System.out.println("Validation failed: " + e.getMessage());
        }
        
        // Exception chaining
        try {
            processData("invalid");
        } catch (DataProcessingException e) {
            System.out.println("Processing error: " + e.getMessage());
            System.out.println("Cause: " + e.getCause());
        }
    }
}

/**
 * Real-world example: Bank Transaction with proper exception handling
 */
class BankService {
    
    public void transfer(Account from, Account to, double amount) 
            throws InsufficientFundsException, AccountNotFoundException {
        
        try {
            validateAccount(from);
            validateAccount(to);
            
            if (from.getBalance() < amount) {
                throw new InsufficientFundsException(
                    "Insufficient funds in account: " + from.getId(),
                    amount,
                    from.getBalance()
                );
            }
            
            from.withdraw(amount);
            to.deposit(amount);
            
            logTransaction(from, to, amount);
            
        } catch (DatabaseException e) {
            // Rollback transaction
            rollback(from, to, amount);
            throw new TransactionFailedException("Transfer failed", e);
        }
    }
    
    private void validateAccount(Account account) throws AccountNotFoundException {
        if (account == null || !account.isActive()) {
            throw new AccountNotFoundException("Account not found or inactive");
        }
    }
    
    private void logTransaction(Account from, Account to, double amount) {
        // Log transaction details
    }
    
    private void rollback(Account from, Account to, double amount) {
        // Rollback logic
    }
}

// Custom business exceptions
class InsufficientFundsException extends Exception {
    private double requested;
    private double available;
    
    public InsufficientFundsException(String message, double requested, double available) {
        super(message);
        this.requested = requested;
        this.available = available;
    }
    
    public double getShortfall() {
        return requested - available;
    }
}

class AccountNotFoundException extends Exception {
    public AccountNotFoundException(String message) {
        super(message);
    }
}

class TransactionFailedException extends RuntimeException {
    public TransactionFailedException(String message, Throwable cause) {
        super(message, cause);
    }
}

class DatabaseException extends Exception {
    public DatabaseException(String message) {
        super(message);
    }
}

class Account {
    private String id;
    private double balance;
    private boolean active;
    
    public Account(String id, double balance) {
        this.id = id;
        this.balance = balance;
        this.active = true;
    }
    
    public String getId() { return id; }
    public double getBalance() { return balance; }
    public boolean isActive() { return active; }
    
    public void withdraw(double amount) { balance -= amount; }
    public void deposit(double amount) { balance += amount; }
}`,
        keyPoints: [
          "Checked exceptions must be caught or declared; unchecked exceptions don't",
          "Use try-with-resources for automatic resource management",
          "Never leave catch blocks empty - always log or handle exceptions",
          "Create custom exceptions for domain-specific errors",
          "Catch specific exceptions, not generic Exception",
          "finally block always executes, use for cleanup",
          "Exception chaining preserves original cause (use constructor with Throwable)",
          "Don't use exceptions for control flow (use if-else instead)",
          "NullPointerException can be avoided using Optional (Java 8+)",
          "Suppressed exceptions occur when both try and close() throw exceptions"
        ]
      },
      {
        title: "Multithreading and Concurrency",
        image: multithreading,
        content: `Multithreading is crucial for building high-performance applications that can utilize modern multi-core processors. Understanding concurrency is essential for SDE roles at top tech companies.

**What is Multithreading?**
Multithreading allows concurrent execution of two or more parts of a program to maximize CPU utilization. Each part is called a thread.

**Thread vs Process:**
- **Process**: Independent program with its own memory space
- **Thread**: Lightweight subprocess, shares memory with other threads in same process

**Benefits of Multithreading:**
- Better CPU utilization
- Responsive user interfaces
- Simplified program structure for concurrent operations
- Efficient resource sharing

**Thread Lifecycle States:**
1. **NEW**: Thread object created but not started
2. **RUNNABLE**: Thread ready to run (may be running or waiting for CPU)
3. **BLOCKED**: Thread waiting for monitor lock
4. **WAITING**: Thread waiting indefinitely for another thread
5. **TIMED_WAITING**: Thread waiting for specified time
6. **TERMINATED**: Thread completed execution

**Creating Threads:**
1. Extending Thread class
2. Implementing Runnable interface (preferred - allows extending other classes)
3. Implementing Callable interface (returns value, can throw exceptions)
4. Using Lambda expressions (Java 8+)
5. Using Thread Pools and ExecutorService

**Synchronization:**
When multiple threads access shared resources, synchronization prevents data inconsistency.

**Methods:**
- **synchronized keyword**: On methods or blocks
- **Lock interface**: More flexible than synchronized
- **Volatile keyword**: Ensures visibility across threads
- **Atomic classes**: Lock-free thread-safe operations

**Inter-thread Communication:**
- wait(): Thread waits until notified
- notify(): Wakes up one waiting thread
- notifyAll(): Wakes up all waiting threads

**Thread Safety Issues:**
1. **Race Condition**: Multiple threads access shared data simultaneously
2. **Deadlock**: Two+ threads waiting for each other indefinitely
3. **Starvation**: Thread never gets CPU time
4. **Livelock**: Threads keep changing state in response to each other

**Java Concurrency Utilities (java.util.concurrent):**
- **ExecutorService**: Manage thread pools
- **CountDownLatch**: Wait for multiple threads to complete
- **CyclicBarrier**: Synchronization point for threads
- **Semaphore**: Control access to shared resource
- **Concurrent Collections**: Thread-safe collections
- **CompletableFuture**: Asynchronous programming (Java 8+)`,
        codeExample: `import java.util.concurrent.*;
import java.util.concurrent.atomic.*;
import java.util.concurrent.locks.*;

public class MultithreadingComplete {
    
    // ========== CREATING THREADS ==========
    
    // Method 1: Extending Thread class
    static class MyThread extends Thread {
        @Override
        public void run() {
            for (int i = 0; i < 5; i++) {
                System.out.println(Thread.currentThread().getName() + ": " + i);
                try {
                    Thread.sleep(100);  // Sleep for 100ms
                } catch (InterruptedException e) {
                    e.printStackTrace();
                }
            }
        }
    }
    
    // Method 2: Implementing Runnable (preferred)
    static class MyRunnable implements Runnable {
        @Override
        public void run() {
            for (int i = 0; i < 5; i++) {
                System.out.println(Thread.currentThread().getName() + ": " + i);
                try {
                    Thread.sleep(100);
                } catch (InterruptedException e) {
                    e.printStackTrace();
                }
            }
        }
    }
    
    // Method 3: Implementing Callable (can return value)
    static class MyCallable implements Callable<Integer> {
        @Override
        public Integer call() throws Exception {
            int sum = 0;
            for (int i = 1; i <= 5; i++) {
                sum += i;
                Thread.sleep(100);
            }
            return sum;
        }
    }
    
    public static void createThreadsDemo() throws Exception {
        System.out.println("\\n=== Creating Threads ===");
        
        // Using Thread class
        MyThread thread1 = new MyThread();
        thread1.start();  // Don't call run() directly!
        
        // Using Runnable
        Thread thread2 = new Thread(new MyRunnable());
        thread2.start();
        
        // Using Lambda (Java 8+)
        Thread thread3 = new Thread(() -> {
            for (int i = 0; i < 5; i++) {
                System.out.println("Lambda thread: " + i);
            }
        });
        thread3.start();
        
        // Using Callable with FutureTask
        MyCallable callable = new MyCallable();
        FutureTask<Integer> futureTask = new FutureTask<>(callable);
        Thread thread4 = new Thread(futureTask);
        thread4.start();
        
        // Get result from Callable (blocks until complete)
        Integer result = futureTask.get();
        System.out.println("Callable result: " + result);
    }
    
    // ========== SYNCHRONIZATION - RACE CONDITION ==========
    
    /**
     * Without synchronization - Race condition
     */
    static class Counter {
        private int count = 0;
        
        // Not thread-safe
        public void increment() {
            count++;  // Three operations: read, increment, write
        }
        
        public int getCount() {
            return count;
        }
    }
    
    /**
     * With synchronization - Thread-safe
     */
    static class SynchronizedCounter {
        private int count = 0;
        
        // Method-level synchronization
        public synchronized void increment() {
            count++;
        }
        
        public synchronized int getCount() {
            return count;
        }
    }
    
    /**
     * Block-level synchronization (more granular)
     */
    static class BlockSynchronizedCounter {
        private int count = 0;
        private final Object lock = new Object();
        
        public void increment() {
            // Only critical section is synchronized
            synchronized(lock) {
                count++;
            }
        }
        
        public int getCount() {
            synchronized(lock) {
                return count;
            }
        }
    }
    
    public static void synchronizationDemo() throws InterruptedException {
        System.out.println("\\n=== Synchronization Demo ===");
        
        // Without synchronization
        Counter unsafeCounter = new Counter();
        Thread[] threads1 = new Thread[10];
        for (int i = 0; i < 10; i++) {
            threads1[i] = new Thread(() -> {
                for (int j = 0; j < 1000; j++) {
                    unsafeCounter.increment();
                }
            });
            threads1[i].start();
        }
        
        for (Thread t : threads1) t.join();
        System.out.println("Unsafe count: " + unsafeCounter.getCount() + " (should be 10000)");
        
        // With synchronization
        SynchronizedCounter safeCounter = new SynchronizedCounter();
        Thread[] threads2 = new Thread[10];
        for (int i = 0; i < 10; i++) {
            threads2[i] = new Thread(() -> {
                for (int j = 0; j < 1000; j++) {
                    safeCounter.increment();
                }
            });
            threads2[i].start();
        }
        
        for (Thread t : threads2) t.join();
        System.out.println("Safe count: " + safeCounter.getCount() + " (correct: 10000)");
    }
    
    // ========== LOCK INTERFACE ==========
    
    static class ReentrantLockCounter {
        private int count = 0;
        private final Lock lock = new ReentrantLock();
        
        public void increment() {
            lock.lock();  // Acquire lock
            try {
                count++;
            } finally {
                lock.unlock();  // Always unlock in finally block
            }
        }
        
        public boolean tryIncrementWithTimeout() {
            try {
                // Try to acquire lock with timeout
                if (lock.tryLock(100, TimeUnit.MILLISECONDS)) {
                    try {
                        count++;
                        return true;
                    } finally {
                        lock.unlock();
                    }
                }
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
            return false;
        }
        
        public int getCount() {
            lock.lock();
            try {
                return count;
            } finally {
                lock.unlock();
            }
        }
    }
    
    // ========== READWRITE LOCK ==========
    
    static class SharedResource {
        private int value = 0;
        private final ReadWriteLock rwLock = new ReentrantReadWriteLock();
        private final Lock readLock = rwLock.readLock();
        private final Lock writeLock = rwLock.writeLock();
        
        // Multiple threads can read simultaneously
        public int read() {
            readLock.lock();
            try {
                return value;
            } finally {
                readLock.unlock();
            }
        }
        
        // Only one thread can write
        public void write(int newValue) {
            writeLock.lock();
            try {
                value = newValue;
            } finally {
                writeLock.unlock();
            }
        }
    }
    
    // ========== ATOMIC CLASSES ==========
    
    static class AtomicCounter {
        private AtomicInteger count = new AtomicInteger(0);
        
        // Lock-free, thread-safe operations
        public void increment() {
            count.incrementAndGet();
        }
        
        public void add(int delta) {
            count.addAndGet(delta);
        }
        
        public int getCount() {
            return count.get();
        }
        
        // Compare and swap operation
        public boolean compareAndSet(int expect, int update) {
            return count.compareAndSet(expect, update);
        }
    }
    
    // ========== PRODUCER-CONSUMER PATTERN ==========
    
    static class ProducerConsumer {
        private final Queue<Integer> queue = new LinkedList<>();
        private final int MAX_SIZE = 10;
        private final Object lock = new Object();
        
        // Producer adds items to queue
        public void produce(int value) throws InterruptedException {
            synchronized(lock) {
                // Wait if queue is full
                while (queue.size() == MAX_SIZE) {
                    System.out.println("Queue full, producer waiting...");
                    lock.wait();
                }
                
                queue.add(value);
                System.out.println("Produced: " + value);
                
                // Notify consumer
                lock.notifyAll();
            }
        }
        
        // Consumer removes items from queue
        public int consume() throws InterruptedException {
            synchronized(lock) {
                // Wait if queue is empty
                while (queue.isEmpty()) {
                    System.out.println("Queue empty, consumer waiting...");
                    lock.wait();
                }
                
                int value = queue.poll();
                System.out.println("Consumed: " + value);
                
                // Notify producer
                lock.notifyAll();
                
                return value;
            }
        }
    }
    
    // ========== EXECUTOR SERVICE ==========
    
    public static void executorServiceDemo() throws InterruptedException {
        System.out.println("\\n=== ExecutorService Demo ===");
        
        // Fixed thread pool with 3 threads
        ExecutorService executor = Executors.newFixedThreadPool(3);
        
        // Submit multiple tasks
        for (int i = 0; i < 10; i++) {
            final int taskId = i;
            executor.submit(() -> {
                System.out.println("Task " + taskId + " executed by " + 
                                 Thread.currentThread().getName());
                try {
                    Thread.sleep(1000);
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                }
            });
        }
        
        executor.shutdown();  // Stop accepting new tasks
        executor.awaitTermination(1, TimeUnit.MINUTES);  // Wait for completion
        
        System.out.println("All tasks completed");
    }
    
    // ========== CALLABLE AND FUTURE ==========
    
    public static void callableAndFutureDemo() throws Exception {
        System.out.println("\\n=== Callable and Future Demo ===");
        
        ExecutorService executor = Executors.newFixedThreadPool(3);
        
        // Submit Callable tasks that return values
        List<Future<Integer>> futures = new ArrayList<>();
        
        for (int i = 1; i <= 5; i++) {
            final int num = i;
            Future<Integer> future = executor.submit(() -> {
                Thread.sleep(1000);
                return num * num;  // Return square
            });
            futures.add(future);
        }
        
        // Get results
        for (int i = 0; i < futures.size(); i++) {
            Integer result = futures.get(i).get();  // Blocks until result available
            System.out.println("Result " + i + ": " + result);
        }
        
        executor.shutdown();
    }
    
    // ========== COUNTDOWNLATCH ==========
    
    public static void countDownLatchDemo() throws InterruptedException {
        System.out.println("\\n=== CountDownLatch Demo ===");
        
        int numWorkers = 3;
        CountDownLatch latch = new CountDownLatch(numWorkers);
        
        for (int i = 0; i < numWorkers; i++) {
            final int workerId = i;
            new Thread(() -> {
                System.out.println("Worker " + workerId + " working...");
                try {
                    Thread.sleep(2000);
                } catch (InterruptedException e) {
                    e.printStackTrace();
                }
                System.out.println("Worker " + workerId + " finished");
                latch.countDown();  // Decrease count
            }).start();
        }
        
        System.out.println("Main thread waiting for workers...");
        latch.await();  // Wait until count reaches 0
        System.out.println("All workers finished. Continue main thread");
    }
    
    // ========== CYCLIC BARRIER ==========
    
    public static void cyclicBarrierDemo() {
        System.out.println("\\n=== CyclicBarrier Demo ===");
        
        int numThreads = 3;
        CyclicBarrier barrier = new CyclicBarrier(numThreads, () -> {
            // Barrier action - runs when all threads reach barrier
            System.out.println("All threads reached barrier. Proceeding...");
        });
        
        for (int i = 0; i < numThreads; i++) {
            final int threadId = i;
            new Thread(() -> {
                try {
                    System.out.println("Thread " + threadId + " doing work part 1");
                    Thread.sleep(1000);
                    
                    System.out.println("Thread " + threadId + " waiting at barrier");
                    barrier.await();  // Wait for all threads
                    
                    System.out.println("Thread " + threadId + " doing work part 2");
                } catch (Exception e) {
                    e.printStackTrace();
                }
            }).start();
        }
    }
    
    // ========== SEMAPHORE ==========
    
    static class SharedResourceWithSemaphore {
        private final Semaphore semaphore = new Semaphore(2);  // Allow 2 concurrent access
        
        public void accessResource(int threadId) {
            try {
                System.out.println("Thread " + threadId + " waiting for permit");
                semaphore.acquire();  // Acquire permit
                
                System.out.println("Thread " + threadId + " got permit, accessing resource");
                Thread.sleep(2000);  // Simulate work
                
                System.out.println("Thread " + threadId + " releasing permit");
            } catch (InterruptedException e) {
                e.printStackTrace();
            } finally {
                semaphore.release();  // Release permit
            }
        }
    }
    
    public static void semaphoreDemo() {
        System.out.println("\\n=== Semaphore Demo ===");
        
        SharedResourceWithSemaphore resource = new SharedResourceWithSemaphore();
        
        for (int i = 0; i < 5; i++) {
            final int threadId = i;
            new Thread(() -> resource.accessResource(threadId)).start();
        }
    }
    
    // ========== DEADLOCK EXAMPLE ==========
    
    static class DeadlockDemo {
        private final Object lock1 = new Object();
        private final Object lock2 = new Object();
        
        public void method1() {
            synchronized(lock1) {
                System.out.println(Thread.currentThread().getName() + " acquired lock1");
                
                try { Thread.sleep(100); } catch (InterruptedException e) {}
                
                synchronized(lock2) {
                    System.out.println(Thread.currentThread().getName() + " acquired lock2");
                }
            }
        }
        
        public void method2() {
            synchronized(lock2) {
                System.out.println(Thread.currentThread().getName() + " acquired lock2");
                
                try { Thread.sleep(100); } catch (InterruptedException e) {}
                
                synchronized(lock1) {
                    System.out.println(Thread.currentThread().getName() + " acquired lock1");
                }
            }
        }
        
        // This will cause deadlock
        public void createDeadlock() {
            Thread t1 = new Thread(this::method1, "Thread-1");
            Thread t2 = new Thread(this::method2, "Thread-2");
            
            t1.start();
            t2.start();
            
            // Deadlock occurs: t1 waits for lock2, t2 waits for lock1
        }
    }
    
    public static void main(String[] args) throws Exception {
        createThreadsDemo();
        synchronizationDemo();
        executorServiceDemo();
        callableAndFutureDemo();
        countDownLatchDemo();
        cyclicBarrierDemo();
        semaphoreDemo();
    }
}`,
        keyPoints: [
          "Use Runnable instead of extending Thread (allows extending other classes)",
          "Always call start(), never run() directly (run() doesn't create new thread)",
          "Synchronize access to shared mutable data to prevent race conditions",
          "Use Lock interface for more control than synchronized keyword",
          "Atomic classes provide lock-free thread-safe operations",
          "ExecutorService manages thread pools efficiently",
          "Callable returns value and can throw exceptions, Runnable cannot",
          "CountDownLatch: wait for N operations, CyclicBarrier: synchronization point",
          "Semaphore controls concurrent access to limited resources",
          "Avoid deadlock by acquiring locks in consistent order",
          "Use volatile for visibility, not for atomic operations"
        ]
      },
      {
        title: "Java 8+ Modern Features - Functional Programming",
        content: `Java 8 introduced revolutionary features that transformed Java into a modern, functional programming language. These features are extensively used in production code and frequently asked in interviews.

**Lambda Expressions:**
Lambda expressions enable functional programming by treating functions as method arguments or code as data. They provide a clear and concise way to implement functional interfaces.

**Syntax:** (parameters) -> expression or (parameters) -> { statements; }

**Functional Interfaces:**
Interface with exactly one abstract method (SAM - Single Abstract Method). Can have multiple default or static methods.

**Common Functional Interfaces:**
- **Function<T, R>**: Takes input T, returns R. Method: R apply(T t)
- **Predicate<T>**: Takes input T, returns boolean. Method: boolean test(T t)
- **Consumer<T>**: Takes input T, returns nothing. Method: void accept(T t)
- **Supplier<T>**: Takes no input, returns T. Method: T get()
- **BiFunction<T, U, R>**: Takes two inputs, returns R
- **UnaryOperator<T>**: Function where input and output are same type
- **BinaryOperator<T>**: BiFunction where both inputs and output are same type

**Stream API:**
Process collections in a declarative way. Supports functional-style operations like map, filter, reduce.

**Stream Operations:**
- **Intermediate**: Return stream, lazy evaluation (map, filter, sorted, distinct, limit, skip)
- **Terminal**: Trigger computation, return non-stream result (forEach, collect, reduce, count, anyMatch, allMatch)

**Method References:**
Shorthand notation for lambda expressions calling existing methods.

**Types:**
- Static method: ClassName::staticMethod
- Instance method of object: object::instanceMethod
- Instance method of arbitrary object: ClassName::instanceMethod
- Constructor: ClassName::new

**Optional Class:**
Container object to handle null values gracefully, avoiding NullPointerException.

**Methods:**
- of(), ofNullable(), empty()
- isPresent(), isEmpty()
- get(), orElse(), orElseGet(), orElseThrow()
- ifPresent(), ifPresentOrElse()
- map(), flatMap(), filter()

**Default Methods:**
Interfaces can have method implementations using 'default' keyword. Allows adding new methods to interfaces without breaking existing implementations.

**Stream Collectors:**
Powerful terminal operations for collecting stream elements into collections or other forms.

**New Date/Time API (java.time):**
Immutable and thread-safe date-time classes replacing problematic Date and Calendar.

**Key Classes:**
- LocalDate, LocalTime, LocalDateTime
- ZonedDateTime
- Instant
- Duration, Period`,
        codeExample: `import java.util.*;
import java.util.function.*;
import java.util.stream.*;
import java.time.*;
import java.time.format.DateTimeFormatter;

public class Java8FeaturesComplete {
    
    // ========== LAMBDA EXPRESSIONS ==========
    
    public static void lambdaBasics() {
        System.out.println("\\n=== Lambda Expressions ===");
        
        // Old way - Anonymous class
        Runnable oldRunnable = new Runnable() {
            @Override
            public void run() {
                System.out.println("Old way");
            }
        };
        
        // Lambda way
        Runnable lambdaRunnable = () -> System.out.println("Lambda way");
        
        // Lambda with parameters
        Comparator<String> oldComparator = new Comparator<String>() {
            @Override
            public int compare(String s1, String s2) {
                return s1.length() - s2.length();
            }
        };
        
        // Lambda comparator
        Comparator<String> lambdaComparator = (s1, s2) -> s1.length() - s2.length();
        
        // Lambda with multiple statements
        BiFunction<Integer, Integer, Integer> calculator = (a, b) -> {
            int sum = a + b;
            int product = a * b;
            return sum + product;
        };
        
        System.out.println("Calculator result: " + calculator.apply(3, 4));
    }
    
    // ========== FUNCTIONAL INTERFACES ==========
    
    public static void functionalInterfacesDemo() {
        System.out.println("\\n=== Functional Interfaces ===");
        
        // Predicate - boolean test(T t)
        Predicate<Integer> isEven = num -> num % 2 == 0;
        Predicate<Integer> isPositive = num -> num > 0;
        Predicate<Integer> isEvenAndPositive = isEven.and(isPositive);
        
        System.out.println("Is 4 even? " + isEven.test(4));
        System.out.println("Is 4 even and positive? " + isEvenAndPositive.test(4));
        
        // Function - R apply(T t)
        Function<String, Integer> stringLength = str -> str.length();
        Function<Integer, Integer> square = num -> num * num;
        Function<String, Integer> lengthSquared = stringLength.andThen(square);
        
        System.out.println("Length squared of 'Java': " + lengthSquared.apply("Java"));
        
        // Consumer - void accept(T t)
        Consumer<String> printer = str -> System.out.println("Value: " + str);
        Consumer<String> upperPrinter = str -> System.out.println("Upper: " + str.toUpperCase());
        Consumer<String> combined = printer.andThen(upperPrinter);
        
        combined.accept("hello");
        
        // Supplier - T get()
        Supplier<Double> randomSupplier = () -> Math.random();
        Supplier<LocalDateTime> dateSupplier = LocalDateTime::now;
        
        System.out.println("Random: " + randomSupplier.get());
        System.out.println("Current time: " + dateSupplier.get());
        
        // BiFunction - R apply(T t, U u)
        BiFunction<String, String, String> concatenate = (s1, s2) -> s1 + s2;
        System.out.println("Concatenated: " + concatenate.apply("Hello", "World"));
        
        // UnaryOperator - T apply(T t)
        UnaryOperator<Integer> doubleValue = x -> x * 2;
        System.out.println("Double of 5: " + doubleValue.apply(5));
        
        // BinaryOperator - T apply(T t, T t)
        BinaryOperator<Integer> sum = (a, b) -> a + b;
        System.out.println("Sum: " + sum.apply(10, 20));
    }
    
    // ========== STREAM API - BASIC OPERATIONS ==========
    
    public static void streamBasics() {
        System.out.println("\\n=== Stream API Basics ===");
        
        List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);
        
        // filter - select elements matching condition
        List<Integer> evenNumbers = numbers.stream()
            .filter(n -> n % 2 == 0)
            .collect(Collectors.toList());
        System.out.println("Even numbers: " + evenNumbers);
        
        // map - transform each element
        List<Integer> squares = numbers.stream()
            .map(n -> n * n)
            .collect(Collectors.toList());
        System.out.println("Squares: " + squares);
        
        // sorted - sort elements
        List<Integer> sortedDesc = numbers.stream()
            .sorted(Comparator.reverseOrder())
            .collect(Collectors.toList());
        System.out.println("Sorted descending: " + sortedDesc);
        
        // distinct - remove duplicates
        List<Integer> duplicates = Arrays.asList(1, 2, 2, 3, 3, 3, 4);
        List<Integer> unique = duplicates.stream()
            .distinct()
            .collect(Collectors.toList());
        System.out.println("Unique: " + unique);
        
        // limit - take first n elements
        List<Integer> first3 = numbers.stream()
            .limit(3)
            .collect(Collectors.toList());
        System.out.println("First 3: " + first3);
        
        // skip - skip first n elements
        List<Integer> skip5 = numbers.stream()
            .skip(5)
            .collect(Collectors.toList());
        System.out.println("Skip first 5: " + skip5);
        
        // forEach - perform action on each element
        System.out.print("Printing: ");
        numbers.stream()
            .filter(n -> n > 5)
            .forEach(n -> System.out.print(n + " "));
        System.out.println();
    }
    
    // ========== STREAM API - ADVANCED OPERATIONS ==========
    
    public static void streamAdvanced() {
        System.out.println("\\n=== Stream API Advanced ===");
        
        List<String> words = Arrays.asList("Java", "Python", "JavaScript", "C++", "Go");
        
        // reduce - combine elements
        Optional<Integer> totalLength = words.stream()
            .map(String::length)
            .reduce((a, b) -> a + b);
        System.out.println("Total length: " + totalLength.orElse(0));
        
        // reduce with identity
        int sum = Arrays.asList(1, 2, 3, 4, 5).stream()
            .reduce(0, (a, b) -> a + b);
        System.out.println("Sum: " + sum);
        
        // count - count elements
        long count = words.stream()
            .filter(w -> w.length() > 4)
            .count();
        System.out.println("Words with length > 4: " + count);
        
        // anyMatch, allMatch, noneMatch
        boolean hasLongWord = words.stream().anyMatch(w -> w.length() > 10);
        boolean allUpperCase = words.stream().allMatch(w -> w.equals(w.toUpperCase()));
        boolean noEmptyString = words.stream().noneMatch(String::isEmpty);
        
        System.out.println("Has long word: " + hasLongWord);
        System.out.println("All uppercase: " + allUpperCase);
        System.out.println("No empty strings: " + noEmptyString);
        
        // findFirst, findAny
        Optional<String> firstPython = words.stream()
            .filter(w -> w.startsWith("P"))
            .findFirst();
        System.out.println("First word starting with P: " + firstPython.orElse("None"));
        
        // min, max
        Optional<String> shortest = words.stream()
            .min(Comparator.comparingInt(String::length));
        Optional<String> longest = words.stream()
            .max(Comparator.comparingInt(String::length));
        
        System.out.println("Shortest: " + shortest.orElse(""));
        System.out.println("Longest: " + longest.orElse(""));
    }
    
    // ========== COMPLEX STREAM EXAMPLE ==========
    
    static class Employee {
        String name;
        String department;
        int age;
        double salary;
        
        Employee(String name, String dept, int age, double salary) {
            this.name = name;
            this.department = dept;
            this.age = age;
            this.salary = salary;
        }
        
        @Override
        public String toString() {
            return name + " (" + department + ", $" + salary + ")";
        }
    }
    
    public static void complexStreamExample() {
        System.out.println("\\n=== Complex Stream Example ===");
        
        List<Employee> employees = Arrays.asList(
            new Employee("Alice", "IT", 28, 75000),
            new Employee("Bob", "HR", 35, 60000),
            new Employee("Charlie", "IT", 32, 80000),
            new Employee("David", "Finance", 45, 90000),
            new Employee("Eve", "IT", 29, 72000),
            new Employee("Frank", "HR", 38, 65000)
        );
        
        // Find average salary by department
        Map<String, Double> avgSalaryByDept = employees.stream()
            .collect(Collectors.groupingBy(
                e -> e.department,
                Collectors.averagingDouble(e -> e.salary)
            ));
        System.out.println("Average salary by department: " + avgSalaryByDept);
        
        // Find top 2 highest paid employees
        List<Employee> topPaid = employees.stream()
            .sorted(Comparator.comparingDouble((Employee e) -> e.salary).reversed())
            .limit(2)
            .collect(Collectors.toList());
        System.out.println("Top 2 highest paid: " + topPaid);
        
        // Group employees by department
        Map<String, List<Employee>> byDepartment = employees.stream()
            .collect(Collectors.groupingBy(e -> e.department));
        System.out.println("Employees by department: " + byDepartment);
        
        // Count employees by department
        Map<String, Long> countByDept = employees.stream()
            .collect(Collectors.groupingBy(
                e -> e.department,
                Collectors.counting()
            ));
        System.out.println("Employee count by department: " + countByDept);
        
        // Get names of IT employees with salary > 70000
        List<String> itHighEarners = employees.stream()
            .filter(e -> e.department.equals("IT"))
            .filter(e -> e.salary > 70000)
            .map(e -> e.name)
            .collect(Collectors.toList());
        System.out.println("IT high earners: " + itHighEarners);
        
        // Partition employees by age threshold
        Map<Boolean, List<Employee>> partitioned = employees.stream()
            .collect(Collectors.partitioningBy(e -> e.age >= 35));
        System.out.println("Employees 35+: " + partitioned.get(true).size());
        System.out.println("Employees <35: " + partitioned.get(false).size());
    }
    
    // ========== METHOD REFERENCES ==========
    
    public static void methodReferencesDemo() {
        System.out.println("\\n=== Method References ===");
        
        List<String> names = Arrays.asList("Alice", "Bob", "Charlie");
        
        // Lambda
        names.forEach(name -> System.out.println(name));
        
        // Method reference - instance method
        names.forEach(System.out::println);
        
        // Static method reference
        List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5);
        numbers.stream()
            .map(String::valueOf)  // Integer::toString would also work
            .forEach(System.out::println);
        
        // Constructor reference
        Supplier<List<String>> listSupplier = ArrayList::new;
        List<String> newList = listSupplier.get();
        
        // Instance method of arbitrary object
        List<String> sortedNames = names.stream()
            .sorted(String::compareToIgnoreCase)
            .collect(Collectors.toList());
        System.out.println("Sorted: " + sortedNames);
    }
    
    // ========== OPTIONAL CLASS ==========
    
    public static void optionalDemo() {
        System.out.println("\\n=== Optional Demo ===");
        
        // Creating Optional
        Optional<String> nonEmpty = Optional.of("Hello");
        Optional<String> nullable = Optional.ofNullable(null);
        Optional<String> empty = Optional.empty();
        
        // isPresent, isEmpty
        System.out.println("nonEmpty present: " + nonEmpty.isPresent());
        System.out.println("nullable empty: " + nullable.isEmpty());
        
        // get() - throws exception if empty
        try {
            String value = nonEmpty.get();
            System.out.println("Value: " + value);
        } catch (NoSuchElementException e) {
            System.out.println("Value not present");
        }
        
        // orElse - provide default value
        String result1 = nullable.orElse("Default");
        System.out.println("Result with orElse: " + result1);
        
        // orElseGet - provide default using Supplier
        String result2 = nullable.orElseGet(() -> "Computed Default");
        
        // orElseThrow - throw custom exception
        try {
            String result3 = nullable.orElseThrow(() -> 
                new IllegalArgumentException("Value required"));
        } catch (IllegalArgumentException e) {
            System.out.println("Exception: " + e.getMessage());
        }
        
        // ifPresent - perform action if present
        nonEmpty.ifPresent(val -> System.out.println("Value present: " + val));
        
        // map - transform value if present
        Optional<Integer> length = nonEmpty.map(String::length);
        System.out.println("Length: " + length.orElse(0));
        
        // flatMap - when mapping function returns Optional
        Optional<String> upper = nonEmpty.flatMap(s -> Optional.of(s.toUpperCase()));
        System.out.println("Upper: " + upper.orElse(""));
        
        // filter - filter based on predicate
        Optional<String> filtered = nonEmpty.filter(s -> s.length() > 3);
        System.out.println("Filtered: " + filtered.orElse("Too short"));
    }
    
    // ========== DATE TIME API ==========
    
    public static void dateTimeAPIDemo() {
        System.out.println("\\n=== Date Time API ===");
        
        // LocalDate - date without time
        LocalDate today = LocalDate.now();
        LocalDate birthday = LocalDate.of(1990, 5, 15);
        
        System.out.println("Today: " + today);
        System.out.println("Birthday: " + birthday);
        
        // Date arithmetic
        LocalDate nextWeek = today.plusWeeks(1);
        LocalDate lastYear = today.minusYears(1);
        
        // LocalTime - time without date
        LocalTime now = LocalTime.now();
        LocalTime meetingTime = LocalTime.of(14, 30);
        
        System.out.println("Current time: " + now);
        System.out.println("Meeting time: " + meetingTime);
        
        // LocalDateTime - date and time
        LocalDateTime currentDateTime = LocalDateTime.now();
        LocalDateTime specificDateTime = LocalDateTime.of(2024, 12, 25, 18, 30);
        
        System.out.println("Current date-time: " + currentDateTime);
        
        // Formatting
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss");
        String formatted = currentDateTime.format(formatter);
        System.out.println("Formatted: " + formatted);
        
        // Parsing
        LocalDate parsed = LocalDate.parse("2024-12-25");
        System.out.println("Parsed date: " + parsed);
        
        // Period - date-based amount of time
        Period period = Period.between(birthday, today);
        System.out.println("Age: " + period.getYears() + " years");
        
        // Duration - time-based amount of time
        LocalTime start = LocalTime.of(9, 0);
        LocalTime end = LocalTime.of(17, 30);
        Duration duration = Duration.between(start, end);
        System.out.println("Work hours: " + duration.toHours());
        
        // ZonedDateTime - with timezone
        ZonedDateTime zonedNow = ZonedDateTime.now();
        ZonedDateTime tokyo = ZonedDateTime.now(ZoneId.of("Asia/Tokyo"));
        
        System.out.println("Current zone: " + zonedNow);
        System.out.println("Tokyo time: " + tokyo);
    }
    
    public static void main(String[] args) {
        lambdaBasics();
        functionalInterfacesDemo();
        streamBasics();
        streamAdvanced();
        complexStreamExample();
        methodReferencesDemo();
        optionalDemo();
        dateTimeAPIDemo();
    }
}`,
        keyPoints: [
          "Lambda syntax: (params) -> expression or (params) -> { statements }",
          "Functional interface has exactly one abstract method (SAM)",
          "Streams are lazy - intermediate operations only execute when terminal operation called",
          "Use map() for transformation, filter() for selection, reduce() for aggregation",
          "Method references are shorthand for lambdas calling existing methods",
          "Optional prevents NullPointerException, use orElse() or orElseGet() for defaults",
          "Never call Optional.get() without checking isPresent()",
          "LocalDate/LocalTime/LocalDateTime are immutable and thread-safe",
          "Use collect(Collectors.toList()) to convert stream to list",
          "Parallel streams can improve performance but aren't always faster"
        ]
      }
    practiceProblems: [
      { 
        title: "Two Sum",
        difficulty: "Easy", 
        description: "Given an array of integers and a target, find two numbers that add up to the target. Return their indices.",
        solution: "Use HashMap to store complements. Time: O(n), Space: O(n)"
      },
      { 
        title: "Valid Parentheses",
        difficulty: "Easy", 
        description: "Given a string containing '()', '{}', '[]', determine if the input string is valid.",
        solution: "Use Stack to match opening and closing brackets. Time: O(n), Space: O(n)"
      },
      { 
        title: "Group Anagrams",
        difficulty: "Medium", 
        description: "Group strings that are anagrams of each other together.",
        solution: "Use HashMap with sorted string as key. Time: O(n*k*log k), Space: O(n*k)"
      },
      { 
        title: "LRU Cache",
        difficulty: "Hard", 
        description: "Implement Least Recently Used cache with O(1) get and put operations.",
        solution: "Use HashMap + Doubly LinkedList. HashMap for O(1) lookup, LinkedList for O(1) insertion/deletion"
      }
    ]
  },
  "dsa": {
    overview: "Data Structures and Algorithms form the core of technical coding interviews. Master these concepts to solve any coding problem efficiently. This module covers 20+ data structures, 30+ algorithms, and 100+ practice problems from easy to hard levels.",
    sections: [
      {
        title: "Arrays and Strings - Foundation",
        image: dataStructures,
        content: `Arrays are the most fundamental data structure. Mastering array manipulation techniques is crucial for solving 60% of interview problems.

**Array Characteristics:**
- Fixed size (in Java, dynamic size with ArrayList)
- Contiguous memory allocation
- Random access in O(1) time
- Cache-friendly due to locality of reference

**Common Array Patterns:**

**1. Two Pointer Technique:**
Used for problems involving pairs, reversing, or partitioning. Two pointers move towards each other or in the same direction.

Use cases:
- Finding pairs with target sum in sorted array
- Removing duplicates
- Reversing array
- Container with most water
- Three sum problem

**2. Sliding Window:**
Maintains a window that slides over data to find optimal solutions for subarray/substring problems.

Types:
- Fixed-size window: Maximum sum of k consecutive elements
- Variable-size window: Longest substring with k distinct characters

Use cases:
- Maximum/minimum sum subarray of size k
- Longest substring without repeating characters
- Minimum window substring
- Permutation in string

**3. Kadane's Algorithm:**
Find maximum sum contiguous subarray in O(n) time.
Key insight: At each position, decide whether to extend current subarray or start new one.

**4. Prefix Sum:**
Precompute cumulative sums to answer range queries in O(1) time after O(n) preprocessing.

**5. Dutch National Flag:**
Partition array into three sections in single pass (used in QuickSort).

**String Manipulation:**
Strings in Java are immutable. Use StringBuilder for efficient concatenation.

Common string problems:
- Pattern matching (KMP, Rabin-Karp)
- Palindrome checking
- Anagram detection
- Longest common substring/subsequence
- String compression`,
        codeExample: `public class ArraysAndStrings {
    
    // ========== TWO POINTER TECHNIQUE ==========
    
    /**
     * Two Sum II - Input array is sorted
     * Find two numbers that add up to target
     * Time: O(n), Space: O(1)
     */
    public static int[] twoSumSorted(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        
        while (left < right) {
            int sum = nums[left] + nums[right];
            
            if (sum == target) {
                return new int[]{left + 1, right + 1};  // 1-indexed
            } else if (sum < target) {
                left++;  // Need larger sum
            } else {
                right--;  // Need smaller sum
            }
        }
        
        return new int[]{-1, -1};  // Not found
    }
    
    /**
     * Container With Most Water
     * Find two lines that form container with maximum water
     * Time: O(n), Space: O(1)
     */
    public static int maxArea(int[] height) {
        int left = 0, right = height.length - 1;
        int maxWater = 0;
        
        while (left < right) {
            int width = right - left;
            int h = Math.min(height[left], height[right]);
            maxWater = Math.max(maxWater, width * h);
            
            // Move pointer with smaller height
            if (height[left] < height[right]) {
                left++;
            } else {
                right--;
            }
        }
        
        return maxWater;
    }
    
    /**
     * Remove Duplicates from Sorted Array
     * Modify array in-place, return length of array with unique elements
     * Time: O(n), Space: O(1)
     */
    public static int removeDuplicates(int[] nums) {
        if (nums.length == 0) return 0;
        
        int writeIndex = 1;  // Next position to write unique element
        
        for (int i = 1; i < nums.length; i++) {
            if (nums[i] != nums[i - 1]) {
                nums[writeIndex] = nums[i];
                writeIndex++;
            }
        }
        
        return writeIndex;
    }
    
    // ========== SLIDING WINDOW ==========
    
    /**
     * Maximum Sum Subarray of Size K (Fixed Window)
     * Time: O(n), Space: O(1)
     */
    public static int maxSumSubarray(int[] arr, int k) {
        if (arr.length < k) return -1;
        
        // Calculate sum of first window
        int windowSum = 0;
        for (int i = 0; i < k; i++) {
            windowSum += arr[i];
        }
        
        int maxSum = windowSum;
        
        // Slide the window
        for (int i = k; i < arr.length; i++) {
            windowSum = windowSum - arr[i - k] + arr[i];  // Remove left, add right
            maxSum = Math.max(maxSum, windowSum);
        }
        
        return maxSum;
    }
    
    /**
     * Longest Substring Without Repeating Characters (Variable Window)
     * Time: O(n), Space: O(min(n, m)) where m is charset size
     */
    public static int lengthOfLongestSubstring(String s) {
        HashMap<Character, Integer> lastSeen = new HashMap<>();
        int maxLength = 0;
        int start = 0;
        
        for (int end = 0; end < s.length(); end++) {
            char c = s.charAt(end);
            
            // If character seen before in current window
            if (lastSeen.containsKey(c) && lastSeen.get(c) >= start) {
                start = lastSeen.get(c) + 1;  // Shrink window
            }
            
            lastSeen.put(c, end);
            maxLength = Math.max(maxLength, end - start + 1);
        }
        
        return maxLength;
    }
    
    /**
     * Minimum Window Substring
     * Find smallest substring of s that contains all characters of t
     * Time: O(m + n), Space: O(m + n)
     */
    public static String minWindow(String s, String t) {
        if (s.length() < t.length()) return "";
        
        // Count characters in t
        HashMap<Character, Integer> required = new HashMap<>();
        for (char c : t.toCharArray()) {
            required.put(c, required.getOrDefault(c, 0) + 1);
        }
        
        int left = 0, right = 0;
        int formed = 0;  // Number of unique chars in current window with desired frequency
        int required_size = required.size();
        
        HashMap<Character, Integer> windowCounts = new HashMap<>();
        
        int minLength = Integer.MAX_VALUE;
        int minLeft = 0;
        
        while (right < s.length()) {
            // Expand window
            char c = s.charAt(right);
            windowCounts.put(c, windowCounts.getOrDefault(c, 0) + 1);
            
            if (required.containsKey(c) && 
                windowCounts.get(c).intValue() == required.get(c).intValue()) {
                formed++;
            }
            
            // Contract window
            while (left <= right && formed == required_size) {
                // Update result
                if (right - left + 1 < minLength) {
                    minLength = right - left + 1;
                    minLeft = left;
                }
                
                char leftChar = s.charAt(left);
                windowCounts.put(leftChar, windowCounts.get(leftChar) - 1);
                
                if (required.containsKey(leftChar) && 
                    windowCounts.get(leftChar) < required.get(leftChar)) {
                    formed--;
                }
                
                left++;
            }
            
            right++;
        }
        
        return minLength == Integer.MAX_VALUE ? "" : 
               s.substring(minLeft, minLeft + minLength);
    }
    
    // ========== KADANE'S ALGORITHM ==========
    
    /**
     * Maximum Subarray Sum
     * Time: O(n), Space: O(1)
     */
    public static int maxSubArray(int[] nums) {
        int maxSoFar = nums[0];
        int maxEndingHere = nums[0];
        
        for (int i = 1; i < nums.length; i++) {
            // Either extend current subarray or start new one
            maxEndingHere = Math.max(nums[i], maxEndingHere + nums[i]);
            maxSoFar = Math.max(maxSoFar, maxEndingHere);
        }
        
        return maxSoFar;
    }
    
    /**
     * Maximum Subarray Sum with indices
     * Returns [maxSum, startIndex, endIndex]
     */
    public static int[] maxSubArrayWithIndices(int[] nums) {
        int maxSoFar = nums[0];
        int maxEndingHere = nums[0];
        
        int start = 0, end = 0;
        int tempStart = 0;
        
        for (int i = 1; i < nums.length; i++) {
            if (maxEndingHere < 0) {
                maxEndingHere = nums[i];
                tempStart = i;
            } else {
                maxEndingHere += nums[i];
            }
            
            if (maxEndingHere > maxSoFar) {
                maxSoFar = maxEndingHere;
                start = tempStart;
                end = i;
            }
        }
        
        return new int[]{maxSoFar, start, end};
    }
    
    // ========== PREFIX SUM ==========
    
    /**
     * Range Sum Query - Immutable
     * Preprocess array to answer range sum queries in O(1)
     */
    static class NumArray {
        private int[] prefixSum;
        
        public NumArray(int[] nums) {
            prefixSum = new int[nums.length + 1];
            for (int i = 0; i < nums.length; i++) {
                prefixSum[i + 1] = prefixSum[i] + nums[i];
            }
        }
        
        public int sumRange(int left, int right) {
            return prefixSum[right + 1] - prefixSum[left];
        }
    }
    
    /**
     * Subarray Sum Equals K
     * Count subarrays with sum equal to k
     * Time: O(n), Space: O(n)
     */
    public static int subarraySum(int[] nums, int k) {
        HashMap<Integer, Integer> prefixSumCount = new HashMap<>();
        prefixSumCount.put(0, 1);  // Empty subarray has sum 0
        
        int count = 0;
        int currentSum = 0;
        
        for (int num : nums) {
            currentSum += num;
            
            // If (currentSum - k) exists, we found subarray with sum k
            if (prefixSumCount.containsKey(currentSum - k)) {
                count += prefixSumCount.get(currentSum - k);
            }
            
            prefixSumCount.put(currentSum, 
                prefixSumCount.getOrDefault(currentSum, 0) + 1);
        }
        
        return count;
    }
    
    // ========== STRING ALGORITHMS ==========
    
    /**
     * Check if two strings are anagrams
     * Time: O(n), Space: O(1) - alphabet size is constant
     */
    public static boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;
        
        int[] counts = new int[26];  // Assuming lowercase English letters
        
        for (int i = 0; i < s.length(); i++) {
            counts[s.charAt(i) - 'a']++;
            counts[t.charAt(i) - 'a']--;
        }
        
        for (int count : counts) {
            if (count != 0) return false;
        }
        
        return true;
    }
    
    /**
     * Longest Palindromic Substring
     * Time: O(n^2), Space: O(1)
     */
    public static String longestPalindrome(String s) {
        if (s == null || s.length() < 1) return "";
        
        int start = 0, end = 0;
        
        for (int i = 0; i < s.length(); i++) {
            // Check odd-length palindromes (center is single character)
            int len1 = expandAroundCenter(s, i, i);
            // Check even-length palindromes (center is between two characters)
            int len2 = expandAroundCenter(s, i, i + 1);
            
            int maxLen = Math.max(len1, len2);
            
            if (maxLen > end - start) {
                start = i - (maxLen - 1) / 2;
                end = i + maxLen / 2;
            }
        }
        
        return s.substring(start, end + 1);
    }
    
    private static int expandAroundCenter(String s, int left, int right) {
        while (left >= 0 && right < s.length() && 
               s.charAt(left) == s.charAt(right)) {
            left--;
            right++;
        }
        return right - left - 1;
    }
    
    /**
     * String to Integer (atoi)
     * Convert string to integer, handling edge cases
     */
    public static int myAtoi(String s) {
        if (s == null || s.length() == 0) return 0;
        
        int i = 0, n = s.length();
        
        // Skip leading whitespace
        while (i < n && s.charAt(i) == ' ') {
            i++;
        }
        
        if (i == n) return 0;
        
        // Check sign
        int sign = 1;
        if (s.charAt(i) == '+' || s.charAt(i) == '-') {
            sign = (s.charAt(i) == '-') ? -1 : 1;
            i++;
        }
        
        // Convert digits
        int result = 0;
        while (i < n && Character.isDigit(s.charAt(i))) {
            int digit = s.charAt(i) - '0';
            
            // Check for overflow
            if (result > Integer.MAX_VALUE / 10 || 
                (result == Integer.MAX_VALUE / 10 && digit > 7)) {
                return (sign == 1) ? Integer.MAX_VALUE : Integer.MIN_VALUE;
            }
            
            result = result * 10 + digit;
            i++;
        }
        
        return result * sign;
    }
}`,
        keyPoints: [
          "Two pointers work well for sorted arrays and palindrome problems",
          "Sliding window is optimal for subarray/substring problems - better than brute force O(n²)",
          "Kadane's algorithm solves maximum subarray in O(n) - key insight: max ending at i = max(arr[i], max ending at i-1 + arr[i])",
          "Prefix sum enables O(1) range queries after O(n) preprocessing",
          "For string problems, consider HashMap for character frequency",
          "Always check for edge cases: empty array, single element, all negatives",
          "StringBuilder is more efficient than String concatenation in loops",
          "Java strings are immutable - creating new string on every modification"
        ]
      }
    ],
    practiceProblems: [
      {
        title: "Binary Search",
        difficulty: "Easy",
        description: "Implement binary search in sorted array. Time: O(log n)",
        solution: "Iteratively divide search space in half. Check mid element, adjust left/right pointers."
      },
      {
        title: "Merge Two Sorted Lists",
        difficulty: "Easy",
        description: "Merge two sorted linked lists into one sorted list",
        solution: "Use two pointers, compare nodes, build new list. Time: O(m+n), Space: O(1)"
      },
      {
        title: "Longest Palindromic Substring",
        difficulty: "Medium",
        description: "Find the longest palindromic substring in given string",
        solution: "Expand around center for each position. Time: O(n²), Space: O(1)"
      },
      {
        title: "Trapping Rain Water",
        difficulty: "Hard",
        description: "Calculate how much water can be trapped between elevation bars",
        solution: "Two pointers from both ends, track max heights. Time: O(n), Space: O(1)"
      }
    ]
  }
};

// Placeholder content for topics not yet fully detailed
["oop-design", "microservices", "database", "git", "security"].forEach(topicId => {
  if (!courseContent[topicId]) {
    courseContent[topicId] = {
      overview: `Comprehensive content for ${topicId} coming soon. This will cover all essential concepts, patterns, and best practices with detailed explanations and code examples.`,
      sections: [
        {
          title: "Introduction",
          content: "Detailed content is being prepared to provide you with industry-standard knowledge and practical skills.",
          keyPoints: ["Comprehensive coverage", "Real-world examples", "Interview-focused content"]
        }
      ],
      practiceProblems: []
    };
  }
});