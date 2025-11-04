export interface ContentSection {
  title: string;
  content: string;
  codeExample?: string;
  keyPoints?: string[];
}

export interface TopicContent {
  overview: string;
  sections: ContentSection[];
  practiceProblems?: {
    title: string;
    difficulty: string;
    description: string;
  }[];
}

export const courseContent: Record<string, TopicContent> = {
  "core-java": {
    overview: "Master the fundamentals of Java programming, from basic syntax to advanced OOP concepts.",
    sections: [
      {
        title: "Java Basics & Syntax",
        content: "Java is a strongly-typed, object-oriented programming language. Every Java program starts with a main method and follows strict syntax rules.",
        codeExample: `public class HelloWorld {
    public static void main(String[] args) {
        // Variables and Data Types
        int number = 42;
        String text = "Hello, Java!";
        boolean isValid = true;
        
        // Control Flow
        if (number > 0) {
            System.out.println("Positive number");
        }
        
        // Loops
        for (int i = 0; i < 5; i++) {
            System.out.println("Count: " + i);
        }
    }
}`,
        keyPoints: [
          "Java is platform-independent (Write Once, Run Anywhere)",
          "Strongly typed - all variables must have a declared type",
          "Case-sensitive language",
          "Main method is the entry point: public static void main(String[] args)"
        ]
      },
      {
        title: "Object-Oriented Programming",
        content: "Java is built around OOP principles: Encapsulation, Inheritance, Polymorphism, and Abstraction.",
        codeExample: `// Encapsulation Example
public class Student {
    private String name;
    private int age;
    
    // Constructor
    public Student(String name, int age) {
        this.name = name;
        this.age = age;
    }
    
    // Getters and Setters
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
}

// Inheritance Example
class GraduateStudent extends Student {
    private String researchArea;
    
    public GraduateStudent(String name, int age, String research) {
        super(name, age);
        this.researchArea = research;
    }
}`,
        keyPoints: [
          "Encapsulation: Bundle data and methods, hide internal details",
          "Inheritance: 'extends' keyword for parent-child relationships",
          "Polymorphism: Override methods, interface implementation",
          "Abstraction: Abstract classes and interfaces"
        ]
      },
      {
        title: "Collections Framework",
        content: "Java Collections provide powerful data structures for storing and manipulating groups of objects.",
        codeExample: `import java.util.*;

public class CollectionsDemo {
    public static void main(String[] args) {
        // ArrayList - Dynamic array
        List<String> list = new ArrayList<>();
        list.add("Java");
        list.add("Python");
        
        // HashSet - Unique elements
        Set<Integer> set = new HashSet<>();
        set.add(1);
        set.add(2);
        set.add(1); // Duplicate ignored
        
        // HashMap - Key-Value pairs
        Map<String, Integer> map = new HashMap<>();
        map.put("Alice", 25);
        map.put("Bob", 30);
        
        // Iteration
        for (String item : list) {
            System.out.println(item);
        }
    }
}`,
        keyPoints: [
          "List: ArrayList, LinkedList - ordered collections",
          "Set: HashSet, TreeSet - no duplicates",
          "Map: HashMap, TreeMap - key-value pairs",
          "Queue: LinkedList, PriorityQueue - FIFO operations"
        ]
      },
      {
        title: "Exception Handling",
        content: "Proper error handling is crucial for robust applications. Java uses try-catch-finally blocks.",
        codeExample: `public class ExceptionDemo {
    public static void main(String[] args) {
        try {
            int result = divide(10, 0);
        } catch (ArithmeticException e) {
            System.out.println("Error: " + e.getMessage());
        } finally {
            System.out.println("Cleanup code");
        }
    }
    
    public static int divide(int a, int b) throws ArithmeticException {
        if (b == 0) {
            throw new ArithmeticException("Cannot divide by zero");
        }
        return a / b;
    }
}`,
        keyPoints: [
          "try-catch-finally blocks for error handling",
          "Checked vs Unchecked exceptions",
          "throw keyword to raise exceptions",
          "throws keyword in method signature",
          "Custom exception classes extend Exception"
        ]
      }
    ],
    practiceProblems: [
      { title: "Two Sum Problem", difficulty: "Easy", description: "Find two numbers in array that add up to target" },
      { title: "Valid Parentheses", difficulty: "Easy", description: "Check if string has valid bracket pairs" },
      { title: "Reverse String", difficulty: "Easy", description: "Reverse a string using StringBuilder" }
    ]
  },
  "dsa": {
    overview: "Master Data Structures and Algorithms - the foundation of technical interviews and efficient programming.",
    sections: [
      {
        title: "Arrays & Strings",
        content: "Arrays are fundamental data structures. Master array manipulation, two-pointer technique, and sliding window problems.",
        codeExample: `public class ArrayProblems {
    // Two Pointer Technique
    public static int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (map.containsKey(complement)) {
                return new int[] {map.get(complement), i};
            }
            map.put(nums[i], i);
        }
        return new int[] {};
    }
    
    // Sliding Window
    public static int maxSubarraySum(int[] arr, int k) {
        int maxSum = 0, windowSum = 0;
        for (int i = 0; i < k; i++) {
            windowSum += arr[i];
        }
        maxSum = windowSum;
        
        for (int i = k; i < arr.length; i++) {
            windowSum = windowSum - arr[i - k] + arr[i];
            maxSum = Math.max(maxSum, windowSum);
        }
        return maxSum;
    }
}`,
        keyPoints: [
          "Time Complexity: Access O(1), Search O(n)",
          "Two Pointer: Used for sorted arrays, palindromes",
          "Sliding Window: For subarray/substring problems",
          "Common patterns: Prefix sum, Kadane's algorithm"
        ]
      },
      {
        title: "LinkedLists",
        content: "Dynamic data structure where elements are connected via pointers. Master reversal, cycle detection, and merging.",
        codeExample: `class ListNode {
    int val;
    ListNode next;
    ListNode(int val) { this.val = val; }
}

public class LinkedListProblems {
    // Reverse a LinkedList
    public ListNode reverseList(ListNode head) {
        ListNode prev = null;
        ListNode curr = head;
        
        while (curr != null) {
            ListNode nextTemp = curr.next;
            curr.next = prev;
            prev = curr;
            curr = nextTemp;
        }
        return prev;
    }
    
    // Detect Cycle (Floyd's Algorithm)
    public boolean hasCycle(ListNode head) {
        if (head == null) return false;
        ListNode slow = head, fast = head;
        
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) return true;
        }
        return false;
    }
}`,
        keyPoints: [
          "Singly vs Doubly LinkedList",
          "Fast & Slow pointers (Floyd's Cycle Detection)",
          "Dummy node technique for edge cases",
          "O(1) insertion/deletion, O(n) access"
        ]
      },
      {
        title: "Trees & Binary Search Trees",
        content: "Hierarchical data structure. Master traversals (inorder, preorder, postorder), BST operations, and tree properties.",
        codeExample: `class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int val) { this.val = val; }
}

public class TreeProblems {
    // Inorder Traversal (Left-Root-Right)
    public void inorder(TreeNode root) {
        if (root == null) return;
        inorder(root.left);
        System.out.print(root.val + " ");
        inorder(root.right);
    }
    
    // Check if BST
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
    
    // Level Order Traversal (BFS)
    public List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> result = new ArrayList<>();
        if (root == null) return result;
        
        Queue<TreeNode> queue = new LinkedList<>();
        queue.offer(root);
        
        while (!queue.isEmpty()) {
            int size = queue.size();
            List<Integer> level = new ArrayList<>();
            for (int i = 0; i < size; i++) {
                TreeNode node = queue.poll();
                level.add(node.val);
                if (node.left != null) queue.offer(node.left);
                if (node.right != null) queue.offer(node.right);
            }
            result.add(level);
        }
        return result;
    }
}`,
        keyPoints: [
          "BST Property: left < root < right",
          "DFS: Inorder, Preorder, Postorder",
          "BFS: Level-order traversal using Queue",
          "Height of tree affects time complexity"
        ]
      },
      {
        title: "Dynamic Programming",
        content: "Optimize recursive solutions by storing subproblem results. Master memoization and tabulation approaches.",
        codeExample: `public class DPProblems {
    // Fibonacci with Memoization
    private Map<Integer, Long> memo = new HashMap<>();
    
    public long fibonacci(int n) {
        if (n <= 1) return n;
        if (memo.containsKey(n)) return memo.get(n);
        
        long result = fibonacci(n - 1) + fibonacci(n - 2);
        memo.put(n, result);
        return result;
    }
    
    // Coin Change (Tabulation)
    public int coinChange(int[] coins, int amount) {
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, amount + 1);
        dp[0] = 0;
        
        for (int i = 1; i <= amount; i++) {
            for (int coin : coins) {
                if (i >= coin) {
                    dp[i] = Math.min(dp[i], dp[i - coin] + 1);
                }
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }
    
    // Longest Common Subsequence
    public int lcs(String s1, String s2) {
        int m = s1.length(), n = s2.length();
        int[][] dp = new int[m + 1][n + 1];
        
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (s1.charAt(i - 1) == s2.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1] + 1;
                } else {
                    dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
                }
            }
        }
        return dp[m][n];
    }
}`,
        keyPoints: [
          "Identify overlapping subproblems",
          "Memoization: Top-down with recursion + cache",
          "Tabulation: Bottom-up with iteration",
          "Common patterns: Knapsack, LCS, Edit Distance"
        ]
      }
    ],
    practiceProblems: [
      { title: "Binary Search", difficulty: "Easy", description: "Implement binary search algorithm" },
      { title: "Merge Two Sorted Lists", difficulty: "Easy", description: "Merge two sorted linked lists" },
      { title: "Maximum Subarray", difficulty: "Medium", description: "Find contiguous subarray with largest sum" },
      { title: "Longest Palindromic Substring", difficulty: "Medium", description: "Find the longest palindrome in a string" }
    ]
  },
  "spring": {
    overview: "Learn Spring Framework and Spring Boot - the industry standard for building enterprise Java applications.",
    sections: [
      {
        title: "Spring Boot Basics",
        content: "Spring Boot simplifies Spring application development with auto-configuration and embedded servers.",
        codeExample: `// Main Application Class
@SpringBootApplication
public class MyApplication {
    public static void main(String[] args) {
        SpringApplication.run(MyApplication.class, args);
    }
}

// REST Controller
@RestController
@RequestMapping("/api/users")
public class UserController {
    
    @Autowired
    private UserService userService;
    
    @GetMapping("/{id}")
    public ResponseEntity<User> getUser(@PathVariable Long id) {
        User user = userService.findById(id);
        return ResponseEntity.ok(user);
    }
    
    @PostMapping
    public ResponseEntity<User> createUser(@RequestBody User user) {
        User created = userService.save(user);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }
}`,
        keyPoints: [
          "@SpringBootApplication combines @Configuration, @EnableAutoConfiguration, @ComponentScan",
          "Embedded Tomcat server - no external deployment needed",
          "Auto-configuration based on classpath dependencies",
          "application.properties or application.yml for configuration"
        ]
      },
      {
        title: "Dependency Injection & IoC",
        content: "Spring's core feature - Inversion of Control container manages object lifecycle and dependencies.",
        codeExample: `// Service Layer
@Service
public class UserService {
    
    private final UserRepository userRepository;
    
    // Constructor Injection (Recommended)
    @Autowired
    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }
    
    public User findById(Long id) {
        return userRepository.findById(id)
            .orElseThrow(() -> new UserNotFoundException(id));
    }
}

// Repository Layer
@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    List<User> findByLastName(String lastName);
    
    @Query("SELECT u FROM User u WHERE u.email = ?1")
    Optional<User> findByEmail(String email);
}`,
        keyPoints: [
          "@Component, @Service, @Repository, @Controller stereotypes",
          "Constructor injection preferred over field injection",
          "@Autowired for automatic dependency resolution",
          "Spring manages bean lifecycle"
        ]
      },
      {
        title: "Spring Data JPA",
        content: "Simplify database operations with Spring Data JPA's repository abstraction.",
        codeExample: `// Entity Class
@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String firstName;
    
    @Column(nullable = false)
    private String lastName;
    
    @Column(unique = true)
    private String email;
    
    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL)
    private List<Order> orders;
    
    // Getters, Setters, Constructors
}

// application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/mydb
spring.datasource.username=root
spring.datasource.password=secret
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true`,
        keyPoints: [
          "JpaRepository provides CRUD operations",
          "Query methods from method names",
          "Custom queries with @Query annotation",
          "Relationships: @OneToMany, @ManyToOne, @ManyToMany"
        ]
      },
      {
        title: "Exception Handling & Validation",
        content: "Global exception handling and input validation for robust REST APIs.",
        codeExample: `// Global Exception Handler
@ControllerAdvice
public class GlobalExceptionHandler {
    
    @ExceptionHandler(UserNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleUserNotFound(
            UserNotFoundException ex) {
        ErrorResponse error = new ErrorResponse(
            HttpStatus.NOT_FOUND.value(),
            ex.getMessage(),
            System.currentTimeMillis()
        );
        return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
    }
    
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleValidation(
            MethodArgumentNotValidException ex) {
        // Handle validation errors
        return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
    }
}

// Validation Example
public class UserDTO {
    @NotNull(message = "Name is required")
    @Size(min = 2, max = 50)
    private String name;
    
    @Email(message = "Invalid email format")
    private String email;
    
    @Min(value = 18, message = "Must be 18 or older")
    private int age;
}`,
        keyPoints: [
          "@ControllerAdvice for centralized exception handling",
          "Bean Validation API (@NotNull, @Size, @Email)",
          "@Valid annotation to trigger validation",
          "Custom exception classes for business logic"
        ]
      }
    ],
    practiceProblems: [
      { title: "Build REST API", difficulty: "Medium", description: "Create CRUD API for User management" },
      { title: "Implement Authentication", difficulty: "Medium", description: "Add JWT-based security" },
      { title: "Database Relations", difficulty: "Medium", description: "Model complex entity relationships" }
    ]
  },
  "system-design": {
    overview: "Design scalable, reliable systems. Learn to handle millions of users and complex distributed architectures.",
    sections: [
      {
        title: "System Design Fundamentals",
        content: "Key concepts and principles for designing large-scale systems.",
        keyPoints: [
          "Scalability: Vertical (add resources) vs Horizontal (add machines)",
          "Availability: System uptime, measured in nines (99.9% = 3 nines)",
          "Reliability: System performs correctly even with failures",
          "CAP Theorem: Consistency, Availability, Partition Tolerance - pick 2",
          "Load Balancing: Distribute traffic across multiple servers",
          "Caching: Store frequently accessed data for faster retrieval",
          "Database Sharding: Partition data across multiple databases",
          "Replication: Master-slave or master-master for redundancy"
        ]
      },
      {
        title: "Design a URL Shortener",
        content: "Classic system design problem demonstrating key concepts.",
        keyPoints: [
          "Requirements: Generate short URL, redirect to original, analytics",
          "Capacity: Estimate reads/writes per second, storage needed",
          "API Design: POST /shorten, GET /{shortUrl}",
          "URL Generation: Base62 encoding, MD5 hash with collision handling",
          "Database: SQL for ACID, or NoSQL for scale",
          "Caching: Redis/Memcached for frequently accessed URLs",
          "Architecture: Load balancer → API servers → Cache → Database"
        ]
      },
      {
        title: "Design Twitter/Social Feed",
        content: "Design a system to handle millions of users posting and viewing content.",
        keyPoints: [
          "Functional Requirements: Post tweets, follow users, view feed",
          "Non-functional: Low latency, high availability, eventual consistency OK",
          "Feed Generation: Fan-out on write vs fan-out on read",
          "Fan-out on write: Precompute feeds, fast reads, slow writes for celebrities",
          "Fan-out on read: Compute feed on demand, slower reads, efficient storage",
          "Hybrid Approach: Fan-out for most users, on-demand for celebrities",
          "Storage: User data in SQL, tweets in NoSQL, timeline cache in Redis"
        ]
      },
      {
        title: "Distributed Systems Concepts",
        content: "Advanced topics for scaling systems across multiple machines.",
        keyPoints: [
          "Microservices: Independent services, own database, API communication",
          "Message Queues: Kafka, RabbitMQ for async communication",
          "Service Discovery: Consul, Eureka for finding service instances",
          "API Gateway: Single entry point, routing, authentication",
          "Rate Limiting: Token bucket, leaky bucket algorithms",
          "Consistent Hashing: Distribute data evenly across nodes",
          "Monitoring: Metrics (Prometheus), Logging (ELK), Tracing (Jaeger)"
        ]
      }
    ],
    practiceProblems: [
      { title: "Design Instagram", difficulty: "Hard", description: "Photo sharing with feeds and search" },
      { title: "Design Uber", difficulty: "Hard", description: "Real-time ride matching system" },
      { title: "Design YouTube", difficulty: "Hard", description: "Video streaming at scale" }
    ]
  },
  "multithreading": {
    overview: "Master concurrent programming in Java - essential for building high-performance applications.",
    sections: [
      {
        title: "Thread Basics",
        content: "Understanding threads, thread lifecycle, and basic thread creation.",
        codeExample: `// Creating Threads
public class ThreadDemo {
    // Method 1: Extend Thread
    static class MyThread extends Thread {
        public void run() {
            System.out.println("Thread running: " + getName());
        }
    }
    
    // Method 2: Implement Runnable (Preferred)
    static class MyRunnable implements Runnable {
        public void run() {
            System.out.println("Runnable running: " + 
                Thread.currentThread().getName());
        }
    }
    
    public static void main(String[] args) {
        // Start threads
        MyThread t1 = new MyThread();
        t1.start();
        
        Thread t2 = new Thread(new MyRunnable());
        t2.start();
        
        // Lambda with Runnable
        Thread t3 = new Thread(() -> {
            System.out.println("Lambda thread");
        });
        t3.start();
    }
}`,
        keyPoints: [
          "Thread States: New, Runnable, Running, Blocked, Waiting, Terminated",
          "start() creates new thread, run() executes in current thread",
          "Implement Runnable preferred over extending Thread",
          "join() waits for thread completion",
          "sleep() pauses thread execution"
        ]
      },
      {
        title: "Synchronization",
        content: "Prevent race conditions and ensure thread safety with synchronized blocks.",
        codeExample: `public class Counter {
    private int count = 0;
    
    // Synchronized method
    public synchronized void increment() {
        count++;
    }
    
    // Synchronized block (more granular)
    public void incrementBlock() {
        synchronized(this) {
            count++;
        }
    }
    
    public int getCount() {
        return count;
    }
}

// Usage with multiple threads
public class SyncDemo {
    public static void main(String[] args) throws InterruptedException {
        Counter counter = new Counter();
        
        // Create multiple threads incrementing counter
        Thread[] threads = new Thread[10];
        for (int i = 0; i < 10; i++) {
            threads[i] = new Thread(() -> {
                for (int j = 0; j < 1000; j++) {
                    counter.increment();
                }
            });
            threads[i].start();
        }
        
        // Wait for all threads
        for (Thread t : threads) {
            t.join();
        }
        
        System.out.println("Final count: " + counter.getCount());
    }
}`,
        keyPoints: [
          "synchronized keyword prevents concurrent access",
          "Every object has an intrinsic lock (monitor)",
          "Synchronized methods lock entire object",
          "Synchronized blocks can lock specific objects",
          "Avoid deadlocks: acquire locks in consistent order"
        ]
      },
      {
        title: "ExecutorService & Thread Pools",
        content: "Efficient thread management using thread pools instead of creating threads manually.",
        codeExample: `import java.util.concurrent.*;

public class ExecutorDemo {
    public static void main(String[] args) throws Exception {
        // Fixed thread pool
        ExecutorService executor = Executors.newFixedThreadPool(5);
        
        // Submit tasks
        for (int i = 0; i < 10; i++) {
            final int taskId = i;
            executor.submit(() -> {
                System.out.println("Task " + taskId + " by " + 
                    Thread.currentThread().getName());
                Thread.sleep(1000);
                return taskId * 2;
            });
        }
        
        // Callable with Future
        Future<Integer> future = executor.submit(() -> {
            Thread.sleep(2000);
            return 42;
        });
        
        // Get result (blocks until complete)
        Integer result = future.get();
        System.out.println("Result: " + result);
        
        // Shutdown
        executor.shutdown();
        executor.awaitTermination(1, TimeUnit.MINUTES);
    }
}`,
        keyPoints: [
          "ExecutorService manages thread pool lifecycle",
          "newFixedThreadPool(n): Fixed number of threads",
          "newCachedThreadPool(): Creates threads as needed",
          "Callable returns value, Runnable doesn't",
          "Future.get() retrieves result, blocks if not ready"
        ]
      },
      {
        title: "Concurrent Collections",
        content: "Thread-safe collections designed for concurrent access.",
        codeExample: `import java.util.concurrent.*;

public class ConcurrentCollectionsDemo {
    public static void main(String[] args) {
        // ConcurrentHashMap
        ConcurrentHashMap<String, Integer> map = new ConcurrentHashMap<>();
        map.put("key1", 100);
        map.putIfAbsent("key1", 200); // Won't update
        
        // CopyOnWriteArrayList (read-heavy scenarios)
        CopyOnWriteArrayList<String> list = new CopyOnWriteArrayList<>();
        list.add("item1");
        
        // BlockingQueue (Producer-Consumer)
        BlockingQueue<String> queue = new LinkedBlockingQueue<>();
        
        // Producer
        new Thread(() -> {
            try {
                queue.put("message1");
                queue.put("message2");
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }).start();
        
        // Consumer
        new Thread(() -> {
            try {
                String msg = queue.take(); // Blocks until available
                System.out.println("Received: " + msg);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }).start();
    }
}`,
        keyPoints: [
          "ConcurrentHashMap: Thread-safe, better than Hashtable",
          "CopyOnWriteArrayList: Copy on modification, great for reads",
          "BlockingQueue: Producer-consumer pattern, thread-safe queue",
          "Avoid Collections.synchronizedList() - poor performance"
        ]
      }
    ],
    practiceProblems: [
      { title: "Producer-Consumer", difficulty: "Medium", description: "Implement using BlockingQueue" },
      { title: "Thread-Safe Singleton", difficulty: "Medium", description: "Implement double-checked locking" },
      { title: "Parallel Array Sum", difficulty: "Easy", description: "Use ExecutorService to sum array" }
    ]
  }
};
