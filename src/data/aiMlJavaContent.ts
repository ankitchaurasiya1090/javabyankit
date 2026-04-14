import { ContentSection } from "./courseContent";

export const aiMlJavaSections: ContentSection[] = [
  {
    title: "## AI & Machine Learning with Java — Overview",
    content: `**Why AI/ML with Java?**

While Python dominates the ML research space, Java is the powerhouse for deploying AI in production enterprise environments. Companies like Google, LinkedIn, Twitter, and Uber use Java for their ML infrastructure.

**Java AI/ML Ecosystem:**
| Library | Purpose |
|---------|---------|
| Deep Java Library (DJL) | Deep learning inference by AWS |
| Weka | Classic ML algorithms |
| Apache Spark MLlib | Distributed ML at scale |
| TensorFlow Java | TensorFlow models in Java |
| LangChain4j | LLM integration framework |
| Spring AI | Spring ecosystem AI integration |
| Tribuo | Oracle's ML library |
| Deeplearning4j | Neural networks on JVM |

**Key Java AI Advantages:**
- Enterprise-grade performance and reliability
- Seamless integration with existing Java backends
- Strong typing catches errors at compile time
- Mature deployment tooling (Docker, Kubernetes)
- Thread-safe concurrent model serving`,
    keyPoints: [
      "Java excels at production ML deployment, not research",
      "DJL and Spring AI are the modern go-to libraries",
      "LangChain4j enables LLM-powered Java applications",
      "Apache Spark MLlib handles distributed ML at scale",
      "Java's type safety prevents many runtime ML errors"
    ]
  },
  {
    title: "## Spring AI — Building AI-Powered Applications",
    content: `**What is Spring AI?**

Spring AI is the official Spring project for integrating AI capabilities into Spring Boot applications. It provides a consistent API across multiple AI providers (OpenAI, Google, Anthropic, Ollama) with features like chat, embeddings, function calling, RAG, and vector stores.

**Why Spring AI?**
- Familiar Spring programming model
- Provider-agnostic API (switch models easily)
- Built-in structured output parsing
- Function calling / tool use support
- Vector store integration for RAG
- Observability with Micrometer`,
    codeExample: `// Spring AI — Chat with OpenAI/Google
@RestController
@RequestMapping("/api/ai")
public class AiController {

    private final ChatClient chatClient;

    public AiController(ChatClient.Builder builder) {
        this.chatClient = builder
            .defaultSystem("You are a Java expert assistant. " +
                "Provide clear, concise answers with code examples.")
            .build();
    }

    // Simple chat
    @PostMapping("/chat")
    public String chat(@RequestBody String message) {
        return chatClient.prompt()
            .user(message)
            .call()
            .content();
    }

    // Structured output — parse AI response into Java object
    @PostMapping("/analyze-code")
    public CodeReview analyzeCode(@RequestBody String code) {
        return chatClient.prompt()
            .user("Review this Java code and provide feedback:\\n" + code)
            .call()
            .entity(CodeReview.class);  // Auto-parsed!
    }

    // Streaming response
    @GetMapping(value = "/stream", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    public Flux<String> streamChat(@RequestParam String question) {
        return chatClient.prompt()
            .user(question)
            .stream()
            .content();
    }
}

// Structured output record
public record CodeReview(
    int qualityScore,           // 1-10
    List<String> issues,        // Problems found
    List<String> suggestions,   // Improvements
    String refactoredCode       // Improved version
) {}

// Function Calling — Let AI use your Java methods
@Configuration
public class AiFunctionConfig {

    @Bean
    @Description("Get current weather for a city")
    public Function<WeatherRequest, WeatherResponse> getWeather() {
        return request -> weatherService.getWeather(
            request.city(), request.unit());
    }

    @Bean
    @Description("Search the product catalog")
    public Function<SearchRequest, List<Product>> searchProducts() {
        return request -> productRepo.search(
            request.query(), request.maxResults());
    }
}

// Usage with functions
@PostMapping("/smart-assistant")
public String smartAssistant(@RequestBody String message) {
    return chatClient.prompt()
        .user(message)
        .functions("getWeather", "searchProducts")  // AI can call these!
        .call()
        .content();
}

// RAG (Retrieval-Augmented Generation) with Vector Store
@Service
public class DocumentQAService {

    private final VectorStore vectorStore;
    private final ChatClient chatClient;

    public String answerFromDocs(String question) {
        // 1. Search relevant documents
        List<Document> relevantDocs = vectorStore
            .similaritySearch(SearchRequest.query(question).withTopK(5));

        // 2. Build context from retrieved documents
        String context = relevantDocs.stream()
            .map(Document::getContent)
            .collect(Collectors.joining("\\n\\n"));

        // 3. Ask AI with context
        return chatClient.prompt()
            .system("Answer based ONLY on the provided context. " +
                    "If the answer isn't in the context, say so.")
            .user("Context:\\n" + context + "\\n\\nQuestion: " + question)
            .call()
            .content();
    }

    // Ingest documents into vector store
    public void ingestDocuments(List<String> texts) {
        List<Document> docs = texts.stream()
            .map(Document::new)
            .toList();
        vectorStore.add(docs);
    }
}`,
    keyPoints: [
      "Spring AI provides a unified API across AI providers",
      "Structured output automatically parses AI responses into Java records",
      "Function calling lets AI invoke your Java methods as tools",
      "RAG combines vector search with AI for document Q&A",
      "Streaming responses improve user experience for long answers",
      "Switch AI providers by changing configuration, not code"
    ]
  },
  {
    title: "## LangChain4j — LLM Applications in Java",
    content: `**What is LangChain4j?**

LangChain4j is the Java equivalent of Python's LangChain. It provides high-level abstractions for building LLM-powered applications: AI Services (type-safe AI), RAG pipelines, agents, memory, and tool integration.

**Key Features:**
- **AI Services** — Define AI behavior with Java interfaces
- **Memory** — Conversation context management
- **Tools** — Let LLMs call your Java methods
- **RAG** — Retrieval-Augmented Generation pipeline
- **Agents** — Autonomous AI that reasons and acts
- **Structured Extraction** — Parse unstructured text into POJOs`,
    codeExample: `// LangChain4j — AI Service (Type-Safe AI)
// Just define an interface — LangChain4j implements it!
@AiService
public interface JavaTutor {

    @SystemMessage("You are an expert Java tutor. " +
        "Explain concepts clearly with examples.")
    String explainConcept(@UserMessage String concept);

    @SystemMessage("Review this Java code for bugs and improvements")
    CodeReview reviewCode(@UserMessage String code);

    @SystemMessage("Generate a Java solution for the given problem")
    @UserMessage("Problem: {{problem}}\\nConstraints: {{constraints}}")
    String solveProblem(@V("problem") String problem, 
                        @V("constraints") String constraints);
}

// Usage — just call the interface!
@Service
public class TutorService {
    private final JavaTutor tutor;

    public String explain(String topic) {
        return tutor.explainConcept(topic);
        // Returns: "HashMap is a hash table based implementation..."
    }
}

// AI Service with Memory (remembers conversation)
@AiService
public interface ChatAssistant {
    
    @SystemMessage("You are a helpful coding assistant")
    String chat(@MemoryId String sessionId, @UserMessage String message);
}

// Configuration
@Configuration
public class LangChain4jConfig {

    @Bean
    public ChatAssistant chatAssistant(ChatLanguageModel model) {
        return AiServices.builder(ChatAssistant.class)
            .chatLanguageModel(model)
            .chatMemoryProvider(sessionId -> 
                MessageWindowChatMemory.withMaxMessages(20))
            .tools(new CodeExecutionTool(), new WebSearchTool())
            .build();
    }
}

// Tools — Let AI call your Java methods
public class CodeExecutionTool {

    @Tool("Compile and run Java code, returns output")
    public String executeJavaCode(@P("Java source code") String code) {
        // Safely compile and run in sandbox
        return sandboxExecutor.execute(code);
    }
}

public class WebSearchTool {

    @Tool("Search the web for programming documentation")
    public String searchDocs(@P("Search query") String query) {
        return searchService.search(query);
    }
}

// Structured Data Extraction
@AiService
public interface ResumeParser {

    @UserMessage("Extract structured data from this resume:\\n{{resume}}")
    ResumeData parseResume(@V("resume") String resumeText);
}

public record ResumeData(
    String name,
    String email,
    List<String> skills,
    List<Experience> experience,
    List<Education> education
) {}

// RAG Pipeline with LangChain4j
@Service  
public class KnowledgeBaseService {

    private final EmbeddingModel embeddingModel;
    private final EmbeddingStore<TextSegment> embeddingStore;
    private final ContentRetriever contentRetriever;

    public void ingestDocument(String filePath) {
        Document document = FileSystemDocumentLoader.loadDocument(filePath);
        
        // Split into chunks
        DocumentSplitter splitter = DocumentSplitters
            .recursive(500, 50);  // 500 chars, 50 overlap
        List<TextSegment> segments = splitter.split(document);
        
        // Generate embeddings and store
        List<Embedding> embeddings = embeddingModel.embedAll(segments).content();
        embeddingStore.addAll(embeddings, segments);
    }

    public String query(String question) {
        // Retrieve relevant segments
        List<Content> relevant = contentRetriever.retrieve(
            Query.from(question));
        
        // Augment prompt with context
        String context = relevant.stream()
            .map(Content::textSegment)
            .map(TextSegment::text)
            .collect(Collectors.joining("\\n"));
            
        return chatModel.generate(
            "Context:\\n" + context + "\\n\\nQuestion: " + question);
    }
}`,
    keyPoints: [
      "AI Services turn Java interfaces into AI-powered implementations",
      "@Tool annotation lets LLMs call your Java methods autonomously",
      "Chat memory maintains conversation context across messages",
      "Structured extraction parses unstructured text into Java records",
      "RAG pipeline: ingest → embed → store → retrieve → augment → generate",
      "LangChain4j supports OpenAI, Google, Anthropic, Ollama, and more"
    ]
  },
  {
    title: "## Deep Java Library (DJL) — Deep Learning Inference",
    content: `**What is DJL?**

Deep Java Library (DJL) by AWS is a framework-agnostic deep learning library for Java. It supports TensorFlow, PyTorch, MXNet, and ONNX models — perfect for running trained models in Java production environments.

**Use Cases:**
- Image classification (product categorization)
- Object detection (surveillance, autonomous vehicles)
- Natural Language Processing (sentiment analysis, translation)
- Time series forecasting (demand prediction)
- Anomaly detection (fraud, security)`,
    codeExample: `// Image Classification with DJL
public class ImageClassifier {

    public Classifications classifyImage(String imagePath) throws Exception {
        // Load pre-trained ResNet model
        Criteria<Image, Classifications> criteria = Criteria.builder()
            .optApplication(Application.CV.IMAGE_CLASSIFICATION)
            .setTypes(Image.class, Classifications.class)
            .optModelUrls("djl://ai.djl.pytorch/resnet50")
            .optProgress(new ProgressBar())
            .build();

        try (ZooModel<Image, Classifications> model = criteria.loadModel();
             Predictor<Image, Classifications> predictor = model.newPredictor()) {
            
            Image image = ImageFactory.getInstance()
                .fromFile(Path.of(imagePath));
            
            Classifications result = predictor.predict(image);
            // Output: [
            //   {"class": "golden retriever", "probability": 0.95},
            //   {"class": "labrador", "probability": 0.03}
            // ]
            return result;
        }
    }
}

// Sentiment Analysis with DJL
public class SentimentAnalyzer {

    private final Predictor<String, Classifications> predictor;

    public SentimentAnalyzer() throws Exception {
        Criteria<String, Classifications> criteria = Criteria.builder()
            .optApplication(Application.NLP.SENTIMENT_ANALYSIS)
            .setTypes(String.class, Classifications.class)
            .optModelUrls("djl://ai.djl.huggingface.pytorch/distilbert-base-uncased-finetuned-sst-2-english")
            .build();
        
        ZooModel<String, Classifications> model = criteria.loadModel();
        this.predictor = model.newPredictor();
    }

    public String analyzeSentiment(String text) {
        Classifications result = predictor.predict(text);
        return result.best().getClassName();
        // "POSITIVE" or "NEGATIVE"
    }
}

// Object Detection — Find objects in images
public class ObjectDetector {

    public DetectedObjects detect(String imagePath) throws Exception {
        Criteria<Image, DetectedObjects> criteria = Criteria.builder()
            .optApplication(Application.CV.OBJECT_DETECTION)
            .setTypes(Image.class, DetectedObjects.class)
            .optFilter("backbone", "resnet50")
            .build();

        try (ZooModel<Image, DetectedObjects> model = criteria.loadModel();
             Predictor<Image, DetectedObjects> predictor = model.newPredictor()) {
            
            Image img = ImageFactory.getInstance().fromFile(Path.of(imagePath));
            DetectedObjects detection = predictor.predict(img);
            
            // Draw bounding boxes
            img.drawBoundingBoxes(detection);
            img.save(Files.newOutputStream(Path.of("output.png")), "png");
            
            return detection;
        }
    }
}

// Spring Boot Integration
@RestController
@RequestMapping("/api/ml")
public class MLController {

    private final ImageClassifier classifier;
    private final SentimentAnalyzer sentimentAnalyzer;

    @PostMapping("/classify")
    public Map<String, Double> classifyImage(@RequestParam MultipartFile image) 
            throws Exception {
        Path tempFile = Files.createTempFile("upload", ".jpg");
        image.transferTo(tempFile);
        
        Classifications result = classifier.classifyImage(tempFile.toString());
        
        return result.items().stream()
            .collect(Collectors.toMap(
                Classifications.Classification::getClassName,
                Classifications.Classification::getProbability
            ));
    }

    @PostMapping("/sentiment")
    public Map<String, String> analyzeSentiment(@RequestBody String text) {
        String sentiment = sentimentAnalyzer.analyzeSentiment(text);
        return Map.of("text", text, "sentiment", sentiment);
    }
}`,
    keyPoints: [
      "DJL supports PyTorch, TensorFlow, ONNX models in Java",
      "Pre-trained model zoo has 100+ ready-to-use models",
      "Image classification, object detection, NLP out of the box",
      "Thread-safe predictors for concurrent serving",
      "Integrates seamlessly with Spring Boot REST APIs",
      "AWS uses DJL internally for ML inference at scale"
    ]
  },
  {
    title: "## Java AI Design Patterns & Best Practices",
    content: `**Production AI Architecture Patterns:**

Building AI-powered Java applications requires careful architecture to handle model serving, prompt management, caching, error handling, and scalability.

**Key Patterns:**
1. **Gateway Pattern** — Single entry point for multiple AI providers
2. **Circuit Breaker** — Fallback when AI service is down
3. **Prompt Template** — Reusable, parameterized prompts
4. **Response Cache** — Cache identical AI responses
5. **Async Processing** — Queue long-running AI tasks
6. **Semantic Router** — Route queries to specialized models`,
    codeExample: `// 1. AI Gateway Pattern — Provider-agnostic
public interface AiGateway {
    String complete(String prompt, AiConfig config);
    <T> T complete(String prompt, Class<T> responseType, AiConfig config);
}

@Service
public class AiGatewayImpl implements AiGateway {
    
    private final Map<String, AiProvider> providers;
    private final CircuitBreakerRegistry cbRegistry;

    @Override
    public String complete(String prompt, AiConfig config) {
        AiProvider provider = providers.get(config.getProvider());
        CircuitBreaker cb = cbRegistry.circuitBreaker(config.getProvider());
        
        return cb.executeSupplier(() -> {
            AiResponse response = provider.call(prompt, config);
            meterRegistry.counter("ai.requests", 
                "provider", config.getProvider(),
                "model", config.getModel()).increment();
            return response.getContent();
        });
    }
}

// 2. Prompt Template Management
@Component
public class PromptTemplateEngine {
    
    private final Map<String, String> templates = new ConcurrentHashMap<>();
    
    @PostConstruct
    public void loadTemplates() {
        templates.put("code-review", """
            You are a senior Java developer reviewing code.
            
            Code to review:
            \`\`\`java
            {{code}}
            \`\`\`
            
            Focus on: {{focusAreas}}
            Severity threshold: {{severity}}
            
            Provide structured feedback with line numbers.
            """);
        
        templates.put("explain-concept", """
            Explain {{concept}} in Java with:
            1. Simple explanation (for beginners)
            2. Technical deep dive
            3. Code example
            4. Common pitfalls
            5. Interview question about this topic
            """);
    }
    
    public String render(String templateName, Map<String, String> vars) {
        String template = templates.get(templateName);
        for (Map.Entry<String, String> entry : vars.entrySet()) {
            template = template.replace("{{" + entry.getKey() + "}}", 
                                        entry.getValue());
        }
        return template;
    }
}

// 3. AI Response Caching
@Service
public class CachedAiService {

    private final AiGateway aiGateway;
    private final Cache<String, String> cache;

    public CachedAiService(AiGateway aiGateway) {
        this.aiGateway = aiGateway;
        this.cache = Caffeine.newBuilder()
            .maximumSize(1000)
            .expireAfterWrite(Duration.ofHours(1))
            .build();
    }

    public String getCachedResponse(String prompt, AiConfig config) {
        String cacheKey = DigestUtils.sha256Hex(prompt + config.getModel());
        return cache.get(cacheKey, key -> aiGateway.complete(prompt, config));
    }
}

// 4. Async AI Processing with Queue
@Service
public class AsyncAiProcessor {

    private final BlockingQueue<AiTask> taskQueue = new LinkedBlockingQueue<>();
    private final ExecutorService executor = Executors.newVirtualThreadPerTaskExecutor();

    @PostConstruct
    public void startProcessing() {
        executor.submit(() -> {
            while (true) {
                AiTask task = taskQueue.take();
                try {
                    String result = aiGateway.complete(task.getPrompt(), task.getConfig());
                    task.getCallback().accept(result);
                    notifyCompletion(task.getId(), result);
                } catch (Exception e) {
                    task.getErrorHandler().accept(e);
                }
            }
        });
    }

    public String submitTask(String prompt, AiConfig config) {
        String taskId = UUID.randomUUID().toString();
        taskQueue.offer(new AiTask(taskId, prompt, config));
        return taskId; // Client polls for result
    }
}

// 5. Semantic Router — Route to specialized models
@Service
public class SemanticRouter {
    
    private final EmbeddingModel embeddingModel;
    private final Map<String, RouteConfig> routes;

    public AiConfig routeQuery(String query) {
        float[] queryEmbedding = embeddingModel.embed(query);
        
        // Find closest route based on semantic similarity
        RouteConfig bestRoute = routes.values().stream()
            .max(Comparator.comparingDouble(route -> 
                cosineSimilarity(queryEmbedding, route.getEmbedding())))
            .orElse(routes.get("default"));
        
        return bestRoute.getAiConfig();
        // "How to fix NullPointerException" → routes to coding-assistant
        // "Design a payment system" → routes to system-design-expert
        // "Explain polymorphism" → routes to java-tutor
    }
}`,
    keyPoints: [
      "Gateway pattern enables provider-agnostic AI integration",
      "Circuit breakers prevent cascading failures from AI outages",
      "Prompt templates ensure consistent, reusable AI interactions",
      "Cache identical AI responses to reduce cost and latency",
      "Async processing handles long-running AI tasks without blocking",
      "Semantic routing sends queries to the most appropriate model"
    ]
  }
];
