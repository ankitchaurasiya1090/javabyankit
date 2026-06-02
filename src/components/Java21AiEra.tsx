import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Cpu,
  Layers,
  GitBranch,
  Rocket,
  Bot,
  AlertTriangle,
  Eye,
  Brain,
  Plug,
  Users,
  Calendar,
  Sparkles,
  Code2,
  CheckCircle2,
} from "lucide-react";

interface Section {
  id: string;
  icon: typeof Cpu;
  title: string;
  why: string;
  body: string;
  code?: string;
  language?: string;
  action: string;
  caveat?: string;
  color: string;
}

const java21: Section[] = [
  {
    id: "vt",
    icon: Cpu,
    title: "Virtual Threads (Project Loom)",
    why: "Backend APIs are dominated by I/O wait. Virtual threads (JEP 444, stable in 21) let you write blocking code that scales to millions of concurrent tasks — exactly the workload pattern of an LLM-backed service waiting on network calls.",
    body: "Replace bounded thread pools and reactive spaghetti with simple per-request threads. Spring Boot 3.2+ enables them with one property. The real win is debuggability — stack traces actually mean something again, which matters when you're reviewing AI-generated concurrent code.",
    language: "java",
    code: `// Spring Boot 3.2+ application.properties
spring.threads.virtual.enabled=true

// Or raw JDK 21
try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
    List<Future<String>> futures = userIds.stream()
        .map(id -> executor.submit(() -> openAi.complete(prompt(id))))
        .toList();
    for (var f : futures) System.out.println(f.get());
}`,
    action: "Flip spring.threads.virtual.enabled=true on a non-critical service and load test it against the old Tomcat pool.",
    caveat: "synchronized blocks pin the carrier thread. Migrate hot paths to ReentrantLock. Don't use virtual threads for CPU-bound work.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "records",
    icon: Layers,
    title: "Sealed Classes, Records & Pattern Matching",
    why: "Domain modelling is where senior engineers earn their salary — and where AI tools are weakest. Sealed hierarchies + exhaustive switch give the compiler enough information to catch the bugs Copilot misses.",
    body: "Records kill 80% of DTO boilerplate. Sealed interfaces model finite state machines (payment statuses, API result types) with compile-time exhaustiveness. Pattern matching in switch (JEP 441) replaces visitor-pattern ceremony.",
    language: "java",
    code: `sealed interface PaymentResult
    permits Success, Declined, Pending {}

record Success(String txnId, Money amount) implements PaymentResult {}
record Declined(String reason) implements PaymentResult {}
record Pending(Instant retryAt) implements PaymentResult {}

String describe(PaymentResult r) {
    return switch (r) {
        case Success s    -> "OK " + s.txnId();
        case Declined d   -> "NO: " + d.reason();
        case Pending p    -> "WAIT until " + p.retryAt();
        // no default needed — compiler enforces exhaustiveness
    };
}`,
    action: "Pick one enum-with-fields class in your codebase and refactor it into a sealed interface + records. Notice how many null checks disappear.",
    color: "from-violet-500 to-purple-500",
  },
  {
    id: "sc",
    icon: GitBranch,
    title: "Structured Concurrency (Preview)",
    why: "CompletableFuture chains are nearly unreviewable — and they're the #1 thing AI generates wrongly (forgotten exceptionally, leaked threads, race on shared state). StructuredTaskScope ties child task lifetimes to a parent scope. If one fails, siblings cancel automatically.",
    body: "Still preview in 21 (JEP 453) and 22, stabilizing soon. Pair it with virtual threads to fan out to multiple services with sane error semantics.",
    language: "java",
    code: `// --enable-preview required
try (var scope = new StructuredTaskScope.ShutdownOnFailure()) {
    Subtask<User>    user    = scope.fork(() -> userSvc.find(id));
    Subtask<Profile> profile = scope.fork(() -> profileSvc.find(id));
    scope.join().throwIfFailed();   // either both succeed, or both cancel
    return new Dashboard(user.get(), profile.get());
}`,
    action: "Find a CompletableFuture.allOf(...).thenApply(...) chain in your code and prototype it with StructuredTaskScope on a feature branch.",
    caveat: "Preview API — pin your JDK version and expect minor renames in 22/23.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    id: "graal",
    icon: Rocket,
    title: "GraalVM Native Image",
    why: "AI workloads are bursty (per-request inference, scheduled batch). 50ms startup + 80MB RSS beats a 4s JVM cold start in Lambda and Knative. Spring Boot 3 + native makes this realistic for real apps.",
    body: "Trade-off: longer build (~3–10 min), no runtime class loading, reflection needs hints. Frameworks (Spring AOT, Quarkus, Micronaut) generate most hints for you. Peak throughput is still lower than HotSpot C2 — use native for serverless and CLI, stick with JIT for long-running pods.",
    language: "bash",
    code: `# Spring Boot 3.x
./mvnw -Pnative native:compile
./target/myapp        # ~50ms to first request

# Quarkus
./mvnw package -Dnative -Dquarkus.native.container-build=true`,
    action: "Build one existing service as a native image and measure cold start. Don't migrate yet — just learn where it breaks (usually reflection in a library you don't own).",
    color: "from-orange-500 to-rose-500",
  },
];

const aiEra: Section[] = [
  {
    id: "good",
    icon: Bot,
    title: "Where AI Genuinely Helps in Java",
    why: "Knowing what to delegate is the skill. Copilot/Claude/Cursor are excellent at the 60% of Java code that is mechanical — and that 60% used to eat your afternoon.",
    body: "Strong fits: DTO ↔ entity mapping, MapStruct configs, Builder pattern scaffolding, test data factories, JUnit/AssertJ assertions from a method signature, regex, SQL → JPQL translation, Javadoc, exception hierarchies, OpenAPI annotations.",
    action: "Set a rule for one week: any pure-mapping or test-scaffolding code must be drafted by AI first. Track minutes saved.",
    color: "from-sky-500 to-blue-500",
  },
  {
    id: "bad",
    icon: AlertTriangle,
    title: "Where AI Consistently Fails",
    why: "These are exactly the things that break in production at 2am. Memorise the failure modes — they become your interview differentiator and your code-review checklist.",
    body: "Repeated failures observed across GPT-5, Claude, Gemini on Java code:\n\n• Complex generics with bounded wildcards (PECS) — invents nonsensical type parameters.\n• @Transactional boundaries — calls a @Transactional method from the same class and silently bypasses the proxy.\n• JPA N+1 queries — generates findAll() then iterates relationships.\n• equals/hashCode on JPA entities — uses the id field, breaks before persist.\n• LazyInitializationException — accesses lazy fields outside the session.\n• Thread-safety on Spring singletons holding mutable state.\n• Mockito + final classes / static methods without mockito-inline.",
    action: "Build a personal `AI-CODE-REVIEW.md` checklist with these seven items. Paste it into your chat session before asking for non-trivial code.",
    color: "from-red-500 to-rose-500",
  },
  {
    id: "review",
    icon: Eye,
    title: "Reviewing AI Code Like a Senior",
    why: "Your value shifts from typing code to reviewing it. The reviewer who catches the transactional bug saves the company more than the one who typed faster.",
    body: "A 5-pass review for any AI-generated Java change:\n1. Transactional & session boundaries — who opens, who commits, who flushes?\n2. Null and Optional — does it propagate Optional or .get() blindly?\n3. Exception strategy — checked vs runtime, swallowed or rethrown?\n4. Concurrency — shared mutable state? virtual-thread-safe?\n5. Tests — does the test actually test behaviour, or just mirror the implementation?",
    action: "On your next PR (yours or a teammate's), write the 5-pass review out loud as comments. Make it visible.",
    color: "from-amber-500 to-orange-500",
  },
  {
    id: "moat",
    icon: Brain,
    title: "Skills That Stay Defensible",
    why: "Anything an LLM can do in one prompt is now table-stakes. Your moat is the work that requires context an LLM doesn't have — your system, your team, your data.",
    body: "Compounding skills:\n• System design with real constraints (SLOs, blast radius, cost).\n• Debugging distributed state — flame graphs, async-profiler, JFR, distributed tracing with OpenTelemetry.\n• Domain modelling — DDD aggregates that match how the business actually thinks.\n• Performance engineering — GC tuning (G1, ZGC), heap analysis with Eclipse MAT.\n• Production storytelling — writing the postmortem, running the on-call.",
    action: "This week: load a heap dump from a real service into Eclipse MAT and find the top retainer. No AI assistance allowed.",
    color: "from-fuchsia-500 to-pink-500",
  },
  {
    id: "llm",
    icon: Plug,
    title: "Integrating LLMs into Java Services",
    why: "Most Java shops will need an LLM endpoint inside a Spring service this year. Don't outsource this to a Python sidecar unless you have to — own it.",
    body: "Three realistic paths:\n• Raw java.net.http.HttpClient — zero dependencies, full control, ~80 lines.\n• LangChain4j (dev.langchain4j:langchain4j:0.34.0) — chains, RAG, tool calling, supports OpenAI, Anthropic, Ollama, Bedrock.\n• Spring AI (org.springframework.ai:spring-ai-openai-spring-boot-starter:1.0.0) — auto-config, ChatClient, embeddings, vector stores (pgvector, Redis, Chroma).",
    language: "java",
    code: `// LangChain4j with Ollama (local, free)
ChatLanguageModel model = OllamaChatModel.builder()
    .baseUrl("http://localhost:11434")
    .modelName("llama3.1")
    .timeout(Duration.ofSeconds(60))
    .build();

interface Assistant {
    @SystemMessage("You translate plain English to SQL for our orders schema.")
    String toSql(String question);
}
Assistant a = AiServices.create(Assistant.class, model);
String sql = a.toSql("top 10 customers by revenue last quarter");`,
    action: "Spin up Ollama locally (ollama run llama3.1), add LangChain4j to a side project, and expose one /ask endpoint. No API key needed.",
    caveat: "Always set timeouts and a circuit breaker (Resilience4j). LLM calls fail in ways HTTP clients don't expect — partial streams, slow first-token, rate limits.",
    color: "from-indigo-500 to-violet-500",
  },
  {
    id: "pair",
    icon: Users,
    title: "The Human + AI Pairing Workflow",
    why: "Developers who treat AI as autocomplete plateau. Developers who treat it as a junior pair-programmer they're mentoring keep growing — because they keep doing the architectural thinking.",
    body: "A workflow that preserves ownership:\n1. You write the method signature, Javadoc intent, and one failing test.\n2. AI drafts the implementation.\n3. You read every line before accepting — if you can't explain it, reject it.\n4. You write the second test (the edge case the AI missed).\n5. You refactor for the codebase's conventions — AI doesn't know them.\n\nThe non-negotiable: never merge code you can't explain in a code review.",
    action: "For one week, prefix every Copilot acceptance with a one-sentence comment explaining why. If you can't write the sentence, don't accept.",
    color: "from-teal-500 to-emerald-500",
  },
];

const plan = [
  {
    week: "Week 1 — Modernise",
    color: "from-blue-500 to-cyan-500",
    items: [
      "Upgrade one service to JDK 21 and enable virtual threads.",
      "Refactor one enum-heavy domain class to a sealed interface + records.",
      "Write your personal AI-CODE-REVIEW.md with the seven failure modes.",
    ],
  },
  {
    week: "Week 2 — Integrate AI",
    color: "from-violet-500 to-purple-500",
    items: [
      "Run Ollama locally and call llama3.1 from a Java HttpClient — no framework.",
      "Add LangChain4j 0.34.0 to a side project; build one AiServices interface.",
      "Wrap every LLM call with Resilience4j timeout + circuit breaker.",
    ],
  },
  {
    week: "Week 3 — Sharpen the Moat",
    color: "from-emerald-500 to-teal-500",
    items: [
      "Capture a JFR recording on a real service and find the top allocator.",
      "Load a heap dump into Eclipse MAT; identify one retainer to fix.",
      "Add OpenTelemetry tracing to one cross-service call path.",
    ],
  },
  {
    week: "Week 4 — Ship & Teach",
    color: "from-orange-500 to-rose-500",
    items: [
      "Build one service as a GraalVM native image; measure cold start.",
      "Run the 5-pass AI-code review on a teammate's PR, in writing.",
      "Write a 500-word internal post: 'What our team should and shouldn't let AI write.'",
    ],
  },
];

const SectionCard = ({ s, idx }: { s: Section; idx: number }) => {
  const Icon = s.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.45, delay: idx * 0.05 }}
    >
      <Card className="relative overflow-hidden border-white/10 bg-white/[0.02] backdrop-blur-sm hover:border-white/20 transition-all">
        <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${s.color}`} />
        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex items-start gap-3 sm:gap-4">
            <div className={`shrink-0 p-2.5 rounded-xl bg-gradient-to-br ${s.color} shadow-lg`}>
              <Icon className="h-5 w-5 text-white" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-lg sm:text-xl font-bold text-white leading-tight">{s.title}</h3>
              <p className="text-xs sm:text-sm text-white/60 mt-1.5 leading-relaxed">
                <span className="font-semibold text-white/80">Why it matters in the AI era: </span>
                {s.why}
              </p>
            </div>
          </div>

          <p className="text-sm text-white/75 whitespace-pre-line leading-relaxed">{s.body}</p>

          {s.code && (
            <div className="rounded-lg overflow-hidden border border-white/10">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-black/60 border-b border-white/10">
                <Code2 className="h-3.5 w-3.5 text-white/60" />
                <span className="text-xs font-mono text-white/60">{s.language ?? "java"}</span>
              </div>
              <pre className="bg-black/40 p-3 sm:p-4 overflow-x-auto text-[11px] sm:text-xs leading-relaxed">
                <code className="text-blue-100 font-mono">{s.code}</code>
              </pre>
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-3">
            <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3">
              <div className="flex items-center gap-1.5 text-emerald-300 text-xs font-semibold mb-1">
                <CheckCircle2 className="h-3.5 w-3.5" /> This week
              </div>
              <p className="text-xs text-white/75 leading-relaxed">{s.action}</p>
            </div>
            {s.caveat && (
              <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3">
                <div className="flex items-center gap-1.5 text-amber-300 text-xs font-semibold mb-1">
                  <AlertTriangle className="h-3.5 w-3.5" /> Honest caveat
                </div>
                <p className="text-xs text-white/75 leading-relaxed">{s.caveat}</p>
              </div>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export const Java21AiEra = () => {
  return (
    <section id="java21-ai" className="relative py-16 sm:py-24 px-4 sm:px-6 overflow-hidden">
      {/* Ambient orbs */}
      <div className="pointer-events-none absolute inset-0 -z-0">
        <motion.div
          className="absolute -top-20 left-1/4 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl"
          animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 w-[28rem] h-[28rem] rounded-full bg-violet-500/10 blur-3xl"
          animate={{ x: [0, -40, 0], y: [0, -30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-14"
        >
          <Badge className="bg-gradient-to-r from-blue-500/20 to-violet-500/20 text-blue-200 border-blue-400/30 mb-4">
            <Sparkles className="h-3 w-3 mr-1.5" /> Java 21 × AI Era Survival Guide
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-blue-200 to-violet-300 bg-clip-text text-transparent">
            Stay Relevant. Stay Senior.
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-white/65 leading-relaxed">
            A pragmatic, no-fluff guide for mid-level Java backend engineers. Modern JVM features
            that actually matter, honest takes on AI tooling, and a 30-day plan to compound your value.
          </p>
        </motion.div>

        <Tabs defaultValue="java21" className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-2xl mx-auto bg-white/5 border border-white/10">
            <TabsTrigger value="java21" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-cyan-500 data-[state=active]:text-white text-xs sm:text-sm">
              <Cpu className="h-3.5 w-3.5 mr-1.5 hidden sm:inline" /> Java 21
            </TabsTrigger>
            <TabsTrigger value="ai" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-violet-500 data-[state=active]:to-fuchsia-500 data-[state=active]:text-white text-xs sm:text-sm">
              <Bot className="h-3.5 w-3.5 mr-1.5 hidden sm:inline" /> AI Era
            </TabsTrigger>
            <TabsTrigger value="plan" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-teal-500 data-[state=active]:text-white text-xs sm:text-sm">
              <Calendar className="h-3.5 w-3.5 mr-1.5 hidden sm:inline" /> 30-Day Plan
            </TabsTrigger>
          </TabsList>

          <TabsContent value="java21" className="mt-6 sm:mt-8 space-y-4 sm:space-y-5">
            {java21.map((s, i) => <SectionCard key={s.id} s={s} idx={i} />)}
          </TabsContent>

          <TabsContent value="ai" className="mt-6 sm:mt-8 space-y-4 sm:space-y-5">
            {aiEra.map((s, i) => <SectionCard key={s.id} s={s} idx={i} />)}
          </TabsContent>

          <TabsContent value="plan" className="mt-6 sm:mt-8">
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
              {plan.map((w, i) => (
                <motion.div
                  key={w.week}
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <Card className="relative overflow-hidden border-white/10 bg-white/[0.02] h-full">
                    <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${w.color}`} />
                    <div className="p-5 sm:p-6">
                      <div className="flex items-center gap-2 mb-4">
                        <div className={`p-2 rounded-lg bg-gradient-to-br ${w.color}`}>
                          <Calendar className="h-4 w-4 text-white" />
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-white">{w.week}</h3>
                      </div>
                      <ul className="space-y-2.5">
                        {w.items.map((it, j) => (
                          <li key={j} className="flex gap-2.5 text-sm text-white/75 leading-relaxed">
                            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{it}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
            <p className="text-center text-xs text-white/50 mt-6 max-w-xl mx-auto">
              Four weeks. Twelve actions. No motivational filler — just the work that compounds.
            </p>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};
