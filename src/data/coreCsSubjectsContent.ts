import type { TopicContent } from "./courseContent";

export const coreCsSubjectsContent: TopicContent = {
  overview:
    "Rapid-prep companion for GATE CSE, PSU & university exams. Covers all core CS subjects — Operating Systems, DBMS, Computer Networks, TOC, COA, Compiler Design, Discrete Math & Engineering Math — with formulas, worked examples and tricks for solving MCQs/NAT questions fast.",
  sections: [
    {
      title: "🧠 Operating Systems — Scheduling & Synchronization",
      content:
        "OS questions in GATE are heavy on CPU scheduling (FCFS, SJF, SRTF, Round Robin, Priority), synchronization (semaphores, monitors), deadlocks (Banker's algorithm), and memory management (paging, segmentation, virtual memory).\n\nKey formulas:\n• Avg Waiting Time (WT) = Σ(WT of all processes) / n\n• Avg Turnaround Time (TAT) = Σ(CT − AT) / n   where CT = Completion time, AT = Arrival time\n• Response Time = First CPU time − Arrival time\n• CPU Utilization = (Busy time / Total time) × 100%\n• Throughput = Processes completed / Total time\n\nDeadlock: Safe state ↔ ∃ safe sequence. Banker's needs Allocation, Max, Available, Need = Max − Allocation.\n\nPaging:\n• Physical Address = Frame No × Frame Size + Offset\n• Page Table Size = Number of pages × Page table entry size\n• Effective Access Time (EAT) = h × (TLB + MM) + (1 − h) × (TLB + 2·MM)   for single-level\n• With page fault: EAT = (1 − p) × MA + p × Page-fault time",
      codeExample:
        "// Round Robin example, Quantum = 2\n// P1(AT=0,BT=5), P2(AT=1,BT=3), P3(AT=2,BT=8)\n// Gantt: |P1|P2|P3|P1|P2|P3|P1|P3|P3|P3|\n//        0  2  4  6  8  9  11 12 14 16\n// CT: P1=12, P2=9, P3=16\n// TAT = CT − AT  ⇒  12, 8, 14   avg = 11.33\n// WT  = TAT − BT ⇒   7, 5,  6   avg = 6.00",
      keyPoints: [
        "SJF gives min avg WT but needs burst-time knowledge — non-preemptive ⇒ SJF, preemptive ⇒ SRTF",
        "Necessary deadlock conditions: Mutual exclusion, Hold-and-wait, No preemption, Circular wait",
        "Producer–Consumer: 3 semaphores → mutex(1), empty(N), full(0)",
        "TLB hit ratio improvement reduces EAT linearly — memorize the formula",
        "Working-set model reduces thrashing; Belady's anomaly occurs in FIFO replacement only",
      ],
    },
    {
      title: "🗄️ DBMS — Normalization, Transactions & SQL",
      content:
        "Focus areas: ER → Relational mapping, functional dependencies, normalization (1NF→BCNF→4NF), indexing (B/B+ trees), transactions (ACID, schedules, serializability), concurrency control (2PL, timestamp ordering), and SQL/relational algebra.\n\nKey rules & formulas:\n• Armstrong's axioms: Reflexivity, Augmentation, Transitivity (+ Union, Decomposition, Pseudo-transitivity)\n• Candidate Key: minimal super-key whose closure = all attributes\n• 2NF: no partial dependency on candidate key | 3NF: no transitive dependency | BCNF: every determinant is a super-key\n• Lossless decomposition: R1∩R2 → R1 or R1∩R2 → R2 must hold\n• Dependency preservation: F+ = (F1 ∪ F2…)+\n• B+ Tree order m ⇒ internal node has ⌈m/2⌉..m children, leaf has ⌈(m−1)/2⌉..(m−1) keys\n• Disk blocks needed = ⌈n / blocking factor⌉; blocking factor = ⌊block size / record size⌋\n\nSerializability: Conflict-serializable ⇔ precedence graph is acyclic. View-serializable is a superset.\n\n2PL guarantees conflict-serializability; Strict 2PL avoids cascading rollback.",
      codeExample:
        "-- Find candidate keys quickly:\n-- R(A,B,C,D,E), F = {AB→C, C→D, D→E}\n-- Compute (AB)+ = {A,B,C,D,E} ⇒ AB is candidate key\n-- Check no single attr closure = R ⇒ AB is the only CK\n\n-- Highest normal form check\n-- 1NF ✓ (atomic)\n-- 2NF ✓ (no partial dep since CK is composite AB and C depends on full AB)\n-- 3NF ✗  (C→D is transitive: AB→C→D) ⇒ R is in 2NF\n\n-- SQL: nth highest salary\nSELECT DISTINCT salary FROM emp e1\nWHERE N-1 = (SELECT COUNT(DISTINCT salary) FROM emp e2 WHERE e2.salary > e1.salary);",
      keyPoints: [
        "Closure of attribute set → fastest way to test CK / NF",
        "3NF ⊂ BCNF; every BCNF relation is in 3NF but not vice versa",
        "Index: Dense (entry per record) vs Sparse (entry per block). Primary = sparse on ordered file",
        "Number of levels in B+ tree ≈ ⌈log⌈m/2⌉(N)⌉",
        "Two transactions conflict on (R,W), (W,R), (W,W) — never (R,R)",
      ],
    },
    {
      title: "🌐 Computer Networks — Layers, Addressing & Throughput",
      content:
        "GATE favours: OSI vs TCP/IP, framing & error detection (CRC, Hamming), MAC protocols (CSMA/CD, CSMA/CA), IPv4 addressing & subnetting, routing (DV, LS, Dijkstra), TCP (congestion control, sliding window) and application protocols.\n\nThroughput & delay formulas:\n• Bandwidth–Delay Product = B × RTT (bits in flight)\n• Efficiency of Stop-and-Wait = 1 / (1 + 2a)   where a = Tp / Tt\n• Efficiency of GBN/SR = N / (1 + 2a)  if N < 1+2a else 1\n• Throughput = Window size / RTT\n• Useful window (TCP): min(rwnd, cwnd)\n• Hamming code: 2^r ≥ m + r + 1 (r = parity bits, m = data bits)\n\nIPv4 subnetting:\n• Hosts per subnet = 2^(32−prefix) − 2\n• Subnets from /n borrowing k bits = 2^k\n• Block size = 256 − last non-zero octet of mask\n\nTCP congestion control phases: Slow Start (cwnd doubles each RTT) → Congestion Avoidance (linear +1 MSS/RTT) → Fast Recovery (3 dup-ACKs, cwnd = ssthresh + 3).",
      codeExample:
        "// CRC example: data=1101011011, generator=10011\n// Append 4 zeros (gen has 5 bits ⇒ r=4): 11010110110000\n// XOR-divide by 10011 ⇒ remainder = 1110\n// Transmitted frame = 1101011011 1110\n\n// Subnetting: 192.168.10.0/24 → 4 equal subnets ⇒ borrow 2 bits ⇒ /26\n// Block size = 64\n// Subnets: .0/26, .64/26, .128/26, .192/26\n// Usable hosts each = 2^6 − 2 = 62",
      keyPoints: [
        "OSI 7 layers ↔ TCP/IP 4; know PDU names (segment, packet, frame, bit)",
        "Distance Vector — count-to-infinity problem; solved by split horizon + poison reverse",
        "Dijkstra: O((V+E) log V) with min-heap — used by OSPF",
        "TCP flags: SYN, ACK, FIN, RST, PSH, URG; 3-way handshake & 4-way teardown",
        "DNS uses UDP for queries (<512B), TCP for zone transfers",
      ],
    },
    {
      title: "🔬 Theory of Computation — Automata, Grammars & Computability",
      content:
        "Core topics: regular languages (DFA/NFA/regex), context-free languages (CFG/PDA), context-sensitive & recursive/recursively-enumerable, Turing machines, decidability and reducibility, pumping lemmas, closure properties.\n\nLanguage hierarchy (Chomsky):\nType 3 (Regular) ⊂ Type 2 (CFL) ⊂ Type 1 (CSL) ⊂ Type 0 (REL)\n\nClosure cheat-sheet:\n• Regular: closed under ∪, ∩, complement, concat, *, reversal, homomorphism\n• CFL: closed under ∪, concat, *, reversal — NOT under ∩ or complement\n• Recursive: closed under ∪, ∩, complement, concat\n• RE: closed under ∪, ∩, concat, * — NOT under complement\n\nPumping lemma (Regular): ∃p, ∀w∈L with |w|≥p, w=xyz, |xy|≤p, |y|≥1, ∀i≥0 xy^iz ∈ L.\nFor CFL: w=uvxyz, |vxy|≤p, |vy|≥1, uv^ixy^iz ∈ L.\n\nDecidability snapshot:\n• Decidable: A_DFA, E_DFA, EQ_DFA, A_CFG, E_CFG\n• Undecidable: EQ_CFG, A_TM (Halting), E_TM, EQ_TM, Post Correspondence Problem, Rice's theorem (non-trivial property of RE languages)",
      codeExample:
        "// DFA for {w ∈ {0,1}* | w has even number of 0s}\n// States: q0 (even), q1 (odd)   Start = q0, Final = {q0}\n// δ(q0,0)=q1  δ(q0,1)=q0\n// δ(q1,0)=q0  δ(q1,1)=q1\n\n// Min DFA states for L = {w | w ends with 01} → 3 states\n// Min NFA states                              → 3 states (no savings here)\n\n// Show L = {a^n b^n c^n} is not CFL using pumping lemma:\n// Pick w = a^p b^p c^p. Any vy with |vxy|≤p can touch at most 2 symbols ⇒\n// pumping breaks equal counts ⇒ contradiction.",
      keyPoints: [
        "NFA ≡ DFA in power; DFA can have up to 2^n states for n-state NFA",
        "Regex = Regular = DFA = NFA = ε-NFA (all equivalent)",
        "Ambiguous grammar ≠ ambiguous language; some CFLs are inherently ambiguous",
        "DPDA < NPDA in power (e.g. palindromes ww^R need NPDA)",
        "Rice's theorem: every non-trivial semantic property of RE languages is undecidable",
      ],
    },
    {
      title: "💻 Computer Organisation & Architecture",
      content:
        "Coverage: number systems, IEEE-754, addressing modes, instruction pipelining, hazards, cache memory, virtual memory, I/O (DMA, interrupts), performance equations.\n\nPerformance formulas:\n• CPU Time = Instruction Count × CPI × Clock Cycle Time\n• Speedup (Amdahl) = 1 / ((1 − f) + f/s)\n• Pipeline Speedup = n·k / (k + n − 1)   for n instructions, k-stage pipeline (ideal)\n• Throughput = 1 / Cycle Time (after pipeline fill)\n\nCache:\n• Block offset = log2(block size)\n• Index bits = log2(number of sets)\n• Tag bits = Address bits − Index − Offset\n• Average Memory Access Time (AMAT) = Hit Time + Miss Rate × Miss Penalty\n• Multi-level: AMAT = HitL1 + MissL1 × (HitL2 + MissL2 × MemTime)\n\nIEEE-754 single precision: 1 sign | 8 exponent (bias 127) | 23 mantissa\nValue = (−1)^s × 1.M × 2^(E−127)\n\nHazards: Structural (resource), Data (RAW/WAR/WAW — RAW only in in-order), Control (branch). Mitigations: forwarding, stalls, branch prediction, delayed branch.",
      codeExample:
        "// 32-bit address, 16 KB direct-mapped cache, 32-byte block\n// Offset = log2(32) = 5 bits\n// #blocks = 16 KB / 32 B = 512 ⇒ Index = log2(512) = 9 bits\n// Tag = 32 − 9 − 5 = 18 bits\n// Tag-array size = 512 × 18 = 9216 bits = 1152 B (excluding valid/dirty)\n\n// AMAT with L1 hit=1, miss rate=5%, L2 hit=10, miss rate=2%, mem=100\n// AMAT = 1 + 0.05 × (10 + 0.02 × 100) = 1 + 0.05 × 12 = 1.6 cycles",
      keyPoints: [
        "Booth's algorithm reduces multiplier additions for signed numbers",
        "Direct-mapped: 1 way; Fully-associative: 1 set; Set-associative: k-way",
        "Write policies: Write-through + (no-)write-allocate, Write-back + write-allocate",
        "DMA cycle stealing vs burst mode; interrupt-driven I/O has lower CPU overhead than polling",
        "Branch prediction accuracy directly bounds pipeline efficiency",
      ],
    },
    {
      title: "⚙️ Compiler Design — Phases, Parsing & Code Gen",
      content:
        "Phases: Lexical → Syntax → Semantic → Intermediate code → Optimisation → Target code. Symbol table & error handler span all phases.\n\nParsing:\n• Top-down: Recursive descent, LL(1) — needs FIRST/FOLLOW, no left recursion, no ambiguity\n• Bottom-up: LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1)\n• Conflicts: shift-reduce, reduce-reduce\n\nKey rules:\n• FIRST(α): set of terminals that begin strings derived from α (include ε if α ⇒* ε)\n• FOLLOW(A): terminals that can appear immediately right of A in some sentential form (add $ for start)\n• Grammar is LL(1) iff for every production A→α|β:\n   – FIRST(α) ∩ FIRST(β) = ∅\n   – If ε ∈ FIRST(α) then FIRST(β) ∩ FOLLOW(A) = ∅\n\nIntermediate representations: Three-address code, Quadruples, Triples, Indirect triples, SSA.\n\nOptimisations: constant folding, common sub-expression elimination, dead-code elimination, loop-invariant code motion, strength reduction, peephole.\n\nRegister allocation: graph colouring on interference graph (NP-hard, heuristics used).",
      codeExample:
        "// Eliminate left recursion: A → A α | β   ⇒   A → β A'   A' → α A' | ε\n// Example: E → E + T | T   becomes\n//   E  → T E'\n//   E' → + T E' | ε\n\n// Left factoring: A → α β1 | α β2   ⇒   A → α A'   A' → β1 | β2\n\n// Three-address code for: a = b * −c + b * −c\n// t1 = −c\n// t2 = b * t1\n// t3 = −c\n// t4 = b * t3\n// t5 = t2 + t4\n// a  = t5\n// CSE collapses t3,t4 ⇒ reuse t1,t2",
      keyPoints: [
        "Lexical analyzer = regex/DFA based; cannot detect semantic errors",
        "LALR(1) used by YACC/Bison — fewer states than CLR(1), almost same power",
        "Inherited vs Synthesised attributes — L-attributed grammars work with LL parsers",
        "Activation record: parameters, return value, control link, access link, locals, temporaries",
        "Dynamic vs static scope; closures need access links / displays",
      ],
    },
    {
      title: "➗ Discrete Mathematics & Combinatorics",
      content:
        "Sets, relations, functions, propositional & predicate logic, proofs (induction, contradiction), counting (PIE, pigeonhole), recurrence relations, graph theory.\n\nFormulas you must know:\n• Permutation: P(n,r) = n! / (n−r)!\n• Combination: C(n,r) = n! / (r!(n−r)!)\n• Binomial: (x+y)^n = Σ C(n,k) x^(n−k) y^k\n• PIE: |A∪B∪C| = |A|+|B|+|C| − |A∩B| − |A∩C| − |B∩C| + |A∩B∩C|\n• Pigeonhole: ⌈n/k⌉ items in some hole when n items in k holes\n• Stars & bars (non-neg integer solns of x1+…+xk = n) = C(n+k−1, k−1)\n\nRelations on a set of n elements:\n• Total = 2^(n²)   Reflexive = 2^(n²−n)   Symmetric = 2^(n(n+1)/2)\n• Equivalence relations on n-set = Bell(n)\n\nGraph theory:\n• Σ deg(v) = 2|E|\n• Tree: |E| = |V| − 1, connected, acyclic\n• Complete graph Kn: edges = n(n−1)/2\n• Bipartite ⇔ no odd cycle\n• Planar (Euler): V − E + F = 2; E ≤ 3V − 6\n• Chromatic number ≤ Δ + 1 (Brooks); = 2 ⇔ bipartite\n\nRecurrences (Master theorem): T(n) = aT(n/b) + f(n)\n• If f(n) = O(n^(log_b a − ε)) ⇒ T(n) = Θ(n^log_b a)\n• If f(n) = Θ(n^log_b a) ⇒ T(n) = Θ(n^log_b a · log n)\n• If f(n) = Ω(n^(log_b a + ε)) and regularity ⇒ T(n) = Θ(f(n))",
      codeExample:
        "// Count surjections from |A|=n to |B|=k (Stirling × k!):\n// #surjections = Σ_{i=0..k} (−1)^i C(k,i) (k−i)^n\n\n// Solve T(n) = 2T(n/2) + n  → a=2, b=2 ⇒ log_b a = 1, f(n)=n=Θ(n^1)\n// Case 2 ⇒ T(n) = Θ(n log n)   (Merge sort)\n\n// Solve T(n) = 3T(n/4) + n log n → log_4 3 ≈ 0.79, f=n log n grows faster\n// Case 3 with regularity ⇒ T(n) = Θ(n log n)",
      keyPoints: [
        "Logical equivalences: De Morgan, distributive, contrapositive (p→q ≡ ¬q→¬p)",
        "Functions: injective + surjective ⇒ bijective; |A|=|B| finite ⇒ inj ⇔ surj",
        "Lattice: poset where every pair has LUB & GLB; Boolean algebra = complemented distributive lattice",
        "Spanning tree count of Kn (Cayley) = n^(n−2)",
        "Number of binary trees with n nodes = Catalan Cn = C(2n,n)/(n+1)",
      ],
    },
    {
      title: "📐 Engineering Mathematics for GATE",
      content:
        "Topics: Linear algebra (matrices, eigenvalues), Calculus (limits, continuity, partials, multiple integrals), Probability & Statistics, Numerical methods.\n\nLinear algebra:\n• Rank = number of linearly independent rows/cols\n• det(A) for 2×2 = ad − bc\n• Eigenvalues: solve det(A − λI) = 0; Σλ = trace(A), Πλ = det(A)\n• A is invertible ⇔ det(A) ≠ 0 ⇔ rank = n ⇔ 0 is not eigenvalue\n• Symmetric matrix: real eigenvalues, orthogonal eigenvectors\n\nProbability:\n• P(A∪B) = P(A) + P(B) − P(A∩B)\n• Bayes: P(A|B) = P(B|A)P(A) / P(B)\n• E[X] = Σ x·P(x);  Var(X) = E[X²] − E[X]²\n• Binomial: μ = np, σ² = np(1−p)\n• Poisson: μ = σ² = λ\n• Normal N(μ,σ²): standardise Z = (X − μ)/σ\n\nCalculus:\n• L'Hôpital: lim f/g = lim f'/g' when 0/0 or ∞/∞\n• Taylor: f(x) = Σ f^(n)(a)·(x−a)^n / n!\n• ∫ x^n dx = x^(n+1)/(n+1) + C (n≠−1);  ∫ e^x dx = e^x;  ∫ 1/x dx = ln|x|\n\nNumerical methods:\n• Newton–Raphson: x_{n+1} = x_n − f(x_n)/f'(x_n);  quadratic convergence near simple root\n• Bisection: linear convergence; error halves each step\n• Trapezoidal rule: ∫_a^b f dx ≈ (h/2)[f0 + 2(f1+…+f_{n−1}) + f_n]\n• Simpson 1/3: ≈ (h/3)[f0 + 4(odd) + 2(even) + f_n], n even",
      codeExample:
        "// Eigenvalues of A = [[4,1],[2,3]]\n// det(A − λI) = (4−λ)(3−λ) − 2 = λ² − 7λ + 10 = 0\n// ⇒ λ = 5, 2.  trace=7 ✓, det=10 ✓\n\n// Bayes example: disease prevalence 1%, test sensitivity 99%, specificity 95%.\n// P(D|+) = (0.99 × 0.01) / (0.99 × 0.01 + 0.05 × 0.99)\n//        = 0.0099 / 0.0594 ≈ 16.7%\n\n// Newton–Raphson for √2: f(x)=x²−2, x0=1.5\n// x1 = 1.5 − (0.25)/3 = 1.4167\n// x2 = 1.4167 − 0.00694/2.833 ≈ 1.4142  ✓",
      keyPoints: [
        "Cayley–Hamilton: every square matrix satisfies its own characteristic equation",
        "Rank-Nullity: rank(A) + nullity(A) = n (cols of A)",
        "CLT: sum of i.i.d. random variables → Normal as n → ∞",
        "Conditional expectation: E[X] = E[E[X|Y]] (tower property)",
        "Newton–Raphson fails near horizontal tangents (f'(x) = 0)",
      ],
    },
    {
      title: "🎯 GATE Strategy — 30-Day Rapid Plan",
      content:
        "A condensed 30-day plan combining theory revision + previous-year-question (PYQ) practice. Aim for 1 subject every 3–4 days, then full mocks.\n\nWeek 1 — High-weightage core:\n• Day 1–3: Discrete Math + Engineering Math (≈15 marks)\n• Day 4–6: Algorithms + Data Structures (≈10 marks)\n• Day 7: Mock Test 1 + analysis\n\nWeek 2 — Systems block:\n• Day 8–10: Operating Systems\n• Day 11–13: DBMS\n• Day 14: Mock Test 2 + revise weak topics\n\nWeek 3 — Theory + low-level:\n• Day 15–17: Computer Networks\n• Day 18–19: Theory of Computation\n• Day 20–22: COA + Digital Logic\n• Day 23: Mock Test 3\n\nWeek 4 — Compiler + General Aptitude + Final Push:\n• Day 24–25: Compiler Design\n• Day 26: General Aptitude (verbal + quant) — 15 marks free if practised\n• Day 27–28: PYQs from last 10 years (subject-wise)\n• Day 29: Full-length Mock Test\n• Day 30: Light revision, formula sheet, sleep early\n\nDaily template (4–6 hrs):\n1. 1 hr concept revision (notes/formula sheet)\n2. 2 hr PYQ solving on that subject\n3. 1 hr error log review + spaced-repetition flashcards\n4. (Optional) 1 mock section every 3 days\n\nPSU tip: Most PSUs (IOCL, BHEL, NTPC, ONGC, GAIL) recruit through GATE score — same prep, just check cut-offs and discipline rules.",
      keyPoints: [
        "Always attempt General Aptitude first in the exam — 15 easy marks in <20 min",
        "NAT questions have no negative marking — attempt all",
        "Mark-to-time ratio: 1-mark MCQ ≤ 1 min; 2-mark MCQ ≤ 2.5 min; 2-mark NAT ≤ 3 min",
        "Maintain a single-page formula sheet per subject; revise daily in last week",
        "Solve at least last 10 years of GATE CSE PYQs subject-wise — repetition is high",
      ],
    },
  ],
};
