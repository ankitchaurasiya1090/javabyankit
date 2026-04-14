import { ContentSection } from "./courseContent";

export const springAdvancedSections: ContentSection[] = [
  {
    title: "## Spring WebFlux — Reactive Programming",
    content: `**What is Spring WebFlux?**

Spring WebFlux is the reactive web framework in Spring 5+, designed for building non-blocking, asynchronous web applications that can handle massive concurrency with minimal threads.

**Why Reactive?**
Traditional Spring MVC uses a thread-per-request model. With 10,000 concurrent users, you need ~10,000 threads — each consuming ~1MB of memory. WebFlux handles the same load with just a handful of threads using event-loop architecture.

**Mono vs Flux:**
- **Mono<T>** — Emits 0 or 1 element (like Optional but asynchronous)
- **Flux<T>** — Emits 0 to N elements (like a reactive Stream)

**When to Use WebFlux:**
- High-concurrency APIs (chat apps, streaming)
- Microservices with many I/O calls
- Real-time data (stock prices, IoT sensors)
- When you need backpressure handling`,
    codeExample: `// Reactive REST Controller
@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductRepository repository;

    // Return a single product (Mono)
    @GetMapping("/{id}")
    public Mono<Product> getProduct(@PathVariable String id) {
        return repository.findById(id)
            .switchIfEmpty(Mono.error(
                new ResponseStatusException(HttpStatus.NOT_FOUND)));
    }

    // Return all products (Flux) — streamed!
    @GetMapping(produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    public Flux<Product> streamProducts() {
        return repository.findAll()
            .delayElements(Duration.ofMillis(100)); // simulate streaming
    }

    // Create a product reactively
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Mono<Product> createProduct(@RequestBody Product product) {
        return repository.save(product);
    }

    // Combine multiple reactive sources
    @GetMapping("/{id}/details")
    public Mono<ProductDetails> getProductDetails(@PathVariable String id) {
        Mono<Product> product = repository.findById(id);
        Mono<Inventory> inventory = inventoryService.getStock(id);
        Mono<List<Review>> reviews = reviewService.getReviews(id);

        return Mono.zip(product, inventory, reviews)
            .map(tuple -> new ProductDetails(
                tuple.getT1(), tuple.getT2(), tuple.getT3()));
    }
}

// Reactive Repository with R2DBC
@Repository
public interface ProductRepository 
    extends ReactiveCrudRepository<Product, String> {
    
    Flux<Product> findByCategory(String category);
    
    @Query("SELECT * FROM products WHERE price < :maxPrice")
    Flux<Product> findCheaperThan(BigDecimal maxPrice);
}

// WebClient — Reactive HTTP Client (replaces RestTemplate)
@Service
public class ExternalApiService {
    private final WebClient webClient;

    public ExternalApiService(WebClient.Builder builder) {
        this.webClient = builder.baseUrl("https://api.example.com").build();
    }

    public Mono<UserProfile> fetchUserProfile(String userId) {
        return webClient.get()
            .uri("/users/{id}", userId)
            .retrieve()
            .onStatus(HttpStatusCode::is4xxClientError,
                resp -> Mono.error(new UserNotFoundException(userId)))
            .bodyToMono(UserProfile.class)
            .retryWhen(Retry.backoff(3, Duration.ofSeconds(1)))
            .timeout(Duration.ofSeconds(5));
    }
}`,
    keyPoints: [
      "WebFlux uses non-blocking I/O with Netty server",
      "Mono = 0 or 1 element, Flux = 0 to N elements",
      "WebClient replaces RestTemplate for reactive HTTP calls",
      "R2DBC enables reactive database access (not JDBC!)",
      "Backpressure prevents overwhelming slow consumers",
      "Don't mix blocking calls in reactive pipelines"
    ]
  },
  {
    title: "## Spring Boot Actuator — Production Monitoring",
    content: `**What is Actuator?**

Spring Boot Actuator provides production-ready features for monitoring and managing your application. It exposes endpoints for health checks, metrics, environment info, thread dumps, and more.

**Key Endpoints:**
| Endpoint | Description |
|----------|-------------|
| /actuator/health | Application health status |
| /actuator/metrics | Application metrics (JVM, HTTP, custom) |
| /actuator/info | Application information |
| /actuator/env | Environment properties |
| /actuator/loggers | View/modify log levels at runtime |
| /actuator/threaddump | Thread dump |
| /actuator/httptrace | Recent HTTP requests |
| /actuator/prometheus | Prometheus-format metrics |

**Why It Matters:**
- Kubernetes uses /health for liveness/readiness probes
- Grafana + Prometheus dashboards use /prometheus endpoint
- Debug production issues with /loggers (change log level without restart)
- Track custom business metrics (orders/minute, revenue, errors)`,
    codeExample: `// application.yml — Actuator Configuration
management:
  endpoints:
    web:
      exposure:
        include: health,metrics,info,prometheus,loggers
      base-path: /actuator
  endpoint:
    health:
      show-details: when_authorized
      probes:
        enabled: true   # Kubernetes probes
  metrics:
    tags:
      application: \${spring.application.name}

// Custom Health Indicator
@Component
public class DatabaseHealthIndicator implements HealthIndicator {

    private final DataSource dataSource;

    @Override
    public Health health() {
        try (Connection conn = dataSource.getConnection()) {
            if (conn.isValid(2)) {
                return Health.up()
                    .withDetail("database", "PostgreSQL")
                    .withDetail("status", "Connection valid")
                    .build();
            }
        } catch (SQLException e) {
            return Health.down()
                .withDetail("error", e.getMessage())
                .build();
        }
        return Health.down().build();
    }
}

// Custom Metrics — Track Business KPIs
@Service
public class OrderService {

    private final Counter orderCounter;
    private final Timer orderTimer;
    private final Gauge activeOrders;
    private final AtomicInteger activeCount = new AtomicInteger(0);

    public OrderService(MeterRegistry registry) {
        this.orderCounter = Counter.builder("orders.created")
            .description("Total orders created")
            .tag("type", "all")
            .register(registry);
            
        this.orderTimer = Timer.builder("orders.processing.time")
            .description("Time to process orders")
            .register(registry);
            
        this.activeOrders = Gauge.builder("orders.active", activeCount, AtomicInteger::get)
            .description("Currently active orders")
            .register(registry);
    }

    public Order createOrder(OrderRequest request) {
        return orderTimer.record(() -> {
            activeCount.incrementAndGet();
            try {
                Order order = processOrder(request);
                orderCounter.increment();
                return order;
            } finally {
                activeCount.decrementAndGet();
            }
        });
    }
}

// Change log level at runtime (no restart!)
// POST /actuator/loggers/com.myapp.service
// Body: { "configuredLevel": "DEBUG" }`,
    keyPoints: [
      "Actuator is essential for production Spring Boot apps",
      "Health endpoints are used by Kubernetes for pod management",
      "Custom metrics let you track business KPIs (revenue, orders)",
      "Change log levels at runtime without restarting the app",
      "Integrate with Prometheus + Grafana for dashboards",
      "Always secure actuator endpoints in production"
    ]
  },
  {
    title: "## Spring Batch — Large-Scale Data Processing",
    content: `**What is Spring Batch?**

Spring Batch is a framework for building robust batch processing applications — processing millions of records in jobs that read, transform, and write data in chunks.

**Real-World Use Cases:**
- ETL pipelines (Extract, Transform, Load)
- Monthly billing/invoice generation
- Data migration between databases
- Report generation from large datasets
- Nightly data cleanup/archival

**Core Concepts:**
- **Job** → A complete batch process (e.g., "Process Monthly Invoices")
- **Step** → A phase within a job (read → process → write)
- **ItemReader** → Reads data (CSV, DB, API)
- **ItemProcessor** → Transforms each item
- **ItemWriter** → Writes processed data (DB, file, API)
- **Chunk** → Process N items at a time (memory-efficient)`,
    codeExample: `// Spring Batch Job — Process CSV to Database
@Configuration
@EnableBatchProcessing
public class InvoiceBatchConfig {

    @Bean
    public Job processInvoicesJob(JobRepository jobRepository,
                                   Step processStep) {
        return new JobBuilder("processInvoicesJob", jobRepository)
            .incrementer(new RunIdIncrementer())
            .listener(new JobCompletionListener())
            .flow(processStep)
            .end()
            .build();
    }

    @Bean
    public Step processStep(JobRepository jobRepository,
                            PlatformTransactionManager txManager) {
        return new StepBuilder("processStep", jobRepository)
            .<InvoiceCSV, Invoice>chunk(100, txManager)  // 100 items per chunk
            .reader(csvReader())
            .processor(invoiceProcessor())
            .writer(databaseWriter())
            .faultTolerant()
            .skip(ParseException.class)
            .skipLimit(10)           // Allow up to 10 bad records
            .retryLimit(3)
            .retry(DatabaseException.class)
            .listener(new ChunkListener())
            .build();
    }

    // Read from CSV
    @Bean
    public FlatFileItemReader<InvoiceCSV> csvReader() {
        return new FlatFileItemReaderBuilder<InvoiceCSV>()
            .name("invoiceReader")
            .resource(new FileSystemResource("invoices.csv"))
            .delimited()
            .names("id", "customer", "amount", "date")
            .targetType(InvoiceCSV.class)
            .build();
    }

    // Transform data
    @Bean
    public ItemProcessor<InvoiceCSV, Invoice> invoiceProcessor() {
        return csv -> {
            Invoice invoice = new Invoice();
            invoice.setCustomerId(csv.getCustomer());
            invoice.setAmount(new BigDecimal(csv.getAmount()));
            invoice.setTax(invoice.getAmount().multiply(new BigDecimal("0.18")));
            invoice.setTotal(invoice.getAmount().add(invoice.getTax()));
            invoice.setProcessedAt(LocalDateTime.now());
            return invoice;
        };
    }

    // Write to database in batches
    @Bean
    public JdbcBatchItemWriter<Invoice> databaseWriter(DataSource ds) {
        return new JdbcBatchItemWriterBuilder<Invoice>()
            .sql("INSERT INTO invoices (customer_id, amount, tax, total, processed_at) " +
                 "VALUES (:customerId, :amount, :tax, :total, :processedAt)")
            .dataSource(ds)
            .beanMapped()
            .build();
    }
}

// Job Completion Listener
public class JobCompletionListener implements JobExecutionListener {
    
    @Override
    public void afterJob(JobExecution execution) {
        if (execution.getStatus() == BatchStatus.COMPLETED) {
            log.info("Job completed! Processed {} invoices in {}ms",
                execution.getStepExecutions().stream()
                    .mapToLong(StepExecution::getWriteCount).sum(),
                execution.getEndTime().toEpochMilli() - 
                    execution.getStartTime().toEpochMilli());
        }
    }
}`,
    keyPoints: [
      "Chunk-oriented processing is memory-efficient for large datasets",
      "Built-in retry and skip logic handles failures gracefully",
      "JobRepository tracks execution state for restart capability",
      "Supports CSV, XML, JSON, JDBC, JPA, and custom readers/writers",
      "Partitioning enables parallel processing across multiple threads",
      "Essential for enterprise ETL, billing, and reporting systems"
    ]
  },
  {
    title: "## Spring Cloud — Distributed Systems",
    content: `**What is Spring Cloud?**

Spring Cloud provides tools for building distributed systems and microservices: service discovery, configuration management, circuit breakers, API gateways, distributed tracing, and more.

**Key Components:**
| Component | Purpose |
|-----------|---------|
| Spring Cloud Config | Centralized configuration management |
| Eureka / Consul | Service discovery and registration |
| Spring Cloud Gateway | API Gateway with routing & filters |
| OpenFeign | Declarative REST clients |
| Resilience4j | Circuit breaker, rate limiter, retry |
| Spring Cloud Stream | Event-driven messaging (Kafka/RabbitMQ) |
| Sleuth + Zipkin | Distributed tracing |
| Spring Cloud Bus | Broadcast config changes |

**Architecture Pattern:**
Client → API Gateway → Service Discovery → Microservice → Config Server`,
    codeExample: `// 1. Config Server — Centralized Configuration
@SpringBootApplication
@EnableConfigServer
public class ConfigServerApp {
    public static void main(String[] args) {
        SpringApplication.run(ConfigServerApp.class, args);
    }
}
// application.yml for Config Server
spring:
  cloud:
    config:
      server:
        git:
          uri: https://github.com/myorg/config-repo
          default-label: main

// 2. Service Discovery with Eureka
@SpringBootApplication
@EnableEurekaServer
public class DiscoveryServerApp { }

// Client registration (in each microservice)
@SpringBootApplication
@EnableDiscoveryClient
public class OrderServiceApp { }

// 3. API Gateway — Route & Filter
@SpringBootApplication
public class GatewayApp { }

// application.yml
spring:
  cloud:
    gateway:
      routes:
        - id: order-service
          uri: lb://ORDER-SERVICE    # Load-balanced via Eureka
          predicates:
            - Path=/api/orders/**
          filters:
            - StripPrefix=1
            - name: CircuitBreaker
              args:
                name: orderCB
                fallbackUri: forward:/fallback/orders
            - name: RateLimiter
              args:
                redis-rate-limiter.replenishRate: 10
                redis-rate-limiter.burstCapacity: 20

// 4. OpenFeign — Declarative REST Client
@FeignClient(name = "inventory-service", 
             fallbackFactory = InventoryFallbackFactory.class)
public interface InventoryClient {
    
    @GetMapping("/api/inventory/{productId}")
    InventoryResponse checkStock(@PathVariable String productId);
    
    @PostMapping("/api/inventory/reserve")
    ReservationResponse reserve(@RequestBody ReserveRequest request);
}

// Fallback for when inventory-service is down
@Component
public class InventoryFallbackFactory 
    implements FallbackFactory<InventoryClient> {
    
    @Override
    public InventoryClient create(Throwable cause) {
        return new InventoryClient() {
            @Override
            public InventoryResponse checkStock(String productId) {
                return InventoryResponse.unknown(); // graceful degradation
            }
            @Override
            public ReservationResponse reserve(ReserveRequest req) {
                throw new ServiceUnavailableException("Inventory service down");
            }
        };
    }
}

// 5. Spring Cloud Stream — Event-Driven Messaging
@Configuration
public class OrderEventConfig {
    
    @Bean
    public Supplier<OrderEvent> orderCreated() {
        return () -> new OrderEvent("ORDER_CREATED", orderId, amount);
    }
    
    @Bean
    public Consumer<OrderEvent> processPayment() {
        return event -> {
            log.info("Processing payment for order: {}", event.getOrderId());
            paymentService.process(event);
        };
    }
    
    @Bean
    public Function<OrderEvent, ShippingEvent> orderToShipping() {
        return orderEvent -> {
            log.info("Creating shipment for order: {}", orderEvent.getOrderId());
            return new ShippingEvent(orderEvent.getOrderId(), "PENDING");
        };
    }
}`,
    keyPoints: [
      "Config Server centralizes configuration for all microservices",
      "Service Discovery enables dynamic service location without hardcoded URLs",
      "API Gateway handles routing, rate limiting, and circuit breaking",
      "OpenFeign simplifies inter-service communication with declarative clients",
      "Spring Cloud Stream abstracts messaging brokers (Kafka, RabbitMQ)",
      "Distributed tracing tracks requests across multiple services"
    ]
  },
  {
    title: "## Spring Boot Testing — Complete Guide",
    content: `**Testing Pyramid in Spring Boot:**

1. **Unit Tests** — Test individual methods/classes (fastest, most numerous)
2. **Integration Tests** — Test Spring context, DB, multiple components
3. **Slice Tests** — Test specific layers (@WebMvcTest, @DataJpaTest)
4. **End-to-End Tests** — Test full application flow

**Key Annotations:**
| Annotation | Purpose |
|-----------|---------|
| @SpringBootTest | Full application context |
| @WebMvcTest | Controller layer only |
| @DataJpaTest | Repository layer only |
| @MockBean | Replace a bean with a Mockito mock |
| @TestContainers | Real databases in Docker for tests |`,
    codeExample: `// 1. Unit Test — Service Layer
@ExtendWith(MockitoExtension.class)
class OrderServiceTest {

    @Mock private OrderRepository orderRepo;
    @Mock private InventoryClient inventoryClient;
    @InjectMocks private OrderService orderService;

    @Test
    void shouldCreateOrder_WhenStockAvailable() {
        // Given
        OrderRequest request = new OrderRequest("PROD-1", 2);
        when(inventoryClient.checkStock("PROD-1"))
            .thenReturn(new InventoryResponse(true, 50));
        when(orderRepo.save(any(Order.class)))
            .thenReturn(Order.builder().id("ORD-1").status("CREATED").build());

        // When
        Order result = orderService.createOrder(request);

        // Then
        assertThat(result.getStatus()).isEqualTo("CREATED");
        verify(inventoryClient).checkStock("PROD-1");
        verify(orderRepo).save(any(Order.class));
    }

    @Test
    void shouldThrowException_WhenOutOfStock() {
        when(inventoryClient.checkStock("PROD-1"))
            .thenReturn(new InventoryResponse(false, 0));

        assertThrows(OutOfStockException.class,
            () -> orderService.createOrder(new OrderRequest("PROD-1", 2)));
        
        verify(orderRepo, never()).save(any());
    }
}

// 2. Controller Slice Test — @WebMvcTest
@WebMvcTest(OrderController.class)
class OrderControllerTest {

    @Autowired private MockMvc mockMvc;
    @MockBean private OrderService orderService;

    @Test
    void shouldReturnOrder_WhenExists() throws Exception {
        Order order = Order.builder().id("ORD-1").status("CREATED").build();
        when(orderService.findById("ORD-1")).thenReturn(Optional.of(order));

        mockMvc.perform(get("/api/orders/ORD-1"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.id").value("ORD-1"))
            .andExpect(jsonPath("$.status").value("CREATED"));
    }

    @Test
    void shouldReturn404_WhenNotFound() throws Exception {
        when(orderService.findById("X")).thenReturn(Optional.empty());

        mockMvc.perform(get("/api/orders/X"))
            .andExpect(status().isNotFound());
    }

    @Test
    void shouldValidateRequestBody() throws Exception {
        mockMvc.perform(post("/api/orders")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{}"))  // missing required fields
            .andExpect(status().isBadRequest())
            .andExpect(jsonPath("$.errors").isNotEmpty());
    }
}

// 3. Repository Test — @DataJpaTest with Testcontainers
@DataJpaTest
@Testcontainers
@AutoConfigureTestDatabase(replace = Replace.NONE)
class OrderRepositoryTest {

    @Container
    static PostgreSQLContainer<?> postgres = 
        new PostgreSQLContainer<>("postgres:15-alpine");

    @DynamicPropertySource
    static void configureProperties(DynamicPropertyRegistry registry) {
        registry.add("spring.datasource.url", postgres::getJdbcUrl);
        registry.add("spring.datasource.username", postgres::getUsername);
        registry.add("spring.datasource.password", postgres::getPassword);
    }

    @Autowired private OrderRepository repository;

    @Test
    void shouldFindOrdersByCustomerId() {
        // Given
        repository.save(new Order("cust-1", "CREATED", BigDecimal.TEN));
        repository.save(new Order("cust-1", "SHIPPED", BigDecimal.ONE));
        repository.save(new Order("cust-2", "CREATED", BigDecimal.TEN));

        // When
        List<Order> orders = repository.findByCustomerId("cust-1");

        // Then
        assertThat(orders).hasSize(2);
        assertThat(orders).allMatch(o -> o.getCustomerId().equals("cust-1"));
    }
}

// 4. Full Integration Test
@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT)
@Testcontainers
class OrderIntegrationTest {

    @Container static PostgreSQLContainer<?> postgres = ...;
    @Autowired private TestRestTemplate restTemplate;

    @Test
    void shouldCreateAndRetrieveOrder() {
        // Create
        OrderRequest request = new OrderRequest("PROD-1", 2);
        ResponseEntity<Order> createResp = restTemplate
            .postForEntity("/api/orders", request, Order.class);
        assertThat(createResp.getStatusCode()).isEqualTo(HttpStatus.CREATED);

        // Retrieve
        String orderId = createResp.getBody().getId();
        ResponseEntity<Order> getResp = restTemplate
            .getForEntity("/api/orders/" + orderId, Order.class);
        assertThat(getResp.getBody().getStatus()).isEqualTo("CREATED");
    }
}`,
    keyPoints: [
      "Follow the testing pyramid: many unit tests, fewer integration tests",
      "@WebMvcTest loads only the web layer — fast and focused",
      "@DataJpaTest loads only JPA components with an embedded DB",
      "Testcontainers runs real databases in Docker for accurate tests",
      "MockBean replaces Spring beans with Mockito mocks",
      "Always test both happy path and error scenarios"
    ]
  },
  {
    title: "## Spring Security Advanced — OAuth2 & JWT Deep Dive",
    content: `**Advanced Spring Security Patterns:**

Modern applications need more than basic auth. This section covers OAuth2 Resource Server configuration, JWT token handling, method-level security, and multi-tenancy patterns.

**OAuth2 Flow:**
1. User authenticates with Identity Provider (Keycloak, Auth0, Okta)
2. IdP issues a JWT access token
3. Client sends JWT in Authorization header
4. Spring Security validates the JWT and extracts authorities
5. Method-level security checks permissions`,
    codeExample: `// OAuth2 Resource Server Configuration
@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        return http
            .csrf(csrf -> csrf.disable())
            .sessionManagement(session -> 
                session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/public/**").permitAll()
                .requestMatchers("/api/admin/**").hasRole("ADMIN")
                .requestMatchers("/actuator/health").permitAll()
                .anyRequest().authenticated()
            )
            .oauth2ResourceServer(oauth2 -> oauth2
                .jwt(jwt -> jwt
                    .jwtAuthenticationConverter(jwtAuthConverter())
                )
            )
            .exceptionHandling(ex -> ex
                .authenticationEntryPoint(new CustomAuthEntryPoint())
                .accessDeniedHandler(new CustomAccessDeniedHandler())
            )
            .build();
    }

    // Extract roles from JWT claims
    @Bean
    public JwtAuthenticationConverter jwtAuthConverter() {
        JwtGrantedAuthoritiesConverter converter = 
            new JwtGrantedAuthoritiesConverter();
        converter.setAuthoritiesClaimName("roles");
        converter.setAuthorityPrefix("ROLE_");

        JwtAuthenticationConverter authConverter = 
            new JwtAuthenticationConverter();
        authConverter.setJwtGrantedAuthoritiesConverter(converter);
        return authConverter;
    }
}

// Method-Level Security
@Service
public class DocumentService {

    @PreAuthorize("hasRole('ADMIN') or #userId == authentication.name")
    public Document getUserDocument(String userId, String docId) {
        return documentRepo.findByUserIdAndId(userId, docId);
    }

    @PreAuthorize("hasAnyRole('EDITOR', 'ADMIN')")
    public Document createDocument(DocumentRequest request) {
        return documentRepo.save(mapToEntity(request));
    }

    @PostFilter("filterObject.ownerId == authentication.name or hasRole('ADMIN')")
    public List<Document> searchDocuments(String query) {
        return documentRepo.search(query);
    }
}

// Custom JWT with user details
@Component
public class CustomJwtDecoder implements JwtDecoder {
    
    private final NimbusJwtDecoder delegate;
    
    public CustomJwtDecoder(@Value("\${spring.security.oauth2.resourceserver.jwt.jwk-set-uri}") String jwkSetUri) {
        this.delegate = NimbusJwtDecoder.withJwkSetUri(jwkSetUri).build();
    }
    
    @Override
    public Jwt decode(String token) throws JwtException {
        Jwt jwt = delegate.decode(token);
        // Add custom validation
        if (jwt.getExpiresAt().isBefore(Instant.now())) {
            throw new JwtException("Token has expired");
        }
        return jwt;
    }
}`,
    keyPoints: [
      "OAuth2 Resource Server validates JWT tokens from identity providers",
      "Stateless session management is standard for REST APIs",
      "@PreAuthorize enables method-level security with SpEL expressions",
      "@PostFilter filters returned collections based on user permissions",
      "Custom JwtAuthenticationConverter maps JWT claims to Spring authorities",
      "Always handle authentication and authorization errors gracefully"
    ]
  }
];
