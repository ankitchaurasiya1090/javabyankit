import javaFundamentals from "@/assets/java-fundamentals.jpg";
import { coreJavaExtendedSections } from "./coreJavaExtended";
import { coreJavaAdvancedSections } from "./coreJavaAdvanced";
import { dsaAdvancedSections } from "./dsaAdvanced";
import { arrayPatternsSections } from "./arrayPatternsContent";
import { databaseAdvancedSections } from "./databaseAdvanced";
import { multithreadingContent } from "./multithreadingContent";
import { microservicesContent } from "./microservicesContent";
import { aiMlJavaSections } from "./aiMlJavaContent";
import { coreCsSubjectsContent } from "./coreCsSubjectsContent";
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
    overview: "Master the complete Java programming language from ground up. This comprehensive guide covers everything from basic syntax to advanced concepts with detailed examples, outputs, and real-world use cases. Perfect for beginners and interview preparation.",
    sections: [
      {
        title: "1. Introduction to Java",
        
        content: `**Topic: Introduction to Java**

**Explanation:**
Java is a high-level, object-oriented programming language created by James Gosling at Sun Microsystems in 1995. It's designed to be platform-independent, meaning you can write code once and run it anywhere (Write Once, Run Anywhere - WORA). Java converts source code into bytecode that runs on the Java Virtual Machine (JVM), making it work on any device with JVM installed - Windows, Mac, Linux, etc.

**Why Learn Java?**
- Used by 90% of Fortune 500 companies
- Powers Android apps (billions of devices)
- Backend of major websites: LinkedIn, Netflix, Amazon
- High salary potential for Java developers
- Strong community and extensive libraries

**Key Features:**
1. **Simple:** Easy to learn, syntax similar to C/C++
2. **Object-Oriented:** Everything revolves around objects and classes
3. **Platform Independent:** Bytecode runs on any OS with JVM
4. **Secure:** No pointers, bytecode verification
5. **Robust:** Strong memory management, exception handling
6. **Multithreaded:** Built-in support for concurrent programming`,
        keyPoints: [
          "Java is platform-independent through JVM abstraction",
          "Source code (.java) → Bytecode (.class) → Machine code",
          "Object-oriented programming is core to Java",
          "Automatic garbage collection manages memory",
          "Strongly typed - variables must have declared types"
        ]
      },
      {
        title: "2. JVM, JRE, and JDK",
        content: `**Topic: Understanding JVM, JRE, and JDK**

**Explanation:**

**JVM (Java Virtual Machine):**
- An abstract machine that executes Java bytecode
- Provides platform independence
- Handles memory management and garbage collection
- Converts bytecode to machine-specific instructions

**JRE (Java Runtime Environment):**
- JVM + Core Libraries + Other Components
- Needed to RUN Java applications
- Contains: JVM, Java class libraries, Java class loader
- If you only want to run Java programs, install JRE

**JDK (Java Development Kit):**
- JRE + Development Tools
- Needed to DEVELOP Java applications
- Contains: Compiler (javac), Debugger, JavaDoc, etc.
- If you want to create Java programs, install JDK

**Relationship:**
\`\`\`
JDK (Development Kit)
  └── JRE (Runtime Environment)
        └── JVM (Virtual Machine)
\`\`\`

**How Java Code Executes:**
1. Write code: HelloWorld.java
2. Compile: javac HelloWorld.java → HelloWorld.class (bytecode)
3. Run: java HelloWorld → JVM executes bytecode
4. JIT compiler converts bytecode to native machine code for speed`,
        codeExample: `// First Java Program
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
        System.out.println("Welcome to Java Programming!");
    }
}

/* Compilation and Execution:
   Step 1: javac HelloWorld.java (creates HelloWorld.class)
   Step 2: java HelloWorld (runs the program)
*/`,
        keyPoints: [
          "JVM makes Java platform-independent",
          "JRE is for running Java apps, JDK is for developing them",
          "Bytecode is platform-independent intermediate code",
          "JIT compiler improves performance at runtime",
          "main() method is the entry point of Java programs"
        ]
      },
      {
        title: "3. Data Types and Variables",
        content: `**Topic: Data Types and Variables**

**Explanation:**
Variables are containers that store data values. In Java, every variable must have a data type that defines what kind of data it can hold. Java has two categories of data types:

**1. Primitive Data Types (8 types):**
Built-in data types provided by Java

| Type    | Size    | Range                        | Default | Example       |
|---------|---------|------------------------------|---------|---------------|
| byte    | 1 byte  | -128 to 127                 | 0       | byte b = 100  |
| short   | 2 bytes | -32,768 to 32,767           | 0       | short s = 1000|
| int     | 4 bytes | -2^31 to 2^31-1             | 0       | int i = 50000 |
| long    | 8 bytes | -2^63 to 2^63-1             | 0L      | long l = 100000L |
| float   | 4 bytes | ~7 decimal digits           | 0.0f    | float f = 5.75f |
| double  | 8 bytes | ~15 decimal digits          | 0.0d    | double d = 19.99 |
| char    | 2 bytes | 0 to 65,535 (Unicode)       | '\\u0000'| char c = 'A'  |
| boolean | 1 bit   | true or false               | false   | boolean b = true |

**2. Reference Data Types:**
- Classes (String, Scanner, etc.)
- Arrays
- Interfaces

**Variable Types:**
1. **Local Variables:** Declared inside methods, must be initialized
2. **Instance Variables:** Declared in class, get default values
3. **Static Variables:** Shared across all instances`,
        codeExample: `public class DataTypesExample {
    // Instance variable
    int instanceVar = 10;
    
    // Static variable
    static String staticVar = "Shared";
    
    public static void main(String[] args) {
        // ===== PRIMITIVE DATA TYPES =====
        
        // Integer types
        byte myByte = 127;              // Max value for byte
        short myShort = 32000;
        int myInt = 2147483647;         // Most commonly used
        long myLong = 9223372036854775807L;  // Note the 'L'
        
        // Floating-point types
        float myFloat = 5.99f;          // Note the 'f'
        double myDouble = 19.99;        // Default for decimals
        
        // Character and boolean
        char myChar = 'A';              // Single character
        boolean myBoolean = true;       // true or false
        
        // ===== VARIABLE DECLARATION =====
        
        // Multiple variables of same type
        int a = 5, b = 10, c = 15;
        
        // Type casting
        int intVal = 100;
        double doubleVal = intVal;      // Automatic (widening)
        System.out.println("Widening: " + doubleVal);
        
        double d = 99.99;
        int i = (int) d;                // Manual (narrowing)
        System.out.println("Narrowing: " + i);
        
        // ===== REFERENCE TYPES =====
        
        String name = "John Doe";       // String is a class
        int[] numbers = {1, 2, 3, 4, 5}; // Array
        
        // Final variable (constant)
        final double PI = 3.14159;
        // PI = 3.14;  // Error! Cannot change final variable
        
        // Print all values
        System.out.println("byte: " + myByte);
        System.out.println("short: " + myShort);
        System.out.println("int: " + myInt);
        System.out.println("long: " + myLong);
        System.out.println("float: " + myFloat);
        System.out.println("double: " + myDouble);
        System.out.println("char: " + myChar);
        System.out.println("boolean: " + myBoolean);
        System.out.println("String: " + name);
    }
}

/* OUTPUT:
Widening: 100.0
Narrowing: 99
byte: 127
short: 32000
int: 2147483647
long: 9223372036854775807
float: 5.99
double: 19.99
char: A
boolean: true
String: John Doe
*/`,
        keyPoints: [
          "Java is strongly typed - all variables must have a type",
          "int is most commonly used for whole numbers",
          "Use 'L' suffix for long, 'f' suffix for float",
          "char uses single quotes, String uses double quotes",
          "Variables must be initialized before use",
          "final keyword makes variables constant (unchangeable)",
          "Widening conversion (small → large) is automatic",
          "Narrowing conversion (large → small) needs explicit casting"
        ]
      },
      {
        title: "4. Operators in Java",
        content: `**Topic: Operators**

**Explanation:**
Operators are special symbols that perform operations on variables and values. Java supports various types of operators:

**1. Arithmetic Operators:** +, -, *, /, % (modulo)
**2. Assignment Operators:** =, +=, -=, *=, /=, %=
**3. Comparison Operators:** ==, !=, >, <, >=, <=
**4. Logical Operators:** && (AND), || (OR), ! (NOT)
**5. Unary Operators:** ++, --, +, -, !
**6. Ternary Operator:** condition ? value1 : value2
**7. Bitwise Operators:** &, |, ^, ~, <<, >>, >>>

**Operator Precedence (High to Low):**
1. Postfix: expr++, expr--
2. Unary: ++expr, --expr, +expr, -expr, !
3. Multiplicative: *, /, %
4. Additive: +, -
5. Relational: <, >, <=, >=
6. Equality: ==, !=
7. Logical AND: &&
8. Logical OR: ||
9. Ternary: ? :
10. Assignment: =, +=, -=, etc.`,
        codeExample: `public class OperatorsExample {
    public static void main(String[] args) {
        // ===== ARITHMETIC OPERATORS =====
        int a = 10, b = 3;
        
        System.out.println("=== Arithmetic ===");
        System.out.println("a + b = " + (a + b));   // 13
        System.out.println("a - b = " + (a - b));   // 7
        System.out.println("a * b = " + (a * b));   // 30
        System.out.println("a / b = " + (a / b));   // 3 (integer division)
        System.out.println("a % b = " + (a % b));   // 1 (remainder)
        
        // Division behavior
        System.out.println("10 / 3 = " + (10 / 3));       // 3
        System.out.println("10.0 / 3 = " + (10.0 / 3));   // 3.333...
        
        // ===== ASSIGNMENT OPERATORS =====
        System.out.println("\\n=== Assignment ===");
        int x = 5;
        System.out.println("x = " + x);          // 5
        
        x += 3;  // Same as: x = x + 3
        System.out.println("x += 3: " + x);      // 8
        
        x -= 2;  // Same as: x = x - 2
        System.out.println("x -= 2: " + x);      // 6
        
        x *= 2;  // Same as: x = x * 2
        System.out.println("x *= 2: " + x);      // 12
        
        x /= 3;  // Same as: x = x / 3
        System.out.println("x /= 3: " + x);      // 4
        
        // ===== UNARY OPERATORS =====
        System.out.println("\\n=== Unary ===");
        int num = 5;
        
        // Post-increment: use current value, then increment
        System.out.println("num++ = " + num++);  // Prints 5, then num becomes 6
        System.out.println("Now num = " + num);  // 6
        
        // Pre-increment: increment first, then use value
        System.out.println("++num = " + ++num);  // num becomes 7, then prints 7
        
        // Post-decrement
        System.out.println("num-- = " + num--);  // Prints 7, then num becomes 6
        
        // Pre-decrement
        System.out.println("--num = " + --num);  // num becomes 5, then prints 5
        
        // ===== COMPARISON OPERATORS =====
        System.out.println("\\n=== Comparison ===");
        int p = 10, q = 20;
        
        System.out.println("p == q: " + (p == q));  // false
        System.out.println("p != q: " + (p != q));  // true
        System.out.println("p > q: " + (p > q));    // false
        System.out.println("p < q: " + (p < q));    // true
        System.out.println("p >= q: " + (p >= q));  // false
        System.out.println("p <= q: " + (p <= q));  // true
        
        // ===== LOGICAL OPERATORS =====
        System.out.println("\\n=== Logical ===");
        boolean t = true, f = false;
        
        System.out.println("t && f: " + (t && f));  // false (AND)
        System.out.println("t || f: " + (t || f));  // true (OR)
        System.out.println("!t: " + (!t));          // false (NOT)
        
        // Short-circuit evaluation
        int z = 5;
        if (z > 0 && ++z > 5) {  // Second part not evaluated if first is false
            System.out.println("Both true");
        }
        System.out.println("z = " + z);  // Still 6 because first condition was true
        
        // ===== TERNARY OPERATOR =====
        System.out.println("\\n=== Ternary ===");
        int age = 20;
        String status = (age >= 18) ? "Adult" : "Minor";
        System.out.println("Status: " + status);  // Adult
        
        // Nested ternary
        int marks = 85;
        String grade = (marks >= 90) ? "A" : 
                       (marks >= 80) ? "B" : 
                       (marks >= 70) ? "C" : "D";
        System.out.println("Grade: " + grade);  // B
        
        // ===== BITWISE OPERATORS =====
        System.out.println("\\n=== Bitwise ===");
        int m = 5;   // Binary: 0101
        int n = 3;   // Binary: 0011
        
        System.out.println("m & n: " + (m & n));   // 1 (0001)
        System.out.println("m | n: " + (m | n));   // 7 (0111)
        System.out.println("m ^ n: " + (m ^ n));   // 6 (0110)
        System.out.println("~m: " + (~m));         // -6
        System.out.println("m << 1: " + (m << 1)); // 10 (multiply by 2)
        System.out.println("m >> 1: " + (m >> 1)); // 2 (divide by 2)
    }
}

/* OUTPUT:
=== Arithmetic ===
a + b = 13
a - b = 7
a * b = 30
a / b = 3
a % b = 1
10 / 3 = 3
10.0 / 3 = 3.3333333333333335

=== Assignment ===
x = 5
x += 3: 8
x -= 2: 6
x *= 2: 12
x /= 3: 4

=== Unary ===
num++ = 5
Now num = 6
++num = 7
num-- = 7
--num = 5

=== Comparison ===
p == q: false
p != q: true
p > q: false
p < q: true
p >= q: false
p <= q: true

=== Logical ===
t && f: false
t || f: true
!t: false
z = 6

=== Ternary ===
Status: Adult
Grade: B

=== Bitwise ===
m & n: 1
m | n: 7
m ^ n: 6
~m: -6
m << 1: 10
m >> 1: 2
*/`,
        keyPoints: [
          "Modulo (%) gives remainder of division",
          "Integer division truncates: 10/3 = 3, not 3.33",
          "Post-increment (x++) uses value first, then increments",
          "Pre-increment (++x) increments first, then uses value",
          "Use equals() for String comparison, not ==",
          "Logical AND (&&) and OR (||) use short-circuit evaluation",
          "Ternary operator is shorthand for if-else",
          "Left shift (<<) multiplies by 2, right shift (>>) divides by 2"
        ]
      },
      {
        title: "5. Control Statements - if, switch, loops",
        content: `**Topic: Control Statements**

**Explanation:**
Control statements alter the flow of program execution. They allow you to make decisions and repeat code blocks.

**Decision Making Statements:**
1. **if statement:** Execute code if condition is true
2. **if-else statement:** Execute one block if true, another if false
3. **if-else-if ladder:** Test multiple conditions
4. **switch statement:** Multi-way branch based on value
5. **Ternary operator:** Shorthand for if-else

**Loop Statements:**
1. **for loop:** When you know number of iterations
2. **while loop:** When condition-based looping
3. **do-while loop:** Execute at least once
4. **enhanced for loop:** For iterating arrays/collections

**Jump Statements:**
1. **break:** Exit loop or switch
2. **continue:** Skip current iteration
3. **return:** Exit method`,
        codeExample: `public class ControlStatements {
    public static void main(String[] args) {
        // ===== IF STATEMENT =====
        System.out.println("=== if Statement ===");
        int age = 18;
        
        if (age >= 18) {
            System.out.println("You are eligible to vote");
        }
        
        // ===== IF-ELSE STATEMENT =====
        System.out.println("\\n=== if-else Statement ===");
        int number = 10;
        
        if (number % 2 == 0) {
            System.out.println(number + " is even");
        } else {
            System.out.println(number + " is odd");
        }
        
        // ===== IF-ELSE-IF LADDER =====
        System.out.println("\\n=== if-else-if Ladder ===");
        int marks = 85;
        
        if (marks >= 90) {
            System.out.println("Grade: A+ (Excellent!)");
        } else if (marks >= 80) {
            System.out.println("Grade: A (Very Good!)");
        } else if (marks >= 70) {
            System.out.println("Grade: B (Good!)");
        } else if (marks >= 60) {
            System.out.println("Grade: C (Average)");
        } else {
            System.out.println("Grade: F (Fail)");
        }
        
        // ===== NESTED IF =====
        System.out.println("\\n=== Nested if ===");
        int num = 15;
        
        if (num > 0) {
            if (num % 2 == 0) {
                System.out.println(num + " is positive and even");
            } else {
                System.out.println(num + " is positive and odd");
            }
        } else {
            System.out.println(num + " is negative");
        }
        
        // ===== SWITCH STATEMENT (Traditional) =====
        System.out.println("\\n=== Switch Statement (Traditional) ===");
        int day = 3;
        String dayName;
        
        switch (day) {
            case 1:
                dayName = "Monday";
                break;
            case 2:
                dayName = "Tuesday";
                break;
            case 3:
                dayName = "Wednesday";
                break;
            case 4:
                dayName = "Thursday";
                break;
            case 5:
                dayName = "Friday";
                break;
            case 6:
                dayName = "Saturday";
                break;
            case 7:
                dayName = "Sunday";
                break;
            default:
                dayName = "Invalid day";
        }
        System.out.println("Day: " + dayName);
        
        // ===== SWITCH EXPRESSION (Java 14+) =====
        System.out.println("\\n=== Switch Expression (Java 14+) ===");
        String month = "March";
        int daysInMonth = switch (month) {
            case "January", "March", "May", "July", "August", "October", "December" -> 31;
            case "April", "June", "September", "November" -> 30;
            case "February" -> 28;
            default -> -1;
        };
        System.out.println("Days in " + month + ": " + daysInMonth);
        
        // ===== FOR LOOP =====
        System.out.println("\\n=== for Loop ===");
        for (int i = 1; i <= 5; i++) {
            System.out.println("Iteration " + i);
        }
        
        // Print even numbers from 2 to 10
        System.out.println("Even numbers:");
        for (int i = 2; i <= 10; i += 2) {
            System.out.print(i + " ");
        }
        System.out.println();
        
        // ===== WHILE LOOP =====
        System.out.println("\\n=== while Loop ===");
        int count = 1;
        while (count <= 5) {
            System.out.println("Count: " + count);
            count++;
        }
        
        // ===== DO-WHILE LOOP =====
        System.out.println("\\n=== do-while Loop ===");
        int n = 1;
        do {
            System.out.println("Number: " + n);
            n++;
        } while (n <= 5);
        
        // Do-while executes at least once
        System.out.println("\\nExecutes at least once:");
        int x = 10;
        do {
            System.out.println("x = " + x);
        } while (x < 5);  // Condition false, but body executes once
        
        // ===== ENHANCED FOR LOOP (for-each) =====
        System.out.println("\\n=== Enhanced for Loop ===");
        String[] fruits = {"Apple", "Banana", "Cherry", "Date"};
        
        for (String fruit : fruits) {
            System.out.println("Fruit: " + fruit);
        }
        
        // ===== NESTED LOOPS =====
        System.out.println("\\n=== Nested Loops ===");
        System.out.println("Multiplication Table:");
        for (int i = 1; i <= 3; i++) {
            for (int j = 1; j <= 5; j++) {
                System.out.print((i * j) + "\\t");
            }
            System.out.println();
        }
        
        // ===== BREAK STATEMENT =====
        System.out.println("\\n=== break Statement ===");
        for (int i = 1; i <= 10; i++) {
            if (i == 6) {
                System.out.println("Breaking at i = " + i);
                break;  // Exit loop
            }
            System.out.println(i);
        }
        
        // ===== CONTINUE STATEMENT =====
        System.out.println("\\n=== continue Statement ===");
        for (int i = 1; i <= 10; i++) {
            if (i % 2 == 0) {
                continue;  // Skip even numbers
            }
            System.out.println("Odd number: " + i);
        }
        
        // ===== LABELED BREAK (for nested loops) =====
        System.out.println("\\n=== Labeled break ===");
        outerLoop:
        for (int i = 1; i <= 3; i++) {
            for (int j = 1; j <= 3; j++) {
                if (i == 2 && j == 2) {
                    System.out.println("Breaking outer loop at i=" + i + ", j=" + j);
                    break outerLoop;  // Break outer loop
                }
                System.out.println("i=" + i + ", j=" + j);
            }
        }
    }
}

/* OUTPUT:
=== if Statement ===
You are eligible to vote

=== if-else Statement ===
10 is even

=== if-else-if Ladder ===
Grade: A (Very Good!)

=== Nested if ===
15 is positive and odd

=== Switch Statement (Traditional) ===
Day: Wednesday

=== Switch Expression (Java 14+) ===
Days in March: 31

=== for Loop ===
Iteration 1
Iteration 2
Iteration 3
Iteration 4
Iteration 5
Even numbers:
2 4 6 8 10 

=== while Loop ===
Count: 1
Count: 2
Count: 3
Count: 4
Count: 5

=== do-while Loop ===
Number: 1
Number: 2
Number: 3
Number: 4
Number: 5

Executes at least once:
x = 10

=== Enhanced for Loop ===
Fruit: Apple
Fruit: Banana
Fruit: Cherry
Fruit: Date

=== Nested Loops ===
Multiplication Table:
1	2	3	4	5	
2	4	6	8	10	
3	6	9	12	15	

=== break Statement ===
1
2
3
4
5
Breaking at i = 6

=== continue Statement ===
Odd number: 1
Odd number: 3
Odd number: 5
Odd number: 7
Odd number: 9

=== Labeled break ===
i=1, j=1
i=1, j=2
i=1, j=3
i=2, j=1
Breaking outer loop at i=2, j=2
*/`,
        keyPoints: [
          "Use if-else for binary decisions, switch for multiple options",
          "Switch in Java 14+ supports expressions and multiple labels",
          "for loop is best when iterations are known",
          "while loop is best when condition-based",
          "do-while executes at least once (condition checked at end)",
          "Enhanced for loop (for-each) is cleaner for arrays/collections",
          "break exits loop/switch completely",
          "continue skips current iteration and continues with next",
          "Labeled break/continue useful for nested loops",
          "Always include break in switch cases to avoid fall-through"
        ]
      },
      {
        title: "6. Arrays in Java",
        content: `**Topic: Arrays**

**Explanation:**
An array is a container object that holds a fixed number of values of a single type. Arrays are used to store multiple values in a single variable, instead of declaring separate variables for each value. Arrays in Java are:
- Fixed in size (once created, size cannot change)
- Zero-indexed (first element is at index 0)
- Can store primitives or objects
- Stored in contiguous memory locations

**Types of Arrays:**
1. **Single-dimensional array:** Linear collection of elements
2. **Multi-dimensional array:** Array of arrays (like matrix)
3. **Jagged array:** Array where each row can have different number of columns

**Common Array Operations:**
- Declaration
- Initialization
- Accessing elements
- Modifying elements
- Iterating/Traversing
- Sorting and Searching
- Copying arrays`,
        codeExample: `import java.util.Arrays;

public class ArraysExample {
    public static void main(String[] args) {
        // ===== ARRAY DECLARATION AND INITIALIZATION =====
        System.out.println("=== Array Declaration ===");
        
        // Method 1: Declare and allocate memory
        int[] numbers = new int[5];  // Array of 5 integers, default values = 0
        
        // Method 2: Declare and initialize
        int[] scores = {95, 87, 92, 78, 88};
        
        // Method 3: Declare, allocate, and initialize
        String[] names = new String[] {"Alice", "Bob", "Charlie"};
        
        // Alternative syntax (less common)
        int marks[] = {100, 90, 80};
        
        // ===== ACCESSING ARRAY ELEMENTS =====
        System.out.println("\\n=== Accessing Elements ===");
        System.out.println("First score: " + scores[0]);      // 95
        System.out.println("Third score: " + scores[2]);      // 92
        System.out.println("Last score: " + scores[scores.length - 1]);  // 88
        
        // ===== MODIFYING ARRAY ELEMENTS =====
        System.out.println("\\n=== Modifying Elements ===");
        scores[1] = 90;  // Change second element
        System.out.println("Updated second score: " + scores[1]);
        
        // ===== ARRAY LENGTH =====
        System.out.println("\\n=== Array Length ===");
        System.out.println("Number of scores: " + scores.length);
        
        // ===== ITERATING ARRAYS =====
        System.out.println("\\n=== Iterating Arrays ===");
        
        // Method 1: Traditional for loop
        System.out.println("Using for loop:");
        for (int i = 0; i < scores.length; i++) {
            System.out.println("Score[" + i + "] = " + scores[i]);
        }
        
        // Method 2: Enhanced for loop (for-each)
        System.out.println("\\nUsing for-each loop:");
        for (int score : scores) {
            System.out.println("Score: " + score);
        }
        
        // Method 3: Using Arrays.toString()
        System.out.println("\\nUsing Arrays.toString():");
        System.out.println(Arrays.toString(scores));
        
        // ===== MULTI-DIMENSIONAL ARRAYS =====
        System.out.println("\\n=== Multi-dimensional Arrays ===");
        
        // 2D array (matrix)
        int[][] matrix = {
            {1, 2, 3},
            {4, 5, 6},
            {7, 8, 9}
        };
        
        System.out.println("2D Array:");
        for (int i = 0; i < matrix.length; i++) {
            for (int j = 0; j < matrix[i].length; j++) {
                System.out.print(matrix[i][j] + " ");
            }
            System.out.println();
        }
        
        // Accessing 2D array element
        System.out.println("Element at [1][2]: " + matrix[1][2]);  // 6
        
        // ===== JAGGED ARRAYS =====
        System.out.println("\\n=== Jagged Arrays ===");
        int[][] jaggedArray = new int[3][];
        jaggedArray[0] = new int[2];  // First row has 2 columns
        jaggedArray[1] = new int[4];  // Second row has 4 columns
        jaggedArray[2] = new int[3];  // Third row has 3 columns
        
        // ===== ARRAY OPERATIONS =====
        System.out.println("\\n=== Array Operations ===");
        
        // 1. Finding minimum and maximum
        int[] nums = {45, 23, 67, 12, 89, 34};
        int min = nums[0], max = nums[0];
        
        for (int num : nums) {
            if (num < min) min = num;
            if (num > max) max = num;
        }
        System.out.println("Min: " + min + ", Max: " + max);
        
        // 2. Sum and Average
        int sum = 0;
        for (int num : nums) {
            sum += num;
        }
        double average = (double) sum / nums.length;
        System.out.println("Sum: " + sum + ", Average: " + average);
        
        // 3. Reverse an array
        System.out.println("\\nOriginal: " + Arrays.toString(nums));
        for (int i = 0; i < nums.length / 2; i++) {
            int temp = nums[i];
            nums[i] = nums[nums.length - 1 - i];
            nums[nums.length - 1 - i] = temp;
        }
        System.out.println("Reversed: " + Arrays.toString(nums));
        
        // ===== ARRAY UTILITY METHODS (java.util.Arrays) =====
        System.out.println("\\n=== Arrays Utility Methods ===");
        
        int[] data = {5, 2, 8, 1, 9, 3};
        
        // Sorting
        Arrays.sort(data);
        System.out.println("Sorted: " + Arrays.toString(data));
        
        // Binary search (array must be sorted)
        int index = Arrays.binarySearch(data, 8);
        System.out.println("Index of 8: " + index);
        
        // Copying arrays
        int[] copy1 = Arrays.copyOf(data, data.length);
        int[] copy2 = data.clone();
        
        // Fill array with value
        int[] filled = new int[5];
        Arrays.fill(filled, 10);
        System.out.println("Filled array: " + Arrays.toString(filled));
        
        // Compare arrays
        int[] arr1 = {1, 2, 3};
        int[] arr2 = {1, 2, 3};
        boolean equal = Arrays.equals(arr1, arr2);
        System.out.println("Arrays equal: " + equal);
        
        // ===== COMMON ARRAY PROBLEMS =====
        System.out.println("\\n=== Common Array Problems ===");
        
        // Problem 1: Find second largest element
        int[] elements = {12, 35, 1, 10, 34, 1};
        int largest = Integer.MIN_VALUE;
        int secondLargest = Integer.MIN_VALUE;
        
        for (int elem : elements) {
            if (elem > largest) {
                secondLargest = largest;
                largest = elem;
            } else if (elem > secondLargest && elem != largest) {
                secondLargest = elem;
            }
        }
        System.out.println("Second largest: " + secondLargest);
        
        // Problem 2: Remove duplicates (for sorted array)
        int[] sortedArr = {1, 1, 2, 2, 3, 4, 4, 5};
        int uniqueCount = 1;
        for (int i = 1; i < sortedArr.length; i++) {
            if (sortedArr[i] != sortedArr[i - 1]) {
                sortedArr[uniqueCount] = sortedArr[i];
                uniqueCount++;
            }
        }
        System.out.print("Array without duplicates: ");
        for (int i = 0; i < uniqueCount; i++) {
            System.out.print(sortedArr[i] + " ");
        }
        System.out.println();
        
        // Problem 3: Rotate array by K positions
        int[] rotateArr = {1, 2, 3, 4, 5};
        int k = 2;
        System.out.println("Original: " + Arrays.toString(rotateArr));
        rotateArray(rotateArr, k);
        System.out.println("After rotating by " + k + ": " + Arrays.toString(rotateArr));
    }
    
    // Helper method to rotate array
    static void rotateArray(int[] arr, int k) {
        int n = arr.length;
        k = k % n;  // Handle k > n
        
        // Reverse entire array
        reverse(arr, 0, n - 1);
        // Reverse first k elements
        reverse(arr, 0, k - 1);
        // Reverse remaining elements
        reverse(arr, k, n - 1);
    }
    
    static void reverse(int[] arr, int start, int end) {
        while (start < end) {
            int temp = arr[start];
            arr[start] = arr[end];
            arr[end] = temp;
            start++;
            end--;
        }
    }
}

/* OUTPUT:
=== Array Declaration ===

=== Accessing Elements ===
First score: 95
Third score: 92
Last score: 88

=== Modifying Elements ===
Updated second score: 90

=== Array Length ===
Number of scores: 5

=== Iterating Arrays ===
Using for loop:
Score[0] = 95
Score[1] = 90
Score[2] = 92
Score[3] = 78
Score[4] = 88

Using for-each loop:
Score: 95
Score: 90
Score: 92
Score: 78
Score: 88

Using Arrays.toString():
[95, 90, 92, 78, 88]

=== Multi-dimensional Arrays ===
2D Array:
1 2 3 
4 5 6 
7 8 9 
Element at [1][2]: 6

=== Jagged Arrays ===

=== Array Operations ===
Min: 12, Max: 89
Sum: 270, Average: 45.0

Original: [45, 23, 67, 12, 89, 34]
Reversed: [34, 89, 12, 67, 23, 45]

=== Arrays Utility Methods ===
Sorted: [1, 2, 3, 5, 8, 9]
Index of 8: 4
Filled array: [10, 10, 10, 10, 10]
Arrays equal: true

=== Common Array Problems ===
Second largest: 34
Array without duplicates: 1 2 3 4 5 
Original: [1, 2, 3, 4, 5]
After rotating by 2: [4, 5, 1, 2, 3]
*/`,
        keyPoints: [
          "Arrays have fixed size - cannot grow or shrink after creation",
          "Array index starts at 0, last index is length-1",
          "ArrayIndexOutOfBoundsException thrown for invalid index",
          "Arrays.toString() converts array to readable string",
          "Arrays.sort() sorts in ascending order (O(n log n))",
          "Binary search requires sorted array",
          "Use enhanced for loop when you don't need index",
          "Multi-dimensional arrays are arrays of arrays",
          "Array is passed by reference to methods",
          "Use ArrayList for dynamic size collections"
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
      },
      { 
        title: "Find First Unique Character",
        difficulty: "Easy", 
        description: "Given a string, find the first non-repeating character and return its index. If it doesn't exist, return -1.",
        solution: "Use HashMap to store character frequencies, then iterate string to find first char with frequency 1. Time: O(n), Space: O(1) since max 256 characters."
      },
      { 
        title: "Design Thread-Safe Singleton",
        difficulty: "Medium", 
        description: "Implement a thread-safe Singleton pattern with lazy initialization.",
        solution: "Use double-checked locking with volatile keyword or enum-based singleton. Time: O(1), Space: O(1)"
      },
      { 
        title: "Implement Custom BlockingQueue",
        difficulty: "Hard", 
        description: "Design a thread-safe blocking queue that blocks on put() when full and take() when empty.",
        solution: "Use ReentrantLock with Condition variables for signaling. Handle thread interruption properly. Time: O(1) for put/take, Space: O(capacity)"
      },
      { 
        title: "Functional Programming Challenge",
        difficulty: "Medium", 
        description: "Given a list of transactions, find the top 3 cities by total transaction amount using Java 8 Streams.",
        solution: "Use groupingBy to group by city, summingDouble for totals, sorted with reverseOrder, and limit(3). Time: O(n log n), Space: O(n)"
      }
    ]
  },
  "file-io": {
    overview: "Master File I/O operations in Java - essential for working with files, directories, and streams. Understanding I/O is crucial for backend development, data processing, and interview questions.",
    sections: [
      {
        title: "Java I/O Fundamentals - Byte and Character Streams",
        content: `Java I/O (Input/Output) is used to process input and produce output. Java uses streams to perform I/O operations, which can be byte-based or character-based.

**Stream Hierarchy:**

**Byte Streams:**
- Work with raw binary data (images, videos, etc.)
- InputStream (abstract base class for reading bytes)
- OutputStream (abstract base class for writing bytes)
- Common classes: FileInputStream, FileOutputStream, BufferedInputStream, BufferedOutputStream, DataInputStream, DataOutputStream

**Character Streams:**
- Work with text data (uses Unicode)
- Reader (abstract base class for reading characters)
- Writer (abstract base class for writing characters)
- Common classes: FileReader, FileWriter, BufferedReader, BufferedWriter, PrintWriter

**Why Character Streams?**
Character streams automatically handle character encoding/decoding, making them better for text file operations.

**Buffered Streams:**
Buffer data to reduce number of I/O operations, significantly improving performance. Always use buffered streams for file operations in production.

**File Class:**
Represents file/directory path. Used for file operations like creating, deleting, checking existence, listing files.

**Path and Files (NIO.2):**
Modern API for file operations introduced in Java 7. More powerful and flexible than File class.

**Serialization:**
Process of converting object state to byte stream for storage or transmission. Object must implement Serializable interface.`,
        codeExample: `import java.io.*;
import java.nio.file.*;
import java.util.*;

public class FileIOComplete {
    
    // ========== BASIC FILE WRITING/READING ==========
    
    /**
     * Writing to file using FileWriter
     * FileWriter writes characters, not bytes
     */
    public static void writeWithFileWriter() {
        try (FileWriter writer = new FileWriter("output.txt")) {
            writer.write("Hello, World!\\n");
            writer.write("Java File I/O");
            System.out.println("Written to file successfully");
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
    
    /**
     * Reading from file using FileReader
     */
    public static void readWithFileReader() {
        try (FileReader reader = new FileReader("output.txt")) {
            int character;
            while ((character = reader.read()) != -1) {
                System.out.print((char) character);
            }
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
    
    // ========== BUFFERED STREAMS (RECOMMENDED) ==========
    
    /**
     * Writing with BufferedWriter - much faster for large files
     * Buffers data in memory before writing to disk
     */
    public static void writeWithBufferedWriter() {
        try (BufferedWriter writer = new BufferedWriter(
                new FileWriter("buffered_output.txt"))) {
            
            writer.write("Line 1: Using BufferedWriter");
            writer.newLine();  // Platform-independent line separator
            writer.write("Line 2: Much better performance");
            writer.newLine();
            writer.write("Line 3: Always use buffered streams!");
            
            System.out.println("Written using BufferedWriter");
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
    
    /**
     * Reading with BufferedReader - reads line by line efficiently
     */
    public static void readWithBufferedReader() {
        try (BufferedReader reader = new BufferedReader(
                new FileReader("buffered_output.txt"))) {
            
            String line;
            int lineNumber = 1;
            while ((line = reader.readLine()) != null) {
                System.out.println(lineNumber++ + ": " + line);
            }
            
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
    
    /**
     * Reading all lines at once
     */
    public static List<String> readAllLines(String filename) throws IOException {
        List<String> lines = new ArrayList<>();
        
        try (BufferedReader reader = new BufferedReader(new FileReader(filename))) {
            String line;
            while ((line = reader.readLine()) != null) {
                lines.add(line);
            }
        }
        
        return lines;
    }
    
    // ========== BYTE STREAMS (FOR BINARY DATA) ==========
    
    /**
     * Copy file using byte streams - works for any file type
     * Use this for images, videos, PDFs, etc.
     */
    public static void copyFileUsingByteStreams(String source, String destination) {
        try (
            FileInputStream fis = new FileInputStream(source);
            BufferedInputStream bis = new BufferedInputStream(fis);
            FileOutputStream fos = new FileOutputStream(destination);
            BufferedOutputStream bos = new BufferedOutputStream(fos)
        ) {
            byte[] buffer = new byte[8192];  // 8KB buffer
            int bytesRead;
            
            while ((bytesRead = bis.read(buffer)) != -1) {
                bos.write(buffer, 0, bytesRead);
            }
            
            System.out.println("File copied successfully");
            
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
    
    /**
     * DataInputStream/DataOutputStream - read/write primitive types
     */
    public static void dataStreamExample() {
        String filename = "primitives.dat";
        
        // Writing primitive data types
        try (DataOutputStream dos = new DataOutputStream(
                new FileOutputStream(filename))) {
            
            dos.writeInt(100);
            dos.writeDouble(3.14159);
            dos.writeBoolean(true);
            dos.writeUTF("Java");  // Modified UTF-8 string
            
            System.out.println("Primitive data written");
            
        } catch (IOException e) {
            e.printStackTrace();
        }
        
        // Reading primitive data types (must read in same order!)
        try (DataInputStream dis = new DataInputStream(
                new FileInputStream(filename))) {
            
            int intValue = dis.readInt();
            double doubleValue = dis.readDouble();
            boolean boolValue = dis.readBoolean();
            String stringValue = dis.readUTF();
            
            System.out.println("Read: " + intValue + ", " + doubleValue + 
                             ", " + boolValue + ", " + stringValue);
            
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
    
    // ========== FILE CLASS OPERATIONS ==========
    
    public static void fileClassOperations() {
        File file = new File("test.txt");
        
        // Check if file exists
        if (file.exists()) {
            System.out.println("File exists!");
            
            // File properties
            System.out.println("Name: " + file.getName());
            System.out.println("Path: " + file.getAbsolutePath());
            System.out.println("Size: " + file.length() + " bytes");
            System.out.println("Is Directory: " + file.isDirectory());
            System.out.println("Is File: " + file.isFile());
            System.out.println("Can Read: " + file.canRead());
            System.out.println("Can Write: " + file.canWrite());
            System.out.println("Last Modified: " + new Date(file.lastModified()));
        } else {
            System.out.println("File doesn't exist");
            
            // Create new file
            try {
                if (file.createNewFile()) {
                    System.out.println("File created: " + file.getName());
                }
            } catch (IOException e) {
                e.printStackTrace();
            }
        }
        
        // Working with directories
        File directory = new File("mydir");
        
        // Create directory
        if (directory.mkdir()) {
            System.out.println("Directory created");
        }
        
        // Create nested directories
        File nestedDir = new File("parent/child/grandchild");
        if (nestedDir.mkdirs()) {
            System.out.println("Nested directories created");
        }
        
        // List files in directory
        File currentDir = new File(".");
        String[] files = currentDir.list();
        System.out.println("\\nFiles in current directory:");
        for (String filename : files) {
            System.out.println(filename);
        }
        
        // List files with filter
        File[] javaFiles = currentDir.listFiles((dir, name) -> name.endsWith(".java"));
        System.out.println("\\n.java files: " + javaFiles.length);
        
        // Delete file
        if (file.delete()) {
            System.out.println("File deleted");
        }
    }
    
    // ========== NIO.2 - MODERN FILE API ==========
    
    /**
     * Java 7+ Files class - Modern API for file operations
     * Easier to use, better exception handling, more features
     */
    public static void nio2Examples() {
        Path path = Paths.get("nio_example.txt");
        
        try {
            // Write to file
            List<String> lines = Arrays.asList(
                "First line",
                "Second line",
                "Third line"
            );
            Files.write(path, lines, StandardOpenOption.CREATE);
            
            // Read all lines
            List<String> readLines = Files.readAllLines(path);
            System.out.println("Read lines: " + readLines);
            
            // Read all bytes
            byte[] bytes = Files.readAllBytes(path);
            System.out.println("File size: " + bytes.length + " bytes");
            
            // Copy file
            Path destination = Paths.get("nio_copy.txt");
            Files.copy(path, destination, StandardCopyOption.REPLACE_EXISTING);
            
            // Move/Rename file
            Path newPath = Paths.get("nio_renamed.txt");
            Files.move(destination, newPath, StandardCopyOption.REPLACE_EXISTING);
            
            // Delete file
            Files.deleteIfExists(newPath);
            
            // File attributes
            System.out.println("Size: " + Files.size(path));
            System.out.println("Is Directory: " + Files.isDirectory(path));
            System.out.println("Is Regular File: " + Files.isRegularFile(path));
            
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
    
    /**
     * Walking directory tree using NIO.2
     */
    public static void walkDirectoryTree() {
        Path start = Paths.get(".");
        
        try {
            // List all .java files recursively
            Files.walk(start)
                .filter(path -> path.toString().endsWith(".java"))
                .forEach(System.out::println);
                
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
    
    // ========== SERIALIZATION ==========
    
    /**
     * Serialization - converting object to byte stream
     */
    static class Person implements Serializable {
        private static final long serialVersionUID = 1L;
        
        private String name;
        private int age;
        private transient String password;  // transient = won't be serialized
        
        public Person(String name, int age, String password) {
            this.name = name;
            this.age = age;
            this.password = password;
        }
        
        @Override
        public String toString() {
            return "Person{name='" + name + "', age=" + age + 
                   ", password='" + password + "'}";
        }
    }
    
    public static void serializationExample() {
        String filename = "person.ser";
        
        // Serialize object
        Person person = new Person("John", 30, "secret123");
        
        try (ObjectOutputStream oos = new ObjectOutputStream(
                new FileOutputStream(filename))) {
            
            oos.writeObject(person);
            System.out.println("Object serialized: " + person);
            
        } catch (IOException e) {
            e.printStackTrace();
        }
        
        // Deserialize object
        try (ObjectInputStream ois = new ObjectInputStream(
                new FileInputStream(filename))) {
            
            Person deserializedPerson = (Person) ois.readObject();
            System.out.println("Object deserialized: " + deserializedPerson);
            System.out.println("Notice: password is null (transient)");
            
        } catch (IOException | ClassNotFoundException e) {
            e.printStackTrace();
        }
    }
    
    // ========== BEST PRACTICES ==========
    
    /**
     * ✅ GOOD: Using try-with-resources
     * Automatically closes resources, even if exception occurs
     */
    public static void goodPractice1() {
        try (BufferedReader reader = new BufferedReader(
                new FileReader("file.txt"))) {
            
            String line;
            while ((line = reader.readLine()) != null) {
                System.out.println(line);
            }
            
            // No need to close manually - automatic!
            
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
    
    /**
     * ✅ GOOD: Handling large files efficiently
     * Use buffered streams and process line by line
     */
    public static void processLargeFile(String filename) {
        try (BufferedReader reader = new BufferedReader(
                new FileReader(filename), 16384)) {  // 16KB buffer
            
            String line;
            int lineCount = 0;
            
            while ((line = reader.readLine()) != null) {
                // Process one line at a time - memory efficient
                processLine(line);
                lineCount++;
                
                if (lineCount % 10000 == 0) {
                    System.out.println("Processed " + lineCount + " lines");
                }
            }
            
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
    
    private static void processLine(String line) {
        // Process individual line
    }
    
    /**
     * ✅ GOOD: Modern Java - Using Files.lines() with streams
     */
    public static void modernFileProcessing(String filename) {
        try {
            // Process file using Java 8 streams - efficient and elegant
            Files.lines(Paths.get(filename))
                .filter(line -> !line.trim().isEmpty())
                .map(String::toUpperCase)
                .forEach(System.out::println);
                
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
    
    public static void main(String[] args) {
        writeWithFileWriter();
        readWithFileReader();
        writeWithBufferedWriter();
        readWithBufferedReader();
        dataStreamExample();
        fileClassOperations();
        nio2Examples();
        serializationExample();
    }
}`,
        keyPoints: [
          "Always use buffered streams (BufferedReader/Writer) for better performance",
          "Use try-with-resources to automatically close streams and avoid resource leaks",
          "Character streams (Reader/Writer) for text files, byte streams for binary files",
          "Files class (NIO.2) is modern alternative to File class - use it for new code",
          "transient keyword prevents field from being serialized",
          "serialVersionUID ensures compatibility during deserialization",
          "BufferedReader.readLine() returns null when end of file is reached",
          "FileWriter overwrites file by default; use append=true to append",
          "DataInputStream/OutputStream maintain data types but require reading in same order",
          "Files.lines() returns Stream<String> for functional-style file processing"
        ]
      }
    ],
    practiceProblems: [
      { 
        title: "Count Word Frequency",
        difficulty: "Easy", 
        description: "Read a text file and count the frequency of each word. Output the top 10 most frequent words.",
        solution: "Use HashMap to store word counts. Read file line by line with BufferedReader, split by spaces, count words. Sort by frequency. Time: O(n log n), Space: O(n)"
      },
      { 
        title: "Merge Large Files",
        difficulty: "Medium", 
        description: "Merge multiple large sorted files into one sorted file without loading entire files into memory.",
        solution: "Use priority queue with BufferedReader for each file. Read one line at a time from each file, maintain heap for current smallest. Time: O(n log k) where k=num files, Space: O(k)"
      },
      { 
        title: "Implement Custom Serialization",
        difficulty: "Hard", 
        description: "Create a class with custom serialization logic using writeObject() and readObject() methods.",
        solution: "Override writeObject() and readObject() methods. Handle versioning, encryption, compression. Must call defaultWriteObject()/defaultReadObject() for default fields."
      }
    ]
  },
  "generics": {
    overview: "Generics enable type-safe code by allowing you to write classes, interfaces, and methods that work with different types while providing compile-time type safety. Essential for writing reusable, type-safe code.",
    sections: [
      {
        title: "Generics Fundamentals - Type Parameters and Type Safety",
        content: `Generics provide type safety at compile time and eliminate the need for type casting. They enable you to write flexible, reusable code that works with different types while catching type errors at compile time.

**Why Generics?**

**Without Generics (Old Way):**
\`\`\`java
List list = new ArrayList();
list.add("Hello");
list.add(100);  // Allowed! Runtime error waiting to happen
String str = (String) list.get(1);  // ClassCastException at runtime
\`\`\`

**With Generics:**
\`\`\`java
List<String> list = new ArrayList<>();
list.add("Hello");
list.add(100);  // Compile error! Type safety
String str = list.get(0);  // No casting needed
\`\`\`

**Benefits:**
- Type safety at compile time
- Eliminates type casting
- Better code readability
- Catches bugs early
- Enables generic algorithms

**Generic Class Syntax:**
\`\`\`java
class ClassName<T> {
    private T data;
    public T getData() { return data; }
}
\`\`\`

**Type Parameter Naming Conventions:**
- E - Element (used extensively by collections)
- K - Key
- N - Number
- T - Type
- V - Value
- S, U, V etc. - 2nd, 3rd, 4th types

**Bounded Type Parameters:**
Restrict the types that can be used as type arguments.

**Upper Bound:** <T extends ClassName>
- T must be a subtype of ClassName
- Can access methods of ClassName

**Lower Bound (Wildcards):** <? super ClassName>
- Used in method parameters
- Accepts ClassName or its supertypes

**Wildcards:**
- **? (Unbounded wildcard)**: Represents unknown type
- **? extends T (Upper bounded)**: T or any subtype of T
- **? super T (Lower bounded)**: T or any supertype of T

**Type Erasure:**
Java implements generics using type erasure - generic type information is removed at runtime. Bytecode contains only raw types.

**Implications:**
- Cannot create instances of type parameters: new T()
- Cannot create arrays of parameterized types: new ArrayList<String>[10]
- Cannot use primitives: List<int> (use List<Integer>)
- All generic instances share same class: list1.getClass() == list2.getClass()`,
        codeExample: `import java.util.*;

// ========== GENERIC CLASSES ==========

/**
 * Simple generic class with one type parameter
 */
class Box<T> {
    private T content;
    
    public Box(T content) {
        this.content = content;
    }
    
    public T getContent() {
        return content;
    }
    
    public void setContent(T content) {
        this.content = content;
    }
    
    @Override
    public String toString() {
        return "Box containing: " + content;
    }
}

/**
 * Generic class with multiple type parameters
 */
class Pair<K, V> {
    private K key;
    private V value;
    
    public Pair(K key, V value) {
        this.key = key;
        this.value = value;
    }
    
    public K getKey() { return key; }
    public V getValue() { return value; }
    
    @Override
    public String toString() {
        return key + " = " + value;
    }
}

// ========== BOUNDED TYPE PARAMETERS ==========

/**
 * Generic class with upper bound - T must be a Number or its subclass
 */
class NumberBox<T extends Number> {
    private T number;
    
    public NumberBox(T number) {
        this.number = number;
    }
    
    // Can call Number methods because of upper bound
    public double getDoubleValue() {
        return number.doubleValue();
    }
    
    public boolean isPositive() {
        return number.doubleValue() > 0;
    }
}

/**
 * Multiple bounds - T must extend Comparable AND implement Serializable
 */
class SortableBox<T extends Comparable<T> & java.io.Serializable> {
    private T item;
    
    public SortableBox(T item) {
        this.item = item;
    }
    
    // Can use Comparable methods
    public int compareTo(SortableBox<T> other) {
        return this.item.compareTo(other.item);
    }
}

// ========== GENERIC INTERFACES ==========

interface Container<T> {
    void add(T item);
    T get(int index);
    int size();
}

class SimpleContainer<T> implements Container<T> {
    private List<T> items = new ArrayList<>();
    
    @Override
    public void add(T item) {
        items.add(item);
    }
    
    @Override
    public T get(int index) {
        return items.get(index);
    }
    
    @Override
    public int size() {
        return items.size();
    }
}

// ========== GENERIC METHODS ==========

public class GenericsComplete {
    
    /**
     * Generic method - type parameter before return type
     */
    public static <T> void printArray(T[] array) {
        for (T element : array) {
            System.out.print(element + " ");
        }
        System.out.println();
    }
    
    /**
     * Generic method with bounded type parameter
     * Only works with Comparable types
     */
    public static <T extends Comparable<T>> T findMax(T[] array) {
        if (array == null || array.length == 0) {
            return null;
        }
        
        T max = array[0];
        for (int i = 1; i < array.length; i++) {
            if (array[i].compareTo(max) > 0) {
                max = array[i];
            }
        }
        return max;
    }
    
    /**
     * Generic method with multiple type parameters
     */
    public static <K, V> void printMap(Map<K, V> map) {
        for (Map.Entry<K, V> entry : map.entrySet()) {
            System.out.println(entry.getKey() + " -> " + entry.getValue());
        }
    }
    
    // ========== WILDCARDS ==========
    
    /**
     * Unbounded wildcard - accepts any List type
     * Can only read (as Object) and add null
     */
    public static void printList(List<?> list) {
        for (Object element : list) {
            System.out.print(element + " ");
        }
        System.out.println();
    }
    
    /**
     * Upper bounded wildcard - accepts List of Number or its subtypes
     * PRODUCER (we get data FROM the list)
     */
    public static double sumOfList(List<? extends Number> list) {
        double sum = 0.0;
        for (Number num : list) {
            sum += num.doubleValue();
        }
        return sum;
    }
    
    /**
     * Lower bounded wildcard - accepts List of Integer or its supertypes
     * CONSUMER (we put data INTO the list)
     */
    public static void addNumbers(List<? super Integer> list) {
        for (int i = 1; i <= 5; i++) {
            list.add(i);  // Can add Integer or its subtypes
        }
    }
    
    /**
     * PECS Principle: Producer Extends, Consumer Super
     * 
     * Use <? extends T> when you only GET values (Producer)
     * Use <? super T> when you only PUT values (Consumer)
     */
    public static <T> void copy(List<? extends T> source, List<? super T> destination) {
        for (T item : source) {
            destination.add(item);
        }
    }
    
    // ========== REAL-WORLD EXAMPLES ==========
    
    /**
     * Generic Stack implementation
     */
    static class GenericStack<E> {
        private List<E> elements = new ArrayList<>();
        
        public void push(E element) {
            elements.add(element);
        }
        
        public E pop() {
            if (isEmpty()) {
                throw new EmptyStackException();
            }
            return elements.remove(elements.size() - 1);
        }
        
        public E peek() {
            if (isEmpty()) {
                throw new EmptyStackException();
            }
            return elements.get(elements.size() - 1);
        }
        
        public boolean isEmpty() {
            return elements.isEmpty();
        }
        
        public int size() {
            return elements.size();
        }
    }
    
    /**
     * Generic Binary Search Tree Node
     */
    static class TreeNode<T extends Comparable<T>> {
        T data;
        TreeNode<T> left;
        TreeNode<T> right;
        
        public TreeNode(T data) {
            this.data = data;
        }
        
        public void insert(T value) {
            if (value.compareTo(this.data) < 0) {
                if (left == null) {
                    left = new TreeNode<>(value);
                } else {
                    left.insert(value);
                }
            } else {
                if (right == null) {
                    right = new TreeNode<>(value);
                } else {
                    right.insert(value);
                }
            }
        }
        
        public boolean contains(T value) {
            if (value.compareTo(this.data) == 0) {
                return true;
            } else if (value.compareTo(this.data) < 0) {
                return left != null && left.contains(value);
            } else {
                return right != null && right.contains(value);
            }
        }
    }
    
    /**
     * Generic Repository pattern (common in enterprise applications)
     */
    interface Repository<T, ID> {
        T findById(ID id);
        List<T> findAll();
        void save(T entity);
        void delete(ID id);
    }
    
    static class InMemoryRepository<T, ID> implements Repository<T, ID> {
        private Map<ID, T> storage = new HashMap<>();
        
        @Override
        public T findById(ID id) {
            return storage.get(id);
        }
        
        @Override
        public List<T> findAll() {
            return new ArrayList<>(storage.values());
        }
        
        @Override
        public void save(T entity) {
            // In real app, would extract ID from entity
            // For demo, using hashCode as ID
            storage.put((ID) Integer.valueOf(entity.hashCode()), entity);
        }
        
        @Override
        public void delete(ID id) {
            storage.remove(id);
        }
    }
    
    // ========== DEMONSTRATION ==========
    
    public static void main(String[] args) {
        System.out.println("=== Generic Classes ===");
        
        // Box with different types
        Box<String> stringBox = new Box<>("Hello");
        Box<Integer> intBox = new Box<>(100);
        Box<Double> doubleBox = new Box<>(3.14);
        
        System.out.println(stringBox);
        System.out.println(intBox);
        System.out.println(doubleBox);
        
        // Pair
        Pair<String, Integer> person = new Pair<>("Alice", 25);
        Pair<Integer, String> reversePerson = new Pair<>(1, "Bob");
        System.out.println(person);
        
        // NumberBox - only accepts Numbers
        NumberBox<Integer> intNumberBox = new NumberBox<>(100);
        NumberBox<Double> doubleNumberBox = new NumberBox<>(3.14);
        System.out.println("Double value: " + intNumberBox.getDoubleValue());
        
        System.out.println("\\n=== Generic Methods ===");
        
        // Generic method with different array types
        Integer[] intArray = {1, 2, 3, 4, 5};
        String[] stringArray = {"Java", "Python", "JavaScript"};
        
        printArray(intArray);
        printArray(stringArray);
        
        // Find max
        System.out.println("Max integer: " + findMax(intArray));
        System.out.println("Max string: " + findMax(stringArray));
        
        System.out.println("\\n=== Wildcards ===");
        
        // Unbounded wildcard
        List<Integer> intList = Arrays.asList(1, 2, 3);
        List<String> stringList = Arrays.asList("a", "b", "c");
        printList(intList);
        printList(stringList);
        
        // Upper bounded wildcard
        List<Integer> integers = Arrays.asList(1, 2, 3, 4, 5);
        List<Double> doubles = Arrays.asList(1.1, 2.2, 3.3);
        System.out.println("Sum of integers: " + sumOfList(integers));
        System.out.println("Sum of doubles: " + sumOfList(doubles));
        
        // Lower bounded wildcard
        List<Number> numbers = new ArrayList<>();
        addNumbers(numbers);
        System.out.println("Numbers: " + numbers);
        
        // Copy with PECS
        List<Integer> source = Arrays.asList(1, 2, 3);
        List<Number> destination = new ArrayList<>();
        copy(source, destination);
        System.out.println("Copied: " + destination);
        
        System.out.println("\\n=== Generic Stack ===");
        
        GenericStack<String> stack = new GenericStack<>();
        stack.push("First");
        stack.push("Second");
        stack.push("Third");
        
        System.out.println("Stack size: " + stack.size());
        System.out.println("Peek: " + stack.peek());
        System.out.println("Pop: " + stack.pop());
        System.out.println("Pop: " + stack.pop());
        
        System.out.println("\\n=== Generic BST ===");
        
        TreeNode<Integer> root = new TreeNode<>(50);
        root.insert(30);
        root.insert(70);
        root.insert(20);
        root.insert(40);
        
        System.out.println("Contains 30: " + root.contains(30));
        System.out.println("Contains 100: " + root.contains(100));
    }
}`,
        keyPoints: [
          "Generics provide compile-time type safety and eliminate casting",
          "Type parameters use conventions: E (Element), K (Key), V (Value), T (Type)",
          "Upper bound: <T extends Class> restricts T to Class or its subtypes",
          "Lower bound: <? super Class> used in method parameters, accepts Class or supertypes",
          "PECS principle: Producer Extends, Consumer Super",
          "Use <? extends T> when you only read (producer), <? super T> when you only write (consumer)",
          "Type erasure means generic type info is removed at runtime",
          "Cannot create generic arrays: new T[10] is illegal",
          "Cannot use primitives with generics: List<int> is illegal, use List<Integer>",
          "Generic methods have type parameter before return type: <T> T methodName()",
          "Wildcards (?) represent unknown type, used for more flexible method parameters"
        ]
      }
    ],
    practiceProblems: [
      { 
        title: "Generic Min/Max Finder",
        difficulty: "Easy", 
        description: "Write a generic method that finds both minimum and maximum values in an array of any Comparable type.",
        solution: "Use bounded type parameter <T extends Comparable<T>>. Return Pair<T, T> with min and max. Iterate once through array. Time: O(n), Space: O(1)"
      },
      { 
        title: "Generic LRU Cache",
        difficulty: "Medium", 
        description: "Implement a generic LRU Cache with get() and put() operations in O(1) time.",
        solution: "Use HashMap<K, Node<K, V>> + DoublyLinkedList. Generic class: class LRUCache<K, V>. HashMap for O(1) lookup, LinkedList for O(1) insertion/deletion. Time: O(1) for both operations, Space: O(capacity)"
      },
      { 
        title: "Type-Safe Builder Pattern",
        difficulty: "Hard", 
        description: "Implement a generic Builder pattern that ensures all required fields are set at compile time using type parameters.",
        solution: "Use multiple type parameters to track state. Each builder method returns builder with updated type parameter. Final build() only available when all required fields are set. Leverages Java's type system for compile-time safety."
      }
    ]
  },
  "annotations": {
    overview: "Annotations provide metadata about code that can be processed at compile-time or runtime. They're essential for frameworks like Spring, Hibernate, JUnit, and modern Java development.",
    sections: [
      {
        title: "Annotations and Reflection - Meta-programming in Java",
        content: `Annotations are a form of metadata that provide data about a program but are not part of the program itself. Reflection allows inspection and manipulation of classes, methods, and fields at runtime.

**What are Annotations?**
Annotations (@) provide information to:
- Compiler: Detect errors (@Override, @Deprecated, @SuppressWarnings)
- Build tools: Generate code or XML files
- Runtime: Process annotations via reflection

**Built-in Annotations:**

**@Override:**
Indicates method overrides superclass method. Compiler error if it doesn't.

**@Deprecated:**
Marks code as outdated. Compiler warning when used.

**@SuppressWarnings:**
Suppresses compiler warnings (use sparingly).

**@FunctionalInterface:**
Ensures interface has exactly one abstract method.

**@SafeVarargs:**
Suppresses warnings about varargs with generics.

**Meta-Annotations:**
Annotations that annotate other annotations.

**@Retention:**
- SOURCE: Discarded by compiler
- CLASS: Recorded in .class but not available at runtime
- RUNTIME: Available at runtime via reflection

**@Target:**
Specifies where annotation can be applied:
- TYPE (class, interface, enum)
- FIELD, METHOD, PARAMETER
- CONSTRUCTOR, LOCAL_VARIABLE
- ANNOTATION_TYPE, PACKAGE

**@Documented:**
Include annotation in JavaDoc.

**@Inherited:**
Annotation is inherited by subclasses.

**@Repeatable:**
Annotation can be applied multiple times.

**Creating Custom Annotations:**
\`\`\`java
@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
public @interface MyAnnotation {
    String value();
    int priority() default 0;
}
\`\`\`

**Reflection API:**
Allows inspection of classes, interfaces, fields, and methods at runtime.

**Key Classes:**
- Class<?> - represents classes and interfaces
- Method - represents methods
- Field - represents fields
- Constructor - represents constructors
- Parameter - represents method parameters

**Common Reflection Operations:**
- Get class information
- Invoke methods dynamically
- Access/modify private fields
- Create instances dynamically
- Process annotations at runtime

**Use Cases:**
- Frameworks (Spring dependency injection)
- Testing frameworks (JUnit test discovery)
- Serialization/Deserialization (JSON, XML)
- ORM frameworks (Hibernate entity mapping)
- Dependency injection
- AOP (Aspect-Oriented Programming)

**Performance Considerations:**
Reflection is slower than direct code. Cache reflected objects when possible.`,
        codeExample: `import java.lang.annotation.*;
import java.lang.reflect.*;
import java.util.*;

// ========== BUILT-IN ANNOTATIONS ==========

class Parent {
    public void display() {
        System.out.println("Parent display");
    }
    
    @Deprecated
    public void oldMethod() {
        System.out.println("This method is deprecated");
    }
}

class Child extends Parent {
    // @Override ensures we're actually overriding
    @Override
    public void display() {
        System.out.println("Child display");
    }
    
    // Would cause compile error if uncommented (not overriding anything)
    // @Override
    // public void displayy() { }
}

@FunctionalInterface
interface Calculator {
    int calculate(int a, int b);
    
    // Having another abstract method would cause compile error
    // int calculate2(int a);
}

// ========== CUSTOM ANNOTATIONS ==========

/**
 * Method-level annotation for API endpoints
 */
@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
@interface Route {
    String path();
    String method() default "GET";
}

/**
 * Class-level annotation for dependency injection
 */
@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.TYPE)
@interface Component {
    String value() default "";
}

/**
 * Field-level annotation for validation
 */
@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.FIELD)
@interface NotNull {
    String message() default "Field cannot be null";
}

@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.FIELD)
@interface Range {
    int min();
    int max();
    String message() default "Value out of range";
}

/**
 * Test annotation (like JUnit)
 */
@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
@interface Test {
    String description() default "";
    boolean enabled() default true;
}

// ========== USING CUSTOM ANNOTATIONS ==========

@Component("userService")
class UserService {
    
    @Route(path = "/users", method = "GET")
    public List<User> getAllUsers() {
        return new ArrayList<>();
    }
    
    @Route(path = "/users/{id}", method = "GET")
    public User getUserById(int id) {
        return new User("User" + id, id);
    }
    
    @Route(path = "/users", method = "POST")
    public User createUser(User user) {
        return user;
    }
}

class User {
    @NotNull(message = "Name cannot be null")
    private String name;
    
    @Range(min = 18, max = 100, message = "Age must be between 18 and 100")
    private int age;
    
    public User(String name, int age) {
        this.name = name;
        this.age = age;
    }
    
    public String getName() { return name; }
    public int getAge() { return age; }
}

// ========== REFLECTION BASICS ==========

public class AnnotationsAndReflection {
    
    public static void reflectionBasics() throws Exception {
        System.out.println("=== Reflection Basics ===\\n");
        
        // Get Class object
        Class<?> clazz = User.class;
        
        // Class information
        System.out.println("Class name: " + clazz.getName());
        System.out.println("Simple name: " + clazz.getSimpleName());
        System.out.println("Package: " + clazz.getPackage().getName());
        System.out.println("Is interface: " + clazz.isInterface());
        
        // Get constructors
        System.out.println("\\nConstructors:");
        Constructor<?>[] constructors = clazz.getDeclaredConstructors();
        for (Constructor<?> constructor : constructors) {
            System.out.println("  " + constructor);
        }
        
        // Get fields
        System.out.println("\\nFields:");
        Field[] fields = clazz.getDeclaredFields();
        for (Field field : fields) {
            System.out.println("  " + field.getName() + " : " + field.getType().getSimpleName());
        }
        
        // Get methods
        System.out.println("\\nMethods:");
        Method[] methods = clazz.getDeclaredMethods();
        for (Method method : methods) {
            System.out.println("  " + method.getName() + "()");
        }
        
        // Create instance using reflection
        Constructor<?> constructor = clazz.getConstructor(String.class, int.class);
        Object user = constructor.newInstance("John", 25);
        System.out.println("\\nCreated instance: " + user);
        
        // Access private field using reflection
        Field nameField = clazz.getDeclaredField("name");
        nameField.setAccessible(true);  // Bypass private access
        String name = (String) nameField.get(user);
        System.out.println("Name (via reflection): " + name);
        
        // Modify private field
        nameField.set(user, "Jane");
        System.out.println("Modified name: " + nameField.get(user));
        
        // Invoke method using reflection
        Method getNameMethod = clazz.getMethod("getName");
        String returnedName = (String) getNameMethod.invoke(user);
        System.out.println("getName() result: " + returnedName);
    }
    
    // ========== PROCESSING ANNOTATIONS ==========
    
    public static void processAnnotations() {
        System.out.println("\\n=== Processing Annotations ===\\n");
        
        Class<?> clazz = UserService.class;
        
        // Check if class has annotation
        if (clazz.isAnnotationPresent(Component.class)) {
            Component component = clazz.getAnnotation(Component.class);
            System.out.println("Found @Component: " + component.value());
        }
        
        // Process method annotations
        System.out.println("\\nAPI Routes:");
        Method[] methods = clazz.getDeclaredMethods();
        for (Method method : methods) {
            if (method.isAnnotationPresent(Route.class)) {
                Route route = method.getAnnotation(Route.class);
                System.out.println(route.method() + " " + route.path() + 
                                 " -> " + method.getName() + "()");
            }
        }
        
        // Validate object using field annotations
        System.out.println("\\n=== Validation ===");
        User validUser = new User("John", 25);
        User invalidUser = new User(null, 150);
        
        System.out.println("Valid user: " + validate(validUser));
        System.out.println("Invalid user: " + validate(invalidUser));
    }
    
    /**
     * Simple validation using reflection and annotations
     */
    public static boolean validate(Object obj) {
        Class<?> clazz = obj.getClass();
        Field[] fields = clazz.getDeclaredFields();
        
        for (Field field : fields) {
            field.setAccessible(true);
            
            try {
                Object value = field.get(obj);
                
                // Check @NotNull
                if (field.isAnnotationPresent(NotNull.class)) {
                    if (value == null) {
                        NotNull annotation = field.getAnnotation(NotNull.class);
                        System.out.println("  Validation failed: " + annotation.message());
                        return false;
                    }
                }
                
                // Check @Range
                if (field.isAnnotationPresent(Range.class) && value != null) {
                    Range annotation = field.getAnnotation(Range.class);
                    int intValue = (Integer) value;
                    if (intValue < annotation.min() || intValue > annotation.max()) {
                        System.out.println("  Validation failed: " + annotation.message());
                        return false;
                    }
                }
                
            } catch (IllegalAccessException e) {
                e.printStackTrace();
            }
        }
        
        return true;
    }
    
    // ========== TEST FRAMEWORK EXAMPLE ==========
    
    static class MathTests {
        @Test(description = "Test addition")
        public void testAddition() {
            assert 2 + 2 == 4 : "Addition failed";
            System.out.println("  ✓ Addition test passed");
        }
        
        @Test(description = "Test subtraction")
        public void testSubtraction() {
            assert 5 - 3 == 2 : "Subtraction failed";
            System.out.println("  ✓ Subtraction test passed");
        }
        
        @Test(description = "Test multiplication", enabled = false)
        public void testMultiplication() {
            System.out.println("  ⊘ Multiplication test skipped");
        }
        
        public void notATest() {
            System.out.println("  This won't run");
        }
    }
    
    /**
     * Simple test runner using reflection
     */
    public static void runTests(Class<?> testClass) throws Exception {
        System.out.println("\\n=== Running Tests ===\\n");
        
        Object testInstance = testClass.getDeclaredConstructor().newInstance();
        Method[] methods = testClass.getDeclaredMethods();
        
        int passed = 0, skipped = 0;
        
        for (Method method : methods) {
            if (method.isAnnotationPresent(Test.class)) {
                Test test = method.getAnnotation(Test.class);
                
                if (!test.enabled()) {
                    System.out.println("⊘ " + test.description());
                    skipped++;
                    continue;
                }
                
                try {
                    System.out.print(test.description() + ": ");
                    method.invoke(testInstance);
                    passed++;
                } catch (Exception e) {
                    System.out.println("  ✗ Test failed: " + e.getMessage());
                }
            }
        }
        
        System.out.println("\\nResults: " + passed + " passed, " + skipped + " skipped");
    }
    
    // ========== DEPENDENCY INJECTION EXAMPLE ==========
    
    @Retention(RetentionPolicy.RUNTIME)
    @Target(ElementType.FIELD)
    @interface Inject { }
    
    @Component
    static class DatabaseService {
        public void connect() {
            System.out.println("  DatabaseService: Connected to database");
        }
    }
    
    @Component
    static class EmailService {
        public void sendEmail(String to, String message) {
            System.out.println("  EmailService: Email sent to " + to);
        }
    }
    
    @Component
    static class OrderService {
        @Inject
        private DatabaseService databaseService;
        
        @Inject
        private EmailService emailService;
        
        public void createOrder(String customer) {
            System.out.println("OrderService: Creating order for " + customer);
            databaseService.connect();
            emailService.sendEmail(customer + "@example.com", "Order confirmed");
        }
    }
    
    /**
     * Simple dependency injection container
     */
    static class DIContainer {
        private Map<Class<?>, Object> beans = new HashMap<>();
        
        public void register(Class<?> clazz) throws Exception {
            if (!clazz.isAnnotationPresent(Component.class)) {
                throw new RuntimeException("Class must have @Component annotation");
            }
            
            Object instance = clazz.getDeclaredConstructor().newInstance();
            beans.put(clazz, instance);
        }
        
        public void injectDependencies() throws Exception {
            for (Object bean : beans.values()) {
                Field[] fields = bean.getClass().getDeclaredFields();
                
                for (Field field : fields) {
                    if (field.isAnnotationPresent(Inject.class)) {
                        field.setAccessible(true);
                        Class<?> fieldType = field.getType();
                        Object dependency = beans.get(fieldType);
                        
                        if (dependency != null) {
                            field.set(bean, dependency);
                        }
                    }
                }
            }
        }
        
        public <T> T getBean(Class<T> clazz) {
            return (T) beans.get(clazz);
        }
    }
    
    public static void dependencyInjectionDemo() throws Exception {
        System.out.println("\\n=== Dependency Injection ===\\n");
        
        DIContainer container = new DIContainer();
        container.register(DatabaseService.class);
        container.register(EmailService.class);
        container.register(OrderService.class);
        container.injectDependencies();
        
        OrderService orderService = container.getBean(OrderService.class);
        orderService.createOrder("John Doe");
    }
    
    // ========== MAIN ==========
    
    public static void main(String[] args) throws Exception {
        reflectionBasics();
        processAnnotations();
        runTests(MathTests.class);
        dependencyInjectionDemo();
    }
}`,
        keyPoints: [
          "@Retention defines when annotation is available (SOURCE/CLASS/RUNTIME)",
          "@Target specifies where annotation can be applied (TYPE/METHOD/FIELD)",
          "Use @Override to catch typos in method overriding at compile time",
          "@Deprecated marks old code; compiler warns when used",
          "Reflection allows runtime inspection of classes, methods, and fields",
          "field.setAccessible(true) bypasses private access for reflection",
          "Custom annotations are interfaces with @interface keyword",
          "Annotation processing is key to frameworks like Spring and Hibernate",
          "Reflection is powerful but has performance overhead - cache when possible",
          "method.invoke(object, args) calls method dynamically at runtime",
          "Annotations with @Retention(RUNTIME) can be processed via reflection"
        ]
      }
    ],
    practiceProblems: [
      { 
        title: "Build Custom Validation Framework",
        difficulty: "Medium", 
        description: "Create annotations @Min, @Max, @Email, @Required and a Validator class that validates any object using reflection.",
        solution: "Create annotation interfaces with @Retention(RUNTIME). In Validator, iterate through fields using getDeclaredFields(), check annotations with isAnnotationPresent(), get values, validate. Return list of validation errors. Time: O(n) where n=fields, Space: O(1)"
      },
      { 
        title: "Implement Simple ORM",
        difficulty: "Hard", 
        description: "Create @Table, @Column, @Id annotations and methods to map objects to SQL INSERT/SELECT statements.",
        solution: "Use reflection to read class/field annotations. Generate SQL dynamically: SELECT * FROM tableName WHERE id = ?. Use PreparedStatement.setObject() for values. Handle type conversion. This is how Hibernate works."
      },
      { 
        title: "Build Testing Framework",
        difficulty: "Hard", 
        description: "Create @BeforeEach, @Test, @AfterEach annotations and a test runner that discovers and runs tests with setup/teardown.",
        solution: "Use reflection to find methods with @Test. Create test class instance, invoke @BeforeEach methods, invoke test method, invoke @AfterEach methods. Handle exceptions, track pass/fail. Similar to JUnit implementation."
      }
    ]
  },
  "memory": {
    overview: "Understanding Java memory management and Garbage Collection is critical for building high-performance applications and debugging memory issues. Essential knowledge for senior developer roles.",
    sections: [
      {
        title: "Memory Management and Garbage Collection",
        content: `Java automatically manages memory through Garbage Collection (GC), freeing developers from manual memory management while preventing memory leaks. Understanding JVM memory structure and GC is essential for performance optimization.

**JVM Memory Structure:**

**1. Heap Memory:**
Where all objects are allocated. Divided into:

**Young Generation:**
- Eden Space: New objects allocated here
- Survivor Spaces (S0, S1): Objects that survived one GC cycle
- Most objects die young (weak generational hypothesis)

**Old Generation (Tenured):**
- Long-lived objects promoted from Young Generation
- Less frequent GC but takes longer

**2. Stack Memory:**
- Each thread has its own stack
- Stores local variables, method calls, partial results
- LIFO (Last In First Out) structure
- Faster allocation/deallocation than heap
- Automatically cleaned when method exits

**3. Metaspace (Java 8+):**
- Replaced PermGen in Java 8
- Stores class metadata, static variables
- Grows automatically (unlike PermGen)
- Uses native memory, not heap

**4. Method Area:**
- Runtime constant pool
- Static variables
- Method data

**5. PC Registers:**
- Program Counter for each thread
- Current instruction being executed

**6. Native Method Stack:**
- For native (non-Java) code

**Garbage Collection Algorithms:**

**1. Serial GC:**
- Single-threaded
- Good for single-CPU machines or small applications
- Flag: -XX:+UseSerialGC

**2. Parallel GC (Throughput GC):**
- Multiple threads for Young Generation
- Good for multi-core, throughput-focused applications
- Flag: -XX:+UseParallelGC

**3. CMS (Concurrent Mark Sweep):**
- Low pause time
- Runs concurrently with application threads
- Good for latency-sensitive applications
- Deprecated in Java 9, removed in Java 14

**4. G1 GC (Garbage First):**
- Default since Java 9
- Divides heap into regions
- Predictable pause times
- Good for large heaps
- Flag: -XX:+UseG1GC

**5. ZGC:**
- Ultra-low latency (<10ms pauses)
- Scales to terabyte heaps
- Concurrent, region-based
- Flag: -XX:+UseZGC

**6. Shenandoah GC:**
- Low pause times
- Performs GC concurrently with application
- Flag: -XX:+UseShenandoahGC

**GC Phases:**

**1. Mark:** Identify live objects
**2. Sweep:** Remove dead objects
**3. Compact:** Move objects to reduce fragmentation

**Memory Leaks in Java:**
Despite GC, leaks can occur when:
- Objects held in collections aren't removed
- Static references keep objects alive
- Listeners not unregistered
- ThreadLocal variables not cleaned
- Caches grow unbounded

**Best Practices:**
- Use appropriate data structures
- Remove listeners when done
- Set object references to null when done (in long-running methods)
- Use weak references for caches
- Monitor memory usage
- Tune GC parameters for your application`,
        codeExample: `import java.lang.ref.*;
import java.util.*;

public class MemoryManagementComplete {
    
    // ========== HEAP VS STACK ==========
    
    /**
     * Demonstrates stack and heap memory
     */
    public static void stackVsHeap() {
        System.out.println("=== Stack vs Heap ===\\n");
        
        // Primitive - stored in stack
        int x = 10;  // Stack
        
        // Object reference in stack, object in heap
        String str = new String("Hello");  // Reference in stack, object in heap
        
        // Array - reference in stack, array object in heap
        int[] arr = new int[5];  // Reference in stack, array in heap
        
        // When method exits, stack is automatically cleared
        // Heap objects become eligible for GC when no references exist
        
        System.out.println("Primitive x: " + x);
        System.out.println("Object str: " + str);
        System.out.println("Array length: " + arr.length);
    }
    
    // ========== OBJECT LIFECYCLE ==========
    
    static class Person {
        String name;
        int age;
        
        public Person(String name, int age) {
            this.name = name;
            this.age = age;
            System.out.println("Person created: " + name);
        }
        
        @Override
        protected void finalize() throws Throwable {
            // Called by GC before object is removed (not guaranteed!)
            // Deprecated in Java 9+ (don't use in production)
            System.out.println("Person finalized: " + name);
            super.finalize();
        }
    }
    
    public static void objectLifecycle() {
        System.out.println("\\n=== Object Lifecycle ===\\n");
        
        // Object created - allocated in Eden space (Young Generation)
        Person p1 = new Person("Alice", 25);
        
        // p1 = null would make object eligible for GC
        // But doesn't guarantee immediate collection
        
        // Multiple references to same object
        Person p2 = p1;  // Two references to same object
        p1 = null;       // Object still reachable via p2
        
        p2 = null;       // Now object is eligible for GC
        
        // Request GC (not guaranteed to run immediately)
        System.gc();  // Don't use in production!
        
        // Give GC time to run
        try {
            Thread.sleep(100);
        } catch (InterruptedException e) {
            e.printStackTrace();
        }
    }
    
    // ========== MEMORY LEAK EXAMPLES ==========
    
    /**
     * ❌ Memory Leak: Static collection keeps growing
     */
    static class LeakyCache {
        private static Map<String, byte[]> cache = new HashMap<>();
        
        public static void addToCache(String key) {
            // Allocates 1MB
            byte[] data = new byte[1024 * 1024];
            cache.put(key, data);
            // Objects never removed - memory leak!
        }
    }
    
    /**
     * ✅ Fixed: Bounded cache with size limit
     */
    static class BoundedCache {
        private static final int MAX_SIZE = 100;
        private static Map<String, byte[]> cache = new LinkedHashMap<String, byte[]>() {
            @Override
            protected boolean removeEldestEntry(Map.Entry eldest) {
                return size() > MAX_SIZE;
            }
        };
        
        public static void addToCache(String key) {
            byte[] data = new byte[1024 * 1024];
            cache.put(key, data);
            // Oldest entries automatically removed when size exceeds MAX_SIZE
        }
    }
    
    /**
     * ❌ Memory Leak: Listeners not removed
     */
    static class EventSource {
        private List<EventListener> listeners = new ArrayList<>();
        
        public void addListener(EventListener listener) {
            listeners.add(listener);
            // If listener is never removed, it can't be GC'd
        }
        
        public void removeListener(EventListener listener) {
            listeners.remove(listener);
        }
    }
    
    interface EventListener {
        void onEvent();
    }
    
    // ========== WEAK REFERENCES ==========
    
    /**
     * Weak references allow objects to be GC'd if only weakly referenced
     * Useful for caches
     */
    public static void weakReferencesDemo() {
        System.out.println("\\n=== Weak References ===\\n");
        
        // Strong reference - prevents GC
        String strongRef = new String("Strong");
        System.out.println("Strong ref: " + strongRef);
        
        // Weak reference - doesn't prevent GC
        WeakReference<String> weakRef = new WeakReference<>(new String("Weak"));
        System.out.println("Weak ref before GC: " + weakRef.get());
        
        // Request GC
        System.gc();
        
        try {
            Thread.sleep(100);
        } catch (InterruptedException e) {
            e.printStackTrace();
        }
        
        // Object may have been collected
        System.out.println("Weak ref after GC: " + weakRef.get());
    }
    
    /**
     * WeakHashMap - entries removed when key is only weakly reachable
     * Great for caches!
     */
    public static void weakHashMapDemo() {
        System.out.println("\\n=== WeakHashMap ===\\n");
        
        WeakHashMap<String, Integer> cache = new WeakHashMap<>();
        
        String key1 = new String("key1");
        String key2 = new String("key2");
        
        cache.put(key1, 100);
        cache.put(key2, 200);
        
        System.out.println("Cache size before: " + cache.size());
        System.out.println("key1 value: " + cache.get(key1));
        
        // Remove strong reference
        key1 = null;
        
        // Request GC
        System.gc();
        
        try {
            Thread.sleep(100);
        } catch (InterruptedException e) {
            e.printStackTrace();
        }
        
        System.out.println("Cache size after GC: " + cache.size());
        // key1 entry may have been removed
    }
    
    // ========== SOFT REFERENCES ==========
    
    /**
     * Soft references - GC'd only when memory is low
     * Perfect for memory-sensitive caches
     */
    public static void softReferencesDemo() {
        System.out.println("\\n=== Soft References ===\\n");
        
        // Create large object
        byte[] largeObject = new byte[10 * 1024 * 1024];  // 10MB
        
        // Create soft reference
        SoftReference<byte[]> softRef = new SoftReference<>(largeObject);
        largeObject = null;  // Remove strong reference
        
        System.out.println("Soft ref (normal): " + (softRef.get() != null));
        
        // Even after GC, soft references aren't collected unless memory is low
        System.gc();
        
        try {
            Thread.sleep(100);
        } catch (InterruptedException e) {
            e.printStackTrace();
        }
        
        System.out.println("Soft ref (after GC): " + (softRef.get() != null));
    }
    
    // ========== PHANTOM REFERENCES ==========
    
    /**
     * Phantom references - for cleanup actions
     * Object is already unreachable when phantom reference is enqueued
     */
    public static void phantomReferencesDemo() {
        System.out.println("\\n=== Phantom References ===\\n");
        
        ReferenceQueue<String> refQueue = new ReferenceQueue<>();
        
        String obj = new String("Phantom");
        PhantomReference<String> phantomRef = new PhantomReference<>(obj, refQueue);
        
        System.out.println("Phantom get: " + phantomRef.get());  // Always null!
        
        obj = null;  // Make object unreachable
        System.gc();
        
        try {
            Thread.sleep(100);
            Reference<?> ref = refQueue.poll();
            if (ref != null) {
                System.out.println("Object has been finalized");
                // Perform cleanup actions
            }
        } catch (InterruptedException e) {
            e.printStackTrace();
        }
    }
    
    // ========== MEMORY MONITORING ==========
    
    public static void memoryInfo() {
        System.out.println("\\n=== Memory Information ===\\n");
        
        Runtime runtime = Runtime.getRuntime();
        
        long maxMemory = runtime.maxMemory();        // Max heap size
        long totalMemory = runtime.totalMemory();    // Current heap size
        long freeMemory = runtime.freeMemory();      // Free memory in current heap
        long usedMemory = totalMemory - freeMemory;  // Used memory
        
        System.out.println("Max Memory:   " + (maxMemory / 1024 / 1024) + " MB");
        System.out.println("Total Memory: " + (totalMemory / 1024 / 1024) + " MB");
        System.out.println("Free Memory:  " + (freeMemory / 1024 / 1024) + " MB");
        System.out.println("Used Memory:  " + (usedMemory / 1024 / 1024) + " MB");
        
        // Number of processors
        int processors = runtime.availableProcessors();
        System.out.println("Processors: " + processors);
    }
    
    // ========== BEST PRACTICES ==========
    
    /**
     * ✅ GOOD: Explicitly nullify references in long-running methods
     */
    public static void goodPractice1() {
        byte[] largeArray = new byte[10 * 1024 * 1024];  // 10MB
        
        // Process array
        processArray(largeArray);
        
        // Explicitly set to null if method is long-running
        largeArray = null;
        
        // More processing...
        // Now largeArray can be GC'd even though method hasn't returned
    }
    
    private static void processArray(byte[] array) {
        // Process
    }
    
    /**
     * ✅ GOOD: Use try-with-resources for automatic cleanup
     */
    public static void goodPractice2() {
        // Resources automatically closed
        // No memory leaks from unclosed resources
    }
    
    /**
     * ✅ GOOD: Use StringBuilder for string concatenation in loops
     */
    public static void goodPractice3() {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < 1000; i++) {
            sb.append(i);  // Efficient - single object
        }
        
        // ❌ BAD: Creates 1000 String objects
        // String result = "";
        // for (int i = 0; i < 1000; i++) {
        //     result += i;
        // }
    }
    
    public static void main(String[] args) {
        stackVsHeap();
        objectLifecycle();
        weakReferencesDemo();
        weakHashMapDemo();
        softReferencesDemo();
        phantomReferencesDemo();
        memoryInfo();
    }
}`,
        keyPoints: [
          "Stack memory: stores primitive variables and object references (fast, automatic cleanup)",
          "Heap memory: stores all objects (slower, managed by GC)",
          "Young Generation: Most objects die young, frequent GC with short pauses",
          "Old Generation: Long-lived objects, infrequent GC with longer pauses",
          "Metaspace (Java 8+): Stores class metadata, replaces PermGen, grows dynamically",
          "G1 GC is default since Java 9, good for predictable pause times and large heaps",
          "Memory leaks occur when objects remain referenced but unused (static collections, listeners)",
          "WeakReference: GC'd even if memory available (good for caches)",
          "SoftReference: GC'd only when memory is low (better for caches)",
          "PhantomReference: Used for cleanup actions before object is reclaimed",
          "Use try-with-resources to prevent resource leaks",
          "StringBuilder for string concatenation in loops (avoid creating many String objects)",
          "Set large object references to null in long-running methods to enable earlier GC",
          "Don't call System.gc() in production - let JVM decide when to GC",
          "Use jvisualvm, jconsole, or YourKit to profile memory usage and detect leaks"
        ]
      }
    ],
    practiceProblems: [
      { 
        title: "Detect Memory Leak",
        difficulty: "Medium", 
        description: "Given a program that slowly consumes memory, identify and fix the memory leak using heap dumps and profiling.",
        solution: "Use jvisualvm or jconsole to take heap dumps. Look for objects with growing instance counts. Common causes: static collections, listeners not removed, caches without bounds. Fix by removing references or using WeakHashMap."
      },
      { 
        title: "Implement Memory-Efficient LRU Cache",
        difficulty: "Hard", 
        description: "Design an LRU cache that automatically evicts entries when memory is low, not just by count.",
        solution: "Use SoftReference<V> for values in HashMap<K, SoftReference<V>>. When memory is low, JVM automatically clears soft references. Track access order with LinkedHashMap. Also implement max size limit as backup. Handle null from soft references."
      },
      { 
        title: "Optimize Garbage Collection",
        difficulty: "Hard", 
        description: "Given a Java application with high GC pause times, tune JVM parameters to reduce pauses while maintaining throughput.",
        solution: "Profile with GC logs (-Xlog:gc*). If young gen GC is frequent, increase -Xmn (young gen size). If full GCs are frequent, increase heap (-Xmx). Consider switching to G1 GC (-XX:+UseG1GC) or ZGC for low latency. Set target pause time with -XX:MaxGCPauseMillis. Monitor and iterate."
      }
    ]
  },
  "dsa": {
    overview: "Data Structures and Algorithms form the core of technical coding interviews. Master these concepts to solve any coding problem efficiently. This comprehensive module covers arrays, linked lists, trees, graphs, dynamic programming, and all essential algorithms with 100+ practice problems.",
    sections: [
      {
        title: "1. Arrays and Strings",
        image: dataStructures,
        content: `**Core Concepts:**
Arrays store elements in contiguous memory with O(1) random access. Strings in Java are immutable - use StringBuilder for modifications.

**Key Techniques:**

**Two Pointer:** Use two pointers moving towards each other or same direction
- Two Sum in sorted array
- Remove duplicates
- Container with most water

**Sliding Window:** Maintain a window over data for subarray problems
- Fixed size: Max sum of k elements
- Variable size: Longest substring without repeats

**Kadane's Algorithm:** Find maximum subarray sum in O(n)
- Key: maxEndingHere = max(arr[i], maxEndingHere + arr[i])

**Prefix Sum:** Precompute cumulative sums for O(1) range queries
- Subarray sum equals K
- Range sum query`,
        codeExample: `// Two Pointer - Two Sum Sorted
public int[] twoSum(int[] nums, int target) {
    int left = 0, right = nums.length - 1;
    while (left < right) {
        int sum = nums[left] + nums[right];
        if (sum == target) return new int[]{left, right};
        else if (sum < target) left++;
        else right--;
    }
    return new int[]{-1, -1};
}

// Sliding Window - Max Sum Subarray of size K
public int maxSum(int[] arr, int k) {
    int windowSum = 0, maxSum = 0;
    for (int i = 0; i < k; i++) windowSum += arr[i];
    maxSum = windowSum;
    
    for (int i = k; i < arr.length; i++) {
        windowSum = windowSum - arr[i - k] + arr[i];
        maxSum = Math.max(maxSum, windowSum);
    }
    return maxSum;
}

// Kadane's Algorithm - Maximum Subarray
public int maxSubArray(int[] nums) {
    int maxSoFar = nums[0], maxEndingHere = nums[0];
    for (int i = 1; i < nums.length; i++) {
        maxEndingHere = Math.max(nums[i], maxEndingHere + nums[i]);
        maxSoFar = Math.max(maxSoFar, maxEndingHere);
    }
    return maxSoFar;
}

// Longest Substring Without Repeating Characters
public int lengthOfLongestSubstring(String s) {
    Map<Character, Integer> map = new HashMap<>();
    int maxLen = 0, start = 0;
    
    for (int end = 0; end < s.length(); end++) {
        char c = s.charAt(end);
        if (map.containsKey(c) && map.get(c) >= start) {
            start = map.get(c) + 1;
        }
        map.put(c, end);
        maxLen = Math.max(maxLen, end - start + 1);
    }
    return maxLen;
}`,
        keyPoints: [
          "Two pointers: O(n) solution for sorted array problems",
          "Sliding window: Optimal for subarray/substring problems",
          "Kadane's: Max subarray in one pass",
          "Prefix sum: O(1) range queries after O(n) preprocessing",
          "Use StringBuilder for string concatenation in loops"
        ]
      },
      {
        title: "2. Linked Lists",
        content: `**Structure:**
Node-based structure with data and next pointer. Each node points to next node, last points to null.

**Types:**
- **Singly Linked:** One-way traversal (next pointer only)
- **Doubly Linked:** Two-way traversal (prev and next pointers)
- **Circular Linked:** Last node points to first node

**Common Patterns:**

**Fast & Slow Pointers (Floyd's Cycle Detection):**
- Fast moves 2 steps, slow moves 1 step
- Detect cycle: If they meet, cycle exists
- Find middle: When fast reaches end, slow at middle
- Find cycle start: Reset one pointer to head after meeting

**Reverse Linked List:**
- Iterative: Use 3 pointers (prev, curr, next)
- Recursive: Reverse rest, then adjust pointers

**Merge Two Lists:**
- Use dummy node, compare values, build merged list

**Time Complexity:**
- Access: O(n)
- Insert/Delete at beginning: O(1)
- Insert/Delete at end: O(n) singly, O(1) doubly with tail
- Search: O(n)`,
        codeExample: `class ListNode {
    int val;
    ListNode next;
    ListNode(int val) { this.val = val; }
}

// Reverse Linked List - Iterative
public ListNode reverseList(ListNode head) {
    ListNode prev = null, curr = head;
    
    while (curr != null) {
        ListNode nextTemp = curr.next;
        curr.next = prev;
        prev = curr;
        curr = nextTemp;
    }
    return prev;
}

// Detect Cycle - Floyd's Algorithm
public boolean hasCycle(ListNode head) {
    ListNode slow = head, fast = head;
    
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) return true;
    }
    return false;
}

// Find Middle Node
public ListNode findMiddle(ListNode head) {
    ListNode slow = head, fast = head;
    
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow;
}

// Merge Two Sorted Lists
public ListNode mergeTwoLists(ListNode l1, ListNode l2) {
    ListNode dummy = new ListNode(0);
    ListNode curr = dummy;
    
    while (l1 != null && l2 != null) {
        if (l1.val <= l2.val) {
            curr.next = l1;
            l1 = l1.next;
        } else {
            curr.next = l2;
            l2 = l2.next;
        }
        curr = curr.next;
    }
    
    curr.next = (l1 != null) ? l1 : l2;
    return dummy.next;
}

// Remove Nth Node From End
public ListNode removeNthFromEnd(ListNode head, int n) {
    ListNode dummy = new ListNode(0);
    dummy.next = head;
    ListNode first = dummy, second = dummy;
    
    // Move first n+1 steps ahead
    for (int i = 0; i <= n; i++) {
        first = first.next;
    }
    
    // Move both until first reaches end
    while (first != null) {
        first = first.next;
        second = second.next;
    }
    
    second.next = second.next.next;
    return dummy.next;
}`,
        keyPoints: [
          "Fast & slow pointers detect cycles in O(n) time, O(1) space",
          "Always use dummy node for operations that modify head",
          "For nth from end: Move one pointer n steps ahead, then both together",
          "Reverse: prev, curr, next pattern",
          "LinkedList vs ArrayList: LL better for insertions/deletions, ArrayList better for random access"
        ]
      },
      {
        title: "3. Stacks and Queues",
        content: `**Stack (LIFO - Last In First Out):**
Push and pop from same end. Think of stack of plates.

**Common Uses:**
- Function call stack
- Undo operations
- Expression evaluation
- Backtracking algorithms
- Browser history

**Queue (FIFO - First In First Out):**
Enqueue at rear, dequeue from front. Think of line of people.

**Types of Queues:**
- **Simple Queue:** Basic FIFO
- **Circular Queue:** Last position connected to first
- **Priority Queue:** Elements with priority (implemented using heap)
- **Deque (Double-ended):** Insert/delete from both ends

**Common Patterns:**

**Monotonic Stack:** Stack maintaining increasing/decreasing order
- Next greater element
- Stock span problem
- Largest rectangle in histogram

**Queue using Stacks:** Use 2 stacks to implement queue

**Valid Parentheses:** Use stack to match opening/closing brackets`,
        codeExample: `import java.util.*;

// Valid Parentheses
public boolean isValid(String s) {
    Stack<Character> stack = new Stack<>();
    Map<Character, Character> map = new HashMap<>();
    map.put(')', '(');
    map.put('}', '{');
    map.put(']', '[');
    
    for (char c : s.toCharArray()) {
        if (map.containsKey(c)) {
            if (stack.isEmpty() || stack.pop() != map.get(c)) {
                return false;
            }
        } else {
            stack.push(c);
        }
    }
    return stack.isEmpty();
}

// Next Greater Element - Monotonic Stack
public int[] nextGreaterElement(int[] nums) {
    int n = nums.length;
    int[] result = new int[n];
    Stack<Integer> stack = new Stack<>();
    
    for (int i = n - 1; i >= 0; i--) {
        while (!stack.isEmpty() && stack.peek() <= nums[i]) {
            stack.pop();
        }
        result[i] = stack.isEmpty() ? -1 : stack.peek();
        stack.push(nums[i]);
    }
    return result;
}

// Implement Queue using Two Stacks
class MyQueue {
    Stack<Integer> input = new Stack<>();
    Stack<Integer> output = new Stack<>();
    
    public void push(int x) {
        input.push(x);
    }
    
    public int pop() {
        peek();
        return output.pop();
    }
    
    public int peek() {
        if (output.isEmpty()) {
            while (!input.isEmpty()) {
                output.push(input.pop());
            }
        }
        return output.peek();
    }
    
    public boolean empty() {
        return input.isEmpty() && output.isEmpty();
    }
}

// Min Stack - Get minimum in O(1)
class MinStack {
    Stack<Integer> stack = new Stack<>();
    Stack<Integer> minStack = new Stack<>();
    
    public void push(int val) {
        stack.push(val);
        if (minStack.isEmpty() || val <= minStack.peek()) {
            minStack.push(val);
        }
    }
    
    public void pop() {
        if (stack.pop().equals(minStack.peek())) {
            minStack.pop();
        }
    }
    
    public int top() {
        return stack.peek();
    }
    
    public int getMin() {
        return minStack.peek();
    }
}`,
        keyPoints: [
          "Stack: push(), pop(), peek() all O(1)",
          "Queue: offer(), poll(), peek() all O(1)",
          "Use Stack for valid parentheses and expression evaluation",
          "Monotonic stack solves 'next greater' problems in O(n)",
          "Implement queue with 2 stacks: one for enqueue, one for dequeue"
        ]
      },
      {
        title: "4. Hashing (HashMap & HashSet)",
        content: `**Hash Table:**
Data structure that maps keys to values using hash function. Provides O(1) average time for insert, delete, search.

**Components:**
- **Hash Function:** Converts key to array index
- **Collision Handling:** 
  - Chaining: Store multiple items at same index using linked list
  - Open Addressing: Find next empty slot

**HashMap vs HashSet:**
- **HashMap:** Stores key-value pairs, allows null key (one) and values
- **HashSet:** Stores only keys (no duplicates), internally uses HashMap

**Common Patterns:**

**Two Sum:** Use map to store complements
**Group Anagrams:** Use sorted string as key
**Frequency Counter:** Count occurrences of elements
**LRU Cache:** HashMap + Doubly Linked List

**Time Complexity:**
- Average: O(1) for get, put, remove
- Worst: O(n) when all keys collide`,
        codeExample: `import java.util.*;

// Two Sum - Using HashMap
public int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> map = new HashMap<>();
    
    for (int i = 0; i < nums.length; i++) {
        int complement = target - nums[i];
        if (map.containsKey(complement)) {
            return new int[]{map.get(complement), i};
        }
        map.put(nums[i], i);
    }
    return new int[]{-1, -1};
}

// Group Anagrams
public List<List<String>> groupAnagrams(String[] strs) {
    Map<String, List<String>> map = new HashMap<>();
    
    for (String str : strs) {
        char[] chars = str.toCharArray();
        Arrays.sort(chars);
        String key = new String(chars);
        
        map.putIfAbsent(key, new ArrayList<>());
        map.get(key).add(str);
    }
    
    return new ArrayList<>(map.values());
}

// First Non-Repeating Character
public int firstUniqChar(String s) {
    Map<Character, Integer> freq = new HashMap<>();
    
    for (char c : s.toCharArray()) {
        freq.put(c, freq.getOrDefault(c, 0) + 1);
    }
    
    for (int i = 0; i < s.length(); i++) {
        if (freq.get(s.charAt(i)) == 1) {
            return i;
        }
    }
    return -1;
}

// LRU Cache
class LRUCache {
    class Node {
        int key, value;
        Node prev, next;
        Node(int k, int v) { key = k; value = v; }
    }
    
    private int capacity;
    private Map<Integer, Node> map;
    private Node head, tail;
    
    public LRUCache(int capacity) {
        this.capacity = capacity;
        map = new HashMap<>();
        head = new Node(0, 0);
        tail = new Node(0, 0);
        head.next = tail;
        tail.prev = head;
    }
    
    public int get(int key) {
        if (!map.containsKey(key)) return -1;
        Node node = map.get(key);
        remove(node);
        insert(node);
        return node.value;
    }
    
    public void put(int key, int value) {
        if (map.containsKey(key)) {
            remove(map.get(key));
        }
        if (map.size() == capacity) {
            remove(tail.prev);
        }
        insert(new Node(key, value));
    }
    
    private void remove(Node node) {
        map.remove(node.key);
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }
    
    private void insert(Node node) {
        map.put(node.key, node);
        node.next = head.next;
        node.next.prev = node;
        head.next = node;
        node.prev = head;
    }
}`,
        keyPoints: [
          "HashMap: O(1) average for get/put, use for frequency counting",
          "Two Sum pattern: Store complement in map",
          "Group by property: Use transformed value as key",
          "LRU Cache: HashMap + Doubly Linked List for O(1) operations",
          "HashSet for uniqueness check, HashMap for key-value storage"
        ]
      },
      {
        title: "5. Trees - Binary Trees & BST",
        content: `**Binary Tree:**
Each node has at most 2 children (left and right).

**Types:**
- **Full Binary Tree:** Every node has 0 or 2 children
- **Complete Binary Tree:** All levels filled except possibly last, filled left to right
- **Perfect Binary Tree:** All internal nodes have 2 children, all leaves at same level
- **Balanced Binary Tree:** Height difference between left and right subtrees ≤ 1

**Binary Search Tree (BST):**
Left subtree < node < right subtree. Enables O(log n) search in balanced tree.

**Tree Traversals:**
- **Inorder (Left-Root-Right):** Gives sorted order in BST
- **Preorder (Root-Left-Right):** Used to create copy of tree
- **Postorder (Left-Right-Root):** Used to delete tree
- **Level Order (BFS):** Level by level using queue

**Common Patterns:**
- DFS: Recursion or stack
- BFS: Queue for level order
- Height: max(left height, right height) + 1`,
        codeExample: `class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int val) { this.val = val; }
}

// Inorder Traversal - Recursive
public void inorder(TreeNode root) {
    if (root == null) return;
    inorder(root.left);
    System.out.print(root.val + " ");
    inorder(root.right);
}

// Level Order Traversal - BFS
public List<List<Integer>> levelOrder(TreeNode root) {
    List<List<Integer>> result = new ArrayList<>();
    if (root == null) return result;
    
    Queue<TreeNode> queue = new LinkedList<>();
    queue.offer(root);
    
    while (!queue.isEmpty()) {
        int levelSize = queue.size();
        List<Integer> level = new ArrayList<>();
        
        for (int i = 0; i < levelSize; i++) {
            TreeNode node = queue.poll();
            level.add(node.val);
            
            if (node.left != null) queue.offer(node.left);
            if (node.right != null) queue.offer(node.right);
        }
        result.add(level);
    }
    return result;
}

// Maximum Depth of Binary Tree
public int maxDepth(TreeNode root) {
    if (root == null) return 0;
    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}

// Validate BST
public boolean isValidBST(TreeNode root) {
    return validate(root, null, null);
}

private boolean validate(TreeNode node, Integer min, Integer max) {
    if (node == null) return true;
    
    if ((min != null && node.val <= min) || 
        (max != null && node.val >= max)) {
        return false;
    }
    
    return validate(node.left, min, node.val) && 
           validate(node.right, node.val, max);
}

// Lowest Common Ancestor
public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
    if (root == null || root == p || root == q) return root;
    
    TreeNode left = lowestCommonAncestor(root.left, p, q);
    TreeNode right = lowestCommonAncestor(root.right, p, q);
    
    if (left != null && right != null) return root;
    return (left != null) ? left : right;
}

// Diameter of Binary Tree
int diameter = 0;
public int diameterOfBinaryTree(TreeNode root) {
    height(root);
    return diameter;
}

private int height(TreeNode node) {
    if (node == null) return 0;
    
    int leftHeight = height(node.left);
    int rightHeight = height(node.right);
    
    diameter = Math.max(diameter, leftHeight + rightHeight);
    return 1 + Math.max(leftHeight, rightHeight);
}`,
        keyPoints: [
          "Inorder traversal of BST gives sorted array",
          "Level order uses queue (BFS), others use recursion/stack (DFS)",
          "Balanced BST: O(log n) search, unbalanced: O(n)",
          "Validate BST: Pass min/max bounds recursively",
          "Height = max(leftHeight, rightHeight) + 1"
        ]
      },
      {
        title: "6. Heaps & Priority Queue",
        content: `**Heap:**
Complete binary tree where parent is always greater (max heap) or smaller (min heap) than children.

**Properties:**
- **Max Heap:** Parent ≥ children
- **Min Heap:** Parent ≤ children
- Array representation: Parent at i, children at 2i+1 and 2i+2
- Last non-leaf node at (n/2 - 1)

**Operations:**
- **Insert:** Add at end, bubble up - O(log n)
- **Delete Max/Min:** Remove root, move last to root, bubble down - O(log n)
- **Peek:** O(1)
- **Heapify:** Convert array to heap - O(n)

**Priority Queue:**
Abstract data type implemented using heap. Elements processed by priority, not insertion order.

**Common Uses:**
- Top K elements
- Kth largest/smallest
- Median of stream
- Merge K sorted lists
- Dijkstra's shortest path`,
        codeExample: `import java.util.*;

// Kth Largest Element in Array
public int findKthLargest(int[] nums, int k) {
    PriorityQueue<Integer> minHeap = new PriorityQueue<>();
    
    for (int num : nums) {
        minHeap.offer(num);
        if (minHeap.size() > k) {
            minHeap.poll();
        }
    }
    return minHeap.peek();
}

// Top K Frequent Elements
public int[] topKFrequent(int[] nums, int k) {
    Map<Integer, Integer> freq = new HashMap<>();
    for (int num : nums) {
        freq.put(num, freq.getOrDefault(num, 0) + 1);
    }
    
    PriorityQueue<Integer> heap = new PriorityQueue<>(
        (a, b) -> freq.get(a) - freq.get(b)
    );
    
    for (int num : freq.keySet()) {
        heap.offer(num);
        if (heap.size() > k) heap.poll();
    }
    
    int[] result = new int[k];
    for (int i = 0; i < k; i++) {
        result[i] = heap.poll();
    }
    return result;
}

// Merge K Sorted Lists
public ListNode mergeKLists(ListNode[] lists) {
    PriorityQueue<ListNode> heap = new PriorityQueue<>(
        (a, b) -> a.val - b.val
    );
    
    for (ListNode list : lists) {
        if (list != null) heap.offer(list);
    }
    
    ListNode dummy = new ListNode(0);
    ListNode curr = dummy;
    
    while (!heap.isEmpty()) {
        ListNode node = heap.poll();
        curr.next = node;
        curr = curr.next;
        
        if (node.next != null) {
            heap.offer(node.next);
        }
    }
    
    return dummy.next;
}

// Find Median from Data Stream
class MedianFinder {
    PriorityQueue<Integer> maxHeap; // Lower half
    PriorityQueue<Integer> minHeap; // Upper half
    
    public MedianFinder() {
        maxHeap = new PriorityQueue<>((a, b) -> b - a);
        minHeap = new PriorityQueue<>();
    }
    
    public void addNum(int num) {
        maxHeap.offer(num);
        minHeap.offer(maxHeap.poll());
        
        if (minHeap.size() > maxHeap.size()) {
            maxHeap.offer(minHeap.poll());
        }
    }
    
    public double findMedian() {
        if (maxHeap.size() > minHeap.size()) {
            return maxHeap.peek();
        }
        return (maxHeap.peek() + minHeap.peek()) / 2.0;
    }
}

// Heap Sort
public void heapSort(int[] arr) {
    int n = arr.length;
    
    // Build max heap
    for (int i = n / 2 - 1; i >= 0; i--) {
        heapify(arr, n, i);
    }
    
    // Extract elements from heap
    for (int i = n - 1; i > 0; i--) {
        swap(arr, 0, i);
        heapify(arr, i, 0);
    }
}

private void heapify(int[] arr, int n, int i) {
    int largest = i;
    int left = 2 * i + 1;
    int right = 2 * i + 2;
    
    if (left < n && arr[left] > arr[largest]) {
        largest = left;
    }
    if (right < n && arr[right] > arr[largest]) {
        largest = right;
    }
    
    if (largest != i) {
        swap(arr, i, largest);
        heapify(arr, n, largest);
    }
}

private void swap(int[] arr, int i, int j) {
    int temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
}`,
        keyPoints: [
          "Min heap for Kth largest, max heap for Kth smallest",
          "PriorityQueue in Java is min heap by default",
          "Top K problems: Use heap of size K",
          "Median: Two heaps (max for lower half, min for upper half)",
          "Heap operations: insert/delete O(log n), peek O(1)"
        ]
      },
      {
        title: "7. Graphs - Representation & Traversals",
        content: `**Graph:**
Collection of nodes (vertices) connected by edges.

**Types:**
- **Directed:** Edges have direction (A → B)
- **Undirected:** Edges bidirectional (A ↔ B)
- **Weighted:** Edges have weights
- **Cyclic:** Contains cycles
- **Acyclic:** No cycles (DAG - Directed Acyclic Graph)

**Representation:**
1. **Adjacency Matrix:** 2D array, O(V²) space, O(1) edge lookup
2. **Adjacency List:** Array of lists, O(V+E) space, O(degree) edge lookup

**Graph Traversals:**

**BFS (Breadth-First Search):**
- Uses queue
- Explores level by level
- Finds shortest path in unweighted graph
- Time: O(V+E), Space: O(V)

**DFS (Depth-First Search):**
- Uses stack/recursion
- Explores as deep as possible
- Detects cycles, topological sort
- Time: O(V+E), Space: O(V)

**Applications:**
- Connected components
- Cycle detection
- Shortest path (BFS, Dijkstra, Bellman-Ford)
- Minimum spanning tree (Kruskal, Prim)
- Topological sorting`,
        codeExample: `import java.util.*;

// Graph representation using Adjacency List
class Graph {
    private int V;
    private List<List<Integer>> adj;
    
    public Graph(int v) {
        V = v;
        adj = new ArrayList<>();
        for (int i = 0; i < V; i++) {
            adj.add(new ArrayList<>());
        }
    }
    
    public void addEdge(int u, int v) {
        adj.get(u).add(v);
        adj.get(v).add(u); // Remove for directed graph
    }
    
    // BFS Traversal
    public void BFS(int start) {
        boolean[] visited = new boolean[V];
        Queue<Integer> queue = new LinkedList<>();
        
        visited[start] = true;
        queue.offer(start);
        
        while (!queue.isEmpty()) {
            int node = queue.poll();
            System.out.print(node + " ");
            
            for (int neighbor : adj.get(node)) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    queue.offer(neighbor);
                }
            }
        }
    }
    
    // DFS Traversal - Recursive
    public void DFS(int start) {
        boolean[] visited = new boolean[V];
        DFSUtil(start, visited);
    }
    
    private void DFSUtil(int node, boolean[] visited) {
        visited[node] = true;
        System.out.print(node + " ");
        
        for (int neighbor : adj.get(node)) {
            if (!visited[neighbor]) {
                DFSUtil(neighbor, visited);
            }
        }
    }
    
    // Detect Cycle in Undirected Graph
    public boolean hasCycle() {
        boolean[] visited = new boolean[V];
        
        for (int i = 0; i < V; i++) {
            if (!visited[i]) {
                if (hasCycleDFS(i, visited, -1)) {
                    return true;
                }
            }
        }
        return false;
    }
    
    private boolean hasCycleDFS(int node, boolean[] visited, int parent) {
        visited[node] = true;
        
        for (int neighbor : adj.get(node)) {
            if (!visited[neighbor]) {
                if (hasCycleDFS(neighbor, visited, node)) {
                    return true;
                }
            } else if (neighbor != parent) {
                return true; // Back edge found
            }
        }
        return false;
    }
}

// Number of Islands - DFS
public int numIslands(char[][] grid) {
    if (grid == null || grid.length == 0) return 0;
    
    int count = 0;
    for (int i = 0; i < grid.length; i++) {
        for (int j = 0; j < grid[0].length; j++) {
            if (grid[i][j] == '1') {
                dfs(grid, i, j);
                count++;
            }
        }
    }
    return count;
}

private void dfs(char[][] grid, int i, int j) {
    if (i < 0 || i >= grid.length || j < 0 || j >= grid[0].length || 
        grid[i][j] == '0') {
        return;
    }
    
    grid[i][j] = '0'; // Mark as visited
    dfs(grid, i + 1, j);
    dfs(grid, i - 1, j);
    dfs(grid, i, j + 1);
    dfs(grid, i, j - 1);
}

// Clone Graph
class Node {
    public int val;
    public List<Node> neighbors;
    
    public Node(int val) {
        this.val = val;
        neighbors = new ArrayList<>();
    }
}

public Node cloneGraph(Node node) {
    if (node == null) return null;
    
    Map<Node, Node> map = new HashMap<>();
    return cloneDFS(node, map);
}

private Node cloneDFS(Node node, Map<Node, Node> map) {
    if (map.containsKey(node)) return map.get(node);
    
    Node clone = new Node(node.val);
    map.put(node, clone);
    
    for (Node neighbor : node.neighbors) {
        clone.neighbors.add(cloneDFS(neighbor, map));
    }
    
    return clone;
}`,
        keyPoints: [
          "BFS uses queue, finds shortest path in unweighted graph",
          "DFS uses stack/recursion, good for cycle detection",
          "Adjacency list better for sparse graphs",
          "Track visited nodes to avoid infinite loops",
          "For grid problems, treat as implicit graph"
        ]
      },
      {
        title: "8. Sorting Algorithms",
        content: `**Comparison-Based Sorting:**

**Bubble Sort:** Compare adjacent, swap if wrong order
- Time: O(n²), Space: O(1)
- Stable, simple but inefficient

**Selection Sort:** Find minimum, place at beginning
- Time: O(n²), Space: O(1)
- Not stable, inefficient

**Insertion Sort:** Insert each element in sorted portion
- Time: O(n²) worst, O(n) best, Space: O(1)
- Stable, good for small/nearly sorted arrays

**Merge Sort:** Divide, sort, merge
- Time: O(n log n) always, Space: O(n)
- Stable, predictable performance

**Quick Sort:** Pick pivot, partition, recurse
- Time: O(n log n) avg, O(n²) worst, Space: O(log n)
- Not stable, fastest in practice
- Randomized pivot reduces worst case

**Heap Sort:** Build max heap, repeatedly extract max
- Time: O(n log n), Space: O(1)
- Not stable

**Non-Comparison Sorting:**

**Counting Sort:** Count occurrences, reconstruct
- Time: O(n+k), Space: O(k), k = range
- Stable, only for integers in known range

**Radix Sort:** Sort digit by digit
- Time: O(d*n), Space: O(n+k), d = digits
- Stable, for integers`,
        codeExample: `// Quick Sort
public void quickSort(int[] arr, int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}

private int partition(int[] arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    
    for (int j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            swap(arr, i, j);
        }
    }
    swap(arr, i + 1, high);
    return i + 1;
}

// Merge Sort
public void mergeSort(int[] arr, int left, int right) {
    if (left < right) {
        int mid = left + (right - left) / 2;
        mergeSort(arr, left, mid);
        mergeSort(arr, mid + 1, right);
        merge(arr, left, mid, right);
    }
}

private void merge(int[] arr, int left, int mid, int right) {
    int n1 = mid - left + 1;
    int n2 = right - mid;
    
    int[] L = new int[n1];
    int[] R = new int[n2];
    
    System.arraycopy(arr, left, L, 0, n1);
    System.arraycopy(arr, mid + 1, R, 0, n2);
    
    int i = 0, j = 0, k = left;
    
    while (i < n1 && j < n2) {
        if (L[i] <= R[j]) {
            arr[k++] = L[i++];
        } else {
            arr[k++] = R[j++];
        }
    }
    
    while (i < n1) arr[k++] = L[i++];
    while (j < n2) arr[k++] = R[j++];
}

// Counting Sort
public void countingSort(int[] arr) {
    int max = Arrays.stream(arr).max().getAsInt();
    int min = Arrays.stream(arr).min().getAsInt();
    int range = max - min + 1;
    
    int[] count = new int[range];
    int[] output = new int[arr.length];
    
    for (int num : arr) {
        count[num - min]++;
    }
    
    for (int i = 1; i < range; i++) {
        count[i] += count[i - 1];
    }
    
    for (int i = arr.length - 1; i >= 0; i--) {
        output[count[arr[i] - min] - 1] = arr[i];
        count[arr[i] - min]--;
    }
    
    System.arraycopy(output, 0, arr, 0, arr.length);
}

private void swap(int[] arr, int i, int j) {
    int temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
}`,
        keyPoints: [
          "Quick Sort: Fastest average O(n log n), but O(n²) worst",
          "Merge Sort: Guaranteed O(n log n), stable, uses O(n) space",
          "Heap Sort: O(n log n), O(1) space, not stable",
          "Use Arrays.sort() in Java (Dual-Pivot QuickSort for primitives, TimSort for objects)",
          "For small arrays (<10), insertion sort is fastest"
        ]
      },
      {
        title: "9. Binary Search & Variations",
        content: `**Binary Search:**
Divide sorted array in half repeatedly. Time: O(log n), Space: O(1)

**Requirements:**
- Array must be sorted
- Random access (arrays, not linked lists)

**Pattern:**
1. Set left = 0, right = n-1
2. While left ≤ right:
   - mid = left + (right - left) / 2
   - If found, return
   - If target < arr[mid], right = mid - 1
   - Else left = mid + 1

**Variations:**

**First/Last Occurrence:**
- Continue search even after finding
- First: Update result, search left half
- Last: Update result, search right half

**Search in Rotated Array:**
- One half is always sorted
- Check which half is sorted
- Determine if target in sorted half

**Peak Element:**
- If mid > mid+1, peak is on left
- Else peak is on right

**Search in 2D Matrix:**
- Treat as 1D array
- row = mid / cols, col = mid % cols

**Binary Search on Answer:**
- When answer is in range, not array
- Minimize/maximize some condition`,
        codeExample: `// Standard Binary Search
public int binarySearch(int[] arr, int target) {
    int left = 0, right = arr.length - 1;
    
    while (left <= right) {
        int mid = left + (right - left) / 2;
        
        if (arr[mid] == target) return mid;
        else if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

// First Occurrence
public int firstOccurrence(int[] arr, int target) {
    int left = 0, right = arr.length - 1;
    int result = -1;
    
    while (left <= right) {
        int mid = left + (right - left) / 2;
        
        if (arr[mid] == target) {
            result = mid;
            right = mid - 1; // Continue searching left
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return result;
}

// Search in Rotated Sorted Array
public int searchRotated(int[] nums, int target) {
    int left = 0, right = nums.length - 1;
    
    while (left <= right) {
        int mid = left + (right - left) / 2;
        
        if (nums[mid] == target) return mid;
        
        // Left half is sorted
        if (nums[left] <= nums[mid]) {
            if (target >= nums[left] && target < nums[mid]) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        } 
        // Right half is sorted
        else {
            if (target > nums[mid] && target <= nums[right]) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
    }
    return -1;
}

// Find Peak Element
public int findPeakElement(int[] nums) {
    int left = 0, right = nums.length - 1;
    
    while (left < right) {
        int mid = left + (right - left) / 2;
        
        if (nums[mid] > nums[mid + 1]) {
            right = mid; // Peak is on left
        } else {
            left = mid + 1; // Peak is on right
        }
    }
    return left;
}

// Square Root using Binary Search
public int mySqrt(int x) {
    if (x < 2) return x;
    
    int left = 1, right = x / 2;
    int result = 0;
    
    while (left <= right) {
        int mid = left + (right - left) / 2;
        long square = (long) mid * mid;
        
        if (square == x) return mid;
        else if (square < x) {
            result = mid;
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return result;
}

// Capacity To Ship Packages (Binary Search on Answer)
public int shipWithinDays(int[] weights, int days) {
    int left = Arrays.stream(weights).max().getAsInt();
    int right = Arrays.stream(weights).sum();
    
    while (left < right) {
        int mid = left + (right - left) / 2;
        
        if (canShip(weights, days, mid)) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }
    return left;
}

private boolean canShip(int[] weights, int days, int capacity) {
    int daysNeeded = 1, currentLoad = 0;
    
    for (int weight : weights) {
        if (currentLoad + weight > capacity) {
            daysNeeded++;
            currentLoad = 0;
        }
        currentLoad += weight;
    }
    
    return daysNeeded <= days;
}`,
        keyPoints: [
          "Use left + (right - left) / 2 to avoid integer overflow",
          "For first occurrence: continue search in left half after finding",
          "Rotated array: One half is always sorted, check which",
          "Binary search on answer: When minimizing/maximizing with condition",
          "Template: while (left <= right) for exact match, while (left < right) for range"
        ]
      },
      {
        title: "10. Dynamic Programming",
        content: `**Dynamic Programming (DP):**
Solve complex problems by breaking into overlapping subproblems. Store results to avoid recomputation.

**When to Use:**
- Optimal substructure (optimal solution contains optimal solutions to subproblems)
- Overlapping subproblems (same subproblems solved multiple times)

**Approaches:**

**1. Memoization (Top-Down):**
- Recursion + caching
- Solve naturally, cache results

**2. Tabulation (Bottom-Up):**
- Iterative, build table
- More efficient, no recursion overhead

**Common DP Patterns:**

**1. Linear DP:** 1D array
- Fibonacci, climbing stairs
- House robber
- Maximum subarray

**2. 2D DP:** Grid/table
- Longest common subsequence
- Edit distance
- 0/1 knapsack

**3. String DP:**
- Palindrome partitioning
- Word break

**4. Tree DP:**
- Max path sum
- House robber III`,
        codeExample: `// 1. Fibonacci - Memoization
public int fib(int n) {
    int[] memo = new int[n + 1];
    Arrays.fill(memo, -1);
    return fibMemo(n, memo);
}

private int fibMemo(int n, int[] memo) {
    if (n <= 1) return n;
    if (memo[n] != -1) return memo[n];
    
    memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
    return memo[n];
}

// Fibonacci - Tabulation
public int fibTab(int n) {
    if (n <= 1) return n;
    
    int[] dp = new int[n + 1];
    dp[0] = 0;
    dp[1] = 1;
    
    for (int i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }
    return dp[n];
}

// 2. Climbing Stairs (n ways to reach top)
public int climbStairs(int n) {
    if (n <= 2) return n;
    
    int[] dp = new int[n + 1];
    dp[1] = 1;
    dp[2] = 2;
    
    for (int i = 3; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }
    return dp[n];
}

// 3. Coin Change (Minimum coins to make amount)
public int coinChange(int[] coins, int amount) {
    int[] dp = new int[amount + 1];
    Arrays.fill(dp, amount + 1);
    dp[0] = 0;
    
    for (int i = 1; i <= amount; i++) {
        for (int coin : coins) {
            if (coin <= i) {
                dp[i] = Math.min(dp[i], dp[i - coin] + 1);
            }
        }
    }
    
    return dp[amount] > amount ? -1 : dp[amount];
}

// 4. Longest Common Subsequence
public int longestCommonSubsequence(String s1, String s2) {
    int m = s1.length(), n = s2.length();
    int[][] dp = new int[m + 1][n + 1];
    
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (s1.charAt(i - 1) == s2.charAt(j - 1)) {
                dp[i][j] = 1 + dp[i - 1][j - 1];
            } else {
                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }
    return dp[m][n];
}

// 5. 0/1 Knapsack
public int knapsack(int[] weights, int[] values, int capacity) {
    int n = weights.length;
    int[][] dp = new int[n + 1][capacity + 1];
    
    for (int i = 1; i <= n; i++) {
        for (int w = 1; w <= capacity; w++) {
            if (weights[i - 1] <= w) {
                dp[i][w] = Math.max(
                    values[i - 1] + dp[i - 1][w - weights[i - 1]],
                    dp[i - 1][w]
                );
            } else {
                dp[i][w] = dp[i - 1][w];
            }
        }
    }
    return dp[n][capacity];
}

// 6. Longest Increasing Subsequence
public int lengthOfLIS(int[] nums) {
    int n = nums.length;
    int[] dp = new int[n];
    Arrays.fill(dp, 1);
    
    int maxLen = 1;
    
    for (int i = 1; i < n; i++) {
        for (int j = 0; j < i; j++) {
            if (nums[i] > nums[j]) {
                dp[i] = Math.max(dp[i], dp[j] + 1);
            }
        }
        maxLen = Math.max(maxLen, dp[i]);
    }
    return maxLen;
}

// 7. Edit Distance (Minimum operations to convert s1 to s2)
public int minDistance(String s1, String s2) {
    int m = s1.length(), n = s2.length();
    int[][] dp = new int[m + 1][n + 1];
    
    for (int i = 0; i <= m; i++) dp[i][0] = i;
    for (int j = 0; j <= n; j++) dp[0][j] = j;
    
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (s1.charAt(i - 1) == s2.charAt(j - 1)) {
                dp[i][j] = dp[i - 1][j - 1];
            } else {
                dp[i][j] = 1 + Math.min(
                    Math.min(dp[i - 1][j], dp[i][j - 1]),
                    dp[i - 1][j - 1]
                );
            }
        }
    }
    return dp[m][n];
}

// 8. House Robber (Max money without robbing adjacent houses)
public int rob(int[] nums) {
    int n = nums.length;
    if (n == 0) return 0;
    if (n == 1) return nums[0];
    
    int[] dp = new int[n];
    dp[0] = nums[0];
    dp[1] = Math.max(nums[0], nums[1]);
    
    for (int i = 2; i < n; i++) {
        dp[i] = Math.max(dp[i - 1], nums[i] + dp[i - 2]);
    }
    return dp[n - 1];
}`,
        keyPoints: [
          "DP = Recursion + Memoization (avoid recomputation)",
          "Bottom-up (tabulation) is more efficient than top-down (memoization)",
          "Identify: Optimal substructure + overlapping subproblems",
          "Common patterns: Fibonacci variants, knapsack, LCS, edit distance",
          "Space optimization: Often only need last 1-2 rows/columns"
        ]
      },
      {
        title: "11. Backtracking",
        content: `**Backtracking:**
Try all possibilities by exploring paths. If path doesn't lead to solution, backtrack and try different path.

**Template:**
1. Choose option
2. Explore with that choice
3. Unchoose (backtrack)

**When to Use:**
- Generate all combinations/permutations
- Find all solutions (not just optimal)
- Constraint satisfaction problems
- Decision problems with multiple choices

**Common Problems:**
- N-Queens
- Sudoku solver
- Permutations/Combinations
- Subset sum
- Word search
- Palindrome partitioning

**Key Concept:**
- Prune search space early
- Use visited/used array
- Restore state after recursion`,
        codeExample: `// 1. Generate All Subsets
public List<List<Integer>> subsets(int[] nums) {
    List<List<Integer>> result = new ArrayList<>();
    backtrackSubsets(nums, 0, new ArrayList<>(), result);
    return result;
}

private void backtrackSubsets(int[] nums, int start, 
                              List<Integer> current, 
                              List<List<Integer>> result) {
    result.add(new ArrayList<>(current));
    
    for (int i = start; i < nums.length; i++) {
        current.add(nums[i]);
        backtrackSubsets(nums, i + 1, current, result);
        current.remove(current.size() - 1); // Backtrack
    }
}

// 2. Permutations
public List<List<Integer>> permute(int[] nums) {
    List<List<Integer>> result = new ArrayList<>();
    backtrackPermute(nums, new ArrayList<>(), result, new boolean[nums.length]);
    return result;
}

private void backtrackPermute(int[] nums, List<Integer> current,
                              List<List<Integer>> result, boolean[] used) {
    if (current.size() == nums.length) {
        result.add(new ArrayList<>(current));
        return;
    }
    
    for (int i = 0; i < nums.length; i++) {
        if (used[i]) continue;
        
        current.add(nums[i]);
        used[i] = true;
        backtrackPermute(nums, current, result, used);
        used[i] = false;
        current.remove(current.size() - 1);
    }
}

// 3. Combination Sum
public List<List<Integer>> combinationSum(int[] candidates, int target) {
    List<List<Integer>> result = new ArrayList<>();
    backtrackCombo(candidates, target, 0, new ArrayList<>(), result);
    return result;
}

private void backtrackCombo(int[] candidates, int target, int start,
                            List<Integer> current, List<List<Integer>> result) {
    if (target == 0) {
        result.add(new ArrayList<>(current));
        return;
    }
    if (target < 0) return;
    
    for (int i = start; i < candidates.length; i++) {
        current.add(candidates[i]);
        backtrackCombo(candidates, target - candidates[i], i, current, result);
        current.remove(current.size() - 1);
    }
}

// 4. N-Queens
public List<List<String>> solveNQueens(int n) {
    List<List<String>> result = new ArrayList<>();
    char[][] board = new char[n][n];
    for (char[] row : board) Arrays.fill(row, '.');
    
    backtrackQueens(board, 0, result);
    return result;
}

private void backtrackQueens(char[][] board, int row, 
                             List<List<String>> result) {
    if (row == board.length) {
        result.add(construct(board));
        return;
    }
    
    for (int col = 0; col < board.length; col++) {
        if (isValid(board, row, col)) {
            board[row][col] = 'Q';
            backtrackQueens(board, row + 1, result);
            board[row][col] = '.';
        }
    }
}

private boolean isValid(char[][] board, int row, int col) {
    // Check column
    for (int i = 0; i < row; i++) {
        if (board[i][col] == 'Q') return false;
    }
    
    // Check diagonal
    for (int i = row - 1, j = col - 1; i >= 0 && j >= 0; i--, j--) {
        if (board[i][j] == 'Q') return false;
    }
    
    // Check anti-diagonal
    for (int i = row - 1, j = col + 1; i >= 0 && j < board.length; i--, j++) {
        if (board[i][j] == 'Q') return false;
    }
    
    return true;
}

private List<String> construct(char[][] board) {
    List<String> result = new ArrayList<>();
    for (char[] row : board) {
        result.add(new String(row));
    }
    return result;
}

// 5. Word Search in Grid
public boolean exist(char[][] board, String word) {
    for (int i = 0; i < board.length; i++) {
        for (int j = 0; j < board[0].length; j++) {
            if (backtrackWord(board, word, i, j, 0)) {
                return true;
            }
        }
    }
    return false;
}

private boolean backtrackWord(char[][] board, String word, 
                              int i, int j, int index) {
    if (index == word.length()) return true;
    
    if (i < 0 || i >= board.length || j < 0 || j >= board[0].length ||
        board[i][j] != word.charAt(index)) {
        return false;
    }
    
    char temp = board[i][j];
    board[i][j] = '#'; // Mark as visited
    
    boolean found = backtrackWord(board, word, i + 1, j, index + 1) ||
                    backtrackWord(board, word, i - 1, j, index + 1) ||
                    backtrackWord(board, word, i, j + 1, index + 1) ||
                    backtrackWord(board, word, i, j - 1, index + 1);
    
    board[i][j] = temp; // Restore
    return found;
}`,
        keyPoints: [
          "Backtracking = DFS + pruning + state restoration",
          "Always restore state after recursive call",
          "Use boolean array to track used elements",
          "Prune early to reduce search space",
          "Common in: permutations, combinations, N-Queens, Sudoku"
        ]
      },
      {
        title: "12. Greedy Algorithms",
        content: `**Greedy Approach:**
Make locally optimal choice at each step, hoping to find global optimum.

**When to Use:**
- Optimal substructure exists
- Greedy choice property (local optimum leads to global)
- Prove correctness is key

**Common Problems:**

**Activity Selection:**
Select maximum non-overlapping activities
- Sort by end time, pick earliest ending

**Huffman Coding:**
Optimal prefix-free codes
- Build tree from least frequent

**Fractional Knapsack:**
Maximize value, can take fractions
- Sort by value/weight ratio

**Minimum Coins:**
Make change with minimum coins
- Pick largest coin ≤ remaining amount

**Interval Problems:**
- Meeting rooms
- Merge intervals
- Non-overlapping intervals`,
        codeExample: `// 1. Activity Selection
public int maxActivities(int[] start, int[] end) {
    int n = start.length;
    int[][] activities = new int[n][2];
    
    for (int i = 0; i < n; i++) {
        activities[i] = new int[]{start[i], end[i]};
    }
    
    // Sort by end time
    Arrays.sort(activities, (a, b) -> a[1] - b[1]);
    
    int count = 1;
    int lastEnd = activities[0][1];
    
    for (int i = 1; i < n; i++) {
        if (activities[i][0] >= lastEnd) {
            count++;
            lastEnd = activities[i][1];
        }
    }
    return count;
}

// 2. Jump Game
public boolean canJump(int[] nums) {
    int maxReach = 0;
    
    for (int i = 0; i < nums.length; i++) {
        if (i > maxReach) return false;
        maxReach = Math.max(maxReach, i + nums[i]);
    }
    return true;
}

// 3. Jump Game II - Minimum Jumps
public int jump(int[] nums) {
    int jumps = 0, currentEnd = 0, farthest = 0;
    
    for (int i = 0; i < nums.length - 1; i++) {
        farthest = Math.max(farthest, i + nums[i]);
        
        if (i == currentEnd) {
            jumps++;
            currentEnd = farthest;
        }
    }
    return jumps;
}

// 4. Gas Station (Circular tour)
public int canCompleteCircuit(int[] gas, int[] cost) {
    int totalGas = 0, totalCost = 0;
    int currentGas = 0, start = 0;
    
    for (int i = 0; i < gas.length; i++) {
        totalGas += gas[i];
        totalCost += cost[i];
        currentGas += gas[i] - cost[i];
        
        if (currentGas < 0) {
            start = i + 1;
            currentGas = 0;
        }
    }
    
    return totalGas >= totalCost ? start : -1;
}

// 5. Merge Intervals
public int[][] merge(int[][] intervals) {
    if (intervals.length <= 1) return intervals;
    
    Arrays.sort(intervals, (a, b) -> a[0] - b[0]);
    
    List<int[]> result = new ArrayList<>();
    int[] current = intervals[0];
    result.add(current);
    
    for (int[] interval : intervals) {
        if (interval[0] <= current[1]) {
            current[1] = Math.max(current[1], interval[1]);
        } else {
            current = interval;
            result.add(current);
        }
    }
    
    return result.toArray(new int[result.size()][]);
}

// 6. Meeting Rooms II (Minimum conference rooms)
public int minMeetingRooms(int[][] intervals) {
    int[] start = new int[intervals.length];
    int[] end = new int[intervals.length];
    
    for (int i = 0; i < intervals.length; i++) {
        start[i] = intervals[i][0];
        end[i] = intervals[i][1];
    }
    
    Arrays.sort(start);
    Arrays.sort(end);
    
    int rooms = 0, endIdx = 0;
    
    for (int i = 0; i < start.length; i++) {
        if (start[i] < end[endIdx]) {
            rooms++;
        } else {
            endIdx++;
        }
    }
    
    return rooms;
}

// 7. Partition Labels
public List<Integer> partitionLabels(String s) {
    int[] last = new int[26];
    
    for (int i = 0; i < s.length(); i++) {
        last[s.charAt(i) - 'a'] = i;
    }
    
    List<Integer> result = new ArrayList<>();
    int start = 0, end = 0;
    
    for (int i = 0; i < s.length(); i++) {
        end = Math.max(end, last[s.charAt(i) - 'a']);
        
        if (i == end) {
            result.add(end - start + 1);
            start = i + 1;
        }
    }
    
    return result;
}`,
        keyPoints: [
          "Greedy works when local optimum leads to global optimum",
          "Must prove correctness (not always obvious)",
          "Common pattern: Sort, then make greedy choice",
          "Activity selection: Sort by end time",
          "Interval problems: Often need sorting first"
        ]
      },
      {
        title: "13. Bit Manipulation",
        content: `**Bit Operators:**
- **AND (&):** Both bits 1 → 1
- **OR (|):** At least one bit 1 → 1
- **XOR (^):** Different bits → 1
- **NOT (~):** Flip bits
- **Left Shift (<<):** Multiply by 2^n
- **Right Shift (>>):** Divide by 2^n

**Common Tricks:**

**Check if power of 2:**
n & (n-1) == 0

**Toggle bit at position i:**
n ^= (1 << i)

**Set bit at position i:**
n |= (1 << i)

**Clear bit at position i:**
n &= ~(1 << i)

**Get bit at position i:**
(n >> i) & 1

**XOR Properties:**
- a ^ a = 0
- a ^ 0 = a
- XOR is commutative and associative`,
        codeExample: `// 1. Count Set Bits (Hamming Weight)
public int hammingWeight(int n) {
    int count = 0;
    while (n != 0) {
        n &= (n - 1); // Remove rightmost set bit
        count++;
    }
    return count;
}

// 2. Single Number (All appear twice except one)
public int singleNumber(int[] nums) {
    int result = 0;
    for (int num : nums) {
        result ^= num; // XOR cancels duplicates
    }
    return result;
}

// 3. Power of Two
public boolean isPowerOfTwo(int n) {
    return n > 0 && (n & (n - 1)) == 0;
}

// 4. Reverse Bits
public int reverseBits(int n) {
    int result = 0;
    for (int i = 0; i < 32; i++) {
        result = (result << 1) | (n & 1);
        n >>= 1;
    }
    return result;
}

// 5. Missing Number (0 to n, one missing)
public int missingNumber(int[] nums) {
    int xor = 0;
    for (int i = 0; i <= nums.length; i++) {
        xor ^= i;
    }
    for (int num : nums) {
        xor ^= num;
    }
    return xor;
}

// 6. Sum of Two Integers (Without + or -)
public int getSum(int a, int b) {
    while (b != 0) {
        int carry = (a & b) << 1;
        a = a ^ b;
        b = carry;
    }
    return a;
}

// 7. Subsets using Bit Manipulation
public List<List<Integer>> subsets(int[] nums) {
    List<List<Integer>> result = new ArrayList<>();
    int n = nums.length;
    int totalSubsets = 1 << n; // 2^n
    
    for (int i = 0; i < totalSubsets; i++) {
        List<Integer> subset = new ArrayList<>();
        for (int j = 0; j < n; j++) {
            if ((i & (1 << j)) != 0) {
                subset.add(nums[j]);
            }
        }
        result.add(subset);
    }
    return result;
}

// 8. Bitwise AND of Numbers Range
public int rangeBitwiseAnd(int left, int right) {
    int shift = 0;
    while (left != right) {
        left >>= 1;
        right >>= 1;
        shift++;
    }
    return left << shift;
}

// 9. UTF-8 Validation
public boolean validUtf8(int[] data) {
    int count = 0;
    
    for (int num : data) {
        if (count == 0) {
            if ((num >> 5) == 0b110) count = 1;
            else if ((num >> 4) == 0b1110) count = 2;
            else if ((num >> 3) == 0b11110) count = 3;
            else if ((num >> 7) != 0) return false;
        } else {
            if ((num >> 6) != 0b10) return false;
            count--;
        }
    }
    
    return count == 0;
}`,
        keyPoints: [
          "n & (n-1) removes rightmost set bit",
          "XOR: a ^ a = 0, useful for finding unique element",
          "Left shift (<<) multiplies by 2, right shift (>>) divides by 2",
          "Bit manipulation is O(1) space, very efficient",
          "Use for: power of 2 check, count bits, generate subsets"
        ]
      },
      {
        title: "14. Advanced Graph Algorithms",
        content: `**Shortest Path Algorithms:**

**Dijkstra's Algorithm:**
- Single source shortest path
- Works with non-negative weights
- Uses priority queue (min heap)
- Time: O((V+E) log V)

**Bellman-Ford:**
- Handles negative weights
- Detects negative cycles
- Time: O(VE)

**Floyd-Warshall:**
- All pairs shortest path
- Time: O(V³), Space: O(V²)

**Union-Find (Disjoint Set):**
- Track connected components
- Nearly O(1) operations with path compression
- Used in Kruskal's MST

**Topological Sort:**
- Linear ordering of vertices in DAG
- Used for: task scheduling, course prerequisites
- DFS or Kahn's algorithm (BFS)

**Minimum Spanning Tree:**
- Kruskal's: Sort edges, use Union-Find
- Prim's: Greedy, use priority queue`,
        codeExample: `import java.util.*;

// 1. Dijkstra's Algorithm
public int[] dijkstra(int[][] graph, int src) {
    int n = graph.length;
    int[] dist = new int[n];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[src] = 0;
    
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[1] - b[1]);
    pq.offer(new int[]{src, 0});
    
    while (!pq.isEmpty()) {
        int[] curr = pq.poll();
        int u = curr[0];
        
        if (curr[1] > dist[u]) continue;
        
        for (int v = 0; v < n; v++) {
            if (graph[u][v] != 0) {
                int newDist = dist[u] + graph[u][v];
                if (newDist < dist[v]) {
                    dist[v] = newDist;
                    pq.offer(new int[]{v, newDist});
                }
            }
        }
    }
    return dist;
}

// 2. Union-Find (Disjoint Set)
class UnionFind {
    int[] parent;
    int[] rank;
    
    public UnionFind(int n) {
        parent = new int[n];
        rank = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i;
        }
    }
    
    public int find(int x) {
        if (parent[x] != x) {
            parent[x] = find(parent[x]); // Path compression
        }
        return parent[x];
    }
    
    public boolean union(int x, int y) {
        int rootX = find(x);
        int rootY = find(y);
        
        if (rootX == rootY) return false;
        
        // Union by rank
        if (rank[rootX] < rank[rootY]) {
            parent[rootX] = rootY;
        } else if (rank[rootX] > rank[rootY]) {
            parent[rootY] = rootX;
        } else {
            parent[rootY] = rootX;
            rank[rootX]++;
        }
        return true;
    }
}

// 3. Topological Sort - DFS
public List<Integer> topologicalSort(int n, int[][] edges) {
    List<List<Integer>> adj = new ArrayList<>();
    for (int i = 0; i < n; i++) {
        adj.add(new ArrayList<>());
    }
    
    for (int[] edge : edges) {
        adj.get(edge[0]).add(edge[1]);
    }
    
    boolean[] visited = new boolean[n];
    Stack<Integer> stack = new Stack<>();
    
    for (int i = 0; i < n; i++) {
        if (!visited[i]) {
            dfsTopological(i, adj, visited, stack);
        }
    }
    
    List<Integer> result = new ArrayList<>();
    while (!stack.isEmpty()) {
        result.add(stack.pop());
    }
    return result;
}

private void dfsTopological(int node, List<List<Integer>> adj,
                            boolean[] visited, Stack<Integer> stack) {
    visited[node] = true;
    
    for (int neighbor : adj.get(node)) {
        if (!visited[neighbor]) {
            dfsTopological(neighbor, adj, visited, stack);
        }
    }
    
    stack.push(node);
}

// 4. Course Schedule (Detect Cycle in Directed Graph)
public boolean canFinish(int numCourses, int[][] prerequisites) {
    List<List<Integer>> adj = new ArrayList<>();
    for (int i = 0; i < numCourses; i++) {
        adj.add(new ArrayList<>());
    }
    
    for (int[] pre : prerequisites) {
        adj.get(pre[1]).add(pre[0]);
    }
    
    int[] state = new int[numCourses]; // 0: unvisited, 1: visiting, 2: visited
    
    for (int i = 0; i < numCourses; i++) {
        if (state[i] == 0 && hasCycleDFS(i, adj, state)) {
            return false;
        }
    }
    return true;
}

private boolean hasCycleDFS(int node, List<List<Integer>> adj, int[] state) {
    if (state[node] == 1) return true; // Cycle detected
    if (state[node] == 2) return false;
    
    state[node] = 1;
    
    for (int neighbor : adj.get(node)) {
        if (hasCycleDFS(neighbor, adj, state)) {
            return true;
        }
    }
    
    state[node] = 2;
    return false;
}

// 5. Kruskal's MST using Union-Find
class Edge {
    int src, dest, weight;
    Edge(int s, int d, int w) {
        src = s; dest = d; weight = w;
    }
}

public int kruskalMST(int n, List<Edge> edges) {
    Collections.sort(edges, (a, b) -> a.weight - b.weight);
    
    UnionFind uf = new UnionFind(n);
    int mstWeight = 0;
    int edgesUsed = 0;
    
    for (Edge edge : edges) {
        if (uf.union(edge.src, edge.dest)) {
            mstWeight += edge.weight;
            edgesUsed++;
            if (edgesUsed == n - 1) break;
        }
    }
    
    return edgesUsed == n - 1 ? mstWeight : -1;
}`,
        keyPoints: [
          "Dijkstra: Use priority queue, O((V+E) log V), no negative weights",
          "Union-Find: Path compression + union by rank → nearly O(1)",
          "Topological sort: Only for DAG, DFS or Kahn's algorithm",
          "MST: Kruskal (Union-Find) or Prim (priority queue)",
          "Detect cycle: DFS with 3 states (unvisited, visiting, visited)"
        ]
      }
    ],
    practiceProblems: [
      {
        title: "Two Sum",
        difficulty: "Easy",
        description: "Find two numbers that add up to target",
        solution: "Use HashMap to store complements. Time: O(n), Space: O(n)"
      },
      {
        title: "Binary Search",
        difficulty: "Easy",
        description: "Implement binary search in sorted array",
        solution: "Iteratively divide search space in half. Time: O(log n)"
      },
      {
        title: "Reverse Linked List",
        difficulty: "Easy",
        description: "Reverse a singly linked list",
        solution: "Use prev, curr, next pointers. Time: O(n), Space: O(1)"
      },
      {
        title: "Valid Parentheses",
        difficulty: "Easy",
        description: "Check if brackets are properly matched",
        solution: "Use stack to match opening/closing brackets. Time: O(n)"
      },
      {
        title: "Maximum Subarray (Kadane's)",
        difficulty: "Easy",
        description: "Find contiguous subarray with maximum sum",
        solution: "At each position: max(current, current + previous). Time: O(n)"
      },
      {
        title: "Merge Two Sorted Lists",
        difficulty: "Easy",
        description: "Merge two sorted linked lists",
        solution: "Two pointers, compare and build. Time: O(m+n)"
      },
      {
        title: "Longest Substring Without Repeating",
        difficulty: "Medium",
        description: "Find length of longest substring without repeating characters",
        solution: "Sliding window with HashMap. Time: O(n)"
      },
      {
        title: "3Sum",
        difficulty: "Medium",
        description: "Find all triplets that sum to zero",
        solution: "Sort + two pointers for each element. Time: O(n²)"
      },
      {
        title: "LRU Cache",
        difficulty: "Medium",
        description: "Design LRU cache with O(1) operations",
        solution: "HashMap + Doubly Linked List"
      },
      {
        title: "Coin Change",
        difficulty: "Medium",
        description: "Minimum coins to make amount",
        solution: "DP: dp[i] = min(dp[i], dp[i-coin] + 1). Time: O(amount × coins)"
      },
      {
        title: "Number of Islands",
        difficulty: "Medium",
        description: "Count number of islands in 2D grid",
        solution: "DFS/BFS to mark connected components. Time: O(m×n)"
      },
      {
        title: "Course Schedule",
        difficulty: "Medium",
        description: "Detect if course prerequisites form valid order",
        solution: "Detect cycle in directed graph using DFS. Time: O(V+E)"
      },
      {
        title: "Longest Common Subsequence",
        difficulty: "Medium",
        description: "Find length of LCS between two strings",
        solution: "2D DP: dp[i][j] = 1 + dp[i-1][j-1] if match. Time: O(m×n)"
      },
      {
        title: "Word Search",
        difficulty: "Medium",
        description: "Find if word exists in 2D board",
        solution: "Backtracking with DFS. Time: O(m×n×4^L)"
      },
      {
        title: "Clone Graph",
        difficulty: "Medium",
        description: "Deep copy of undirected graph",
        solution: "DFS/BFS with HashMap to track cloned nodes"
      },
      {
        title: "Serialize and Deserialize Binary Tree",
        difficulty: "Hard",
        description: "Convert tree to string and back",
        solution: "Preorder traversal with null markers"
      },
      {
        title: "Trapping Rain Water",
        difficulty: "Hard",
        description: "Calculate trapped water between bars",
        solution: "Two pointers tracking max heights. Time: O(n), Space: O(1)"
      },
      {
        title: "Median of Two Sorted Arrays",
        difficulty: "Hard",
        description: "Find median of two sorted arrays in O(log n)",
        solution: "Binary search on smaller array to partition both"
      },
      {
        title: "Merge K Sorted Lists",
        difficulty: "Hard",
        description: "Merge k sorted linked lists",
        solution: "Min heap of size k. Time: O(N log k)"
      },
      {
        title: "Word Ladder",
        difficulty: "Hard",
        description: "Shortest transformation sequence from start to end word",
        solution: "BFS with word combinations. Time: O(M²×N)"
      },
      {
        title: "Longest Increasing Path in Matrix",
        difficulty: "Hard",
        description: "Find longest increasing path in 2D matrix",
        solution: "DFS + Memoization. Time: O(m×n)"
      },
      {
        title: "Regular Expression Matching",
        difficulty: "Hard",
        description: "Implement regex matching with . and *",
        solution: "2D DP or recursion with memoization"
      },
      {
        title: "Edit Distance",
        difficulty: "Hard",
        description: "Minimum operations to convert string1 to string2",
        solution: "2D DP: insert, delete, replace. Time: O(m×n)"
      },
      {
        title: "N-Queens",
        difficulty: "Hard",
        description: "Place N queens on N×N board",
        solution: "Backtracking with validity check. Time: O(N!)"
      },
      {
        title: "Alien Dictionary",
        difficulty: "Hard",
        description: "Find order of characters in alien language",
        solution: "Build graph from words, topological sort"
      }
    ]
  }
};

// ============= DATABASE & SQL =============
courseContent["database"] = {
  overview: `Master database design, SQL queries, transactions, and both relational (SQL) and non-relational (NoSQL) databases. Learn normalization, indexing, query optimization, ACID properties, and modern database architectures.`,
  sections: [
    {
      title: "1. Database Fundamentals & RDBMS",
      content: `**Database:**
Organized collection of structured data stored electronically for efficient access, management, and updates.

**Relational Database (RDBMS):**
Data stored in tables (relations) with rows (tuples) and columns (attributes). Relationships established using keys.

**Key Concepts:**

**Primary Key:**
- Uniquely identifies each record
- Cannot be NULL
- One per table

**Foreign Key:**
- Links two tables together
- References primary key in another table
- Maintains referential integrity

**Constraints:**
- **NOT NULL:** Column cannot have NULL value
- **UNIQUE:** All values in column must be unique
- **CHECK:** Values must satisfy condition
- **DEFAULT:** Sets default value if none provided

**Schema:**
Structure that defines organization of data (tables, columns, data types, relationships).`,
      codeExample: `-- Create Database
CREATE DATABASE company_db;
USE company_db;

-- Create Tables with Constraints
CREATE TABLE departments (
    dept_id INT PRIMARY KEY AUTO_INCREMENT,
    dept_name VARCHAR(50) NOT NULL UNIQUE,
    location VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE employees (
    emp_id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    salary DECIMAL(10, 2) CHECK (salary > 0),
    dept_id INT,
    manager_id INT,
    hire_date DATE DEFAULT CURRENT_DATE,
    FOREIGN KEY (dept_id) REFERENCES departments(dept_id) 
        ON DELETE SET NULL 
        ON UPDATE CASCADE,
    FOREIGN KEY (manager_id) REFERENCES employees(emp_id)
);

CREATE TABLE projects (
    project_id INT PRIMARY KEY AUTO_INCREMENT,
    project_name VARCHAR(100) NOT NULL,
    budget DECIMAL(12, 2),
    start_date DATE,
    end_date DATE,
    dept_id INT,
    FOREIGN KEY (dept_id) REFERENCES departments(dept_id),
    CHECK (end_date > start_date)
);

-- Insert Sample Data
INSERT INTO departments (dept_name, location) VALUES
    ('Engineering', 'San Francisco'),
    ('Marketing', 'New York'),
    ('HR', 'Chicago');

INSERT INTO employees (first_name, last_name, email, salary, dept_id) VALUES
    ('John', 'Doe', 'john.doe@company.com', 75000, 1),
    ('Jane', 'Smith', 'jane.smith@company.com', 85000, 1),
    ('Mike', 'Johnson', 'mike.j@company.com', 65000, 2);`,
      keyPoints: [
        "Primary Key: Uniquely identifies records, cannot be NULL",
        "Foreign Key: Establishes relationships, maintains referential integrity",
        "Constraints ensure data quality and validity",
        "ON DELETE CASCADE/SET NULL: Defines behavior when referenced row deleted",
        "Schema design critical for data integrity and performance"
      ]
    },
    {
      title: "2. Normalization",
      content: `**Normalization:**
Process of organizing data to minimize redundancy and dependency. Divides larger tables into smaller, well-structured tables.

**Goals:**
- Eliminate redundant data
- Ensure data dependencies make sense
- Reduce data anomalies (insert, update, delete)

**Normal Forms:**

**1NF (First Normal Form):**
- Each column contains atomic (indivisible) values
- Each record is unique
- No repeating groups

**2NF (Second Normal Form):**
- Must be in 1NF
- All non-key attributes fully dependent on primary key
- No partial dependencies

**3NF (Third Normal Form):**
- Must be in 2NF
- No transitive dependencies
- Non-key attributes depend only on primary key

**BCNF (Boyce-Codd Normal Form):**
- Stronger version of 3NF
- Every determinant must be a candidate key

**When to Denormalize:**
- Heavy read operations (reporting, analytics)
- Performance optimization needed
- Trade redundancy for query speed`,
      codeExample: `-- NOT NORMALIZED (0NF)
CREATE TABLE orders_bad (
    order_id INT,
    customer_name VARCHAR(100),
    customer_email VARCHAR(100),
    customer_phone VARCHAR(20),
    products VARCHAR(500),  -- Multiple products in one column!
    total_price DECIMAL(10, 2)
);

-- 1NF: Atomic values, unique records
CREATE TABLE orders_1nf (
    order_id INT,
    customer_name VARCHAR(100),
    customer_email VARCHAR(100),
    customer_phone VARCHAR(20),
    product_name VARCHAR(100),  -- One product per row
    product_price DECIMAL(10, 2),
    quantity INT,
    PRIMARY KEY (order_id, product_name)
);

-- 2NF: Remove partial dependencies
-- Customer info depends only on part of composite key
CREATE TABLE customers (
    customer_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_name VARCHAR(100),
    customer_email VARCHAR(100) UNIQUE,
    customer_phone VARCHAR(20)
);

CREATE TABLE orders (
    order_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT,
    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
);

CREATE TABLE order_items (
    order_item_id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT,
    product_name VARCHAR(100),
    product_price DECIMAL(10, 2),
    quantity INT,
    FOREIGN KEY (order_id) REFERENCES orders(order_id)
);

-- 3NF: Remove transitive dependencies
-- Product price should depend on product, not order item
CREATE TABLE products (
    product_id INT PRIMARY KEY AUTO_INCREMENT,
    product_name VARCHAR(100) UNIQUE NOT NULL,
    category VARCHAR(50),
    price DECIMAL(10, 2),
    stock_quantity INT
);

CREATE TABLE order_items_3nf (
    order_item_id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT,
    product_id INT,
    quantity INT,
    unit_price DECIMAL(10, 2),  -- Store price at time of order
    FOREIGN KEY (order_id) REFERENCES orders(order_id),
    FOREIGN KEY (product_id) REFERENCES products(product_id)
);

-- Example: Denormalization for Performance
-- Add redundant data for faster queries
CREATE TABLE order_summary (
    order_id INT PRIMARY KEY,
    customer_id INT,
    customer_name VARCHAR(100),  -- Denormalized
    total_items INT,             -- Calculated
    total_amount DECIMAL(10, 2), -- Calculated
    order_date TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
);`,
      keyPoints: [
        "1NF: Atomic values, no repeating groups",
        "2NF: No partial dependencies on composite keys",
        "3NF: No transitive dependencies (non-key → non-key)",
        "Normalization reduces redundancy, improves consistency",
        "Denormalize strategically for read-heavy workloads"
      ]
    },
    {
      title: "3. SQL Joins",
      content: `**Joins:**
Combine rows from two or more tables based on related columns.

**Join Types:**

**INNER JOIN:**
Returns records with matching values in both tables.

**LEFT JOIN (LEFT OUTER JOIN):**
Returns all records from left table, matching records from right.
NULL for non-matching right records.

**RIGHT JOIN (RIGHT OUTER JOIN):**
Returns all records from right table, matching records from left.
NULL for non-matching left records.

**FULL OUTER JOIN:**
Returns all records when match in either table.
NULL where no match.

**CROSS JOIN:**
Cartesian product - all combinations of rows.

**SELF JOIN:**
Join table to itself - useful for hierarchical data.

**Join Performance:**
- Always join on indexed columns
- Use EXPLAIN to analyze query execution
- Consider join order (smaller table first usually better)`,
      codeExample: `-- Sample Data Setup
CREATE TABLE employees (
    emp_id INT PRIMARY KEY,
    name VARCHAR(50),
    dept_id INT
);

CREATE TABLE departments (
    dept_id INT PRIMARY KEY,
    dept_name VARCHAR(50)
);

INSERT INTO employees VALUES 
    (1, 'Alice', 10), (2, 'Bob', 20), 
    (3, 'Charlie', 10), (4, 'David', NULL);

INSERT INTO departments VALUES 
    (10, 'Engineering'), (20, 'Marketing'), (30, 'HR');

-- INNER JOIN: Only matching records
SELECT e.name, d.dept_name
FROM employees e
INNER JOIN departments d ON e.dept_id = d.dept_id;
-- Result: Alice-Engineering, Bob-Marketing, Charlie-Engineering

-- LEFT JOIN: All employees, even without department
SELECT e.name, d.dept_name
FROM employees e
LEFT JOIN departments d ON e.dept_id = d.dept_id;
-- Result: Alice-Engineering, Bob-Marketing, Charlie-Engineering, David-NULL

-- RIGHT JOIN: All departments, even without employees
SELECT e.name, d.dept_name
FROM employees e
RIGHT JOIN departments d ON e.dept_id = d.dept_id;
-- Result: Alice-Engineering, Bob-Marketing, Charlie-Engineering, NULL-HR

-- FULL OUTER JOIN (MySQL workaround using UNION)
SELECT e.name, d.dept_name
FROM employees e
LEFT JOIN departments d ON e.dept_id = d.dept_id
UNION
SELECT e.name, d.dept_name
FROM employees e
RIGHT JOIN departments d ON e.dept_id = d.dept_id;

-- SELF JOIN: Find employees in same department
SELECT e1.name AS employee1, e2.name AS employee2, e1.dept_id
FROM employees e1
INNER JOIN employees e2 
    ON e1.dept_id = e2.dept_id 
    AND e1.emp_id < e2.emp_id;
-- Result: Alice-Charlie (both in dept 10)

-- Multiple Joins
SELECT e.name, d.dept_name, p.project_name
FROM employees e
INNER JOIN departments d ON e.dept_id = d.dept_id
LEFT JOIN projects p ON d.dept_id = p.dept_id;

-- Join with Aggregation
SELECT d.dept_name, COUNT(e.emp_id) as employee_count
FROM departments d
LEFT JOIN employees e ON d.dept_id = e.dept_id
GROUP BY d.dept_id, d.dept_name;`,
      keyPoints: [
        "INNER JOIN: Only matching rows from both tables",
        "LEFT JOIN: All from left + matching from right (NULL if no match)",
        "RIGHT JOIN: All from right + matching from left",
        "SELF JOIN: Join table to itself for hierarchical data",
        "Join on indexed columns for better performance"
      ]
    },
    {
      title: "4. Subqueries & CTEs",
      content: `**Subquery:**
Query nested inside another query. Used in SELECT, FROM, WHERE, or HAVING clauses.

**Types:**

**Single-Row Subquery:**
Returns one row, used with =, <, >, etc.

**Multiple-Row Subquery:**
Returns multiple rows, used with IN, ANY, ALL.

**Correlated Subquery:**
References columns from outer query. Executed once per outer row.

**Subquery in FROM (Derived Table):**
Treats subquery result as temporary table.

**Common Table Expression (CTE):**
WITH clause creates temporary named result set. More readable than subqueries.

**Recursive CTE:**
References itself - useful for hierarchical data (org charts, trees).`,
      codeExample: `-- Single-Row Subquery
SELECT name, salary
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);

-- Multiple-Row Subquery with IN
SELECT name
FROM employees
WHERE dept_id IN (
    SELECT dept_id 
    FROM departments 
    WHERE location = 'New York'
);

-- Multiple-Row Subquery with ANY/ALL
SELECT name, salary
FROM employees
WHERE salary > ALL (
    SELECT salary 
    FROM employees 
    WHERE dept_id = 20
);

-- Correlated Subquery
-- Find employees earning more than avg in their department
SELECT e1.name, e1.salary, e1.dept_id
FROM employees e1
WHERE e1.salary > (
    SELECT AVG(e2.salary)
    FROM employees e2
    WHERE e2.dept_id = e1.dept_id
);

-- Subquery in FROM (Derived Table)
SELECT dept_stats.dept_id, dept_stats.avg_salary, d.dept_name
FROM (
    SELECT dept_id, AVG(salary) as avg_salary
    FROM employees
    GROUP BY dept_id
) dept_stats
JOIN departments d ON dept_stats.dept_id = d.dept_id;

-- Common Table Expression (CTE)
WITH dept_salaries AS (
    SELECT dept_id, AVG(salary) as avg_salary, COUNT(*) as emp_count
    FROM employees
    GROUP BY dept_id
)
SELECT d.dept_name, ds.avg_salary, ds.emp_count
FROM dept_salaries ds
JOIN departments d ON ds.dept_id = d.dept_id
WHERE ds.avg_salary > 70000;

-- Multiple CTEs
WITH 
high_earners AS (
    SELECT * FROM employees WHERE salary > 80000
),
dept_counts AS (
    SELECT dept_id, COUNT(*) as count
    FROM high_earners
    GROUP BY dept_id
)
SELECT d.dept_name, dc.count
FROM dept_counts dc
JOIN departments d ON dc.dept_id = d.dept_id;

-- Recursive CTE: Employee Hierarchy
WITH RECURSIVE emp_hierarchy AS (
    -- Base case: Top-level managers
    SELECT emp_id, name, manager_id, 1 as level
    FROM employees
    WHERE manager_id IS NULL
    
    UNION ALL
    
    -- Recursive case: Employees with managers
    SELECT e.emp_id, e.name, e.manager_id, eh.level + 1
    FROM employees e
    INNER JOIN emp_hierarchy eh ON e.manager_id = eh.emp_id
)
SELECT emp_id, name, level
FROM emp_hierarchy
ORDER BY level, emp_id;

-- EXISTS vs IN (EXISTS is faster for large datasets)
-- Find departments with employees
SELECT dept_name
FROM departments d
WHERE EXISTS (
    SELECT 1 FROM employees e WHERE e.dept_id = d.dept_id
);`,
      keyPoints: [
        "Subqueries: Query within query, used in WHERE, FROM, SELECT",
        "Correlated subquery: References outer query, runs per row",
        "CTE (WITH): Named temporary result, more readable",
        "Recursive CTE: Self-referencing for hierarchical data",
        "EXISTS often faster than IN for large datasets"
      ]
    },
    {
      title: "5. Indexing & Performance",
      content: `**Index:**
Data structure that improves query speed at cost of storage and write performance.

**Types of Indexes:**

**Primary Index:**
Automatically created on primary key. Clustered (data stored in order).

**Unique Index:**
Ensures column uniqueness, allows NULL.

**Composite Index:**
Index on multiple columns. Column order matters!

**Full-Text Index:**
For text search queries (MATCH AGAINST).

**Covering Index:**
Includes all columns needed by query (no table access).

**How Indexes Work:**
- B-Tree (default): Balanced tree, O(log n) search
- Hash Index: O(1) lookup, only equality (=)
- Full-Text: Inverted index for text search

**When to Use Indexes:**
✅ WHERE clause columns
✅ JOIN columns
✅ ORDER BY, GROUP BY columns
✅ Columns in SELECT DISTINCT

**When NOT to Use:**
❌ Small tables (full scan faster)
❌ Columns with low cardinality (few unique values)
❌ Frequently updated columns
❌ Over-indexing (slows writes)`,
      codeExample: `-- Create Indexes
CREATE INDEX idx_employee_name ON employees(last_name, first_name);
CREATE INDEX idx_salary ON employees(salary);
CREATE UNIQUE INDEX idx_email ON employees(email);

-- Composite Index (order matters!)
CREATE INDEX idx_dept_salary ON employees(dept_id, salary);
-- Good for: WHERE dept_id = 10 AND salary > 50000
-- Good for: WHERE dept_id = 10
-- BAD for: WHERE salary > 50000 (doesn't use index)

-- Full-Text Index
CREATE FULLTEXT INDEX idx_description ON products(description);

-- Using Full-Text Search
SELECT * FROM products
WHERE MATCH(description) AGAINST('laptop high performance' IN NATURAL LANGUAGE MODE);

-- Analyze Query Performance with EXPLAIN
EXPLAIN SELECT e.name, d.dept_name
FROM employees e
JOIN departments d ON e.dept_id = d.dept_id
WHERE e.salary > 70000;

-- Force Index Usage
SELECT * FROM employees
FORCE INDEX (idx_salary)
WHERE salary > 60000;

-- Covering Index (all columns in index)
CREATE INDEX idx_covering ON employees(dept_id, salary, name);
-- This query uses only index, no table access
SELECT dept_id, salary, name
FROM employees
WHERE dept_id = 10;

-- Index Maintenance
-- Show indexes on table
SHOW INDEXES FROM employees;

-- Drop unused indexes
DROP INDEX idx_old ON employees;

-- Rebuild index (fragmentation)
ALTER TABLE employees ENGINE=InnoDB;

-- Query Optimization Examples

-- BAD: Function on indexed column prevents index use
SELECT * FROM employees WHERE YEAR(hire_date) = 2023;

-- GOOD: Rewrite to use index
SELECT * FROM employees 
WHERE hire_date >= '2023-01-01' AND hire_date < '2024-01-01';

-- BAD: Wildcard at start
SELECT * FROM employees WHERE name LIKE '%son';

-- GOOD: Wildcard at end uses index
SELECT * FROM employees WHERE name LIKE 'John%';

-- Use indexes for sorting
SELECT * FROM employees 
WHERE dept_id = 10 
ORDER BY salary DESC;  -- idx_dept_salary helps here

-- Analyze Table Statistics (helps optimizer)
ANALYZE TABLE employees;`,
      keyPoints: [
        "Indexes speed reads but slow writes (INSERT/UPDATE/DELETE)",
        "B-Tree index: O(log n), supports range queries",
        "Composite index: Column order matters, leftmost prefix rule",
        "EXPLAIN shows query execution plan and index usage",
        "Don't over-index: More indexes = slower writes"
      ]
    },
    {
      title: "6. Transactions & ACID",
      content: `**Transaction:**
Sequence of operations performed as single logical unit. Either all succeed or all fail.

**ACID Properties:**

**Atomicity:**
All or nothing. Either entire transaction succeeds or none of it does.

**Consistency:**
Database moves from one valid state to another. All constraints maintained.

**Isolation:**
Concurrent transactions don't interfere. Each transaction isolated from others.

**Durability:**
Once committed, changes permanent even if system crashes.

**Transaction Commands:**
- **BEGIN / START TRANSACTION:** Start transaction
- **COMMIT:** Save changes permanently
- **ROLLBACK:** Undo all changes since BEGIN
- **SAVEPOINT:** Create checkpoint within transaction

**Isolation Levels:**

**READ UNCOMMITTED:**
Lowest isolation. Dirty reads possible.

**READ COMMITTED:**
Prevents dirty reads. Non-repeatable reads possible.

**REPEATABLE READ (MySQL default):**
Prevents dirty + non-repeatable reads. Phantom reads possible.

**SERIALIZABLE:**
Highest isolation. No concurrency issues. Slowest.

**Concurrency Problems:**
- **Dirty Read:** Read uncommitted data
- **Non-Repeatable Read:** Same query returns different results
- **Phantom Read:** New rows appear in range query`,
      codeExample: `-- Basic Transaction
START TRANSACTION;

UPDATE accounts SET balance = balance - 100 WHERE account_id = 1;
UPDATE accounts SET balance = balance + 100 WHERE account_id = 2;

-- If both succeed
COMMIT;

-- If any fails
ROLLBACK;

-- Transaction with Error Handling (MySQL)
DELIMITER //
CREATE PROCEDURE transfer_money(
    IN from_account INT,
    IN to_account INT,
    IN amount DECIMAL(10,2)
)
BEGIN
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        SELECT 'Transaction failed, rolled back' as message;
    END;
    
    START TRANSACTION;
    
    -- Check sufficient balance
    IF (SELECT balance FROM accounts WHERE account_id = from_account) < amount THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Insufficient balance';
    END IF;
    
    -- Perform transfer
    UPDATE accounts SET balance = balance - amount WHERE account_id = from_account;
    UPDATE accounts SET balance = balance + amount WHERE account_id = to_account;
    
    COMMIT;
    SELECT 'Transfer successful' as message;
END //
DELIMITER ;

-- Using Savepoints
START TRANSACTION;

INSERT INTO orders (customer_id, total) VALUES (1, 100);
SAVEPOINT order_created;

INSERT INTO order_items (order_id, product_id, qty) VALUES (LAST_INSERT_ID(), 10, 2);
SAVEPOINT items_added;

-- Error occurred, rollback to savepoint
ROLLBACK TO items_added;

-- Continue with corrected data
INSERT INTO order_items (order_id, product_id, qty) VALUES (LAST_INSERT_ID(), 11, 3);

COMMIT;

-- Set Isolation Level
SET SESSION TRANSACTION ISOLATION LEVEL READ COMMITTED;

START TRANSACTION;
SELECT * FROM accounts WHERE account_id = 1;
-- ... operations ...
COMMIT;

-- Demonstrating Isolation Levels

-- READ UNCOMMITTED (Dirty Read Possible)
-- Session 1
SET TRANSACTION ISOLATION LEVEL READ UNCOMMITTED;
START TRANSACTION;
UPDATE accounts SET balance = balance - 100 WHERE account_id = 1;
-- Not committed yet

-- Session 2 (can see uncommitted change)
SET TRANSACTION ISOLATION LEVEL READ UNCOMMITTED;
START TRANSACTION;
SELECT balance FROM accounts WHERE account_id = 1;  -- Sees -100 change!

-- READ COMMITTED (Prevents Dirty Read)
-- Session 1
SET TRANSACTION ISOLATION LEVEL READ COMMITTED;
START TRANSACTION;
UPDATE accounts SET balance = balance - 100 WHERE account_id = 1;
-- Not committed yet

-- Session 2 (cannot see uncommitted change)
SET TRANSACTION ISOLATION LEVEL READ COMMITTED;
START TRANSACTION;
SELECT balance FROM accounts WHERE account_id = 1;  -- Sees old value

-- REPEATABLE READ (Prevents Non-Repeatable Read)
-- Session 1
SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;
START TRANSACTION;
SELECT balance FROM accounts WHERE account_id = 1;  -- balance = 1000

-- Session 2 updates
UPDATE accounts SET balance = 1500 WHERE account_id = 1;
COMMIT;

-- Session 1 reads again
SELECT balance FROM accounts WHERE account_id = 1;  -- Still sees 1000!
COMMIT;

-- Locking for Concurrency Control

-- Pessimistic Locking (Lock rows)
START TRANSACTION;
SELECT * FROM accounts WHERE account_id = 1 FOR UPDATE;  -- Locks row
UPDATE accounts SET balance = balance - 100 WHERE account_id = 1;
COMMIT;

-- Shared Lock (Multiple reads, no writes)
START TRANSACTION;
SELECT * FROM accounts WHERE account_id = 1 LOCK IN SHARE MODE;
-- Other transactions can read but not write
COMMIT;`,
      keyPoints: [
        "ACID: Atomicity (all/nothing), Consistency (valid state), Isolation (concurrent), Durability (permanent)",
        "COMMIT saves changes, ROLLBACK undoes changes",
        "Isolation levels trade consistency for performance",
        "REPEATABLE READ (MySQL default) prevents most issues",
        "Use transactions for operations that must succeed/fail together"
      ]
    },
    {
      title: "7. Query Optimization Techniques",
      content: `**Query Optimization:**
Improve query performance through better SQL, indexes, and database design.

**Optimization Strategies:**

**1. Use EXPLAIN:**
Analyze query execution plan, identify bottlenecks.

**2. Proper Indexing:**
Index columns in WHERE, JOIN, ORDER BY clauses.

**3. Avoid SELECT *:**
Specify only needed columns. Reduces I/O and network transfer.

**4. Use LIMIT:**
Paginate results, don't fetch all rows at once.

**5. Optimize Joins:**
- Join on indexed columns
- Smaller table first
- Use appropriate join type

**6. Avoid Functions on Indexed Columns:**
WHERE YEAR(date) = 2023 → WHERE date BETWEEN '2023-01-01' AND '2023-12-31'

**7. Use EXISTS instead of IN:**
Better for large datasets.

**8. Denormalize for Read Performance:**
Add calculated/redundant data for complex queries.

**9. Partition Large Tables:**
Split table into smaller physical pieces.

**10. Use Query Cache:**
Cache results of frequent queries.`,
      codeExample: `-- 1. EXPLAIN Query Plan
EXPLAIN SELECT e.name, d.dept_name
FROM employees e
JOIN departments d ON e.dept_id = d.dept_id
WHERE e.salary > 70000;
-- Look for: type (ALL is bad), key (index used), rows (fewer is better)

-- 2. Bad: SELECT *
SELECT * FROM employees WHERE dept_id = 10;

-- Good: Specify columns
SELECT emp_id, name, salary FROM employees WHERE dept_id = 10;

-- 3. Pagination with LIMIT
-- Bad: Fetch all rows
SELECT * FROM employees ORDER BY name;

-- Good: Paginate
SELECT * FROM employees ORDER BY name LIMIT 20 OFFSET 0;
-- Next page
SELECT * FROM employees ORDER BY name LIMIT 20 OFFSET 20;

-- Better: Keyset pagination (faster for large offsets)
SELECT * FROM employees 
WHERE emp_id > 1000 
ORDER BY emp_id 
LIMIT 20;

-- 4. Bad: Function on indexed column
SELECT * FROM employees WHERE UPPER(name) = 'JOHN DOE';

-- Good: Use function on value
SELECT * FROM employees WHERE name = UPPER('john doe');

-- 5. EXISTS vs IN

-- Bad: IN with large subquery
SELECT * FROM departments
WHERE dept_id IN (
    SELECT dept_id FROM employees WHERE salary > 80000
);

-- Good: EXISTS (stops at first match)
SELECT * FROM departments d
WHERE EXISTS (
    SELECT 1 FROM employees e 
    WHERE e.dept_id = d.dept_id AND e.salary > 80000
);

-- 6. Avoid Correlated Subquery

-- Bad: Runs subquery for each row
SELECT e.name,
    (SELECT d.dept_name FROM departments d WHERE d.dept_id = e.dept_id) as dept_name
FROM employees e;

-- Good: Use JOIN
SELECT e.name, d.dept_name
FROM employees e
JOIN departments d ON e.dept_id = d.dept_id;

-- 7. Use UNION ALL instead of UNION (if duplicates ok)
-- UNION removes duplicates (expensive)
SELECT name FROM employees WHERE dept_id = 10
UNION
SELECT name FROM employees WHERE salary > 80000;

-- UNION ALL is faster (no duplicate removal)
SELECT name FROM employees WHERE dept_id = 10
UNION ALL
SELECT name FROM employees WHERE salary > 80000;

-- 8. Batch Operations

-- Bad: Multiple single inserts
INSERT INTO employees (name, dept_id) VALUES ('Alice', 10);
INSERT INTO employees (name, dept_id) VALUES ('Bob', 20);
INSERT INTO employees (name, dept_id) VALUES ('Charlie', 10);

-- Good: Batch insert
INSERT INTO employees (name, dept_id) VALUES
    ('Alice', 10),
    ('Bob', 20),
    ('Charlie', 10);

-- 9. Use Appropriate Data Types
-- Bad: VARCHAR(255) for small fixed strings
CREATE TABLE status_codes (
    code VARCHAR(255),  -- Wasteful!
    description TEXT
);

-- Good: Use smallest appropriate type
CREATE TABLE status_codes (
    code CHAR(10),      -- Fixed length
    description VARCHAR(100)
);

-- 10. Query Cache (MySQL < 8.0)
-- Cache SELECT results
SELECT SQL_CACHE * FROM employees WHERE dept_id = 10;

-- Don't cache
SELECT SQL_NO_CACHE * FROM employees WHERE dept_id = 10;

-- 11. Partitioning Large Tables
CREATE TABLE sales (
    sale_id INT,
    sale_date DATE,
    amount DECIMAL(10,2)
)
PARTITION BY RANGE (YEAR(sale_date)) (
    PARTITION p2020 VALUES LESS THAN (2021),
    PARTITION p2021 VALUES LESS THAN (2022),
    PARTITION p2022 VALUES LESS THAN (2023),
    PARTITION p2023 VALUES LESS THAN (2024)
);

-- Query only relevant partition
SELECT * FROM sales WHERE sale_date BETWEEN '2023-01-01' AND '2023-12-31';

-- 12. Index Hints (use carefully)
SELECT * FROM employees USE INDEX (idx_salary) WHERE salary > 60000;

-- 13. Covering Index Query
-- All columns in index, no table access needed
CREATE INDEX idx_cover ON employees(dept_id, name, salary);

SELECT dept_id, name, salary
FROM employees
WHERE dept_id = 10;  -- Uses only index!`,
      keyPoints: [
        "EXPLAIN shows execution plan - use it to identify issues",
        "Avoid SELECT *, specify only needed columns",
        "Index columns in WHERE, JOIN, ORDER BY clauses",
        "EXISTS faster than IN for large subqueries",
        "Avoid functions on indexed columns in WHERE clause"
      ]
    },
    {
      title: "8. NoSQL Databases",
      content: `**NoSQL:**
Non-relational databases designed for specific data models and flexible schemas.

**Types of NoSQL Databases:**

**1. Document Store (MongoDB, CouchDB):**
- Store JSON-like documents
- Flexible schema
- Good for: Content management, catalogs, user profiles

**2. Key-Value Store (Redis, DynamoDB):**
- Simple key-value pairs
- Extremely fast reads/writes
- Good for: Caching, session storage, shopping carts

**3. Column-Family (Cassandra, HBase):**
- Store data in columns instead of rows
- Scalable, high write throughput
- Good for: Time series, analytics, IoT

**4. Graph Database (Neo4j, Amazon Neptune):**
- Nodes and relationships
- Optimized for connected data
- Good for: Social networks, recommendations, fraud detection

**SQL vs NoSQL:**

**SQL (Relational):**
✅ ACID transactions
✅ Strong consistency
✅ Complex queries (JOINs)
✅ Structured data
❌ Vertical scaling (expensive)
❌ Fixed schema

**NoSQL:**
✅ Horizontal scaling (cheap)
✅ Flexible schema
✅ High performance
✅ Huge data volumes
❌ Eventual consistency
❌ Limited query capabilities
❌ No standard query language`,
      codeExample: `// ========== MongoDB (Document Store) ==========

// Insert Documents
db.users.insertOne({
    _id: ObjectId(),
    name: "John Doe",
    email: "john@example.com",
    age: 30,
    address: {
        street: "123 Main St",
        city: "San Francisco",
        zip: "94102"
    },
    hobbies: ["reading", "gaming", "hiking"],
    created_at: new Date()
});

// Insert Multiple
db.users.insertMany([
    { name: "Jane Smith", email: "jane@example.com", age: 28 },
    { name: "Bob Johnson", email: "bob@example.com", age: 35 }
]);

// Find Documents
db.users.find({ age: { $gt: 25 } });
db.users.findOne({ email: "john@example.com" });

// Query Operators
db.users.find({
    age: { $gte: 25, $lte: 40 },
    hobbies: { $in: ["gaming", "sports"] },
    "address.city": "San Francisco"
});

// Update Documents
db.users.updateOne(
    { email: "john@example.com" },
    { 
        $set: { age: 31 },
        $push: { hobbies: "cooking" }
    }
);

// Delete Documents
db.users.deleteOne({ email: "old@example.com" });
db.users.deleteMany({ age: { $lt: 18 } });

// Aggregation Pipeline
db.orders.aggregate([
    { $match: { status: "completed" } },
    { $group: {
        _id: "$customer_id",
        total_spent: { $sum: "$amount" },
        order_count: { $sum: 1 }
    }},
    { $sort: { total_spent: -1 } },
    { $limit: 10 }
]);

// Index for Performance
db.users.createIndex({ email: 1 });
db.users.createIndex({ age: 1, city: 1 });

// ========== Redis (Key-Value Store) ==========

// Strings
SET user:1000:name "John Doe"
GET user:1000:name
INCR page_views
EXPIRE session:abc123 3600  // Expire in 1 hour

// Hashes (like objects)
HSET user:1000 name "John Doe" email "john@example.com" age 30
HGET user:1000 name
HGETALL user:1000

// Lists (ordered)
LPUSH recent_searches "laptop"
LPUSH recent_searches "phone"
LRANGE recent_searches 0 9  // Get top 10

// Sets (unique values)
SADD user:1000:interests "gaming" "reading"
SMEMBERS user:1000:interests
SISMEMBER user:1000:interests "gaming"

// Sorted Sets (with scores)
ZADD leaderboard 1000 "player1"
ZADD leaderboard 1500 "player2"
ZRANGE leaderboard 0 9 WITHSCORES  // Top 10

// Pub/Sub
PUBLISH notifications "New message received"
SUBSCRIBE notifications

// Caching Pattern
function getUser(userId) {
    // Try cache first
    let user = REDIS.GET(\`user:\${userId}\`);
    
    if (!user) {
        // Cache miss - fetch from database
        user = DATABASE.query(\`SELECT * FROM users WHERE id = ?\`, userId);
        
        // Store in cache for 1 hour
        REDIS.SETEX(\`user:\${userId}\`, 3600, JSON.stringify(user));
    }
    
    return JSON.parse(user);
}

// ========== Cassandra (Column-Family) ==========

-- Create Keyspace (like database)
CREATE KEYSPACE ecommerce 
WITH replication = {
    'class': 'SimpleStrategy',
    'replication_factor': 3
};

-- Create Table
CREATE TABLE users (
    user_id UUID PRIMARY KEY,
    email TEXT,
    name TEXT,
    created_at TIMESTAMP
);

-- Insert
INSERT INTO users (user_id, email, name, created_at)
VALUES (uuid(), 'john@example.com', 'John Doe', toTimestamp(now()));

-- Query (must include partition key)
SELECT * FROM users WHERE user_id = uuid('...');

-- Time-series data (common use case)
CREATE TABLE sensor_data (
    sensor_id UUID,
    timestamp TIMESTAMP,
    temperature DOUBLE,
    humidity DOUBLE,
    PRIMARY KEY (sensor_id, timestamp)
) WITH CLUSTERING ORDER BY (timestamp DESC);

// ========== Neo4j (Graph Database) ==========

// Create Nodes
CREATE (john:Person {name: 'John Doe', age: 30})
CREATE (jane:Person {name: 'Jane Smith', age: 28})
CREATE (company:Company {name: 'TechCorp'})

// Create Relationships
MATCH (john:Person {name: 'John Doe'})
MATCH (jane:Person {name: 'Jane Smith'})
CREATE (john)-[:FRIEND_OF]->(jane)

MATCH (john:Person {name: 'John Doe'})
MATCH (company:Company {name: 'TechCorp'})
CREATE (john)-[:WORKS_AT {since: 2020}]->(company)

// Query Relationships
MATCH (p:Person)-[:WORKS_AT]->(c:Company)
RETURN p.name, c.name

// Find Friends of Friends
MATCH (me:Person {name: 'John Doe'})-[:FRIEND_OF]->(friend)-[:FRIEND_OF]->(fof)
WHERE NOT (me)-[:FRIEND_OF]->(fof) AND me <> fof
RETURN DISTINCT fof.name

// Shortest Path
MATCH path = shortestPath(
    (start:Person {name: 'John Doe'})-[*]-(end:Person {name: 'Bob Johnson'})
)
RETURN path`,
      keyPoints: [
        "Document Store (MongoDB): Flexible schema, JSON-like documents",
        "Key-Value (Redis): Extremely fast, caching, session storage",
        "Column-Family (Cassandra): Scalable, time-series, analytics",
        "Graph (Neo4j): Relationships, social networks, recommendations",
        "Choose NoSQL for: Scale, flexibility, specific data models"
      ]
    }
  ],
  practiceProblems: [
    {
      title: "Employee Database Design",
      difficulty: "Easy",
      description: "Design schema for employees, departments with proper normalization",
      solution: "3NF schema: employees(emp_id PK, name, dept_id FK), departments(dept_id PK, dept_name)"
    },
    {
      title: "Find Second Highest Salary",
      difficulty: "Easy",
      description: "Write query to find second highest salary",
      solution: "SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees)"
    },
    {
      title: "Department with Highest Average Salary",
      difficulty: "Medium",
      description: "Find department with highest average employee salary",
      solution: "GROUP BY dept_id, AVG(salary), ORDER BY avg DESC LIMIT 1"
    },
    {
      title: "Employees Without Department",
      difficulty: "Easy",
      description: "Find all employees not assigned to any department",
      solution: "SELECT * FROM employees WHERE dept_id IS NULL or LEFT JOIN WHERE dept_id IS NULL"
    },
    {
      title: "Duplicate Email Detection",
      difficulty: "Easy",
      description: "Find all duplicate emails in users table",
      solution: "SELECT email FROM users GROUP BY email HAVING COUNT(*) > 1"
    },
    {
      title: "Running Total Query",
      difficulty: "Medium",
      description: "Calculate running total of sales by date",
      solution: "Use window function: SUM(amount) OVER (ORDER BY date ROWS UNBOUNDED PRECEDING)"
    },
    {
      title: "Employee Hierarchy Query",
      difficulty: "Medium",
      description: "Display employee manager hierarchy",
      solution: "Self JOIN or Recursive CTE to traverse manager relationships"
    },
    {
      title: "Top N Per Group",
      difficulty: "Medium",
      description: "Find top 3 highest paid employees per department",
      solution: "Use ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY salary DESC) <= 3"
    },
    {
      title: "Find Consecutive Days",
      difficulty: "Hard",
      description: "Find users who logged in on consecutive days",
      solution: "LAG() window function to compare dates, GROUP BY consecutive sequences"
    },
    {
      title: "Optimize Slow Query",
      difficulty: "Medium",
      description: "Optimize query with multiple JOINs and no indexes",
      solution: "Add indexes on JOIN columns, use EXPLAIN, avoid SELECT *, rewrite subqueries"
    },
    {
      title: "Database Transaction Design",
      difficulty: "Medium",
      description: "Design transaction for money transfer with rollback",
      solution: "BEGIN, deduct from source, add to destination, COMMIT or ROLLBACK on error"
    },
    {
      title: "Pivot Table Query",
      difficulty: "Hard",
      description: "Convert rows to columns (pivot)",
      solution: "Use CASE WHEN with GROUP BY or PIVOT clause"
    },
    {
      title: "Find Gaps in Sequence",
      difficulty: "Medium",
      description: "Find missing ID numbers in sequence",
      solution: "Self JOIN where t1.id + 1 = t2.id, find WHERE t2.id IS NULL"
    },
    {
      title: "MongoDB User Profile Schema",
      difficulty: "Easy",
      description: "Design user profile document with nested data",
      solution: "Embedded documents for address, array for hobbies, indexes on email"
    },
    {
      title: "Redis Caching Strategy",
      difficulty: "Medium",
      description: "Implement cache-aside pattern with TTL",
      solution: "Check cache first, on miss fetch DB and SET with EXPIRE, return data"
    }
  ]
};

// Placeholder content for topics not yet fully detailed
["microservices"].forEach(topicId => {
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

// ==================== OBJECT-ORIENTED DESIGN ====================
courseContent["oop-design"] = {
  overview: "Master Object-Oriented Design principles including SOLID, design patterns (Creational, Structural, Behavioral), clean code practices, and building maintainable, scalable systems. Essential for SDE interviews and real-world software engineering.",
  sections: [
    {
      title: "1. SOLID - Single Responsibility Principle (SRP)",
      content: `A class should have one, and only one, reason to change. Each class should focus on doing one thing well.\n\n**Why SRP Matters:**\n- Reduces coupling between components\n- Makes code easier to test in isolation\n- Changes in one area don't break unrelated functionality\n\n**Real-World Analogy:** A chef cooks, a waiter serves, a cashier handles payments. Each has ONE responsibility.`,
      codeExample: `// ❌ BAD: Violates SRP - class does too many things
class Employee {
    public double calculatePay() { return salary * 1.1; }
    public void saveToDatabase() { /* persistence logic */ }
    public String generateReport() { return "Report for: " + name; }
}

// ✅ GOOD: Each class has ONE responsibility
class Employee {
    private String name;
    private double salary;
    public Employee(String name, double salary) {
        this.name = name;
        this.salary = salary;
    }
    public String getName() { return name; }
    public double getSalary() { return salary; }
}

class PayCalculator {
    public double calculatePay(Employee emp) {
        return emp.getSalary() * 1.1;
    }
}

class EmployeeRepository {
    public void save(Employee emp) {
        System.out.println("Saving " + emp.getName() + " to database...");
    }
}

class ReportGenerator {
    public String generate(Employee emp) {
        return "Report for: " + emp.getName() + ", Salary: $" + emp.getSalary();
    }
}`,
      keyPoints: [
        "A class should have only ONE reason to change",
        "Separate concerns: data, business logic, persistence, presentation",
        "Smaller focused classes are easier to test and maintain",
        "Apply SRP to methods too - each method should do one thing"
      ]
    },
    {
      title: "2. SOLID - Open/Closed Principle (OCP)",
      content: `Software entities should be open for extension but closed for modification. Add new functionality without changing existing code using abstraction and polymorphism.\n\n**Real-World Analogy:** A USB port is CLOSED for modification but OPEN for extension - plug in any USB device without rewiring.`,
      codeExample: `// ❌ BAD: Must modify class for each new shape
class AreaCalculator {
    public double calculateArea(Object shape) {
        if (shape instanceof Circle) {
            Circle c = (Circle) shape;
            return Math.PI * c.radius * c.radius;
        } else if (shape instanceof Rectangle) {
            Rectangle r = (Rectangle) shape;
            return r.width * r.height;
        }
        return 0;
    }
}

// ✅ GOOD: Extend without modifying
interface Shape {
    double calculateArea();
}

class Circle implements Shape {
    double radius;
    public Circle(double radius) { this.radius = radius; }
    public double calculateArea() { return Math.PI * radius * radius; }
}

class Rectangle implements Shape {
    double width, height;
    public Rectangle(double w, double h) { this.width = w; this.height = h; }
    public double calculateArea() { return width * height; }
}

// Adding new shape - NO modification needed!
class Triangle implements Shape {
    double base, height;
    public Triangle(double b, double h) { this.base = b; this.height = h; }
    public double calculateArea() { return 0.5 * base * height; }
}

class AreaCalculator {
    public double totalArea(List<Shape> shapes) {
        return shapes.stream().mapToDouble(Shape::calculateArea).sum();
    }
}`,
      keyPoints: [
        "Open for extension, closed for modification",
        "Use interfaces and abstract classes for abstraction",
        "New features = new classes, NOT modified existing classes",
        "Polymorphism is key to achieving OCP"
      ]
    },
    {
      title: "3. SOLID - Liskov Substitution (LSP)",
      content: `Objects of a superclass should be replaceable with objects of its subclasses without breaking the application.\n\n**Classic Violation - Square/Rectangle:** A Square IS-A Rectangle mathematically, but making Square extend Rectangle violates LSP because a Square cannot independently change width/height.\n\n**Rule:** If it looks like a duck, quacks like a duck, but needs batteries - you have the wrong abstraction!`,
      codeExample: `// ❌ BAD: Violates LSP
class Rectangle {
    protected int width, height;
    public void setWidth(int w) { this.width = w; }
    public void setHeight(int h) { this.height = h; }
    public int getArea() { return width * height; }
}

class Square extends Rectangle {
    public void setWidth(int w) { this.width = w; this.height = w; }
    public void setHeight(int h) { this.width = h; this.height = h; }
}

// Breaks! rect.setWidth(5); rect.setHeight(10); getArea() expected 50, got 100!

// ✅ GOOD: Proper abstraction
interface Shape { int getArea(); }

class Rectangle implements Shape {
    private final int width, height;
    public Rectangle(int w, int h) { this.width = w; this.height = h; }
    public int getArea() { return width * height; }
}

class Square implements Shape {
    private final int side;
    public Square(int side) { this.side = side; }
    public int getArea() { return side * side; }
}`,
      keyPoints: [
        "Subtypes must be substitutable for their base types",
        "Don't override methods with unexpected behavior",
        "Prefer composition over inheritance when IS-A is unclear",
        "Use immutable objects to prevent unexpected state changes"
      ]
    },
    {
      title: "4. SOLID - Interface Segregation (ISP)",
      content: `No client should be forced to depend on methods it does not use. Instead of one large interface, create many small, specific interfaces.\n\n**Real-World Analogy:** A restaurant has separate menus for drinks, appetizers, mains, and desserts. Customers only look at what they need.`,
      codeExample: `// ❌ BAD: Fat interface
interface Worker {
    void work();
    void eat();
    void sleep();
    void writeCode();
}

class Robot implements Worker {
    public void work() { System.out.println("Assembling"); }
    public void eat() { /* Robots don't eat! */ }    // Forced 💀
    public void sleep() { /* Robots don't sleep! */ } // Forced 💀
    public void writeCode() { /* Nope */ }
}

// ✅ GOOD: Small, focused interfaces
interface Workable { void work(); }
interface Feedable { void eat(); }
interface Codeable { void writeCode(); }

class Developer implements Workable, Feedable, Codeable {
    public void work() { System.out.println("Developing"); }
    public void eat() { System.out.println("Lunch break"); }
    public void writeCode() { System.out.println("Coding"); }
}

class Robot implements Workable {
    public void work() { System.out.println("Assembling"); }
}`,
      keyPoints: [
        "Many small interfaces are better than one large interface",
        "Clients shouldn't depend on methods they don't use",
        "Each interface should represent a single capability",
        "Combine interfaces as needed for specific implementations"
      ]
    },
    {
      title: "5. SOLID - Dependency Inversion (DIP)",
      content: `High-level modules should not depend on low-level modules. Both should depend on abstractions.\n\n**Why DIP Matters:**\n- Decouples components for easier testing\n- Makes swapping implementations trivial\n- Enables Dependency Injection frameworks (Spring!)\n\n**Real-World Analogy:** A power outlet (interface) doesn't care what device you plug in. The outlet defines the standard, devices conform.`,
      codeExample: `// ❌ BAD: High-level depends on low-level
class UserService {
    private MySQLDatabase database = new MySQLDatabase(); // Tight coupling!
    public void createUser(String name) { database.save(name); }
}

// ✅ GOOD: Both depend on abstraction
interface Database {
    void save(String data);
    String findById(String id);
}

class MySQLDatabase implements Database {
    public void save(String data) { System.out.println("MySQL: " + data); }
    public String findById(String id) { return "MySQL result"; }
}

class PostgreSQLDatabase implements Database {
    public void save(String data) { System.out.println("PostgreSQL: " + data); }
    public String findById(String id) { return "PostgreSQL result"; }
}

class UserService {
    private final Database database;
    
    public UserService(Database database) { // Constructor injection
        this.database = database;
    }
    
    public void createUser(String name) { database.save(name); }
}

// Swap easily!
UserService s1 = new UserService(new MySQLDatabase());
UserService s2 = new UserService(new PostgreSQLDatabase());`,
      keyPoints: [
        "High-level modules should NOT depend on low-level modules",
        "Both should depend on abstractions (interfaces)",
        "Enables Dependency Injection (constructor, setter, interface)",
        "Foundation of frameworks like Spring IoC container"
      ]
    },
    {
      title: "6. Creational Patterns - Singleton & Factory",
      content: `**Singleton Pattern:** Ensures a class has only ONE instance with global access. Used for database connections, loggers, configuration.\n\n**Factory Pattern:** Creates objects without exposing creation logic. Client uses a common interface to get new objects.\n\n**When to Use Singleton:** Database pool, Logger, Config manager\n**When to Use Factory:** Object creation is complex, type determined at runtime`,
      codeExample: `// ===== SINGLETON (Bill Pugh - Recommended) =====
class DatabaseConnection {
    private DatabaseConnection() {}
    
    private static class Holder {
        private static final DatabaseConnection INSTANCE = new DatabaseConnection();
    }
    
    public static DatabaseConnection getInstance() {
        return Holder.INSTANCE;
    }
    
    public void query(String sql) { System.out.println("Executing: " + sql); }
}

// Enum Singleton (BEST - serialization safe)
enum Logger {
    INSTANCE;
    public void log(String msg) { System.out.println("[LOG] " + msg); }
}

// ===== FACTORY METHOD =====
interface Notification { void send(String message); }

class EmailNotification implements Notification {
    public void send(String msg) { System.out.println("📧 Email: " + msg); }
}
class SMSNotification implements Notification {
    public void send(String msg) { System.out.println("📱 SMS: " + msg); }
}
class PushNotification implements Notification {
    public void send(String msg) { System.out.println("🔔 Push: " + msg); }
}

class NotificationFactory {
    public static Notification create(String type) {
        return switch (type.toLowerCase()) {
            case "email" -> new EmailNotification();
            case "sms" -> new SMSNotification();
            case "push" -> new PushNotification();
            default -> throw new IllegalArgumentException("Unknown: " + type);
        };
    }
}

// Usage
Notification n = NotificationFactory.create("email");
n.send("Hello!"); // 📧 Email: Hello!`,
      keyPoints: [
        "Bill Pugh Singleton uses inner static class - thread-safe & lazy",
        "Enum Singleton prevents reflection & serialization attacks",
        "Factory decouples client from concrete implementations",
        "switch expressions (Java 14+) make factories cleaner",
        "Singleton can be anti-pattern if overused - consider DI"
      ]
    },
    {
      title: "7. Builder Pattern",
      content: `Separates construction of complex objects from their representation. Perfect when an object has many optional parameters (avoids telescoping constructor problem).\n\n**When to Use:**\n- Constructor has 4+ parameters\n- Many optional parameters\n- Object needs to be immutable after creation`,
      codeExample: `// ❌ BAD: Telescoping constructor
// User(name), User(name, email), User(name, email, age)... 💀

// ✅ GOOD: Builder Pattern
class User {
    private final String name, email, phone, address;
    private final int age;
    
    private User(Builder b) {
        this.name = b.name; this.email = b.email;
        this.age = b.age; this.phone = b.phone; this.address = b.address;
    }
    
    public static class Builder {
        private final String name, email; // Required
        private int age = 0;
        private String phone = "", address = "";
        
        public Builder(String name, String email) {
            this.name = name; this.email = email;
        }
        
        public Builder age(int age) { this.age = age; return this; }
        public Builder phone(String p) { this.phone = p; return this; }
        public Builder address(String a) { this.address = a; return this; }
        public User build() { return new User(this); }
    }
}

// Clean, readable usage!
User user = new User.Builder("John", "john@email.com")
    .age(28)
    .phone("+1-234-567-8900")
    .build();`,
      keyPoints: [
        "Solves telescoping constructor problem elegantly",
        "Fluent API with method chaining (return this)",
        "Created object is immutable (only getters)",
        "Used in Java: StringBuilder, Stream API, Lombok @Builder"
      ]
    },
    {
      title: "8. Strategy & Observer Patterns",
      content: `**Strategy Pattern:** Defines a family of algorithms, encapsulates each one, makes them interchangeable at runtime.\n\n**Observer Pattern:** One-to-many dependency. When subject changes state, all observers are notified automatically. Think YouTube subscriptions!\n\n**Strategy Use Case:** Payment methods, sorting algorithms, compression\n**Observer Use Case:** Event systems, notifications, UI updates`,
      codeExample: `// ===== STRATEGY PATTERN =====
interface PaymentStrategy { void pay(double amount); }

class CreditCard implements PaymentStrategy {
    public void pay(double amt) { System.out.println("💳 Card: $" + amt); }
}
class PayPal implements PaymentStrategy {
    public void pay(double amt) { System.out.println("🅿️ PayPal: $" + amt); }
}

class ShoppingCart {
    private PaymentStrategy strategy;
    public void setStrategy(PaymentStrategy s) { this.strategy = s; }
    public void checkout(double amount) { strategy.pay(amount); }
}

// Swap at runtime!
ShoppingCart cart = new ShoppingCart();
cart.setStrategy(new CreditCard());
cart.checkout(99.99); // 💳 Card: $99.99
cart.setStrategy(new PayPal());
cart.checkout(49.99); // 🅿️ PayPal: $49.99

// ===== OBSERVER PATTERN =====
interface Subscriber { void update(String channel, String video); }

class YouTubeChannel {
    private String name;
    private List<Subscriber> subs = new ArrayList<>();
    
    public YouTubeChannel(String name) { this.name = name; }
    public void subscribe(Subscriber s) { subs.add(s); }
    
    public void upload(String title) {
        System.out.println("📹 " + name + " uploaded: " + title);
        subs.forEach(s -> s.update(name, title));
    }
}

class User implements Subscriber {
    private String name;
    public User(String name) { this.name = name; }
    public void update(String ch, String vid) {
        System.out.println("🔔 " + name + ": " + ch + " uploaded '" + vid + "'");
    }
}`,
      keyPoints: [
        "Strategy: swap algorithms at runtime without changing client code",
        "Observer: publish-subscribe mechanism for event handling",
        "Strategy eliminates complex if-else/switch statements",
        "Java built-in: Comparator (Strategy), PropertyChangeListener (Observer)"
      ]
    },
    {
      title: "9. Adapter & Decorator Patterns",
      content: `**Adapter:** Converts one interface to another clients expect. Think power adapter for traveling!\n\n**Decorator:** Attaches additional responsibilities dynamically. Think adding toppings to a pizza!\n\n**Key Difference:** Adapter wraps incompatible objects, Decorator wraps compatible objects to add behavior.`,
      codeExample: `// ===== DECORATOR PATTERN =====
interface Coffee {
    double getCost();
    String getDescription();
}

class SimpleCoffee implements Coffee {
    public double getCost() { return 2.00; }
    public String getDescription() { return "Coffee"; }
}

abstract class CoffeeDecorator implements Coffee {
    protected Coffee coffee;
    public CoffeeDecorator(Coffee c) { this.coffee = c; }
}

class MilkDecorator extends CoffeeDecorator {
    public MilkDecorator(Coffee c) { super(c); }
    public double getCost() { return coffee.getCost() + 0.50; }
    public String getDescription() { return coffee.getDescription() + " + Milk"; }
}

class CaramelDecorator extends CoffeeDecorator {
    public CaramelDecorator(Coffee c) { super(c); }
    public double getCost() { return coffee.getCost() + 0.60; }
    public String getDescription() { return coffee.getDescription() + " + Caramel"; }
}

// Stack decorators!
Coffee order = new SimpleCoffee();        // $2.00
order = new MilkDecorator(order);         // $2.50
order = new CaramelDecorator(order);      // $3.10
System.out.println(order.getDescription()); // Coffee + Milk + Caramel
System.out.println("$" + order.getCost());  // $3.10`,
      keyPoints: [
        "Adapter: compatibility between incompatible interfaces",
        "Decorator: adds behavior dynamically without subclassing",
        "Java I/O uses Decorator: BufferedInputStream wraps FileInputStream",
        "Both follow the Open/Closed Principle"
      ]
    },
    {
      title: "10. Clean Code Practices",
      content: `Clean code is easy to read, understand, and maintain. Key principles:\n\n1. **Meaningful Names** - Variables/methods reveal intent\n2. **Small Functions** - Each does ONE thing well\n3. **DRY** - Don't Repeat Yourself\n4. **KISS** - Keep It Simple\n5. **YAGNI** - You Aren't Gonna Need It\n6. **Boy Scout Rule** - Leave code cleaner than you found it`,
      codeExample: `// ===== NAMING =====
// ❌ Bad
int d; String s; List<int[]> l;

// ✅ Good
int elapsedTimeInDays;
String userAccountStatus;
List<Account> flaggedAccounts;

// ===== SMALL FUNCTIONS =====
// ❌ Bad: one giant method
public void processOrder(Order order) {
    // validate + calculate + discount + payment + email + inventory (80 lines)
}

// ✅ Good: each function does ONE thing
public void processOrder(Order order) {
    validateOrder(order);
    double total = calculateTotal(order);
    total = applyDiscount(order, total);
    processPayment(order, total);
    sendConfirmation(order);
    updateInventory(order);
}

// ===== DRY =====
// ❌ Bad: duplicate validation in multiple methods
// ✅ Good: extract to reusable method
private void validateEmail(String email) {
    if (email == null || !email.contains("@"))
        throw new IllegalArgumentException("Invalid email");
}

// ===== MAGIC NUMBERS =====
// ❌ Bad
if (user.getAge() > 18) { ... }

// ✅ Good
private static final int LEGAL_AGE = 18;
if (user.getAge() > LEGAL_AGE) { ... }`,
      keyPoints: [
        "Use intention-revealing names for variables and methods",
        "Functions should do one thing and be short (< 20 lines)",
        "DRY: extract duplicate code into reusable methods",
        "Replace magic numbers with named constants",
        "Code should read like well-written prose"
      ]
    }
  ],
  practiceProblems: [
    { title: "Design a Parking Lot System", difficulty: "Medium", description: "Apply SOLID principles to design a parking lot with multiple floors, vehicle types, and payment" },
    { title: "Implement Strategy Pattern for Sorting", difficulty: "Easy", description: "Create interchangeable sorting algorithms (bubble, merge, quick) using Strategy pattern" },
    { title: "Build a Notification System", difficulty: "Medium", description: "Use Observer pattern to notify users via email, SMS, and push notifications" },
    { title: "Coffee Shop Menu (Builder + Decorator)", difficulty: "Medium", description: "Combine Builder and Decorator patterns for customizable drink orders" },
    { title: "Refactor Spaghetti Code", difficulty: "Hard", description: "Take a monolithic class violating all SOLID principles and refactor into clean code" }
  ]
};

// ==================== VERSION CONTROL & GIT ====================
courseContent["git"] = {
  overview: "Master Git version control from basics to advanced workflows. Learn branching strategies, collaborative development, conflict resolution, and best practices used by professional teams worldwide.",
  sections: [
    {
      title: "1. Introduction to Version Control & Git",
      content: `Git is the most popular distributed version control system, created by Linus Torvalds in 2005.\n\n**Why Git?**\n- Track every change with who, when, and why\n- Multiple developers work simultaneously\n- Branch safely without affecting main code\n- Complete project history on every machine\n- Revert mistakes by going back to any version\n\n**Git vs SVN:**\n| Feature | Git (Distributed) | SVN (Centralized) |\n|---------|-------------------|-------------------|\n| Speed | Very fast (local) | Slower (network) |\n| Offline | Full capability | Limited |\n| Branching | Lightweight | Heavyweight |`,
      codeExample: `# ===== INITIAL SETUP =====
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
git config --global init.defaultBranch main

# ===== CREATING A REPOSITORY =====
mkdir my-project && cd my-project
git init
# Output: Initialized empty Git repository in /my-project/.git/

# Clone existing repository
git clone https://github.com/user/repo.git

# ===== GIT WORKFLOW =====
git status                    # Check status

# Stage files (Working Dir → Staging Area)
git add index.html            # Add specific file
git add .                     # Add all files

# Commit (Staging Area → Local Repository)
git commit -m "Initial commit: add HTML and CSS files"

# View history
git log --oneline --graph --all`,
      keyPoints: [
        "Git is distributed - every clone has full history",
        "Three areas: Working Directory → Staging Area → Repository",
        "git init creates new repo, git clone copies existing one",
        "Always set user.name and user.email before first commit"
      ]
    },
    {
      title: "2. Essential Git Commands",
      content: `Core commands you'll use daily. Master these and you'll handle 90% of Git operations.\n\n**Categories:**\n- **Inspection:** status, log, diff, show, blame\n- **Modification:** add, commit, rm, mv\n- **Undo:** restore, reset, revert\n- **Remote:** push, pull, fetch`,
      codeExample: `# ===== VIEWING CHANGES =====
git diff                     # Unstaged changes
git diff --staged            # Staged changes
git show abc1234             # Details of a commit
git blame filename.java      # Who changed each line?

# ===== COMMITTING =====
git commit -am "Fix login bug"  # Stage tracked files + commit
git commit --amend -m "New msg" # Fix last commit

# ===== UNDOING CHANGES =====
git restore filename.java              # Discard working dir changes
git restore --staged filename.java     # Unstage a file

git reset --soft HEAD~1     # Undo commit, keep changes staged
git reset --mixed HEAD~1    # Undo commit, keep changes unstaged
git reset --hard HEAD~1     # Undo commit, DISCARD changes ⚠️

git revert abc1234          # Safe undo (creates new commit)

# ===== STASHING =====
git stash                   # Save work temporarily
git stash save "WIP: feature X"
git stash list              # List all stashes
git stash pop               # Apply and remove latest
git stash apply stash@{2}   # Apply specific stash

# ===== .GITIGNORE =====
# Common entries:
# *.class       - Compiled files
# target/       - Build output
# .env          - Environment variables
# node_modules/ - Dependencies
# .idea/        - IDE settings`,
      keyPoints: [
        "git diff shows unstaged changes, --staged shows staged",
        "git reset --soft/mixed/hard: 3 levels of undoing",
        "git revert is safe (new commit), git reset rewrites history",
        "git stash saves work-in-progress without committing",
        ".gitignore prevents tracking unwanted files"
      ]
    },
    {
      title: "3. Branching & Merging",
      content: `Branches are lightweight pointers to commits. They let you develop features, fix bugs, and experiment in isolation. Branching is Git's killer feature!\n\n**Why Branch?**\n- Develop features without breaking main code\n- Multiple devs work on different features simultaneously\n- Easy to experiment and discard bad ideas\n- Code review before merging`,
      codeExample: `# ===== BRANCH BASICS =====
git branch                        # List branches
git switch -c feature-login       # Create and switch
git switch main                   # Switch to main
git branch -d feature-login       # Safe delete
git branch -D feature-login       # Force delete

# ===== MERGING =====
git switch main
git merge feature-login

# Merge types:
# 1. Fast-Forward: main hasn't diverged, pointer moves
# 2. Three-Way Merge: creates merge commit
# 3. Squash Merge: combine all commits into one
git merge --squash feature-login
git commit -m "Add login feature"

# ===== MERGE CONFLICTS =====
# When same lines changed in both branches:
# <<<<<<< HEAD
# System.out.println("Hello from main");
# =======
# System.out.println("Hello from feature");
# >>>>>>> feature-login

# Steps: Edit file → Remove markers → git add → git commit

# ===== REBASING =====
git switch feature-login
git rebase main              # Replay commits on top of main
git rebase -i HEAD~3         # Interactive: squash/reword/drop

# ⚠️ NEVER rebase shared/public branches!`,
      keyPoints: [
        "Branches are cheap - create freely for features and fixes",
        "Merge feature branches INTO main, not the other way",
        "Resolve conflicts: choose code, remove markers, commit",
        "Rebase creates linear history but never rebase shared branches",
        "Squash merge combines feature commits into one clean commit"
      ]
    },
    {
      title: "4. Remote Repositories & Collaboration",
      content: `Remote repositories are hosted on GitHub/GitLab/Bitbucket, enabling team collaboration.\n\n**Key Concepts:**\n- **origin:** default remote name\n- **upstream:** original repo in forks\n- **fetch:** download without merging\n- **pull:** fetch + merge\n- **push:** upload commits`,
      codeExample: `# ===== REMOTE MANAGEMENT =====
git remote -v                     # View remotes
git remote add origin https://github.com/user/repo.git

# ===== PUSHING =====
git push origin main              # Push to remote
git push -u origin feature-login  # Push new branch (set tracking)
git push --force-with-lease origin feature  # Safe force push

# ===== PULLING =====
git pull origin main              # Fetch + merge
git pull --rebase origin main     # Fetch + rebase (cleaner)

# Fetch without merging (inspect first)
git fetch origin
git log origin/main
git merge origin/main

# ===== FORK WORKFLOW =====
# 1. Fork repo on GitHub
# 2. Clone your fork
git clone https://github.com/YOUR-USER/repo.git

# 3. Add upstream
git remote add upstream https://github.com/ORIGINAL/repo.git

# 4. Create feature branch, commit, push
git switch -c fix-bug-123
git commit -m "Fix: resolve null pointer (#123)"
git push origin fix-bug-123

# 5. Create Pull Request on GitHub

# 6. Keep fork in sync
git fetch upstream
git switch main
git merge upstream/main
git push origin main`,
      keyPoints: [
        "origin is the default remote for your repository",
        "git fetch downloads changes without merging (safe to inspect)",
        "git pull = fetch + merge (convenience command)",
        "Never force push to shared branches",
        "Pull Requests are the standard for code review"
      ]
    },
    {
      title: "5. Branching Strategies",
      content: `Branching strategies define how teams organize work. Choose based on team size and release cycle.\n\n**1. Git Flow:** feature/release/hotfix branches (complex projects)\n**2. GitHub Flow:** main + feature branches (continuous deployment)\n**3. Trunk-Based:** short-lived branches, frequent merges (CI/CD)\n\n**Naming Conventions:**\n- feature/user-authentication\n- bugfix/login-crash\n- hotfix/security-patch\n- release/v2.1.0`,
      codeExample: `# ===== GIT FLOW =====
# main → production code
# develop → integration branch

# Feature branch
git switch develop
git switch -c feature/user-auth
# ... develop ...
git switch develop
git merge --no-ff feature/user-auth

# Release branch
git switch -c release/v2.0.0
# ... test & fix ...
git switch main
git merge --no-ff release/v2.0.0
git tag -a v2.0.0 -m "Release 2.0.0"

# Hotfix (urgent)
git switch main
git switch -c hotfix/security-fix
# ... fix ...
git switch main && git merge --no-ff hotfix/security-fix
git switch develop && git merge --no-ff hotfix/security-fix

# ===== GITHUB FLOW (Simpler) =====
git switch -c feature/dashboard
# commit, push, create PR, review, merge, deploy

# ===== TAGGING =====
git tag -a v1.0.0 -m "First stable release"
git push origin --tags`,
      keyPoints: [
        "Git Flow: best for scheduled releases",
        "GitHub Flow: simple, great for continuous deployment",
        "Trunk-Based: fastest iteration, needs strong CI/CD",
        "Use --no-ff to preserve branch history",
        "Tag releases with semantic versioning (vMAJOR.MINOR.PATCH)"
      ]
    },
    {
      title: "6. Advanced Git - Cherry-Pick, Bisect & Hooks",
      content: `**Cherry-Pick:** Apply specific commits from one branch to another.\n**Bisect:** Binary search through history to find bug-introducing commit.\n**Hooks:** Scripts that run automatically at Git events (pre-commit, commit-msg).\n\n**Conventional Commits Format:** type(scope): description\n- feat, fix, docs, style, refactor, test, chore`,
      codeExample: `# ===== CHERRY-PICK =====
git cherry-pick abc1234        # Apply specific commit
git cherry-pick --no-commit abc1234  # Stage only

# ===== GIT BISECT =====
git bisect start
git bisect bad                 # Current has the bug
git bisect good v1.0.0         # This version worked
# Git checks out middle commit - test it:
git bisect good   # or   git bisect bad
# Repeat until bug commit found!
git bisect reset

# ===== GIT HOOKS =====
# .git/hooks/pre-commit
#!/bin/sh
echo "Running tests..."
./mvnw test || { echo "Tests failed!"; exit 1; }

# .git/hooks/commit-msg
#!/bin/sh
PATTERN="^(feat|fix|docs|refactor|test|chore): .{10,72}$"
if ! grep -qE "$PATTERN" "$1"; then
    echo "Bad format! Use: type: description"
    exit 1
fi

# ===== CONVENTIONAL COMMITS =====
git commit -m "feat(auth): add JWT token refresh"
git commit -m "fix(api): handle null response"
git commit -m "docs(readme): update install steps"

# ===== ALIASES =====
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.lg "log --oneline --graph --all"`,
      keyPoints: [
        "Cherry-pick applies specific commits without full merge",
        "Bisect finds bug commits via binary search (very efficient!)",
        "Hooks automate quality checks (tests, linting, messages)",
        "Conventional commits enable automated changelogs"
      ]
    }
  ],
  practiceProblems: [
    { title: "Resolve a Merge Conflict", difficulty: "Easy", description: "Create two branches modifying same file, practice conflict resolution" },
    { title: "Set Up Git Flow", difficulty: "Medium", description: "Initialize Git Flow with feature, release, and hotfix branches" },
    { title: "Find Bug with Bisect", difficulty: "Medium", description: "Use git bisect to find regression in a 50-commit history" },
    { title: "Create Pre-Commit Hook", difficulty: "Easy", description: "Write hook that runs tests and blocks commit on failure" },
    { title: "Collaborative PR Workflow", difficulty: "Medium", description: "Fork, create feature branch, submit PR with conventional commits" }
  ]
};

// ==================== SYSTEM DESIGN ====================
courseContent["system-design"] = {
  overview: "Learn to design large-scale distributed systems. Cover scalability, availability, caching, load balancing, database scaling, message queues, and common interview patterns used at top tech companies.",
  sections: [
    {
      title: "1. System Design Fundamentals",
      content: `System design defines architecture, components, and data flow to satisfy requirements at scale.\n\n**Key Characteristics:**\n- **Scalability:** Vertical (bigger server) vs Horizontal (more servers - preferred!)\n- **Availability:** 99.99% = ~52 min downtime/year\n- **Consistency:** All nodes see same data simultaneously\n- **Reliability:** System works correctly even when components fail\n\n**CAP Theorem:** In distributed systems, choose 2 of 3:\n- **C**onsistency: Every read gets latest write\n- **A**vailability: Every request gets a response\n- **P**artition Tolerance: Works despite network failures\n\nIn practice, P is required, so choose CP or AP.`,
      keyPoints: [
        "Horizontal scaling (more servers) preferred over vertical (bigger server)",
        "CAP Theorem: choose Consistency or Availability (Partition Tolerance is required)",
        "99.99% availability = ~52 minutes downtime per year",
        "Always design for failure - components WILL fail",
        "Start simple, scale when needed"
      ]
    },
    {
      title: "2. Load Balancing",
      content: `A load balancer distributes traffic across multiple servers for responsiveness, availability, and fault tolerance.\n\n**Algorithms:**\n- **Round Robin:** Sequential distribution\n- **Weighted Round Robin:** More capacity = more requests\n- **Least Connections:** Send to server with fewest active connections\n- **IP Hash:** Same client always goes to same server\n\n**Types:**\n- **L4 (Transport):** Routes by IP/port (faster)\n- **L7 (Application):** Routes by content/URL (smarter)`,
      codeExample: `# ===== NGINX LOAD BALANCER =====

# Round Robin (default)
upstream backend {
    server 192.168.1.10:8080;
    server 192.168.1.11:8080;
    server 192.168.1.12:8080;
}

# Weighted
upstream backend_weighted {
    server 192.168.1.10:8080 weight=5;  # Gets 5x traffic
    server 192.168.1.11:8080 weight=3;
    server 192.168.1.12:8080 weight=1;
}

# Least Connections
upstream backend_least {
    least_conn;
    server 192.168.1.10:8080;
    server 192.168.1.11:8080;
}

# Health checks
upstream backend_health {
    server 192.168.1.10:8080 max_fails=3 fail_timeout=30s;
    server 192.168.1.11:8080 max_fails=3 fail_timeout=30s;
    server 192.168.1.12:8080 backup;  # Failover only
}

server {
    listen 80;
    location / {
        proxy_pass http://backend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}

# Architecture:
# Clients → Load Balancer → [Server1, Server2, Server3] → Database`,
      keyPoints: [
        "Load balancers provide high availability and distribute traffic",
        "Round Robin for equal servers, Least Connections for varying loads",
        "Health checks detect and remove failed servers automatically",
        "Use L7 for content-based routing (API vs static files)"
      ]
    },
    {
      title: "3. Caching Strategies",
      content: `Caching stores frequently accessed data in fast storage (memory) to reduce latency and database load.\n\n**Cache Levels:** Client → CDN → Application (Redis) → Database\n\n**Strategies:**\n- **Cache-Aside:** Check cache → miss → read DB → update cache\n- **Write-Through:** Write to cache AND DB simultaneously\n- **Write-Behind:** Write to cache → async write to DB\n\n**Eviction Policies:**\n- **LRU** (Least Recently Used) - most common\n- **LFU** (Least Frequently Used)\n- **TTL** (Time To Live)`,
      codeExample: `// ===== CACHE-ASIDE PATTERN (Most Common) =====
class UserService {
    private RedisCache cache;
    private UserRepository db;
    
    public User getUser(String userId) {
        // 1. Check cache first
        User user = cache.get("user:" + userId);
        if (user != null) return user;  // Cache HIT!
        
        // 2. Cache MISS - read from database
        user = db.findById(userId);
        
        // 3. Store in cache (TTL: 1 hour)
        cache.set("user:" + userId, user, Duration.ofHours(1));
        return user;
    }
    
    public void updateUser(String userId, User updated) {
        db.save(updated);
        cache.delete("user:" + userId); // Invalidate cache
    }
}

// ===== LRU CACHE (Interview Classic!) =====
class LRUCache<K, V> {
    private final int capacity;
    private final Map<K, V> cache;
    
    public LRUCache(int capacity) {
        this.capacity = capacity;
        this.cache = new LinkedHashMap<>(capacity, 0.75f, true) {
            protected boolean removeEldestEntry(Map.Entry<K, V> eldest) {
                return size() > capacity;
            }
        };
    }
    
    public V get(K key) { return cache.getOrDefault(key, null); }
    public void put(K key, V value) { cache.put(key, value); }
}

// ===== CACHE PROBLEMS =====
// 1. Cache Stampede: many requests hit DB on expiry
//    Solution: mutex lock - only one fetches from DB
// 2. Cache Penetration: queries for non-existent data
//    Solution: cache null results with short TTL`,
      keyPoints: [
        "Cache-Aside is the most common pattern",
        "LRU is the most widely used eviction policy",
        "Cache stampede: use locks to prevent thundering herd",
        "Set appropriate TTL - balance freshness vs hit rate"
      ]
    },
    {
      title: "4. Database Scaling - Sharding & Replication",
      content: `**Replication:** Copy data across servers\n- Master-Slave: one write node, multiple read replicas\n- Use for read-heavy workloads (90% reads)\n\n**Sharding:** Split data across databases\n- Different rows on different servers\n- Use for write-heavy or very large datasets\n\n**Sharding Strategies:**\n1. Range-Based: Users A-M on Shard 1, N-Z on Shard 2\n2. Hash-Based: hash(userId) % numShards\n3. Consistent Hashing: minimizes data movement when adding nodes`,
      codeExample: `// ===== REPLICATION ARCHITECTURE =====
// Master (writes) → Slave1 (reads), Slave2 (reads)

class DatabaseRouter {
    private DataSource master;
    private List<DataSource> slaves;
    private int idx = 0;
    
    public Connection getReadConnection() {
        idx = (idx + 1) % slaves.size();
        return slaves.get(idx).getConnection();
    }
    
    public Connection getWriteConnection() {
        return master.getConnection();
    }
}

// ===== HASH-BASED SHARDING =====
class ShardRouter {
    private static final int NUM_SHARDS = 4;
    
    public int getShardId(String userId) {
        return Math.abs(userId.hashCode()) % NUM_SHARDS;
    }
    
    public User getUser(String userId) {
        DataSource shard = shards.get(getShardId(userId));
        return queryFromShard(shard, userId);
    }
}

// ===== CONSISTENT HASHING =====
// Solves resharding problem - only ~1/N keys remapped
class ConsistentHashRing {
    private TreeMap<Integer, String> ring = new TreeMap<>();
    private int virtualNodes = 150;
    
    public void addNode(String node) {
        for (int i = 0; i < virtualNodes; i++)
            ring.put(hash(node + ":" + i), node);
    }
    
    public String getNode(String key) {
        Map.Entry<Integer, String> entry = ring.ceilingEntry(hash(key));
        return entry != null ? entry.getValue() : ring.firstEntry().getValue();
    }
}`,
      keyPoints: [
        "Replication: read scaling and fault tolerance",
        "Sharding: write scaling and storage capacity",
        "Consistent hashing minimizes data movement when adding nodes",
        "Replication lag means replicas may serve slightly stale data"
      ]
    },
    {
      title: "5. Message Queues & Async Processing",
      content: `Message queues enable asynchronous communication between services. Producer sends messages, consumers process independently.\n\n**Popular Options:**\n- **RabbitMQ:** Traditional broker, task queues\n- **Apache Kafka:** High-throughput event streaming\n- **AWS SQS:** Managed queue service\n\n**Use Cases:** Email sending, order processing, log aggregation, event-driven microservices`,
      codeExample: `// Architecture:
// Producer (Order) → Queue (Kafka/RabbitMQ) → Consumer (Email)

// ===== SPRING BOOT + RABBITMQ =====
@Service
class OrderService {
    @Autowired private RabbitTemplate rabbit;
    
    public void placeOrder(Order order) {
        orderRepository.save(order);
        // Send async - response immediate!
        rabbit.convertAndSend("order-exchange", "order.created",
            new OrderEvent(order.getId(), order.getUserEmail()));
    }
}

@Component
class EmailConsumer {
    @RabbitListener(queues = "email-queue")
    public void handle(OrderEvent event) {
        emailService.sendConfirmation(event.getUserEmail(), event.getOrderId());
    }
}

// ===== KAFKA =====
@Service
class EventPublisher {
    @Autowired private KafkaTemplate<String, String> kafka;
    
    public void publish(String userId, String action) {
        kafka.send("user-actions", userId, 
            "{\\"userId\\":\\""+userId+"\\",\\"action\\":\\""+action+"\\"}");
    }
}

@Component
class AnalyticsConsumer {
    @KafkaListener(topics = "user-actions", groupId = "analytics")
    public void consume(String message) {
        // Process for analytics
    }
}

// RabbitMQ: simple queues, task distribution
// Kafka: high-throughput streaming, event replay, log aggregation`,
      keyPoints: [
        "Message queues decouple producers from consumers",
        "Enables async processing - respond fast, process later",
        "Kafka for high-throughput streaming, RabbitMQ for task queues",
        "Dead Letter Queue handles failed message processing"
      ]
    },
    {
      title: "6. API Design & Rate Limiting",
      content: `RESTful APIs use HTTP methods and status codes following intuitive conventions.\n\n**REST Principles:**\n1. Stateless: each request is self-contained\n2. Resource-Based: URLs = nouns, not verbs\n3. HTTP Methods: GET, POST, PUT, PATCH, DELETE\n4. Status Codes: 200, 201, 400, 404, 429, 500\n\n**Rate Limiting Algorithms:**\n- Token Bucket (most common)\n- Sliding Window\n- Fixed Window`,
      codeExample: `// ===== REST API DESIGN =====
// ❌ Bad                    ✅ Good
// GET /getUsers             GET /api/v1/users
// POST /createUser          POST /api/v1/users
// POST /deleteUser          DELETE /api/v1/users/123

// Filtering, sorting, pagination
// GET /api/v1/users?role=admin&sort=name&page=2&limit=20

@RestController
@RequestMapping("/api/v1/users")
class UserController {
    @GetMapping
    public Page<User> list(@RequestParam(defaultValue = "0") int page,
                           @RequestParam(defaultValue = "20") int size) {
        return userService.findAll(PageRequest.of(page, size));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<User> get(@PathVariable Long id) {
        return userService.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping
    public ResponseEntity<User> create(@Valid @RequestBody CreateUserRequest req) {
        User user = userService.create(req);
        return ResponseEntity.created(URI.create("/api/v1/users/" + user.getId())).body(user);
    }
}

// ===== TOKEN BUCKET RATE LIMITER =====
class TokenBucketRateLimiter {
    private final int maxTokens;
    private final int refillRate;
    private double tokens;
    private long lastRefill;
    
    public synchronized boolean allowRequest() {
        refill();
        if (tokens >= 1) { tokens--; return true; }
        return false; // HTTP 429 Too Many Requests
    }
    
    private void refill() {
        long now = System.nanoTime();
        tokens = Math.min(maxTokens, tokens + (now - lastRefill) / 1e9 * refillRate);
        lastRefill = now;
    }
}`,
      keyPoints: [
        "Use nouns for URLs, HTTP methods for actions",
        "Version your APIs (/api/v1/) for backward compatibility",
        "Token Bucket is the most common rate limiting algorithm",
        "Always paginate list endpoints"
      ]
    },
    {
      title: "7. Common System Design Interview Problems",
      content: `**Interview Approach (35 min):**\n1. Clarify Requirements (2 min)\n2. Estimate Scale (3 min): QPS, storage, bandwidth\n3. High-Level Design (10 min): architecture diagram\n4. Deep Dive (15 min): critical components\n5. Wrap Up (5 min): bottlenecks, trade-offs\n\n**Back-of-Envelope Numbers:**\n- 2^10 = 1K, 2^20 = 1M, 2^30 = 1B, 2^40 = 1T\n- RAM: 100ns, SSD: 150μs, HDD: 10ms, Network: 500ms\n- 100M DAU ÷ 86400 ≈ 1200 QPS, Peak ≈ 2400 QPS`,
      codeExample: `// ===== URL SHORTENER (like bit.ly) =====
// Requirements: 100M URLs/month, Read:Write = 100:1
// Architecture: Client → LB → API → Cache(Redis) + DB(MySQL)

class URLShortener {
    private static final String BASE62 = 
        "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    
    public String shorten(String longUrl) {
        long id = idGenerator.getNextId();
        String code = base62Encode(id);
        db.save(code, longUrl);
        cache.set(code, longUrl);
        return "https://short.url/" + code;
    }
    
    public String resolve(String code) {
        String url = cache.get(code);
        if (url == null) {
            url = db.findByCode(code);
            cache.set(code, url);
        }
        return url; // HTTP 301 redirect
    }
    
    private String base62Encode(long num) {
        StringBuilder sb = new StringBuilder();
        while (num > 0) {
            sb.append(BASE62.charAt((int)(num % 62)));
            num /= 62;
        }
        return sb.reverse().toString();
    }
}

// ===== COMMON DESIGN PROBLEMS =====
// 1. URL Shortener: Base62 + DB + Cache
// 2. Twitter Feed: Fan-out on write + Timeline cache
// 3. Chat System: WebSocket + Message Queue + NoSQL
// 4. Rate Limiter: Token Bucket + Redis
// 5. Search Autocomplete: Trie + Top-K + Cache
// 6. File Storage: Chunking + Dedup + CDN
// 7. Video Streaming: Transcoding + CDN + Adaptive bitrate
// 8. E-commerce: Microservices + Events + CQRS
// 9. Notification: Queue + Priority + Multi-channel
// 10. Social Graph: Graph DB + Fan-out + Cache`,
      keyPoints: [
        "Start with requirements and scale estimation",
        "Read-heavy: add caching and read replicas",
        "Write-heavy: use message queues and sharding",
        "Know latency numbers and back-of-envelope math",
        "Design for 80/20 rule: optimize the critical path first"
      ]
    }
  ],
  practiceProblems: [
    { title: "Design a URL Shortener", difficulty: "Medium", description: "Design bit.ly handling 100M URLs/month with caching and analytics" },
    { title: "Design a Chat Application", difficulty: "Hard", description: "Design WhatsApp-like system with 1-on-1 and group chats" },
    { title: "Design a News Feed", difficulty: "Hard", description: "Design Twitter/Facebook feed with real-time updates" },
    { title: "Design a Rate Limiter", difficulty: "Medium", description: "Design distributed rate limiter handling 10K req/sec" },
    { title: "Design a Key-Value Store", difficulty: "Hard", description: "Design DynamoDB-like store with replication and partitioning" },
    { title: "Design Autocomplete", difficulty: "Medium", description: "Design search typeahead system handling millions of queries" }
  ]
};

// ==================== SECURITY BEST PRACTICES ====================
courseContent["security"] = {
  overview: "Learn essential security practices for Java applications. Cover OWASP Top 10, SQL injection prevention, authentication & authorization, encryption, XSS/CSRF protection, and secure coding checklists.",
  sections: [
    {
      title: "1. OWASP Top 10 Overview",
      content: `OWASP maintains the 10 most critical web application security risks.\n\n**OWASP Top 10 (2021):**\n1. **Broken Access Control** - Users act beyond permissions\n2. **Cryptographic Failures** - Weak/missing encryption\n3. **Injection** - SQL, NoSQL, LDAP injection\n4. **Insecure Design** - Missing security architecture\n5. **Security Misconfiguration** - Default configs, open storage\n6. **Vulnerable Components** - Outdated libraries with CVEs\n7. **Auth Failures** - Broken authentication/sessions\n8. **Data Integrity Failures** - Insecure deserialization\n9. **Logging Failures** - Insufficient monitoring\n10. **SSRF** - Server-Side Request Forgery`,
      keyPoints: [
        "Broken Access Control is #1 risk - always enforce authorization",
        "Never store sensitive data in plain text",
        "Injection prevented with parameterized queries",
        "Keep dependencies updated to patch CVEs",
        "Log security events but never log passwords or tokens"
      ]
    },
    {
      title: "2. SQL Injection Prevention",
      content: `SQL Injection occurs when attackers insert malicious SQL into input fields, manipulating queries.\n\n**Attack Example:** Username: admin' OR '1'='1 bypasses authentication!\n\n**Prevention:**\n1. Parameterized Queries (PreparedStatement) - #1 defense\n2. ORM Frameworks (Hibernate/JPA)\n3. Input Validation (whitelist characters)\n4. Least Privilege (minimal DB permissions)\n5. WAF (Web Application Firewall)`,
      codeExample: `// ❌ VULNERABLE: String concatenation
String query = "SELECT * FROM users WHERE username = '" + 
    username + "' AND password = '" + password + "'";
// Input: admin' OR '1'='1 → Returns ALL users! 💀

// ✅ SAFE: PreparedStatement
String sql = "SELECT * FROM users WHERE username = ? AND password = ?";
PreparedStatement stmt = conn.prepareStatement(sql);
stmt.setString(1, username);
stmt.setString(2, hashedPassword);
ResultSet rs = stmt.executeQuery();

// ✅ SAFE: JPA Named Parameters
@Query("SELECT u FROM User u WHERE u.username = :username")
User findUser(@Param("username") String username);

// ✅ SAFE: Spring Data JPA
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUsername(String username);
    // Creates safe parameterized queries automatically!
}

// ✅ Input Validation
public boolean isValidUsername(String input) {
    return input != null && input.matches("^[a-zA-Z0-9_]{3,20}$");
}`,
      keyPoints: [
        "NEVER concatenate user input into SQL queries",
        "Always use PreparedStatement or ORM parameterized queries",
        "Validate and sanitize ALL input on the server side",
        "Use DB users with least privilege (no DROP access)",
        "Spring Data JPA creates safe queries automatically"
      ]
    },
    {
      title: "3. Authentication - Password Hashing & JWT",
      content: `Never store passwords in plain text! Use strong hashing with salt.\n\n**Password Rules:**\n1. Use BCrypt, SCrypt, or Argon2 (NOT MD5/SHA-256 alone)\n2. BCrypt includes salt automatically\n3. Use cost factor 10-12\n\n**JWT (JSON Web Token):** Header.Payload.Signature\n- Enables stateless API authentication\n- Set short expiry (15 min access, days for refresh)`,
      codeExample: `// ===== BCRYPT PASSWORD HASHING =====
BCryptPasswordEncoder encoder = new BCryptPasswordEncoder(12);

// Registration
String hashed = encoder.encode(rawPassword);
// $2a$12$LJ3m4ys...KjS/q5FU (60 chars with salt)

// Login verification
boolean matches = encoder.matches(rawPassword, hashed); // true/false

// ❌ NEVER DO THIS
MessageDigest.getInstance("MD5").digest(password.getBytes()); // BROKEN! 💀

// ===== JWT =====
class JwtService {
    private final Key SECRET = Keys.secretKeyFor(SignatureAlgorithm.HS256);
    
    public String generateToken(User user) {
        return Jwts.builder()
            .setSubject(user.getUsername())
            .claim("role", user.getRole())
            .setIssuedAt(new Date())
            .setExpiration(new Date(System.currentTimeMillis() + 86400000))
            .signWith(SECRET)
            .compact();
    }
    
    public Claims validateToken(String token) {
        return Jwts.parserBuilder()
            .setSigningKey(SECRET).build()
            .parseClaimsJws(token).getBody();
    }
}

// JWT Filter for Spring Security
class JwtFilter extends OncePerRequestFilter {
    protected void doFilterInternal(HttpServletRequest req, 
            HttpServletResponse res, FilterChain chain) {
        String header = req.getHeader("Authorization");
        if (header != null && header.startsWith("Bearer ")) {
            String token = header.substring(7);
            Claims claims = jwtService.validateToken(token);
            // Set Spring Security authentication context
        }
        chain.doFilter(req, res);
    }
}`,
      keyPoints: [
        "BCrypt is the standard for password hashing (includes salt)",
        "Cost factor 10-12 recommended for BCrypt",
        "JWT enables stateless authentication - no session storage",
        "Set token expiration (15 min access, days for refresh)",
        "Store JWT secret in environment variables, not code"
      ]
    },
    {
      title: "4. Authorization - RBAC & Spring Security",
      content: `Authorization determines WHAT an authenticated user can do.\n\n**RBAC Model:** Users → Roles → Permissions\n- User "John" → ADMIN → READ, WRITE, DELETE\n- User "Jane" → USER → READ only\n\n**Authentication vs Authorization:**\n- AuthN: Are you who you claim? (login)\n- AuthZ: Are you allowed to do this? (permissions)`,
      codeExample: `// ===== SPRING SECURITY CONFIG =====
@Configuration
@EnableWebSecurity
@EnableMethodSecurity
class SecurityConfig {
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable())
            .sessionManagement(s -> s.sessionCreationPolicy(STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/auth/**").permitAll()
                .requestMatchers("/api/admin/**").hasRole("ADMIN")
                .requestMatchers("/api/users/**").hasAnyRole("ADMIN", "USER")
                .anyRequest().authenticated()
            )
            .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);
        return http.build();
    }
}

// ===== METHOD-LEVEL SECURITY =====
@RestController
@RequestMapping("/api/users")
class UserController {
    
    @GetMapping("/profile")
    @PreAuthorize("isAuthenticated()")
    public User getProfile(Authentication auth) {
        return userService.findByUsername(auth.getName());
    }
    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public void deleteUser(@PathVariable Long id) {
        userService.delete(id);
    }
    
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or #id == authentication.principal.id")
    public User updateUser(@PathVariable Long id, @RequestBody UpdateRequest req) {
        return userService.update(id, req);
    }
}`,
      keyPoints: [
        "RBAC: Users → Roles → Permissions (hierarchical)",
        "@PreAuthorize enables method-level security",
        "Always validate authorization on SERVER side",
        "Use principle of least privilege"
      ]
    },
    {
      title: "5. XSS & CSRF Prevention",
      content: `**XSS (Cross-Site Scripting):** Attacker injects malicious JavaScript into pages viewed by other users.\n- Stored XSS: script saved in database\n- Reflected XSS: script in URL reflected back\n\n**CSRF (Cross-Site Request Forgery):** Tricks logged-in user into making unintended requests. Browser sends cookies automatically!\n\n**Prevention:**\n- XSS: Escape output, Content Security Policy, sanitize input\n- CSRF: CSRF tokens, SameSite cookies, JWT for APIs`,
      codeExample: `// ===== XSS PREVENTION =====
// ❌ VULNERABLE
out.println("<div>" + userComment + "</div>"); // Script executes! 💀

// ✅ Escape HTML
String safe = StringEscapeUtils.escapeHtml4(userComment);
out.println("<div>" + safe + "</div>");

// ✅ Content Security Policy
http.headers(h -> h.contentSecurityPolicy(csp -> 
    csp.policyDirectives("default-src 'self'; script-src 'self'")));

// ✅ HTML Sanitizer (OWASP)
PolicyFactory policy = new HtmlPolicyBuilder()
    .allowElements("b", "i", "em", "strong", "p")
    .toFactory();
String clean = policy.sanitize(userInput);

// ===== CSRF PREVENTION =====
// For traditional forms: use CSRF tokens
http.csrf(csrf -> csrf
    .csrfTokenRepository(CookieCsrfTokenRepository.withHttpOnlyFalse()));

// For REST APIs: disable CSRF (stateless) + use JWT
http.csrf(c -> c.disable());

// ✅ SameSite cookies prevent CSRF
// Set-Cookie: session=abc; SameSite=Strict; Secure; HttpOnly`,
      keyPoints: [
        "XSS: always escape user input before rendering",
        "CSP headers prevent inline script execution",
        "CSRF: use tokens for forms, SameSite cookies for APIs",
        "HttpOnly cookies prevent JS from accessing sessions",
        "REST APIs: disable CSRF, use JWT + CORS instead"
      ]
    },
    {
      title: "6. Encryption & Data Protection",
      content: `**Types:**\n1. **Symmetric (AES):** Same key encrypt/decrypt - fast, data at rest\n2. **Asymmetric (RSA):** Public/private keys - key exchange, signatures\n3. **Hashing (SHA-256, BCrypt):** One-way, passwords & integrity\n\n**Data Protection:**\n- In Transit: TLS/HTTPS\n- At Rest: AES encryption\n- In Use: secure memory, don't log sensitive data`,
      codeExample: `// ===== AES-256-GCM ENCRYPTION =====
class AESEncryption {
    public static byte[] encrypt(String plaintext, SecretKey key) throws Exception {
        Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
        byte[] iv = new byte[12];
        new SecureRandom().nextBytes(iv);
        cipher.init(Cipher.ENCRYPT_MODE, key, new GCMParameterSpec(128, iv));
        byte[] ct = cipher.doFinal(plaintext.getBytes());
        // Prepend IV to ciphertext
        byte[] result = new byte[iv.length + ct.length];
        System.arraycopy(iv, 0, result, 0, iv.length);
        System.arraycopy(ct, 0, result, iv.length, ct.length);
        return result;
    }
}

// ===== SECURE CODING PRACTICES =====
// ❌ logger.info("password=" + password);  // Never log secrets!
// ✅ logger.info("Login attempt: user={}", username);

// ❌ String dbPass = "SuperSecret123";     // Never hardcode!
// ✅ String dbPass = System.getenv("DB_PASSWORD");

// ❌ Random random = new Random();         // Predictable!
// ✅ SecureRandom secure = new SecureRandom();

// ❌ provided.equals(expected);            // Timing attack!
// ✅ MessageDigest.isEqual(a.getBytes(), b.getBytes());

// Force HTTPS
http.requiresChannel(ch -> ch.anyRequest().requiresSecure());`,
      keyPoints: [
        "Use AES-256-GCM for symmetric encryption",
        "Never hardcode secrets - use environment variables",
        "Use SecureRandom, not Random, for crypto operations",
        "Always use HTTPS - never send sensitive data over HTTP",
        "Constant-time comparison prevents timing attacks"
      ]
    },
    {
      title: "7. Security Checklist & Best Practices",
      content: `Comprehensive security measures every Java application should implement.\n\n**✅ DO:**\n- Use PreparedStatement (prevent SQLi)\n- Use BCrypt for passwords (cost 12)\n- Use JWT with short expiry\n- Use HTTPS everywhere (HSTS)\n- Validate ALL input (@Valid, @Pattern)\n- Escape ALL output\n- Set secure headers (CSP, X-Frame-Options)\n- Whitelist CORS origins (not *)\n- Scan dependencies for CVEs\n- Log security events\n\n**❌ DON'T:**\n- Hardcode secrets\n- Trust client-side validation alone\n- Use MD5 or SHA-1 for passwords\n- Disable HTTPS in production`,
      codeExample: `// ===== INPUT VALIDATION =====
class CreateUserRequest {
    @NotBlank @Size(min = 3, max = 50)
    @Pattern(regexp = "^[a-zA-Z0-9_]+$")
    private String username;
    
    @NotBlank @Email
    private String email;
    
    @Size(min = 8, max = 100)
    @Pattern(regexp = "^(?=.*[A-Z])(?=.*[a-z])(?=.*\\\\d)(?=.*[@$!%*?&]).*$")
    private String password;
}

// ===== SECURITY HEADERS =====
http.headers(h -> h
    .frameOptions(f -> f.deny())                    // Prevent clickjacking
    .contentTypeOptions(c -> {})                    // Prevent MIME sniffing
    .httpStrictTransportSecurity(hsts -> hsts       // Force HTTPS
        .includeSubDomains(true).maxAgeInSeconds(31536000))
    .contentSecurityPolicy(csp -> csp               // XSS protection
        .policyDirectives("default-src 'self'"))
);

// ===== CORS =====
CorsConfiguration config = new CorsConfiguration();
config.setAllowedOrigins(List.of("https://myapp.com")); // NOT "*"
config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE"));
config.setAllowCredentials(true);

// ===== SECURITY AUDIT LOGGING =====
@Aspect @Component
class SecurityAudit {
    @AfterThrowing(pointcut = "@annotation(PreAuthorize)", throwing = "ex")
    public void logDenied(JoinPoint jp, AccessDeniedException ex) {
        audit.warn("ACCESS_DENIED | user={} | method={}",
            SecurityContextHolder.getContext().getAuthentication().getName(),
            jp.getSignature().getName());
    }
}`,
      keyPoints: [
        "Validate input with Bean Validation (@NotBlank, @Pattern)",
        "Set security headers: HSTS, CSP, X-Frame-Options",
        "Whitelist CORS origins - never use * in production",
        "Scan dependencies regularly for CVEs",
        "Audit log all security events"
      ]
    }
  ],
  practiceProblems: [
    { title: "Fix SQL Injection Vulnerabilities", difficulty: "Easy", description: "Review code and fix all SQLi vulnerabilities with PreparedStatement" },
    { title: "Implement JWT Authentication", difficulty: "Medium", description: "Build JWT auth with login, token generation, validation, and refresh" },
    { title: "Secure a REST API", difficulty: "Medium", description: "Apply RBAC, rate limiting, CORS, validation, and security headers" },
    { title: "XSS Prevention Audit", difficulty: "Easy", description: "Find and fix XSS in a web app with user-generated content" },
    { title: "Design Secure Login System", difficulty: "Hard", description: "BCrypt, account lockout, MFA, session management, and audit logging" },
    { title: "Encrypt Sensitive Data", difficulty: "Medium", description: "Implement AES-256-GCM for sensitive DB fields like SSN and credit cards" }
  ]
};

// Merge extended Core Java sections into core-java content
if (courseContent["core-java"]) {
  courseContent["core-java"].sections = [
    ...courseContent["core-java"].sections,
    ...coreJavaExtendedSections,
    ...coreJavaAdvancedSections
  ];
}

// Add advanced DSA sections
if (courseContent["dsa"]) {
  courseContent["dsa"].sections = [
    ...courseContent["dsa"].sections,
    ...arrayPatternsSections,
    ...dsaAdvancedSections
  ];
  // Add more practice problems
  courseContent["dsa"].practiceProblems = [
    ...(courseContent["dsa"].practiceProblems || []),
    { title: "Implement Trie with Autocomplete", difficulty: "Medium", description: "Build a Trie that supports insert, search, startsWith, and returns top-k suggestions for a prefix" },
    { title: "Range Sum Query - Mutable", difficulty: "Hard", description: "Use Segment Tree or BIT for range sum queries with point updates" },
    { title: "Sliding Window Maximum", difficulty: "Hard", description: "Find maximum in every window of size k using monotonic deque in O(n)" },
    { title: "Largest Rectangle in Histogram", difficulty: "Hard", description: "Find largest rectangular area using monotonic stack in O(n)" },
    { title: "Merge Intervals", difficulty: "Medium", description: "Merge all overlapping intervals and return non-overlapping intervals" },
    { title: "Meeting Rooms II", difficulty: "Medium", description: "Find minimum number of conference rooms needed for given meeting intervals" },
    { title: "KMP Pattern Matching", difficulty: "Hard", description: "Implement KMP algorithm with failure function for O(n+m) string matching" },
    { title: "Minimum Window Substring", difficulty: "Hard", description: "Find shortest substring containing all characters of target string" }
  ];
}

// Add advanced Database sections
if (courseContent["database"]) {
  courseContent["database"].sections = [
    ...courseContent["database"].sections,
    ...databaseAdvancedSections
  ];
  courseContent["database"].practiceProblems = [
    ...(courseContent["database"].practiceProblems || []),
    { title: "Write Window Function Queries", difficulty: "Medium", description: "Use ROW_NUMBER, RANK, LAG/LEAD for analytics reporting" },
    { title: "Design Multi-Tenant Database", difficulty: "Hard", description: "Implement row-level security for tenant isolation in shared database" },
    { title: "Optimize Slow Queries", difficulty: "Medium", description: "Use EXPLAIN ANALYZE to identify and fix performance bottlenecks" },
    { title: "Recursive CTE for Org Chart", difficulty: "Medium", description: "Build organization hierarchy tree using recursive CTE" }
  ];
}

// Add Multithreading content
courseContent["multithreading"] = multithreadingContent;

// Add Microservices content
courseContent["microservices"] = microservicesContent;

// Add AI/ML with Java content
courseContent["ai-ml-java"] = {
  overview: "Master AI and Machine Learning with Java — from Spring AI and LangChain4j for LLM integration to DJL for deep learning inference. Build production-ready AI-powered applications using the Java ecosystem.",
  sections: aiMlJavaSections,
  practiceProblems: [
    { title: "Build an AI Chatbot with Spring AI", difficulty: "Medium", description: "Create a REST API that uses Spring AI ChatClient with streaming responses and conversation memory" },
    { title: "Implement RAG Pipeline", difficulty: "Hard", description: "Build a document Q&A system using LangChain4j with vector store, document ingestion, and semantic search" },
    { title: "Image Classification API", difficulty: "Medium", description: "Create a Spring Boot endpoint that classifies uploaded images using DJL and a pre-trained ResNet model" },
    { title: "AI Code Review Tool", difficulty: "Hard", description: "Build a service that reviews Java code using structured output parsing to return quality scores and suggestions" },
    { title: "Semantic Router for AI Queries", difficulty: "Hard", description: "Implement a semantic routing system that directs queries to specialized AI models based on intent" }
  ]
};

courseContent["core-cs"] = coreCsSubjectsContent;
