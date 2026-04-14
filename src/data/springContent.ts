import { TopicContent } from "./courseContent";
import { springAdvancedSections } from "./springAdvanced";

export const springContent: TopicContent = {
  overview: "Master Spring Framework and Spring Boot from absolute beginner to enterprise-level expert. This comprehensive course covers Spring Core, Spring MVC, Spring Data JPA, Spring Security, Microservices, and production deployment with complete code examples and real-world projects.",
  sections: [
    {
      title: "# Spring Framework & Spring Boot - Complete Course",
      content: `Welcome to the most comprehensive Spring Framework and Spring Boot course. This course takes you from zero knowledge to building production-ready enterprise applications.

**What You'll Master:**
- Spring Core (IoC, DI, Beans, Configuration)
- Spring Boot (Auto-configuration, Starters, Properties)
- Spring MVC (REST APIs, Controllers, Validation)
- Spring Data JPA (Entities, Repositories, Transactions)
- Spring Security (Authentication, JWT, Method Security)
- Microservices (Eureka, Gateway, Feign, Resilience4j)
- Advanced Topics (AOP, Caching, Messaging, Testing)
- Deployment (Docker, Cloud, Production Best Practices)

**Prerequisites:**
- Core Java knowledge (OOP, Collections, Exceptions)
- Basic understanding of databases
- Familiarity with Maven/Gradle (we'll cover basics)`,
      keyPoints: [
        "Complete beginner to advanced coverage",
        "Every concept explained with runnable code",
        "Real-world enterprise patterns and practices",
        "Interview preparation included",
        "Capstone projects for hands-on learning"
      ]
    },
    {
      title: "## 1. Introduction to Spring",
      content: `**What is Spring Framework?**

Spring is a comprehensive, modular framework for building enterprise Java applications. Created by Rod Johnson in 2003, it revolutionized Java development by solving the complexity of J2EE.

**The Problem Spring Solves:**

Before Spring, enterprise Java (J2EE/EJB) was:
- Extremely complex with heavy containers
- Tightly coupled code that was hard to test
- Required extensive XML configuration
- Difficult to manage dependencies manually

**Example of Life BEFORE Spring:**
\`\`\`java
// Without Spring - Tightly coupled, hard to test
public class OrderService {
    // Direct instantiation = tight coupling
    private EmailService emailService = new EmailService();
    private PaymentService paymentService = new PaymentService();
    private InventoryService inventoryService = new InventoryService();
    
    public void processOrder(Order order) {
        // If we need to change EmailService implementation,
        // we must modify this class - BAD!
        paymentService.charge(order);
        inventoryService.reduce(order);
        emailService.sendConfirmation(order);
    }
}
\`\`\`

**Problems with above code:**
1. Cannot easily swap implementations (testing, different environments)
2. OrderService creates its own dependencies
3. Tight coupling makes unit testing nearly impossible
4. Changes ripple through the codebase

**Life WITH Spring:**
\`\`\`java
// With Spring - Loosely coupled, easily testable
@Service
public class OrderService {
    private final EmailService emailService;
    private final PaymentService paymentService;
    private final InventoryService inventoryService;
    
    // Dependencies injected by Spring
    @Autowired
    public OrderService(EmailService emailService,
                        PaymentService paymentService,
                        InventoryService inventoryService) {
        this.emailService = emailService;
        this.paymentService = paymentService;
        this.inventoryService = inventoryService;
    }
    
    public void processOrder(Order order) {
        paymentService.charge(order);
        inventoryService.reduce(order);
        emailService.sendConfirmation(order);
    }
}
\`\`\`

**Benefits:**
- Dependencies injected externally (loose coupling)
- Easy to mock for unit tests
- Can swap implementations without code changes
- Spring manages object lifecycle

**Spring Ecosystem Overview:**

\`\`\`
┌─────────────────────────────────────────────────────────────┐
│                    SPRING ECOSYSTEM                          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │ Spring Core │  │ Spring MVC  │  │ Spring Data         │  │
│  │ (IoC, DI)   │  │ (Web Apps)  │  │ (JPA, MongoDB, etc) │  │
│  └─────────────┘  └─────────────┘  └─────────────────────┘  │
│                                                              │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │ Spring      │  │ Spring AOP  │  │ Spring Cloud        │  │
│  │ Security    │  │ (Aspects)   │  │ (Microservices)     │  │
│  └─────────────┘  └─────────────┘  └─────────────────────┘  │
│                                                              │
│  ┌─────────────────────────────────────────────────────┐    │
│  │              SPRING BOOT                             │    │
│  │  (Auto-configuration, Embedded Servers, Starters)   │    │
│  └─────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
\`\`\``,
      keyPoints: [
        "Spring solves tight coupling and testability issues",
        "Inversion of Control is the core principle",
        "Spring Boot simplifies Spring configuration",
        "Modular - use only what you need",
        "Industry standard for enterprise Java"
      ]
    },
    {
      title: "### 1.1 Spring vs Spring Boot",
      content: `**Spring Framework:**
- Core framework providing IoC and DI
- Requires manual configuration (XML or Java)
- Need to set up embedded servers manually
- More control, more boilerplate

**Spring Boot:**
- Built ON TOP of Spring Framework
- Opinionated defaults (auto-configuration)
- Embedded servers (Tomcat, Jetty, Undertow)
- Starter dependencies simplify Maven/Gradle
- Production-ready features (health checks, metrics)

**Comparison Table:**

| Aspect | Spring Framework | Spring Boot |
|--------|-----------------|-------------|
| Configuration | Manual (XML/Java) | Auto-configuration |
| Server | External (deploy WAR) | Embedded (run JAR) |
| Dependencies | Add each individually | Starters bundle them |
| Setup Time | Hours | Minutes |
| Boilerplate | Significant | Minimal |
| Best For | Fine-grained control | Rapid development |

**When to Use Which:**
- **Spring Boot** (99% of new projects): Rapid development, microservices, REST APIs
- **Spring Framework alone**: Legacy systems, specific deployment requirements

**Key Insight:** Spring Boot doesn't replace Spring—it enhances it with sensible defaults.`,
      codeExample: `// Spring Boot Application - Complete in just a few lines!
package com.example.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication  // Enables auto-configuration, component scanning
@RestController
public class DemoApplication {

    public static void main(String[] args) {
        // Starts embedded Tomcat, configures everything automatically
        SpringApplication.run(DemoApplication.class, args);
    }
    
    @GetMapping("/hello")
    public String hello() {
        return "Hello, Spring Boot!";
    }
}

// That's it! Run this and visit http://localhost:8080/hello
// No XML, no external server, no complex setup!`,
      keyPoints: [
        "Spring Boot = Spring Framework + Auto-configuration + Embedded Server",
        "@SpringBootApplication combines 3 annotations",
        "Starters bundle related dependencies",
        "Convention over configuration philosophy"
      ]
    },
    {
      title: "## 2. Spring Core - IoC and Dependency Injection",
      content: `**Inversion of Control (IoC) - The Heart of Spring**

IoC is a design principle where the control of object creation and lifecycle is transferred from the application code to a container (Spring).

**Traditional Control vs Inverted Control:**

\`\`\`
TRADITIONAL (You control object creation):
┌──────────────────┐
│   Your Code      │
│                  │
│  new Service()   │──▶ Creates dependencies manually
│  new Repository()│
│  new Controller()│
└──────────────────┘

INVERTED (Container controls creation):
┌──────────────────┐     ┌─────────────────────┐
│   Your Code      │◀────│  Spring Container   │
│                  │     │                     │
│  @Autowired      │     │  Creates beans      │
│  service         │     │  Manages lifecycle  │
│                  │     │  Injects dependencies│
└──────────────────┘     └─────────────────────┘
\`\`\`

**Dependency Injection (DI) - Implementation of IoC**

DI is the mechanism by which dependencies are "injected" into objects rather than objects creating their own dependencies.

**Three Types of Dependency Injection:**

1. **Constructor Injection (Recommended)**
2. **Setter Injection**
3. **Field Injection (Avoid in production)**`,
      codeExample: `// ============ 1. CONSTRUCTOR INJECTION (RECOMMENDED) ============
// Most preferred - ensures dependencies are set, immutable, testable

@Service
public class OrderService {
    
    private final PaymentService paymentService;
    private final EmailService emailService;
    
    // Constructor injection - Spring injects dependencies here
    // @Autowired is optional for single constructor (Spring 4.3+)
    public OrderService(PaymentService paymentService, 
                        EmailService emailService) {
        this.paymentService = paymentService;
        this.emailService = emailService;
    }
    
    public void processOrder(Order order) {
        paymentService.charge(order);
        emailService.sendConfirmation(order);
    }
}

// Why Constructor Injection is best:
// ✅ Dependencies are required (can't create object without them)
// ✅ Fields can be final (immutable)
// ✅ Easy to unit test with mocks
// ✅ Clear dependencies visible in constructor

// ============ 2. SETTER INJECTION ============
// Use when dependencies are optional

@Service
public class NotificationService {
    
    private EmailService emailService;
    private SmsService smsService;
    
    @Autowired
    public void setEmailService(EmailService emailService) {
        this.emailService = emailService;
    }
    
    @Autowired(required = false)  // Optional dependency
    public void setSmsService(SmsService smsService) {
        this.smsService = smsService;
    }
    
    public void notify(User user, String message) {
        emailService.send(user.getEmail(), message);
        if (smsService != null) {
            smsService.send(user.getPhone(), message);
        }
    }
}

// ============ 3. FIELD INJECTION (AVOID) ============
// Simple but has drawbacks

@Service
public class ProductService {
    
    @Autowired  // Injected directly into field
    private ProductRepository repository;
    
    // Problems with field injection:
    // ❌ Cannot make field final
    // ❌ Hides dependencies (not visible in constructor)
    // ❌ Harder to test (need reflection or Spring context)
    // ❌ Tight coupling to Spring framework
}

// ============ INTERFACE-BASED INJECTION ============
// Best practice: Program to interfaces

public interface PaymentProcessor {
    void process(Payment payment);
}

@Service("creditCardProcessor")
public class CreditCardProcessor implements PaymentProcessor {
    @Override
    public void process(Payment payment) {
        // Credit card processing logic
    }
}

@Service("paypalProcessor")
public class PayPalProcessor implements PaymentProcessor {
    @Override
    public void process(Payment payment) {
        // PayPal processing logic
    }
}

@Service
public class PaymentService {
    
    private final PaymentProcessor processor;
    
    // Inject interface - implementation can be swapped
    public PaymentService(@Qualifier("creditCardProcessor") 
                          PaymentProcessor processor) {
        this.processor = processor;
    }
}`,
      keyPoints: [
        "IoC inverts control from application to container",
        "DI is the implementation mechanism for IoC",
        "Constructor injection is preferred (immutable, testable)",
        "Field injection is convenient but discouraged",
        "Program to interfaces for flexibility"
      ]
    },
    {
      title: "### 2.1 Spring Beans and Bean Lifecycle",
      content: `**What is a Spring Bean?**

A Bean is any object that is managed by the Spring IoC container. Spring creates, configures, and manages beans throughout their lifecycle.

**Ways to Define Beans:**

1. **@Component** and stereotype annotations (@Service, @Repository, @Controller)
2. **@Bean** methods in @Configuration classes
3. XML configuration (legacy)

**Bean Scopes:**

| Scope | Description | Use Case |
|-------|-------------|----------|
| singleton (default) | One instance per container | Stateless services |
| prototype | New instance each time | Stateful objects |
| request | One per HTTP request | Request-specific data |
| session | One per HTTP session | User session data |
| application | One per ServletContext | App-wide config |

**Complete Bean Lifecycle:**

\`\`\`
┌─────────────────────────────────────────────────────────────────┐
│                    SPRING BEAN LIFECYCLE                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  1. Instantiation                                               │
│     └─▶ Spring creates bean instance                            │
│                                                                  │
│  2. Populate Properties                                         │
│     └─▶ Dependency injection occurs                             │
│                                                                  │
│  3. BeanNameAware.setBeanName()                                 │
│     └─▶ Bean receives its name                                  │
│                                                                  │
│  4. BeanFactoryAware.setBeanFactory()                           │
│     └─▶ Bean receives reference to factory                      │
│                                                                  │
│  5. ApplicationContextAware.setApplicationContext()             │
│     └─▶ Bean receives context reference                         │
│                                                                  │
│  6. BeanPostProcessor.postProcessBeforeInitialization()         │
│     └─▶ Custom processing BEFORE init                           │
│                                                                  │
│  7. @PostConstruct / InitializingBean.afterPropertiesSet()      │
│     └─▶ Initialization callback                                 │
│                                                                  │
│  8. Custom init-method                                          │
│     └─▶ User-defined initialization                             │
│                                                                  │
│  9. BeanPostProcessor.postProcessAfterInitialization()          │
│     └─▶ Custom processing AFTER init (proxies created here)     │
│                                                                  │
│  ════════════════════════════════════════════════════════════   │
│                    BEAN IS READY FOR USE                         │
│  ════════════════════════════════════════════════════════════   │
│                                                                  │
│  10. @PreDestroy / DisposableBean.destroy()                     │
│      └─▶ Cleanup before destruction                             │
│                                                                  │
│  11. Custom destroy-method                                      │
│      └─▶ User-defined cleanup                                   │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
\`\`\``,
      codeExample: `// ============ BEAN DEFINITION EXAMPLES ============

// 1. Component Scanning - Automatic bean detection
@Service  // Specialization of @Component for service layer
public class UserService {
    // Automatically detected and registered as bean
}

@Repository  // Specialization for data access layer
public class UserRepository {
    // Also enables exception translation
}

@Controller  // Specialization for web layer
public class UserController {
    // Handles HTTP requests
}

// 2. @Bean method in @Configuration class
@Configuration
public class AppConfig {
    
    @Bean
    public DataSource dataSource() {
        HikariDataSource ds = new HikariDataSource();
        ds.setJdbcUrl("jdbc:mysql://localhost:3306/mydb");
        ds.setUsername("root");
        ds.setPassword("password");
        return ds;
    }
    
    @Bean(name = "emailSender")
    @Scope("prototype")  // New instance each time
    public EmailSender emailSender() {
        return new SmtpEmailSender();
    }
}

// ============ BEAN LIFECYCLE CALLBACKS ============

@Component
public class DatabaseConnectionPool implements 
        InitializingBean, DisposableBean, 
        BeanNameAware, ApplicationContextAware {
    
    private String beanName;
    private ApplicationContext context;
    private Connection connection;
    
    // Called after bean name is set
    @Override
    public void setBeanName(String name) {
        this.beanName = name;
        System.out.println("1. Bean name set: " + name);
    }
    
    // Called after context is available
    @Override
    public void setApplicationContext(ApplicationContext ctx) {
        this.context = ctx;
        System.out.println("2. ApplicationContext set");
    }
    
    // Called after properties set
    @PostConstruct
    public void postConstruct() {
        System.out.println("3. @PostConstruct - Initialize resources");
    }
    
    // InitializingBean callback
    @Override
    public void afterPropertiesSet() throws Exception {
        System.out.println("4. afterPropertiesSet - Open connection");
        this.connection = createConnection();
    }
    
    // DisposableBean callback
    @Override
    public void destroy() throws Exception {
        System.out.println("5. destroy - Closing connection");
        if (connection != null) {
            connection.close();
        }
    }
    
    @PreDestroy
    public void preDestroy() {
        System.out.println("5b. @PreDestroy - Cleanup");
    }
    
    private Connection createConnection() {
        // Create database connection
        return null;
    }
}

// ============ BEAN SCOPES EXAMPLE ============

@Configuration
public class ScopeConfig {
    
    @Bean
    @Scope("singleton")  // Default - one instance
    public AuditLogger auditLogger() {
        return new AuditLogger();
    }
    
    @Bean
    @Scope("prototype")  // New instance each injection
    public ShoppingCart shoppingCart() {
        return new ShoppingCart();
    }
    
    @Bean
    @Scope(value = WebApplicationContext.SCOPE_REQUEST, 
           proxyMode = ScopedProxyMode.TARGET_CLASS)
    public RequestContext requestContext() {
        return new RequestContext();
    }
}

// ============ CUSTOM BEANPOSTPROCESSOR ============

@Component
public class LoggingBeanPostProcessor implements BeanPostProcessor {
    
    @Override
    public Object postProcessBeforeInitialization(Object bean, String beanName) {
        System.out.println("Before init: " + beanName);
        return bean;
    }
    
    @Override
    public Object postProcessAfterInitialization(Object bean, String beanName) {
        System.out.println("After init: " + beanName);
        // This is where Spring creates proxies for AOP!
        return bean;
    }
}`,
      keyPoints: [
        "Beans are objects managed by Spring container",
        "@Component family for auto-detection, @Bean for explicit",
        "Singleton scope is default (one instance)",
        "Prototype creates new instance each time",
        "@PostConstruct/@PreDestroy for lifecycle callbacks",
        "BeanPostProcessor enables custom bean processing"
      ]
    },
    {
      title: "### 2.2 ApplicationContext vs BeanFactory",
      content: `**BeanFactory:**
- Basic container providing DI
- Lazy initialization by default
- Minimal features

**ApplicationContext:**
- Advanced container (extends BeanFactory)
- Eager initialization by default
- Event publication, internationalization, resource loading
- **Always use ApplicationContext in modern apps**

**Comparison:**

| Feature | BeanFactory | ApplicationContext |
|---------|-------------|-------------------|
| Bean Loading | Lazy | Eager (default) |
| Internationalization | ❌ | ✅ |
| Event Publication | ❌ | ✅ |
| AOP Support | Limited | Full |
| Annotation Support | Limited | Full |
| Web Features | ❌ | ✅ |

**ApplicationContext Implementations:**

\`\`\`
ApplicationContext (Interface)
├── ClassPathXmlApplicationContext  (XML from classpath)
├── FileSystemXmlApplicationContext (XML from file system)
├── AnnotationConfigApplicationContext (Java config)
├── GenericWebApplicationContext (Web apps)
└── SpringApplication (Spring Boot)
\`\`\``,
      codeExample: `// ============ CREATING APPLICATION CONTEXT ============

// 1. Spring Boot (most common) - auto-creates context
@SpringBootApplication
public class MyApp {
    public static void main(String[] args) {
        ApplicationContext context = 
            SpringApplication.run(MyApp.class, args);
        
        // Get beans from context
        UserService userService = context.getBean(UserService.class);
    }
}

// 2. Annotation-based configuration (without Spring Boot)
public class StandaloneApp {
    public static void main(String[] args) {
        ApplicationContext context = 
            new AnnotationConfigApplicationContext(AppConfig.class);
        
        UserService userService = context.getBean(UserService.class);
        userService.doSomething();
        
        // Close context to trigger @PreDestroy
        ((AnnotationConfigApplicationContext) context).close();
    }
}

@Configuration
@ComponentScan("com.example")
class AppConfig {
    // Configuration here
}

// 3. XML-based (legacy)
public class LegacyApp {
    public static void main(String[] args) {
        ApplicationContext context = 
            new ClassPathXmlApplicationContext("applicationContext.xml");
        
        UserService userService = 
            (UserService) context.getBean("userService");
    }
}

// ============ ACCESSING CONTEXT IN BEANS ============

@Service
public class ContextAwareService implements ApplicationContextAware {
    
    private ApplicationContext context;
    
    @Override
    public void setApplicationContext(ApplicationContext ctx) {
        this.context = ctx;
    }
    
    // Access other beans dynamically
    public void doSomething() {
        // Get bean by type
        EmailService emailService = context.getBean(EmailService.class);
        
        // Get bean by name
        Object bean = context.getBean("customBean");
        
        // Check if bean exists
        boolean exists = context.containsBean("myBean");
        
        // Get environment properties
        String dbUrl = context.getEnvironment()
                              .getProperty("database.url");
    }
}

// ============ PUBLISHING EVENTS ============

// Custom event
public class UserRegisteredEvent extends ApplicationEvent {
    private final User user;
    
    public UserRegisteredEvent(Object source, User user) {
        super(source);
        this.user = user;
    }
    
    public User getUser() { return user; }
}

// Publisher
@Service
public class UserService {
    
    @Autowired
    private ApplicationEventPublisher eventPublisher;
    
    public void registerUser(User user) {
        // Save user...
        
        // Publish event
        eventPublisher.publishEvent(
            new UserRegisteredEvent(this, user));
    }
}

// Listener
@Component
public class WelcomeEmailListener {
    
    @EventListener
    public void onUserRegistered(UserRegisteredEvent event) {
        User user = event.getUser();
        // Send welcome email
        System.out.println("Sending welcome email to: " + user.getEmail());
    }
    
    @EventListener
    @Async  // Handle asynchronously
    public void sendWelcomeGift(UserRegisteredEvent event) {
        // Process in background thread
    }
}`,
      keyPoints: [
        "Always use ApplicationContext over BeanFactory",
        "ApplicationContext provides full enterprise features",
        "Spring Boot creates context automatically",
        "Events enable loose coupling between components",
        "@EventListener handles events declaratively"
      ]
    },
    {
      title: "### 2.3 Spring Configuration Methods",
      content: `Spring supports three configuration approaches:

**1. Java-based Configuration (Recommended)**
- Type-safe, IDE support, refactoring-friendly
- @Configuration, @Bean, @ComponentScan

**2. Annotation-based Configuration**
- @Component family, @Autowired
- Less centralized, convention-based

**3. XML-based Configuration (Legacy)**
- Verbose, error-prone
- Still used in legacy systems

**Best Practice:** Combine Java config (@Configuration) with annotations (@Service, @Repository) for optimal flexibility.`,
      codeExample: `// ============ JAVA-BASED CONFIGURATION ============

@Configuration
@ComponentScan(basePackages = "com.example")
@PropertySource("classpath:application.properties")
@EnableTransactionManagement
public class AppConfig {
    
    @Value("\${database.url}")
    private String dbUrl;
    
    @Value("\${database.username}")
    private String dbUser;
    
    @Value("\${database.password}")
    private String dbPassword;
    
    @Bean
    public DataSource dataSource() {
        HikariConfig config = new HikariConfig();
        config.setJdbcUrl(dbUrl);
        config.setUsername(dbUser);
        config.setPassword(dbPassword);
        config.setMaximumPoolSize(10);
        return new HikariDataSource(config);
    }
    
    @Bean
    public JdbcTemplate jdbcTemplate(DataSource dataSource) {
        return new JdbcTemplate(dataSource);
    }
    
    // Conditional bean
    @Bean
    @ConditionalOnProperty(name = "cache.enabled", havingValue = "true")
    public CacheManager cacheManager() {
        return new ConcurrentMapCacheManager("users", "products");
    }
    
    // Profile-specific bean
    @Bean
    @Profile("development")
    public EmailService devEmailService() {
        return new MockEmailService(); // Logs instead of sending
    }
    
    @Bean
    @Profile("production")
    public EmailService prodEmailService() {
        return new SmtpEmailService(); // Actually sends emails
    }
}

// ============ ANNOTATION-BASED CONFIGURATION ============

@Service
@Transactional
public class ProductService {
    
    private final ProductRepository repository;
    private final PriceCalculator calculator;
    
    // Constructor injection (preferred)
    @Autowired
    public ProductService(ProductRepository repository,
                          PriceCalculator calculator) {
        this.repository = repository;
        this.calculator = calculator;
    }
    
    public Product findById(Long id) {
        return repository.findById(id)
            .orElseThrow(() -> new ProductNotFoundException(id));
    }
}

// Using @Primary when multiple implementations exist
@Repository
@Primary  // This will be injected by default
public class JpaProductRepository implements ProductRepository {
    // JPA implementation
}

@Repository("mongoProductRepo")
public class MongoProductRepository implements ProductRepository {
    // MongoDB implementation
}

// Selecting specific implementation with @Qualifier
@Service
public class AnalyticsService {
    
    private final ProductRepository repository;
    
    @Autowired
    public AnalyticsService(
            @Qualifier("mongoProductRepo") ProductRepository repository) {
        this.repository = repository;
    }
}

// ============ COMBINING CONFIGURATIONS ============

@Configuration
@Import({DatabaseConfig.class, SecurityConfig.class, CacheConfig.class})
public class MainConfig {
    // Imports other configuration classes
}

// Separate configurations for modularity
@Configuration
public class DatabaseConfig {
    @Bean
    public DataSource dataSource() { /* ... */ }
}

@Configuration
public class SecurityConfig {
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}

// ============ PROFILES ============

// application.properties
// spring.profiles.active=development

// application-development.properties
// database.url=jdbc:h2:mem:devdb
// logging.level.root=DEBUG

// application-production.properties
// database.url=jdbc:mysql://prod-server:3306/proddb
// logging.level.root=WARN

@Configuration
public class ProfileConfig {
    
    @Bean
    @Profile("development")
    public DataSource h2DataSource() {
        return new EmbeddedDatabaseBuilder()
            .setType(EmbeddedDatabaseType.H2)
            .build();
    }
    
    @Bean
    @Profile("production")
    public DataSource mysqlDataSource() {
        // Production MySQL config
        return null;
    }
}`,
      keyPoints: [
        "Java config is type-safe and refactoring-friendly",
        "@ComponentScan finds @Component annotations",
        "@PropertySource loads external properties",
        "@Profile enables environment-specific beans",
        "@Primary sets default when multiple beans exist",
        "@Qualifier selects specific implementation"
      ]
    },
    {
      title: "### 2.4 Spring Expression Language (SpEL)",
      content: `**What is SpEL?**

Spring Expression Language is a powerful expression language for querying and manipulating objects at runtime. It supports property access, method invocation, operators, and more.

**SpEL Features:**
- Literal expressions
- Property and method access
- Operators (arithmetic, relational, logical)
- Regular expressions
- Collection selection and projection
- Conditional expressions (ternary)`,
      codeExample: `// ============ SpEL BASICS ============

@Component
public class SpelDemoService {
    
    // Literal values
    @Value("#{100}")
    private int intValue;  // 100
    
    @Value("#{'Hello World'}")
    private String stringValue;
    
    @Value("#{true}")
    private boolean boolValue;
    
    // Arithmetic operations
    @Value("#{10 * 5}")
    private int product;  // 50
    
    @Value("#{100 / 4}")
    private int quotient;  // 25
    
    @Value("#{10 % 3}")
    private int remainder;  // 1
    
    @Value("#{2 ^ 10}")
    private int power;  // 1024
    
    // String operations
    @Value("#{'Hello'.concat(' World')}")
    private String concatenated;
    
    @Value("#{'Hello World'.length()}")
    private int stringLength;  // 11
    
    @Value("#{'hello'.toUpperCase()}")
    private String upper;  // HELLO
    
    // Relational operators
    @Value("#{10 > 5}")
    private boolean greater;  // true
    
    @Value("#{10 == 10}")
    private boolean equal;  // true
    
    // Logical operators
    @Value("#{true and false}")
    private boolean andResult;  // false
    
    @Value("#{true or false}")
    private boolean orResult;  // true
    
    @Value("#{!true}")
    private boolean notResult;  // false
    
    // Ternary operator
    @Value("#{10 > 5 ? 'Greater' : 'Smaller'}")
    private String ternary;  // Greater
    
    // Elvis operator (null-safe default)
    @Value("#{null ?: 'Default Value'}")
    private String elvis;  // Default Value
    
    // Regular expressions
    @Value("#{'john@email.com' matches '[a-z]+@[a-z]+\\.com'}")
    private boolean emailMatch;  // true
}

// ============ ACCESSING BEANS AND PROPERTIES ============

@Component
public class SpelBeanAccess {
    
    // Access other bean's property
    @Value("#{userService.defaultRole}")
    private String defaultRole;
    
    // Call other bean's method
    @Value("#{userService.getActiveUserCount()}")
    private int activeUsers;
    
    // Access system properties
    @Value("#{systemProperties['user.home']}")
    private String userHome;
    
    // Access environment variables
    @Value("#{systemEnvironment['JAVA_HOME']}")
    private String javaHome;
    
    // Access application properties
    @Value("#{environment['app.name']}")
    private String appName;
    
    // Combine with property placeholder
    @Value("#{'\${app.name}'.toUpperCase()}")
    private String upperAppName;
}

// ============ COLLECTION OPERATIONS ============

@Component
public class SpelCollections {
    
    // Inline list
    @Value("#{{'red', 'green', 'blue'}}")
    private List<String> colors;
    
    // Inline map
    @Value("#{{name: 'John', age: 30}}")
    private Map<String, Object> person;
    
    // Collection selection (filter)
    // Select users where age > 18
    @Value("#{userList.?[age > 18]}")
    private List<User> adults;
    
    // Collection projection (transform)
    // Get only names from user list
    @Value("#{userList.![name]}")
    private List<String> names;
    
    // First matching element
    @Value("#{userList.^[age > 18]}")
    private User firstAdult;
    
    // Last matching element
    @Value("#{userList.$[age > 18]}")
    private User lastAdult;
}

// ============ SpEL IN ANNOTATIONS ============

@Service
public class ConditionalService {
    
    // Conditional caching based on SpEL
    @Cacheable(value = "users", 
               condition = "#id > 10",
               unless = "#result == null")
    public User findUser(Long id) {
        return userRepository.findById(id).orElse(null);
    }
    
    // Security with SpEL
    @PreAuthorize("hasRole('ADMIN') or #username == authentication.name")
    public void updateUser(String username, UserDTO dto) {
        // Only admin or the user themselves can update
    }
    
    // Scheduled with SpEL
    @Scheduled(cron = "\${cron.expression}")
    public void scheduledTask() {
        // Runs based on property
    }
}

// ============ PROGRAMMATIC SpEL ============

@Service
public class SpelParser {
    
    public void parseExpression() {
        ExpressionParser parser = new SpelExpressionParser();
        
        // Simple expression
        Expression exp = parser.parseExpression("'Hello World'");
        String message = exp.getValue(String.class);
        
        // With context (root object)
        User user = new User("John", 30);
        StandardEvaluationContext context = new StandardEvaluationContext(user);
        
        String name = parser.parseExpression("name")
                           .getValue(context, String.class);
        
        Boolean isAdult = parser.parseExpression("age >= 18")
                               .getValue(context, Boolean.class);
        
        // Modify value
        parser.parseExpression("name")
              .setValue(context, "Jane");
    }
}`,
      keyPoints: [
        "SpEL enables runtime expression evaluation",
        "#{} is SpEL, ${} is property placeholder",
        "Access beans, properties, system environment",
        "Collection selection (?[]) and projection (![]) are powerful",
        "Used extensively in @Cacheable, @PreAuthorize, etc."
      ]
    },
    {
      title: "## 3. Spring Boot Fundamentals",
      content: `**What is Spring Boot?**

Spring Boot is an opinionated framework that simplifies Spring application development by providing:

1. **Auto-configuration** - Automatically configures beans based on classpath
2. **Starter POMs** - Curated dependency combinations
3. **Embedded servers** - No need for external Tomcat/Jetty
4. **Production features** - Health checks, metrics, externalized config
5. **No code generation** - No XML configuration required

**Spring Boot Workflow:**

\`\`\`
┌─────────────────────────────────────────────────────────────┐
│                   SPRING BOOT STARTUP                        │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  1. SpringApplication.run() called                          │
│     │                                                        │
│  2. Create ApplicationContext                               │
│     │                                                        │
│  3. Scan classpath for dependencies                         │
│     │                                                        │
│  4. Auto-configuration kicks in                             │
│     ├── Found spring-boot-starter-web?                      │
│     │   └── Configure DispatcherServlet, Jackson, Tomcat    │
│     ├── Found spring-boot-starter-data-jpa?                 │
│     │   └── Configure EntityManagerFactory, DataSource      │
│     └── Found spring-boot-starter-security?                 │
│         └── Configure SecurityFilterChain                   │
│                                                              │
│  5. Load application.properties/yml                         │
│     │                                                        │
│  6. Component scanning (@Component, @Service, etc.)         │
│     │                                                        │
│  7. Start embedded server (Tomcat/Jetty/Undertow)          │
│     │                                                        │
│  8. Application ready!                                       │
└─────────────────────────────────────────────────────────────┘
\`\`\``,
      codeExample: `// ============ SPRING BOOT APPLICATION ============

@SpringBootApplication  // Combines 3 annotations:
// @Configuration - Java-based config
// @EnableAutoConfiguration - Enables auto-config
// @ComponentScan - Scans current package and sub-packages
public class ECommerceApplication {

    public static void main(String[] args) {
        // Bootstrap the application
        SpringApplication app = new SpringApplication(ECommerceApplication.class);
        
        // Customize startup (optional)
        app.setBannerMode(Banner.Mode.OFF);
        app.setAdditionalProfiles("development");
        
        // Run and get context
        ApplicationContext context = app.run(args);
        
        // Application is now running!
        System.out.println("Application started successfully!");
    }
}

// ============ PROJECT STRUCTURE ============
/*
src/
├── main/
│   ├── java/
│   │   └── com/example/ecommerce/
│   │       ├── ECommerceApplication.java      # Main class
│   │       ├── controller/                     # REST controllers
│   │       │   ├── ProductController.java
│   │       │   └── OrderController.java
│   │       ├── service/                        # Business logic
│   │       │   ├── ProductService.java
│   │       │   └── OrderService.java
│   │       ├── repository/                     # Data access
│   │       │   ├── ProductRepository.java
│   │       │   └── OrderRepository.java
│   │       ├── model/                          # Entities
│   │       │   ├── Product.java
│   │       │   └── Order.java
│   │       ├── dto/                            # Data transfer objects
│   │       │   ├── ProductDTO.java
│   │       │   └── OrderDTO.java
│   │       ├── exception/                      # Custom exceptions
│   │       │   └── ResourceNotFoundException.java
│   │       └── config/                         # Configuration
│   │           └── SecurityConfig.java
│   └── resources/
│       ├── application.properties              # Main config
│       ├── application-dev.properties          # Dev profile
│       ├── application-prod.properties         # Prod profile
│       ├── static/                             # Static files (CSS, JS)
│       └── templates/                          # Thymeleaf templates
└── test/
    └── java/
        └── com/example/ecommerce/
            └── controller/
                └── ProductControllerTest.java
*/`,
      keyPoints: [
        "@SpringBootApplication is the entry point",
        "Auto-configuration based on classpath dependencies",
        "Embedded server eliminates deployment complexity",
        "Opinionated defaults with override capability",
        "Follow standard project structure for clarity"
      ]
    },
    {
      title: "### 3.1 Spring Boot Starters",
      content: `**What are Starters?**

Starters are curated sets of dependencies that provide everything needed for a specific feature. They follow the naming convention: \`spring-boot-starter-*\`

**Common Starters:**

| Starter | Purpose | Key Dependencies |
|---------|---------|-----------------|
| spring-boot-starter-web | Web/REST APIs | Tomcat, Spring MVC, Jackson |
| spring-boot-starter-data-jpa | Database access | Hibernate, Spring Data JPA |
| spring-boot-starter-security | Authentication | Spring Security |
| spring-boot-starter-validation | Input validation | Hibernate Validator |
| spring-boot-starter-test | Testing | JUnit, Mockito, Spring Test |
| spring-boot-starter-actuator | Monitoring | Health, Metrics endpoints |
| spring-boot-starter-cache | Caching | Spring Cache abstraction |
| spring-boot-starter-mail | Email | JavaMail |`,
      codeExample: `<!-- ============ pom.xml - MAVEN CONFIGURATION ============ -->
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 
         https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    
    <!-- Spring Boot Parent (manages versions) -->
    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.2.0</version>
        <relativePath/>
    </parent>
    
    <groupId>com.example</groupId>
    <artifactId>ecommerce</artifactId>
    <version>1.0.0</version>
    <name>E-Commerce Application</name>
    
    <properties>
        <java.version>17</java.version>
    </properties>
    
    <dependencies>
        <!-- Web + REST API -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
            <!-- Includes: Tomcat, Spring MVC, Jackson, Validation -->
        </dependency>
        
        <!-- Database (JPA + Hibernate) -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-jpa</artifactId>
            <!-- Includes: Hibernate, Spring Data JPA, HikariCP -->
        </dependency>
        
        <!-- PostgreSQL Driver -->
        <dependency>
            <groupId>org.postgresql</groupId>
            <artifactId>postgresql</artifactId>
            <scope>runtime</scope>
        </dependency>
        
        <!-- Security -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-security</artifactId>
        </dependency>
        
        <!-- Validation -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-validation</artifactId>
        </dependency>
        
        <!-- Monitoring -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-actuator</artifactId>
        </dependency>
        
        <!-- Lombok (reduces boilerplate) -->
        <dependency>
            <groupId>org.projectlombok</groupId>
            <artifactId>lombok</artifactId>
            <optional>true</optional>
        </dependency>
        
        <!-- Testing -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-test</artifactId>
            <scope>test</scope>
            <!-- Includes: JUnit 5, Mockito, AssertJ, Spring Test -->
        </dependency>
        
        <!-- Security Testing -->
        <dependency>
            <groupId>org.springframework.security</groupId>
            <artifactId>spring-security-test</artifactId>
            <scope>test</scope>
        </dependency>
    </dependencies>
    
    <build>
        <plugins>
            <!-- Spring Boot Maven Plugin -->
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
                <configuration>
                    <excludes>
                        <exclude>
                            <groupId>org.projectlombok</groupId>
                            <artifactId>lombok</artifactId>
                        </exclude>
                    </excludes>
                </configuration>
            </plugin>
        </plugins>
    </build>
</project>

// ============ WHAT STARTERS PROVIDE ============

// Adding spring-boot-starter-web automatically:
// 1. Configures DispatcherServlet
// 2. Starts embedded Tomcat on port 8080
// 3. Configures Jackson for JSON serialization
// 4. Sets up error handling

// Adding spring-boot-starter-data-jpa automatically:
// 1. Configures EntityManagerFactory
// 2. Sets up HikariCP connection pool
// 3. Enables transaction management
// 4. Configures Hibernate as JPA provider

// You DON'T need to do this manually anymore!`,
      keyPoints: [
        "Starters bundle related dependencies together",
        "spring-boot-starter-parent manages versions",
        "No need to specify versions for managed dependencies",
        "Each starter triggers specific auto-configuration",
        "Use spring-boot-starter-test for testing"
      ]
    },
    {
      title: "### 3.2 Application Properties",
      content: `Spring Boot supports externalized configuration through properties files, YAML, environment variables, and command-line arguments.

**Configuration Priority (highest to lowest):**
1. Command line arguments
2. SPRING_APPLICATION_JSON
3. ServletConfig/Context parameters
4. JNDI attributes
5. System properties
6. OS environment variables
7. Profile-specific properties (application-{profile}.properties)
8. Application properties (application.properties/yml)
9. @PropertySource annotations
10. Default properties`,
      codeExample: `# ============ application.properties ============

# Server Configuration
server.port=8080
server.servlet.context-path=/api

# Database Configuration
spring.datasource.url=jdbc:postgresql://localhost:5432/ecommerce
spring.datasource.username=postgres
spring.datasource.password=secret
spring.datasource.driver-class-name=org.postgresql.Driver

# HikariCP Connection Pool
spring.datasource.hikari.maximum-pool-size=10
spring.datasource.hikari.minimum-idle=5
spring.datasource.hikari.idle-timeout=300000

# JPA / Hibernate
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect

# Logging
logging.level.root=INFO
logging.level.com.example=DEBUG
logging.level.org.springframework.security=DEBUG
logging.level.org.hibernate.SQL=DEBUG
logging.file.name=logs/application.log

# Actuator Endpoints
management.endpoints.web.exposure.include=health,info,metrics
management.endpoint.health.show-details=always

# Custom Properties
app.name=E-Commerce Platform
app.version=1.0.0
app.jwt.secret=mySecretKey
app.jwt.expiration=86400000
app.upload.max-size=10MB

# ============ application.yml (alternative) ============
# YAML is more readable for hierarchical config

# server:
#   port: 8080
#   servlet:
#     context-path: /api
# 
# spring:
#   datasource:
#     url: jdbc:postgresql://localhost:5432/ecommerce
#     username: postgres
#     password: secret
#     hikari:
#       maximum-pool-size: 10
#   
#   jpa:
#     hibernate:
#       ddl-auto: validate
#     show-sql: true
# 
# app:
#   jwt:
#     secret: mySecretKey
#     expiration: 86400000

# ============ application-dev.properties ============
# Development profile

spring.datasource.url=jdbc:h2:mem:devdb
spring.datasource.driver-class-name=org.h2.Driver
spring.h2.console.enabled=true
spring.jpa.hibernate.ddl-auto=create-drop
logging.level.root=DEBUG

# ============ application-prod.properties ============
# Production profile

spring.datasource.url=\${DATABASE_URL}
spring.datasource.username=\${DATABASE_USER}
spring.datasource.password=\${DATABASE_PASSWORD}
spring.jpa.hibernate.ddl-auto=none
logging.level.root=WARN

# ============ ACCESSING PROPERTIES IN CODE ============

@Configuration
@ConfigurationProperties(prefix = "app")
@Validated
public class AppProperties {
    
    @NotBlank
    private String name;
    
    private String version;
    
    @Valid
    private JwtProperties jwt = new JwtProperties();
    
    @Valid
    private UploadProperties upload = new UploadProperties();
    
    // Getters and Setters
    
    public static class JwtProperties {
        @NotBlank
        private String secret;
        
        @Positive
        private long expiration;
        
        // Getters and Setters
    }
    
    public static class UploadProperties {
        private String maxSize = "5MB";
        
        // Getters and Setters
    }
}

// Enable configuration properties
@SpringBootApplication
@EnableConfigurationProperties(AppProperties.class)
public class Application { }

// Use in service
@Service
public class JwtService {
    
    private final AppProperties appProperties;
    
    public JwtService(AppProperties appProperties) {
        this.appProperties = appProperties;
    }
    
    public String generateToken(User user) {
        String secret = appProperties.getJwt().getSecret();
        long expiration = appProperties.getJwt().getExpiration();
        // Generate JWT...
    }
}

// Alternative: @Value for simple cases
@Service
public class SimpleService {
    
    @Value("\${app.name}")
    private String appName;
    
    @Value("\${app.jwt.expiration:3600000}")  // With default
    private long jwtExpiration;
    
    @Value("\${EXTERNAL_API_KEY:}")  // Empty default
    private String externalApiKey;
}`,
      keyPoints: [
        "application.properties is loaded automatically",
        "Profile-specific files: application-{profile}.properties",
        "Use @ConfigurationProperties for type-safe config",
        "@Value for simple property injection",
        "Environment variables override properties",
        "Use ${VAR:-default} for defaults"
      ]
    },
    {
      title: "### 3.3 Auto-Configuration Deep Dive",
      content: `**How Auto-Configuration Works:**

Spring Boot auto-configuration attempts to automatically configure your application based on:
1. JAR dependencies on the classpath
2. Properties you've defined
3. Beans you've already configured

**The Magic Behind @EnableAutoConfiguration:**

\`\`\`
@SpringBootApplication
       │
       ├── @EnableAutoConfiguration
       │         │
       │         └── @Import(AutoConfigurationImportSelector.class)
       │                   │
       │                   └── Reads META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports
       │                             │
       │                             └── Contains list of auto-configuration classes
       │                                       │
       │                                       ├── DataSourceAutoConfiguration
       │                                       ├── JpaRepositoriesAutoConfiguration
       │                                       ├── WebMvcAutoConfiguration
       │                                       └── SecurityAutoConfiguration
       │
       └── Each auto-config class has @Conditional annotations
                   │
                   ├── @ConditionalOnClass - Only if class exists
                   ├── @ConditionalOnMissingBean - Only if bean not defined
                   ├── @ConditionalOnProperty - Based on property value
                   └── @ConditionalOnWebApplication - Only for web apps
\`\`\``,
      codeExample: `// ============ HOW AUTO-CONFIGURATION WORKS INTERNALLY ============

// Example: DataSourceAutoConfiguration (simplified)
@AutoConfiguration
@ConditionalOnClass({DataSource.class, EmbeddedDatabaseType.class})
@ConditionalOnMissingBean(type = "io.r2dbc.spi.ConnectionFactory")
@EnableConfigurationProperties(DataSourceProperties.class)
public class DataSourceAutoConfiguration {
    
    @Configuration
    @Conditional(EmbeddedDatabaseCondition.class)
    @ConditionalOnMissingBean({DataSource.class, XADataSource.class})
    @Import(EmbeddedDataSourceConfiguration.class)
    protected static class EmbeddedDatabaseConfiguration {
        // Configure H2/HSQLDB if on classpath and no DataSource defined
    }
    
    @Configuration
    @Conditional(PooledDataSourceCondition.class)
    @ConditionalOnMissingBean({DataSource.class, XADataSource.class})
    @Import({HikariConfiguration.class, TomcatConfiguration.class})
    protected static class PooledDataSourceConfiguration {
        // Configure HikariCP or Tomcat pool
    }
}

// ============ CREATING YOUR OWN AUTO-CONFIGURATION ============

// 1. Create the auto-configuration class
@AutoConfiguration
@ConditionalOnClass(EmailService.class)
@EnableConfigurationProperties(EmailProperties.class)
public class EmailAutoConfiguration {
    
    @Bean
    @ConditionalOnMissingBean
    @ConditionalOnProperty(prefix = "email", name = "enabled", havingValue = "true")
    public EmailService emailService(EmailProperties properties) {
        return new SmtpEmailService(
            properties.getHost(),
            properties.getPort(),
            properties.getUsername(),
            properties.getPassword()
        );
    }
    
    @Bean
    @ConditionalOnMissingBean
    @ConditionalOnProperty(prefix = "email", name = "enabled", havingValue = "false")
    public EmailService noOpEmailService() {
        return new NoOpEmailService(); // Does nothing
    }
}

// 2. Create properties class
@ConfigurationProperties(prefix = "email")
public class EmailProperties {
    private boolean enabled = true;
    private String host = "localhost";
    private int port = 25;
    private String username;
    private String password;
    // Getters and setters
}

// 3. Register in META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports
// com.example.autoconfigure.EmailAutoConfiguration

// ============ DEBUGGING AUTO-CONFIGURATION ============

// Add to application.properties to see auto-config report:
// debug=true

// Or use actuator:
// GET /actuator/conditions

// Output shows:
// Positive matches (what was configured)
// Negative matches (what was NOT configured and why)

// ============ EXCLUDING AUTO-CONFIGURATION ============

@SpringBootApplication(exclude = {
    DataSourceAutoConfiguration.class,
    SecurityAutoConfiguration.class
})
public class Application {
    // DataSource and Security won't be auto-configured
}

// Or in properties:
// spring.autoconfigure.exclude=org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration

// ============ CONDITIONAL ANNOTATIONS REFERENCE ============

@ConditionalOnClass(SomeClass.class)
// Only if SomeClass is on classpath

@ConditionalOnMissingClass("com.example.SomeClass")
// Only if SomeClass is NOT on classpath

@ConditionalOnBean(SomeBean.class)
// Only if SomeBean is already defined

@ConditionalOnMissingBean(SomeBean.class)
// Only if SomeBean is NOT defined (most common)

@ConditionalOnProperty(prefix = "feature", name = "enabled", havingValue = "true")
// Only if feature.enabled=true

@ConditionalOnWebApplication
// Only for web applications

@ConditionalOnNotWebApplication
// Only for non-web applications

@ConditionalOnExpression("'\${feature.type}' == 'advanced'")
// Based on SpEL expression`,
      keyPoints: [
        "Auto-configuration based on @Conditional annotations",
        "@ConditionalOnMissingBean prevents overriding your beans",
        "debug=true shows auto-configuration report",
        "Exclude auto-configs you don't need",
        "Create custom auto-configs for reusable libraries"
      ]
    },
    {
      title: "## 4. Spring MVC - Building REST APIs",
      content: `**Spring MVC Architecture:**

\`\`\`
                         HTTP Request
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      DispatcherServlet                          │
│                    (Front Controller)                           │
└─────────────────────────────────────────────────────────────────┘
                              │
            ┌─────────────────┼─────────────────┐
            │                 │                 │
            ▼                 ▼                 ▼
    ┌───────────────┐ ┌───────────────┐ ┌───────────────┐
    │ HandlerMapping│ │ HandlerAdapter│ │ ViewResolver  │
    │ (Find handler)│ │ (Call handler)│ │ (Resolve view)│
    └───────────────┘ └───────────────┘ └───────────────┘
            │                 │
            ▼                 ▼
    ┌───────────────────────────────┐
    │         @Controller           │
    │   or @RestController          │
    │                               │
    │   @GetMapping("/users")       │
    │   public List<User> getAll()  │
    └───────────────────────────────┘
                    │
                    ▼
    ┌───────────────────────────────┐
    │         @Service              │
    │      (Business Logic)         │
    └───────────────────────────────┘
                    │
                    ▼
    ┌───────────────────────────────┐
    │       @Repository             │
    │      (Data Access)            │
    └───────────────────────────────┘
                    │
                    ▼
              Database
\`\`\`

**Key Annotations:**

| Annotation | Purpose |
|------------|---------|
| @Controller | Web controller returning views |
| @RestController | REST controller returning data (JSON) |
| @RequestMapping | Base URL mapping |
| @GetMapping | Handle GET requests |
| @PostMapping | Handle POST requests |
| @PutMapping | Handle PUT requests |
| @DeleteMapping | Handle DELETE requests |
| @PathVariable | Extract URL path variable |
| @RequestParam | Extract query parameter |
| @RequestBody | Extract request body (JSON) |
| @ResponseBody | Return data as response body |`,
      codeExample: `// ============ COMPLETE REST CONTROLLER ============

@RestController
@RequestMapping("/api/v1/products")
@Validated
public class ProductController {
    
    private final ProductService productService;
    
    public ProductController(ProductService productService) {
        this.productService = productService;
    }
    
    // GET /api/v1/products - Get all products with pagination
    @GetMapping
    public ResponseEntity<Page<ProductDTO>> getAllProducts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "asc") String sortDir) {
        
        Sort sort = sortDir.equalsIgnoreCase("asc") 
            ? Sort.by(sortBy).ascending() 
            : Sort.by(sortBy).descending();
        
        Pageable pageable = PageRequest.of(page, size, sort);
        Page<ProductDTO> products = productService.findAll(pageable);
        
        return ResponseEntity.ok(products);
    }
    
    // GET /api/v1/products/123 - Get single product
    @GetMapping("/{id}")
    public ResponseEntity<ProductDTO> getProductById(
            @PathVariable Long id) {
        
        ProductDTO product = productService.findById(id);
        return ResponseEntity.ok(product);
    }
    
    // GET /api/v1/products/search?name=laptop&category=electronics
    @GetMapping("/search")
    public ResponseEntity<List<ProductDTO>> searchProducts(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) BigDecimal minPrice,
            @RequestParam(required = false) BigDecimal maxPrice) {
        
        List<ProductDTO> products = productService.search(
            name, category, minPrice, maxPrice);
        return ResponseEntity.ok(products);
    }
    
    // POST /api/v1/products - Create product
    @PostMapping
    public ResponseEntity<ProductDTO> createProduct(
            @Valid @RequestBody CreateProductRequest request) {
        
        ProductDTO created = productService.create(request);
        
        URI location = ServletUriComponentsBuilder
            .fromCurrentRequest()
            .path("/{id}")
            .buildAndExpand(created.getId())
            .toUri();
        
        return ResponseEntity.created(location).body(created);
    }
    
    // PUT /api/v1/products/123 - Update product
    @PutMapping("/{id}")
    public ResponseEntity<ProductDTO> updateProduct(
            @PathVariable Long id,
            @Valid @RequestBody UpdateProductRequest request) {
        
        ProductDTO updated = productService.update(id, request);
        return ResponseEntity.ok(updated);
    }
    
    // PATCH /api/v1/products/123 - Partial update
    @PatchMapping("/{id}")
    public ResponseEntity<ProductDTO> patchProduct(
            @PathVariable Long id,
            @RequestBody Map<String, Object> updates) {
        
        ProductDTO patched = productService.patch(id, updates);
        return ResponseEntity.ok(patched);
    }
    
    // DELETE /api/v1/products/123 - Delete product
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
        productService.delete(id);
        return ResponseEntity.noContent().build();
    }
    
    // POST /api/v1/products/123/images - Upload image
    @PostMapping("/{id}/images")
    public ResponseEntity<String> uploadImage(
            @PathVariable Long id,
            @RequestParam("file") MultipartFile file) {
        
        String imageUrl = productService.uploadImage(id, file);
        return ResponseEntity.ok(imageUrl);
    }
}

// ============ REQUEST DTOs WITH VALIDATION ============

public record CreateProductRequest(
    @NotBlank(message = "Name is required")
    @Size(min = 2, max = 100, message = "Name must be 2-100 characters")
    String name,
    
    @NotBlank(message = "Description is required")
    @Size(max = 1000)
    String description,
    
    @NotNull(message = "Price is required")
    @Positive(message = "Price must be positive")
    BigDecimal price,
    
    @NotNull(message = "Category is required")
    Long categoryId,
    
    @Min(value = 0, message = "Stock cannot be negative")
    int stockQuantity
) {}

public record UpdateProductRequest(
    @NotBlank String name,
    String description,
    @Positive BigDecimal price,
    Long categoryId,
    @Min(0) Integer stockQuantity
) {}

// ============ RESPONSE DTOs ============

public record ProductDTO(
    Long id,
    String name,
    String description,
    BigDecimal price,
    String categoryName,
    int stockQuantity,
    List<String> imageUrls,
    LocalDateTime createdAt,
    LocalDateTime updatedAt
) {}

// ============ SERVICE LAYER ============

@Service
@Transactional
public class ProductService {
    
    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final ProductMapper productMapper;
    
    public ProductService(ProductRepository productRepository,
                         CategoryRepository categoryRepository,
                         ProductMapper productMapper) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
        this.productMapper = productMapper;
    }
    
    @Transactional(readOnly = true)
    public Page<ProductDTO> findAll(Pageable pageable) {
        return productRepository.findAll(pageable)
            .map(productMapper::toDTO);
    }
    
    @Transactional(readOnly = true)
    public ProductDTO findById(Long id) {
        Product product = productRepository.findById(id)
            .orElseThrow(() -> new ProductNotFoundException(
                "Product not found with id: " + id));
        return productMapper.toDTO(product);
    }
    
    public ProductDTO create(CreateProductRequest request) {
        Category category = categoryRepository.findById(request.categoryId())
            .orElseThrow(() -> new CategoryNotFoundException(
                "Category not found: " + request.categoryId()));
        
        Product product = new Product();
        product.setName(request.name());
        product.setDescription(request.description());
        product.setPrice(request.price());
        product.setCategory(category);
        product.setStockQuantity(request.stockQuantity());
        
        Product saved = productRepository.save(product);
        return productMapper.toDTO(saved);
    }
    
    public ProductDTO update(Long id, UpdateProductRequest request) {
        Product product = productRepository.findById(id)
            .orElseThrow(() -> new ProductNotFoundException(id));
        
        product.setName(request.name());
        if (request.description() != null) {
            product.setDescription(request.description());
        }
        // ... update other fields
        
        Product saved = productRepository.save(product);
        return productMapper.toDTO(saved);
    }
    
    public void delete(Long id) {
        if (!productRepository.existsById(id)) {
            throw new ProductNotFoundException(id);
        }
        productRepository.deleteById(id);
    }
}`,
      keyPoints: [
        "DispatcherServlet is the front controller",
        "@RestController = @Controller + @ResponseBody",
        "Use ResponseEntity for full response control",
        "@Valid triggers validation on request body",
        "Service layer contains business logic",
        "Use DTOs, not entities in controllers"
      ]
    },
    {
      title: "### 4.1 Exception Handling",
      content: `**Global Exception Handling with @ControllerAdvice**

Instead of try-catch in every controller, use centralized exception handling.`,
      codeExample: `// ============ CUSTOM EXCEPTIONS ============

public class ResourceNotFoundException extends RuntimeException {
    private final String resourceName;
    private final String fieldName;
    private final Object fieldValue;
    
    public ResourceNotFoundException(String resourceName, 
                                    String fieldName, 
                                    Object fieldValue) {
        super(String.format("%s not found with %s: '%s'", 
            resourceName, fieldName, fieldValue));
        this.resourceName = resourceName;
        this.fieldName = fieldName;
        this.fieldValue = fieldValue;
    }
}

public class ProductNotFoundException extends ResourceNotFoundException {
    public ProductNotFoundException(Long id) {
        super("Product", "id", id);
    }
}

public class DuplicateResourceException extends RuntimeException {
    public DuplicateResourceException(String message) {
        super(message);
    }
}

public class BusinessException extends RuntimeException {
    private final String errorCode;
    
    public BusinessException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }
}

// ============ ERROR RESPONSE DTO ============

@Builder
public record ApiError(
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd HH:mm:ss")
    LocalDateTime timestamp,
    int status,
    String error,
    String message,
    String path,
    List<ValidationError> validationErrors
) {
    public record ValidationError(
        String field,
        String message,
        Object rejectedValue
    ) {}
}

// ============ GLOBAL EXCEPTION HANDLER ============

@RestControllerAdvice
@Slf4j
public class GlobalExceptionHandler {
    
    // Handle custom not found exception
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ApiError> handleResourceNotFound(
            ResourceNotFoundException ex, 
            WebRequest request) {
        
        log.warn("Resource not found: {}", ex.getMessage());
        
        ApiError error = ApiError.builder()
            .timestamp(LocalDateTime.now())
            .status(HttpStatus.NOT_FOUND.value())
            .error("Not Found")
            .message(ex.getMessage())
            .path(extractPath(request))
            .build();
        
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
    }
    
    // Handle validation errors
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiError> handleValidationErrors(
            MethodArgumentNotValidException ex,
            WebRequest request) {
        
        List<ApiError.ValidationError> validationErrors = ex.getBindingResult()
            .getFieldErrors()
            .stream()
            .map(fieldError -> new ApiError.ValidationError(
                fieldError.getField(),
                fieldError.getDefaultMessage(),
                fieldError.getRejectedValue()
            ))
            .toList();
        
        ApiError error = ApiError.builder()
            .timestamp(LocalDateTime.now())
            .status(HttpStatus.BAD_REQUEST.value())
            .error("Validation Failed")
            .message("Input validation failed")
            .path(extractPath(request))
            .validationErrors(validationErrors)
            .build();
        
        return ResponseEntity.badRequest().body(error);
    }
    
    // Handle constraint violations (path variables, request params)
    @ExceptionHandler(ConstraintViolationException.class)
    public ResponseEntity<ApiError> handleConstraintViolation(
            ConstraintViolationException ex,
            WebRequest request) {
        
        List<ApiError.ValidationError> errors = ex.getConstraintViolations()
            .stream()
            .map(v -> new ApiError.ValidationError(
                extractField(v.getPropertyPath().toString()),
                v.getMessage(),
                v.getInvalidValue()
            ))
            .toList();
        
        ApiError error = ApiError.builder()
            .timestamp(LocalDateTime.now())
            .status(HttpStatus.BAD_REQUEST.value())
            .error("Constraint Violation")
            .message("Parameter validation failed")
            .path(extractPath(request))
            .validationErrors(errors)
            .build();
        
        return ResponseEntity.badRequest().body(error);
    }
    
    // Handle duplicate resource
    @ExceptionHandler(DuplicateResourceException.class)
    public ResponseEntity<ApiError> handleDuplicate(
            DuplicateResourceException ex,
            WebRequest request) {
        
        ApiError error = ApiError.builder()
            .timestamp(LocalDateTime.now())
            .status(HttpStatus.CONFLICT.value())
            .error("Conflict")
            .message(ex.getMessage())
            .path(extractPath(request))
            .build();
        
        return ResponseEntity.status(HttpStatus.CONFLICT).body(error);
    }
    
    // Handle business logic errors
    @ExceptionHandler(BusinessException.class)
    public ResponseEntity<ApiError> handleBusinessException(
            BusinessException ex,
            WebRequest request) {
        
        ApiError error = ApiError.builder()
            .timestamp(LocalDateTime.now())
            .status(HttpStatus.UNPROCESSABLE_ENTITY.value())
            .error(ex.getErrorCode())
            .message(ex.getMessage())
            .path(extractPath(request))
            .build();
        
        return ResponseEntity
            .status(HttpStatus.UNPROCESSABLE_ENTITY)
            .body(error);
    }
    
    // Handle all other exceptions (fallback)
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiError> handleAllExceptions(
            Exception ex,
            WebRequest request) {
        
        log.error("Unexpected error occurred", ex);
        
        ApiError error = ApiError.builder()
            .timestamp(LocalDateTime.now())
            .status(HttpStatus.INTERNAL_SERVER_ERROR.value())
            .error("Internal Server Error")
            .message("An unexpected error occurred")
            .path(extractPath(request))
            .build();
        
        return ResponseEntity
            .status(HttpStatus.INTERNAL_SERVER_ERROR)
            .body(error);
    }
    
    private String extractPath(WebRequest request) {
        return ((ServletWebRequest) request)
            .getRequest().getRequestURI();
    }
    
    private String extractField(String path) {
        String[] parts = path.split("\\\\.");
        return parts[parts.length - 1];
    }
}`,
      keyPoints: [
        "@RestControllerAdvice provides global exception handling",
        "@ExceptionHandler catches specific exception types",
        "Create custom exceptions for domain errors",
        "Return consistent error response structure",
        "Log errors appropriately (warn for client errors, error for server errors)"
      ]
    },
    {
      title: "## 5. Spring Data JPA",
      content: `**What is Spring Data JPA?**

Spring Data JPA simplifies database access by providing:
1. Repository interfaces with CRUD operations
2. Query methods derived from method names
3. Custom queries with @Query
4. Pagination and sorting
5. Transaction management

**Repository Hierarchy:**

\`\`\`
Repository (Marker interface)
    │
    └── CrudRepository<T, ID>
            │ - save(), findById(), findAll(), delete()
            │
            └── PagingAndSortingRepository<T, ID>
                    │ - findAll(Pageable), findAll(Sort)
                    │
                    └── JpaRepository<T, ID>
                            │ - flush(), saveAndFlush(), deleteInBatch()
                            │ - Most commonly used!
                            │
                            └── JpaSpecificationExecutor<T>
                                    - findAll(Specification)
                                    - For complex dynamic queries
\`\`\``,
      codeExample: `// ============ ENTITY MAPPING ============

@Entity
@Table(name = "products")
@Data  // Lombok: getters, setters, toString, equals, hashCode
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Product {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false, length = 100)
    private String name;
    
    @Column(length = 1000)
    private String description;
    
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal price;
    
    @Column(name = "stock_quantity")
    private int stockQuantity;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id", nullable = false)
    private Category category;
    
    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, 
               orphanRemoval = true)
    @Builder.Default
    private List<ProductImage> images = new ArrayList<>();
    
    @ManyToMany
    @JoinTable(
        name = "product_tags",
        joinColumns = @JoinColumn(name = "product_id"),
        inverseJoinColumns = @JoinColumn(name = "tag_id")
    )
    @Builder.Default
    private Set<Tag> tags = new HashSet<>();
    
    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    @Version  // Optimistic locking
    private Long version;
    
    // Helper methods for bidirectional relationships
    public void addImage(ProductImage image) {
        images.add(image);
        image.setProduct(this);
    }
    
    public void removeImage(ProductImage image) {
        images.remove(image);
        image.setProduct(null);
    }
}

@Entity
@Table(name = "categories")
@Data
@NoArgsConstructor
public class Category {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false, unique = true)
    private String name;
    
    @OneToMany(mappedBy = "category")
    private List<Product> products = new ArrayList<>();
}

// ============ REPOSITORY INTERFACE ============

@Repository
public interface ProductRepository extends JpaRepository<Product, Long>,
                                          JpaSpecificationExecutor<Product> {
    
    // Derived query methods (Spring generates SQL automatically)
    
    // SELECT * FROM products WHERE name = ?
    Optional<Product> findByName(String name);
    
    // SELECT * FROM products WHERE name LIKE ?
    List<Product> findByNameContainingIgnoreCase(String name);
    
    // SELECT * FROM products WHERE category_id = ?
    List<Product> findByCategoryId(Long categoryId);
    
    // SELECT * FROM products WHERE price BETWEEN ? AND ?
    List<Product> findByPriceBetween(BigDecimal min, BigDecimal max);
    
    // SELECT * FROM products WHERE price < ? ORDER BY price DESC
    List<Product> findByPriceLessThanOrderByPriceDesc(BigDecimal maxPrice);
    
    // SELECT * FROM products WHERE stock_quantity > 0
    List<Product> findByStockQuantityGreaterThan(int minStock);
    
    // SELECT COUNT(*) FROM products WHERE category_id = ?
    long countByCategoryId(Long categoryId);
    
    // SELECT EXISTS(SELECT 1 FROM products WHERE name = ?)
    boolean existsByName(String name);
    
    // DELETE FROM products WHERE stock_quantity = 0
    @Modifying
    @Transactional
    void deleteByStockQuantity(int stockQuantity);
    
    // ============ CUSTOM QUERIES WITH @Query ============
    
    // JPQL Query
    @Query("SELECT p FROM Product p WHERE p.category.name = :categoryName")
    List<Product> findByCategoryName(@Param("categoryName") String categoryName);
    
    // JPQL with JOIN FETCH (avoid N+1 problem)
    @Query("SELECT p FROM Product p JOIN FETCH p.category WHERE p.id = :id")
    Optional<Product> findByIdWithCategory(@Param("id") Long id);
    
    // Native SQL query
    @Query(value = "SELECT * FROM products p WHERE p.price > :minPrice " +
                   "ORDER BY p.created_at DESC LIMIT :limit", 
           nativeQuery = true)
    List<Product> findRecentExpensiveProducts(
        @Param("minPrice") BigDecimal minPrice,
        @Param("limit") int limit);
    
    // Update query
    @Modifying
    @Transactional
    @Query("UPDATE Product p SET p.price = p.price * :multiplier " +
           "WHERE p.category.id = :categoryId")
    int updatePricesByCategory(
        @Param("categoryId") Long categoryId,
        @Param("multiplier") BigDecimal multiplier);
    
    // Projection (return only specific fields)
    @Query("SELECT p.id as id, p.name as name, p.price as price " +
           "FROM Product p WHERE p.category.id = :categoryId")
    List<ProductSummaryProjection> findSummaryByCategoryId(
        @Param("categoryId") Long categoryId);
    
    // Pageable support
    @Query("SELECT p FROM Product p WHERE p.price >= :minPrice")
    Page<Product> findExpensiveProducts(
        @Param("minPrice") BigDecimal minPrice, 
        Pageable pageable);
}

// Projection interface
public interface ProductSummaryProjection {
    Long getId();
    String getName();
    BigDecimal getPrice();
}

// ============ SPECIFICATIONS FOR DYNAMIC QUERIES ============

public class ProductSpecifications {
    
    public static Specification<Product> hasName(String name) {
        return (root, query, cb) -> 
            name == null ? null : 
            cb.like(cb.lower(root.get("name")), 
                    "%" + name.toLowerCase() + "%");
    }
    
    public static Specification<Product> hasCategory(Long categoryId) {
        return (root, query, cb) -> 
            categoryId == null ? null :
            cb.equal(root.get("category").get("id"), categoryId);
    }
    
    public static Specification<Product> priceBetween(BigDecimal min, 
                                                       BigDecimal max) {
        return (root, query, cb) -> {
            if (min == null && max == null) return null;
            if (min == null) return cb.lessThanOrEqualTo(root.get("price"), max);
            if (max == null) return cb.greaterThanOrEqualTo(root.get("price"), min);
            return cb.between(root.get("price"), min, max);
        };
    }
    
    public static Specification<Product> inStock() {
        return (root, query, cb) -> 
            cb.greaterThan(root.get("stockQuantity"), 0);
    }
}

// Usage in service
@Service
public class ProductSearchService {
    
    private final ProductRepository productRepository;
    
    public Page<Product> searchProducts(
            String name, Long categoryId,
            BigDecimal minPrice, BigDecimal maxPrice,
            boolean inStockOnly, Pageable pageable) {
        
        Specification<Product> spec = Specification.where(null);
        
        spec = spec.and(ProductSpecifications.hasName(name));
        spec = spec.and(ProductSpecifications.hasCategory(categoryId));
        spec = spec.and(ProductSpecifications.priceBetween(minPrice, maxPrice));
        
        if (inStockOnly) {
            spec = spec.and(ProductSpecifications.inStock());
        }
        
        return productRepository.findAll(spec, pageable);
    }
}`,
      keyPoints: [
        "JpaRepository provides CRUD + pagination + JPA specific methods",
        "Derived queries from method names (findBy, countBy, existsBy)",
        "@Query for custom JPQL or native SQL",
        "Use Specifications for dynamic queries",
        "JOIN FETCH to avoid N+1 query problem",
        "@Modifying required for UPDATE/DELETE queries"
      ]
    },
    {
      title: "### 5.1 Entity Relationships",
      content: `**JPA Relationship Types:**

| Type | Annotation | Example |
|------|------------|---------|
| One-to-One | @OneToOne | User → UserProfile |
| One-to-Many | @OneToMany | Category → Products |
| Many-to-One | @ManyToOne | Product → Category |
| Many-to-Many | @ManyToMany | Product ↔ Tags |

**Fetch Types:**
- **EAGER**: Load related entities immediately (can cause N+1)
- **LAZY**: Load only when accessed (recommended default)

**Cascade Types:**
- PERSIST, MERGE, REMOVE, REFRESH, DETACH, ALL`,
      codeExample: `// ============ ONE-TO-ONE ============

@Entity
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String username;
    
    // Owning side (has foreign key)
    @OneToOne(cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JoinColumn(name = "profile_id", unique = true)
    private UserProfile profile;
}

@Entity
public class UserProfile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String bio;
    private String avatarUrl;
    
    // Inverse side
    @OneToOne(mappedBy = "profile")
    private User user;
}

// ============ ONE-TO-MANY / MANY-TO-ONE ============

@Entity
public class Order {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id", nullable = false)
    private Customer customer;
    
    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, 
               orphanRemoval = true)
    private List<OrderItem> items = new ArrayList<>();
    
    // Helper method
    public void addItem(OrderItem item) {
        items.add(item);
        item.setOrder(this);
    }
}

@Entity
public class OrderItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "order_id", nullable = false)
    private Order order;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "product_id", nullable = false)
    private Product product;
    
    private int quantity;
    private BigDecimal price;
}

// ============ MANY-TO-MANY ============

@Entity
public class Student {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String name;
    
    @ManyToMany
    @JoinTable(
        name = "student_courses",
        joinColumns = @JoinColumn(name = "student_id"),
        inverseJoinColumns = @JoinColumn(name = "course_id")
    )
    private Set<Course> courses = new HashSet<>();
    
    public void enrollIn(Course course) {
        courses.add(course);
        course.getStudents().add(this);
    }
}

@Entity
public class Course {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String title;
    
    @ManyToMany(mappedBy = "courses")
    private Set<Student> students = new HashSet<>();
}

// ============ MANY-TO-MANY WITH EXTRA COLUMNS ============
// When junction table needs additional attributes

@Entity
public class Enrollment {
    @EmbeddedId
    private EnrollmentId id;
    
    @ManyToOne
    @MapsId("studentId")
    private Student student;
    
    @ManyToOne
    @MapsId("courseId")
    private Course course;
    
    private LocalDate enrolledAt;
    private String grade;
}

@Embeddable
public class EnrollmentId implements Serializable {
    private Long studentId;
    private Long courseId;
    
    // equals() and hashCode()
}

// ============ AVOIDING N+1 PROBLEM ============

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    
    // N+1 Problem: loads orders, then N queries for items
    // List<Order> findAll();  // BAD
    
    // Solution 1: JOIN FETCH
    @Query("SELECT o FROM Order o " +
           "JOIN FETCH o.items " +
           "JOIN FETCH o.customer " +
           "WHERE o.id = :id")
    Optional<Order> findByIdWithDetails(@Param("id") Long id);
    
    // Solution 2: EntityGraph
    @EntityGraph(attributePaths = {"items", "customer"})
    Optional<Order> findWithGraphById(Long id);
    
    // Solution 3: Named EntityGraph
    @EntityGraph(value = "Order.withDetails")
    List<Order> findByCustomerId(Long customerId);
}

// Named EntityGraph on entity
@Entity
@NamedEntityGraph(
    name = "Order.withDetails",
    attributeNodes = {
        @NamedAttributeNode("items"),
        @NamedAttributeNode("customer")
    }
)
public class Order { /* ... */ }`,
      keyPoints: [
        "Use LAZY fetch for @ManyToOne and @OneToMany",
        "mappedBy goes on the non-owning side",
        "orphanRemoval=true deletes orphaned entities",
        "Use JOIN FETCH or @EntityGraph to avoid N+1",
        "For M:N with extra columns, use intermediate entity"
      ]
    },
    {
      title: "## 6. Spring Security",
      content: `**Spring Security Architecture:**

\`\`\`
HTTP Request
     │
     ▼
┌────────────────────────────────────────────────────────────────┐
│                    Security Filter Chain                        │
├────────────────────────────────────────────────────────────────┤
│                                                                  │
│  1. DisableEncodeUrlFilter                                      │
│  2. WebAsyncManagerIntegrationFilter                            │
│  3. SecurityContextHolderFilter      ─── Stores auth context    │
│  4. HeaderWriterFilter               ─── Security headers       │
│  5. CorsFilter                       ─── CORS handling          │
│  6. CsrfFilter                       ─── CSRF protection        │
│  7. LogoutFilter                     ─── Handles logout         │
│  8. UsernamePasswordAuthenticationFilter ─── Form login         │
│  9. BasicAuthenticationFilter        ─── HTTP Basic             │
│  10. JwtAuthenticationFilter         ─── JWT (custom)           │
│  11. RequestCacheAwareFilter                                    │
│  12. SecurityContextHolderAwareRequestFilter                    │
│  13. AnonymousAuthenticationFilter                              │
│  14. SessionManagementFilter                                    │
│  15. ExceptionTranslationFilter      ─── Handles auth errors    │
│  16. AuthorizationFilter             ─── Access decisions       │
│                                                                  │
└────────────────────────────────────────────────────────────────┘
     │
     ▼
Controller
\`\`\`

**Core Concepts:**

| Concept | Description |
|---------|-------------|
| Authentication | Who are you? (login, verify identity) |
| Authorization | What can you do? (permissions, roles) |
| Principal | Currently authenticated user |
| GrantedAuthority | Permission/role granted to user |
| SecurityContext | Holds authentication for current thread |`,
      codeExample: `// ============ SECURITY CONFIGURATION (Spring Boot 3+) ============

@Configuration
@EnableWebSecurity
@EnableMethodSecurity  // For @PreAuthorize, @Secured
public class SecurityConfig {
    
    private final JwtAuthenticationFilter jwtAuthFilter;
    private final UserDetailsService userDetailsService;
    
    public SecurityConfig(JwtAuthenticationFilter jwtAuthFilter,
                         UserDetailsService userDetailsService) {
        this.jwtAuthFilter = jwtAuthFilter;
        this.userDetailsService = userDetailsService;
    }
    
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) 
            throws Exception {
        
        http
            // Disable CSRF for stateless API
            .csrf(csrf -> csrf.disable())
            
            // CORS configuration
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            
            // Session management - stateless for JWT
            .sessionManagement(session -> 
                session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            
            // Authorization rules
            .authorizeHttpRequests(auth -> auth
                // Public endpoints
                .requestMatchers("/api/auth/**").permitAll()
                .requestMatchers("/api/public/**").permitAll()
                .requestMatchers("/actuator/health").permitAll()
                .requestMatchers("/swagger-ui/**", "/v3/api-docs/**").permitAll()
                
                // Role-based access
                .requestMatchers("/api/admin/**").hasRole("ADMIN")
                .requestMatchers("/api/manager/**").hasAnyRole("ADMIN", "MANAGER")
                
                // Method + URL pattern
                .requestMatchers(HttpMethod.DELETE, "/api/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.POST, "/api/products/**")
                    .hasAnyRole("ADMIN", "MANAGER")
                
                // All other requests require authentication
                .anyRequest().authenticated()
            )
            
            // Add JWT filter before UsernamePasswordAuthenticationFilter
            .addFilterBefore(jwtAuthFilter, 
                UsernamePasswordAuthenticationFilter.class)
            
            // Exception handling
            .exceptionHandling(ex -> ex
                .authenticationEntryPoint(
                    (req, res, e) -> res.sendError(
                        HttpStatus.UNAUTHORIZED.value(), "Unauthorized"))
                .accessDeniedHandler(
                    (req, res, e) -> res.sendError(
                        HttpStatus.FORBIDDEN.value(), "Access denied"))
            );
        
        return http.build();
    }
    
    @Bean
    public AuthenticationManager authenticationManager(
            AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }
    
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
    
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(List.of("http://localhost:3000"));
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("*"));
        config.setAllowCredentials(true);
        
        UrlBasedCorsConfigurationSource source = 
            new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }
}

// ============ USER ENTITY AND REPOSITORY ============

@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
public class User implements UserDetails {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(unique = true, nullable = false)
    private String email;
    
    @Column(nullable = false)
    private String password;
    
    private String firstName;
    private String lastName;
    
    @Enumerated(EnumType.STRING)
    private Role role = Role.USER;
    
    private boolean enabled = true;
    
    @CreationTimestamp
    private LocalDateTime createdAt;
    
    // UserDetails implementation
    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority("ROLE_" + role.name()));
    }
    
    @Override
    public String getUsername() { return email; }
    
    @Override
    public boolean isAccountNonExpired() { return true; }
    
    @Override
    public boolean isAccountNonLocked() { return true; }
    
    @Override
    public boolean isCredentialsNonExpired() { return true; }
    
    @Override
    public boolean isEnabled() { return enabled; }
}

public enum Role {
    USER, MANAGER, ADMIN
}

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    boolean existsByEmail(String email);
}

// ============ USER DETAILS SERVICE ============

@Service
public class CustomUserDetailsService implements UserDetailsService {
    
    private final UserRepository userRepository;
    
    public CustomUserDetailsService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }
    
    @Override
    public UserDetails loadUserByUsername(String email) 
            throws UsernameNotFoundException {
        return userRepository.findByEmail(email)
            .orElseThrow(() -> new UsernameNotFoundException(
                "User not found: " + email));
    }
}

// ============ JWT SERVICE ============

@Service
public class JwtService {
    
    @Value("\${jwt.secret}")
    private String secretKey;
    
    @Value("\${jwt.expiration}")
    private long jwtExpiration;
    
    public String generateToken(UserDetails userDetails) {
        return generateToken(new HashMap<>(), userDetails);
    }
    
    public String generateToken(Map<String, Object> extraClaims, 
                               UserDetails userDetails) {
        return Jwts.builder()
            .setClaims(extraClaims)
            .setSubject(userDetails.getUsername())
            .setIssuedAt(new Date())
            .setExpiration(new Date(System.currentTimeMillis() + jwtExpiration))
            .signWith(getSigningKey(), SignatureAlgorithm.HS256)
            .compact();
    }
    
    public boolean isTokenValid(String token, UserDetails userDetails) {
        String username = extractUsername(token);
        return username.equals(userDetails.getUsername()) && !isTokenExpired(token);
    }
    
    public String extractUsername(String token) {
        return extractClaim(token, Claims::getSubject);
    }
    
    private <T> T extractClaim(String token, Function<Claims, T> resolver) {
        Claims claims = Jwts.parserBuilder()
            .setSigningKey(getSigningKey())
            .build()
            .parseClaimsJws(token)
            .getBody();
        return resolver.apply(claims);
    }
    
    private boolean isTokenExpired(String token) {
        return extractClaim(token, Claims::getExpiration).before(new Date());
    }
    
    private Key getSigningKey() {
        byte[] keyBytes = Decoders.BASE64.decode(secretKey);
        return Keys.hmacShaKeyFor(keyBytes);
    }
}

// ============ JWT FILTER ============

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {
    
    private final JwtService jwtService;
    private final UserDetailsService userDetailsService;
    
    public JwtAuthenticationFilter(JwtService jwtService,
                                  UserDetailsService userDetailsService) {
        this.jwtService = jwtService;
        this.userDetailsService = userDetailsService;
    }
    
    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain) throws ServletException, IOException {
        
        // Get Authorization header
        String authHeader = request.getHeader("Authorization");
        
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            filterChain.doFilter(request, response);
            return;
        }
        
        // Extract token
        String jwt = authHeader.substring(7);
        String userEmail = jwtService.extractUsername(jwt);
        
        // Validate and set authentication
        if (userEmail != null && 
            SecurityContextHolder.getContext().getAuthentication() == null) {
            
            UserDetails userDetails = 
                userDetailsService.loadUserByUsername(userEmail);
            
            if (jwtService.isTokenValid(jwt, userDetails)) {
                UsernamePasswordAuthenticationToken authToken =
                    new UsernamePasswordAuthenticationToken(
                        userDetails, null, userDetails.getAuthorities());
                
                authToken.setDetails(
                    new WebAuthenticationDetailsSource().buildDetails(request));
                
                SecurityContextHolder.getContext().setAuthentication(authToken);
            }
        }
        
        filterChain.doFilter(request, response);
    }
}

// ============ AUTH CONTROLLER ============

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    
    private final AuthenticationManager authManager;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    
    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(
            @Valid @RequestBody RegisterRequest request) {
        
        if (userRepository.existsByEmail(request.email())) {
            throw new DuplicateResourceException("Email already exists");
        }
        
        User user = new User();
        user.setEmail(request.email());
        user.setPassword(passwordEncoder.encode(request.password()));
        user.setFirstName(request.firstName());
        user.setLastName(request.lastName());
        
        userRepository.save(user);
        
        String token = jwtService.generateToken(user);
        return ResponseEntity.ok(new AuthResponse(token));
    }
    
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(
            @Valid @RequestBody LoginRequest request) {
        
        authManager.authenticate(
            new UsernamePasswordAuthenticationToken(
                request.email(), request.password()));
        
        User user = userRepository.findByEmail(request.email())
            .orElseThrow();
        
        String token = jwtService.generateToken(user);
        return ResponseEntity.ok(new AuthResponse(token));
    }
}

public record RegisterRequest(
    @Email String email,
    @Size(min = 6) String password,
    String firstName,
    String lastName
) {}

public record LoginRequest(
    @Email String email,
    @NotBlank String password
) {}

public record AuthResponse(String token) {}`,
      keyPoints: [
        "SecurityFilterChain defines security rules",
        "BCryptPasswordEncoder for password hashing",
        "JWT for stateless authentication",
        "Add custom filter with addFilterBefore()",
        "@EnableMethodSecurity for method-level security",
        "SecurityContextHolder stores authentication"
      ]
    },
    {
      title: "### 6.1 Method-Level Security",
      content: `**Method-level security** allows fine-grained access control at the service or controller method level using annotations.`,
      codeExample: `// ============ METHOD-LEVEL SECURITY ============

@Service
public class ProductService {
    
    private final ProductRepository productRepository;
    
    // Only users with ROLE_ADMIN can access
    @PreAuthorize("hasRole('ADMIN')")
    public void deleteProduct(Long id) {
        productRepository.deleteById(id);
    }
    
    // Multiple roles
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public Product createProduct(ProductDTO dto) {
        // ...
    }
    
    // SpEL expression - user can only update own products
    @PreAuthorize("#product.createdBy == authentication.name or hasRole('ADMIN')")
    public Product updateProduct(Product product) {
        // ...
    }
    
    // Access parameter values
    @PreAuthorize("#userId == authentication.principal.id or hasRole('ADMIN')")
    public UserProfile getUserProfile(Long userId) {
        // ...
    }
    
    // Check after method execution
    @PostAuthorize("returnObject.owner == authentication.name")
    public Document getDocument(Long documentId) {
        return documentRepository.findById(documentId).orElseThrow();
    }
    
    // Filter returned collection
    @PostFilter("filterObject.department == authentication.principal.department")
    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
        // Only returns employees from same department
    }
    
    // Filter input collection
    @PreFilter("filterObject.owner == authentication.name")
    public void deleteDocuments(List<Document> documents) {
        // Only deletes documents owned by current user
    }
    
    // Custom permission evaluator
    @PreAuthorize("hasPermission(#id, 'Product', 'READ')")
    public Product getProduct(Long id) {
        return productRepository.findById(id).orElseThrow();
    }
}

// ============ CUSTOM PERMISSION EVALUATOR ============

@Component
public class CustomPermissionEvaluator implements PermissionEvaluator {
    
    @Override
    public boolean hasPermission(Authentication auth, 
                                Object targetDomainObject, 
                                Object permission) {
        if (targetDomainObject == null) return false;
        
        String username = auth.getName();
        String perm = permission.toString();
        
        if (targetDomainObject instanceof Product product) {
            return hasProductPermission(username, product, perm);
        }
        
        return false;
    }
    
    @Override
    public boolean hasPermission(Authentication auth,
                                Serializable targetId, 
                                String targetType,
                                Object permission) {
        // Load object and check permission
        return true;
    }
    
    private boolean hasProductPermission(String username, 
                                        Product product, 
                                        String permission) {
        switch (permission) {
            case "READ":
                return true; // Everyone can read
            case "WRITE":
                return product.getCreatedBy().equals(username);
            case "DELETE":
                return product.getCreatedBy().equals(username);
            default:
                return false;
        }
    }
}

// Register in configuration
@Configuration
@EnableMethodSecurity
public class MethodSecurityConfig {
    
    @Bean
    public MethodSecurityExpressionHandler methodSecurityExpressionHandler(
            CustomPermissionEvaluator permissionEvaluator) {
        
        DefaultMethodSecurityExpressionHandler handler = 
            new DefaultMethodSecurityExpressionHandler();
        handler.setPermissionEvaluator(permissionEvaluator);
        return handler;
    }
}

// ============ ACCESSING CURRENT USER ============

@RestController
@RequestMapping("/api/profile")
public class ProfileController {
    
    // Method 1: @AuthenticationPrincipal
    @GetMapping
    public UserProfile getProfile(@AuthenticationPrincipal User user) {
        return userService.getProfile(user.getId());
    }
    
    // Method 2: SecurityContextHolder
    @GetMapping("/v2")
    public UserProfile getProfileV2() {
        Authentication auth = SecurityContextHolder.getContext()
            .getAuthentication();
        User user = (User) auth.getPrincipal();
        return userService.getProfile(user.getId());
    }
    
    // Method 3: Principal parameter
    @GetMapping("/v3")
    public UserProfile getProfileV3(Principal principal) {
        return userService.getProfileByEmail(principal.getName());
    }
}`,
      keyPoints: [
        "@PreAuthorize executes before method",
        "@PostAuthorize executes after method",
        "@PreFilter/@PostFilter for collection filtering",
        "SpEL expressions for complex rules",
        "Custom PermissionEvaluator for domain-specific logic",
        "@AuthenticationPrincipal to access current user"
      ]
    },
    {
      title: "## 7. Spring AOP (Aspect-Oriented Programming)",
      content: `**What is AOP?**

AOP allows you to separate cross-cutting concerns (logging, security, transactions) from business logic. Instead of scattering this code throughout your application, you define it once in an "aspect."

**AOP Terminology:**

| Term | Description |
|------|-------------|
| Aspect | Module containing cross-cutting logic |
| Join Point | Point in execution (method call, exception) |
| Advice | Action taken at join point |
| Pointcut | Expression matching join points |
| Weaving | Linking aspects with objects (at compile or runtime) |

**Advice Types:**

| Type | When Executed |
|------|---------------|
| @Before | Before method execution |
| @After | After method (regardless of outcome) |
| @AfterReturning | After successful return |
| @AfterThrowing | After exception thrown |
| @Around | Wraps method (full control) |`,
      codeExample: `// ============ LOGGING ASPECT ============

@Aspect
@Component
@Slf4j
public class LoggingAspect {
    
    // Pointcut - matches all methods in service package
    @Pointcut("execution(* com.example.service.*.*(..))")
    public void serviceLayer() {}
    
    // Pointcut - matches all methods annotated with @Loggable
    @Pointcut("@annotation(com.example.annotation.Loggable)")
    public void loggableMethods() {}
    
    // Before advice - log method entry
    @Before("serviceLayer()")
    public void logBefore(JoinPoint joinPoint) {
        String methodName = joinPoint.getSignature().getName();
        Object[] args = joinPoint.getArgs();
        log.info("Entering: {}() with args: {}", methodName, Arrays.toString(args));
    }
    
    // After returning - log successful completion
    @AfterReturning(pointcut = "serviceLayer()", returning = "result")
    public void logAfterReturning(JoinPoint joinPoint, Object result) {
        String methodName = joinPoint.getSignature().getName();
        log.info("Exiting: {}() with result: {}", methodName, result);
    }
    
    // After throwing - log exceptions
    @AfterThrowing(pointcut = "serviceLayer()", throwing = "ex")
    public void logAfterThrowing(JoinPoint joinPoint, Exception ex) {
        String methodName = joinPoint.getSignature().getName();
        log.error("Exception in {}(): {}", methodName, ex.getMessage());
    }
    
    // Around advice - full control (timing, modification)
    @Around("serviceLayer()")
    public Object logAround(ProceedingJoinPoint pjp) throws Throwable {
        String methodName = pjp.getSignature().getName();
        long startTime = System.currentTimeMillis();
        
        log.info("Starting: {}()", methodName);
        
        try {
            Object result = pjp.proceed();  // Execute method
            
            long duration = System.currentTimeMillis() - startTime;
            log.info("Completed: {}() in {}ms", methodName, duration);
            
            return result;
        } catch (Exception e) {
            long duration = System.currentTimeMillis() - startTime;
            log.error("Failed: {}() after {}ms: {}", 
                methodName, duration, e.getMessage());
            throw e;
        }
    }
}

// ============ PERFORMANCE MONITORING ASPECT ============

@Aspect
@Component
public class PerformanceAspect {
    
    private final MeterRegistry meterRegistry;
    
    public PerformanceAspect(MeterRegistry meterRegistry) {
        this.meterRegistry = meterRegistry;
    }
    
    @Around("@annotation(timed)")
    public Object measureTime(ProceedingJoinPoint pjp, Timed timed) 
            throws Throwable {
        
        Timer.Sample sample = Timer.start(meterRegistry);
        
        try {
            return pjp.proceed();
        } finally {
            sample.stop(Timer.builder(timed.value())
                .description(timed.description())
                .tags("class", pjp.getTarget().getClass().getSimpleName())
                .tags("method", pjp.getSignature().getName())
                .register(meterRegistry));
        }
    }
}

// Custom annotation
@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
public @interface Timed {
    String value();
    String description() default "";
}

// Usage
@Service
public class OrderService {
    
    @Timed(value = "order.process", description = "Time to process order")
    public Order processOrder(OrderRequest request) {
        // Business logic
    }
}

// ============ RETRY ASPECT ============

@Aspect
@Component
@Slf4j
public class RetryAspect {
    
    @Around("@annotation(retryable)")
    public Object retry(ProceedingJoinPoint pjp, Retryable retryable) 
            throws Throwable {
        
        int maxAttempts = retryable.maxAttempts();
        long delay = retryable.delay();
        Class<? extends Exception>[] retryFor = retryable.retryFor();
        
        Exception lastException = null;
        
        for (int attempt = 1; attempt <= maxAttempts; attempt++) {
            try {
                return pjp.proceed();
            } catch (Exception e) {
                if (!shouldRetry(e, retryFor)) {
                    throw e;
                }
                
                lastException = e;
                log.warn("Attempt {} failed: {}. Retrying...", 
                    attempt, e.getMessage());
                
                if (attempt < maxAttempts) {
                    Thread.sleep(delay);
                }
            }
        }
        
        throw lastException;
    }
    
    private boolean shouldRetry(Exception e, 
                               Class<? extends Exception>[] retryFor) {
        for (Class<? extends Exception> exClass : retryFor) {
            if (exClass.isInstance(e)) {
                return true;
            }
        }
        return false;
    }
}

@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
public @interface Retryable {
    int maxAttempts() default 3;
    long delay() default 1000;
    Class<? extends Exception>[] retryFor() default {Exception.class};
}

// ============ AUDIT ASPECT ============

@Aspect
@Component
public class AuditAspect {
    
    private final AuditLogRepository auditLogRepository;
    
    @AfterReturning(
        pointcut = "@annotation(auditable)", 
        returning = "result")
    public void auditSuccess(JoinPoint jp, Auditable auditable, Object result) {
        saveAuditLog(jp, auditable.action(), "SUCCESS", null);
    }
    
    @AfterThrowing(
        pointcut = "@annotation(auditable)", 
        throwing = "ex")
    public void auditFailure(JoinPoint jp, Auditable auditable, Exception ex) {
        saveAuditLog(jp, auditable.action(), "FAILURE", ex.getMessage());
    }
    
    private void saveAuditLog(JoinPoint jp, String action, 
                             String status, String errorMessage) {
        String username = SecurityContextHolder.getContext()
            .getAuthentication().getName();
        
        AuditLog log = AuditLog.builder()
            .action(action)
            .method(jp.getSignature().toShortString())
            .username(username)
            .status(status)
            .errorMessage(errorMessage)
            .timestamp(LocalDateTime.now())
            .build();
        
        auditLogRepository.save(log);
    }
}

@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
public @interface Auditable {
    String action();
}

// Usage
@Service
public class PaymentService {
    
    @Auditable(action = "PAYMENT_PROCESS")
    public PaymentResult processPayment(PaymentRequest request) {
        // Payment logic
    }
}`,
      keyPoints: [
        "@Aspect marks a class as containing AOP logic",
        "@Pointcut defines where advice applies",
        "@Around provides full control over method execution",
        "ProceedingJoinPoint.proceed() executes the target method",
        "Custom annotations make pointcuts cleaner",
        "AOP is used for logging, security, transactions, caching"
      ]
    },
    {
      title: "## 8. Spring Microservices",
      content: `**Microservices Architecture with Spring Cloud:**

\`\`\`
                                    ┌──────────────────┐
                                    │   Config Server  │
                                    │ (Centralized cfg)│
                                    └────────┬─────────┘
                                             │
┌──────────────┐                             │
│   Client     │                    ┌────────▼─────────┐
│  (Browser)   │───────────────────▶│   API Gateway    │
└──────────────┘                    │   (Spring Cloud) │
                                    └────────┬─────────┘
                                             │
                         ┌───────────────────┼───────────────────┐
                         │                   │                   │
                ┌────────▼────────┐ ┌────────▼────────┐ ┌────────▼────────┐
                │  User Service   │ │  Order Service  │ │ Product Service │
                │   (Port 8081)   │ │   (Port 8082)   │ │   (Port 8083)   │
                └────────┬────────┘ └────────┬────────┘ └────────┬────────┘
                         │                   │                   │
                         └───────────────────┼───────────────────┘
                                             │
                                    ┌────────▼─────────┐
                                    │  Service Registry │
                                    │     (Eureka)      │
                                    └──────────────────┘
\`\`\`

**Spring Cloud Components:**

| Component | Purpose | Project |
|-----------|---------|---------|
| Service Discovery | Find services dynamically | Eureka/Consul |
| API Gateway | Single entry point, routing | Spring Cloud Gateway |
| Config Server | Centralized configuration | Spring Cloud Config |
| Load Balancer | Distribute traffic | Spring Cloud LoadBalancer |
| Circuit Breaker | Fault tolerance | Resilience4j |
| Distributed Tracing | Request tracking | Micrometer Tracing |
| Feign Client | Declarative REST client | OpenFeign |`,
      codeExample: `// ============ 1. EUREKA SERVER (SERVICE REGISTRY) ============

// pom.xml dependencies
// spring-cloud-starter-netflix-eureka-server

@SpringBootApplication
@EnableEurekaServer
public class EurekaServerApplication {
    public static void main(String[] args) {
        SpringApplication.run(EurekaServerApplication.class, args);
    }
}

// application.yml for Eureka Server
/*
server:
  port: 8761

eureka:
  client:
    register-with-eureka: false
    fetch-registry: false
  server:
    wait-time-in-ms-when-sync-empty: 0
*/

// ============ 2. MICROSERVICE (EUREKA CLIENT) ============

// pom.xml: spring-cloud-starter-netflix-eureka-client

@SpringBootApplication
@EnableDiscoveryClient
public class ProductServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(ProductServiceApplication.class, args);
    }
}

// application.yml for Product Service
/*
spring:
  application:
    name: product-service

server:
  port: 8083

eureka:
  client:
    service-url:
      defaultZone: http://localhost:8761/eureka/
  instance:
    prefer-ip-address: true
*/

// ============ 3. API GATEWAY ============

// pom.xml: spring-cloud-starter-gateway

@SpringBootApplication
public class GatewayApplication {
    public static void main(String[] args) {
        SpringApplication.run(GatewayApplication.class, args);
    }
}

// application.yml for Gateway
/*
spring:
  application:
    name: api-gateway
  cloud:
    gateway:
      discovery:
        locator:
          enabled: true
          lower-case-service-id: true
      routes:
        - id: product-service
          uri: lb://product-service
          predicates:
            - Path=/api/products/**
          filters:
            - StripPrefix=1
            
        - id: order-service
          uri: lb://order-service
          predicates:
            - Path=/api/orders/**
          filters:
            - StripPrefix=1
            - name: CircuitBreaker
              args:
                name: orderCircuitBreaker
                fallbackUri: forward:/fallback/orders

server:
  port: 8080

eureka:
  client:
    service-url:
      defaultZone: http://localhost:8761/eureka/
*/

// Gateway filters
@Configuration
public class GatewayConfig {
    
    @Bean
    public RouteLocator customRouteLocator(RouteLocatorBuilder builder) {
        return builder.routes()
            .route("product-route", r -> r
                .path("/products/**")
                .filters(f -> f
                    .stripPrefix(1)
                    .addRequestHeader("X-Request-Source", "gateway")
                    .retry(3))
                .uri("lb://product-service"))
            .build();
    }
}

// ============ 4. FEIGN CLIENT (SERVICE-TO-SERVICE CALLS) ============

// pom.xml: spring-cloud-starter-openfeign

@SpringBootApplication
@EnableFeignClients
public class OrderServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(OrderServiceApplication.class, args);
    }
}

// Feign client interface
@FeignClient(name = "product-service", fallbackFactory = ProductClientFallback.class)
public interface ProductClient {
    
    @GetMapping("/api/products/{id}")
    ProductDTO getProduct(@PathVariable Long id);
    
    @GetMapping("/api/products")
    List<ProductDTO> getAllProducts();
    
    @PutMapping("/api/products/{id}/stock")
    void updateStock(@PathVariable Long id, @RequestBody StockUpdateRequest request);
}

// Fallback for circuit breaker
@Component
public class ProductClientFallback implements FallbackFactory<ProductClient> {
    
    @Override
    public ProductClient create(Throwable cause) {
        return new ProductClient() {
            @Override
            public ProductDTO getProduct(Long id) {
                // Return cached or default product
                return new ProductDTO(id, "Unavailable", BigDecimal.ZERO);
            }
            
            @Override
            public List<ProductDTO> getAllProducts() {
                return Collections.emptyList();
            }
            
            @Override
            public void updateStock(Long id, StockUpdateRequest request) {
                // Log and queue for retry
            }
        };
    }
}

// Using Feign client in service
@Service
public class OrderService {
    
    private final ProductClient productClient;
    private final OrderRepository orderRepository;
    
    public Order createOrder(CreateOrderRequest request) {
        // Call product service
        ProductDTO product = productClient.getProduct(request.getProductId());
        
        // Validate stock
        if (product.getStock() < request.getQuantity()) {
            throw new InsufficientStockException();
        }
        
        // Create order
        Order order = Order.builder()
            .productId(request.getProductId())
            .quantity(request.getQuantity())
            .totalPrice(product.getPrice().multiply(
                BigDecimal.valueOf(request.getQuantity())))
            .build();
        
        order = orderRepository.save(order);
        
        // Update stock
        productClient.updateStock(request.getProductId(),
            new StockUpdateRequest(-request.getQuantity()));
        
        return order;
    }
}

// ============ 5. RESILIENCE4J CIRCUIT BREAKER ============

// pom.xml: spring-cloud-starter-circuitbreaker-resilience4j

@Service
public class ResilientProductService {
    
    private final ProductClient productClient;
    private final CircuitBreakerRegistry circuitBreakerRegistry;
    
    @CircuitBreaker(name = "productService", fallbackMethod = "getProductFallback")
    @Retry(name = "productService")
    @RateLimiter(name = "productService")
    public ProductDTO getProduct(Long id) {
        return productClient.getProduct(id);
    }
    
    public ProductDTO getProductFallback(Long id, Exception e) {
        return ProductDTO.builder()
            .id(id)
            .name("Fallback Product")
            .price(BigDecimal.ZERO)
            .available(false)
            .build();
    }
}

// application.yml - Resilience4j config
/*
resilience4j:
  circuitbreaker:
    instances:
      productService:
        slidingWindowSize: 10
        failureRateThreshold: 50
        waitDurationInOpenState: 10000
        permittedNumberOfCallsInHalfOpenState: 3
        
  retry:
    instances:
      productService:
        maxAttempts: 3
        waitDuration: 1000
        
  ratelimiter:
    instances:
      productService:
        limitForPeriod: 100
        limitRefreshPeriod: 1s
*/

// ============ 6. CONFIG SERVER ============

// pom.xml: spring-cloud-config-server

@SpringBootApplication
@EnableConfigServer
public class ConfigServerApplication {
    public static void main(String[] args) {
        SpringApplication.run(ConfigServerApplication.class, args);
    }
}

// application.yml for Config Server
/*
server:
  port: 8888

spring:
  cloud:
    config:
      server:
        git:
          uri: https://github.com/company/config-repo
          default-label: main
          search-paths: '{application}'
*/

// Client bootstrap.yml
/*
spring:
  application:
    name: product-service
  cloud:
    config:
      uri: http://localhost:8888
      fail-fast: true
*/`,
      keyPoints: [
        "Eureka for service discovery",
        "Spring Cloud Gateway for routing and filtering",
        "Feign for declarative REST clients",
        "Resilience4j for circuit breakers and retries",
        "Config Server for centralized configuration",
        "Load balancing with lb:// prefix"
      ]
    },
    {
      title: "## 9. Messaging (Kafka & RabbitMQ)",
      content: `**Asynchronous Communication Patterns:**

\`\`\`
SYNCHRONOUS (REST):
Service A ────Request────▶ Service B
           ◀───Response───

ASYNCHRONOUS (Messaging):
Service A ────Publish────▶ Message Broker ────Consume────▶ Service B
                          (Kafka/RabbitMQ)
\`\`\`

**When to use messaging:**
- Decoupling services
- Handling traffic spikes (buffering)
- Event-driven architecture
- Async processing (emails, reports)
- Guaranteed delivery requirements`,
      codeExample: `// ============ KAFKA PRODUCER ============

// pom.xml: spring-kafka

@Configuration
public class KafkaProducerConfig {
    
    @Value("\${spring.kafka.bootstrap-servers}")
    private String bootstrapServers;
    
    @Bean
    public ProducerFactory<String, Object> producerFactory() {
        Map<String, Object> config = new HashMap<>();
        config.put(ProducerConfig.BOOTSTRAP_SERVERS_CONFIG, bootstrapServers);
        config.put(ProducerConfig.KEY_SERIALIZER_CLASS_CONFIG, 
            StringSerializer.class);
        config.put(ProducerConfig.VALUE_SERIALIZER_CLASS_CONFIG, 
            JsonSerializer.class);
        return new DefaultKafkaProducerFactory<>(config);
    }
    
    @Bean
    public KafkaTemplate<String, Object> kafkaTemplate() {
        return new KafkaTemplate<>(producerFactory());
    }
}

@Service
@Slf4j
public class OrderEventProducer {
    
    private static final String TOPIC = "order-events";
    
    private final KafkaTemplate<String, Object> kafkaTemplate;
    
    public void sendOrderCreated(Order order) {
        OrderCreatedEvent event = OrderCreatedEvent.builder()
            .orderId(order.getId())
            .customerId(order.getCustomerId())
            .totalAmount(order.getTotalAmount())
            .createdAt(order.getCreatedAt())
            .build();
        
        kafkaTemplate.send(TOPIC, order.getId().toString(), event)
            .whenComplete((result, ex) -> {
                if (ex != null) {
                    log.error("Failed to send event: {}", ex.getMessage());
                } else {
                    log.info("Event sent to partition {} with offset {}",
                        result.getRecordMetadata().partition(),
                        result.getRecordMetadata().offset());
                }
            });
    }
}

// ============ KAFKA CONSUMER ============

@Configuration
@EnableKafka
public class KafkaConsumerConfig {
    
    @Value("\${spring.kafka.bootstrap-servers}")
    private String bootstrapServers;
    
    @Value("\${spring.kafka.consumer.group-id}")
    private String groupId;
    
    @Bean
    public ConsumerFactory<String, OrderCreatedEvent> consumerFactory() {
        Map<String, Object> config = new HashMap<>();
        config.put(ConsumerConfig.BOOTSTRAP_SERVERS_CONFIG, bootstrapServers);
        config.put(ConsumerConfig.GROUP_ID_CONFIG, groupId);
        config.put(ConsumerConfig.KEY_DESERIALIZER_CLASS_CONFIG, 
            StringDeserializer.class);
        config.put(ConsumerConfig.VALUE_DESERIALIZER_CLASS_CONFIG, 
            JsonDeserializer.class);
        config.put(JsonDeserializer.TRUSTED_PACKAGES, "*");
        return new DefaultKafkaConsumerFactory<>(config);
    }
    
    @Bean
    public ConcurrentKafkaListenerContainerFactory<String, OrderCreatedEvent> 
            kafkaListenerContainerFactory() {
        ConcurrentKafkaListenerContainerFactory<String, OrderCreatedEvent> factory =
            new ConcurrentKafkaListenerContainerFactory<>();
        factory.setConsumerFactory(consumerFactory());
        factory.setConcurrency(3);  // 3 consumer threads
        return factory;
    }
}

@Service
@Slf4j
public class OrderEventConsumer {
    
    private final InventoryService inventoryService;
    private final NotificationService notificationService;
    
    @KafkaListener(topics = "order-events", groupId = "inventory-group")
    public void handleOrderCreated(OrderCreatedEvent event) {
        log.info("Received order event: {}", event.getOrderId());
        
        try {
            // Update inventory
            inventoryService.decreaseStock(event.getItems());
            
            // Send notification
            notificationService.sendOrderConfirmation(event);
            
        } catch (Exception e) {
            log.error("Error processing order event: {}", e.getMessage());
            // Dead letter queue handling
            throw e;
        }
    }
    
    // Listen to specific partition
    @KafkaListener(
        topicPartitions = @TopicPartition(
            topic = "order-events",
            partitions = {"0", "1"}
        ),
        groupId = "analytics-group"
    )
    public void handleForAnalytics(OrderCreatedEvent event) {
        // Analytics processing
    }
}

// ============ RABBITMQ PRODUCER ============

// pom.xml: spring-boot-starter-amqp

@Configuration
public class RabbitMQConfig {
    
    public static final String QUEUE = "order.queue";
    public static final String EXCHANGE = "order.exchange";
    public static final String ROUTING_KEY = "order.created";
    
    @Bean
    public Queue queue() {
        return QueueBuilder.durable(QUEUE)
            .withArgument("x-dead-letter-exchange", "order.dlx")
            .build();
    }
    
    @Bean
    public TopicExchange exchange() {
        return new TopicExchange(EXCHANGE);
    }
    
    @Bean
    public Binding binding(Queue queue, TopicExchange exchange) {
        return BindingBuilder.bind(queue)
            .to(exchange)
            .with(ROUTING_KEY);
    }
    
    @Bean
    public MessageConverter messageConverter() {
        return new Jackson2JsonMessageConverter();
    }
    
    @Bean
    public RabbitTemplate rabbitTemplate(ConnectionFactory connectionFactory) {
        RabbitTemplate template = new RabbitTemplate(connectionFactory);
        template.setMessageConverter(messageConverter());
        return template;
    }
}

@Service
@Slf4j
public class RabbitOrderProducer {
    
    private final RabbitTemplate rabbitTemplate;
    
    public void sendOrderCreated(Order order) {
        OrderCreatedEvent event = new OrderCreatedEvent(order);
        
        rabbitTemplate.convertAndSend(
            RabbitMQConfig.EXCHANGE,
            RabbitMQConfig.ROUTING_KEY,
            event
        );
        
        log.info("Order event sent to RabbitMQ: {}", order.getId());
    }
}

// ============ RABBITMQ CONSUMER ============

@Service
@Slf4j
public class RabbitOrderConsumer {
    
    @RabbitListener(queues = RabbitMQConfig.QUEUE)
    public void handleOrderCreated(OrderCreatedEvent event) {
        log.info("Received order from RabbitMQ: {}", event.getOrderId());
        
        // Process order
        processOrder(event);
    }
    
    @RabbitListener(queues = "order.queue", 
                   containerFactory = "rabbitListenerContainerFactory")
    public void handleWithAck(OrderCreatedEvent event, Channel channel,
                             @Header(AmqpHeaders.DELIVERY_TAG) long tag) 
            throws IOException {
        try {
            processOrder(event);
            channel.basicAck(tag, false);  // Manual acknowledgment
        } catch (Exception e) {
            channel.basicNack(tag, false, true);  // Requeue
        }
    }
    
    private void processOrder(OrderCreatedEvent event) {
        // Business logic
    }
}`,
      keyPoints: [
        "Kafka for high-throughput event streaming",
        "RabbitMQ for reliable message queuing",
        "@KafkaListener for consuming Kafka messages",
        "@RabbitListener for consuming RabbitMQ messages",
        "Configure dead-letter queues for failed messages",
        "Use manual acknowledgment for critical processing"
      ]
    },
    {
      title: "## 10. Caching",
      content: `**Spring Cache Abstraction:**

Spring provides a caching abstraction that works with multiple cache providers (Redis, Caffeine, EhCache, etc.).

**Cache Annotations:**

| Annotation | Purpose |
|------------|---------|
| @Cacheable | Cache method result |
| @CachePut | Update cache |
| @CacheEvict | Remove from cache |
| @Caching | Combine multiple cache operations |
| @CacheConfig | Class-level cache config |`,
      codeExample: `// ============ CACHING CONFIGURATION ============

// pom.xml: spring-boot-starter-cache, spring-boot-starter-data-redis

@Configuration
@EnableCaching
public class CacheConfig {
    
    @Bean
    public RedisCacheManager cacheManager(RedisConnectionFactory factory) {
        RedisCacheConfiguration config = RedisCacheConfiguration.defaultCacheConfig()
            .entryTtl(Duration.ofMinutes(10))
            .serializeKeysWith(
                RedisSerializationContext.SerializationPair.fromSerializer(
                    new StringRedisSerializer()))
            .serializeValuesWith(
                RedisSerializationContext.SerializationPair.fromSerializer(
                    new GenericJackson2JsonRedisSerializer()));
        
        Map<String, RedisCacheConfiguration> cacheConfigs = new HashMap<>();
        cacheConfigs.put("products", config.entryTtl(Duration.ofHours(1)));
        cacheConfigs.put("users", config.entryTtl(Duration.ofMinutes(30)));
        
        return RedisCacheManager.builder(factory)
            .cacheDefaults(config)
            .withInitialCacheConfigurations(cacheConfigs)
            .build();
    }
}

// application.yml
/*
spring:
  cache:
    type: redis
  redis:
    host: localhost
    port: 6379
*/

// ============ USING CACHE ANNOTATIONS ============

@Service
@CacheConfig(cacheNames = "products")  // Class-level config
public class ProductService {
    
    private final ProductRepository productRepository;
    
    // Cache result - key is method parameter
    @Cacheable(key = "#id")
    public Product findById(Long id) {
        log.info("Fetching from database: {}", id);
        return productRepository.findById(id)
            .orElseThrow(() -> new ProductNotFoundException(id));
    }
    
    // Cache with custom key
    @Cacheable(key = "'category:' + #categoryId")
    public List<Product> findByCategory(Long categoryId) {
        return productRepository.findByCategoryId(categoryId);
    }
    
    // Conditional caching
    @Cacheable(key = "#id", condition = "#id > 0", unless = "#result == null")
    public Product findByIdConditional(Long id) {
        return productRepository.findById(id).orElse(null);
    }
    
    // Update cache after save
    @CachePut(key = "#result.id")
    public Product save(Product product) {
        return productRepository.save(product);
    }
    
    // Remove from cache
    @CacheEvict(key = "#id")
    public void delete(Long id) {
        productRepository.deleteById(id);
    }
    
    // Clear all entries in cache
    @CacheEvict(allEntries = true)
    public void clearCache() {
        log.info("Product cache cleared");
    }
    
    // Multiple cache operations
    @Caching(
        evict = {
            @CacheEvict(key = "#product.id"),
            @CacheEvict(cacheNames = "categories", 
                       key = "#product.category.id")
        },
        put = {
            @CachePut(key = "#result.id")
        }
    )
    public Product update(Product product) {
        return productRepository.save(product);
    }
}

// ============ REDIS TEMPLATE FOR ADVANCED OPERATIONS ============

@Service
public class RedisService {
    
    private final RedisTemplate<String, Object> redisTemplate;
    
    // Store with TTL
    public void set(String key, Object value, Duration ttl) {
        redisTemplate.opsForValue().set(key, value, ttl);
    }
    
    // Get value
    public Object get(String key) {
        return redisTemplate.opsForValue().get(key);
    }
    
    // Hash operations
    public void setHash(String key, String field, Object value) {
        redisTemplate.opsForHash().put(key, field, value);
    }
    
    // List operations
    public void addToList(String key, Object value) {
        redisTemplate.opsForList().rightPush(key, value);
    }
    
    // Set operations (for unique items)
    public void addToSet(String key, Object... values) {
        redisTemplate.opsForSet().add(key, values);
    }
    
    // Sorted set (for rankings)
    public void addToSortedSet(String key, Object value, double score) {
        redisTemplate.opsForZSet().add(key, value, score);
    }
    
    // Distributed lock
    public boolean tryLock(String lockKey, String lockValue, Duration timeout) {
        return Boolean.TRUE.equals(
            redisTemplate.opsForValue()
                .setIfAbsent(lockKey, lockValue, timeout));
    }
    
    public void unlock(String lockKey, String lockValue) {
        String currentValue = (String) redisTemplate.opsForValue().get(lockKey);
        if (lockValue.equals(currentValue)) {
            redisTemplate.delete(lockKey);
        }
    }
}`,
      keyPoints: [
        "@Cacheable caches method result",
        "@CachePut updates cache without skipping method",
        "@CacheEvict removes entries from cache",
        "Use SpEL for dynamic cache keys",
        "Redis for distributed caching",
        "Configure TTL per cache"
      ]
    },
    {
      title: "## 11. Testing Spring Boot Applications",
      content: `**Testing Layers:**

\`\`\`
┌──────────────────────────────────────────────────────────────┐
│                    Integration Tests                          │
│   (Full application context, real database/H2)               │
├──────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────────────────────────────────────────────┐     │
│  │              Slice Tests                             │     │
│  │  @WebMvcTest  @DataJpaTest  @WebFluxTest            │     │
│  └─────────────────────────────────────────────────────┘     │
│                                                               │
│  ┌─────────────────────────────────────────────────────┐     │
│  │              Unit Tests                              │     │
│  │      (Mockito, no Spring context)                   │     │
│  └─────────────────────────────────────────────────────┘     │
│                                                               │
└──────────────────────────────────────────────────────────────┘
\`\`\``,
      codeExample: `// ============ UNIT TEST (SERVICE LAYER) ============

@ExtendWith(MockitoExtension.class)
class ProductServiceTest {
    
    @Mock
    private ProductRepository productRepository;
    
    @Mock
    private CategoryRepository categoryRepository;
    
    @InjectMocks
    private ProductService productService;
    
    @Test
    void findById_WhenProductExists_ReturnsProduct() {
        // Arrange
        Long productId = 1L;
        Product product = Product.builder()
            .id(productId)
            .name("Test Product")
            .price(BigDecimal.valueOf(99.99))
            .build();
        
        when(productRepository.findById(productId))
            .thenReturn(Optional.of(product));
        
        // Act
        ProductDTO result = productService.findById(productId);
        
        // Assert
        assertThat(result).isNotNull();
        assertThat(result.getName()).isEqualTo("Test Product");
        verify(productRepository).findById(productId);
    }
    
    @Test
    void findById_WhenProductNotExists_ThrowsException() {
        // Arrange
        Long productId = 999L;
        when(productRepository.findById(productId))
            .thenReturn(Optional.empty());
        
        // Act & Assert
        assertThatThrownBy(() -> productService.findById(productId))
            .isInstanceOf(ProductNotFoundException.class)
            .hasMessageContaining("999");
    }
    
    @Test
    void create_SavesAndReturnsProduct() {
        // Arrange
        CreateProductRequest request = new CreateProductRequest(
            "New Product", "Description", BigDecimal.TEN, 1L, 100);
        
        Category category = new Category(1L, "Electronics");
        when(categoryRepository.findById(1L))
            .thenReturn(Optional.of(category));
        
        when(productRepository.save(any(Product.class)))
            .thenAnswer(inv -> {
                Product p = inv.getArgument(0);
                p.setId(1L);
                return p;
            });
        
        // Act
        ProductDTO result = productService.create(request);
        
        // Assert
        assertThat(result.getName()).isEqualTo("New Product");
        verify(productRepository).save(any(Product.class));
    }
}

// ============ CONTROLLER TEST (@WebMvcTest) ============

@WebMvcTest(ProductController.class)
class ProductControllerTest {
    
    @Autowired
    private MockMvc mockMvc;
    
    @MockBean
    private ProductService productService;
    
    @Autowired
    private ObjectMapper objectMapper;
    
    @Test
    void getProduct_ReturnsProduct() throws Exception {
        // Arrange
        ProductDTO product = new ProductDTO(1L, "Test", "Desc", 
            BigDecimal.TEN, "Electronics", 100, List.of(), 
            LocalDateTime.now(), LocalDateTime.now());
        
        when(productService.findById(1L)).thenReturn(product);
        
        // Act & Assert
        mockMvc.perform(get("/api/v1/products/1"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.id").value(1))
            .andExpect(jsonPath("$.name").value("Test"));
    }
    
    @Test
    void createProduct_WithValidData_ReturnsCreated() throws Exception {
        // Arrange
        CreateProductRequest request = new CreateProductRequest(
            "New Product", "Description", BigDecimal.TEN, 1L, 100);
        
        ProductDTO created = new ProductDTO(1L, "New Product", "Description",
            BigDecimal.TEN, "Electronics", 100, List.of(),
            LocalDateTime.now(), LocalDateTime.now());
        
        when(productService.create(any())).thenReturn(created);
        
        // Act & Assert
        mockMvc.perform(post("/api/v1/products")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andExpect(status().isCreated())
            .andExpect(header().exists("Location"))
            .andExpect(jsonPath("$.name").value("New Product"));
    }
    
    @Test
    void createProduct_WithInvalidData_ReturnsBadRequest() throws Exception {
        // Arrange - empty name is invalid
        CreateProductRequest request = new CreateProductRequest(
            "", "Description", BigDecimal.TEN, 1L, 100);
        
        // Act & Assert
        mockMvc.perform(post("/api/v1/products")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andExpect(status().isBadRequest())
            .andExpect(jsonPath("$.validationErrors[0].field").value("name"));
    }
    
    @Test
    @WithMockUser(roles = "ADMIN")
    void deleteProduct_AsAdmin_ReturnsNoContent() throws Exception {
        // Act & Assert
        mockMvc.perform(delete("/api/v1/products/1"))
            .andExpect(status().isNoContent());
        
        verify(productService).delete(1L);
    }
}

// ============ REPOSITORY TEST (@DataJpaTest) ============

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
@Testcontainers
class ProductRepositoryTest {
    
    @Container
    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>("postgres:15")
        .withDatabaseName("testdb")
        .withUsername("test")
        .withPassword("test");
    
    @DynamicPropertySource
    static void configureProperties(DynamicPropertyRegistry registry) {
        registry.add("spring.datasource.url", postgres::getJdbcUrl);
        registry.add("spring.datasource.username", postgres::getUsername);
        registry.add("spring.datasource.password", postgres::getPassword);
    }
    
    @Autowired
    private ProductRepository productRepository;
    
    @Autowired
    private TestEntityManager entityManager;
    
    @Test
    void findByName_ReturnsProduct() {
        // Arrange
        Category category = new Category();
        category.setName("Electronics");
        entityManager.persist(category);
        
        Product product = Product.builder()
            .name("Test Product")
            .price(BigDecimal.TEN)
            .category(category)
            .build();
        entityManager.persist(product);
        entityManager.flush();
        
        // Act
        Optional<Product> found = productRepository.findByName("Test Product");
        
        // Assert
        assertThat(found).isPresent();
        assertThat(found.get().getName()).isEqualTo("Test Product");
    }
}

// ============ INTEGRATION TEST ============

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@Testcontainers
class ProductIntegrationTest {
    
    @Container
    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>("postgres:15");
    
    @DynamicPropertySource
    static void configureProperties(DynamicPropertyRegistry registry) {
        registry.add("spring.datasource.url", postgres::getJdbcUrl);
        registry.add("spring.datasource.username", postgres::getUsername);
        registry.add("spring.datasource.password", postgres::getPassword);
    }
    
    @Autowired
    private TestRestTemplate restTemplate;
    
    @Autowired
    private ProductRepository productRepository;
    
    @BeforeEach
    void setUp() {
        productRepository.deleteAll();
    }
    
    @Test
    void createAndGetProduct_Integration() {
        // Create product
        CreateProductRequest request = new CreateProductRequest(
            "Integration Test Product", "Desc", BigDecimal.TEN, 1L, 50);
        
        ResponseEntity<ProductDTO> createResponse = restTemplate.postForEntity(
            "/api/v1/products", request, ProductDTO.class);
        
        assertThat(createResponse.getStatusCode()).isEqualTo(HttpStatus.CREATED);
        
        Long productId = createResponse.getBody().getId();
        
        // Get product
        ResponseEntity<ProductDTO> getResponse = restTemplate.getForEntity(
            "/api/v1/products/" + productId, ProductDTO.class);
        
        assertThat(getResponse.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(getResponse.getBody().getName())
            .isEqualTo("Integration Test Product");
    }
}`,
      keyPoints: [
        "@WebMvcTest for controller layer only",
        "@DataJpaTest for repository layer only",
        "@SpringBootTest for full integration tests",
        "Use Testcontainers for real database testing",
        "@MockBean replaces beans in context",
        "MockMvc for testing REST endpoints"
      ]
    },
    {
      title: "## 12. Deployment (Docker & Cloud)",
      content: `**Containerization with Docker:**`,
      codeExample: `# ============ Dockerfile (Multi-stage) ============

# Stage 1: Build
FROM eclipse-temurin:17-jdk-alpine AS build
WORKDIR /app
COPY mvnw .
COPY .mvn .mvn
COPY pom.xml .
COPY src src

# Build the application
RUN ./mvnw clean package -DskipTests

# Stage 2: Run
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app

# Create non-root user
RUN addgroup -S spring && adduser -S spring -G spring
USER spring:spring

# Copy jar from build stage
COPY --from=build /app/target/*.jar app.jar

# JVM optimization for containers
ENV JAVA_OPTS="-XX:+UseContainerSupport -XX:MaxRAMPercentage=75.0"

EXPOSE 8080

ENTRYPOINT ["sh", "-c", "java $JAVA_OPTS -jar app.jar"]

# ============ docker-compose.yml ============

version: '3.8'

services:
  app:
    build: .
    ports:
      - "8080:8080"
    environment:
      - SPRING_PROFILES_ACTIVE=prod
      - SPRING_DATASOURCE_URL=jdbc:postgresql://db:5432/ecommerce
      - SPRING_DATASOURCE_USERNAME=postgres
      - SPRING_DATASOURCE_PASSWORD=\${DB_PASSWORD}
    depends_on:
      db:
        condition: service_healthy
      redis:
        condition: service_started
    networks:
      - app-network

  db:
    image: postgres:15-alpine
    environment:
      - POSTGRES_DB=ecommerce
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=\${DB_PASSWORD}
    volumes:
      - postgres-data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 5s
      timeout: 5s
      retries: 5
    networks:
      - app-network

  redis:
    image: redis:7-alpine
    volumes:
      - redis-data:/data
    networks:
      - app-network

networks:
  app-network:
    driver: bridge

volumes:
  postgres-data:
  redis-data:

# ============ application-prod.properties ============

# Database (from environment)
spring.datasource.url=\${SPRING_DATASOURCE_URL}
spring.datasource.username=\${SPRING_DATASOURCE_USERNAME}
spring.datasource.password=\${SPRING_DATASOURCE_PASSWORD}

# Production settings
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=false
logging.level.root=WARN
logging.level.com.example=INFO

# Actuator for health checks
management.endpoints.web.exposure.include=health,info,metrics
management.endpoint.health.show-details=when-authorized

# ============ Kubernetes Deployment ============
# deployment.yaml

apiVersion: apps/v1
kind: Deployment
metadata:
  name: ecommerce-api
  labels:
    app: ecommerce-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: ecommerce-api
  template:
    metadata:
      labels:
        app: ecommerce-api
    spec:
      containers:
      - name: api
        image: myregistry/ecommerce-api:latest
        ports:
        - containerPort: 8080
        env:
        - name: SPRING_PROFILES_ACTIVE
          value: "prod"
        - name: SPRING_DATASOURCE_URL
          valueFrom:
            secretKeyRef:
              name: db-secret
              key: url
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
        livenessProbe:
          httpGet:
            path: /actuator/health/liveness
            port: 8080
          initialDelaySeconds: 60
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /actuator/health/readiness
            port: 8080
          initialDelaySeconds: 30
          periodSeconds: 5

---
apiVersion: v1
kind: Service
metadata:
  name: ecommerce-api-service
spec:
  selector:
    app: ecommerce-api
  ports:
  - port: 80
    targetPort: 8080
  type: LoadBalancer`,
      keyPoints: [
        "Multi-stage Docker builds reduce image size",
        "Use JRE (not JDK) for production images",
        "Environment variables for configuration",
        "Health checks with Actuator",
        "Docker Compose for local development",
        "Kubernetes for production orchestration"
      ]
    },
    {
      title: "## 13. Interview Preparation - Spring Boot",
      content: `**Top Spring Boot Interview Questions:**

**1. What is Spring Boot and how does it differ from Spring?**
Spring Boot is an opinionated framework built on top of Spring that provides auto-configuration, embedded servers, and production-ready features. While Spring requires manual configuration, Spring Boot follows "convention over configuration."

**2. Explain @SpringBootApplication annotation.**
It combines three annotations:
- @Configuration: Marks class as configuration source
- @EnableAutoConfiguration: Enables auto-configuration
- @ComponentScan: Scans for components in current and child packages

**3. How does Spring Boot auto-configuration work?**
Spring Boot reads META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports file, which lists auto-configuration classes. Each class uses @Conditional annotations to configure beans based on classpath and properties.

**4. What are Spring Boot Starters?**
Starters are curated dependencies that provide everything needed for a feature. For example, spring-boot-starter-web includes Spring MVC, Tomcat, Jackson, and validation.

**5. How do you externalize configuration?**
- application.properties/yml files
- Environment variables
- Command-line arguments
- @ConfigurationProperties for type-safe binding
- Config Server for centralized configuration

**6. Explain the difference between @Controller and @RestController.**
@RestController = @Controller + @ResponseBody. It automatically serializes return values to JSON/XML without needing @ResponseBody on each method.

**7. How does dependency injection work in Spring?**
Spring uses IoC container to manage object creation and dependencies. You can inject via constructor (recommended), setter, or field (@Autowired). Spring resolves dependencies by type or name (@Qualifier).

**8. What is the bean lifecycle?**
1. Instantiation
2. Populate properties (DI)
3. BeanNameAware.setBeanName()
4. BeanFactoryAware.setBeanFactory()
5. ApplicationContextAware.setApplicationContext()
6. BeanPostProcessor.postProcessBeforeInitialization()
7. @PostConstruct / InitializingBean.afterPropertiesSet()
8. BeanPostProcessor.postProcessAfterInitialization()
9. Bean ready for use
10. @PreDestroy / DisposableBean.destroy()

**9. What is the difference between @Component, @Service, @Repository?**
All are specializations of @Component for component scanning:
- @Service: Business logic layer (no special behavior)
- @Repository: Data access layer (enables exception translation)
- @Controller: Web layer (handles HTTP requests)

**10. How do you handle exceptions in Spring Boot?**
- @ControllerAdvice with @ExceptionHandler for global handling
- Custom exceptions extending RuntimeException
- Consistent error response DTOs
- Different handlers for different exception types`,
      keyPoints: [
        "Understand IoC and DI thoroughly",
        "Know the complete bean lifecycle",
        "Be able to explain auto-configuration",
        "Understand @Transactional and propagation",
        "Know how to implement REST APIs properly",
        "Understand security filter chain",
        "Know testing annotations and strategies"
      ]
    },
    {
      title: "## Summary & Best Practices",
      content: `**Spring Boot Project Best Practices:**

**1. Project Structure:**
\`\`\`
src/main/java/com/example/
├── config/          # Configuration classes
├── controller/      # REST controllers
├── service/         # Business logic
├── repository/      # Data access
├── model/entity/    # JPA entities
├── dto/             # Data transfer objects
├── mapper/          # Entity ↔ DTO mappers
├── exception/       # Custom exceptions
├── security/        # Security config, filters
└── util/            # Utility classes
\`\`\`

**2. Coding Standards:**
- Use constructor injection (not field injection)
- Keep controllers thin, logic in services
- Use DTOs, never expose entities
- Validate all inputs with Bean Validation
- Handle exceptions globally
- Use meaningful logging
- Write tests for all layers

**3. API Design:**
- Use proper HTTP methods (GET, POST, PUT, DELETE)
- Return appropriate status codes
- Use consistent response formats
- Version your APIs (/api/v1/)
- Document with OpenAPI/Swagger

**4. Security:**
- Never store plain-text passwords
- Use JWT for stateless auth
- Implement proper CORS
- Validate all user inputs
- Use HTTPS in production
- Implement rate limiting

**5. Performance:**
- Use proper database indexes
- Implement caching where appropriate
- Use pagination for lists
- Avoid N+1 queries (JOIN FETCH)
- Profile and optimize bottlenecks

**6. Production Readiness:**
- Externalize all configuration
- Use profiles (dev, staging, prod)
- Implement health checks
- Configure proper logging
- Use Docker for containerization
- Implement monitoring and alerts`,
      keyPoints: [
        "Follow layered architecture",
        "Constructor injection is preferred",
        "DTOs protect your domain model",
        "Global exception handling is essential",
        "Test all layers appropriately",
        "Externalize configuration for all environments"
      ]
    }
  ],
  practiceProblems: [
    { title: "Build a REST API", difficulty: "Easy", description: "Create a complete CRUD REST API for a Book entity with validation", solution: "Use @RestController, JpaRepository, @Valid, ResponseEntity" },
    { title: "Implement JWT Authentication", difficulty: "Medium", description: "Add JWT-based authentication to an existing API", solution: "Create JwtService, JwtFilter, SecurityConfig, AuthController" },
    { title: "Create a Microservice", difficulty: "Medium", description: "Build two microservices that communicate via REST", solution: "Use Eureka for discovery, Feign for client, Gateway for routing" },
    { title: "Add Caching Layer", difficulty: "Easy", description: "Implement Redis caching for frequently accessed data", solution: "Configure RedisCacheManager, use @Cacheable, @CacheEvict" },
    { title: "Write Integration Tests", difficulty: "Medium", description: "Create comprehensive tests using Testcontainers", solution: "Use @SpringBootTest, Testcontainers, MockMvc, assertions" },
    { title: "Implement Event-Driven Architecture", difficulty: "Hard", description: "Use Kafka for async communication between services", solution: "Configure KafkaTemplate, @KafkaListener, event DTOs" },
    { title: "Add AOP Logging", difficulty: "Easy", description: "Create an aspect for logging all service method calls", solution: "Use @Aspect, @Around, ProceedingJoinPoint, measure execution time" },
    { title: "Deploy with Docker", difficulty: "Medium", description: "Containerize the application with Docker Compose", solution: "Multi-stage Dockerfile, docker-compose.yml with DB and Redis" }
  ]
};

// Merge advanced Spring sections
springContent.sections = [
  ...springContent.sections,
  ...springAdvancedSections
];

springContent.practiceProblems = [
  ...(springContent.practiceProblems || []),
  { title: "Build Reactive REST API", difficulty: "Hard", description: "Create a WebFlux API with R2DBC for a chat application with real-time streaming" },
  { title: "Implement Custom Actuator Endpoint", difficulty: "Medium", description: "Create a custom health indicator and business metrics dashboard" },
  { title: "Spring Batch CSV Import", difficulty: "Medium", description: "Build a batch job that processes 1M CSV records with error handling and restart capability" },
  { title: "OAuth2 Resource Server", difficulty: "Hard", description: "Configure JWT validation with custom claims extraction and method-level security" },
  { title: "Spring Cloud Microservices", difficulty: "Hard", description: "Build 3 microservices with Config Server, Eureka, Gateway, and OpenFeign" }
];
