import { ContentSection } from "./courseContent";

export const coreJavaAdvancedSections: ContentSection[] = [
  {
    title: "Java Records (Java 14+)",
    content: `**What are Records?**
Records are a special kind of class introduced in Java 14 that provide a concise way to create immutable data carriers. They automatically generate constructor, getters, equals(), hashCode(), and toString().

**Why Use Records?**
- Reduce boilerplate code for data classes
- Immutable by design (all fields are final)
- Automatic equals/hashCode based on all fields
- Perfect for DTOs, API responses, and value objects

**Rules:**
- Cannot extend other classes (implicitly extends Record)
- All fields are private final (declared in header)
- Can implement interfaces
- Can have static fields, methods, and custom constructors
- Cannot have instance fields beyond those in header

**When NOT to Use:**
- When you need mutable fields
- When you need inheritance
- When you need complex equals/hashCode logic`,
    codeExample: `// Basic Record
record Point(int x, int y) {}

// Record with custom methods
record Employee(String name, double salary, String department) {
    // Compact constructor (validation)
    Employee {
        if (salary < 0) throw new IllegalArgumentException("Salary cannot be negative");
        name = name.trim(); // Can modify parameters
    }
    
    // Custom method
    double annualSalary() {
        return salary * 12;
    }
    
    // Static factory method
    static Employee intern(String name) {
        return new Employee(name, 25000, "Internship");
    }
}

// Record implementing interface
interface Printable {
    String format();
}

record Product(String name, double price) implements Printable {
    @Override
    public String format() {
        return String.format("%s: $%.2f", name, price);
    }
}

// Record with generic type
record Pair<A, B>(A first, B second) {}

// Usage
public class RecordDemo {
    public static void main(String[] args) {
        Employee emp = new Employee("Alice", 85000, "Engineering");
        System.out.println(emp);           // Employee[name=Alice, salary=85000.0, department=Engineering]
        System.out.println(emp.name());    // Alice (getter - no "get" prefix!)
        System.out.println(emp.annualSalary()); // 1020000.0
        
        // Automatic equals based on all fields
        Employee emp2 = new Employee("Alice", 85000, "Engineering");
        System.out.println(emp.equals(emp2)); // true
        
        // Pattern matching with records (Java 21+)
        Pair<String, Integer> pair = new Pair<>("hello", 42);
        if (pair instanceof Pair<String, Integer>(String s, Integer n)) {
            System.out.println(s + " -> " + n); // hello -> 42
        }
    }
}`,
    keyPoints: [
      "Records auto-generate constructor, getters, equals(), hashCode(), toString()",
      "All fields are implicitly private final (immutable)",
      "Compact constructor allows validation without repeating field assignments",
      "Getters use field name directly: name() not getName()",
      "Records can have custom methods, static fields, and implement interfaces",
      "Perfect for DTOs, Value Objects, and API response models"
    ]
  },
  {
    title: "Sealed Classes (Java 17+)",
    content: `**What are Sealed Classes?**
Sealed classes restrict which classes can extend them. You explicitly declare allowed subclasses using the 'permits' clause.

**Why Use Sealed Classes?**
- Controlled inheritance hierarchy
- Enable exhaustive pattern matching in switch
- Better domain modeling (e.g., Shape can only be Circle, Rectangle, Triangle)
- Compile-time safety for type hierarchies

**Rules for Permitted Subclasses:**
- Must be in same module (or same package if unnamed module)
- Must directly extend the sealed class
- Must be declared as: final, sealed, or non-sealed

**Real-World Uses:**
- Domain modeling (Payment types, Shape types)
- State machines (Order states)
- Expression trees (AST nodes)
- Result types (Success/Failure)`,
    codeExample: `// Sealed interface - only these can implement
sealed interface Shape permits Circle, Rectangle, Triangle {
    double area();
}

// final - cannot be extended further
record Circle(double radius) implements Shape {
    public double area() { return Math.PI * radius * radius; }
}

// final - cannot be extended further
record Rectangle(double width, double height) implements Shape {
    public double area() { return width * height; }
}

// non-sealed - can be extended by anyone
non-sealed class Triangle implements Shape {
    double base, height;
    Triangle(double base, double height) {
        this.base = base;
        this.height = height;
    }
    public double area() { return 0.5 * base * height; }
}

// Sealed class for domain modeling
sealed abstract class PaymentMethod permits CreditCard, UPI, BankTransfer {
    abstract String process(double amount);
}

final class CreditCard extends PaymentMethod {
    String cardNumber;
    CreditCard(String cardNumber) { this.cardNumber = cardNumber; }
    String process(double amount) { return "Charged " + amount + " to card " + cardNumber; }
}

final class UPI extends PaymentMethod {
    String upiId;
    UPI(String upiId) { this.upiId = upiId; }
    String process(double amount) { return "Sent " + amount + " via UPI " + upiId; }
}

final class BankTransfer extends PaymentMethod {
    String accountNo;
    BankTransfer(String accountNo) { this.accountNo = accountNo; }
    String process(double amount) { return "Transferred " + amount + " to " + accountNo; }
}

// Exhaustive switch with sealed types (Java 21+)
static String describe(Shape shape) {
    return switch (shape) {
        case Circle c -> "Circle with radius " + c.radius();
        case Rectangle r -> "Rectangle " + r.width() + "x" + r.height();
        case Triangle t -> "Triangle with area " + t.area();
        // No default needed - compiler knows all subtypes!
    };
}`,
    keyPoints: [
      "sealed keyword restricts which classes can extend/implement",
      "permits clause lists all allowed subclasses explicitly",
      "Subclasses must be: final, sealed, or non-sealed",
      "Enables exhaustive pattern matching - no default case needed",
      "Combine with records for powerful domain modeling",
      "Common interview topic for Java 17+ positions"
    ]
  },
  {
    title: "Virtual Threads (Java 21+)",
    content: `**What are Virtual Threads?**
Virtual threads are lightweight threads managed by the JVM rather than the OS. They enable writing simple blocking code that scales like asynchronous code.

**Why Virtual Threads?**
- OS threads are expensive (~1MB stack each, limited to thousands)
- Virtual threads are cheap (~few KB, millions possible)
- Write simple sequential code instead of complex async/reactive
- Perfect for I/O-bound tasks (API calls, DB queries, file I/O)

**Key Characteristics:**
- Managed by JVM, not OS kernel
- Mounted on carrier threads (platform threads) from ForkJoinPool
- Automatically unmounted during blocking operations (sleep, I/O)
- No thread pooling needed - create new ones freely
- Not suitable for CPU-bound tasks (use platform threads)

**Traditional vs Virtual:**
| Feature | Platform Thread | Virtual Thread |
|---------|----------------|----------------|
| Memory | ~1MB | ~few KB |
| Count | Thousands | Millions |
| Managed by | OS | JVM |
| Best for | CPU-bound | I/O-bound |
| Pooling | Required | Not needed |`,
    codeExample: `// Creating Virtual Threads
public class VirtualThreadDemo {
    public static void main(String[] args) throws Exception {
        
        // Method 1: Thread.ofVirtual()
        Thread vt = Thread.ofVirtual().start(() -> {
            System.out.println("Running on: " + Thread.currentThread());
        });
        vt.join();
        
        // Method 2: Named virtual thread
        Thread named = Thread.ofVirtual()
            .name("my-virtual-thread")
            .start(() -> System.out.println("Named virtual thread"));
        
        // Method 3: ExecutorService with virtual threads
        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
            // Submit 100,000 tasks - each gets its own virtual thread!
            List<Future<String>> futures = new ArrayList<>();
            for (int i = 0; i < 100_000; i++) {
                final int taskId = i;
                futures.add(executor.submit(() -> {
                    Thread.sleep(1000); // Simulates I/O
                    return "Task " + taskId + " done";
                }));
            }
            
            // Collect results
            for (Future<String> f : futures) {
                System.out.println(f.get());
            }
        } // Auto-shutdown
        
        // Method 4: Structured Concurrency (Preview)
        // Groups related tasks, cancels all if one fails
        // try (var scope = new StructuredTaskScope.ShutdownOnFailure()) {
        //     var user = scope.fork(() -> fetchUser(id));
        //     var orders = scope.fork(() -> fetchOrders(id));
        //     scope.join().throwIfFailed();
        //     return new UserProfile(user.get(), orders.get());
        // }
    }
    
    // Real-world: HTTP server handling millions of connections
    static void httpServerExample() throws Exception {
        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
            // Each request gets its own virtual thread
            // Simple blocking code, but scales like async
            executor.submit(() -> {
                String userData = fetchFromDB("users/123"); // Blocks, but OK!
                String orderData = fetchFromDB("orders/123");
                return processData(userData, orderData);
            });
        }
    }
    
    // Comparison: Platform vs Virtual thread performance
    static void benchmark() throws Exception {
        long start = System.nanoTime();
        
        // Virtual threads: handles 100K tasks easily
        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
            for (int i = 0; i < 100_000; i++) {
                executor.submit(() -> {
                    Thread.sleep(100); // Simulates I/O wait
                    return "done";
                });
            }
        }
        
        long elapsed = (System.nanoTime() - start) / 1_000_000;
        System.out.println("100K virtual threads: " + elapsed + "ms");
        // Platform threads would need a pool and take much longer!
    }
}`,
    keyPoints: [
      "Virtual threads are lightweight (~KB vs ~MB for platform threads)",
      "Create millions of virtual threads vs thousands of platform threads",
      "Use Executors.newVirtualThreadPerTaskExecutor() - no pooling needed",
      "Perfect for I/O-bound tasks (DB, HTTP, file operations)",
      "NOT suitable for CPU-bound work - use platform threads instead",
      "Write simple blocking code that scales like reactive/async code",
      "Java 21 LTS feature - important for modern Java interviews"
    ]
  },
  {
    title: "Pattern Matching & Switch Expressions",
    content: `**Pattern Matching in Java:**
Java has progressively added pattern matching features to reduce boilerplate and make code more expressive.

**Evolution:**
- Java 14: instanceof pattern matching (preview)
- Java 16: instanceof pattern matching (final)
- Java 17: sealed classes + switch patterns (preview)
- Java 21: pattern matching for switch (final)

**Types of Patterns:**
1. **Type Pattern:** instanceof with automatic casting
2. **Guarded Pattern:** Pattern with additional condition (when clause)
3. **Record Pattern:** Deconstruct records in patterns
4. **Null Pattern:** Handle null in switch directly

**Benefits:**
- Eliminates explicit casting after instanceof
- Exhaustive switch with sealed types
- Cleaner null handling
- More expressive domain logic`,
    codeExample: `// 1. Type Pattern with instanceof (Java 16+)
// BEFORE: Verbose casting
if (obj instanceof String) {
    String s = (String) obj;
    System.out.println(s.length());
}
// AFTER: Pattern matching
if (obj instanceof String s) {
    System.out.println(s.length()); // s is already cast!
}
// With negation
if (!(obj instanceof String s)) {
    return; // s not in scope here
}
System.out.println(s.length()); // s in scope after guard

// 2. Switch Expressions (Java 14+)
// BEFORE: Verbose switch
String result;
switch (day) {
    case MONDAY: case FRIDAY: result = "Work hard"; break;
    case SATURDAY: case SUNDAY: result = "Relax"; break;
    default: result = "Normal day"; break;
}
// AFTER: Switch expression with arrow syntax
String result = switch (day) {
    case MONDAY, FRIDAY -> "Work hard";
    case SATURDAY, SUNDAY -> "Relax";
    default -> "Normal day";
};

// 3. Pattern Matching for Switch (Java 21+)
static String formatValue(Object obj) {
    return switch (obj) {
        case null -> "null value";
        case Integer i -> "Integer: " + i;
        case Long l -> "Long: " + l;
        case Double d -> "Double: " + String.format("%.2f", d);
        case String s when s.isEmpty() -> "Empty string";
        case String s -> "String: " + s;
        case int[] arr -> "Array of length " + arr.length;
        case List<?> list when list.isEmpty() -> "Empty list";
        case List<?> list -> "List with " + list.size() + " elements";
        default -> "Unknown: " + obj.getClass().getSimpleName();
    };
}

// 4. Record Patterns (Java 21+)
record Point(int x, int y) {}
record ColoredPoint(Point p, String color) {}

static String describe(Object obj) {
    return switch (obj) {
        // Nested record deconstruction!
        case ColoredPoint(Point(int x, int y), String color) 
            when x == 0 && y == 0 -> color + " origin";
        case ColoredPoint(Point(int x, int y), String color) 
            -> color + " point at (" + x + ", " + y + ")";
        case Point(int x, int y) -> "Point(" + x + ", " + y + ")";
        default -> "Unknown shape";
    };
}

// 5. Sealed types + exhaustive switch
sealed interface Result<T> permits Success, Failure {}
record Success<T>(T value) implements Result<T> {}
record Failure<T>(String error) implements Result<T> {}

static <T> String handleResult(Result<T> result) {
    return switch (result) {
        case Success<T> s -> "Got: " + s.value();
        case Failure<T> f -> "Error: " + f.error();
        // No default needed - exhaustive!
    };
}`,
    keyPoints: [
      "instanceof pattern matching eliminates explicit casting",
      "Switch expressions return values and use arrow syntax",
      "Guarded patterns: use 'when' clause for additional conditions",
      "Record patterns deconstruct records directly in switch/if",
      "Sealed types + switch = exhaustive matching (no default needed)",
      "null can be handled as a case in switch (Java 21+)"
    ]
  },
  {
    title: "Functional Interfaces Deep Dive",
    content: `**What are Functional Interfaces?**
An interface with exactly ONE abstract method. They are the foundation of lambda expressions and method references in Java 8+.

**Built-in Functional Interfaces (java.util.function):**

| Interface | Method | Input → Output | Use Case |
|-----------|--------|---------------|----------|
| Predicate<T> | test(T) | T → boolean | Filtering |
| Function<T,R> | apply(T) | T → R | Transformation |
| Consumer<T> | accept(T) | T → void | Processing |
| Supplier<T> | get() | () → T | Factory/Lazy |
| UnaryOperator<T> | apply(T) | T → T | Same type transform |
| BinaryOperator<T> | apply(T,T) | (T,T) → T | Reduce/combine |
| BiFunction<T,U,R> | apply(T,U) | (T,U) → R | Two-input transform |
| BiPredicate<T,U> | test(T,U) | (T,U) → boolean | Two-input filter |

**@FunctionalInterface:**
- Optional annotation that enforces single abstract method
- Compiler error if interface has more than one abstract method
- Can have default and static methods`,
    codeExample: `import java.util.function.*;

// Custom Functional Interface
@FunctionalInterface
interface Validator<T> {
    boolean validate(T value);
    
    // Default method for chaining
    default Validator<T> and(Validator<T> other) {
        return value -> this.validate(value) && other.validate(value);
    }
    
    default Validator<T> or(Validator<T> other) {
        return value -> this.validate(value) || other.validate(value);
    }
    
    default Validator<T> negate() {
        return value -> !this.validate(value);
    }
}

public class FunctionalDemo {
    public static void main(String[] args) {
        
        // Predicate - Filtering
        Predicate<String> isNotEmpty = s -> !s.isEmpty();
        Predicate<String> startsWithJ = s -> s.startsWith("J");
        Predicate<String> combined = isNotEmpty.and(startsWithJ);
        
        List<String> names = List.of("Java", "Python", "JavaScript", "", "Kotlin");
        names.stream().filter(combined).forEach(System.out::println);
        // Output: Java, JavaScript
        
        // Function - Transformation
        Function<String, Integer> length = String::length;
        Function<Integer, String> stars = n -> "*".repeat(n);
        Function<String, String> starBar = length.andThen(stars);
        System.out.println(starBar.apply("Hello")); // *****
        
        // Consumer - Processing (side effects)
        Consumer<String> log = s -> System.out.println("[LOG] " + s);
        Consumer<String> save = s -> System.out.println("[SAVE] " + s);
        Consumer<String> logAndSave = log.andThen(save);
        logAndSave.accept("User logged in");
        
        // Supplier - Lazy creation
        Supplier<List<String>> listFactory = ArrayList::new;
        List<String> newList = listFactory.get(); // Creates new list
        
        // BinaryOperator - Combining
        BinaryOperator<Integer> max = Integer::max;
        System.out.println(max.apply(5, 3)); // 5
        
        // Custom Validator chaining
        Validator<String> notEmpty = s -> !s.isEmpty();
        Validator<String> hasUpperCase = s -> s.chars().anyMatch(Character::isUpperCase);
        Validator<String> hasDigit = s -> s.chars().anyMatch(Character::isDigit);
        Validator<String> validPassword = notEmpty
            .and(s -> s.length() >= 8)
            .and(hasUpperCase)
            .and(hasDigit);
        
        System.out.println(validPassword.validate("Hello123")); // true
        System.out.println(validPassword.validate("hello"));     // false
        
        // Method References
        // Static method: ClassName::staticMethod
        Function<String, Integer> parse = Integer::parseInt;
        
        // Instance method: instance::method
        String str = "Hello";
        Supplier<Integer> len = str::length;
        
        // Instance method of type: ClassName::instanceMethod
        Function<String, String> toUpper = String::toUpperCase;
        
        // Constructor: ClassName::new
        Function<String, StringBuilder> sbFactory = StringBuilder::new;
    }
}`,
    keyPoints: [
      "@FunctionalInterface enforces exactly one abstract method",
      "Predicate: test() returns boolean - used for filtering",
      "Function: apply() transforms input to output - used for mapping",
      "Consumer: accept() processes input with no return - side effects",
      "Supplier: get() produces values with no input - factories",
      "Chain with andThen(), compose(), and(), or(), negate()",
      "Method references are shorthand for lambdas: String::length"
    ]
  },
  {
    title: "Streams API Mastery",
    content: `**Java Streams API (Java 8+):**
Streams provide a declarative way to process collections. They support functional-style operations like filter, map, reduce, and collect.

**Stream Pipeline:**
1. **Source:** Collection, array, generator, I/O
2. **Intermediate Operations:** filter, map, sorted, distinct, limit (lazy!)
3. **Terminal Operation:** collect, forEach, reduce, count, findFirst (triggers execution)

**Key Characteristics:**
- Lazy evaluation: intermediate ops don't execute until terminal op
- Cannot be reused: once consumed, create a new stream
- Can be parallel: .parallelStream() for multi-core processing
- Does not modify the source collection

**Common Collectors:**
- toList(), toSet(), toMap()
- groupingBy(), partitioningBy()
- joining(), counting(), summarizing
- reducing(), collectingAndThen()`,
    codeExample: `import java.util.stream.*;
import java.util.*;

record Employee(String name, String dept, double salary, int age) {}

public class StreamMastery {
    public static void main(String[] args) {
        List<Employee> employees = List.of(
            new Employee("Alice", "Engineering", 95000, 30),
            new Employee("Bob", "Engineering", 85000, 28),
            new Employee("Charlie", "Marketing", 72000, 35),
            new Employee("Diana", "Engineering", 110000, 32),
            new Employee("Eve", "Marketing", 68000, 27),
            new Employee("Frank", "HR", 60000, 40)
        );
        
        // 1. Filter + Map + Collect
        List<String> highEarners = employees.stream()
            .filter(e -> e.salary() > 80000)
            .map(Employee::name)
            .sorted()
            .collect(Collectors.toList());
        // [Alice, Bob, Diana]
        
        // 2. Group By Department
        Map<String, List<Employee>> byDept = employees.stream()
            .collect(Collectors.groupingBy(Employee::dept));
        
        // 3. Average Salary by Department
        Map<String, Double> avgSalary = employees.stream()
            .collect(Collectors.groupingBy(
                Employee::dept,
                Collectors.averagingDouble(Employee::salary)
            ));
        // {Engineering=96666.67, Marketing=70000.0, HR=60000.0}
        
        // 4. Highest paid per department
        Map<String, Optional<Employee>> topPerDept = employees.stream()
            .collect(Collectors.groupingBy(
                Employee::dept,
                Collectors.maxBy(Comparator.comparingDouble(Employee::salary))
            ));
        
        // 5. Partition: salary > 75000 vs <= 75000
        Map<Boolean, List<Employee>> partition = employees.stream()
            .collect(Collectors.partitioningBy(e -> e.salary() > 75000));
        
        // 6. Reduce: Total salary
        double totalSalary = employees.stream()
            .mapToDouble(Employee::salary)
            .sum();
        
        // 7. FlatMap: Flatten nested collections
        List<List<String>> nested = List.of(
            List.of("a", "b"), List.of("c", "d"), List.of("e")
        );
        List<String> flat = nested.stream()
            .flatMap(Collection::stream)
            .collect(Collectors.toList());
        // [a, b, c, d, e]
        
        // 8. Custom Collector: Comma-separated names
        String names = employees.stream()
            .map(Employee::name)
            .collect(Collectors.joining(", ", "[", "]"));
        // [Alice, Bob, Charlie, Diana, Eve, Frank]
        
        // 9. toMap with merge function
        Map<String, Double> maxSalaryByDept = employees.stream()
            .collect(Collectors.toMap(
                Employee::dept,
                Employee::salary,
                Double::max // Merge function for duplicates
            ));
        
        // 10. Parallel Stream for performance
        long count = employees.parallelStream()
            .filter(e -> e.salary() > 70000)
            .count();
        
        // 11. Stream.of, iterate, generate
        Stream.iterate(1, n -> n * 2)
            .limit(10)
            .forEach(System.out::println); // 1, 2, 4, 8, ...
        
        // 12. Collectors.teeing (Java 12+) - two collectors at once
        var stats = employees.stream()
            .collect(Collectors.teeing(
                Collectors.minBy(Comparator.comparingDouble(Employee::salary)),
                Collectors.maxBy(Comparator.comparingDouble(Employee::salary)),
                (min, max) -> "Min: " + min.get().name() + ", Max: " + max.get().name()
            ));
    }
}`,
    keyPoints: [
      "Streams are lazy: intermediate operations don't execute until terminal op",
      "filter() selects elements, map() transforms, reduce() aggregates",
      "groupingBy() groups elements by classifier into Map<K, List<V>>",
      "flatMap() flattens nested collections into a single stream",
      "Collectors: toList, toMap, joining, groupingBy, partitioningBy",
      "parallelStream() for multi-core processing of large datasets",
      "Streams cannot be reused - create a new stream each time"
    ]
  },
  {
    title: "Optional - Handling Null Safely",
    content: `**What is Optional?**
Optional<T> is a container that may or may not hold a value. It forces explicit handling of "absent" values, eliminating NullPointerException.

**Why Use Optional?**
- Makes null handling explicit in API contracts
- Method return type signals "this might not have a value"
- Chain operations without null checks using map/flatMap
- Eliminates nested if-null checks

**Rules of Thumb:**
- DO use as method return type
- DO NOT use as method parameter or field type
- DO NOT use Optional.get() without isPresent() check
- PREFER orElse(), orElseGet(), orElseThrow()
- Use Optional.empty() instead of returning null`,
    codeExample: `import java.util.Optional;

public class OptionalDemo {
    
    // Method returning Optional
    static Optional<String> findUserEmail(int userId) {
        if (userId == 1) return Optional.of("alice@example.com");
        if (userId == 2) return Optional.of("bob@example.com");
        return Optional.empty(); // No user found
    }
    
    public static void main(String[] args) {
        // Creating Optional
        Optional<String> present = Optional.of("Hello");       // Must not be null
        Optional<String> nullable = Optional.ofNullable(null);  // May be null
        Optional<String> empty = Optional.empty();              // Always empty
        
        // 1. Basic usage - AVOID get(), use orElse variants
        String value1 = present.orElse("default");           // "Hello"
        String value2 = empty.orElse("default");             // "default"
        String value3 = empty.orElseGet(() -> computeDefault()); // Lazy
        String value4 = present.orElseThrow(                    // Throw if empty
            () -> new RuntimeException("Value required!"));
        
        // 2. Conditional actions
        present.ifPresent(v -> System.out.println("Got: " + v));
        empty.ifPresentOrElse(
            v -> System.out.println("Got: " + v),
            () -> System.out.println("No value!")
        );
        
        // 3. Transformations with map
        Optional<Integer> length = present.map(String::length); // Optional<5>
        Optional<String> upper = present.map(String::toUpperCase); // Optional<"HELLO">
        
        // 4. Chaining with flatMap (when mapper returns Optional)
        Optional<String> email = findUserEmail(1)
            .flatMap(e -> Optional.of(e.toUpperCase()));
        
        // 5. Filtering
        Optional<String> filtered = present
            .filter(s -> s.length() > 3); // Optional<"Hello">
        Optional<String> filteredOut = present
            .filter(s -> s.length() > 10); // Optional.empty
        
        // 6. Real-world: Chaining database lookups
        // Instead of nested null checks:
        // if (user != null && user.getAddress() != null 
        //     && user.getAddress().getCity() != null) ...
        
        // Use Optional chain:
        // String city = getUser(id)
        //     .flatMap(User::getAddress)
        //     .flatMap(Address::getCity)
        //     .orElse("Unknown");
        
        // 7. Stream integration (Java 9+)
        Optional<String> opt = Optional.of("value");
        List<String> list = opt.stream().collect(Collectors.toList());
        // [value] if present, [] if empty
        
        // 8. or() - provide alternative Optional (Java 9+)
        Optional<String> result = findUserEmail(99)
            .or(() -> findUserEmail(1)) // Try alternative
            .or(() -> Optional.of("default@example.com")); // Fallback
    }
}`,
    keyPoints: [
      "Optional eliminates NullPointerException by forcing explicit null handling",
      "Use as return type, NOT as parameter or field type",
      "Prefer orElse/orElseGet/orElseThrow over isPresent + get",
      "map() transforms value, flatMap() for Optional-returning functions",
      "filter() returns empty if predicate fails",
      "or() provides alternative Optional (Java 9+)",
      "ifPresentOrElse() handles both present and absent cases (Java 9+)"
    ]
  },
  {
    title: "Collections Framework Deep Dive",
    content: `**Java Collections Hierarchy:**
The Collections Framework provides reusable data structures and algorithms.

**Core Interfaces:**
- Collection → List, Set, Queue
- Map (separate hierarchy)

**Choosing the Right Collection:**

| Need | Use | Why |
|------|-----|-----|
| Ordered, duplicates OK | ArrayList | O(1) random access |
| Frequent insert/delete | LinkedList | O(1) at ends |
| No duplicates | HashSet | O(1) add/contains |
| Sorted, no duplicates | TreeSet | O(log n) sorted |
| Insertion order, no dups | LinkedHashSet | O(1) + order |
| Key-value pairs | HashMap | O(1) get/put |
| Sorted keys | TreeMap | O(log n) sorted |
| FIFO queue | ArrayDeque | O(1) add/remove |
| Priority ordering | PriorityQueue | O(log n) poll |
| Thread-safe map | ConcurrentHashMap | Lock striping |

**Important Concepts:**
- equals() and hashCode() contract
- Comparable vs Comparator
- fail-fast vs fail-safe iterators
- Unmodifiable vs Immutable collections`,
    codeExample: `import java.util.*;

public class CollectionsDeepDive {
    public static void main(String[] args) {
        
        // ===== ArrayList vs LinkedList =====
        List<String> arrayList = new ArrayList<>();  // Random access O(1)
        List<String> linkedList = new LinkedList<>(); // Insert/delete O(1)
        
        // ===== HashMap Internals =====
        Map<String, Integer> map = new HashMap<>(16, 0.75f);
        // Initial capacity: 16, Load factor: 0.75
        // Resizes when size > capacity * loadFactor
        // Java 8+: Bucket becomes TreeNode when > 8 entries (O(log n) vs O(n))
        
        map.put("Java", 1);
        map.putIfAbsent("Python", 2);
        map.computeIfAbsent("Go", k -> k.length());
        map.merge("Java", 1, Integer::sum); // Java -> 2
        
        // ===== TreeMap - Sorted Keys =====
        TreeMap<String, Integer> sorted = new TreeMap<>();
        sorted.put("Banana", 2);
        sorted.put("Apple", 1);
        sorted.put("Cherry", 3);
        System.out.println(sorted.firstKey());     // Apple
        System.out.println(sorted.lastKey());      // Cherry
        System.out.println(sorted.subMap("A", "C")); // {Apple=1, Banana=2}
        
        // ===== PriorityQueue (Min-Heap) =====
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Comparator.reverseOrder());
        
        // Custom priority
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[1] - b[1]);
        pq.offer(new int[]{1, 5});
        pq.offer(new int[]{2, 1});
        System.out.println(pq.poll()[0]); // 2 (lowest priority value)
        
        // ===== Deque as Stack and Queue =====
        Deque<String> stack = new ArrayDeque<>();
        stack.push("A"); stack.push("B");
        System.out.println(stack.pop()); // B (LIFO)
        
        Deque<String> queue = new ArrayDeque<>();
        queue.offer("A"); queue.offer("B");
        System.out.println(queue.poll()); // A (FIFO)
        
        // ===== Immutable Collections (Java 9+) =====
        List<String> immutable = List.of("a", "b", "c");
        Set<Integer> immutableSet = Set.of(1, 2, 3);
        Map<String, Integer> immutableMap = Map.of("key", 1);
        // immutable.add("d"); // UnsupportedOperationException!
        
        // ===== Comparable vs Comparator =====
        record Student(String name, double gpa) implements Comparable<Student> {
            @Override
            public int compareTo(Student other) {
                return Double.compare(this.gpa, other.gpa); // Natural order by GPA
            }
        }
        
        List<Student> students = new ArrayList<>(List.of(
            new Student("Alice", 3.8),
            new Student("Bob", 3.5),
            new Student("Charlie", 3.9)
        ));
        
        Collections.sort(students); // Uses Comparable (by GPA)
        students.sort(Comparator.comparing(Student::name)); // By name
        students.sort(Comparator.comparing(Student::gpa).reversed()); // Desc GPA
        
        // ===== equals() and hashCode() Contract =====
        // If a.equals(b) is true, then a.hashCode() == b.hashCode()
        // If hashCode differs, equals MUST be false
        // Override both or neither!
    }
}`,
    keyPoints: [
      "ArrayList: O(1) get, O(n) insert. LinkedList: O(1) insert, O(n) get",
      "HashMap: O(1) average, uses chaining + tree (Java 8+) for collisions",
      "TreeMap: O(log n) sorted by keys, implements NavigableMap",
      "PriorityQueue: min-heap by default, use Comparator for custom priority",
      "ArrayDeque: faster than Stack/LinkedList for stack/queue operations",
      "Always override both equals() and hashCode() together",
      "Use List.of(), Set.of(), Map.of() for immutable collections (Java 9+)"
    ]
  },
  {
    title: "Exception Handling Best Practices",
    content: `**Exception Hierarchy:**
- Throwable
  - Error (JVM errors - don't catch: OutOfMemoryError, StackOverflowError)
  - Exception
    - Checked (must handle: IOException, SQLException)
    - Unchecked/Runtime (optional: NullPointerException, IllegalArgumentException)

**Best Practices:**
1. Catch specific exceptions, not generic Exception
2. Use try-with-resources for AutoCloseable resources
3. Never swallow exceptions (empty catch block)
4. Throw early, catch late
5. Use custom exceptions for domain errors
6. Don't use exceptions for flow control
7. Log exceptions with stack trace
8. Prefer unchecked exceptions for programming errors

**Custom Exceptions:**
- Extend RuntimeException for unchecked (programming errors)
- Extend Exception for checked (recoverable errors)
- Include meaningful error messages and error codes`,
    codeExample: `// ===== Custom Exception Hierarchy =====
// Base exception for your application
class AppException extends RuntimeException {
    private final String errorCode;
    
    public AppException(String message, String errorCode) {
        super(message);
        this.errorCode = errorCode;
    }
    
    public AppException(String message, String errorCode, Throwable cause) {
        super(message, cause);
        this.errorCode = errorCode;
    }
    
    public String getErrorCode() { return errorCode; }
}

// Specific domain exceptions
class UserNotFoundException extends AppException {
    public UserNotFoundException(Long userId) {
        super("User not found: " + userId, "USER_NOT_FOUND");
    }
}

class InsufficientBalanceException extends AppException {
    public InsufficientBalanceException(double requested, double available) {
        super(String.format("Insufficient balance. Requested: %.2f, Available: %.2f", 
            requested, available), "INSUFFICIENT_BALANCE");
    }
}

// ===== Try-with-resources =====
// Automatically closes resources (implements AutoCloseable)
public void readFile(String path) {
    try (BufferedReader reader = new BufferedReader(new FileReader(path));
         BufferedWriter writer = new BufferedWriter(new FileWriter("output.txt"))) {
        String line;
        while ((line = reader.readLine()) != null) {
            writer.write(line.toUpperCase());
            writer.newLine();
        }
    } catch (FileNotFoundException e) {
        logger.error("File not found: {}", path, e);
        throw new AppException("Configuration file missing", "FILE_NOT_FOUND", e);
    } catch (IOException e) {
        logger.error("IO error reading: {}", path, e);
        throw new AppException("Failed to process file", "IO_ERROR", e);
    }
    // Resources auto-closed even if exception occurs!
}

// ===== Multi-catch and re-throw =====
public void processData(String input) {
    try {
        int number = Integer.parseInt(input);
        double result = 100.0 / number;
        saveToDatabase(result);
    } catch (NumberFormatException | ArithmeticException e) {
        // Multi-catch: handle multiple exception types
        logger.warn("Invalid input: {}", input, e);
        throw new AppException("Invalid input: " + input, "INVALID_INPUT", e);
    }
}

// ===== Custom AutoCloseable =====
class DatabaseConnection implements AutoCloseable {
    public DatabaseConnection() {
        System.out.println("Connection opened");
    }
    
    public void query(String sql) {
        System.out.println("Executing: " + sql);
    }
    
    @Override
    public void close() {
        System.out.println("Connection closed");
    }
}

// Usage:
try (var conn = new DatabaseConnection()) {
    conn.query("SELECT * FROM users");
} // Automatically calls close()

// ===== Global Exception Handler (Spring) =====
@RestControllerAdvice
class GlobalExceptionHandler {
    @ExceptionHandler(UserNotFoundException.class)
    ResponseEntity<ErrorResponse> handleNotFound(UserNotFoundException e) {
        return ResponseEntity.status(404)
            .body(new ErrorResponse(e.getErrorCode(), e.getMessage()));
    }
    
    @ExceptionHandler(AppException.class)
    ResponseEntity<ErrorResponse> handleAppError(AppException e) {
        return ResponseEntity.status(400)
            .body(new ErrorResponse(e.getErrorCode(), e.getMessage()));
    }
}`,
    keyPoints: [
      "Checked exceptions: must handle (IOException, SQLException)",
      "Unchecked exceptions: programming errors (NullPointer, ClassCast)",
      "Try-with-resources auto-closes AutoCloseable resources",
      "Multi-catch: catch (TypeA | TypeB e) for similar handling",
      "Create custom exception hierarchy for domain-specific errors",
      "Never swallow exceptions - always log or re-throw",
      "Use @RestControllerAdvice for global exception handling in Spring"
    ]
  },
  {
    title: "Java Concurrency Utilities",
    content: `**java.util.concurrent Package:**
Beyond basic threads, Java provides powerful concurrency utilities for building thread-safe, high-performance applications.

**Key Classes:**
1. **CountDownLatch:** Wait for N threads to complete
2. **CyclicBarrier:** N threads wait for each other at a barrier
3. **Semaphore:** Limit concurrent access to a resource
4. **Phaser:** Flexible barrier for phased computations
5. **CompletableFuture:** Async programming with chaining

**When to Use Each:**
- CountDownLatch: "Main thread waits for workers to finish"
- CyclicBarrier: "All threads wait for each other before proceeding"
- Semaphore: "Only N threads can access resource simultaneously"
- ReadWriteLock: "Many readers OR one writer"`,
    codeExample: `import java.util.concurrent.*;

// 1. CountDownLatch - Wait for N tasks
class ServiceInitializer {
    public static void main(String[] args) throws Exception {
        int serviceCount = 3;
        CountDownLatch latch = new CountDownLatch(serviceCount);
        
        // Start services in parallel
        new Thread(() -> { initDB(); latch.countDown(); }).start();
        new Thread(() -> { initCache(); latch.countDown(); }).start();
        new Thread(() -> { initQueue(); latch.countDown(); }).start();
        
        System.out.println("Waiting for all services...");
        latch.await(); // Blocks until count reaches 0
        System.out.println("All services ready! Starting app...");
    }
}

// 2. CyclicBarrier - Threads wait for each other
class ParallelMergeSort {
    static CyclicBarrier barrier = new CyclicBarrier(4, () -> {
        System.out.println("All partitions sorted, merging...");
    });
    
    static void sortPartition(int[] data, int start, int end) {
        Arrays.sort(data, start, end);
        try { barrier.await(); } catch (Exception e) { }
    }
}

// 3. Semaphore - Rate limiting / connection pool
class ConnectionPool {
    private final Semaphore semaphore;
    private final Queue<Connection> pool;
    
    public ConnectionPool(int maxConnections) {
        semaphore = new Semaphore(maxConnections);
        pool = new ConcurrentLinkedQueue<>();
        for (int i = 0; i < maxConnections; i++)
            pool.add(createConnection());
    }
    
    public Connection acquire() throws InterruptedException {
        semaphore.acquire(); // Blocks if all connections in use
        return pool.poll();
    }
    
    public void release(Connection conn) {
        pool.offer(conn);
        semaphore.release(); // Allow another thread to acquire
    }
}

// 4. CompletableFuture - Async chains
class AsyncService {
    static CompletableFuture<String> fetchUser(int id) {
        return CompletableFuture.supplyAsync(() -> {
            sleep(1000); // Simulates API call
            return "User-" + id;
        });
    }
    
    static CompletableFuture<List<String>> fetchOrders(String userId) {
        return CompletableFuture.supplyAsync(() -> {
            sleep(500);
            return List.of("Order1", "Order2");
        });
    }
    
    public static void main(String[] args) {
        // Chain: fetchUser -> fetchOrders -> format
        CompletableFuture<String> result = fetchUser(42)
            .thenCompose(user -> fetchOrders(user)) // flatMap
            .thenApply(orders -> "Found " + orders.size() + " orders")
            .exceptionally(e -> "Error: " + e.getMessage());
        
        System.out.println(result.join()); // Found 2 orders
        
        // Run multiple in parallel, combine results
        CompletableFuture<String> user = fetchUser(1);
        CompletableFuture<String> user2 = fetchUser(2);
        
        CompletableFuture<Void> all = CompletableFuture.allOf(user, user2);
        all.thenRun(() -> {
            System.out.println(user.join() + ", " + user2.join());
        }).join();
        
        // First to complete wins
        CompletableFuture<String> fastest = CompletableFuture.anyOf(user, user2)
            .thenApply(Object::toString);
    }
}`,
    keyPoints: [
      "CountDownLatch: one-time barrier, main thread waits for N workers",
      "CyclicBarrier: reusable, all threads wait for each other",
      "Semaphore: controls concurrent access count (like connection pool)",
      "CompletableFuture: async chaining with thenApply/thenCompose",
      "allOf: wait for all futures; anyOf: wait for first to complete",
      "exceptionally/handle for async error handling",
      "These are top interview topics for senior Java positions"
    ]
  }
];
