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
    overview: "Master the complete Java programming language from ground up. This comprehensive guide covers everything from basic syntax to advanced concepts with detailed examples, outputs, and real-world use cases. Perfect for beginners and interview preparation.",
    sections: [
      {
        title: "1. Introduction to Java",
        image: javaFundamentals,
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