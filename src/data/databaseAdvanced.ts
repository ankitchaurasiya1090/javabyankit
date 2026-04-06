import { ContentSection } from "./courseContent";

export const databaseAdvancedSections: ContentSection[] = [
  {
    title: "7. Query Optimization Techniques",
    content: `**Why Query Optimization Matters:**
Slow queries are the #1 cause of application performance issues. A single unoptimized query can bring down an entire system.

**Key Optimization Strategies:**

**1. Use EXPLAIN / EXPLAIN ANALYZE:**
- Shows query execution plan
- Reveals table scans, index usage, join types
- Identify bottlenecks before they hit production

**2. Index Optimization:**
- Create indexes on WHERE, JOIN, ORDER BY columns
- Composite indexes: column order matters (leftmost prefix rule)
- Covering index: includes all columns query needs
- Don't over-index: each index slows INSERT/UPDATE

**3. Query Rewriting:**
- Replace subqueries with JOINs when possible
- Use EXISTS instead of IN for large subqueries
- Avoid SELECT * - select only needed columns
- Use LIMIT for pagination

**4. Common Anti-Patterns:**
- N+1 query problem (use JOIN or batch)
- Using functions on indexed columns (kills index usage)
- Implicit type conversions in WHERE clause
- Missing indexes on foreign keys`,
    codeExample: `-- EXPLAIN shows execution plan
EXPLAIN ANALYZE SELECT * FROM employees WHERE dept_id = 3;
-- Look for: Seq Scan (bad) vs Index Scan (good)

-- ===== INDEX OPTIMIZATION =====
-- Single column index
CREATE INDEX idx_emp_dept ON employees(dept_id);

-- Composite index (order matters!)
CREATE INDEX idx_emp_dept_salary ON employees(dept_id, salary);
-- Works for: WHERE dept_id = 3
-- Works for: WHERE dept_id = 3 AND salary > 50000
-- Does NOT work for: WHERE salary > 50000 (leftmost prefix rule)

-- Covering index (includes all needed columns)
CREATE INDEX idx_covering ON employees(dept_id, salary, name);
-- Query can be satisfied from index alone - no table lookup!

-- ===== QUERY REWRITING =====
-- BAD: Subquery (executes for each row)
SELECT * FROM employees 
WHERE dept_id IN (SELECT dept_id FROM departments WHERE location = 'NYC');

-- GOOD: JOIN (single execution)
SELECT e.* FROM employees e
JOIN departments d ON e.dept_id = d.dept_id
WHERE d.location = 'NYC';

-- BAD: Function on indexed column (index not used!)
SELECT * FROM employees WHERE YEAR(hire_date) = 2024;

-- GOOD: Range query (index used!)
SELECT * FROM employees 
WHERE hire_date >= '2024-01-01' AND hire_date < '2025-01-01';

-- ===== PAGINATION =====
-- BAD: OFFSET with large values (scans all skipped rows)
SELECT * FROM products ORDER BY id LIMIT 10 OFFSET 100000;

-- GOOD: Keyset/Cursor pagination (instant for any page)
SELECT * FROM products WHERE id > 100000 ORDER BY id LIMIT 10;

-- ===== N+1 PROBLEM =====
-- BAD: N+1 queries (1 query + N individual queries)
-- SELECT * FROM orders;  -- 1 query
-- For each order: SELECT * FROM products WHERE order_id = ?;  -- N queries

-- GOOD: Single JOIN query
SELECT o.*, p.name, p.price 
FROM orders o
JOIN order_items oi ON o.id = oi.order_id
JOIN products p ON oi.product_id = p.id;

-- ===== WINDOW FUNCTIONS FOR ANALYTICS =====
-- Rank employees by salary within department
SELECT name, dept_id, salary,
    RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) as salary_rank,
    AVG(salary) OVER (PARTITION BY dept_id) as dept_avg
FROM employees;

-- Running total
SELECT date, amount,
    SUM(amount) OVER (ORDER BY date) as running_total
FROM transactions;`,
    keyPoints: [
      "Always use EXPLAIN ANALYZE to check query execution plans",
      "Composite index: leftmost prefix rule determines usability",
      "Covering indexes eliminate table lookups for massive speed gains",
      "Replace correlated subqueries with JOINs when possible",
      "Use keyset pagination instead of OFFSET for large datasets",
      "Never apply functions on indexed columns in WHERE clause",
      "Window functions (RANK, ROW_NUMBER, SUM OVER) for analytics queries"
    ]
  },
  {
    title: "8. NoSQL Databases",
    content: `**When to Use NoSQL:**
NoSQL databases are designed for specific use cases where relational databases have limitations.

**Types of NoSQL Databases:**

**1. Document Store (MongoDB):**
- Stores JSON-like documents
- Flexible schema - each document can have different fields
- Best for: content management, user profiles, catalogs
- Query by any field, support for aggregation pipeline

**2. Key-Value Store (Redis):**
- Simple key → value pairs
- Blazing fast: all data in memory
- Best for: caching, sessions, rate limiting, leaderboards
- Data types: String, List, Set, Hash, Sorted Set

**3. Wide-Column Store (Cassandra):**
- Tables with flexible columns per row
- Designed for massive write throughput
- Best for: time-series data, IoT, event logging
- Linear scalability across nodes

**4. Graph Database (Neo4j):**
- Nodes and relationships as first-class citizens
- Best for: social networks, recommendations, fraud detection
- Cypher query language for graph traversal

**SQL vs NoSQL Decision:**
| Factor | SQL | NoSQL |
|--------|-----|-------|
| Schema | Fixed | Flexible |
| Scaling | Vertical | Horizontal |
| Joins | Excellent | Limited/None |
| ACID | Full | Varies |
| Best for | Complex queries | Simple, scalable reads/writes |`,
    codeExample: `// ===== MongoDB with Java =====
// Add dependency: org.mongodb:mongodb-driver-sync

// Connect and insert
MongoClient client = MongoClients.create("mongodb://localhost:27017");
MongoDatabase db = client.getDatabase("myapp");
MongoCollection<Document> users = db.getCollection("users");

// Insert document
Document user = new Document("name", "Alice")
    .append("email", "alice@example.com")
    .append("age", 28)
    .append("skills", Arrays.asList("Java", "Spring", "MongoDB"))
    .append("address", new Document("city", "NYC").append("zip", "10001"));
users.insertOne(user);

// Query
Document found = users.find(Filters.eq("name", "Alice")).first();
System.out.println(found.toJson());

// Complex query
List<Document> results = users.find(
    Filters.and(
        Filters.gte("age", 25),
        Filters.in("skills", "Java")
    )
).sort(Sorts.descending("age")).into(new ArrayList<>());

// Aggregation pipeline
List<Document> avgAge = users.aggregate(Arrays.asList(
    Aggregates.group("$department", Accumulators.avg("avgAge", "$age")),
    Aggregates.sort(Sorts.descending("avgAge"))
)).into(new ArrayList<>());

// ===== Redis with Java (Jedis) =====
// Add dependency: redis.clients:jedis

Jedis jedis = new Jedis("localhost", 6379);

// String operations
jedis.set("user:1:name", "Alice");
jedis.setex("session:abc", 3600, "user_data"); // Expires in 1 hour
String name = jedis.get("user:1:name");

// Hash (like HashMap)
jedis.hset("user:1", "name", "Alice");
jedis.hset("user:1", "email", "alice@example.com");
Map<String, String> userData = jedis.hgetAll("user:1");

// List (Queue/Stack)
jedis.rpush("queue:tasks", "task1", "task2", "task3");
String task = jedis.lpop("queue:tasks"); // FIFO

// Sorted Set (Leaderboard)
jedis.zadd("leaderboard", 100, "player1");
jedis.zadd("leaderboard", 250, "player2");
jedis.zadd("leaderboard", 150, "player3");
Set<String> top3 = jedis.zrevrange("leaderboard", 0, 2);
// [player2, player3, player1]

// ===== Spring Data MongoDB =====
@Document(collection = "products")
record Product(
    @Id String id,
    String name,
    double price,
    List<String> categories
) {}

interface ProductRepository extends MongoRepository<Product, String> {
    List<Product> findByPriceLessThan(double price);
    List<Product> findByCategoriesContaining(String category);
    
    @Query("{ 'price': { $gte: ?0, $lte: ?1 } }")
    List<Product> findByPriceRange(double min, double max);
}`,
    keyPoints: [
      "MongoDB: flexible schema, JSON documents, great for content and profiles",
      "Redis: in-memory key-value, blazing fast caching and sessions",
      "Cassandra: massive write throughput, time-series and IoT data",
      "Neo4j: graph relationships, social networks, recommendations",
      "Choose SQL for complex queries/joins, NoSQL for scalability/flexibility",
      "Spring Data provides repositories for MongoDB, Redis, Cassandra",
      "Redis data types: String, Hash, List, Set, Sorted Set"
    ]
  },
  {
    title: "9. Database Design Patterns",
    content: `**Essential Database Design Patterns:**

**1. Soft Delete Pattern:**
Instead of deleting rows, mark them as deleted with a flag and timestamp.
- Preserves data for audit and recovery
- Add is_deleted column + deleted_at timestamp
- Filter in queries: WHERE is_deleted = false

**2. Audit Trail Pattern:**
Track all changes to important data.
- Separate audit table with: who, what, when, old_value, new_value
- Use database triggers or application-level interceptors
- Essential for compliance (HIPAA, SOX, GDPR)

**3. Multi-Tenancy Patterns:**
- Shared database, shared schema (row-level isolation with tenant_id)
- Shared database, separate schemas
- Separate databases per tenant

**4. Event Sourcing:**
Store all changes as a sequence of events instead of current state.
- Full history of all changes
- Rebuild state by replaying events
- Used in banking, financial systems

**5. CQRS (Command Query Responsibility Segregation):**
Separate read and write models.
- Write model: normalized, consistent
- Read model: denormalized, optimized for queries`,
    codeExample: `-- ===== SOFT DELETE PATTERN =====
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    is_deleted BOOLEAN DEFAULT FALSE,
    deleted_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Soft delete (not actual DELETE)
UPDATE users SET is_deleted = TRUE, deleted_at = NOW() WHERE id = 42;

-- Query only active users
CREATE VIEW active_users AS
SELECT * FROM users WHERE is_deleted = FALSE;

-- ===== AUDIT TRAIL PATTERN =====
CREATE TABLE audit_log (
    id SERIAL PRIMARY KEY,
    table_name VARCHAR(50) NOT NULL,
    record_id INT NOT NULL,
    action VARCHAR(10) NOT NULL, -- INSERT, UPDATE, DELETE
    old_values JSONB,
    new_values JSONB,
    changed_by VARCHAR(100),
    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Trigger for automatic audit logging
CREATE OR REPLACE FUNCTION audit_trigger()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO audit_log (table_name, record_id, action, old_values, new_values, changed_by)
    VALUES (
        TG_TABLE_NAME,
        COALESCE(NEW.id, OLD.id),
        TG_OP,
        CASE WHEN TG_OP = 'DELETE' OR TG_OP = 'UPDATE' 
             THEN to_jsonb(OLD) ELSE NULL END,
        CASE WHEN TG_OP = 'INSERT' OR TG_OP = 'UPDATE' 
             THEN to_jsonb(NEW) ELSE NULL END,
        current_user
    );
    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER users_audit
AFTER INSERT OR UPDATE OR DELETE ON users
FOR EACH ROW EXECUTE FUNCTION audit_trigger();

-- ===== MULTI-TENANCY (Row-Level) =====
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    tenant_id UUID NOT NULL,
    customer_name VARCHAR(100),
    total DECIMAL(10,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_orders_tenant ON orders(tenant_id);

-- Row-Level Security
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation ON orders
    USING (tenant_id = current_setting('app.tenant_id')::UUID);

-- ===== OPTIMISTIC LOCKING =====
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    price DECIMAL(10,2),
    stock INT,
    version INT DEFAULT 0 -- Version for optimistic locking
);

-- Update with version check
UPDATE products 
SET stock = stock - 1, version = version + 1
WHERE id = 42 AND version = 5;
-- If 0 rows affected -> concurrent modification detected!`,
    keyPoints: [
      "Soft Delete: mark deleted instead of removing, enables recovery",
      "Audit Trail: triggers or interceptors to log all data changes",
      "Row-Level Security: tenant isolation in multi-tenant systems",
      "Optimistic Locking: version column prevents concurrent modification",
      "Event Sourcing: store events, not state - full history",
      "CQRS: separate read/write models for performance optimization",
      "Choose pattern based on compliance, scale, and recovery needs"
    ]
  },
  {
    title: "10. Advanced SQL Techniques",
    content: `**Power SQL Techniques for Interviews and Production:**

**1. Window Functions:**
- ROW_NUMBER(): Sequential numbering
- RANK() / DENSE_RANK(): Ranking with/without gaps
- LAG() / LEAD(): Access previous/next row values
- SUM/AVG/COUNT OVER(): Running aggregates
- NTILE(): Divide rows into N groups

**2. Common Table Expressions (CTEs):**
- WITH clause for readable, reusable subqueries
- Recursive CTEs for hierarchical data (org charts, trees)

**3. PIVOT/UNPIVOT:**
- Transform rows to columns and vice versa
- CASE WHEN for cross-tab reports

**4. JSON Operations:**
- Store and query JSON in PostgreSQL
- JSON functions: jsonb_extract_path, jsonb_array_elements

**5. Upsert (INSERT ON CONFLICT):**
- Insert or update in a single statement
- Eliminates race conditions`,
    codeExample: `-- ===== WINDOW FUNCTIONS =====
-- ROW_NUMBER: Top 3 salaries per department
WITH ranked AS (
    SELECT name, department, salary,
        ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) as rn
    FROM employees
)
SELECT * FROM ranked WHERE rn <= 3;

-- LAG/LEAD: Compare with previous/next row
SELECT date, revenue,
    LAG(revenue) OVER (ORDER BY date) as prev_day_revenue,
    revenue - LAG(revenue) OVER (ORDER BY date) as daily_change,
    LEAD(revenue) OVER (ORDER BY date) as next_day_revenue
FROM daily_sales;

-- Running total and moving average
SELECT date, amount,
    SUM(amount) OVER (ORDER BY date) as running_total,
    AVG(amount) OVER (ORDER BY date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) 
        as moving_avg_7day
FROM transactions;

-- ===== RECURSIVE CTE (Org Chart) =====
WITH RECURSIVE org_chart AS (
    -- Base case: CEO (no manager)
    SELECT id, name, manager_id, 1 as level
    FROM employees WHERE manager_id IS NULL
    
    UNION ALL
    
    -- Recursive case: employees under their managers
    SELECT e.id, e.name, e.manager_id, oc.level + 1
    FROM employees e
    JOIN org_chart oc ON e.manager_id = oc.id
)
SELECT REPEAT('  ', level - 1) || name as org_tree, level
FROM org_chart ORDER BY level;

-- ===== PIVOT with CASE WHEN =====
-- Monthly sales report by product
SELECT product_name,
    SUM(CASE WHEN EXTRACT(MONTH FROM sale_date) = 1 THEN amount ELSE 0 END) as jan,
    SUM(CASE WHEN EXTRACT(MONTH FROM sale_date) = 2 THEN amount ELSE 0 END) as feb,
    SUM(CASE WHEN EXTRACT(MONTH FROM sale_date) = 3 THEN amount ELSE 0 END) as mar
FROM sales
GROUP BY product_name;

-- ===== UPSERT =====
INSERT INTO user_settings (user_id, theme, language)
VALUES (42, 'dark', 'en')
ON CONFLICT (user_id) 
DO UPDATE SET theme = EXCLUDED.theme, language = EXCLUDED.language;

-- ===== JSON Operations (PostgreSQL) =====
CREATE TABLE events (
    id SERIAL PRIMARY KEY,
    data JSONB NOT NULL
);

INSERT INTO events (data) VALUES 
('{"type": "purchase", "amount": 99.99, "items": ["laptop", "mouse"]}');

-- Query JSON fields
SELECT data->>'type' as event_type,
       (data->>'amount')::decimal as amount,
       jsonb_array_length(data->'items') as item_count
FROM events
WHERE data->>'type' = 'purchase' 
  AND (data->>'amount')::decimal > 50;

-- ===== MERGE / Conditional Logic =====
-- Find consecutive login days (streak)
WITH login_groups AS (
    SELECT user_id, login_date,
        login_date - ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date) 
            * INTERVAL '1 day' as group_id
    FROM user_logins
)
SELECT user_id, COUNT(*) as streak_length,
    MIN(login_date) as streak_start
FROM login_groups
GROUP BY user_id, group_id
HAVING COUNT(*) >= 3
ORDER BY streak_length DESC;`,
    keyPoints: [
      "Window functions: PARTITION BY groups, ORDER BY sorts within groups",
      "ROW_NUMBER vs RANK vs DENSE_RANK: numbering vs ranking with gaps",
      "LAG/LEAD: access previous/next row without self-join",
      "Recursive CTEs: essential for hierarchical/tree data",
      "UPSERT (ON CONFLICT): atomic insert-or-update, prevents race conditions",
      "JSONB in PostgreSQL: flexible schema within relational database",
      "These SQL techniques are heavily tested in senior engineering interviews"
    ]
  }
];
