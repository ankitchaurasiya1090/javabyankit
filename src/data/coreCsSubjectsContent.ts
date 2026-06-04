import type { TopicContent } from "./courseContent";

export const coreCsSubjectsContent: TopicContent = {
  overview:
    "Complete GATE CSE & PSU rapid-prep companion. Every core subject is broken down topic-by-topic with definitions, derivations, every important formula, worked numerical problems (with full step-by-step solutions), shortcuts to crack MCQ/NAT questions in <2 minutes, and high-yield revision points. Covers Operating Systems, DBMS, Computer Networks, Theory of Computation, Computer Organisation & Architecture, Compiler Design, Digital Logic, Algorithms, Discrete Mathematics, Engineering Mathematics, Probability & Statistics, and a 30-day strategy.",
  sections: [
    // ========================= OS =========================
    {
      title: "🧠 OS-1 · Process & CPU Scheduling (FCFS, SJF, SRTF, RR, Priority)",
      content:
        "A process moves through states: New → Ready → Running → Waiting → Terminated. The short-term scheduler picks one ready process for the CPU. Metrics every GATE question asks about:\n\n• Arrival Time (AT) — when process enters ready queue\n• Burst Time (BT) — CPU time required\n• Completion Time (CT) — when process finishes\n• Turnaround Time (TAT) = CT − AT\n• Waiting Time (WT) = TAT − BT\n• Response Time (RT) = First CPU allocation − AT\n\nFormulas:\n• Avg WT = ΣWT / n      • Avg TAT = ΣTAT / n\n• CPU Utilisation % = (Busy / Total) × 100\n• Throughput = #processes completed / total time\n\nAlgorithm quick-recap:\n• FCFS — non-preemptive, convoy effect, simplest\n• SJF — non-preemptive, optimal avg WT if all arrive at t=0\n• SRTF — preemptive SJF, optimal overall avg WT\n• Round Robin — preemptive, time quantum q; large q ⇒ FCFS, small q ⇒ heavy context switch\n• Priority — preemptive/non-preemptive; starvation solved by aging\n• Multilevel Queue / MLFQ — multiple ready queues with feedback\n\nNumerical 1 (SJF non-preemptive):\nProcesses: P1(AT=0,BT=7), P2(AT=2,BT=4), P3(AT=4,BT=1), P4(AT=5,BT=4)\nExecution order: P1 (0-7) → P3 (7-8) → P2 (8-12) → P4 (12-16)\nCT: 7, 12, 8, 16     TAT: 7, 10, 4, 11 (avg = 8.0)     WT: 0, 6, 3, 7 (avg = 4.0)\n\nNumerical 2 (Round Robin, q = 2):\nP1(0,5) P2(1,3) P3(2,8)  →  Gantt: P1 P2 P3 P1 P2 P3 P1 P3 P3 P3\nCT: P1=12, P2=9, P3=16; TAT avg = (12+8+14)/3 = 11.33; WT avg = (7+5+6)/3 = 6.0",
      codeExample:
        "// SRTF (preemptive SJF) example\n// P1(0,8) P2(1,4) P3(2,9) P4(3,5)\n// Timeline: P1(0-1) | P2(1-5) | P4(5-10) | P1(10-17) | P3(17-26)\n// CT  : P1=17, P2=5,  P3=26, P4=10\n// TAT : 17,    4,    24,    7    → avg = 13.0\n// WT  : 9,     0,    15,    2    → avg = 6.5",
      keyPoints: [
        "SRTF gives minimum average WT over any algorithm (needs burst-time knowledge)",
        "RR fairness: every process waits at most (n−1)·q before next slice",
        "Context-switch overhead ignored unless question states it explicitly",
        "Priority-based starvation solved by aging: priority ← priority + age_factor over time",
        "MLFQ uses feedback: I/O-bound stays in high-priority queue, CPU-bound demotes",
      ],
    },
    {
      title: "🔒 OS-2 · Process Synchronization & Semaphores",
      content:
        "Race condition: outcome depends on interleaving of threads on shared data. The critical section (CS) must satisfy:\n1. Mutual Exclusion  2. Progress  3. Bounded Waiting.\n\nSoftware solutions: Peterson's (2-process), Bakery (n-process). Hardware: TestAndSet, Swap, Compare-and-Swap (CAS).\n\nSemaphore = integer S with atomic wait(S) {while S≤0; S--} and signal(S) {S++}.\n• Counting semaphore: any non-negative integer\n• Binary semaphore / mutex: 0 or 1\n\nClassic problems:\n\n1) Producer–Consumer (bounded buffer of size N)\n   semaphore mutex=1, empty=N, full=0;\n   Producer: wait(empty); wait(mutex); add item; signal(mutex); signal(full);\n   Consumer: wait(full);  wait(mutex); remove item; signal(mutex); signal(empty);\n\n2) Readers–Writers (reader-priority)\n   mutex=1, wrt=1, readcount=0;\n   Reader: wait(mutex); readcount++; if(readcount==1) wait(wrt); signal(mutex); … signal(mutex); readcount--; if(readcount==0) signal(wrt);\n   Writer: wait(wrt); … signal(wrt);\n\n3) Dining Philosophers — n forks shared; deadlock if all pick left fork together. Solutions: pick lower-numbered fork first, allow at most n−1 to sit, asymmetric solution.\n\nNumerical: Buffer size = 5. Initially full=0, empty=5, mutex=1. After 3 produces and 1 consume: empty=3, full=2, mutex=1.",
      codeExample:
        "// Peterson's algorithm (2 processes)\nboolean flag[2] = {false,false}; int turn;\n// Process i:\nflag[i] = true;\nturn   = j;\nwhile (flag[j] && turn == j) ; // busy-wait\n// CRITICAL SECTION\nflag[i] = false;\n\n// CAS-based lock\nwhile (compareAndSwap(lock, 0, 1) != 0); // acquire\n// CS\nlock = 0; // release",
      keyPoints: [
        "Binary semaphore ≠ mutex: mutex has ownership (only locker can unlock)",
        "Signal lost / spurious wake-up handled by while-loop predicates, not if",
        "Strict alternation (turn variable alone) fails the progress requirement",
        "Monitors auto-handle mutex; conditions use wait()/signal() with Hoare or Mesa semantics",
        "Deadlock-free ≠ starvation-free: bounded waiting must be guaranteed separately",
      ],
    },
    {
      title: "🪤 OS-3 · Deadlock — Detection, Avoidance & Banker's Algorithm",
      content:
        "Four necessary conditions (Coffman): Mutual Exclusion, Hold-and-Wait, No Preemption, Circular Wait.\n\nHandling strategies:\n• Prevention — violate one of the four conditions\n• Avoidance — only grant requests leading to a safe state (Banker's)\n• Detection + Recovery — allow deadlock, then resolve\n• Ignore (ostrich) — UNIX/Windows for rare cases\n\nResource Allocation Graph (single instance): cycle ⇒ deadlock. Multi-instance: cycle ⇒ possibility, not certainty.\n\nBanker's Algorithm matrices:\n• Allocation[n][m] — already allocated\n• Max[n][m] — maximum claim\n• Need = Max − Allocation\n• Available[m] — free instances\n\nSafety test: find Pi with Need_i ≤ Available; pretend Pi finishes, release its Allocation, repeat. If all finish ⇒ safe sequence exists.\n\nNumerical (5 processes, 3 resources A,B,C; Total = 10,5,7):\n      Alloc       Max       Need\nP0    0 1 0       7 5 3     7 4 3\nP1    2 0 0       3 2 2     1 2 2\nP2    3 0 2       9 0 2     6 0 0\nP3    2 1 1       2 2 2     0 1 1\nP4    0 0 2       4 3 3     4 3 1\n\nAllocated total = 7 2 5  ⇒ Available = 10−7, 5−2, 7−5 = 3 3 2.\nCheck P1: Need(1,2,2) ≤ Avail(3,3,2) ✓ ⇒ Avail=5,3,2\nThen P3 ✓ ⇒ Avail=7,4,3; P0 ✓ ⇒ 7,5,3; P2 ✓ ⇒ 10,5,5; P4 ✓.\nSafe sequence: ⟨P1, P3, P0, P2, P4⟩.",
      codeExample:
        "// Pseudocode — Banker's safety check\nWork = Available;\nFinish[i] = false for all i;\ndo {\n  found = false;\n  for each i with !Finish[i] and Need[i] <= Work:\n    Work = Work + Allocation[i];\n    Finish[i] = true;\n    found = true;\n} while(found);\nreturn all Finish[i] == true; // safe state?",
      keyPoints: [
        "If a request leaves the system in an unsafe state, REJECT it (don't deadlock yet — just deny)",
        "Single-instance per resource ⇒ wait-for graph; cycle ⇔ deadlock",
        "Prevention by ordering resources eliminates circular wait (resource hierarchy)",
        "Recovery: kill process, rollback to checkpoint, or preempt resources",
        "Banker's runtime = O(m·n²) per request",
      ],
    },
    {
      title: "🧮 OS-4 · Memory Management — Paging, Segmentation, Virtual Memory",
      content:
        "Logical → Physical address translation through MMU.\n\nPaging: divide logical address into Page Number (p) + Offset (d). Physical: Frame Number (f) + Offset (d).\n• Page size = 2^d bytes; Offset bits = d; Page-number bits = (address bits − d)\n• #pages = 2^p; #frames = Physical memory / page size\n• Page table entry (PTE) size = ⌈log2(#frames)⌉ + control bits, then rounded to bytes\n• Page table size = #pages × PTE size\n• Multi-level paging: split p into p1,p2,… to shrink each table to one frame\n\nEffective Access Time (EAT):\n• Single-level no TLB: EAT = 2·MA (one for PTE, one for data)\n• With TLB: EAT = h·(TLB+MA) + (1−h)·(TLB+2·MA)   where h = hit ratio\n• With page fault probability p: EAT = (1−p)·MA + p·page_fault_time\n\nPage-replacement algorithms (count faults on reference string):\n• FIFO — suffers Belady's anomaly\n• Optimal (OPT/MIN) — lowest possible faults; replace page used farthest in future\n• LRU — replaces least recently used; needs counter or stack\n• Clock (Second-chance) — practical LRU approximation\n• LFU / MFU — frequency-based\n\nNumerical (EAT):\nTLB access = 20 ns, MM access = 100 ns, hit ratio = 80%.\nEAT = 0.8·(20+100) + 0.2·(20+2·100) = 96 + 44 = 140 ns.\n\nNumerical (page faults):\nReference: 7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1 ; 3 frames\nFIFO faults = 15;  LRU faults = 12;  OPT faults = 9.\n\nSegmentation: variable-size segments (code, data, stack). Each segment has base + limit. External fragmentation possible; solved by compaction or paged segmentation.",
      codeExample:
        "// 32-bit virtual address, 4 KB page, 1 GB physical RAM\n// Offset bits = log2(4096) = 12; Page-number bits = 32 − 12 = 20  ⇒ 2^20 pages\n// #frames = 1 GB / 4 KB = 2^18 ⇒ frame# = 18 bits\n// Assume PTE = 18 bits + 4 control bits = 22 bits → 4 bytes\n// Single-level page table size = 2^20 × 4 B = 4 MB per process (too big!)\n// Two-level: outer table 2^10 × 4 B = 4 KB; inner tables on demand",
      keyPoints: [
        "Belady's anomaly: more frames can increase FIFO faults (NOT in stack algorithms like LRU/OPT)",
        "Working set W(t,Δ) = pages referenced in last Δ accesses; controls thrashing",
        "Demand paging brings page only on fault; lazy loading reduces startup",
        "Inverted page table has one entry per FRAME (not per page) — saves memory in 64-bit systems",
        "Thrashing happens when degree of multiprogramming > sum of working sets",
      ],
    },
    {
      title: "💽 OS-5 · File Systems & Disk Scheduling",
      content:
        "Disk access time = Seek + Rotational latency + Transfer time.\n• Avg rotational latency = (60 / RPM) / 2 seconds\n• Transfer time = bytes / (track size × RPM/60)\n\nDisk scheduling algorithms (head at H, queue = list of cylinders):\n• FCFS — fair but high seek\n• SSTF — Shortest Seek Time First; starvation possible\n• SCAN (elevator) — move toward one end servicing requests, then reverse\n• C-SCAN — only services in one direction, jumps back to 0 without servicing\n• LOOK / C-LOOK — like SCAN/C-SCAN but reverses at last request, not disk end\n\nNumerical (SSTF):\nHead at 53; queue = 98,183,37,122,14,124,65,67.\nOrder: 53→65→67→37→14→98→122→124→183  Total seek = 12+2+30+23+84+24+2+59 = 236.\n\nFile allocation:\n• Contiguous — fast sequential, external fragmentation\n• Linked — no fragmentation, slow random\n• Indexed — index block holds pointers (Unix inode)\n\nUnix inode: 12 direct + 1 single-indirect + 1 double-indirect + 1 triple-indirect.\nWith block size B and pointer size P:\nMax file size = (12 + B/P + (B/P)² + (B/P)³) · B.\nB=4KB, P=4B ⇒ B/P=1024 ⇒ Max ≈ 1024³·4KB ≈ 4 TB.",
      keyPoints: [
        "RAID 0 = striping (speed), RAID 1 = mirroring (redundancy), RAID 5 = striping+parity",
        "Journaling FS (ext4, NTFS) recovers via log; reduces fsck time",
        "Directory implementation: linear list (simple), hash table (fast lookup)",
        "Free-space mgmt: bit vector (1 bit/block), linked list, grouping, counting",
        "File system buffer cache reduces disk I/O — write-back vs write-through matters",
      ],
    },
    // ========================= DBMS =========================
    {
      title: "🗄️ DBMS-1 · ER Model & Relational Algebra",
      content:
        "Entity = real-world object; Attribute = property; Relationship = association.\nMapping cardinalities: 1:1, 1:N, M:N. Participation: total (double line) or partial.\n\nER → Relational rules:\n• Strong entity → table with PK = its key\n• Weak entity → table with PK = (owner PK ∪ discriminator)\n• 1:1 → merge into either side\n• 1:N → add FK on N-side\n• M:N → separate relationship table with both PKs\n• Multi-valued attribute → separate table\n\nRelational Algebra operators:\n• σ (select), π (project), × (Cartesian), ⨝ (join), ⋈θ (theta-join), ÷ (division), ∪, ∩, −, ρ (rename)\n\nSQL ↔ RA:\nSELECT A,B FROM R WHERE C=5  ⇔  π_{A,B}(σ_{C=5}(R))\n\nDivision example: 'students who took ALL courses' = Took ÷ Course.\n\nTuple Relational Calculus: { t | P(t) }; Domain Calculus: { ⟨x,y⟩ | P(x,y) }. Safety: result must be finite.",
      codeExample:
        "-- Find names of employees earning > avg salary of their department\nSELECT e.name\nFROM emp e\nWHERE e.salary > (\n  SELECT AVG(salary) FROM emp WHERE dept_id = e.dept_id\n);\n\n-- Relational algebra form:\n-- π_name(σ_salary > AVG_dept(emp))",
      keyPoints: [
        "Natural join eliminates duplicate columns; equi-join keeps both",
        "Outer joins: LEFT/RIGHT/FULL preserve unmatched rows with NULLs",
        "Division: R(A,B) ÷ S(B) gives all A such that ⟨A,b⟩ ∈ R for every b ∈ S",
        "GROUP BY columns must include every non-aggregated SELECT column",
        "EXISTS short-circuits; IN materialises subquery → EXISTS often faster",
      ],
    },
    {
      title: "📐 DBMS-2 · Functional Dependencies & Normalization (1NF→BCNF→4NF→5NF)",
      content:
        "FD X→Y means X functionally determines Y. Armstrong's axioms: Reflexivity, Augmentation, Transitivity (+ Union, Decomposition, Pseudo-transitivity).\n\nClosure X⁺: keep adding RHS of FDs whose LHS ⊆ current set.\nCandidate Key: minimal X with X⁺ = all attributes.\nSuper Key: any X with X⁺ = all attributes.\nPrime attribute: appears in some CK.\n\nNormal forms:\n• 1NF — atomic values\n• 2NF — 1NF + no partial dependency (non-prime fully depends on every CK)\n• 3NF — 2NF + for every X→A either X is super key OR A is prime\n• BCNF — for every non-trivial X→Y, X must be super key\n• 4NF — BCNF + no multi-valued dependency (X↠Y)\n• 5NF — 4NF + no join dependency\n\nLossless join: decomposition R into R1,R2 lossless iff R1∩R2 → R1 or R1∩R2 → R2.\nDependency preserving: (F1 ∪ F2 ∪ …)⁺ = F⁺.\n\nNumerical 1:\nR(A,B,C,D,E), F = {A→B, BC→D, D→E}.\nClosures: A⁺={A,B}; AC⁺={A,B,C,D,E}=R ⇒ AC is candidate key. No other single attr closure = R.\nPrime = {A,C}.  Check 3NF: A→B (A not super key, B not prime) ⇒ violates 3NF; relation is in 2NF only.\n\nNumerical 2 (BCNF decomposition):\nR(A,B,C), F = {AB→C, C→B}.\nCKs: AB and AC. C→B violates BCNF (C not super key).\nDecompose on C→B: R1(C,B), R2(A,C). Lossless ✓. Dependency-preserving ✗ (AB→C lost) — typical BCNF trade-off.",
      codeExample:
        "-- Test if AB→D follows from F = {A→C, BC→D}\n-- (AB)+ under F:\n-- Start {A,B} → A→C ⇒ {A,B,C} → BC→D ⇒ {A,B,C,D}\n-- D ∈ closure ⇒ AB→D holds ✓\n\n-- Synthesise minimal cover:\n-- 1. Split RHS to single attr\n-- 2. Remove extraneous LHS attrs\n-- 3. Remove redundant FDs",
      keyPoints: [
        "Every BCNF relation is in 3NF; reverse not true",
        "3NF decomposition is always lossless + dependency preserving (synthesis algo)",
        "BCNF decomposition is lossless but may lose dependencies",
        "MVD X↠Y in R means for every (x,y₁,z₁) and (x,y₂,z₂), (x,y₁,z₂) and (x,y₂,z₁) also in R",
        "4NF eliminates MVDs by separating each MVD into its own relation",
      ],
    },
    {
      title: "🔄 DBMS-3 · Transactions, ACID, Schedules & Concurrency Control",
      content:
        "ACID: Atomicity, Consistency, Isolation, Durability.\nTransaction states: Active → Partially Committed → Committed | Failed → Aborted.\n\nSchedule = interleaving of operations. Conflict pair: same data, at least one Write.\n• Conflict-serializable ⇔ precedence (serialization) graph is acyclic\n• View-serializable ⊇ Conflict-serializable\n• Recoverable: Tj commits only after Ti it read from commits\n• Cascadeless: Tj reads only committed values (subset of recoverable)\n• Strict: no other Tx reads/writes uncommitted writes (subset of cascadeless)\n\nLocking — Two-Phase Locking (2PL):\n• Growing phase (acquire) then Shrinking phase (release)\n• Guarantees conflict-serializability but not deadlock-freedom\n• Strict 2PL: hold all X-locks until commit ⇒ recoverable + cascadeless\n• Rigorous 2PL: hold ALL locks until commit\n\nDeadlock prevention via timestamps:\n• Wait-Die: older waits, younger dies\n• Wound-Wait: older wounds younger\n\nTimestamp Ordering: TS(T) assigned at start; each item has R-TS, W-TS. Rejects out-of-order operations and restarts.\n\nNumerical: Schedule S = R1(A) W2(A) R3(A) W1(A) Commit.\nConflicts: T1 → T2 (R1 before W2)? No, R-W on same item ⇒ yes T1→T2. W2 vs R3 ⇒ T2→T3. R3 vs W1 ⇒ T3→T1.\nPrecedence graph: T1→T2→T3→T1 cycle ⇒ NOT conflict-serializable.",
      codeExample:
        "-- Lost update example\n-- T1: read A=100; T2: read A=100;\n-- T1: A = A + 50 → write 150;\n-- T2: A = A − 30 → write 70 (T1's update lost!)\n-- Fix: 2PL\n-- T1 lock-X(A) → read → write 150 → unlock\n-- T2 then proceeds",
      keyPoints: [
        "Conflict-serializability is decidable in polynomial time; view-serializability is NP-complete",
        "Isolation levels (ANSI): Read Uncommitted, Read Committed, Repeatable Read, Serializable",
        "MVCC (PostgreSQL, Oracle) avoids read locks using versioned snapshots",
        "Write-Ahead Logging (WAL): log before data page hits disk ⇒ enables redo/undo recovery",
        "ARIES recovery: Analysis → Redo → Undo phases",
      ],
    },
    {
      title: "🌲 DBMS-4 · Indexing, B+ Trees & Query Cost Estimation",
      content:
        "Index types:\n• Primary index: sparse, on ordered file's PK\n• Clustering index: on non-key attribute by which file is sorted\n• Secondary index: dense, on any attribute (file order unrelated)\n\nB+ Tree of order m:\n• Internal node: ⌈m/2⌉ to m children\n• Leaf node: ⌈(m−1)/2⌉ to (m−1) keys\n• All leaves at same level, linked horizontally\n• Height h ≈ ⌈log_⌈m/2⌉ N⌉ for N keys → O(log N) search\n\nFormulas:\n• Blocking factor bfr = ⌊block size / record size⌋\n• #Blocks b = ⌈n / bfr⌉    (n = records)\n• Order m of B+ tree internal: ⌊(block + key) / (key + ptr)⌋... but typically given\n\nNumerical 1:\nRecord = 100 B, block = 1 KB ⇒ bfr = 10. File n = 1 000 000 records ⇒ b = 100 000 blocks. Binary search on sorted file = ⌈log₂100000⌉ = 17 block accesses. Linear = 50000 avg.\n\nNumerical 2 (B+ tree height):\nBlock = 4 KB, key = 32 B, ptr = 8 B, n = 10⁸ records.\nOrder m: 4096 = m·8 + (m−1)·32 ⇒ m ≈ 102.\nHeight = ⌈log_51(10⁸)⌉ = 5 levels  ⇒ at most 5 block accesses per lookup.\n\nQuery cost: cost ≈ blocks accessed (random I/O dominates). EXPLAIN ANALYZE in SQL shows actual plan.\nJoin algorithms: Nested-loop O(M·N), Block nested-loop O(M + ⌈M/B⌉·N), Sort-merge O((M+N)log), Hash join O(M+N).",
      keyPoints: [
        "B-tree stores data in internal+leaf; B+ tree stores only in leaves ⇒ better range scans",
        "Hash index = O(1) equality, but no range queries",
        "Bitmap index ideal for low-cardinality columns (gender, status)",
        "Covering index includes all needed columns ⇒ no table lookup (Index-Only Scan)",
        "Selectivity = matching rows / total; lower selectivity ⇒ index more useful",
      ],
    },
    // ========================= NETWORKS =========================
    {
      title: "🌐 CN-1 · OSI/TCP-IP Models & Framing/Error Control",
      content:
        "OSI 7-layer (top↓): Application, Presentation, Session, Transport, Network, Data Link, Physical.\nTCP/IP 4-layer: Application, Transport, Internet, Network Access.\nPDUs: Bit (PHY) → Frame (DL) → Packet (NW) → Segment/Datagram (TR) → Data (App).\n\nFraming: byte count, byte stuffing (DLE STX … DLE ETX, escape DLE), bit stuffing (0 after five 1s).\n\nError detection:\n• Parity (even/odd) — detects odd # bit errors\n• Checksum (Internet): 1's complement of 1's complement sum of 16-bit words\n• CRC: treat data as polynomial; transmit T(x) = x^r · M(x) − R(x) where R = remainder of x^r M(x) / G(x)\n\nError correction — Hamming code: r parity bits cover 2^r − r − 1 data bits.\nCondition: 2^r ≥ m + r + 1. For m=4: r=3 (since 2^3=8 ≥ 4+3+1=8).\n\nStop-and-Wait efficiency η = 1 / (1 + 2a), a = T_p / T_t.\nGo-Back-N / Selective Repeat: η = min(1, N / (1+2a))\nT_t = L / B (frame time), T_p = d / v (propagation).\n\nNumerical:\nL = 1000 bits, B = 1 Mbps ⇒ T_t = 1 ms. d = 200 km, v = 2·10⁸ m/s ⇒ T_p = 1 ms. a = 1.\nStop-and-Wait η = 1/(1+2) = 33.3%; throughput = 0.333 Mbps.\nGBN with N = 7: η = min(1, 7/3) = 1 ⇒ full bandwidth.\nFor SR window size W: sender ≤ 2^(k−1) where k = sequence number bits.",
      codeExample:
        "// CRC computation\n// Data M = 1101011011, Generator G = 10011 (r = 4)\n// Append 4 zeros: 11010110110000\n// XOR-divide by 10011 step by step → remainder R = 1110\n// Transmit: 1101011011 1110\n// Receiver divides; remainder 0 ⇒ no error\n\n// Hamming(7,4) encoding for data bits d1 d2 d3 d4 = 1011\n// Position: 1=p1, 2=p2, 3=d1, 4=p3, 5=d2, 6=d3, 7=d4\n// p1 covers 1,3,5,7 → 1⊕1⊕1 = 1\n// p2 covers 2,3,6,7 → 1⊕0⊕1 = 0\n// p3 covers 4,5,6,7 → 1⊕0⊕1 = 0\n// Codeword: 1 0 1 0 1 0 1",
      keyPoints: [
        "Sliding-window sender size = N; receiver size = 1 (GBN) or N (SR)",
        "Min seq numbers: GBN needs ≥ N+1; SR needs ≥ 2N",
        "CRC detects: all single-bit, all odd-bit, all burst ≤ r bits, most longer bursts",
        "Bandwidth-Delay Product = B × RTT gives bits 'in flight'",
        "Switches operate at L2; routers at L3; hubs at L1 (one collision domain)",
      ],
    },
    {
      title: "🛣️ CN-2 · IP Addressing, Subnetting, CIDR, VLSM",
      content:
        "IPv4 = 32 bits, dotted decimal. Classes (legacy): A=/8, B=/16, C=/24. Today: CIDR /n.\n\nFor /n prefix:\n• Hosts per subnet = 2^(32−n) − 2 (subtract network + broadcast)\n• Subnets borrowed from /m by k bits = 2^k (where n = m+k)\n• Block size in last octet = 256 − mask_octet\n\nPrivate ranges (RFC1918): 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16.\nReserved: 127.0.0.0/8 loopback, 169.254/16 APIPA, 224/4 multicast, 240/4 reserved.\n\nNumerical 1 (FLSM):\nGiven 192.168.10.0/24, need 4 equal subnets.\nBorrow 2 bits → /26. Block size = 64. Subnets:\n• 192.168.10.0/26  (hosts .1–.62, bcast .63)\n• 192.168.10.64/26 (.65–.126, bcast .127)\n• .128/26 and .192/26 similarly. 62 usable hosts each.\n\nNumerical 2 (VLSM):\nGiven 10.0.0.0/16 — need subnets for 1000, 500, 250, 120 hosts.\n1000 hosts → 2^10 = 1024 ≥ 1002 ⇒ /22 → 10.0.0.0/22 (covers 0–3.255)\n500 → /23 → 10.0.4.0/23 (4–5.255)\n250 → /24 → 10.0.6.0/24\n120 → /25 → 10.0.7.0/25\n\nIPv6 = 128 bits, 8 groups of 16-bit hex. Loopback ::1, unspecified ::, link-local fe80::/10. No NAT (huge address space).",
      keyPoints: [
        "Supernetting (route summarisation) combines contiguous /n into /n−k",
        "Mask /30 (4 IPs) used for point-to-point links (2 usable)",
        "/31 (RFC 3021) allowed for P2P with 2 usable hosts (no broadcast)",
        "NAT translates private↔public; PAT (NAPT) uses port for many-to-one",
        "ARP resolves IP→MAC within same subnet; RARP is reverse (now DHCP)",
      ],
    },
    {
      title: "🚦 CN-3 · TCP, UDP, Congestion Control & Flow Control",
      content:
        "UDP: connectionless, 8-byte header (src/dest port, length, checksum). No reliability.\nTCP: connection-oriented, 20-byte header (60 max), reliable byte stream.\n3-way handshake: SYN → SYN-ACK → ACK.   4-way teardown: FIN → ACK → FIN → ACK (TIME_WAIT 2·MSL).\n\nFlow control: receiver advertises rwnd. Sliding window of size W ⇒ throughput = W / RTT.\nCongestion control phases:\n• Slow Start: cwnd starts at 1 MSS, doubles each RTT until ssthresh\n• Congestion Avoidance: linear +1 MSS/RTT\n• Fast Retransmit: 3 duplicate ACKs ⇒ retransmit immediately\n• Fast Recovery (TCP Reno): ssthresh = cwnd/2, cwnd = ssthresh + 3, then linear\nOn timeout: ssthresh = cwnd/2, cwnd = 1, restart Slow Start (Tahoe behaviour).\n\nUseful window = min(rwnd, cwnd).\n\nNumerical 1:\nMSS = 1 KB, ssthresh = 32 KB, cwnd starts 1 KB. After how many RTTs does cwnd reach 33 KB?\nSlow Start: 1,2,4,8,16,32 (after 5 RTTs cwnd=32 = ssthresh). Then linear: 33 after 6 RTTs.\n\nNumerical 2 (throughput):\nB = 100 Mbps, RTT = 100 ms, MSS = 1500 B. Max single-flow throughput = W/RTT.\nFor 100 Mbps, W ≥ 100·10⁶ · 0.1 / 8 = 1.25 MB ⇒ window scaling needed.",
      codeExample:
        "// TCP header key fields\n// Sequence Number  : byte number of first byte in segment\n// Acknowledgement  : next expected byte\n// Window Size      : receiver buffer space (rwnd)\n// Flags: URG ACK PSH RST SYN FIN\n\n// Cumulative ACK vs Selective ACK (SACK option)\n// Karn's algorithm: do NOT include retransmitted segments in RTT estimation",
      keyPoints: [
        "Nagle's algorithm reduces small-packet overhead; disabled for low-latency apps (TCP_NODELAY)",
        "Silly window syndrome avoided by Clark's solution (delayed advertisement)",
        "TCP fairness: long-term, n flows share bandwidth ≈ B/n (AIMD property)",
        "QUIC uses UDP + TLS 1.3, eliminates head-of-line blocking, used by HTTP/3",
        "DNS = UDP/53 for queries, TCP/53 for zone transfer / responses > 512 B",
      ],
    },
    {
      title: "🛰️ CN-4 · Routing Algorithms & Application Protocols",
      content:
        "Intra-domain routing:\n• Distance Vector (RIP) — Bellman-Ford; periodic updates; count-to-infinity → split horizon + poison reverse; hop count limit 15\n• Link State (OSPF) — Dijkstra over flooded LSAs; complexity O((V+E) log V); supports areas, ECMP\n\nInter-domain: BGP (path-vector). Policies + AS-path; loop avoidance via path; iBGP within AS, eBGP between.\n\nDijkstra example (find shortest from A):\nGraph A-B:4, A-C:1, C-B:2, B-D:1, C-D:5.\nStart D[A]=0, others ∞.\nExtract A: relax C→1, B→4.\nExtract C: relax B→1+2=3, D→1+5=6.\nExtract B: relax D→3+1=4.\nFinal: A=0, B=3, C=1, D=4.\n\nApplication protocols:\n• HTTP/1.1 — text, persistent (keep-alive), pipelining; HTTP/2 binary multiplex; HTTP/3 over QUIC\n• FTP — control 21, data 20 (active) or ephemeral (passive)\n• SMTP 25, IMAP 143, POP3 110, HTTPS 443, SSH 22\n• DNS — recursive vs iterative resolution; record types A, AAAA, CNAME, MX, TXT, NS, PTR\n• DHCP — DORA: Discover, Offer, Request, Ack (broadcast UDP/67-68)\n• NAT, ARP, ICMP (ping/traceroute), IGMP (multicast)",
      keyPoints: [
        "RIP uses hop count; OSPF uses cost (bandwidth-based); EIGRP uses composite metric",
        "BGP best-path: highest LOCAL_PREF → shortest AS_PATH → lowest MED → eBGP > iBGP → lowest router-id",
        "ICMP types: 0 echo reply, 8 echo request, 3 destination unreachable, 11 TTL expired",
        "Traceroute increments TTL from 1; routers reply with TTL-exceeded",
        "Multicast addresses: 224.0.0.0/4; IGMP joins groups; PIM-SM/DM for routing",
      ],
    },
    // ========================= TOC =========================
    {
      title: "🔬 TOC-1 · Finite Automata & Regular Languages",
      content:
        "DFA M = (Q, Σ, δ, q₀, F).  NFA δ: Q×Σ → 2^Q; ε-NFA allows ε-transitions.\nAll three accept same class: REGULAR LANGUAGES.\nFor n-state NFA, equivalent DFA has up to 2^n states (subset construction).\n\nClosure properties (Regular): Union, Intersection, Complement, Concatenation, Kleene star, Reversal, Homomorphism, Inverse homomorphism, Difference — ALL closed.\n\nRegex equivalences: a*  ε  a  a+b  ab  (a+b)*  etc.\nKleene's theorem: Regex ⇔ FA.\n\nMyhill-Nerode theorem: L is regular ⇔ the equivalence relation x ≡_L y (same suffixes lead to same accept/reject) has finitely many equivalence classes. Minimum DFA size = number of classes.\n\nPumping Lemma (Regular): ∃p ≥ 1, ∀w ∈ L with |w| ≥ p, w = xyz where |xy| ≤ p, |y| ≥ 1, ∀i ≥ 0 xy^i z ∈ L.\nUsed to prove L ∉ Regular by contradiction.\n\nExamples:\n• {a^n b^n | n ≥ 0} — NOT regular (use pumping)\n• {a^p | p prime} — NOT regular\n• {w | #a(w) = #b(w)} — NOT regular\n• {w ∈ {a,b}* | |w| even} — Regular, 2-state DFA\n\nMin-DFA for 'strings ending with 01': 3 states (q0, q1 saw 0, q2 saw 01-accept).",
      keyPoints: [
        "Regular language closed under intersection with another regular (product construction)",
        "Complement: swap accept/reject states in DFA",
        "Two-way DFA = DFA in power (no extra power)",
        "Every finite language is regular",
        "Regular ∩ CFL = CFL (useful trick in proofs)",
      ],
    },
    {
      title: "🧪 TOC-2 · CFG, PDA, CFL & Pumping Lemma for CFL",
      content:
        "CFG G = (V, T, P, S). Derivations: leftmost, rightmost. Parse tree = derivation visualization.\nAmbiguous grammar = string with two distinct parse trees. Some languages inherently ambiguous (e.g. {a^i b^j c^k | i=j or j=k}).\n\nNormal Forms:\n• Chomsky (CNF): A → BC | a\n• Greibach (GNF): A → a α (α ∈ V*)\n\nPDA = NFA + stack. Acceptance by final state OR empty stack (equivalent).\nDeterministic PDA (DPDA) strictly less powerful than NPDA — DPDA cannot accept {ww^R}.\n\nCFL closure: closed under Union, Concatenation, Kleene star, Reversal, Homomorphism. NOT closed under Intersection, Complement, Difference.\nCFL ∩ Regular = CFL (closed).\n\nPumping Lemma (CFL): ∃p, ∀w ∈ L with |w| ≥ p, w = uvxyz where |vxy| ≤ p, |vy| ≥ 1, ∀i ≥ 0 uv^i x y^i z ∈ L.\n\nExamples:\n• {a^n b^n | n ≥ 0} — CFL (S → aSb | ε)\n• {a^n b^n c^n} — NOT CFL\n• {ww | w ∈ {a,b}*} — NOT CFL\n• {ww^R} — CFL (and even DCFL)\n• {a^i b^j c^k | i = j or j = k} — CFL but ambiguous; not inherently for some forms",
      codeExample:
        "// CFG for arithmetic expressions (unambiguous):\n// E → E + T | T\n// T → T * F | F\n// F → ( E ) | id\n\n// Convert to CNF (after removing left recursion + CNF rules):\n// E  → E' T' | id\n// E' → +T | E +T  ... (sketch)",
      keyPoints: [
        "Removing left recursion is required for top-down (LL) parsing",
        "DCFL is closed under complement but not under union/intersection",
        "Every regular language is CFL; reverse not true",
        "CYK algorithm parses CFG in CNF in O(n³) time",
        "Pumping uvxyz: pumping y and v together — both can be 'pumped'",
      ],
    },
    {
      title: "🤖 TOC-3 · Turing Machines, Decidability & Reducibility",
      content:
        "TM M = (Q, Σ, Γ, δ, q₀, B, F). Variants: multitape, non-deterministic, 2-way infinite — all equivalent in power to single-tape DTM.\n\nLanguage hierarchy:\nRegular ⊂ DCFL ⊂ CFL ⊂ CSL ⊂ Recursive ⊂ RE (Recursively Enumerable) ⊂ All Languages.\n\nRecursive (Decidable) — TM halts on every input and decides yes/no.\nRE — TM halts and accepts on YES instances; may loop on NO.\nco-RE — complement of RE.\nIf L and L̄ both RE ⇒ L is Recursive.\n\nDecidable problems:\n• A_DFA (does DFA accept w?), E_DFA, EQ_DFA\n• A_CFG (does CFG generate w?), E_CFG\n• Membership in regular/CFL\n\nUndecidable:\n• A_TM (Halting problem) — accept w?\n• HALT_TM — does M halt on w?\n• E_TM (is L(M) empty?)\n• EQ_TM, EQ_CFG, REGULAR_TM\n• Post Correspondence Problem (PCP)\n• Rice's Theorem: every non-trivial semantic property of RE languages is undecidable\n\nReducibility A ≤_m B: if B is decidable, so is A; if A is undecidable, so is B.\nMapping reduction computes f such that x ∈ A ⇔ f(x) ∈ B.\n\nNumerical/Conceptual:\n• 'Does TM M accept any string?' — equivalent to ¬E_TM — undecidable but RE\n• 'Does TM M accept all strings?' — co-RE, not RE",
      keyPoints: [
        "Turing-recognisable = RE; Turing-decidable = Recursive",
        "Universal TM simulates any TM (existence of UTM)",
        "Linear-bounded automaton (LBA) ↔ CSL; deterministic LBA = non-deterministic? (open: LBA problem)",
        "Halting problem proved undecidable by diagonalization (Cantor/Turing)",
        "P ⊆ NP ⊆ PSPACE ⊆ EXPTIME; P vs NP unsolved",
      ],
    },
    // ========================= COA =========================
    {
      title: "💻 COA-1 · Number Systems, IEEE-754 & Boolean Arithmetic",
      content:
        "Conversions:\n• Decimal ↔ Binary/Octal/Hex by repeated division (integer) and multiplication (fraction)\n• 2's complement: invert + 1. Range for n bits: −2^(n−1) to 2^(n−1)−1\n• Sign-magnitude/1's complement have two zeros\n\nIEEE-754 single precision (32-bit): 1 sign | 8 exp (bias 127) | 23 mantissa\nValue = (−1)^s × 1.M × 2^(E−127)\nSpecial: E=0, M=0 → ±0; E=255, M=0 → ±∞; E=255, M≠0 → NaN; E=0, M≠0 → denormal\nDouble (64-bit): 1 | 11 (bias 1023) | 52\n\nRange of normalized single: ≈ 1.18×10⁻³⁸ to 3.4×10³⁸. Precision ≈ 7 decimal digits.\n\nNumerical:\nRepresent −6.625 in IEEE-754 single.\n6.625 = 110.101₂ = 1.10101 × 2². sign=1, E = 2+127 = 129 = 10000001, M = 10101000…0.\nFinal: 1 10000001 10101000000000000000000.\n\nBoolean algebra:\n• Identity, Null, Idempotent, Complement, Involution, De Morgan\n• Distributive: A(B+C) = AB+AC; A+BC = (A+B)(A+C)\n• Consensus: AB + A'C + BC = AB + A'C\n\nMinimization: K-map (≤6 vars), Quine-McCluskey (tabular).\nPrime implicant: largest group; essential PI: covers a minterm covered by no other PI.",
      keyPoints: [
        "Hex digits map to 4 binary bits; octal to 3 — fast conversions",
        "Booth's algorithm reduces additions for signed multiplication (groups of 1s)",
        "Overflow in 2's comp: sign of carry-in ≠ carry-out of MSB",
        "BCD: 4 bits per decimal digit (0000–1001); arithmetic needs +6 correction",
        "Excess-3 code is self-complementing (used in older arithmetic units)",
      ],
    },
    {
      title: "🏗️ COA-2 · CPU Architecture, Pipelining & Hazards",
      content:
        "Performance formulas:\n• CPU Time = IC × CPI × T_clock\n• MIPS = IC / (CPU_time × 10⁶) = clock / (CPI × 10⁶)\n• Speedup_overall = T_old / T_new\n• Amdahl: Speedup = 1 / ((1−f) + f/s)   (f = fraction enhanced, s = local speedup)\n• Pipeline ideal speedup = k (for k stages); actual = n·k / (k + n − 1)\n• Throughput = 1 / clock cycle (after pipeline fills)\n\nPipeline stages (MIPS): IF → ID → EX → MEM → WB.\n\nHazards:\n• Structural — single resource needed by multiple stages\n• Data — RAW (true), WAR (anti), WAW (output). In-order pipeline: only RAW occurs.\n• Control — branches/jumps unknown at IF\n\nMitigations: forwarding/bypassing, stall (bubble), reordering, branch prediction (static/dynamic), delayed branch, speculative execution.\n\nNumerical 1 (Amdahl):\n40% of program parallelisable on 8 cores. Speedup = 1 / (0.6 + 0.4/8) = 1 / 0.65 = 1.538×.\n\nNumerical 2 (pipeline):\n5-stage pipeline, 100 instructions, clock 2 ns.\nNon-pipeline time = 100 × 5 × 2 = 1000 ns.\nIdeal pipeline = (5 + 99) × 2 = 208 ns.\nSpeedup = 1000/208 ≈ 4.8 (close to k=5).\n\nWith 20 branch instructions causing 2-cycle stall each:\nPipeline time = 208 + 20·2·2 = 288 ns. Speedup = 1000/288 ≈ 3.47.",
      keyPoints: [
        "Forwarding eliminates most RAW stalls except load-use (1-cycle stall mandatory)",
        "Branch prediction accuracy directly bounds pipeline efficiency",
        "Superscalar issues multiple instructions per cycle (CPI < 1)",
        "Out-of-order execution + register renaming hides WAR/WAW",
        "VLIW shifts scheduling burden to compiler (e.g. Itanium)",
      ],
    },
    {
      title: "🧠 COA-3 · Cache Memory & Virtual Memory Calculations",
      content:
        "Cache organisation:\n• Direct-mapped: 1 line per set\n• Fully associative: 1 set\n• k-way set associative: k lines per set; #sets = cache_size / (k · block_size)\n\nAddress breakdown:\n• Block offset = log₂(block size)\n• Index = log₂(#sets)\n• Tag = address bits − Index − Offset\n\nAverage Memory Access Time (AMAT):\nAMAT = Hit_time + Miss_rate × Miss_penalty\nMulti-level: AMAT = HT_L1 + MR_L1 × (HT_L2 + MR_L2 × MemTime)\n\nWrite policies: Write-through + (no-)write-allocate, Write-back + write-allocate (most common).\nReplacement: LRU, FIFO, Random, Pseudo-LRU.\n\nNumerical 1:\n32-bit address, 16 KB direct-mapped cache, 32-B block.\nOffset = 5; #blocks = 16 KB/32 B = 512 ⇒ Index = 9; Tag = 32−9−5 = 18.\nTag-array size = 512 × (18 + 1 valid + 1 dirty) = 512 × 20 bits = 10 240 bits ≈ 1.25 KB.\n\nNumerical 2 (AMAT):\nL1: hit 1 cycle, MR = 5%. L2: hit 10, MR = 2%. Memory = 100 cycles.\nAMAT = 1 + 0.05 × (10 + 0.02 × 100) = 1 + 0.05 × 12 = 1.6 cycles.\n\nVirtual memory:\nEffective Access Time = (1 − p) × MA + p × Page_fault_time\nWith p = 10⁻³, MA = 100 ns, fault = 8 ms:\nEAT = 0.999 × 100 + 0.001 × 8 000 000 = 100 + 8000 ≈ 8100 ns ⇒ slowdown 81×.",
      keyPoints: [
        "Capacity miss vs Conflict miss vs Compulsory miss (3 Cs); 4th = Coherence (multicore)",
        "Larger block → fewer compulsory misses, more conflict/capacity (sweet spot 32–128 B)",
        "Higher associativity reduces conflict misses but raises hit time/energy",
        "Write-back uses dirty bit to skip clean evictions",
        "TLB usually 64–512 entries, fully associative; reduces page-table walks",
      ],
    },
    // ========================= COMPILER =========================
    {
      title: "⚙️ Compiler · Phases, Parsing & Code Generation",
      content:
        "Phases: Lexical (regex/DFA) → Syntax (CFG, parser) → Semantic (type check, symbol table) → Intermediate code (TAC) → Optimisation → Target code → Optional peephole. Symbol table + Error handler span all phases.\n\nParsing taxonomy:\n• Top-down: Recursive descent, LL(1)\n• Bottom-up: LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1)\n• Operator precedence parsing for operator grammars\n\nFIRST/FOLLOW algorithms — essential for LL(1) table construction.\nLL(1) condition: for every A → α | β,\n• FIRST(α) ∩ FIRST(β) = ∅\n• If ε ∈ FIRST(α) then FIRST(β) ∩ FOLLOW(A) = ∅\n\nConflicts: shift-reduce (typical: dangling else); reduce-reduce (grammar issue).\n\nIntermediate representations: Three-Address Code (TAC), Quadruples, Triples, Indirect triples, SSA.\n\nOptimisations: constant folding, CSE, dead-code elimination, loop-invariant code motion, strength reduction, peephole, register allocation (graph colouring on interference graph).\n\nNumerical:\nGrammar: E → E + T | T,  T → T * F | F,  F → (E) | id.\nAfter eliminating left recursion:\n  E → T E';  E' → + T E' | ε\n  T → F T';  T' → * F T' | ε\nFIRST(E) = FIRST(T) = FIRST(F) = { ( , id }\nFOLLOW(E) = { $, ) };  FOLLOW(E') = FOLLOW(E);  FOLLOW(T) = { +, $, ) };  FOLLOW(T') = FOLLOW(T).",
      codeExample:
        "// TAC for a = b * −c + b * −c\n// t1 = −c\n// t2 = b * t1\n// t3 = −c\n// t4 = b * t3\n// t5 = t2 + t4\n// a  = t5\n// After CSE: reuse t1,t2 — drop t3,t4",
      keyPoints: [
        "LALR(1) (used by YACC/Bison) merges CLR(1) states with same core",
        "Synthesized attribute: parent ← children (post-order, fits LR); Inherited: parent → children (fits LL)",
        "L-attributed = synthesized ∪ inherited where each child's inherited depends only on left siblings + parent",
        "Activation record fields: parameters, return value, return addr, control link, access link, locals, temps",
        "Register allocation = graph colouring — NP-hard, but Chaitin's heuristic works well",
      ],
    },
    // ========================= DIGITAL LOGIC =========================
    {
      title: "🔌 Digital Logic · Combinational & Sequential Circuits",
      content:
        "Logic gates: AND, OR, NOT, NAND (universal), NOR (universal), XOR, XNOR.\n\nCombinational:\n• Half adder S=A⊕B, C=AB\n• Full adder S=A⊕B⊕Cin, Cout = AB + Cin(A⊕B)\n• n-bit ripple-carry adder delay ∝ n; Carry-lookahead reduces to O(log n)\n• MUX 2ⁿ→1 uses n select lines; can implement any boolean function\n• Decoder n→2ⁿ; Encoder 2ⁿ→n (priority encoder breaks ties)\n• Comparator, Parity generator, Code converters\n\nSequential — Latches & Flip-flops:\n• SR latch (NOR or NAND); SR=11 forbidden\n• D latch / D-FF: Q follows D on clock edge\n• JK-FF: J=K=1 toggles\n• T-FF: T=1 toggles\n• Excitation tables used for state-machine design\n\nCounters: Ripple (async, slow), Synchronous (fast). Mod-N counter needs ⌈log₂N⌉ FFs.\n\nRegisters: SISO, SIPO, PISO, PIPO. Shift register length determines delay.\n\nFinite State Machines: Moore (output depends on state only) vs Mealy (state + input). Mealy usually fewer states.\n\nNumerical:\nSimplify F(A,B,C,D) = Σ(0,1,2,5,8,9,10).\nK-map gives F = B'D' + A'C'D + AB'  (or equivalent SOP). Verify via truth table.\n\nMod-12 synchronous counter needs 4 FFs (2⁴=16 ≥ 12). Reset logic decodes state 1100 to clear.",
      keyPoints: [
        "NAND-only / NOR-only implementations possible for any boolean function",
        "Glitch: temporary unwanted output during transition; mitigate with consensus terms or registers",
        "Setup time = data stable before clock edge; Hold time = data stable after edge",
        "Max clock frequency = 1 / (Tcomb + Tsetup + Tclock-to-Q)",
        "Race-around in JK-FF when J=K=1 with level-triggered; solved by master-slave or edge-trigger",
      ],
    },
    // ========================= ALGORITHMS =========================
    {
      title: "📊 Algorithms · Complexity, Recurrences & Classical Algorithms",
      content:
        "Asymptotic notations: O (upper), Ω (lower), Θ (tight), o, ω.\n\nMaster Theorem for T(n) = aT(n/b) + f(n) where a ≥ 1, b > 1, f(n) > 0:\nLet c = log_b a.\n• If f(n) = O(n^(c−ε)) ⇒ T(n) = Θ(n^c)\n• If f(n) = Θ(n^c · log^k n) ⇒ T(n) = Θ(n^c · log^(k+1) n)\n• If f(n) = Ω(n^(c+ε)) and a·f(n/b) ≤ k·f(n) ⇒ T(n) = Θ(f(n))\n\nExamples:\n• T(n) = 2T(n/2) + n ⇒ c=1, f=n=Θ(n¹) ⇒ Θ(n log n)  (merge sort)\n• T(n) = T(n/2) + 1 ⇒ Θ(log n)  (binary search)\n• T(n) = 8T(n/2) + n² ⇒ c=3, n² = O(n^(3−ε)) ⇒ Θ(n³)\n• T(n) = 7T(n/2) + n² ⇒ c=log₂7 ≈ 2.807 ⇒ Θ(n^2.807) (Strassen)\n• T(n) = 2T(n−1) + 1 ⇒ Θ(2ⁿ)\n\nSorting:\n• Comparison sorts: merge O(n log n) stable, quick avg O(n log n)/worst O(n²), heap O(n log n)\n• Linear sorts: counting O(n+k), radix O(d(n+k)), bucket O(n) avg\n• Lower bound for comparison sorts = Ω(n log n)\n\nGraph algorithms:\n• BFS/DFS O(V+E)\n• Dijkstra: O((V+E) log V) with binary heap, O(E + V log V) with Fibonacci heap; non-negative weights\n• Bellman-Ford: O(VE), handles negatives, detects negative cycle\n• Floyd-Warshall: O(V³) all-pairs\n• Kruskal MST: O(E log E) with union-find\n• Prim MST: O((V+E) log V) with heap\n\nDP classics:\n• 0/1 Knapsack O(nW); Unbounded O(nW)\n• LCS O(mn); LIS O(n log n) with patience sort\n• Matrix chain O(n³); Edit distance O(mn)",
      keyPoints: [
        "Greedy works for MST, Dijkstra, Huffman, fractional knapsack; fails for 0/1 knapsack",
        "Topological sort exists iff DAG (no cycles); used in scheduling, build systems",
        "Strongly Connected Components: Tarjan/Kosaraju O(V+E)",
        "NP-Complete examples: SAT, 3-SAT, Clique, Vertex Cover, Hamiltonian Cycle, TSP, Subset Sum",
        "Approximation: Vertex Cover 2-approx, TSP (metric) 1.5-approx (Christofides)",
      ],
    },
    // ========================= DISCRETE MATH =========================
    {
      title: "➗ Discrete Math · Sets, Logic, Counting & Graph Theory",
      content:
        "Propositional logic: ¬, ∧, ∨, →, ↔. Tautology, contradiction, contingency.\nKey equivalences: De Morgan, distributive, contrapositive (p→q ≡ ¬q→¬p), implication (p→q ≡ ¬p ∨ q).\n\nPredicate logic: ∀, ∃. Negation: ¬∀x P(x) ≡ ∃x ¬P(x).\n\nSet identities: De Morgan for sets, distributive, A − B = A ∩ B̄.\n|A ∪ B| = |A| + |B| − |A ∩ B|\n|A ∪ B ∪ C| = |A| + |B| + |C| − |A∩B| − |A∩C| − |B∩C| + |A∩B∩C|\n\nFunctions: injective (1-1), surjective (onto), bijective.\nRelations on n-set:\n• Total = 2^(n²); Reflexive = 2^(n²−n); Symmetric = 2^(n(n+1)/2); Antisymmetric = 2^n · 3^(n(n−1)/2)\n• Equivalence relations = Bell number B(n)\n\nCounting:\n• Permutation P(n,r) = n!/(n−r)!\n• Combination C(n,r) = n!/(r!(n−r)!)\n• Stars-and-bars (x₁+…+x_k = n, x_i ≥ 0) = C(n+k−1, k−1)\n• Surjections from n to k = Σ (−1)^i C(k,i) (k−i)ⁿ\n• Derangements D(n) = n! Σ (−1)^k / k!\n\nGraph theory:\n• Σ deg(v) = 2|E| (Handshaking lemma)\n• Tree: |V|−1 edges, connected, acyclic\n• Complete Kn: n(n−1)/2 edges\n• Bipartite ⇔ no odd cycle\n• Euler path: exactly 0 or 2 odd-degree vertices; Euler circuit: all even\n• Hamiltonian: NP-complete; Dirac: deg(v) ≥ n/2 ∀v ⇒ Hamiltonian\n• Planar (Euler): V − E + F = 2; E ≤ 3V − 6; bipartite planar E ≤ 2V − 4\n• Chromatic number χ(G); χ ≤ Δ+1 (Brooks)\n• Cayley: # spanning trees of Kn = n^(n−2)\n\nNumerical: # of binary strings of length 10 with no two consecutive 1s = F(12) = 144 (Fibonacci).",
      keyPoints: [
        "Lattice = poset where every pair has LUB and GLB; Boolean algebra = complemented distributive lattice",
        "Groups: closure, associativity, identity, inverse; Abelian adds commutativity",
        "Lagrange: order of subgroup divides order of group",
        "Catalan Cₙ = C(2n,n)/(n+1) counts BSTs, balanced parentheses, Dyck paths",
        "Pigeonhole: ⌈n/k⌉ items in at least one of k holes",
      ],
    },
    // ========================= ENGG MATH =========================
    {
      title: "📐 Engineering Math · Linear Algebra & Calculus",
      content:
        "Matrices & vectors:\n• Rank = max # linearly independent rows = cols\n• det(A) for 2×2 = ad − bc; 3×3 expand by cofactors\n• A invertible ⇔ det(A) ≠ 0 ⇔ rank = n ⇔ 0 not eigenvalue\n• Eigenvalues: det(A − λI) = 0; Σλ_i = trace(A); Πλ_i = det(A)\n• Symmetric ⇒ real eigenvalues, orthogonal eigenvectors\n• Diagonalisable iff n linearly independent eigenvectors\n• A = PDP⁻¹ ⇒ Aⁿ = PDⁿP⁻¹\n• Cayley-Hamilton: matrix satisfies its characteristic equation\n• Rank-Nullity: rank(A) + nullity(A) = #columns\n\nNumerical (eigenvalues):\nA = [[4,1],[2,3]]. det(A − λI) = (4−λ)(3−λ) − 2 = λ² − 7λ + 10 = 0 ⇒ λ = 5, 2.\nCheck: trace = 7 ✓, det = 10 ✓.\nEigenvector for λ=5: (A−5I)v = 0 ⇒ [−1,1;2,−2]v = 0 ⇒ v = [1,1]ᵀ.\n\nCalculus:\n• Limits: L'Hôpital lim f/g = lim f'/g' (0/0 or ∞/∞)\n• Continuity: lim_{x→a} f(x) = f(a); differentiable ⇒ continuous (not reverse)\n• Taylor: f(x) = Σ f^(n)(a)(x−a)ⁿ / n!\n• Mean Value Theorem: ∃c ∈ (a,b) with f'(c) = (f(b)−f(a))/(b−a)\n\nIntegrals:\n• ∫xⁿ dx = x^(n+1)/(n+1) + C (n≠−1)\n• ∫1/x dx = ln|x| + C\n• ∫eˣ dx = eˣ + C\n• ∫sin x = −cos x; ∫cos x = sin x\n• By parts: ∫u dv = uv − ∫v du (LIATE order)\n\nPartial derivatives, gradient, divergence, curl; double/triple integrals; line integrals (Green/Stokes/Divergence theorems).",
      keyPoints: [
        "Orthogonal matrix: AᵀA = I; preserves length and angles; det = ±1",
        "Positive-definite matrix: all eigenvalues > 0; xᵀAx > 0 for x ≠ 0",
        "Gradient ∇f points in direction of steepest ascent; magnitude = max directional derivative",
        "Jacobian determinant used in change-of-variables for multiple integrals",
        "Singular Value Decomposition (SVD): A = UΣVᵀ — always exists",
      ],
    },
    {
      title: "🎲 Probability, Statistics & Numerical Methods",
      content:
        "Axioms: P(A) ≥ 0, P(S) = 1, P(A ∪ B) = P(A) + P(B) − P(A∩B).\nIndependence: P(A∩B) = P(A)·P(B).\nConditional: P(A|B) = P(A∩B)/P(B).\nBayes: P(A|B) = P(B|A)·P(A) / P(B), with P(B) = ΣP(B|A_i)P(A_i).\n\nRandom variables:\n• E[X] = Σ x·P(x)  (or ∫ x f(x) dx for continuous)\n• Var(X) = E[X²] − (E[X])²\n• E[aX + b] = aE[X] + b; Var(aX + b) = a²Var(X)\n• Cov(X,Y) = E[XY] − E[X]E[Y]; independent ⇒ Cov = 0 (reverse not always)\n\nDistributions:\n• Bernoulli(p): μ = p, σ² = p(1−p)\n• Binomial(n,p): μ = np, σ² = np(1−p)\n• Geometric(p): μ = 1/p, σ² = (1−p)/p²\n• Poisson(λ): μ = σ² = λ\n• Uniform(a,b): μ = (a+b)/2, σ² = (b−a)²/12\n• Exponential(λ): μ = 1/λ, σ² = 1/λ²; memoryless\n• Normal N(μ,σ²): bell curve; Z = (X−μ)/σ; 68-95-99.7 rule\n\nCentral Limit Theorem: sum of n iid → Normal for large n.\n\nNumerical 1 (Bayes):\nDisease prevalence 1%; test sensitivity 99%, specificity 95%.\nP(D|+) = (0.99·0.01)/(0.99·0.01 + 0.05·0.99) = 0.0099/0.0594 ≈ 16.7%.\n\nNumerical 2 (Poisson):\nCalls/hour λ = 4. P(exactly 2 calls in next hour) = e⁻⁴ · 4²/2! = 0.1465.\n\nNumerical methods:\n• Bisection: linear convergence; halves interval each step; need f(a)·f(b) < 0\n• Newton-Raphson: x_{n+1} = x_n − f(x_n)/f'(x_n); quadratic convergence near simple root\n• Secant: x_{n+1} = x_n − f_n(x_n − x_{n-1})/(f_n − f_{n-1}); superlinear (φ ≈ 1.618)\n• Trapezoidal: ∫_a^b f dx ≈ (h/2)[f_0 + 2(f_1+…+f_{n-1}) + f_n]; error O(h²)\n• Simpson 1/3: ≈ (h/3)[f_0 + 4·Σ(odd) + 2·Σ(even) + f_n]; n even; error O(h⁴)\n• Gauss elimination O(n³); LU decomposition reuses for many RHS\n\nNumerical 3 (Newton √2):\nx₀ = 1.5; x₁ = 1.5 − (0.25)/3 = 1.4167; x₂ = 1.4167 − 0.00694/2.833 ≈ 1.4142 ✓ (3 iterations).",
      keyPoints: [
        "Sum of independent Poissons is Poisson with λ = Σλ_i",
        "Sum of n iid Bernoulli(p) = Binomial(n,p)",
        "Sample mean is unbiased; sample variance uses (n−1) for unbiasedness (Bessel correction)",
        "Tower property: E[X] = E[E[X|Y]]; useful in many GATE problems",
        "Newton-Raphson fails near horizontal tangents (f'(x)=0) — use bisection backup",
      ],
    },
    // ========================= STRATEGY =========================
    {
      title: "🎯 GATE & PSU Strategy · 30-Day Rapid Plan + Exam Tactics",
      content:
        "Subject weightage (approx, CSE):\n• Engineering Math: 13 marks\n• Discrete Math: 9 marks\n• Algorithms + DS: 10 marks\n• OS: 8 marks\n• DBMS: 8 marks\n• CN: 9 marks\n• TOC: 7 marks\n• COA + Digital: 11 marks\n• Compiler: 4 marks\n• Programming/C: 6 marks\n• General Aptitude: 15 marks\nTotal = 100; 65 questions; 3 hours.\n\nWeek-wise 30-day plan:\nWeek 1 — Maths + Algorithms (high yield):\n• Day 1–2: Linear Algebra + Calculus\n• Day 3–4: Probability + Discrete (sets, logic)\n• Day 5–6: Algorithms (sorting, DP, graph) + DS (trees, hashing)\n• Day 7: Mock Test 1 + error log\n\nWeek 2 — Systems:\n• Day 8–10: OS (scheduling, sync, memory, disk)\n• Day 11–13: DBMS (FD/Normalization, transactions, B+ tree)\n• Day 14: Mock Test 2 + weak topic revision\n\nWeek 3 — Theory + Low-level:\n• Day 15–17: Computer Networks (subnetting, TCP, routing)\n• Day 18–19: TOC (regular, CFG, decidability)\n• Day 20–22: COA + Digital Logic\n• Day 23: Mock Test 3\n\nWeek 4 — Compiler + Aptitude + Polishing:\n• Day 24–25: Compiler Design + remaining gaps\n• Day 26: General Aptitude (quant + verbal)\n• Day 27–28: 10 years PYQs subject-wise\n• Day 29: Full-length mock + analysis\n• Day 30: Formula sheet revision; sleep early\n\nExam-day tactics:\n• Attempt General Aptitude FIRST — 15 marks in ~20 min (highest ROI)\n• NAT questions: NO negative marking — attempt ALL\n• 1-mark MCQ: max 1 min; 2-mark MCQ: 2.5 min; 2-mark NAT: 3 min\n• Skip unfamiliar questions; come back if time left\n• Maintain ONE-page formula sheet per subject, revise daily in last week\n\nPSU recruitment: Most PSUs (IOCL, BHEL, NTPC, ONGC, GAIL, HPCL, BPCL, NLC, EIL, MDL, NHPC, SAIL, PGCIL) recruit through GATE CSE/EE/ME — same prep. Discipline-wise cut-off varies; check official notifications.\n\nBooks:\n• Algorithms — Cormen (CLRS), Sahni\n• OS — Galvin, Tanenbaum\n• DBMS — Korth, Navathe\n• Networks — Forouzan, Tanenbaum\n• TOC — Ullman/Hopcroft, Peter Linz\n• COA — Mano, Patterson-Hennessy\n• Compiler — Aho/Ullman (Dragon Book)\n• Discrete — Rosen\n\nOnline: NPTEL, GATE Overflow (PYQ archive), GeeksforGeeks, Made Easy notes.",
      keyPoints: [
        "PYQ-driven prep is the #1 differentiator — last 10 years repeat heavily",
        "Maintain an error log: every wrong question categorised (silly / concept / time)",
        "Spaced repetition for formulas using Anki / index cards in last 10 days",
        "Mock test frequency: 1 sectional / 3 days, 1 full mock / week",
        "Don't start a new subject in last 5 days — only revise + PYQs",
      ],
    },
  ],
};
