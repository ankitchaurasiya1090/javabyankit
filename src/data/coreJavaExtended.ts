// Additional Core Java sections - Strings, Methods, OOP, Collections, JDBC
import { ContentSection } from "./courseContent";

export const coreJavaExtendedSections: ContentSection[] = [
  {
    title: "7. Strings in Java",
    content: `**Topic: Strings**

**Explanation:**
Strings in Java are objects that represent sequences of characters. The String class is immutable — once created, its value cannot be changed. Java provides two ways to create strings:

**1. String Literal (String Pool):**
String s1 = "Hello"; — stored in String Pool (heap area). If same literal exists, it returns reference to existing one.

**2. Using new keyword:**
String s2 = new String("Hello"); — always creates new object in heap, even if same value exists in pool.

**String Pool:**
Special memory area in heap that stores unique string literals. This saves memory by reusing identical strings.

**String vs StringBuffer vs StringBuilder:**
- **String:** Immutable, thread-safe, slow for modifications
- **StringBuffer:** Mutable, thread-safe (synchronized), moderate speed
- **StringBuilder:** Mutable, NOT thread-safe, fastest

**Important String Methods:**
length(), charAt(), substring(), indexOf(), lastIndexOf(), contains(), equals(), equalsIgnoreCase(), compareTo(), toLowerCase(), toUpperCase(), trim(), strip(), replace(), split(), join(), valueOf(), toCharArray(), isEmpty(), isBlank()`,
    codeExample: `public class StringsComplete {
    public static void main(String[] args) {
        // ===== STRING CREATION =====
        String s1 = "Hello";            // String literal (String Pool)
        String s2 = "Hello";            // Same reference as s1
        String s3 = new String("Hello"); // New object in heap
        
        System.out.println(s1 == s2);       // true (same pool reference)
        System.out.println(s1 == s3);       // false (different objects)
        System.out.println(s1.equals(s3));  // true (same content)
        
        // ===== STRING METHODS =====
        String str = "  Java Programming  ";
        
        System.out.println("Length: " + str.length());           // 20
        System.out.println("charAt(2): " + str.charAt(2));       // J
        System.out.println("Trim: '" + str.trim() + "'");        // 'Java Programming'
        System.out.println("Upper: " + str.trim().toUpperCase()); // JAVA PROGRAMMING
        System.out.println("Lower: " + str.trim().toLowerCase()); // java programming
        System.out.println("Substring: " + str.trim().substring(0, 4)); // Java
        System.out.println("Contains: " + str.contains("Java")); // true
        System.out.println("IndexOf: " + str.indexOf("Pro"));    // 7
        System.out.println("Replace: " + str.trim().replace("Java", "Python"));
        
        // Split
        String csv = "apple,banana,cherry,date";
        String[] fruits = csv.split(",");
        for (String fruit : fruits) {
            System.out.println("Fruit: " + fruit);
        }
        
        // Join
        String joined = String.join(" - ", "Java", "Python", "C++");
        System.out.println("Joined: " + joined); // Java - Python - C++
        
        // ===== IMMUTABILITY =====
        String original = "Hello";
        String modified = original.concat(" World");
        System.out.println("Original: " + original); // Hello (unchanged!)
        System.out.println("Modified: " + modified);  // Hello World
        
        // ===== StringBuilder (Mutable, Fast) =====
        StringBuilder sb = new StringBuilder("Hello");
        sb.append(" World");
        sb.insert(5, ",");
        sb.replace(0, 5, "Hi");
        sb.delete(2, 3);
        sb.reverse();
        System.out.println("StringBuilder: " + sb);
        
        // ===== String Comparison =====
        String a = "hello", b = "HELLO";
        System.out.println(a.equals(b));           // false
        System.out.println(a.equalsIgnoreCase(b)); // true
        System.out.println(a.compareTo("hello"));  // 0 (equal)
        System.out.println(a.compareTo("world"));  // negative (a < w)
        
        // ===== String Conversion =====
        int num = 42;
        String numStr = String.valueOf(num);      // int to String
        int parsed = Integer.parseInt(numStr);    // String to int
        double d = Double.parseDouble("3.14");    // String to double
        System.out.println("Parsed: " + parsed + ", " + d);
        
        // ===== Common Interview: Reverse a String =====
        String toReverse = "Hello World";
        String reversed = new StringBuilder(toReverse).reverse().toString();
        System.out.println("Reversed: " + reversed);
        
        // Check Palindrome
        String word = "madam";
        boolean isPalindrome = word.equals(new StringBuilder(word).reverse().toString());
        System.out.println(word + " is palindrome: " + isPalindrome);
        
        // Count vowels
        String text = "Java Programming";
        long vowelCount = text.toLowerCase().chars()
            .filter(c -> "aeiou".indexOf(c) != -1).count();
        System.out.println("Vowels in '" + text + "': " + vowelCount);
    }
}

/* OUTPUT:
true
false
true
Length: 20
charAt(2): J
Trim: 'Java Programming'
Upper: JAVA PROGRAMMING
Lower: java programming
Substring: Java
Contains: true
IndexOf: 7
Reversed: dlroW olleH
madam is palindrome: true
Vowels in 'Java Programming': 5
*/`,
    keyPoints: [
      "Strings are immutable — any modification creates a new object",
      "Use equals() for content comparison, not == (which checks reference)",
      "String Pool saves memory by reusing identical string literals",
      "StringBuilder is fastest for string manipulation (not thread-safe)",
      "StringBuffer is thread-safe but slower than StringBuilder",
      "Always use equals()/equalsIgnoreCase() for string comparison",
      "split() returns String array, join() combines strings",
      "valueOf() converts primitives to String, parseInt()/parseDouble() for reverse"
    ]
  },
  {
    title: "8. Methods and Recursion",
    content: `**Topic: Methods and Recursion**

**Explanation:**
A method is a block of code that performs a specific task and can be called (invoked) whenever needed. Methods promote code reusability, modularity, and readability.

**Method Syntax:**
accessModifier returnType methodName(parameters) {
    // method body
    return value; // if not void
}

**Method Types:**
1. **Instance methods:** Belong to object, need object to call
2. **Static methods:** Belong to class, called using class name
3. **Abstract methods:** No body, must be overridden in subclass
4. **Final methods:** Cannot be overridden
5. **Synchronized methods:** Thread-safe

**Parameter Passing:**
- **Pass by Value:** Java always passes by value
- Primitives: Copy of value is passed
- Objects: Copy of reference is passed (NOT the object itself)

**Method Overloading:**
Same method name, different parameter lists (different number, type, or order of parameters). Return type alone doesn't differentiate.

**Recursion:**
A method calling itself to solve smaller instances of the same problem.
- Must have a base case (stopping condition)
- Each recursive call should move toward the base case
- Uses stack memory (risk of StackOverflowError)

**Varargs (Variable Arguments):**
methodName(int... nums) — accepts any number of arguments of specified type.`,
    codeExample: `public class MethodsAndRecursion {
    
    // ===== BASIC METHODS =====
    
    // Method with return type
    public static int add(int a, int b) {
        return a + b;
    }
    
    // Void method (no return)
    public static void greet(String name) {
        System.out.println("Hello, " + name + "!");
    }
    
    // ===== METHOD OVERLOADING =====
    public static int multiply(int a, int b) {
        return a * b;
    }
    
    public static double multiply(double a, double b) {
        return a * b;
    }
    
    public static int multiply(int a, int b, int c) {
        return a * b * c;
    }
    
    // ===== VARARGS =====
    public static int sum(int... numbers) {
        int total = 0;
        for (int num : numbers) {
            total += num;
        }
        return total;
    }
    
    // ===== RECURSION =====
    
    // Factorial: n! = n * (n-1) * ... * 1
    public static long factorial(int n) {
        if (n <= 1) return 1;           // Base case
        return n * factorial(n - 1);    // Recursive call
    }
    
    // Fibonacci: 0, 1, 1, 2, 3, 5, 8, 13...
    public static int fibonacci(int n) {
        if (n <= 0) return 0;           // Base case
        if (n == 1) return 1;           // Base case
        return fibonacci(n - 1) + fibonacci(n - 2); // Recursive
    }
    
    // Power: base^exponent
    public static double power(double base, int exp) {
        if (exp == 0) return 1;
        if (exp < 0) return 1 / power(base, -exp);
        return base * power(base, exp - 1);
    }
    
    // Binary Search (recursive)
    public static int binarySearch(int[] arr, int target, int low, int high) {
        if (low > high) return -1;      // Base case: not found
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) return binarySearch(arr, target, mid + 1, high);
        return binarySearch(arr, target, low, mid - 1);
    }
    
    // Tower of Hanoi
    public static void towerOfHanoi(int n, char from, char to, char aux) {
        if (n == 1) {
            System.out.println("Move disk 1 from " + from + " to " + to);
            return;
        }
        towerOfHanoi(n - 1, from, aux, to);
        System.out.println("Move disk " + n + " from " + from + " to " + to);
        towerOfHanoi(n - 1, aux, to, from);
    }
    
    public static void main(String[] args) {
        System.out.println("add(5, 3) = " + add(5, 3));
        greet("Java Developer");
        
        // Method Overloading
        System.out.println("multiply(3, 4) = " + multiply(3, 4));
        System.out.println("multiply(2.5, 3.0) = " + multiply(2.5, 3.0));
        System.out.println("multiply(2, 3, 4) = " + multiply(2, 3, 4));
        
        // Varargs
        System.out.println("sum(1,2,3) = " + sum(1, 2, 3));
        System.out.println("sum(1,2,3,4,5) = " + sum(1, 2, 3, 4, 5));
        
        // Recursion
        System.out.println("5! = " + factorial(5));           // 120
        System.out.println("fib(7) = " + fibonacci(7));       // 13
        System.out.println("2^10 = " + power(2, 10));         // 1024.0
        
        // Binary Search
        int[] sorted = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
        System.out.println("Index of 23: " + binarySearch(sorted, 23, 0, sorted.length - 1));
        
        // Tower of Hanoi
        System.out.println("\\nTower of Hanoi (3 disks):");
        towerOfHanoi(3, 'A', 'C', 'B');
    }
}`,
    keyPoints: [
      "Methods promote reusability and modularity",
      "Java uses pass-by-value (copies reference for objects)",
      "Method overloading: same name, different parameters",
      "Recursion needs a base case to prevent infinite loops",
      "Each recursive call uses stack memory — risk of StackOverflowError",
      "Varargs (int... nums) allows flexible number of arguments",
      "Static methods don't need object, instance methods do"
    ]
  },
  {
    title: "9. Classes and Objects",
    content: `**Topic: Classes and Objects**

**Explanation:**
Java is an object-oriented language where everything revolves around classes and objects.

**Class:** A blueprint/template that defines properties (fields) and behaviors (methods).
**Object:** An instance of a class — a real entity created from the blueprint.

**Components of a Class:**
1. **Fields (Instance Variables):** Store object's state
2. **Methods:** Define object's behavior
3. **Constructors:** Initialize objects
4. **Blocks:** Static and instance initializer blocks
5. **Nested Classes:** Class within a class

**Creating Objects:**
ClassName obj = new ClassName();
- new: Allocates memory in heap
- Constructor is called to initialize the object
- Reference variable (obj) is stored in stack

**Memory Model:**
- **Stack:** Stores references and local variables
- **Heap:** Stores objects and instance variables
- **Method Area:** Stores class metadata, static variables`,
    codeExample: `public class Student {
    // Fields (instance variables)
    private String name;
    private int age;
    private double gpa;
    private static int studentCount = 0; // Shared across all objects
    
    // Constructor
    public Student(String name, int age, double gpa) {
        this.name = name;
        this.age = age;
        this.gpa = gpa;
        studentCount++;
    }
    
    // Getter methods
    public String getName() { return name; }
    public int getAge() { return age; }
    public double getGpa() { return gpa; }
    
    // Setter methods
    public void setName(String name) { this.name = name; }
    public void setGpa(double gpa) {
        if (gpa >= 0 && gpa <= 4.0) {
            this.gpa = gpa;
        } else {
            System.out.println("Invalid GPA!");
        }
    }
    
    // Instance method
    public void displayInfo() {
        System.out.println("Name: " + name + ", Age: " + age + ", GPA: " + gpa);
    }
    
    // Static method
    public static int getStudentCount() {
        return studentCount;
    }
    
    // toString override
    @Override
    public String toString() {
        return "Student{name='" + name + "', age=" + age + ", gpa=" + gpa + "}";
    }
    
    // equals override
    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null || getClass() != obj.getClass()) return false;
        Student student = (Student) obj;
        return name.equals(student.name) && age == student.age;
    }
    
    @Override
    public int hashCode() {
        return java.util.Objects.hash(name, age);
    }
    
    public static void main(String[] args) {
        // Creating objects
        Student s1 = new Student("Alice", 20, 3.8);
        Student s2 = new Student("Bob", 22, 3.5);
        Student s3 = new Student("Charlie", 21, 3.9);
        
        // Using methods
        s1.displayInfo();
        s2.displayInfo();
        
        // Static method
        System.out.println("Total students: " + Student.getStudentCount());
        
        // toString
        System.out.println(s1); // Calls toString() automatically
        
        // Modify using setter
        s1.setGpa(3.9);
        System.out.println("Updated: " + s1);
    }
}

/* OUTPUT:
Name: Alice, Age: 20, GPA: 3.8
Name: Bob, Age: 22, GPA: 3.5
Total students: 3
Student{name='Alice', age=20, gpa=3.8}
Updated: Student{name='Alice', age=20, gpa=3.9}
*/`,
    keyPoints: [
      "Class is a blueprint, Object is an instance of a class",
      "Objects are created with 'new' keyword and stored in heap",
      "Instance variables belong to object, static variables belong to class",
      "Always override toString(), equals(), and hashCode()",
      "Encapsulate fields with private access and public getters/setters",
      "Static methods/fields are shared across all instances"
    ]
  },
  {
    title: "10. Constructors",
    content: `**Topic: Constructors**

**Explanation:**
A constructor is a special method that initializes an object when it is created. It has the same name as the class and no return type (not even void).

**Types of Constructors:**
1. **Default Constructor:** No parameters, auto-generated if none defined
2. **Parameterized Constructor:** Takes parameters to set initial values
3. **Copy Constructor:** Creates object by copying another object

**Constructor Chaining:**
Calling one constructor from another using this() (same class) or super() (parent class).

**Rules:**
- Constructor name must match class name
- No return type (not even void)
- Cannot be abstract, static, final, or synchronized
- this() or super() must be first statement if used
- If you define any constructor, Java does NOT provide default constructor`,
    codeExample: `public class BankAccount {
    private String accountNumber;
    private String holderName;
    private double balance;
    private String accountType;
    
    // Default constructor
    public BankAccount() {
        this("Unknown", "SAVINGS"); // Constructor chaining
        System.out.println("Default constructor called");
    }
    
    // Parameterized constructor
    public BankAccount(String holderName, String accountType) {
        this(holderName, accountType, 0.0);
        System.out.println("2-param constructor called");
    }
    
    // Full parameterized constructor
    public BankAccount(String holderName, String accountType, double balance) {
        this.accountNumber = generateAccountNumber();
        this.holderName = holderName;
        this.accountType = accountType;
        this.balance = balance;
        System.out.println("Full constructor called for " + holderName);
    }
    
    // Copy constructor
    public BankAccount(BankAccount other) {
        this.accountNumber = generateAccountNumber(); // New account number
        this.holderName = other.holderName;
        this.accountType = other.accountType;
        this.balance = other.balance;
        System.out.println("Copy constructor called");
    }
    
    private String generateAccountNumber() {
        return "ACC" + System.nanoTime();
    }
    
    public void display() {
        System.out.println("Account: " + accountNumber + 
            ", Name: " + holderName +
            ", Type: " + accountType + 
            ", Balance: $" + balance);
    }
    
    public static void main(String[] args) {
        BankAccount acc1 = new BankAccount();           // Default
        BankAccount acc2 = new BankAccount("Alice", "SAVINGS"); // 2-param
        BankAccount acc3 = new BankAccount("Bob", "CURRENT", 5000); // Full
        BankAccount acc4 = new BankAccount(acc3);       // Copy
        
        System.out.println("\\n--- Account Details ---");
        acc1.display();
        acc2.display();
        acc3.display();
        acc4.display();
    }
}`,
    keyPoints: [
      "Constructor has same name as class, no return type",
      "Default constructor is auto-generated only if no constructor defined",
      "this() calls another constructor in same class (must be first line)",
      "super() calls parent class constructor (must be first line)",
      "Copy constructor creates a new object from existing object",
      "Constructor chaining avoids code duplication"
    ]
  },
  {
    title: "11. this and static Keywords",
    content: `**Topic: this and static Keywords**

**this keyword:**
Refers to the current object instance. Used to:
1. Differentiate instance variables from parameters
2. Call other constructors (this())
3. Pass current object as argument
4. Return current object

**static keyword:**
Belongs to the class, not to any specific object. Used with:
1. **Static variables:** Shared across all instances
2. **Static methods:** Called without creating object
3. **Static blocks:** Execute when class is loaded
4. **Static inner classes:** Nested class that doesn't need outer instance

**Key Differences:**
- Static members belong to class, instance members belong to object
- Static methods cannot access instance variables directly
- Static methods cannot use 'this' keyword
- Instance methods can access both static and instance members`,
    codeExample: `public class Employee {
    // Instance variables
    private String name;
    private double salary;
    
    // Static variable (shared by all)
    private static int employeeCount = 0;
    private static String companyName;
    
    // Static block - runs once when class is loaded
    static {
        companyName = "TechCorp Inc.";
        System.out.println("Static block executed. Company: " + companyName);
    }
    
    // Instance initializer block
    {
        employeeCount++;
        System.out.println("Instance block: Employee #" + employeeCount + " created");
    }
    
    // Constructor using 'this'
    public Employee(String name, double salary) {
        this.name = name;       // 'this' differentiates field from parameter
        this.salary = salary;
    }
    
    // Instance method
    public void displayInfo() {
        System.out.println("Name: " + this.name + ", Salary: $" + this.salary);
    }
    
    // Static method
    public static int getEmployeeCount() {
        // Cannot use 'this' here
        // Cannot access 'name' or 'salary' directly
        return employeeCount;
    }
    
    // Method returning 'this' (builder pattern)
    public Employee raiseSalary(double percent) {
        this.salary += this.salary * percent / 100;
        return this; // Return current object for chaining
    }
    
    public static void main(String[] args) {
        Employee e1 = new Employee("Alice", 70000);
        Employee e2 = new Employee("Bob", 80000);
        
        e1.displayInfo();
        e2.displayInfo();
        
        // Static method called with class name
        System.out.println("Total employees: " + Employee.getEmployeeCount());
        
        // Method chaining with 'this'
        e1.raiseSalary(10).raiseSalary(5);
        System.out.println("After raises:");
        e1.displayInfo();
    }
}

/* OUTPUT:
Static block executed. Company: TechCorp Inc.
Instance block: Employee #1 created
Instance block: Employee #2 created
Name: Alice, Salary: $70000.0
Name: Bob, Salary: $80000.0
Total employees: 2
After raises:
Name: Alice, Salary: $80850.0
*/`,
    keyPoints: [
      "'this' refers to current object instance",
      "'this()' calls another constructor (must be first statement)",
      "Static variables are shared across all instances of a class",
      "Static methods cannot access instance variables or use 'this'",
      "Static block executes once when class is first loaded",
      "Use static for utility methods and constants (Math.PI, Integer.MAX_VALUE)"
    ]
  },
  {
    title: "12. Inheritance",
    content: `**Topic: Inheritance**

**Explanation:**
Inheritance allows a class (child/subclass) to inherit properties and methods from another class (parent/superclass). It promotes code reuse and establishes an IS-A relationship.

**Types of Inheritance in Java:**
1. **Single Inheritance:** One child, one parent
2. **Multilevel Inheritance:** Chain of inheritance (A → B → C)
3. **Hierarchical Inheritance:** Multiple children, one parent
4. **Multiple Inheritance:** NOT supported with classes (supported with interfaces)

**super keyword:**
- super.variable: Access parent's field
- super.method(): Call parent's method
- super(): Call parent's constructor (must be first line)

**Method Overriding:**
Child class provides its own implementation of parent's method. Rules:
- Same name, return type, and parameters
- Access modifier must be same or less restrictive
- Cannot override static, final, or private methods
- Use @Override annotation`,
    codeExample: `// Parent class
class Animal {
    protected String name;
    protected int age;
    
    public Animal(String name, int age) {
        this.name = name;
        this.age = age;
        System.out.println("Animal constructor called");
    }
    
    public void eat() {
        System.out.println(name + " is eating");
    }
    
    public void sleep() {
        System.out.println(name + " is sleeping");
    }
    
    public String toString() {
        return name + " (age: " + age + ")";
    }
}

// Child class (Single Inheritance)
class Dog extends Animal {
    private String breed;
    
    public Dog(String name, int age, String breed) {
        super(name, age);  // Call parent constructor (must be first line!)
        this.breed = breed;
        System.out.println("Dog constructor called");
    }
    
    // Method Overriding
    @Override
    public void eat() {
        super.eat(); // Call parent method
        System.out.println(name + " is eating dog food specifically");
    }
    
    // New method specific to Dog
    public void bark() {
        System.out.println(name + " says: Woof! Woof!");
    }
    
    @Override
    public String toString() {
        return super.toString() + ", Breed: " + breed;
    }
}

// Multilevel Inheritance
class Puppy extends Dog {
    private boolean isVaccinated;
    
    public Puppy(String name, int age, String breed, boolean isVaccinated) {
        super(name, age, breed);
        this.isVaccinated = isVaccinated;
    }
    
    public void play() {
        System.out.println(name + " the puppy is playing!");
    }
}

public class InheritanceDemo {
    public static void main(String[] args) {
        Dog dog = new Dog("Buddy", 5, "Golden Retriever");
        dog.eat();     // Overridden method
        dog.sleep();   // Inherited method
        dog.bark();    // Dog's own method
        System.out.println(dog);
        
        System.out.println("\\n--- Puppy ---");
        Puppy puppy = new Puppy("Max", 1, "Labrador", true);
        puppy.eat();   // Inherited from Dog (overridden)
        puppy.bark();  // Inherited from Dog
        puppy.play();  // Puppy's own method
        
        // instanceof
        System.out.println("\\ndog instanceof Animal: " + (dog instanceof Animal));  // true
        System.out.println("dog instanceof Dog: " + (dog instanceof Dog));            // true
        System.out.println("puppy instanceof Animal: " + (puppy instanceof Animal)); // true
    }
}`,
    keyPoints: [
      "Inheritance establishes IS-A relationship (Dog IS-A Animal)",
      "Java supports single inheritance only (one parent class)",
      "Use 'extends' keyword for class inheritance",
      "super() must be first statement in child constructor",
      "@Override annotation ensures correct method overriding",
      "Private members are NOT inherited (but exist in subclass)",
      "Constructors are NOT inherited",
      "Use 'instanceof' to check type hierarchy"
    ]
  },
  {
    title: "13. Polymorphism",
    content: `**Topic: Polymorphism**

**Explanation:**
Polymorphism means "many forms." It allows the same method or interface to behave differently based on the object or context.

**Two Types:**

**1. Compile-time Polymorphism (Static Binding):**
- Method Overloading: Same name, different parameters
- Determined at compile time

**2. Runtime Polymorphism (Dynamic Binding):**
- Method Overriding: Child class overrides parent method
- Determined at runtime based on actual object type
- Requires inheritance and method overriding
- Parent reference can hold child object

**Upcasting:** Assigning child object to parent reference (automatic)
Animal a = new Dog(); // Upcasting

**Downcasting:** Assigning parent reference to child type (explicit, risky)
Dog d = (Dog) a; // Downcasting — may throw ClassCastException`,
    codeExample: `// Runtime Polymorphism Example
abstract class Shape {
    protected String color;
    
    public Shape(String color) {
        this.color = color;
    }
    
    // Abstract method - must be overridden
    public abstract double area();
    public abstract double perimeter();
    
    public void displayInfo() {
        System.out.printf("%s Shape - Area: %.2f, Perimeter: %.2f%n",
            color, area(), perimeter());
    }
}

class Circle extends Shape {
    private double radius;
    
    public Circle(String color, double radius) {
        super(color);
        this.radius = radius;
    }
    
    @Override
    public double area() {
        return Math.PI * radius * radius;
    }
    
    @Override
    public double perimeter() {
        return 2 * Math.PI * radius;
    }
}

class Rectangle extends Shape {
    private double length, width;
    
    public Rectangle(String color, double length, double width) {
        super(color);
        this.length = length;
        this.width = width;
    }
    
    @Override
    public double area() {
        return length * width;
    }
    
    @Override
    public double perimeter() {
        return 2 * (length + width);
    }
}

class Triangle extends Shape {
    private double a, b, c;
    
    public Triangle(String color, double a, double b, double c) {
        super(color);
        this.a = a; this.b = b; this.c = c;
    }
    
    @Override
    public double area() {
        double s = (a + b + c) / 2;
        return Math.sqrt(s * (s - a) * (s - b) * (s - c));
    }
    
    @Override
    public double perimeter() {
        return a + b + c;
    }
}

public class PolymorphismDemo {
    public static void main(String[] args) {
        // Parent reference, child objects (POLYMORPHISM!)
        Shape[] shapes = {
            new Circle("Red", 5),
            new Rectangle("Blue", 4, 6),
            new Triangle("Green", 3, 4, 5)
        };
        
        // Same method call, different behavior!
        for (Shape shape : shapes) {
            shape.displayInfo(); // Calls overridden version
        }
        
        // Upcasting (automatic)
        Shape s = new Circle("Yellow", 3);
        s.displayInfo(); // Calls Circle's area() and perimeter()
        
        // Downcasting (explicit)
        if (s instanceof Circle) {
            Circle c = (Circle) s; // Safe downcast
            System.out.println("Circle radius accessible after downcast");
        }
    }
}

/* OUTPUT:
Red Shape - Area: 78.54, Perimeter: 31.42
Blue Shape - Area: 24.00, Perimeter: 20.00
Green Shape - Area: 6.00, Perimeter: 12.00
Yellow Shape - Area: 28.27, Perimeter: 18.85
*/`,
    keyPoints: [
      "Compile-time: Method overloading (same name, different params)",
      "Runtime: Method overriding (parent reference, child object)",
      "Upcasting is automatic, downcasting requires explicit cast",
      "Always check instanceof before downcasting to avoid ClassCastException",
      "Polymorphism enables writing flexible, extensible code",
      "JVM determines which method to call at runtime (dynamic dispatch)"
    ]
  },
  {
    title: "14. Encapsulation",
    content: `**Topic: Encapsulation**

**Explanation:**
Encapsulation is the practice of bundling data (variables) and methods that operate on the data into a single unit (class), and restricting direct access to some components. It's achieved through:

1. **Private fields:** Data hidden from outside
2. **Public getters/setters:** Controlled access to data
3. **Validation:** Ensure data integrity in setters

**Benefits:**
- Data protection and validation
- Flexibility to change internal implementation
- Better maintainability
- Loose coupling between classes

**Access Modifiers:**
- **private:** Same class only
- **default (package):** Same package
- **protected:** Same package + subclasses
- **public:** Everywhere`,
    codeExample: `public class BankAccountEncapsulated {
    // Private fields - ENCAPSULATED
    private String accountNumber;
    private String holderName;
    private double balance;
    private String pin;
    
    public BankAccountEncapsulated(String holderName, String pin, double initialDeposit) {
        this.accountNumber = "ACC" + System.nanoTime();
        this.holderName = holderName;
        this.pin = pin;
        this.balance = initialDeposit;
    }
    
    // Getter - read-only access
    public String getAccountNumber() {
        return accountNumber;
    }
    
    public String getHolderName() {
        return holderName;
    }
    
    public double getBalance() {
        return balance;
    }
    
    // No getter for pin! True encapsulation.
    
    // Setter with validation
    public void setHolderName(String name) {
        if (name == null || name.trim().isEmpty()) {
            throw new IllegalArgumentException("Name cannot be empty");
        }
        this.holderName = name;
    }
    
    // Business methods with validation
    public boolean deposit(double amount) {
        if (amount <= 0) {
            System.out.println("Error: Deposit amount must be positive");
            return false;
        }
        balance += amount;
        System.out.printf("Deposited $%.2f. New balance: $%.2f%n", amount, balance);
        return true;
    }
    
    public boolean withdraw(double amount, String pin) {
        if (!this.pin.equals(pin)) {
            System.out.println("Error: Invalid PIN!");
            return false;
        }
        if (amount <= 0 || amount > balance) {
            System.out.println("Error: Invalid withdrawal amount");
            return false;
        }
        balance -= amount;
        System.out.printf("Withdrew $%.2f. New balance: $%.2f%n", amount, balance);
        return true;
    }
    
    @Override
    public String toString() {
        return "Account: " + accountNumber + ", Holder: " + holderName + 
               ", Balance: $" + String.format("%.2f", balance);
    }
    
    public static void main(String[] args) {
        BankAccountEncapsulated account = new BankAccountEncapsulated("Alice", "1234", 1000);
        
        System.out.println(account);
        account.deposit(500);
        account.withdraw(200, "1234");  // Correct PIN
        account.withdraw(100, "wrong"); // Wrong PIN
        
        // Cannot access: account.balance = -1000; (PROTECTED!)
        // Cannot access: account.pin (NO GETTER!)
    }
}

/* OUTPUT:
Account: ACC..., Holder: Alice, Balance: $1000.00
Deposited $500.00. New balance: $1500.00
Withdrew $200.00. New balance: $1300.00
Error: Invalid PIN!
*/`,
    keyPoints: [
      "Make all fields private — always",
      "Provide public getters for read access, setters with validation for write",
      "Don't expose sensitive data (no getter for password/pin)",
      "Validate all inputs in setters and business methods",
      "Encapsulation enables changing internals without affecting external code",
      "Use final for immutable fields that shouldn't change after construction"
    ]
  },
  {
    title: "15. Abstraction",
    content: `**Topic: Abstraction**

**Explanation:**
Abstraction hides implementation details and shows only essential features. It's achieved through:

**1. Abstract Classes:**
- Declared with 'abstract' keyword
- Can have abstract and concrete methods
- Cannot be instantiated directly
- Can have constructors, fields, static methods
- Child class MUST override all abstract methods

**2. Interfaces:**
- 100% abstraction (before Java 8)
- All methods are public abstract by default
- All fields are public static final
- A class can implement multiple interfaces
- Java 8+: Can have default and static methods
- Java 9+: Can have private methods

**When to use Abstract Class vs Interface:**
- Abstract Class: Shared code among related classes (IS-A relationship)
- Interface: Contract for unrelated classes (CAN-DO relationship)`,
    codeExample: `// Abstract Class
abstract class Vehicle {
    protected String brand;
    protected int year;
    
    public Vehicle(String brand, int year) {
        this.brand = brand;
        this.year = year;
    }
    
    // Abstract methods (no body)
    public abstract void start();
    public abstract double fuelEfficiency();
    
    // Concrete method (has body)
    public void displayInfo() {
        System.out.println(brand + " (" + year + ") - Efficiency: " + fuelEfficiency() + " km/l");
    }
}

// Interface
interface Electric {
    void charge();
    int getBatteryLevel();
    
    // Default method (Java 8+)
    default void displayBattery() {
        System.out.println("Battery: " + getBatteryLevel() + "%");
    }
}

interface GPS {
    void navigate(String destination);
}

// Concrete class extending abstract + implementing interfaces
class Tesla extends Vehicle implements Electric, GPS {
    private int batteryLevel;
    
    public Tesla(int year) {
        super("Tesla", year);
        this.batteryLevel = 100;
    }
    
    @Override
    public void start() {
        System.out.println("Tesla silently starts with electric motor");
    }
    
    @Override
    public double fuelEfficiency() {
        return 150.0; // km per charge equivalent
    }
    
    @Override
    public void charge() {
        batteryLevel = 100;
        System.out.println("Tesla charging... Battery full!");
    }
    
    @Override
    public int getBatteryLevel() {
        return batteryLevel;
    }
    
    @Override
    public void navigate(String destination) {
        System.out.println("Tesla navigating to: " + destination);
    }
}

class Toyota extends Vehicle {
    public Toyota(int year) {
        super("Toyota", year);
    }
    
    @Override
    public void start() {
        System.out.println("Toyota starts with combustion engine");
    }
    
    @Override
    public double fuelEfficiency() {
        return 18.5;
    }
}

public class AbstractionDemo {
    public static void main(String[] args) {
        // Cannot instantiate abstract class:
        // Vehicle v = new Vehicle("Test", 2024); // ERROR!
        
        Vehicle tesla = new Tesla(2024);
        Vehicle toyota = new Toyota(2023);
        
        tesla.start();
        tesla.displayInfo();
        
        toyota.start();
        toyota.displayInfo();
        
        // Interface type reference
        Electric ev = (Electric) tesla;
        ev.charge();
        ev.displayBattery();
        
        GPS gps = (GPS) tesla;
        gps.navigate("San Francisco");
    }
}

/* OUTPUT:
Tesla silently starts with electric motor
Tesla (2024) - Efficiency: 150.0 km/l
Toyota starts with combustion engine
Toyota (2023) - Efficiency: 18.5 km/l
Tesla charging... Battery full!
Battery: 100%
Tesla navigating to: San Francisco
*/`,
    keyPoints: [
      "Abstract class: partial abstraction (can have concrete methods)",
      "Interface: full abstraction (contract only, Java 8+ has default methods)",
      "Abstract classes cannot be instantiated",
      "A class can extend one abstract class but implement many interfaces",
      "Use abstract class for IS-A, interface for CAN-DO relationship",
      "Java 8 interfaces can have default and static methods",
      "All interface fields are implicitly public static final"
    ]
  },
  {
    title: "16. Packages and Access Modifiers",
    content: `**Topic: Packages and Access Modifiers**

**Explanation:**

**Packages:**
Mechanism to group related classes, interfaces, and sub-packages. Similar to folders in a file system.

**Benefits:**
- Avoid name conflicts (java.util.Date vs java.sql.Date)
- Organize code logically
- Control access with access modifiers
- Better maintainability

**Common Java Packages:**
- java.lang: Auto-imported (String, Math, Object, System)
- java.util: Collections, Scanner, Date, Random
- java.io: File I/O, streams
- java.sql: Database connectivity
- java.net: Networking

**Access Modifiers Table:**

| Modifier  | Class | Package | Subclass | World |
|-----------|-------|---------|----------|-------|
| private   | ✅    | ❌      | ❌       | ❌    |
| default   | ✅    | ✅      | ❌       | ❌    |
| protected | ✅    | ✅      | ✅       | ❌    |
| public    | ✅    | ✅      | ✅       | ✅    |`,
    codeExample: `// File: com/company/models/User.java
package com.company.models;

public class User {
    private int id;                    // Only this class
    String username;                   // Package-private (default)
    protected String email;            // Package + subclasses
    public String displayName;         // Everywhere
    
    public User(int id, String username, String email) {
        this.id = id;
        this.username = username;
        this.email = email;
        this.displayName = username;
    }
    
    // Public getter for private field
    public int getId() { return id; }
    
    // Protected method - accessible in subclasses
    protected void sendEmail(String message) {
        System.out.println("Sending email to " + email + ": " + message);
    }
    
    // Package-private method
    void internalLog(String action) {
        System.out.println("[LOG] User " + id + ": " + action);
    }
}

// File: com/company/models/Admin.java
package com.company.models;

public class Admin extends User {
    private String role;
    
    public Admin(int id, String username, String email, String role) {
        super(id, username, email);
        this.role = role;
    }
    
    public void performAction() {
        // Can access:
        System.out.println("Admin: " + displayName);  // public ✅
        System.out.println("Email: " + email);         // protected ✅
        System.out.println("Username: " + username);   // default ✅ (same package)
        // System.out.println(id);                     // private ❌
        
        sendEmail("Admin notification");               // protected ✅
        internalLog("Admin action performed");         // default ✅ (same package)
    }
}

// Using import
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

// Import all from package
import java.util.*;

// Static import
import static java.lang.Math.*;

public class PackageDemo {
    public static void main(String[] args) {
        // Static import allows direct use
        double result = sqrt(pow(3, 2) + pow(4, 2)); // No Math. prefix
        System.out.println("Hypotenuse: " + result); // 5.0
        
        System.out.println("PI = " + PI);
        System.out.println("Max: " + max(10, 20));
    }
}`,
    keyPoints: [
      "private: Most restrictive — only within same class",
      "default (no modifier): Package-private — same package only",
      "protected: Same package + subclasses in other packages",
      "public: Accessible from everywhere",
      "Use private for fields, public for methods (encapsulation)",
      "Static import allows using static members without class name",
      "java.lang is auto-imported, others need explicit import"
    ]
  },
  {
    title: "17. Collections Framework",
    content: `**Topic: Collections Framework**

**Explanation:**
The Java Collections Framework provides a unified architecture for storing, manipulating, and processing groups of objects. It includes interfaces, implementations, and algorithms.

**Core Interfaces:**
1. **Collection** (root)
   - **List:** Ordered, allows duplicates (ArrayList, LinkedList)
   - **Set:** Unordered, no duplicates (HashSet, TreeSet, LinkedHashSet)
   - **Queue:** FIFO order (PriorityQueue, LinkedList)
   - **Deque:** Double-ended queue (ArrayDeque)
2. **Map:** Key-value pairs (HashMap, TreeMap, LinkedHashMap)

**When to use which:**
- **ArrayList:** Fast random access, most common
- **LinkedList:** Frequent insertions/deletions
- **HashSet:** Unique elements, no order needed
- **TreeSet:** Unique + sorted elements
- **HashMap:** Key-value pairs, fastest lookup
- **TreeMap:** Key-value pairs, sorted keys
- **PriorityQueue:** Elements processed by priority`,
    codeExample: `import java.util.*;

public class CollectionsFramework {
    public static void main(String[] args) {
        // ===== ArrayList =====
        System.out.println("=== ArrayList ===");
        List<String> names = new ArrayList<>();
        names.add("Alice");
        names.add("Bob");
        names.add("Charlie");
        names.add("Alice"); // Duplicates allowed
        
        System.out.println("List: " + names);
        System.out.println("Get(1): " + names.get(1));
        names.remove("Alice"); // Removes first occurrence
        System.out.println("After remove: " + names);
        System.out.println("Contains Bob: " + names.contains("Bob"));
        System.out.println("Size: " + names.size());
        
        // Sort
        Collections.sort(names);
        System.out.println("Sorted: " + names);
        
        // ===== LinkedList =====
        System.out.println("\\n=== LinkedList ===");
        LinkedList<Integer> linked = new LinkedList<>();
        linked.add(10);
        linked.addFirst(5);   // Add to beginning
        linked.addLast(20);   // Add to end
        System.out.println("LinkedList: " + linked);
        System.out.println("First: " + linked.getFirst());
        System.out.println("Last: " + linked.getLast());
        
        // ===== HashSet =====
        System.out.println("\\n=== HashSet ===");
        Set<String> fruits = new HashSet<>();
        fruits.add("Apple");
        fruits.add("Banana");
        fruits.add("Apple"); // Duplicate - NOT added
        fruits.add("Cherry");
        System.out.println("Set: " + fruits); // No order guaranteed
        System.out.println("Contains Apple: " + fruits.contains("Apple"));
        
        // ===== TreeSet (Sorted) =====
        System.out.println("\\n=== TreeSet ===");
        Set<Integer> sortedSet = new TreeSet<>();
        sortedSet.add(50);
        sortedSet.add(20);
        sortedSet.add(40);
        sortedSet.add(10);
        sortedSet.add(30);
        System.out.println("TreeSet: " + sortedSet); // [10, 20, 30, 40, 50]
        
        // ===== HashMap =====
        System.out.println("\\n=== HashMap ===");
        Map<String, Integer> scores = new HashMap<>();
        scores.put("Alice", 95);
        scores.put("Bob", 87);
        scores.put("Charlie", 92);
        scores.put("Alice", 98); // Overwrites previous value
        
        System.out.println("Map: " + scores);
        System.out.println("Alice's score: " + scores.get("Alice"));
        System.out.println("Contains key Bob: " + scores.containsKey("Bob"));
        
        // Iterate map
        for (Map.Entry<String, Integer> entry : scores.entrySet()) {
            System.out.println(entry.getKey() + " -> " + entry.getValue());
        }
        
        // getOrDefault
        System.out.println("Dave's score: " + scores.getOrDefault("Dave", 0));
        
        // ===== PriorityQueue =====
        System.out.println("\\n=== PriorityQueue ===");
        Queue<Integer> pq = new PriorityQueue<>(); // Min-heap
        pq.add(30);
        pq.add(10);
        pq.add(20);
        
        while (!pq.isEmpty()) {
            System.out.println("Poll: " + pq.poll()); // 10, 20, 30
        }
        
        // ===== Stack =====
        System.out.println("\\n=== Stack (use Deque) ===");
        Deque<String> stack = new ArrayDeque<>();
        stack.push("First");
        stack.push("Second");
        stack.push("Third");
        
        while (!stack.isEmpty()) {
            System.out.println("Pop: " + stack.pop()); // Third, Second, First
        }
        
        // ===== Collections utility =====
        System.out.println("\\n=== Collections Utility ===");
        List<Integer> nums = new ArrayList<>(Arrays.asList(5, 2, 8, 1, 9));
        Collections.sort(nums);
        System.out.println("Sorted: " + nums);
        Collections.reverse(nums);
        System.out.println("Reversed: " + nums);
        System.out.println("Min: " + Collections.min(nums));
        System.out.println("Max: " + Collections.max(nums));
        System.out.println("Frequency of 5: " + Collections.frequency(nums, 5));
    }
}

/* OUTPUT:
=== ArrayList ===
List: [Alice, Bob, Charlie, Alice]
Get(1): Bob
After remove: [Bob, Charlie, Alice]
Sorted: [Alice, Bob, Charlie]

=== HashSet ===
Set: [Apple, Banana, Cherry]

=== TreeSet ===
TreeSet: [10, 20, 30, 40, 50]

=== HashMap ===
Alice's score: 98
=== PriorityQueue ===
Poll: 10
Poll: 20
Poll: 30
*/`,
    keyPoints: [
      "ArrayList: O(1) access, O(n) insert/delete in middle",
      "LinkedList: O(1) insert/delete at ends, O(n) access",
      "HashSet: O(1) add/remove/contains, no duplicates",
      "TreeSet: O(log n) operations, maintains sorted order",
      "HashMap: O(1) average for put/get, allows null key",
      "TreeMap: O(log n) operations, sorted by keys",
      "Use ArrayList as default List, HashMap as default Map",
      "PriorityQueue: min-heap by default, use Comparator for max-heap",
      "Use ArrayDeque instead of Stack class (faster)"
    ]
  },
  {
    title: "18. Inner Classes",
    content: `**Topic: Inner Classes**

**Explanation:**
A class defined inside another class. Java supports four types:

**1. Regular Inner Class (Non-static):**
- Has access to all members of outer class (including private)
- Needs outer class instance to create
- Cannot have static members

**2. Static Nested Class:**
- Declared with 'static' keyword
- Can access only static members of outer class
- Doesn't need outer class instance
- Most commonly used type

**3. Local Inner Class:**
- Defined inside a method
- Can access final/effectively final local variables
- Scope limited to the method

**4. Anonymous Inner Class:**
- No name, created and instantiated in one step
- Used for one-time use (often replaced by lambdas)
- Commonly used with interfaces and abstract classes`,
    codeExample: `public class OuterClass {
    private String outerField = "Outer Field";
    private static String staticField = "Static Field";
    
    // 1. Regular Inner Class
    class InnerClass {
        public void display() {
            System.out.println("Accessing: " + outerField); // Can access private!
        }
    }
    
    // 2. Static Nested Class
    static class StaticNested {
        public void display() {
            System.out.println("Accessing: " + staticField); // Only static
            // System.out.println(outerField); // ERROR: Can't access non-static
        }
    }
    
    // Method with Local Inner Class
    public void methodWithLocalClass() {
        final String localVar = "Local Variable";
        
        // 3. Local Inner Class
        class LocalInner {
            public void display() {
                System.out.println("Outer: " + outerField);
                System.out.println("Local: " + localVar); // Must be final/effectively final
            }
        }
        
        new LocalInner().display();
    }
    
    public static void main(String[] args) {
        OuterClass outer = new OuterClass();
        
        // Regular Inner Class - needs outer instance
        InnerClass inner = outer.new InnerClass();
        inner.display();
        
        // Static Nested Class - no outer instance needed
        StaticNested nested = new StaticNested();
        nested.display();
        
        // Local Inner Class
        outer.methodWithLocalClass();
        
        // 4. Anonymous Inner Class
        Runnable runnable = new Runnable() {
            @Override
            public void run() {
                System.out.println("Anonymous inner class running!");
            }
        };
        runnable.run();
        
        // Same thing with Lambda (Java 8+)
        Runnable lambda = () -> System.out.println("Lambda running!");
        lambda.run();
    }
}`,
    keyPoints: [
      "Regular inner class can access all outer class members including private",
      "Static nested class can only access static members of outer class",
      "Local inner class is scoped to the method it's defined in",
      "Anonymous inner class is used for one-time implementations",
      "Lambdas (Java 8+) replace most anonymous inner class use cases",
      "Static nested class is most commonly used in practice"
    ]
  },
  {
    title: "19. JDBC - Java Database Connectivity",
    content: `**Topic: JDBC**

**Explanation:**
JDBC (Java Database Connectivity) is a Java API for connecting to and interacting with relational databases. It provides a standard interface for database operations.

**JDBC Architecture:**
Application → JDBC API → JDBC Driver Manager → Database Driver → Database

**JDBC Steps:**
1. Load the driver
2. Establish connection
3. Create statement
4. Execute query
5. Process results
6. Close connection

**Statement Types:**
1. **Statement:** Simple SQL, no parameters (SQL injection risk!)
2. **PreparedStatement:** Parameterized, pre-compiled (SAFE, preferred)
3. **CallableStatement:** For stored procedures

**Connection Pooling:**
Creating DB connections is expensive. Connection pools maintain pre-created connections for reuse (HikariCP, Apache DBCP).`,
    codeExample: `import java.sql.*;

public class JDBCExample {
    
    // Database connection constants
    private static final String URL = "jdbc:mysql://localhost:3306/company_db";
    private static final String USER = "root";
    private static final String PASSWORD = "password";
    
    // ===== 1. Basic Connection and Query =====
    public static void basicQuery() {
        try (Connection conn = DriverManager.getConnection(URL, USER, PASSWORD);
             Statement stmt = conn.createStatement();
             ResultSet rs = stmt.executeQuery("SELECT * FROM employees")) {
            
            while (rs.next()) {
                int id = rs.getInt("emp_id");
                String name = rs.getString("first_name");
                double salary = rs.getDouble("salary");
                System.out.printf("ID: %d, Name: %s, Salary: $%.2f%n", id, name, salary);
            }
            
        } catch (SQLException e) {
            System.err.println("Database error: " + e.getMessage());
        }
    }
    
    // ===== 2. PreparedStatement (SAFE - prevents SQL injection) =====
    public static void insertEmployee(String firstName, String lastName, 
                                       String email, double salary) {
        String sql = "INSERT INTO employees (first_name, last_name, email, salary) " +
                     "VALUES (?, ?, ?, ?)";
        
        try (Connection conn = DriverManager.getConnection(URL, USER, PASSWORD);
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            
            pstmt.setString(1, firstName);
            pstmt.setString(2, lastName);
            pstmt.setString(3, email);
            pstmt.setDouble(4, salary);
            
            int rowsAffected = pstmt.executeUpdate();
            System.out.println("Inserted " + rowsAffected + " row(s)");
            
        } catch (SQLException e) {
            System.err.println("Insert error: " + e.getMessage());
        }
    }
    
    // ===== 3. Transaction Management =====
    public static void transferSalary(int fromId, int toId, double amount) {
        String deductSQL = "UPDATE employees SET salary = salary - ? WHERE emp_id = ?";
        String addSQL = "UPDATE employees SET salary = salary + ? WHERE emp_id = ?";
        
        try (Connection conn = DriverManager.getConnection(URL, USER, PASSWORD)) {
            conn.setAutoCommit(false); // Start transaction
            
            try (PreparedStatement deductStmt = conn.prepareStatement(deductSQL);
                 PreparedStatement addStmt = conn.prepareStatement(addSQL)) {
                
                // Deduct from source
                deductStmt.setDouble(1, amount);
                deductStmt.setInt(2, fromId);
                deductStmt.executeUpdate();
                
                // Add to target
                addStmt.setDouble(1, amount);
                addStmt.setInt(2, toId);
                addStmt.executeUpdate();
                
                conn.commit(); // Commit transaction
                System.out.println("Transfer successful!");
                
            } catch (SQLException e) {
                conn.rollback(); // Rollback on error
                System.err.println("Transfer failed, rolled back: " + e.getMessage());
            }
            
        } catch (SQLException e) {
            System.err.println("Connection error: " + e.getMessage());
        }
    }
    
    // ===== 4. Batch Operations =====
    public static void batchInsert() {
        String sql = "INSERT INTO employees (first_name, last_name, email, salary) " +
                     "VALUES (?, ?, ?, ?)";
        
        try (Connection conn = DriverManager.getConnection(URL, USER, PASSWORD);
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            
            conn.setAutoCommit(false);
            
            String[][] employees = {
                {"John", "Doe", "john@company.com", "75000"},
                {"Jane", "Smith", "jane@company.com", "82000"},
                {"Mike", "Brown", "mike@company.com", "68000"}
            };
            
            for (String[] emp : employees) {
                pstmt.setString(1, emp[0]);
                pstmt.setString(2, emp[1]);
                pstmt.setString(3, emp[2]);
                pstmt.setDouble(4, Double.parseDouble(emp[3]));
                pstmt.addBatch(); // Add to batch
            }
            
            int[] results = pstmt.executeBatch(); // Execute all at once
            conn.commit();
            
            System.out.println("Batch inserted " + results.length + " records");
            
        } catch (SQLException e) {
            System.err.println("Batch error: " + e.getMessage());
        }
    }
    
    public static void main(String[] args) {
        basicQuery();
        insertEmployee("Test", "User", "test@company.com", 60000);
        transferSalary(1, 2, 5000);
        batchInsert();
    }
}`,
    keyPoints: [
      "Always use PreparedStatement, NEVER Statement (prevents SQL injection)",
      "Use try-with-resources to auto-close Connection, Statement, ResultSet",
      "Use transactions (setAutoCommit(false)) for multi-step operations",
      "Rollback on exceptions to maintain data consistency",
      "Batch operations improve performance for bulk inserts/updates",
      "Connection pooling (HikariCP) is essential for production apps",
      "ResultSet is 1-indexed, not 0-indexed",
      "Always close database resources to prevent connection leaks"
    ]
  }
];
