// 30 System Design concepts — content adapted from algomaster.io's "30 System Design Concepts"
// (knowledge framing). All explanations rewritten in our own words.

export type SDConcept = {
  id: string;
  name: string;
  emoji: string;
  tagline: string;
  category:
    | "Fundamentals"
    | "Databases"
    | "Caching"
    | "Networking"
    | "Scalability"
    | "Messaging"
    | "Reliability"
    | "Security";
  theory: string;
  whenToUse: string[];
  example: string;
  tradeoffs: string[];
};

export const systemDesignConcepts: SDConcept[] = [
  {
    id: "client-server",
    name: "Client–Server Model",
    emoji: "🖥️",
    category: "Fundamentals",
    tagline: "The request/response backbone of every modern app.",
    theory:
      "A client (browser, app) sends a request over a network to a server which holds resources or business logic and returns a response. Servers are typically long-running, identifiable by a DNS name, and reachable on a known port.",
    whenToUse: ["Any web/mobile app", "REST/GraphQL APIs", "Game backends"],
    example: "Your browser → 443 → nginx → app server → DB → response back as JSON.",
    tradeoffs: [
      "Servers are a central point of failure → need redundancy",
      "Network adds latency and partial-failure modes",
    ],
  },
  {
    id: "ip-tcp-udp",
    name: "IP, TCP & UDP",
    emoji: "📡",
    category: "Networking",
    tagline: "Packets, reliable streams, fast datagrams.",
    theory:
      "IP routes packets between hosts. TCP layers a reliable, ordered, congestion-controlled byte stream on top (used by HTTP, SSH). UDP is connectionless and lossy but much lower overhead — used by DNS, video, games.",
    whenToUse: ["TCP: web, DB drivers, file transfer", "UDP: real-time audio/video, telemetry, DNS"],
    example: "HTTPS = HTTP over TLS over TCP/IP.  WebRTC media = SRTP over UDP.",
    tradeoffs: ["TCP head-of-line blocking", "UDP needs app-level retry/order if you want it"],
  },
  {
    id: "dns",
    name: "DNS",
    emoji: "🌐",
    category: "Networking",
    tagline: "Translates human names to IP addresses.",
    theory:
      "When you type api.example.com the resolver walks Root → TLD → Authoritative servers and caches answers based on TTL. CDN routing, failover, and geo-balancing are often implemented at the DNS layer.",
    whenToUse: ["Service discovery", "Blue/green & failover via DNS", "Geo-routing with GeoDNS"],
    example: "Route53 + Alias records → ALB → ECS service.",
    tradeoffs: ["TTLs slow propagation", "Cache poisoning attacks"],
  },
  {
    id: "http-https",
    name: "HTTP / HTTPS",
    emoji: "🔒",
    category: "Networking",
    tagline: "The lingua franca of web APIs.",
    theory:
      "HTTP is a stateless request/response protocol with methods (GET/POST/PUT/DELETE), status codes, and headers. HTTPS wraps it in TLS for confidentiality, integrity and authenticity. HTTP/2 multiplexes streams; HTTP/3 runs over QUIC/UDP.",
    whenToUse: ["REST APIs", "Static assets via CDN", "WebSockets upgrade"],
    example: "GET /v1/orders/42 → 200 OK + JSON body, cached via ETag.",
    tradeoffs: ["Stateless = need cookies/JWT for sessions", "TLS handshake adds RTTs"],
  },
  {
    id: "rest-graphql-grpc",
    name: "REST vs GraphQL vs gRPC",
    emoji: "🔌",
    category: "Networking",
    tagline: "Three API styles, different trade-offs.",
    theory:
      "REST = resource-oriented HTTP, easy to cache. GraphQL = single endpoint, client picks fields, great for mobile/over-fetching problems. gRPC = HTTP/2 + Protobuf, contract-first, ideal for internal service-to-service with strong typing and bidirectional streaming.",
    whenToUse: ["Public APIs → REST/GraphQL", "Mobile aggregation → GraphQL", "Microservices internal → gRPC"],
    example: "Web → GraphQL Gateway → gRPC calls to user/order/inventory services.",
    tradeoffs: ["GraphQL caching is tricky", "gRPC needs codegen + HTTP/2"],
  },
  {
    id: "sql-vs-nosql",
    name: "SQL vs NoSQL",
    emoji: "🗄️",
    category: "Databases",
    tagline: "Schema-first vs schema-flexible.",
    theory:
      "SQL (Postgres, MySQL) gives ACID, joins and a strong schema — best when relationships and consistency matter. NoSQL families: Document (Mongo), Key-Value (Redis, Dynamo), Column (Cassandra), Graph (Neo4j) — pick based on access pattern and scale shape, not because 'NoSQL is faster'.",
    whenToUse: ["SQL: transactions, reporting", "Document: variable schemas", "KV: caches, sessions", "Wide-column: time series at scale"],
    example: "Postgres for orders, Redis for sessions, Cassandra for event logs.",
    tradeoffs: ["NoSQL pushes consistency to the app", "SQL scales vertically more easily than horizontally"],
  },
  {
    id: "acid-base",
    name: "ACID vs BASE",
    emoji: "⚗️",
    category: "Databases",
    tagline: "Strong guarantees vs eventual consistency.",
    theory:
      "ACID (Atomicity, Consistency, Isolation, Durability) is the SQL guarantee for transactions. BASE (Basically Available, Soft state, Eventual consistency) describes systems that trade strong consistency for availability and partition tolerance.",
    whenToUse: ["ACID: payments, ledgers", "BASE: social feeds, analytics"],
    example: "Bank transfer = ACID. Like-count fanout = BASE.",
    tradeoffs: ["ACID limits horizontal scale", "BASE shifts reconciliation to the app"],
  },
  {
    id: "cap-theorem",
    name: "CAP Theorem",
    emoji: "🎯",
    category: "Fundamentals",
    tagline: "Pick two: Consistency, Availability, Partition tolerance.",
    theory:
      "Across a network partition you must trade Availability for Consistency — you can't have both. Real systems pick CP (Spanner, HBase) or AP (Cassandra, Dynamo) and tune per-request (read/write quorums, consistency levels).",
    whenToUse: ["Designing distributed stores", "Picking a DB for a region-spanning workload"],
    example: "Dynamo: AP. Spanner: CP via TrueTime.",
    tradeoffs: ["CP can stall during partitions", "AP can return stale data"],
  },
  {
    id: "indexing",
    name: "Database Indexing",
    emoji: "📇",
    category: "Databases",
    tagline: "Trade write speed and disk for read speed.",
    theory:
      "Indexes are extra data structures (B-Tree, Hash, GIN, BRIN) that let the DB skip full scans. Composite indexes match column order and leftmost-prefix rules. Every index slows writes and uses storage — only add ones that pay for themselves.",
    whenToUse: ["Foreign keys", "Frequent WHERE/ORDER BY columns", "Covering indexes for hot queries"],
    example: "CREATE INDEX idx_orders_user_status ON orders(user_id, status);",
    tradeoffs: ["Write amplification", "Bloat needs maintenance"],
  },
  {
    id: "normalization",
    name: "Normalization vs Denormalization",
    emoji: "🧬",
    category: "Databases",
    tagline: "Eliminate redundancy — or buy speed with it.",
    theory:
      "Normalization splits data into related tables (1NF–3NF) to avoid update anomalies. Denormalization purposely duplicates data to skip joins and speed reads — common in NoSQL and analytics warehouses.",
    whenToUse: ["OLTP → normalize", "OLAP / read-heavy → denormalize"],
    example: "Star schema in a warehouse, embedded sub-documents in Mongo.",
    tradeoffs: ["Denorm risks drift", "Normalized schemas need joins"],
  },
  {
    id: "sharding",
    name: "Sharding & Partitioning",
    emoji: "🪓",
    category: "Scalability",
    tagline: "Split data horizontally across nodes.",
    theory:
      "Pick a partition key (user_id, region, hash). Each shard owns a slice of the keyspace. Range sharding gives ordered scans but risks hotspots; hash sharding spreads load but kills range queries. Consistent hashing minimizes rebalancing on node changes.",
    whenToUse: ["When a single node can no longer hold/serve data", "Multi-tenant isolation"],
    example: "Discord shards messages by channel_id; Cassandra by partition key hash.",
    tradeoffs: ["Cross-shard joins are painful", "Resharding is hard"],
  },
  {
    id: "replication",
    name: "Replication",
    emoji: "🧷",
    category: "Reliability",
    tagline: "Copies for HA, read scale, and disaster recovery.",
    theory:
      "Single-leader: simplest, leader handles writes, replicas serve reads. Multi-leader: writes anywhere, needs conflict resolution. Leaderless (Dynamo): quorums (R+W>N). Replication can be sync (safe, slower) or async (fast, possible loss).",
    whenToUse: ["Read-heavy workloads", "Cross-region failover"],
    example: "Postgres primary + 2 streaming replicas in another AZ.",
    tradeoffs: ["Replica lag = stale reads", "Sync replication ↑ tail latency"],
  },
  {
    id: "caching",
    name: "Caching",
    emoji: "⚡",
    category: "Caching",
    tagline: "Move hot data closer to the request.",
    theory:
      "Layers: browser → CDN → reverse proxy → app cache → distributed cache (Redis/Memcached) → DB. Patterns: cache-aside (lazy), read-through, write-through, write-back. Watch out for stampedes (use single-flight / request coalescing) and stale data (TTL + invalidation events).",
    whenToUse: ["Read >> write", "Expensive computations", "External API rate limits"],
    example: "GET /products/123 cached for 60s in Redis, invalidated by SNS event on update.",
    tradeoffs: ["Cache invalidation is hard", "Memory cost"],
  },
  {
    id: "cdn",
    name: "CDNs",
    emoji: "🌍",
    category: "Caching",
    tagline: "Edge caches for global low-latency delivery.",
    theory:
      "A CDN replicates static (and increasingly dynamic) responses to PoPs near the user. Origin shielding reduces origin load; cache keys can include geo, device or auth state. Modern CDNs also run code at the edge (Workers, Lambda@Edge).",
    whenToUse: ["Images/JS/CSS, video", "Global users", "Edge personalization"],
    example: "Cloudflare in front of S3 + Workers for A/B routing.",
    tradeoffs: ["Cache-busting requires versioned URLs", "Cost on cache misses"],
  },
  {
    id: "load-balancer",
    name: "Load Balancers",
    emoji: "⚖️",
    category: "Scalability",
    tagline: "Spread traffic, hide failures, enable rolling deploys.",
    theory:
      "L4 (TCP) balancers route by IP/port, L7 (HTTP) can route by path/header/cookie. Algorithms: round robin, least connections, consistent hashing, weighted. Health checks remove unhealthy nodes; sticky sessions trade balance for affinity.",
    whenToUse: ["More than one instance", "Blue/green deploys", "Multi-AZ HA"],
    example: "AWS ALB → target group of 6 ECS tasks across 3 AZs.",
    tradeoffs: ["Sticky sessions hurt rebalancing", "L7 adds CPU"],
  },
  {
    id: "api-gateway",
    name: "API Gateway",
    emoji: "🚪",
    category: "Networking",
    tagline: "Single entry point for many backend services.",
    theory:
      "Sits in front of microservices and handles auth, rate-limiting, request shaping, API keys, observability, and routing. Often combined with a BFF (Backend-For-Frontend) for per-client aggregation.",
    whenToUse: ["Microservices", "Public APIs needing quotas/keys"],
    example: "Kong / AWS API Gateway → /orders → orders-service, /users → users-service.",
    tradeoffs: ["New single point of failure", "Latency hop"],
  },
  {
    id: "rate-limiting",
    name: "Rate Limiting",
    emoji: "🚦",
    category: "Reliability",
    tagline: "Protect services from abuse and runaway clients.",
    theory:
      "Algorithms: fixed window, sliding window, token bucket, leaky bucket. Apply per-IP, per-API-key, per-route. Return 429 with Retry-After. Distributed rate limits usually live in Redis with atomic INCR + EXPIRE.",
    whenToUse: ["Public APIs", "Login & OTP endpoints", "Expensive backends"],
    example: "100 req/min per API key using a Redis token-bucket.",
    tradeoffs: ["Too strict ⇒ poor UX", "Too lax ⇒ DoS"],
  },
  {
    id: "message-queue",
    name: "Message Queues",
    emoji: "📬",
    category: "Messaging",
    tagline: "Decouple producers from consumers.",
    theory:
      "Producer puts a message on a queue; one consumer takes it (work queue). Guarantees vary: at-most-once, at-least-once (most common), exactly-once (hard). Visibility timeouts + DLQs handle failures. Examples: SQS, RabbitMQ.",
    whenToUse: ["Background jobs", "Spiky workloads", "Decoupling slow downstream"],
    example: "Web posts 'send-email' job → SQS → worker fleet processes.",
    tradeoffs: ["Duplicate delivery needs idempotency", "Ordering not guaranteed across partitions"],
  },
  {
    id: "pubsub-streaming",
    name: "Pub/Sub & Event Streaming",
    emoji: "📣",
    category: "Messaging",
    tagline: "Many consumers, replayable history.",
    theory:
      "Topics fan out to multiple subscribers (Pub/Sub). Streaming logs (Kafka, Kinesis) retain messages so consumers can replay/reprocess, enabling event sourcing, CDC, and analytics pipelines.",
    whenToUse: ["Event-driven architectures", "CDC", "Real-time analytics"],
    example: "Order-placed → Kafka → billing, shipping, search-indexer consumers.",
    tradeoffs: ["Operational complexity", "Schema evolution"],
  },
  {
    id: "websockets",
    name: "WebSockets & Long Polling",
    emoji: "🔁",
    category: "Networking",
    tagline: "Push updates from server to client.",
    theory:
      "WebSockets keep a single TCP connection open for bidirectional messages. Long polling re-opens HTTP requests on every event. SSE is one-way server→client over HTTP. Use sticky LB or a pub/sub bus to route messages to the right socket.",
    whenToUse: ["Chat, presence, live scores, collab editing"],
    example: "Client ↔ wss://chat.app ↔ Redis pub/sub fanout to other nodes.",
    tradeoffs: ["Stateful connections complicate scaling", "Reconnect logic on clients"],
  },
  {
    id: "consistent-hashing",
    name: "Consistent Hashing",
    emoji: "🧭",
    category: "Scalability",
    tagline: "Minimize key movement when nodes join/leave.",
    theory:
      "Hash both keys and nodes onto a ring. Each key goes to the next node clockwise. Adding a node moves only K/N keys instead of nearly all of them. Virtual nodes smooth out hotspots.",
    whenToUse: ["Sharded caches/DBs", "Load balancers with affinity"],
    example: "Memcached client library, Cassandra token ring.",
    tradeoffs: ["Hotspots if poor hash", "Range queries impossible"],
  },
  {
    id: "bloom-filter",
    name: "Bloom Filters",
    emoji: "🌸",
    category: "Caching",
    tagline: "Probabilistic 'is this maybe in the set?'",
    theory:
      "A bit array + k hash functions. Tells you 'definitely not present' or 'probably present' — no false negatives, tunable false positive rate. Saves a disk hit before a real lookup.",
    whenToUse: ["DB key existence pre-check", "URL seen-before in crawlers"],
    example: "Cassandra uses bloom filters per SSTable to skip files on reads.",
    tradeoffs: ["No deletes (without counting variants)", "False positives"],
  },
  {
    id: "consensus",
    name: "Consensus & Leader Election",
    emoji: "🗳️",
    category: "Reliability",
    tagline: "Many nodes, one truth.",
    theory:
      "Algorithms like Raft and Paxos let a cluster agree on a value despite failures. Used for leader election, config stores (etcd, ZooKeeper), and replicated state machines.",
    whenToUse: ["Coordinating replicas", "Distributed locks", "Service discovery configs"],
    example: "Kubernetes control plane uses etcd (Raft).",
    tradeoffs: ["Needs majority quorum", "Latency dominated by slowest follower"],
  },
  {
    id: "idempotency",
    name: "Idempotency",
    emoji: "♻️",
    category: "Reliability",
    tagline: "Retrying the same request must be safe.",
    theory:
      "Clients retry on network errors. A handler is idempotent if the second call has the same effect as the first. Achieved with idempotency keys (Stripe-style), unique constraints, or upserts. Critical for at-least-once delivery systems.",
    whenToUse: ["Payments", "Webhooks", "Distributed jobs"],
    example: "POST /charges with Idempotency-Key → DB unique index → return same result.",
    tradeoffs: ["Storage for processed keys", "TTL management"],
  },
  {
    id: "circuit-breaker",
    name: "Circuit Breaker & Bulkhead",
    emoji: "🛑",
    category: "Reliability",
    tagline: "Fail fast, isolate blast radius.",
    theory:
      "A circuit breaker opens after N failures so calls fail instantly instead of stacking. Bulkheads isolate resources (separate thread/conn pools per downstream) so one slow dependency can't drown the whole service. Add timeouts and retries with jitter.",
    whenToUse: ["Calls to flaky third-parties", "Microservice meshes"],
    example: "Resilience4j circuit breaker around a payment gateway client.",
    tradeoffs: ["Tuning thresholds", "Open state ⇒ degraded UX"],
  },
  {
    id: "observability",
    name: "Logging, Metrics & Tracing",
    emoji: "📊",
    category: "Reliability",
    tagline: "You can't fix what you can't see.",
    theory:
      "Three pillars: structured logs, time-series metrics (RED/USE), and distributed traces (OpenTelemetry). Correlate via trace IDs propagated in headers. Alert on SLOs, not just CPU.",
    whenToUse: ["Every production system"],
    example: "OTel SDK → Collector → Prometheus + Loki + Tempo + Grafana.",
    tradeoffs: ["Storage cost", "Sampling vs visibility"],
  },
  {
    id: "auth-authz",
    name: "Authentication & Authorization",
    emoji: "🔐",
    category: "Security",
    tagline: "Who are you, and what can you do?",
    theory:
      "AuthN = identity (passwords + MFA, OAuth/OIDC, SSO/SAML). AuthZ = permissions (RBAC, ABAC, ReBAC). Tokens: JWTs (stateless, hard to revoke), opaque tokens (look-up server-side). Always validate on the server.",
    whenToUse: ["Any multi-user system"],
    example: "Google OIDC for login + RLS in Postgres for row-level authz.",
    tradeoffs: ["JWT revocation needs short TTL + refresh", "RBAC explodes with edge cases"],
  },
  {
    id: "concurrency-control",
    name: "Concurrency Control",
    emoji: "🧵",
    category: "Databases",
    tagline: "Two writers, one row — who wins?",
    theory:
      "Optimistic concurrency = read a version, write with `WHERE version=v`, retry on conflict (great for low-contention web apps). Pessimistic = explicit SELECT FOR UPDATE locks (great for contended hotspots). Distributed locks need fencing tokens (Redlock pitfalls).",
    whenToUse: ["Inventory decrement", "Wallet balance updates"],
    example: "UPDATE wallet SET bal=bal-10, ver=ver+1 WHERE id=? AND ver=?",
    tradeoffs: ["Optimistic = retry storms under contention", "Pessimistic = deadlocks"],
  },
  {
    id: "search",
    name: "Search Systems",
    emoji: "🔎",
    category: "Databases",
    tagline: "Inverted indexes, not B-Trees.",
    theory:
      "Engines like Elasticsearch/OpenSearch tokenize text and build an inverted index. Scoring uses BM25/TF-IDF; vectors (HNSW) power semantic search. Typically populated via CDC from the source-of-truth DB.",
    whenToUse: ["Full-text search", "Faceted filtering", "Vector/semantic search"],
    example: "Postgres → Debezium → Kafka → OpenSearch sink.",
    tradeoffs: ["Index lag", "Eventual consistency with source"],
  },
  {
    id: "geo-distribution",
    name: "Multi-Region & Geo-Distribution",
    emoji: "🗺️",
    category: "Scalability",
    tagline: "Serve users from the nearest region — safely.",
    theory:
      "Patterns: active-passive (DR), active-active with conflict resolution, follow-the-sun. Hard problems: cross-region replication lag, write conflicts, regulatory data residency. Pin user data to a 'home region' to keep writes local.",
    whenToUse: ["Global products", "Strict latency SLOs", "DR requirements"],
    example: "Spanner globally consistent writes; or per-region shards with global cache.",
    tradeoffs: ["Cost of inter-region traffic", "Complexity of failover drills"],
  },
];
