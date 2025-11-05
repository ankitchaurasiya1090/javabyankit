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
      }
    ],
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