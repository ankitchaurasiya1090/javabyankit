export type LCProblem = {
  name: string;
  difficulty: "Easy" | "Medium" | "Hard";
  url: string;
  approach: string;
};

export type LCPattern = {
  id: string;
  name: string;
  emoji: string;
  tagline: string;
  theory: string;
  whenToUse: string[];
  template: string;
  complexity: { time: string; space: string };
  problems: LCProblem[];
};

export const leetcodePatterns: LCPattern[] = [
  {
    id: "two-pointers",
    name: "Two Pointers",
    emoji: "👉👈",
    tagline: "Two indices traversing a sequence to shrink the search space.",
    theory:
      "The Two Pointers technique uses two indices (often start & end, or slow & fast) that move toward or with each other through a sorted array, string, or linked list. Instead of nested loops giving O(n²), you reduce to O(n) by deciding which pointer to advance based on the current state. It thrives on monotonic structure — sorted arrays, palindromes, and partitioning problems.",
    whenToUse: [
      "Array/string is sorted or can be sorted",
      "Searching for a pair, triplet, or subarray with a target property",
      "Reversing or partitioning in place",
      "Palindrome / anagram style checks",
    ],
    template: `int l = 0, r = n - 1;
while (l < r) {
  int sum = a[l] + a[r];
  if (sum == target) return {l, r};
  else if (sum < target) l++;
  else r--;
}`,
    complexity: { time: "O(n)", space: "O(1)" },
    problems: [
      { name: "Two Sum II - Sorted Array", difficulty: "Medium", url: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/", approach: "Move l right if sum<target, r left if sum>target." },
      { name: "3Sum", difficulty: "Medium", url: "https://leetcode.com/problems/3sum/", approach: "Sort, fix one element, two-pointer the rest, skip duplicates." },
      { name: "Container With Most Water", difficulty: "Medium", url: "https://leetcode.com/problems/container-with-most-water/", approach: "Shrink the side with the smaller height — area only grows by improving the bottleneck." },
      { name: "Valid Palindrome", difficulty: "Easy", url: "https://leetcode.com/problems/valid-palindrome/", approach: "Skip non-alphanumerics, compare lowercased chars from both ends." },
      { name: "Trapping Rain Water", difficulty: "Hard", url: "https://leetcode.com/problems/trapping-rain-water/", approach: "Track leftMax & rightMax; water above shorter side = max - h[i]." },
    ],
  },
  {
    id: "sliding-window",
    name: "Sliding Window",
    emoji: "🪟",
    tagline: "Maintain a moving range to compute aggregates in O(n).",
    theory:
      "A window [l..r] slides over a contiguous segment, expanding by moving r and contracting by moving l. You incrementally update an aggregate (sum, count, hashmap) instead of recomputing it. Variants: fixed-size windows for averages/max sum, and variable-size windows for 'longest/shortest substring with constraint X'.",
    whenToUse: [
      "Contiguous subarray / substring questions",
      "Longest / shortest segment satisfying a constraint",
      "Anagram, distinct character, or frequency problems",
    ],
    template: `int l = 0, best = 0;
Map<Character,Integer> freq = new HashMap<>();
for (int r = 0; r < s.length(); r++) {
  freq.merge(s.charAt(r), 1, Integer::sum);
  while (!valid(freq)) {
    char c = s.charAt(l++);
    if (freq.merge(c, -1, Integer::sum) == 0) freq.remove(c);
  }
  best = Math.max(best, r - l + 1);
}`,
    complexity: { time: "O(n)", space: "O(k) for charset" },
    problems: [
      { name: "Longest Substring Without Repeating Characters", difficulty: "Medium", url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/", approach: "Shrink window when a repeated char enters the map." },
      { name: "Minimum Window Substring", difficulty: "Hard", url: "https://leetcode.com/problems/minimum-window-substring/", approach: "Expand to satisfy needed counts, then contract while still valid." },
      { name: "Permutation in String", difficulty: "Medium", url: "https://leetcode.com/problems/permutation-in-string/", approach: "Fixed window of size |s1|, compare freq arrays." },
      { name: "Longest Repeating Character Replacement", difficulty: "Medium", url: "https://leetcode.com/problems/longest-repeating-character-replacement/", approach: "Window valid if (len - maxFreq) <= k." },
      { name: "Sliding Window Maximum", difficulty: "Hard", url: "https://leetcode.com/problems/sliding-window-maximum/", approach: "Monotonic deque keeping indices in decreasing order." },
    ],
  },
  {
    id: "fast-slow",
    name: "Fast & Slow Pointers",
    emoji: "🐢🐇",
    tagline: "Detect cycles and midpoints with two speeds.",
    theory:
      "Also called Floyd's Tortoise & Hare. Two pointers move at different speeds (typically 1x and 2x). If a cycle exists, fast eventually meets slow. Beyond cycle detection, the technique finds midpoints of linked lists, the start of a cycle, and 'happy number' style functional iterations.",
    whenToUse: [
      "Linked list cycle detection / cycle entrance",
      "Find middle of a linked list",
      "Detect repetition in a function (happy number)",
      "Palindromic linked list (find middle, reverse second half)",
    ],
    template: `ListNode slow = head, fast = head;
while (fast != null && fast.next != null) {
  slow = slow.next;
  fast = fast.next.next;
  if (slow == fast) return true; // cycle
}`,
    complexity: { time: "O(n)", space: "O(1)" },
    problems: [
      { name: "Linked List Cycle", difficulty: "Easy", url: "https://leetcode.com/problems/linked-list-cycle/", approach: "Tortoise & hare meeting confirms a cycle." },
      { name: "Linked List Cycle II", difficulty: "Medium", url: "https://leetcode.com/problems/linked-list-cycle-ii/", approach: "After meeting, reset one pointer to head; both move 1-step until they meet at cycle start." },
      { name: "Middle of the Linked List", difficulty: "Easy", url: "https://leetcode.com/problems/middle-of-the-linked-list/", approach: "When fast reaches end, slow is the middle." },
      { name: "Happy Number", difficulty: "Easy", url: "https://leetcode.com/problems/happy-number/", approach: "Treat squared-digit-sum as a sequence; cycle ⇒ not happy." },
      { name: "Palindrome Linked List", difficulty: "Easy", url: "https://leetcode.com/problems/palindrome-linked-list/", approach: "Find middle, reverse second half, compare." },
    ],
  },
  {
    id: "merge-intervals",
    name: "Merge Intervals",
    emoji: "📊",
    tagline: "Sort by start, then sweep and combine overlaps.",
    theory:
      "Interval problems usually start with sorting by the start time. You then sweep left to right, merging when the current interval overlaps with the last accepted one (current.start <= last.end). The same scaffolding solves insertion, free-time, room-allocation, and conflict-detection problems.",
    whenToUse: [
      "Calendar / meeting overlap",
      "Merging schedules, ranges, or segments",
      "Counting required resources (rooms, CPUs)",
    ],
    template: `Arrays.sort(intervals, (a,b) -> a[0]-b[0]);
List<int[]> out = new ArrayList<>();
for (int[] x : intervals) {
  if (out.isEmpty() || out.get(out.size()-1)[1] < x[0]) out.add(x);
  else out.get(out.size()-1)[1] = Math.max(out.get(out.size()-1)[1], x[1]);
}`,
    complexity: { time: "O(n log n)", space: "O(n)" },
    problems: [
      { name: "Merge Intervals", difficulty: "Medium", url: "https://leetcode.com/problems/merge-intervals/", approach: "Sort by start, merge while overlapping." },
      { name: "Insert Interval", difficulty: "Medium", url: "https://leetcode.com/problems/insert-interval/", approach: "Add all intervals before, merge overlapping, add rest." },
      { name: "Non-overlapping Intervals", difficulty: "Medium", url: "https://leetcode.com/problems/non-overlapping-intervals/", approach: "Sort by end; greedily keep earliest-ending intervals." },
      { name: "Meeting Rooms II", difficulty: "Medium", url: "https://leetcode.com/problems/meeting-rooms-ii/", approach: "Min-heap of end times, or sort starts & ends separately." },
      { name: "Employee Free Time", difficulty: "Hard", url: "https://leetcode.com/problems/employee-free-time/", approach: "Merge all schedules, gaps between merged intervals = free time." },
    ],
  },
  {
    id: "binary-search",
    name: "Modified Binary Search",
    emoji: "🔍",
    tagline: "Search a monotonic predicate in O(log n).",
    theory:
      "Binary search works whenever you can express the answer as the smallest/largest value where a boolean predicate p(x) flips from false to true. Beyond sorted arrays, this 'binary search on the answer' solves min-max problems, capacity allocation, and rotated arrays. Master the 'l < r' invariant and pick mid = l + (r-l)/2 to avoid overflow.",
    whenToUse: [
      "Sorted / rotated sorted arrays",
      "Find boundary (first/last occurrence)",
      "'Smallest x such that f(x) is feasible'",
      "Search in 2D matrix with sorted rows/cols",
    ],
    template: `int l = 0, r = n;            // search on answer
while (l < r) {
  int m = l + (r - l) / 2;
  if (feasible(m)) r = m;
  else l = m + 1;
}
return l;`,
    complexity: { time: "O(log n) per search", space: "O(1)" },
    problems: [
      { name: "Binary Search", difficulty: "Easy", url: "https://leetcode.com/problems/binary-search/", approach: "Classic l<=r template." },
      { name: "Search in Rotated Sorted Array", difficulty: "Medium", url: "https://leetcode.com/problems/search-in-rotated-sorted-array/", approach: "Decide which half is sorted; check if target lies in it." },
      { name: "Find Minimum in Rotated Sorted Array", difficulty: "Medium", url: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/", approach: "Compare a[mid] with a[r] to find the unsorted half." },
      { name: "Koko Eating Bananas", difficulty: "Medium", url: "https://leetcode.com/problems/koko-eating-bananas/", approach: "Binary search on speed k; smallest k where total hours <= h." },
      { name: "Median of Two Sorted Arrays", difficulty: "Hard", url: "https://leetcode.com/problems/median-of-two-sorted-arrays/", approach: "Binary search the partition on the shorter array." },
    ],
  },
  {
    id: "tree-bfs",
    name: "Tree BFS",
    emoji: "🌲",
    tagline: "Level-order traversal with a queue.",
    theory:
      "BFS explores a tree level by level using a FIFO queue. Tracking the size of the queue at the start of each level lets you group nodes per level — the basis for level-order, zigzag, right-side view, and minimum-depth problems. Memory is proportional to the widest level.",
    whenToUse: [
      "Level-order processing or per-level aggregation",
      "Shortest path in an unweighted graph/tree",
      "Right/left side view, average per level",
    ],
    template: `Queue<TreeNode> q = new ArrayDeque<>();
q.offer(root);
while (!q.isEmpty()) {
  int sz = q.size();
  for (int i = 0; i < sz; i++) {
    TreeNode n = q.poll();
    if (n.left != null) q.offer(n.left);
    if (n.right != null) q.offer(n.right);
  }
}`,
    complexity: { time: "O(n)", space: "O(w) width" },
    problems: [
      { name: "Binary Tree Level Order Traversal", difficulty: "Medium", url: "https://leetcode.com/problems/binary-tree-level-order-traversal/", approach: "Queue + size-per-level trick." },
      { name: "Binary Tree Zigzag Level Order Traversal", difficulty: "Medium", url: "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/", approach: "Reverse alternating levels with a flag." },
      { name: "Binary Tree Right Side View", difficulty: "Medium", url: "https://leetcode.com/problems/binary-tree-right-side-view/", approach: "Take the last node of each BFS level." },
      { name: "Minimum Depth of Binary Tree", difficulty: "Easy", url: "https://leetcode.com/problems/minimum-depth-of-binary-tree/", approach: "Return depth on first leaf encountered in BFS." },
      { name: "Word Ladder", difficulty: "Hard", url: "https://leetcode.com/problems/word-ladder/", approach: "BFS over words; neighbors differ by 1 letter." },
    ],
  },
  {
    id: "tree-dfs",
    name: "Tree DFS / Recursion",
    emoji: "🌳",
    tagline: "Recurse down each branch and combine results.",
    theory:
      "Depth-first traversal (preorder/inorder/postorder) is the workhorse for tree problems. Many solutions follow the 'return something useful from each subtree, combine at the parent' pattern. For path-sum or diameter problems, you often track a global answer while returning a different value (e.g., one-sided depth).",
    whenToUse: [
      "Path sum / root-to-leaf questions",
      "Subtree property aggregation (height, balance, diameter)",
      "BST validation, LCA",
      "Serialization / deserialization",
    ],
    template: `int dfs(TreeNode n) {
  if (n == null) return 0;
  int L = dfs(n.left), R = dfs(n.right);
  ans = Math.max(ans, L + R);  // diameter
  return 1 + Math.max(L, R);
}`,
    complexity: { time: "O(n)", space: "O(h) recursion" },
    problems: [
      { name: "Maximum Depth of Binary Tree", difficulty: "Easy", url: "https://leetcode.com/problems/maximum-depth-of-binary-tree/", approach: "1 + max(left, right)." },
      { name: "Diameter of Binary Tree", difficulty: "Easy", url: "https://leetcode.com/problems/diameter-of-binary-tree/", approach: "Return depth, update answer with L + R." },
      { name: "Validate Binary Search Tree", difficulty: "Medium", url: "https://leetcode.com/problems/validate-binary-search-tree/", approach: "Carry (min, max) bounds down the recursion." },
      { name: "Lowest Common Ancestor of a BT", difficulty: "Medium", url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/", approach: "Return non-null from both sides ⇒ current node is LCA." },
      { name: "Binary Tree Maximum Path Sum", difficulty: "Hard", url: "https://leetcode.com/problems/binary-tree-maximum-path-sum/", approach: "Return max one-sided gain; track global L+R+val." },
    ],
  },
  {
    id: "backtracking",
    name: "Backtracking",
    emoji: "🧩",
    tagline: "Build candidates incrementally, undo on dead ends.",
    theory:
      "Backtracking is DFS over the implicit tree of partial solutions. You make a choice, recurse, then undo the choice. Pruning (skipping branches that cannot lead to valid answers) is what makes it tractable. It powers permutations/combinations/subsets, N-Queens, Sudoku, and word-search problems.",
    whenToUse: [
      "Generate all permutations/combinations/subsets",
      "Constraint-satisfaction puzzles (Sudoku, N-Queens)",
      "Path/word search in grids",
      "Partitioning into valid groups",
    ],
    template: `void backtrack(List<Integer> path, int start) {
  result.add(new ArrayList<>(path));
  for (int i = start; i < nums.length; i++) {
    path.add(nums[i]);
    backtrack(path, i + 1);
    path.remove(path.size() - 1);
  }
}`,
    complexity: { time: "Exponential", space: "O(depth)" },
    problems: [
      { name: "Subsets", difficulty: "Medium", url: "https://leetcode.com/problems/subsets/", approach: "Include/exclude each element via recursion." },
      { name: "Permutations", difficulty: "Medium", url: "https://leetcode.com/problems/permutations/", approach: "Swap-in-place or used[] flag." },
      { name: "Combination Sum", difficulty: "Medium", url: "https://leetcode.com/problems/combination-sum/", approach: "Reuse same index to allow repeats; prune when sum exceeds target." },
      { name: "Word Search", difficulty: "Medium", url: "https://leetcode.com/problems/word-search/", approach: "DFS from each cell, mark visited, undo on return." },
      { name: "N-Queens", difficulty: "Hard", url: "https://leetcode.com/problems/n-queens/", approach: "Track used cols + diagonals as sets for O(1) checks." },
    ],
  },
  {
    id: "dp",
    name: "Dynamic Programming",
    emoji: "🧠",
    tagline: "Solve overlapping subproblems with memoization.",
    theory:
      "DP applies when a problem has optimal substructure (best answer composed of best subanswers) and overlapping subproblems (same state recomputed). Two flavors: top-down (recursion + memo) and bottom-up (tabulation). Define the state crisply: 'dp[i] = best answer considering first i items'. Common families: 1D linear, knapsack, LIS, edit distance, interval DP, bitmask DP.",
    whenToUse: [
      "Counting / optimization with overlapping subproblems",
      "'Min/Max ways to ...' or 'Number of ways to ...'",
      "Sequence alignment, partitions, paths in grids",
    ],
    template: `int[] dp = new int[n + 1];
dp[0] = 1;
for (int i = 1; i <= n; i++)
  for (int c : coins)
    if (i >= c) dp[i] += dp[i - c];`,
    complexity: { time: "O(states × transitions)", space: "O(states)" },
    problems: [
      { name: "Climbing Stairs", difficulty: "Easy", url: "https://leetcode.com/problems/climbing-stairs/", approach: "Fibonacci recurrence dp[i]=dp[i-1]+dp[i-2]." },
      { name: "House Robber", difficulty: "Medium", url: "https://leetcode.com/problems/house-robber/", approach: "dp[i]=max(dp[i-1], dp[i-2]+nums[i])." },
      { name: "Coin Change", difficulty: "Medium", url: "https://leetcode.com/problems/coin-change/", approach: "Unbounded knapsack: dp[a]=min(dp[a-c]+1)." },
      { name: "Longest Increasing Subsequence", difficulty: "Medium", url: "https://leetcode.com/problems/longest-increasing-subsequence/", approach: "Patience sorting with binary search ⇒ O(n log n)." },
      { name: "Edit Distance", difficulty: "Hard", url: "https://leetcode.com/problems/edit-distance/", approach: "2D DP over prefixes; min(insert, delete, replace)+1." },
    ],
  },
  {
    id: "graph",
    name: "Graph Traversal & Topological Sort",
    emoji: "🕸️",
    tagline: "BFS / DFS on adjacency lists; order with in-degrees.",
    theory:
      "Most graph problems boil down to choosing the right traversal: BFS for shortest paths in unweighted graphs, DFS for connectivity / cycle detection / topo order. Topological sort (Kahn's algorithm) processes nodes with in-degree 0 in waves and is the canonical approach for course-schedule and dependency-resolution problems.",
    whenToUse: [
      "Course / build dependency ordering",
      "Cycle detection in directed graphs",
      "Connected components, islands",
      "Shortest path in unweighted graph",
    ],
    template: `Queue<Integer> q = new ArrayDeque<>();
for (int i = 0; i < n; i++) if (indeg[i] == 0) q.offer(i);
while (!q.isEmpty()) {
  int u = q.poll(); order.add(u);
  for (int v : adj.get(u))
    if (--indeg[v] == 0) q.offer(v);
}`,
    complexity: { time: "O(V + E)", space: "O(V + E)" },
    problems: [
      { name: "Number of Islands", difficulty: "Medium", url: "https://leetcode.com/problems/number-of-islands/", approach: "DFS/BFS flood-fill; count starting cells." },
      { name: "Course Schedule", difficulty: "Medium", url: "https://leetcode.com/problems/course-schedule/", approach: "Detect cycle via Kahn's algorithm or DFS coloring." },
      { name: "Course Schedule II", difficulty: "Medium", url: "https://leetcode.com/problems/course-schedule-ii/", approach: "Same as above, return processing order." },
      { name: "Clone Graph", difficulty: "Medium", url: "https://leetcode.com/problems/clone-graph/", approach: "DFS with hash map old→new node." },
      { name: "Word Ladder", difficulty: "Hard", url: "https://leetcode.com/problems/word-ladder/", approach: "BFS treating each word as a node." },
    ],
  },
  {
    id: "heap",
    name: "Top-K / Heap",
    emoji: "🏆",
    tagline: "Maintain best-K elements with a priority queue.",
    theory:
      "When you need the K largest/smallest/most-frequent elements, a heap of size K runs in O(n log k) — better than full sorting. Use a min-heap for top-K largest (evict the smallest of the top-K). 'Two heaps' (max-heap of lower half + min-heap of upper half) finds running medians in O(log n) per insert.",
    whenToUse: [
      "Top-K elements / frequencies",
      "Running median / streaming statistics",
      "Schedule with greedy 'take-largest-next'",
      "K-way merge of sorted lists",
    ],
    template: `PriorityQueue<Integer> pq = new PriorityQueue<>(); // min-heap
for (int x : arr) {
  pq.offer(x);
  if (pq.size() > k) pq.poll();
}
return pq.peek(); // kth largest`,
    complexity: { time: "O(n log k)", space: "O(k)" },
    problems: [
      { name: "Kth Largest Element in an Array", difficulty: "Medium", url: "https://leetcode.com/problems/kth-largest-element-in-an-array/", approach: "Min-heap of size k; final peek is the answer." },
      { name: "Top K Frequent Elements", difficulty: "Medium", url: "https://leetcode.com/problems/top-k-frequent-elements/", approach: "Frequency map + bucket sort or min-heap by freq." },
      { name: "Find Median from Data Stream", difficulty: "Hard", url: "https://leetcode.com/problems/find-median-from-data-stream/", approach: "Two heaps balanced within size 1 of each other." },
      { name: "Merge k Sorted Lists", difficulty: "Hard", url: "https://leetcode.com/problems/merge-k-sorted-lists/", approach: "Min-heap of list heads, pop & advance." },
      { name: "Reorganize String", difficulty: "Medium", url: "https://leetcode.com/problems/reorganize-string/", approach: "Greedy: always pick the most frequent char different from last placed." },
    ],
  },
  {
    id: "monotonic-stack",
    name: "Monotonic Stack",
    emoji: "📚",
    tagline: "Stack maintained in sorted order for next-greater/smaller queries.",
    theory:
      "A monotonic stack keeps elements in strictly increasing or decreasing order. When a new element violates the order, you pop elements off — at that moment, the new element is their 'next greater' or 'next smaller'. Each element is pushed and popped at most once ⇒ amortized O(n) for problems that look like O(n²).",
    whenToUse: [
      "Next greater / next smaller element",
      "Largest rectangle in histogram",
      "Daily temperatures / stock spans",
      "Building skyline / trapping rain water",
    ],
    template: `Deque<Integer> st = new ArrayDeque<>();
int[] ans = new int[n];
for (int i = 0; i < n; i++) {
  while (!st.isEmpty() && a[st.peek()] < a[i])
    ans[st.pop()] = i;            // next greater index
  st.push(i);
}`,
    complexity: { time: "O(n)", space: "O(n)" },
    problems: [
      { name: "Daily Temperatures", difficulty: "Medium", url: "https://leetcode.com/problems/daily-temperatures/", approach: "Decreasing stack of indices; pop when warmer day arrives." },
      { name: "Next Greater Element II", difficulty: "Medium", url: "https://leetcode.com/problems/next-greater-element-ii/", approach: "Iterate the array twice (mod n) to handle circularity." },
      { name: "Largest Rectangle in Histogram", difficulty: "Hard", url: "https://leetcode.com/problems/largest-rectangle-in-histogram/", approach: "Increasing stack; on pop, width = i - stack.top - 1." },
      { name: "Trapping Rain Water", difficulty: "Hard", url: "https://leetcode.com/problems/trapping-rain-water/", approach: "Decreasing stack capturing water on each pop." },
      { name: "Sum of Subarray Minimums", difficulty: "Medium", url: "https://leetcode.com/problems/sum-of-subarray-minimums/", approach: "Use NSL/NSR with monotonic stack to count contributions." },
    ],
  },
  {
    id: "union-find",
    name: "Union-Find (DSU)",
    emoji: "🔗",
    tagline: "Near O(1) merge & connectivity queries.",
    theory:
      "Disjoint Set Union maintains a forest where each set is represented by a root. With path compression + union by rank, find/union run in inverse-Ackermann time — effectively constant. It is the go-to data structure for dynamic connectivity, Kruskal's MST, and 'how many groups remain' problems.",
    whenToUse: [
      "Counting connected components dynamically",
      "Detecting cycles in an undirected graph",
      "Kruskal's minimum spanning tree",
      "Account merge / friend circles / redundant connections",
    ],
    template: `int[] p, r;
int find(int x){ return p[x]==x?x:(p[x]=find(p[x])); }
void union(int a,int b){
  int ra=find(a), rb=find(b);
  if (ra==rb) return;
  if (r[ra]<r[rb]) { int t=ra; ra=rb; rb=t; }
  p[rb]=ra;
  if (r[ra]==r[rb]) r[ra]++;
}`,
    complexity: { time: "O(α(n)) per op", space: "O(n)" },
    problems: [
      { name: "Number of Provinces", difficulty: "Medium", url: "https://leetcode.com/problems/number-of-provinces/", approach: "Union all directly-connected pairs; count distinct roots." },
      { name: "Redundant Connection", difficulty: "Medium", url: "https://leetcode.com/problems/redundant-connection/", approach: "Edge whose endpoints already share a root is the redundant one." },
      { name: "Accounts Merge", difficulty: "Medium", url: "https://leetcode.com/problems/accounts-merge/", approach: "Map each email to an id, union emails of the same account." },
      { name: "Number of Islands II", difficulty: "Hard", url: "https://leetcode.com/problems/number-of-islands-ii/", approach: "Add land cells one by one; union with neighbors." },
      { name: "Most Stones Removed", difficulty: "Medium", url: "https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/", approach: "Union stones sharing row/col; answer = n - components." },
    ],
  },
  {
    id: "trie",
    name: "Trie (Prefix Tree)",
    emoji: "🌿",
    tagline: "Tree of characters for prefix-based queries.",
    theory:
      "A Trie stores strings character-by-character along edges. Lookup, insert, and prefix-search all run in O(L) where L is the word length, independent of dictionary size. It powers autocomplete, spellcheckers, IP routing, and word-search-on-grid problems where pruning by prefix is critical.",
    whenToUse: [
      "Autocomplete / prefix queries",
      "Word search across a board",
      "Replace words / longest common prefix",
      "Bitwise tries for max-XOR problems",
    ],
    template: `class Node { Node[] ch = new Node[26]; boolean end; }
void insert(String w){
  Node n = root;
  for (char c : w.toCharArray()) {
    int i = c - 'a';
    if (n.ch[i] == null) n.ch[i] = new Node();
    n = n.ch[i];
  }
  n.end = true;
}`,
    complexity: { time: "O(L) per op", space: "O(N·L)" },
    problems: [
      { name: "Implement Trie (Prefix Tree)", difficulty: "Medium", url: "https://leetcode.com/problems/implement-trie-prefix-tree/", approach: "Standard 26-child node implementation." },
      { name: "Design Add and Search Words", difficulty: "Medium", url: "https://leetcode.com/problems/design-add-and-search-words-data-structure/", approach: "DFS through Trie, '.' branches into all children." },
      { name: "Word Search II", difficulty: "Hard", url: "https://leetcode.com/problems/word-search-ii/", approach: "Build Trie from words; DFS the board pruning by Trie." },
      { name: "Replace Words", difficulty: "Medium", url: "https://leetcode.com/problems/replace-words/", approach: "Walk word in Trie, replace at first end-of-word." },
      { name: "Maximum XOR of Two Numbers", difficulty: "Medium", url: "https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/", approach: "Bit-Trie: for each number, greedily pick the opposite bit." },
    ],
  },
  {
    id: "bit",
    name: "Bit Manipulation",
    emoji: "🧮",
    tagline: "Use bitwise tricks for O(1) sets and arithmetic.",
    theory:
      "Bit operations let you treat integers as compact sets and perform many operations in a single CPU instruction. Classic identities: x & (x-1) clears the lowest set bit, x ^ x = 0 (XOR cancels duplicates), 1 << k toggles a bit. Bitmask DP encodes 'which subset is taken' as an integer key.",
    whenToUse: [
      "Find the unique element among duplicates",
      "Subset enumeration via bitmasks",
      "Toggle / count bits efficiently",
      "Power-of-two checks, parity, swaps",
    ],
    template: `// XOR all → duplicates cancel, single remains
int x = 0;
for (int v : nums) x ^= v;
return x;`,
    complexity: { time: "O(n)", space: "O(1)" },
    problems: [
      { name: "Single Number", difficulty: "Easy", url: "https://leetcode.com/problems/single-number/", approach: "XOR everything; pairs cancel." },
      { name: "Number of 1 Bits", difficulty: "Easy", url: "https://leetcode.com/problems/number-of-1-bits/", approach: "Repeatedly do n &= n-1 and count." },
      { name: "Counting Bits", difficulty: "Easy", url: "https://leetcode.com/problems/counting-bits/", approach: "dp[i] = dp[i>>1] + (i & 1)." },
      { name: "Single Number III", difficulty: "Medium", url: "https://leetcode.com/problems/single-number-iii/", approach: "XOR all, isolate a differing bit, partition into two groups." },
      { name: "Maximum Product of Word Lengths", difficulty: "Medium", url: "https://leetcode.com/problems/maximum-product-of-word-lengths/", approach: "Encode each word as a 26-bit mask; check mask AND == 0." },
    ],
  },
  {
    id: "cyclic-sort",
    name: "Cyclic Sort",
    emoji: "🔄",
    tagline: "Place each number at its index — O(n) without extra space.",
    theory:
      "When the input is an array of n integers from a known range like [1..n] or [0..n], you can sort it in place by repeatedly swapping nums[i] with nums[nums[i]-1] until each value sits at its target index. Once sorted, any index whose value doesn't match reveals the missing/duplicate number in O(1).",
    whenToUse: [
      "Array contains numbers in a known small range (1..n or 0..n)",
      "Find missing, duplicate, or smallest missing positive",
      "You want O(1) extra space",
    ],
    template: `int i = 0;
while (i < nums.length) {
    int correct = nums[i] - 1;          // target index for nums[i]
    if (nums[i] > 0 && nums[i] <= nums.length && nums[i] != nums[correct]) {
        int t = nums[i]; nums[i] = nums[correct]; nums[correct] = t;
    } else i++;
}`,
    complexity: { time: "O(n)", space: "O(1)" },
    problems: [
      { name: "Missing Number", difficulty: "Easy", url: "https://leetcode.com/problems/missing-number/", approach: "Cyclic sort, then find index where i != nums[i]." },
      { name: "Find All Numbers Disappeared in an Array", difficulty: "Easy", url: "https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/", approach: "After cyclic sort, indices with mismatch are missing." },
      { name: "Find the Duplicate Number", difficulty: "Medium", url: "https://leetcode.com/problems/find-the-duplicate-number/", approach: "Cyclic sort (or Floyd's cycle on index graph)." },
      { name: "First Missing Positive", difficulty: "Hard", url: "https://leetcode.com/problems/first-missing-positive/", approach: "Place each positive ≤n at its slot; first mismatch is the answer." },
      { name: "Find All Duplicates in an Array", difficulty: "Medium", url: "https://leetcode.com/problems/find-all-duplicates-in-an-array/", approach: "Cyclic sort, collect i where nums[i] != i+1." },
    ],
  },
  {
    id: "ll-reverse",
    name: "In-Place Linked List Reversal",
    emoji: "🔗",
    tagline: "Rewire next pointers without extra memory.",
    theory:
      "Reversing a linked list (or sub-list) in place uses three pointers: prev, curr, next. Walk the list once, flipping curr.next to point at prev. Many advanced problems (reverse in k-groups, reorder list, palindrome check) are just clever applications of this primitive.",
    whenToUse: [
      "Reverse a whole list or a contiguous segment",
      "Reverse k-nodes at a time",
      "Need O(1) extra space (no stack/recursion)",
    ],
    template: `ListNode prev = null, curr = head;
while (curr != null) {
    ListNode next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
}
return prev;`,
    complexity: { time: "O(n)", space: "O(1)" },
    problems: [
      { name: "Reverse Linked List", difficulty: "Easy", url: "https://leetcode.com/problems/reverse-linked-list/", approach: "Iterative prev/curr/next swap." },
      { name: "Reverse Linked List II", difficulty: "Medium", url: "https://leetcode.com/problems/reverse-linked-list-ii/", approach: "Walk to position left, reverse left..right, splice back." },
      { name: "Reverse Nodes in k-Group", difficulty: "Hard", url: "https://leetcode.com/problems/reverse-nodes-in-k-group/", approach: "Reverse each k-group; tie the tail of one group to head of next." },
      { name: "Swap Nodes in Pairs", difficulty: "Medium", url: "https://leetcode.com/problems/swap-nodes-in-pairs/", approach: "Special k=2 reversal with a dummy head." },
      { name: "Reorder List", difficulty: "Medium", url: "https://leetcode.com/problems/reorder-list/", approach: "Find middle, reverse second half, interleave." },
    ],
  },
  {
    id: "kway-merge",
    name: "K-Way Merge",
    emoji: "🪢",
    tagline: "Merge K sorted streams via a min-heap.",
    theory:
      "When you need a unified sorted output from K sorted lists/arrays/streams, push the head of each list into a min-heap. Pop the smallest, append to result, push that list's next element. Generalizes the classic 2-way merge of merge-sort.",
    whenToUse: [
      "Merge K sorted lists/arrays/iterators",
      "Find Kth smallest across sorted matrix/lists",
      "External sort / streaming top-K with sorted shards",
    ],
    template: `PriorityQueue<int[]> pq = new PriorityQueue<>((a,b)->a[0]-b[0]);
for (int i = 0; i < k; i++)
    if (lists[i] != null) pq.offer(new int[]{lists[i].val, i});
while (!pq.isEmpty()) {
    int[] top = pq.poll();
    out.add(top[0]);
    ListNode nxt = lists[top[1]] = lists[top[1]].next;
    if (nxt != null) pq.offer(new int[]{nxt.val, top[1]});
}`,
    complexity: { time: "O(N log K)", space: "O(K)" },
    problems: [
      { name: "Merge k Sorted Lists", difficulty: "Hard", url: "https://leetcode.com/problems/merge-k-sorted-lists/", approach: "Min-heap of list heads." },
      { name: "Kth Smallest Element in a Sorted Matrix", difficulty: "Medium", url: "https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/", approach: "Heap of (val, row, col); pop K times." },
      { name: "Find K Pairs with Smallest Sums", difficulty: "Medium", url: "https://leetcode.com/problems/find-k-pairs-with-smallest-sums/", approach: "Push (nums1[i]+nums2[0], i, 0); pop and push next col." },
      { name: "Smallest Range Covering Elements from K Lists", difficulty: "Hard", url: "https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/", approach: "Heap of one element from each list, track current max." },
      { name: "Ugly Number II", difficulty: "Medium", url: "https://leetcode.com/problems/ugly-number-ii/", approach: "K-way merge of 2×, 3×, 5× streams." },
    ],
  },
  {
    id: "subsets",
    name: "Subsets / Power Set",
    emoji: "🧩",
    tagline: "Generate every combination via BFS or include/exclude DFS.",
    theory:
      "Many problems boil down to enumerating all subsets, permutations or combinations. The BFS approach starts with [[]] and, for each new element, clones every existing subset and appends the element to the clone — doubling the result. DFS achieves the same recursively. Permutations swap elements into each position.",
    whenToUse: [
      "Enumerate all subsets / combinations / permutations",
      "Generate strings with constraints (parentheses, palindromes)",
      "Problems whose solution space is exponential but small",
    ],
    template: `List<List<Integer>> res = new ArrayList<>();
res.add(new ArrayList<>());
for (int n : nums) {
    int size = res.size();
    for (int i = 0; i < size; i++) {
        List<Integer> sub = new ArrayList<>(res.get(i));
        sub.add(n);
        res.add(sub);
    }
}`,
    complexity: { time: "O(N · 2^N)", space: "O(N · 2^N)" },
    problems: [
      { name: "Subsets", difficulty: "Medium", url: "https://leetcode.com/problems/subsets/", approach: "BFS doubling or include/exclude DFS." },
      { name: "Subsets II (duplicates)", difficulty: "Medium", url: "https://leetcode.com/problems/subsets-ii/", approach: "Sort + only extend the newly added subsets when current = previous." },
      { name: "Permutations", difficulty: "Medium", url: "https://leetcode.com/problems/permutations/", approach: "BFS: insert next number at every position of existing perms." },
      { name: "Letter Case Permutation", difficulty: "Medium", url: "https://leetcode.com/problems/letter-case-permutation/", approach: "For each letter, branch into upper & lower case." },
      { name: "Generate Parentheses", difficulty: "Medium", url: "https://leetcode.com/problems/generate-parentheses/", approach: "DFS with counts of open/close used so far." },
    ],
  },
];
