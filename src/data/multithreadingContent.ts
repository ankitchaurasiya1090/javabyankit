import type { TopicContent } from "./courseContent";

export const multithreadingContent: TopicContent = {
  overview: "Master Java multithreading and concurrency from basics to advanced patterns. Learn thread creation, synchronization, ExecutorService, concurrent collections, CompletableFuture, and solve classic concurrency problems.",
  sections: [
    {
      title: "1. Introduction to Threads & Creating Threads",
      content: `A thread is a lightweight subprocess - the smallest unit of processing. Java supports multithreading natively.

**Thread vs Process:**
- Process: independent, separate memory space
- Thread: lightweight, shares memory with other threads in same process

**Two Ways to Create Threads:**
1. Extend Thread class
2. Implement Runnable interface (preferred)
3. Implement Callable interface (returns result)

**Real-World Use Case:** Web servers handle each request in a separate thread so multiple users are served simultaneously.`,
      codeExample: `// ===== METHOD 1: Extend Thread =====
class MyThread extends Thread {
    public void run() {
        for (int i = 1; i <= 5; i++) {
            System.out.println(Thread.currentThread().getName() + ": " + i);
            try { Thread.sleep(500); } catch (InterruptedException e) {}
        }
    }
}

// ===== METHOD 2: Implement Runnable (Preferred) =====
class MyRunnable implements Runnable {
    public void run() {
        System.out.println("Running in: " + Thread.currentThread().getName());
    }
}

// ===== METHOD 3: Lambda (Java 8+) =====
public class ThreadDemo {
    public static void main(String[] args) {
        // Method 1
        MyThread t1 = new MyThread();
        t1.setName("Thread-A");
        t1.start(); // start(), NOT run()!
        
        // Method 2
        Thread t2 = new Thread(new MyRunnable(), "Thread-B");
        t2.start();
        
        // Method 3: Lambda
        Thread t3 = new Thread(() -> {
            System.out.println("Lambda thread: " + Thread.currentThread().getName());
        }, "Thread-C");
        t3.start();
        
        System.out.println("Main thread: " + Thread.currentThread().getName());
    }
}
// Output: Threads run concurrently, order may vary!`,
      keyPoints: [
        "Always call start(), not run() - run() executes in current thread",
        "Implement Runnable over extending Thread (allows extending other class)",
        "Lambda syntax is cleanest for simple tasks",
        "Thread.currentThread().getName() identifies which thread is running",
        "Thread.sleep() pauses execution (throws InterruptedException)"
      ]
    },
    {
      title: "2. Thread Lifecycle & States",
      content: `Every thread goes through defined states during its life:

**Thread States:**
1. **NEW** - Thread created, not yet started
2. **RUNNABLE** - Ready to run, waiting for CPU time
3. **RUNNING** - Actually executing (subset of RUNNABLE in Java)
4. **BLOCKED** - Waiting to acquire a monitor lock
5. **WAITING** - Waiting indefinitely (wait(), join())
6. **TIMED_WAITING** - Waiting for specified time (sleep(), wait(timeout))
7. **TERMINATED** - Execution completed or exception thrown

**State Transitions:**
- NEW → RUNNABLE: start()
- RUNNABLE → RUNNING: Thread scheduler
- RUNNING → BLOCKED: Waiting for synchronized lock
- RUNNING → WAITING: wait(), join()
- RUNNING → TIMED_WAITING: sleep(ms), wait(ms)
- WAITING → RUNNABLE: notify(), notifyAll()
- RUNNING → TERMINATED: run() completes`,
      codeExample: `public class ThreadLifecycleDemo {
    public static void main(String[] args) throws InterruptedException {
        Thread thread = new Thread(() -> {
            System.out.println("State inside run: " + Thread.currentThread().getState());
            try {
                Thread.sleep(2000); // TIMED_WAITING
            } catch (InterruptedException e) {}
        });
        
        System.out.println("After creation: " + thread.getState());   // NEW
        
        thread.start();
        System.out.println("After start: " + thread.getState());      // RUNNABLE
        
        Thread.sleep(100);
        System.out.println("After sleep: " + thread.getState());      // TIMED_WAITING
        
        thread.join(); // Main waits for thread to finish
        System.out.println("After join: " + thread.getState());       // TERMINATED
    }
}
// Output:
// After creation: NEW
// After start: RUNNABLE
// State inside run: RUNNABLE
// After sleep: TIMED_WAITING
// After join: TERMINATED

// ===== Thread Priority =====
Thread high = new Thread(() -> { /* task */ });
high.setPriority(Thread.MAX_PRIORITY);  // 10
high.start();

Thread low = new Thread(() -> { /* task */ });
low.setPriority(Thread.MIN_PRIORITY);   // 1
low.start();
// Priority is a HINT to scheduler, not guaranteed!

// ===== Daemon Threads =====
Thread daemon = new Thread(() -> {
    while (true) { System.out.println("Background task..."); }
});
daemon.setDaemon(true); // Must set BEFORE start()
daemon.start();
// JVM exits when only daemon threads remain`,
      keyPoints: [
        "Thread.getState() returns current state as an enum",
        "join() makes current thread wait until target thread finishes",
        "Priority is a hint (1-10), not a guarantee",
        "Daemon threads don't prevent JVM from exiting",
        "setDaemon(true) must be called before start()"
      ]
    },
    {
      title: "3. Synchronization & Thread Safety",
      content: `When multiple threads access shared data, race conditions can occur. Synchronization ensures only one thread accesses critical sections at a time.

**Race Condition:** Two threads read/write shared variable simultaneously, causing incorrect results.

**Solutions:**
1. **synchronized keyword** - method or block level
2. **ReentrantLock** - more flexible locking
3. **Atomic variables** - lock-free thread safety
4. **volatile keyword** - visibility guarantee

**Real-World Example:** Two ATM machines withdrawing from same account simultaneously.`,
      codeExample: `// ===== RACE CONDITION (BUG!) =====
class UnsafeCounter {
    private int count = 0;
    public void increment() { count++; } // NOT atomic!
    // count++ = read → increment → write (3 steps!)
}

// ===== FIX 1: Synchronized Method =====
class SafeCounter {
    private int count = 0;
    public synchronized void increment() { count++; }
    public synchronized int getCount() { return count; }
}

// ===== FIX 2: Synchronized Block (Better granularity) =====
class BetterCounter {
    private int count = 0;
    private final Object lock = new Object();
    
    public void increment() {
        synchronized (lock) {
            count++;
        }
    }
}

// ===== FIX 3: Atomic Variables (Lock-free!) =====
import java.util.concurrent.atomic.AtomicInteger;

class AtomicCounter {
    private AtomicInteger count = new AtomicInteger(0);
    public void increment() { count.incrementAndGet(); } // Atomic CAS
    public int getCount() { return count.get(); }
}

// ===== DEMO =====
public class SyncDemo {
    public static void main(String[] args) throws InterruptedException {
        AtomicCounter counter = new AtomicCounter();
        
        Thread t1 = new Thread(() -> {
            for (int i = 0; i < 10000; i++) counter.increment();
        });
        Thread t2 = new Thread(() -> {
            for (int i = 0; i < 10000; i++) counter.increment();
        });
        
        t1.start(); t2.start();
        t1.join(); t2.join();
        
        System.out.println("Count: " + counter.getCount()); // Always 20000
    }
}`,
      keyPoints: [
        "Race condition: shared mutable state + concurrent access = bugs",
        "synchronized ensures mutual exclusion (mutex)",
        "Prefer synchronized blocks over methods for better granularity",
        "AtomicInteger uses CAS (Compare-And-Swap) - no locking needed",
        "volatile ensures visibility but NOT atomicity"
      ]
    },
    {
      title: "4. Wait, Notify & Producer-Consumer Pattern",
      content: `Inter-thread communication using wait(), notify(), and notifyAll() enables cooperative multithreading.

**Rules:**
- Must be called from within synchronized block
- wait() releases the lock and pauses thread
- notify() wakes up ONE waiting thread
- notifyAll() wakes up ALL waiting threads

**Producer-Consumer:** Classic pattern where producers add items to a queue and consumers remove them, coordinating via wait/notify.`,
      codeExample: `// ===== PRODUCER-CONSUMER with wait/notify =====
import java.util.LinkedList;
import java.util.Queue;

class SharedBuffer {
    private final Queue<Integer> queue = new LinkedList<>();
    private final int capacity;
    
    public SharedBuffer(int capacity) { this.capacity = capacity; }
    
    public synchronized void produce(int item) throws InterruptedException {
        while (queue.size() == capacity) {
            System.out.println("Buffer full! Producer waiting...");
            wait(); // Release lock + wait
        }
        queue.add(item);
        System.out.println("Produced: " + item + " | Size: " + queue.size());
        notifyAll(); // Wake consumers
    }
    
    public synchronized int consume() throws InterruptedException {
        while (queue.isEmpty()) {
            System.out.println("Buffer empty! Consumer waiting...");
            wait(); // Release lock + wait
        }
        int item = queue.poll();
        System.out.println("Consumed: " + item + " | Size: " + queue.size());
        notifyAll(); // Wake producers
        return item;
    }
}

public class ProducerConsumerDemo {
    public static void main(String[] args) {
        SharedBuffer buffer = new SharedBuffer(5);
        
        // Producer thread
        Thread producer = new Thread(() -> {
            for (int i = 1; i <= 10; i++) {
                try { buffer.produce(i); Thread.sleep(100); }
                catch (InterruptedException e) {}
            }
        }, "Producer");
        
        // Consumer thread
        Thread consumer = new Thread(() -> {
            for (int i = 1; i <= 10; i++) {
                try { buffer.consume(); Thread.sleep(200); }
                catch (InterruptedException e) {}
            }
        }, "Consumer");
        
        producer.start();
        consumer.start();
    }
}`,
      keyPoints: [
        "Always call wait() in a while loop, not if (spurious wakeups)",
        "wait() releases the lock, sleep() does NOT",
        "Prefer notifyAll() over notify() to avoid missed signals",
        "Producer-Consumer is a classic interview question",
        "BlockingQueue in java.util.concurrent handles this automatically"
      ]
    },
    {
      title: "5. ExecutorService & Thread Pools",
      content: `Creating threads manually is expensive. Thread pools reuse threads for better performance.

**ExecutorService Types:**
1. **FixedThreadPool(n)** - Fixed number of threads
2. **CachedThreadPool()** - Creates threads as needed, reuses idle ones
3. **SingleThreadExecutor()** - Single worker thread
4. **ScheduledThreadPool(n)** - For scheduled/periodic tasks

**Why Thread Pools?**
- Reuse threads (avoid creation overhead)
- Control max concurrent threads
- Built-in task queue
- Graceful shutdown`,
      codeExample: `import java.util.concurrent.*;
import java.util.List;
import java.util.ArrayList;

public class ExecutorDemo {
    public static void main(String[] args) throws Exception {
        // ===== Fixed Thread Pool =====
        ExecutorService executor = Executors.newFixedThreadPool(3);
        
        // Submit Runnable (no return value)
        executor.submit(() -> {
            System.out.println("Task 1: " + Thread.currentThread().getName());
        });
        
        // Submit Callable (returns value)
        Future<String> future = executor.submit(() -> {
            Thread.sleep(1000);
            return "Result from " + Thread.currentThread().getName();
        });
        System.out.println("Future result: " + future.get()); // Blocks until done
        
        // ===== Multiple Tasks =====
        List<Future<Integer>> futures = new ArrayList<>();
        for (int i = 1; i <= 10; i++) {
            final int taskId = i;
            futures.add(executor.submit(() -> {
                Thread.sleep(500);
                return taskId * taskId;
            }));
        }
        
        for (Future<Integer> f : futures) {
            System.out.println("Result: " + f.get());
        }
        
        // ===== Scheduled Executor =====
        ScheduledExecutorService scheduler = Executors.newScheduledThreadPool(2);
        
        // Run after 2 seconds delay
        scheduler.schedule(() -> System.out.println("Delayed task!"), 2, TimeUnit.SECONDS);
        
        // Run every 3 seconds
        scheduler.scheduleAtFixedRate(() -> {
            System.out.println("Periodic task: " + System.currentTimeMillis());
        }, 0, 3, TimeUnit.SECONDS);
        
        // ===== ALWAYS shutdown! =====
        executor.shutdown(); // No new tasks, finish existing
        executor.awaitTermination(10, TimeUnit.SECONDS);
        // executor.shutdownNow(); // Interrupt running tasks
    }
}`,
      keyPoints: [
        "Always use ExecutorService instead of creating threads manually",
        "FixedThreadPool(n): best for known workload with n = CPU cores",
        "Future.get() blocks until result is available",
        "Always call shutdown() to release resources",
        "Callable returns a value, Runnable does not"
      ]
    },
    {
      title: "6. ReentrantLock & ReadWriteLock",
      content: `java.util.concurrent.locks provides more flexible locking than synchronized.

**ReentrantLock advantages over synchronized:**
- tryLock() - non-blocking attempt
- lockInterruptibly() - can be interrupted
- Fairness policy (FIFO ordering)
- Multiple Condition objects

**ReadWriteLock:**
- Multiple readers can access simultaneously
- Writers get exclusive access
- Best when reads >> writes (e.g., caching)`,
      codeExample: `import java.util.concurrent.locks.*;

// ===== ReentrantLock =====
class BankAccount {
    private double balance;
    private final ReentrantLock lock = new ReentrantLock();
    
    public BankAccount(double balance) { this.balance = balance; }
    
    public void withdraw(double amount) {
        lock.lock();
        try {
            if (balance >= amount) {
                System.out.println(Thread.currentThread().getName() + " withdrawing: $" + amount);
                Thread.sleep(100); // Simulate processing
                balance -= amount;
                System.out.println("Remaining: $" + balance);
            } else {
                System.out.println("Insufficient funds!");
            }
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        } finally {
            lock.unlock(); // ALWAYS in finally!
        }
    }
    
    public boolean tryWithdraw(double amount) {
        if (lock.tryLock()) { // Non-blocking!
            try {
                balance -= amount;
                return true;
            } finally {
                lock.unlock();
            }
        }
        return false; // Lock not available
    }
}

// ===== ReadWriteLock =====
class ThreadSafeCache<K, V> {
    private final Map<K, V> cache = new HashMap<>();
    private final ReadWriteLock rwLock = new ReentrantReadWriteLock();
    
    public V get(K key) {
        rwLock.readLock().lock(); // Multiple readers allowed
        try {
            return cache.get(key);
        } finally {
            rwLock.readLock().unlock();
        }
    }
    
    public void put(K key, V value) {
        rwLock.writeLock().lock(); // Exclusive access
        try {
            cache.put(key, value);
        } finally {
            rwLock.writeLock().unlock();
        }
    }
}`,
      keyPoints: [
        "Always unlock in finally block to prevent deadlocks",
        "tryLock() returns false if lock unavailable (non-blocking)",
        "ReadWriteLock: readers share, writers exclusive",
        "ReentrantLock(true) enables fair ordering (FIFO)",
        "Prefer synchronized for simple cases, Lock for complex scenarios"
      ]
    },
    {
      title: "7. Concurrent Collections",
      content: `java.util.concurrent provides thread-safe collections that outperform synchronized wrappers.

**Key Collections:**
1. **ConcurrentHashMap** - Segment-level locking (not whole map)
2. **CopyOnWriteArrayList** - Copy on write, great for read-heavy
3. **BlockingQueue** - Thread-safe queue with blocking operations
4. **ConcurrentLinkedQueue** - Lock-free thread-safe queue

**Why not Collections.synchronizedMap()?**
- Locks entire collection for every operation
- ConcurrentHashMap locks only affected segment = much better performance`,
      codeExample: `import java.util.concurrent.*;

// ===== ConcurrentHashMap =====
ConcurrentHashMap<String, Integer> map = new ConcurrentHashMap<>();
map.put("visits", 0);

// Atomic operations (no external synchronization needed!)
map.computeIfAbsent("newKey", k -> 42);
map.merge("visits", 1, Integer::sum); // Atomic increment

// ===== BlockingQueue (Producer-Consumer made easy!) =====
BlockingQueue<String> queue = new LinkedBlockingQueue<>(10);

// Producer
Thread producer = new Thread(() -> {
    try {
        for (int i = 0; i < 20; i++) {
            queue.put("Item-" + i); // Blocks if full
            System.out.println("Produced: Item-" + i);
        }
    } catch (InterruptedException e) {}
});

// Consumer
Thread consumer = new Thread(() -> {
    try {
        for (int i = 0; i < 20; i++) {
            String item = queue.take(); // Blocks if empty
            System.out.println("Consumed: " + item);
        }
    } catch (InterruptedException e) {}
});

producer.start();
consumer.start();

// ===== CopyOnWriteArrayList =====
// Perfect for event listeners (read-heavy, rare writes)
CopyOnWriteArrayList<String> listeners = new CopyOnWriteArrayList<>();
listeners.add("listener1");
listeners.add("listener2");

// Safe to iterate while modifying!
for (String listener : listeners) {
    // No ConcurrentModificationException
    System.out.println(listener);
}`,
      keyPoints: [
        "ConcurrentHashMap uses segment locking - much faster than Hashtable",
        "BlockingQueue.put() blocks when full, take() blocks when empty",
        "CopyOnWriteArrayList: safe iteration, expensive writes",
        "Never use Hashtable or Vector - use concurrent alternatives",
        "ConcurrentHashMap does NOT allow null keys or values"
      ]
    },
    {
      title: "8. CompletableFuture & Async Programming",
      content: `CompletableFuture (Java 8+) provides powerful async programming with chaining, combining, and error handling.

**Key Operations:**
- **supplyAsync()** - Run async task that returns value
- **thenApply()** - Transform result
- **thenAccept()** - Consume result
- **thenCombine()** - Combine two futures
- **exceptionally()** - Handle errors
- **allOf()** - Wait for all futures`,
      codeExample: `import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class CompletableFutureDemo {
    static ExecutorService executor = Executors.newFixedThreadPool(4);
    
    public static void main(String[] args) {
        // ===== Basic Async =====
        CompletableFuture<String> future = CompletableFuture.supplyAsync(() -> {
            sleep(1000);
            return "Hello from async!";
        }, executor);
        
        // ===== Chaining (Pipeline) =====
        CompletableFuture<String> pipeline = CompletableFuture
            .supplyAsync(() -> fetchUserFromDB("user123"))
            .thenApply(user -> fetchOrdersForUser(user))
            .thenApply(orders -> generateReport(orders))
            .exceptionally(ex -> "Error: " + ex.getMessage());
        
        System.out.println(pipeline.join()); // Blocks for result
        
        // ===== Combining Two Futures =====
        CompletableFuture<String> priceFuture = CompletableFuture
            .supplyAsync(() -> fetchPrice("AAPL"));
        CompletableFuture<String> newsFuture = CompletableFuture
            .supplyAsync(() -> fetchNews("AAPL"));
        
        CompletableFuture<String> combined = priceFuture
            .thenCombine(newsFuture, (price, news) -> 
                "Price: " + price + ", News: " + news);
        
        // ===== Wait for Multiple =====
        CompletableFuture<Void> allDone = CompletableFuture.allOf(
            CompletableFuture.supplyAsync(() -> callServiceA()),
            CompletableFuture.supplyAsync(() -> callServiceB()),
            CompletableFuture.supplyAsync(() -> callServiceC())
        );
        allDone.join(); // Wait for all 3
        
        // ===== Error Handling =====
        CompletableFuture<String> withRecovery = CompletableFuture
            .supplyAsync(() -> riskyOperation())
            .exceptionally(ex -> "Fallback value")
            .thenApply(result -> "Final: " + result);
        
        executor.shutdown();
    }
    
    static String fetchUserFromDB(String id) { return "User-" + id; }
    static String fetchOrdersForUser(String user) { return "Orders for " + user; }
    static String generateReport(String data) { return "Report: " + data; }
    static String fetchPrice(String s) { return "$150"; }
    static String fetchNews(String s) { return "Earnings beat"; }
    static String callServiceA() { return "A"; }
    static String callServiceB() { return "B"; }
    static String callServiceC() { return "C"; }
    static String riskyOperation() { throw new RuntimeException("Oops"); }
    static void sleep(long ms) { try { Thread.sleep(ms); } catch(Exception e) {} }
}`,
      keyPoints: [
        "supplyAsync for async tasks that return values, runAsync for void",
        "thenApply transforms, thenAccept consumes, thenRun runs next task",
        "exceptionally handles errors in the chain",
        "allOf waits for multiple futures, anyOf returns first completed",
        "Use custom executor for production (not ForkJoinPool.commonPool())"
      ]
    },
    {
      title: "9. Volatile, Atomic Variables & CAS",
      content: `**volatile keyword:**
- Ensures visibility: changes by one thread are immediately visible to others
- Prevents instruction reordering
- Does NOT provide atomicity (compound operations still unsafe)

**Atomic Variables:**
- AtomicInteger, AtomicLong, AtomicBoolean, AtomicReference
- Use CAS (Compare-And-Swap) - hardware-level atomic operation
- Lock-free, better performance than synchronized

**CAS Algorithm:**
Compare current value with expected → if equal, swap with new value → if not, retry`,
      codeExample: `import java.util.concurrent.atomic.*;

// ===== volatile - Visibility Only =====
class VolatileExample {
    private volatile boolean running = true; // Visible to all threads
    
    public void start() {
        new Thread(() -> {
            while (running) { // Without volatile, may never see change!
                // do work
            }
            System.out.println("Stopped!");
        }).start();
    }
    
    public void stop() { running = false; } // Immediately visible
}

// ===== Atomic Variables =====
class AtomicDemo {
    private AtomicInteger counter = new AtomicInteger(0);
    private AtomicLong total = new AtomicLong(0);
    private AtomicBoolean flag = new AtomicBoolean(false);
    private AtomicReference<String> ref = new AtomicReference<>("initial");
    
    public void demonstrate() {
        // Atomic operations
        counter.incrementAndGet();        // ++counter
        counter.getAndIncrement();        // counter++
        counter.addAndGet(5);             // counter += 5
        counter.compareAndSet(6, 100);    // CAS: if 6 then set 100
        
        // Atomic update with function
        counter.updateAndGet(x -> x * 2);
        counter.accumulateAndGet(10, Math::max);
        
        // AtomicReference for objects
        ref.compareAndSet("initial", "updated");
    }
}

// ===== LongAdder (High contention) =====
import java.util.concurrent.atomic.LongAdder;

class HighPerformanceCounter {
    // Better than AtomicLong under high contention
    private LongAdder adder = new LongAdder();
    
    public void increment() { adder.increment(); }
    public long getCount() { return adder.sum(); }
}`,
      keyPoints: [
        "volatile = visibility guarantee, NOT atomicity",
        "Use volatile for simple flags (boolean running)",
        "AtomicInteger for thread-safe counters without locks",
        "CAS is lock-free: compare expected value, swap if match",
        "LongAdder outperforms AtomicLong under high contention"
      ]
    },
    {
      title: "10. Deadlocks, Livelocks & Starvation",
      content: `**Deadlock:** Two threads each hold a lock the other needs → both wait forever.

**Conditions for Deadlock (ALL must hold):**
1. Mutual Exclusion - resource held exclusively
2. Hold and Wait - hold one, wait for another
3. No Preemption - can't force release
4. Circular Wait - T1→T2→T1

**Prevention:**
- Lock ordering (always acquire in same order)
- tryLock() with timeout
- Avoid nested locks

**Livelock:** Threads keep changing state in response to each other but make no progress.
**Starvation:** Thread never gets CPU time (low priority, unfair locks).`,
      codeExample: `// ===== DEADLOCK EXAMPLE =====
class DeadlockDemo {
    private final Object lockA = new Object();
    private final Object lockB = new Object();
    
    public void method1() {
        synchronized (lockA) {          // Thread 1: holds lockA
            System.out.println("Thread 1: holding lockA");
            synchronized (lockB) {      // Thread 1: waiting for lockB
                System.out.println("Thread 1: holding lockA & lockB");
            }
        }
    }
    
    public void method2() {
        synchronized (lockB) {          // Thread 2: holds lockB
            System.out.println("Thread 2: holding lockB");
            synchronized (lockA) {      // Thread 2: waiting for lockA 💀
                System.out.println("Thread 2: holding lockA & lockB");
            }
        }
    }
}

// ===== FIX 1: Consistent Lock Ordering =====
class NoDeadlock {
    private final Object lockA = new Object();
    private final Object lockB = new Object();
    
    public void method1() {
        synchronized (lockA) {      // Always lockA first
            synchronized (lockB) {
                // safe
            }
        }
    }
    
    public void method2() {
        synchronized (lockA) {      // Always lockA first (same order!)
            synchronized (lockB) {
                // safe
            }
        }
    }
}

// ===== FIX 2: tryLock with Timeout =====
class TryLockDemo {
    private final ReentrantLock lock1 = new ReentrantLock();
    private final ReentrantLock lock2 = new ReentrantLock();
    
    public void safeMethod() {
        try {
            if (lock1.tryLock(1, TimeUnit.SECONDS)) {
                try {
                    if (lock2.tryLock(1, TimeUnit.SECONDS)) {
                        try {
                            // Both locks acquired safely
                        } finally { lock2.unlock(); }
                    }
                } finally { lock1.unlock(); }
            }
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }
}

// ===== DETECT DEADLOCK =====
// jstack <pid>  → shows thread dump with deadlock info
// ThreadMXBean bean = ManagementFactory.getThreadMXBean();
// long[] deadlocked = bean.findDeadlockedThreads();`,
      keyPoints: [
        "Deadlock needs ALL 4 conditions - break any one to prevent",
        "Lock ordering is the simplest prevention strategy",
        "tryLock() with timeout prevents indefinite waiting",
        "jstack tool detects deadlocks in running JVM",
        "ThreadMXBean.findDeadlockedThreads() detects programmatically"
      ]
    }
  ],
  practiceProblems: [
    { title: "Producer-Consumer with BlockingQueue", difficulty: "Easy", description: "Implement producer-consumer using LinkedBlockingQueue with multiple producers and consumers" },
    { title: "Thread-Safe Singleton", difficulty: "Easy", description: "Implement double-checked locking singleton with volatile" },
    { title: "Dining Philosophers Problem", difficulty: "Medium", description: "Solve the classic dining philosophers problem avoiding deadlock" },
    { title: "Parallel File Downloader", difficulty: "Medium", description: "Download multiple files concurrently using ExecutorService and Future" },
    { title: "Thread-Safe LRU Cache", difficulty: "Hard", description: "Build a concurrent LRU cache using ReentrantReadWriteLock" },
    { title: "Async Pipeline with CompletableFuture", difficulty: "Medium", description: "Build a data processing pipeline: fetch → transform → aggregate using CompletableFuture chains" }
  ]
};
