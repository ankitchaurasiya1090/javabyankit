import type { TopicContent } from "./courseContent";

export const microservicesContent: TopicContent = {
  overview: "Master microservices architecture with Spring Cloud. Learn service discovery, API gateway, circuit breakers, distributed configuration, event-driven patterns, Docker, Kubernetes, and monitoring.",
  sections: [
    {
      title: "1. Monolith vs Microservices",
      content: `**Monolith:** Single deployable unit containing all features. Easy to develop initially but becomes unwieldy as it grows.

**Microservices:** Application split into small, independently deployable services, each owning its data and business logic.

**When to use Microservices:**
- Large teams (Conway's Law)
- Independent scaling needed
- Different tech stacks per service
- Frequent, independent deployments

**When to stay Monolith:**
- Small team (< 10 devs)
- Simple domain
- Startup phase (iterate fast)`,
      codeExample: `// ===== MONOLITH: Everything in one app =====
@SpringBootApplication
class MonolithApp {
    // UserController, OrderController, PaymentController,
    // NotificationController - ALL in one deployable!
    // Single database for everything
}

// ===== MICROSERVICES: Each service is independent =====
// user-service (port 8081)
@SpringBootApplication
class UserServiceApp { }

// order-service (port 8082)
@SpringBootApplication
class OrderServiceApp { }

// payment-service (port 8083)
@SpringBootApplication
class PaymentServiceApp { }

// Each has its OWN database!
// user-service → PostgreSQL
// order-service → MySQL
// payment-service → MongoDB

// Communication via REST or messaging
@RestController
class OrderController {
    @Autowired private RestTemplate restTemplate;
    
    @PostMapping("/orders")
    public Order createOrder(@RequestBody OrderRequest req) {
        // Call user-service to validate user
        User user = restTemplate.getForObject(
            "http://user-service/api/users/" + req.getUserId(), User.class);
        
        // Call payment-service to process payment
        PaymentResult payment = restTemplate.postForObject(
            "http://payment-service/api/payments", 
            new PaymentRequest(req.getAmount()), PaymentResult.class);
        
        return orderRepository.save(new Order(user, payment));
    }
}`,
      keyPoints: [
        "Microservices = single responsibility per service",
        "Each service has its own database (Database per Service pattern)",
        "Services communicate via REST, gRPC, or messaging",
        "Start monolith, decompose when complexity demands it",
        "Conway's Law: system architecture mirrors team structure"
      ]
    },
    {
      title: "2. Service Discovery with Eureka",
      content: `In microservices, services need to find each other dynamically. Hardcoding URLs breaks when services scale or move.

**Service Discovery Pattern:**
1. Services register themselves with a registry (Eureka Server)
2. Clients query the registry to find service instances
3. Load balancing happens client-side

**Spring Cloud Netflix Eureka:**
- Eureka Server: the registry
- Eureka Client: registers and discovers services
- Built-in health checks and heartbeats`,
      codeExample: `// ===== EUREKA SERVER =====
// pom.xml: spring-cloud-starter-netflix-eureka-server

@SpringBootApplication
@EnableEurekaServer
public class EurekaServerApp {
    public static void main(String[] args) {
        SpringApplication.run(EurekaServerApp.class, args);
    }
}

// application.yml (Eureka Server)
// server:
//   port: 8761
// eureka:
//   client:
//     register-with-eureka: false
//     fetch-registry: false

// ===== EUREKA CLIENT (each microservice) =====
// pom.xml: spring-cloud-starter-netflix-eureka-client

@SpringBootApplication
@EnableDiscoveryClient
public class UserServiceApp {
    public static void main(String[] args) {
        SpringApplication.run(UserServiceApp.class, args);
    }
    
    @Bean
    @LoadBalanced // Client-side load balancing!
    public RestTemplate restTemplate() {
        return new RestTemplate();
    }
}

// application.yml (Client)
// spring:
//   application:
//     name: user-service
// eureka:
//   client:
//     service-url:
//       defaultZone: http://localhost:8761/eureka/

// ===== CALLING SERVICES BY NAME =====
@Service
class OrderService {
    @Autowired private RestTemplate restTemplate;
    
    public User getUser(String userId) {
        // "user-service" resolved by Eureka!
        return restTemplate.getForObject(
            "http://user-service/api/users/" + userId, User.class);
    }
}`,
      keyPoints: [
        "Eureka Server is the service registry - run separately",
        "@EnableDiscoveryClient registers service with Eureka",
        "@LoadBalanced RestTemplate resolves service names automatically",
        "Services send heartbeats every 30s to stay registered",
        "Multiple instances of same service = automatic load balancing"
      ]
    },
    {
      title: "3. API Gateway with Spring Cloud Gateway",
      content: `API Gateway is a single entry point for all client requests. It routes, filters, and secures traffic.

**Responsibilities:**
- Request routing to correct service
- Authentication/authorization
- Rate limiting
- Load balancing
- Request/response transformation
- CORS handling
- Circuit breaking

**Spring Cloud Gateway:**
- Built on Project Reactor (non-blocking)
- Route = Predicate + Filters + URI
- Replaces Zuul (which is blocking)`,
      codeExample: `// ===== API GATEWAY =====
@SpringBootApplication
@EnableDiscoveryClient
public class GatewayApp {
    public static void main(String[] args) {
        SpringApplication.run(GatewayApp.class, args);
    }
}

// application.yml
// spring:
//   cloud:
//     gateway:
//       routes:
//         - id: user-service
//           uri: lb://user-service
//           predicates:
//             - Path=/api/users/**
//           filters:
//             - StripPrefix=0
//         - id: order-service
//           uri: lb://order-service
//           predicates:
//             - Path=/api/orders/**
//         - id: payment-service
//           uri: lb://payment-service
//           predicates:
//             - Path=/api/payments/**

// ===== Custom Filter (Auth, Logging) =====
@Component
class AuthFilter implements GlobalFilter, Ordered {
    @Override
    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
        String token = exchange.getRequest().getHeaders().getFirst("Authorization");
        
        if (token == null || !token.startsWith("Bearer ")) {
            exchange.getResponse().setStatusCode(HttpStatus.UNAUTHORIZED);
            return exchange.getResponse().setComplete();
        }
        
        // Validate JWT token
        String jwt = token.substring(7);
        if (!jwtService.isValid(jwt)) {
            exchange.getResponse().setStatusCode(HttpStatus.FORBIDDEN);
            return exchange.getResponse().setComplete();
        }
        
        // Add user info to headers for downstream services
        ServerHttpRequest request = exchange.getRequest().mutate()
            .header("X-User-Id", jwtService.getUserId(jwt))
            .build();
        
        return chain.filter(exchange.mutate().request(request).build());
    }
    
    @Override
    public int getOrder() { return -1; } // Execute first
}

// ===== Rate Limiting =====
// spring.cloud.gateway.routes[0].filters:
//   - name: RequestRateLimiter
//     args:
//       redis-rate-limiter.replenishRate: 10
//       redis-rate-limiter.burstCapacity: 20`,
      keyPoints: [
        "API Gateway = single entry point for all microservices",
        "lb:// prefix enables Eureka-based load balancing",
        "GlobalFilter applies to all routes (auth, logging, tracing)",
        "Rate limiting with Redis prevents abuse",
        "Gateway handles CORS so individual services don't need to"
      ]
    },
    {
      title: "4. Circuit Breaker with Resilience4j",
      content: `When a downstream service fails, the circuit breaker prevents cascading failures by failing fast.

**States:**
1. **CLOSED** - requests flow normally, failures counted
2. **OPEN** - requests fail immediately (fallback), no calls to failing service
3. **HALF-OPEN** - limited test requests to check recovery

**Resilience4j Patterns:**
- Circuit Breaker - prevent cascading failures
- Retry - automatic retry with backoff
- Rate Limiter - throttle requests
- Bulkhead - limit concurrent calls
- Time Limiter - timeout protection`,
      codeExample: `// pom.xml: spring-cloud-starter-circuitbreaker-resilience4j

// ===== Circuit Breaker =====
@Service
class PaymentService {
    @Autowired private RestTemplate restTemplate;
    
    @CircuitBreaker(name = "paymentService", fallbackMethod = "paymentFallback")
    @Retry(name = "paymentService", fallbackMethod = "paymentFallback")
    @TimeLimiter(name = "paymentService")
    public CompletableFuture<PaymentResult> processPayment(PaymentRequest req) {
        return CompletableFuture.supplyAsync(() -> 
            restTemplate.postForObject(
                "http://payment-service/api/payments", req, PaymentResult.class));
    }
    
    // Fallback when circuit is OPEN or service fails
    public CompletableFuture<PaymentResult> paymentFallback(PaymentRequest req, Throwable t) {
        return CompletableFuture.completedFuture(
            new PaymentResult("PENDING", "Payment queued for retry"));
    }
}

// application.yml
// resilience4j:
//   circuitbreaker:
//     instances:
//       paymentService:
//         registerHealthIndicator: true
//         slidingWindowSize: 10
//         failureRateThreshold: 50
//         waitDurationInOpenState: 30s
//         permittedNumberOfCallsInHalfOpenState: 3
//   retry:
//     instances:
//       paymentService:
//         maxAttempts: 3
//         waitDuration: 1s
//         exponentialBackoffMultiplier: 2
//   timelimiter:
//     instances:
//       paymentService:
//         timeoutDuration: 5s

// ===== Bulkhead (Limit concurrent calls) =====
@Bulkhead(name = "paymentService", type = Bulkhead.Type.THREADPOOL)
public CompletableFuture<PaymentResult> process(PaymentRequest req) {
    return CompletableFuture.supplyAsync(() -> /* call service */);
}

// resilience4j.bulkhead.instances.paymentService:
//   maxConcurrentCalls: 10
//   maxWaitDuration: 500ms`,
      keyPoints: [
        "Circuit breaker prevents cascading failures across services",
        "Fallback methods provide degraded functionality when service is down",
        "Retry with exponential backoff handles transient failures",
        "Bulkhead limits concurrent calls to prevent resource exhaustion",
        "Configure sliding window and failure rate threshold carefully"
      ]
    },
    {
      title: "5. Distributed Configuration with Config Server",
      content: `In microservices, managing configuration across dozens of services is complex. Spring Cloud Config centralizes it.

**Benefits:**
- Single source of truth for all configs
- Environment-specific configs (dev, staging, prod)
- Dynamic refresh without restart
- Git-backed version control
- Encryption for secrets`,
      codeExample: `// ===== CONFIG SERVER =====
@SpringBootApplication
@EnableConfigServer
public class ConfigServerApp {
    public static void main(String[] args) {
        SpringApplication.run(ConfigServerApp.class, args);
    }
}

// application.yml (Config Server)
// server:
//   port: 8888
// spring:
//   cloud:
//     config:
//       server:
//         git:
//           uri: https://github.com/myorg/config-repo
//           default-label: main

// ===== CONFIG REPO STRUCTURE =====
// config-repo/
//   ├── application.yml          (shared by all)
//   ├── user-service.yml         (user-service specific)
//   ├── user-service-dev.yml     (dev profile)
//   ├── user-service-prod.yml    (prod profile)
//   ├── order-service.yml
//   └── payment-service.yml

// ===== CLIENT (each microservice) =====
// bootstrap.yml
// spring:
//   application:
//     name: user-service
//   cloud:
//     config:
//       uri: http://localhost:8888
//   profiles:
//     active: dev

// ===== Dynamic Refresh =====
@RestController
@RefreshScope // Re-reads config on /actuator/refresh
class AppConfig {
    @Value("\${app.feature.new-ui}")
    private boolean newUiEnabled;
    
    @GetMapping("/config")
    public Map<String, Object> getConfig() {
        return Map.of("newUiEnabled", newUiEnabled);
    }
}

// POST /actuator/refresh → re-reads config without restart!

// ===== Encrypt Secrets =====
// In config repo: password: '{cipher}AQB..encrypted..'
// Config server decrypts before sending to clients`,
      keyPoints: [
        "Config Server centralizes all microservice configurations",
        "Git-backed configs provide version control and audit trail",
        "@RefreshScope + POST /actuator/refresh updates configs live",
        "Encrypt sensitive values in config repo",
        "bootstrap.yml loads BEFORE application.yml"
      ]
    },
    {
      title: "6. Event-Driven Architecture & Saga Pattern",
      content: `Microservices often need eventual consistency instead of distributed transactions. Events decouple services.

**Event-Driven Patterns:**
1. **Event Notification** - service publishes event, others react
2. **Event-Carried State Transfer** - event contains all needed data
3. **Event Sourcing** - store events, not current state

**Saga Pattern:**
Manages distributed transactions across multiple services.
- **Choreography:** each service publishes events, others react
- **Orchestration:** central orchestrator coordinates steps`,
      codeExample: `// ===== EVENT-DRIVEN with Kafka =====
// pom.xml: spring-kafka

// Producer (Order Service)
@Service
class OrderService {
    @Autowired private KafkaTemplate<String, OrderEvent> kafkaTemplate;
    @Autowired private OrderRepository orderRepository;
    
    public Order createOrder(OrderRequest req) {
        Order order = orderRepository.save(new Order(req));
        
        // Publish event
        kafkaTemplate.send("order-events", 
            new OrderEvent("ORDER_CREATED", order.getId(), req.getUserId(), req.getAmount()));
        
        return order;
    }
}

// Consumer (Payment Service)
@Component
class PaymentEventListener {
    @KafkaListener(topics = "order-events", groupId = "payment-service")
    public void handleOrderCreated(OrderEvent event) {
        if ("ORDER_CREATED".equals(event.getType())) {
            try {
                paymentService.processPayment(event.getOrderId(), event.getAmount());
                kafkaTemplate.send("payment-events",
                    new PaymentEvent("PAYMENT_SUCCESS", event.getOrderId()));
            } catch (Exception e) {
                kafkaTemplate.send("payment-events",
                    new PaymentEvent("PAYMENT_FAILED", event.getOrderId()));
            }
        }
    }
}

// Consumer (Notification Service)
@Component
class NotificationListener {
    @KafkaListener(topics = "payment-events", groupId = "notification-service")
    public void handlePayment(PaymentEvent event) {
        if ("PAYMENT_SUCCESS".equals(event.getType())) {
            emailService.sendOrderConfirmation(event.getOrderId());
        } else {
            emailService.sendPaymentFailure(event.getOrderId());
        }
    }
}

// ===== SAGA (Choreography) Flow =====
// 1. OrderService → ORDER_CREATED event
// 2. PaymentService → listens → processes → PAYMENT_SUCCESS
// 3. InventoryService → listens → reserves stock → STOCK_RESERVED
// 4. ShippingService → listens → creates shipment → SHIPMENT_CREATED
// If any step fails → compensating events roll back previous steps`,
      keyPoints: [
        "Event-driven decouples services - no direct REST calls",
        "Kafka for high-throughput events, RabbitMQ for task queues",
        "Saga pattern replaces distributed transactions",
        "Choreography: simpler but harder to debug complex flows",
        "Orchestration: central control but single point of failure"
      ]
    },
    {
      title: "7. Docker & Containerization",
      content: `Docker packages applications with their dependencies into containers for consistent deployment.

**Key Concepts:**
- **Image:** Blueprint (like a class)
- **Container:** Running instance (like an object)
- **Dockerfile:** Instructions to build an image
- **Docker Compose:** Multi-container orchestration

**Benefits:**
- "Works on my machine" → works everywhere
- Consistent dev/staging/prod environments
- Fast startup and lightweight
- Easy horizontal scaling`,
      codeExample: `# ===== Dockerfile (Spring Boot) =====
# Multi-stage build for smaller image
FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /app
COPY pom.xml .
RUN mvn dependency:go-offline
COPY src ./src
RUN mvn package -DskipTests

FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]

# ===== Docker Compose (All Services) =====
# docker-compose.yml
# version: '3.8'
# services:
#   eureka:
#     build: ./eureka-server
#     ports: ["8761:8761"]
#   
#   gateway:
#     build: ./api-gateway
#     ports: ["8080:8080"]
#     depends_on: [eureka]
#     environment:
#       EUREKA_URI: http://eureka:8761/eureka
#   
#   user-service:
#     build: ./user-service
#     depends_on: [eureka, user-db]
#     environment:
#       SPRING_DATASOURCE_URL: jdbc:postgresql://user-db:5432/users
#       EUREKA_URI: http://eureka:8761/eureka
#   
#   user-db:
#     image: postgres:15
#     environment:
#       POSTGRES_DB: users
#       POSTGRES_PASSWORD: secret
#     volumes:
#       - user-data:/var/lib/postgresql/data
#   
#   kafka:
#     image: confluentinc/cp-kafka:7.4.0
#     ports: ["9092:9092"]
# 
# volumes:
#   user-data:

# ===== COMMANDS =====
# docker build -t user-service:1.0 .
# docker run -p 8081:8080 user-service:1.0
# docker-compose up -d          # Start all services
# docker-compose logs -f        # View logs
# docker-compose down           # Stop all`,
      keyPoints: [
        "Multi-stage builds reduce image size significantly",
        "Docker Compose orchestrates multiple containers locally",
        "Use depends_on for startup ordering",
        "Volumes persist data across container restarts",
        "Environment variables configure services per environment"
      ]
    },
    {
      title: "8. Kubernetes Basics & Deployment",
      content: `Kubernetes (K8s) orchestrates containers at scale - handles deployment, scaling, networking, and self-healing.

**Core Concepts:**
- **Pod:** Smallest unit, runs one or more containers
- **Deployment:** Manages pod replicas and rolling updates
- **Service:** Stable network endpoint for pods
- **ConfigMap/Secret:** External configuration
- **Ingress:** HTTP routing from outside the cluster

**Why Kubernetes?**
- Auto-scaling based on CPU/memory
- Self-healing (restarts failed pods)
- Rolling updates with zero downtime
- Service discovery built-in`,
      codeExample: `# ===== Kubernetes Deployment =====
# user-service-deployment.yml
# apiVersion: apps/v1
# kind: Deployment
# metadata:
#   name: user-service
# spec:
#   replicas: 3
#   selector:
#     matchLabels:
#       app: user-service
#   template:
#     metadata:
#       labels:
#         app: user-service
#     spec:
#       containers:
#       - name: user-service
#         image: user-service:1.0
#         ports:
#         - containerPort: 8080
#         resources:
#           requests:
#             memory: "256Mi"
#             cpu: "250m"
#           limits:
#             memory: "512Mi"
#             cpu: "500m"
#         readinessProbe:
#           httpGet:
#             path: /actuator/health
#             port: 8080
#           initialDelaySeconds: 30
#         livenessProbe:
#           httpGet:
#             path: /actuator/health
#             port: 8080
#           initialDelaySeconds: 60

# ===== Service =====
# apiVersion: v1
# kind: Service
# metadata:
#   name: user-service
# spec:
#   selector:
#     app: user-service
#   ports:
#   - port: 80
#     targetPort: 8080
#   type: ClusterIP

# ===== HorizontalPodAutoscaler =====
# apiVersion: autoscaling/v2
# kind: HorizontalPodAutoscaler
# spec:
#   scaleTargetRef:
#     apiVersion: apps/v1
#     kind: Deployment
#     name: user-service
#   minReplicas: 2
#   maxReplicas: 10
#   metrics:
#   - type: Resource
#     resource:
#       name: cpu
#       target:
#         type: Utilization
#         averageUtilization: 70

# ===== COMMANDS =====
# kubectl apply -f deployment.yml
# kubectl get pods
# kubectl scale deployment user-service --replicas=5
# kubectl rollout status deployment/user-service
# kubectl logs -f pod/user-service-xxx`,
      keyPoints: [
        "Deployment manages replicas and rolling updates",
        "Service provides stable DNS name for pod discovery",
        "Readiness probe = ready for traffic, Liveness probe = is it alive",
        "HPA auto-scales based on CPU/memory metrics",
        "kubectl is the CLI tool for all Kubernetes operations"
      ]
    },
    {
      title: "9. Monitoring & Observability",
      content: `The three pillars of observability for microservices:

**1. Logging (ELK Stack):**
- Elasticsearch: stores logs
- Logstash: processes logs
- Kibana: visualizes logs
- Structured JSON logging for searchability

**2. Metrics (Prometheus + Grafana):**
- Prometheus scrapes /actuator/prometheus endpoint
- Grafana creates dashboards and alerts
- Track: request rate, error rate, duration (RED method)

**3. Distributed Tracing (Zipkin/Jaeger):**
- Trace requests across multiple services
- Identify bottlenecks and failures
- Spring Cloud Sleuth adds trace IDs automatically`,
      codeExample: `// ===== Spring Boot Actuator =====
// pom.xml: spring-boot-starter-actuator, micrometer-registry-prometheus

// application.yml
// management:
//   endpoints:
//     web:
//       exposure:
//         include: health,info,prometheus,metrics
//   metrics:
//     tags:
//       application: user-service

// ===== Custom Metrics =====
@RestController
class UserController {
    private final Counter requestCounter;
    private final Timer requestTimer;
    
    public UserController(MeterRegistry registry) {
        this.requestCounter = Counter.builder("api.requests")
            .tag("endpoint", "/users")
            .register(registry);
        this.requestTimer = Timer.builder("api.response.time")
            .tag("endpoint", "/users")
            .register(registry);
    }
    
    @GetMapping("/users/{id}")
    public User getUser(@PathVariable String id) {
        return requestTimer.record(() -> {
            requestCounter.increment();
            return userService.findById(id);
        });
    }
}

// ===== Structured Logging =====
@Slf4j
@RestController
class OrderController {
    @PostMapping("/orders")
    public Order create(@RequestBody OrderRequest req) {
        log.info("Creating order: userId={}, amount={}, items={}",
            req.getUserId(), req.getAmount(), req.getItems().size());
        
        Order order = orderService.create(req);
        
        log.info("Order created: orderId={}, status={}", 
            order.getId(), order.getStatus());
        return order;
    }
}

// ===== Distributed Tracing =====
// pom.xml: spring-cloud-starter-sleuth, spring-cloud-sleuth-zipkin
// Automatically adds: [service-name, traceId, spanId]
// to every log line and HTTP header
// Zipkin UI: http://localhost:9411 → visualize traces`,
      keyPoints: [
        "Three pillars: Logging, Metrics, Tracing",
        "Actuator + Micrometer exposes metrics for Prometheus",
        "Structured logging (JSON) enables searchable logs",
        "Trace IDs correlate requests across services",
        "RED method: Rate, Errors, Duration for every service"
      ]
    }
  ],
  practiceProblems: [
    { title: "Build a Simple Microservice", difficulty: "Easy", description: "Create two Spring Boot services (User + Order) that communicate via REST with Eureka discovery" },
    { title: "Add API Gateway", difficulty: "Medium", description: "Implement Spring Cloud Gateway with routing, authentication filter, and rate limiting" },
    { title: "Implement Circuit Breaker", difficulty: "Medium", description: "Add Resilience4j circuit breaker with fallback to order service calling payment service" },
    { title: "Event-Driven Order Flow", difficulty: "Hard", description: "Build order → payment → notification flow using Kafka events with Saga pattern" },
    { title: "Dockerize All Services", difficulty: "Medium", description: "Create Dockerfiles and docker-compose.yml for all microservices with databases" },
    { title: "Add Monitoring Stack", difficulty: "Hard", description: "Set up Prometheus, Grafana, and Zipkin for metrics, dashboards, and tracing" }
  ]
};
