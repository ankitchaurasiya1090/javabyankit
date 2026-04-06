import { ContentSection } from "./courseContent";

export const dsaAdvancedSections: ContentSection[] = [
  {
    title: "15. Trie (Prefix Tree)",
    content: `**What is a Trie?**
A Trie is a tree-like data structure used to store strings efficiently. Each node represents a character, and paths from root to nodes spell out words or prefixes.

**Why Use a Trie?**
- Search, insert, and prefix matching in O(L) where L = word length
- Much faster than HashSet for prefix-based queries
- Used in autocomplete, spell checkers, IP routing, and dictionary implementations

**Key Operations:**
1. **Insert:** Walk down from root, create nodes for missing characters
2. **Search:** Walk down, check if word ends at a node marked as end
3. **StartsWith:** Walk down, return true if path exists (no need for end marker)
4. **Delete:** Walk down, unmark end, clean up unused nodes

**Time Complexity:**
- Insert: O(L) where L = word length
- Search: O(L)
- Prefix Search: O(L)
- Space: O(ALPHABET_SIZE * L * N) where N = number of words

**Real-World Uses:**
- Google Search autocomplete
- Phone contact search
- Spell checking in text editors
- DNS lookup
- IP routing tables`,
    codeExample: `// Trie Implementation in Java
class TrieNode {
    TrieNode[] children = new TrieNode[26];
    boolean isEndOfWord = false;
    int prefixCount = 0; // Count words with this prefix
}

class Trie {
    private TrieNode root = new TrieNode();
    
    // INSERT a word - O(L) time
    public void insert(String word) {
        TrieNode node = root;
        for (char c : word.toCharArray()) {
            int idx = c - 'a';
            if (node.children[idx] == null) {
                node.children[idx] = new TrieNode();
            }
            node = node.children[idx];
            node.prefixCount++;
        }
        node.isEndOfWord = true;
    }
    
    // SEARCH for exact word - O(L) time
    public boolean search(String word) {
        TrieNode node = findNode(word);
        return node != null && node.isEndOfWord;
    }
    
    // Check if any word STARTS WITH prefix - O(L) time
    public boolean startsWith(String prefix) {
        return findNode(prefix) != null;
    }
    
    // COUNT words with given prefix
    public int countWordsWithPrefix(String prefix) {
        TrieNode node = findNode(prefix);
        return node == null ? 0 : node.prefixCount;
    }
    
    private TrieNode findNode(String word) {
        TrieNode node = root;
        for (char c : word.toCharArray()) {
            int idx = c - 'a';
            if (node.children[idx] == null) return null;
            node = node.children[idx];
        }
        return node;
    }
}

// Usage Example
public class TrieDemo {
    public static void main(String[] args) {
        Trie trie = new Trie();
        trie.insert("apple");
        trie.insert("app");
        trie.insert("application");
        trie.insert("banana");
        
        System.out.println(trie.search("apple"));       // true
        System.out.println(trie.search("app"));          // true
        System.out.println(trie.search("ap"));           // false
        System.out.println(trie.startsWith("app"));      // true
        System.out.println(trie.countWordsWithPrefix("app")); // 3
    }
}`,
    keyPoints: [
      "Trie provides O(L) search/insert where L = word length",
      "Each node has array of children (26 for lowercase English)",
      "isEndOfWord flag marks complete words vs prefixes",
      "Space-efficient for many words with shared prefixes",
      "Essential for autocomplete, spell check, and prefix matching problems",
      "Interview favorite: implement Trie, word search, autocomplete system"
    ]
  },
  {
    title: "16. Segment Tree & Binary Indexed Tree",
    content: `**Segment Tree:**
A tree-based data structure for efficient range queries and point updates on an array.

**When to Use:**
- Range Sum Query with updates
- Range Minimum/Maximum Query
- Count of elements in a range
- Any associative operation over ranges

**How it Works:**
1. Build: Recursively divide array into halves, store aggregates
2. Query: Combine results from overlapping segments
3. Update: Modify leaf and propagate changes up

**Time Complexity:**
- Build: O(n)
- Query: O(log n)
- Update: O(log n)
- Space: O(4n) ≈ O(n)

**Binary Indexed Tree (BIT / Fenwick Tree):**
A simpler alternative for prefix sum queries and point updates.
- Uses clever bit manipulation (n & -n)
- Update and query both O(log n)
- Space: O(n) - more memory efficient than Segment Tree
- Limitation: Only works for invertible operations (sum, XOR, not min/max)

**Comparison:**
| Feature | Segment Tree | BIT |
|---------|-------------|-----|
| Range Query | Any operation | Only invertible |
| Space | O(4n) | O(n) |
| Code Complexity | Higher | Lower |
| Lazy Propagation | Yes | Complex |`,
    codeExample: `// ====== SEGMENT TREE ======
class SegmentTree {
    int[] tree;
    int n;
    
    // Build segment tree from array - O(n)
    public SegmentTree(int[] arr) {
        n = arr.length;
        tree = new int[4 * n];
        build(arr, 0, 0, n - 1);
    }
    
    private void build(int[] arr, int node, int start, int end) {
        if (start == end) {
            tree[node] = arr[start];
        } else {
            int mid = (start + end) / 2;
            build(arr, 2 * node + 1, start, mid);
            build(arr, 2 * node + 2, mid + 1, end);
            tree[node] = tree[2 * node + 1] + tree[2 * node + 2];
        }
    }
    
    // Range Sum Query [l, r] - O(log n)
    public int query(int l, int r) {
        return query(0, 0, n - 1, l, r);
    }
    
    private int query(int node, int start, int end, int l, int r) {
        if (r < start || end < l) return 0;           // No overlap
        if (l <= start && end <= r) return tree[node]; // Total overlap
        int mid = (start + end) / 2;                   // Partial overlap
        return query(2*node+1, start, mid, l, r) 
             + query(2*node+2, mid+1, end, l, r);
    }
    
    // Point Update - O(log n)
    public void update(int idx, int val) {
        update(0, 0, n - 1, idx, val);
    }
    
    private void update(int node, int start, int end, int idx, int val) {
        if (start == end) {
            tree[node] = val;
        } else {
            int mid = (start + end) / 2;
            if (idx <= mid) update(2*node+1, start, mid, idx, val);
            else update(2*node+2, mid+1, end, idx, val);
            tree[node] = tree[2*node+1] + tree[2*node+2];
        }
    }
}

// ====== BINARY INDEXED TREE (FENWICK TREE) ======
class BIT {
    int[] bit;
    int n;
    
    public BIT(int n) {
        this.n = n;
        bit = new int[n + 1];
    }
    
    // Point Update - O(log n)
    public void update(int i, int delta) {
        for (i++; i <= n; i += i & (-i))
            bit[i] += delta;
    }
    
    // Prefix Sum [0, i] - O(log n)
    public int query(int i) {
        int sum = 0;
        for (i++; i > 0; i -= i & (-i))
            sum += bit[i];
        return sum;
    }
    
    // Range Sum [l, r] - O(log n)
    public int rangeQuery(int l, int r) {
        return query(r) - (l > 0 ? query(l - 1) : 0);
    }
}

// Usage
public class Demo {
    public static void main(String[] args) {
        int[] arr = {1, 3, 5, 7, 9, 11};
        
        // Segment Tree
        SegmentTree st = new SegmentTree(arr);
        System.out.println(st.query(1, 3)); // 15 (3+5+7)
        st.update(2, 10); // arr[2] = 10
        System.out.println(st.query(1, 3)); // 20 (3+10+7)
        
        // BIT
        BIT bit = new BIT(arr.length);
        for (int i = 0; i < arr.length; i++) bit.update(i, arr[i]);
        System.out.println(bit.rangeQuery(1, 3)); // 15
    }
}`,
    keyPoints: [
      "Segment Tree: O(log n) range queries and updates for any operation",
      "BIT/Fenwick: O(log n) prefix sums with simpler code and less space",
      "Segment Tree supports lazy propagation for range updates",
      "BIT uses bit manipulation: i & (-i) gives lowest set bit",
      "Choose Segment Tree for min/max queries, BIT for sum/XOR queries",
      "Common in competitive programming and interview problems"
    ]
  },
  {
    title: "17. String Algorithms",
    content: `**Essential String Algorithms for Interviews:**

**1. KMP (Knuth-Morris-Pratt) Pattern Matching:**
- Efficient pattern search in O(n + m) time
- Builds failure function (partial match table)
- Avoids re-checking characters after mismatch
- Used in text editors, search engines

**2. Rabin-Karp (Rolling Hash):**
- Uses hashing for pattern matching
- Average O(n + m), worst O(nm)
- Excellent for multiple pattern matching
- Rolling hash avoids recomputing full hash

**3. Longest Palindromic Substring:**
- Expand Around Center: O(n²) time, O(1) space
- Manacher's Algorithm: O(n) time
- Dynamic Programming: O(n²) time and space

**4. String Matching Techniques:**
- Z-Algorithm: Linear time pattern matching
- Aho-Corasick: Multiple pattern matching simultaneously
- Suffix Array: Sorted suffixes for fast substring search

**5. Common Interview String Problems:**
- Anagram checking and grouping
- Longest common prefix/substring
- String rotation check
- Palindrome partitioning
- Minimum window substring`,
    codeExample: `// 1. KMP Pattern Matching - O(n + m)
class KMP {
    // Build failure function (partial match table)
    static int[] buildLPS(String pattern) {
        int[] lps = new int[pattern.length()];
        int len = 0, i = 1;
        
        while (i < pattern.length()) {
            if (pattern.charAt(i) == pattern.charAt(len)) {
                lps[i++] = ++len;
            } else if (len > 0) {
                len = lps[len - 1]; // Don't increment i
            } else {
                lps[i++] = 0;
            }
        }
        return lps;
    }
    
    // Search pattern in text - O(n + m)
    static List<Integer> search(String text, String pattern) {
        List<Integer> result = new ArrayList<>();
        int[] lps = buildLPS(pattern);
        int i = 0, j = 0;
        
        while (i < text.length()) {
            if (text.charAt(i) == pattern.charAt(j)) {
                i++; j++;
                if (j == pattern.length()) {
                    result.add(i - j); // Found at index i-j
                    j = lps[j - 1];
                }
            } else if (j > 0) {
                j = lps[j - 1];
            } else {
                i++;
            }
        }
        return result;
    }
}

// 2. Rabin-Karp with Rolling Hash
static List<Integer> rabinKarp(String text, String pattern) {
    List<Integer> result = new ArrayList<>();
    int n = text.length(), m = pattern.length();
    long BASE = 31, MOD = 1_000_000_007;
    
    // Compute pattern hash and first window hash
    long patHash = 0, winHash = 0, power = 1;
    for (int i = 0; i < m; i++) {
        patHash = (patHash + (pattern.charAt(i) - 'a' + 1) * power) % MOD;
        winHash = (winHash + (text.charAt(i) - 'a' + 1) * power) % MOD;
        if (i < m - 1) power = (power * BASE) % MOD;
    }
    
    for (int i = 0; i <= n - m; i++) {
        if (winHash == patHash && text.substring(i, i+m).equals(pattern)) {
            result.add(i);
        }
        if (i < n - m) {
            // Roll the hash: remove first char, add next char
            winHash = (winHash - (text.charAt(i) - 'a' + 1) + MOD) % MOD;
            winHash = (winHash / BASE + (text.charAt(i+m) - 'a' + 1) * power) % MOD;
        }
    }
    return result;
}

// 3. Longest Palindromic Substring - Expand Around Center O(n²)
static String longestPalindrome(String s) {
    String result = "";
    for (int i = 0; i < s.length(); i++) {
        // Odd length palindrome
        String odd = expand(s, i, i);
        if (odd.length() > result.length()) result = odd;
        // Even length palindrome
        String even = expand(s, i, i + 1);
        if (even.length() > result.length()) result = even;
    }
    return result;
}

static String expand(String s, int left, int right) {
    while (left >= 0 && right < s.length() 
           && s.charAt(left) == s.charAt(right)) {
        left--; right++;
    }
    return s.substring(left + 1, right);
}

// 4. Minimum Window Substring - O(n) Sliding Window
static String minWindow(String s, String t) {
    Map<Character, Integer> need = new HashMap<>();
    for (char c : t.toCharArray()) need.merge(c, 1, Integer::sum);
    
    int left = 0, matched = 0, minLen = Integer.MAX_VALUE, minStart = 0;
    Map<Character, Integer> window = new HashMap<>();
    
    for (int right = 0; right < s.length(); right++) {
        char c = s.charAt(right);
        window.merge(c, 1, Integer::sum);
        if (need.containsKey(c) && window.get(c).equals(need.get(c)))
            matched++;
        
        while (matched == need.size()) {
            if (right - left + 1 < minLen) {
                minLen = right - left + 1;
                minStart = left;
            }
            char d = s.charAt(left++);
            if (need.containsKey(d) && window.get(d).equals(need.get(d)))
                matched--;
            window.merge(d, -1, Integer::sum);
        }
    }
    return minLen == Integer.MAX_VALUE ? "" : s.substring(minStart, minStart + minLen);
}`,
    keyPoints: [
      "KMP: O(n+m) pattern matching using failure function - no backtracking",
      "Rabin-Karp: Rolling hash for efficient multi-pattern matching",
      "Expand Around Center: Simple O(n²) palindrome detection",
      "Minimum Window Substring: Classic sliding window problem",
      "Z-Algorithm: Alternative to KMP for linear pattern matching",
      "String problems are among the most common in FAANG interviews"
    ]
  },
  {
    title: "18. Sliding Window Patterns (Advanced)",
    content: `**Master the Sliding Window Technique:**

The sliding window technique optimizes brute force approaches from O(n²) or O(n³) to O(n) for problems involving contiguous subarrays or substrings.

**Two Types:**

**1. Fixed-Size Window:**
- Window size is given (e.g., max sum of k elements)
- Slide: add right element, remove left element
- Examples: Max average subarray, count distinct in window

**2. Variable-Size Window:**
- Find smallest/largest window satisfying a condition
- Expand right until condition met, shrink left to optimize
- Examples: Minimum window substring, longest substring without repeats

**Template for Variable Window:**
1. Initialize left = 0, result
2. For right = 0 to n-1:
   a. Add arr[right] to window
   b. While window is invalid: shrink from left
   c. Update result
3. Return result

**Common Problems:**
- Maximum sum subarray of size k
- Longest substring without repeating characters
- Minimum size subarray sum
- Fruits into baskets (at most 2 types)
- Longest substring with at most k distinct characters
- Count subarrays with product less than k
- Permutation in string`,
    codeExample: `// Pattern 1: Fixed-Size Window
// Maximum sum of subarray of size k
static int maxSumK(int[] arr, int k) {
    int windowSum = 0, maxSum = Integer.MIN_VALUE;
    for (int i = 0; i < arr.length; i++) {
        windowSum += arr[i];
        if (i >= k) windowSum -= arr[i - k]; // Remove leftmost
        if (i >= k - 1) maxSum = Math.max(maxSum, windowSum);
    }
    return maxSum;
}

// Pattern 2: Variable Window - Shrink to Find Minimum
// Minimum Size Subarray Sum >= target
static int minSubArrayLen(int target, int[] nums) {
    int left = 0, sum = 0, minLen = Integer.MAX_VALUE;
    for (int right = 0; right < nums.length; right++) {
        sum += nums[right];
        while (sum >= target) {
            minLen = Math.min(minLen, right - left + 1);
            sum -= nums[left++]; // Shrink window
        }
    }
    return minLen == Integer.MAX_VALUE ? 0 : minLen;
}

// Pattern 3: Variable Window - Expand to Find Maximum
// Longest Substring with At Most K Distinct Characters
static int longestWithKDistinct(String s, int k) {
    Map<Character, Integer> freq = new HashMap<>();
    int left = 0, maxLen = 0;
    
    for (int right = 0; right < s.length(); right++) {
        freq.merge(s.charAt(right), 1, Integer::sum);
        
        while (freq.size() > k) {
            char c = s.charAt(left);
            freq.merge(c, -1, Integer::sum);
            if (freq.get(c) == 0) freq.remove(c);
            left++;
        }
        maxLen = Math.max(maxLen, right - left + 1);
    }
    return maxLen;
}

// Pattern 4: Count Subarrays Matching Condition
// Count subarrays with product < k
static int numSubarrayProductLessThanK(int[] nums, int k) {
    if (k <= 1) return 0;
    int left = 0, count = 0, product = 1;
    
    for (int right = 0; right < nums.length; right++) {
        product *= nums[right];
        while (product >= k) {
            product /= nums[left++];
        }
        count += right - left + 1; // All subarrays ending at right
    }
    return count;
}

// Pattern 5: Sliding Window with HashMap
// Find All Anagrams in a String
static List<Integer> findAnagrams(String s, String p) {
    List<Integer> result = new ArrayList<>();
    int[] need = new int[26], window = new int[26];
    for (char c : p.toCharArray()) need[c - 'a']++;
    
    for (int i = 0; i < s.length(); i++) {
        window[s.charAt(i) - 'a']++;
        if (i >= p.length()) window[s.charAt(i - p.length()) - 'a']--;
        if (Arrays.equals(window, need)) result.add(i - p.length() + 1);
    }
    return result;
}`,
    keyPoints: [
      "Fixed window: size given, slide by adding right and removing left",
      "Variable window: expand right until valid, shrink left to optimize",
      "For minimum window: shrink when condition is satisfied",
      "For maximum window: shrink when condition is violated",
      "Count trick: subarrays ending at right = right - left + 1",
      "Most sliding window problems can be solved in O(n) time"
    ]
  },
  {
    title: "19. Two Pointer Patterns (Advanced)",
    content: `**Advanced Two Pointer Techniques:**

The two-pointer technique reduces time complexity by avoiding nested loops. It works on sorted arrays or when the problem has a monotonic property.

**Pattern Categories:**

**1. Opposite Direction (Converging):**
- Start from both ends, move inward
- Two Sum in sorted array, Container with Most Water, Valid Palindrome

**2. Same Direction (Fast-Slow / Tortoise-Hare):**
- Detect cycles, find middle of linked list
- Remove nth node from end, happy number

**3. Merge Pattern:**
- Merge two sorted arrays/lists
- Intersection of two arrays

**4. Partition Pattern:**
- Dutch National Flag (3-way partition)
- Move zeros to end, sort colors

**Decision Framework:**
- Sorted array + target sum → Opposite direction
- Linked list cycle → Fast-slow pointers
- In-place modification → Same direction
- Merge sorted data → Two independent pointers`,
    codeExample: `// Pattern 1: 3Sum - Find all triplets summing to 0
static List<List<Integer>> threeSum(int[] nums) {
    List<List<Integer>> result = new ArrayList<>();
    Arrays.sort(nums);
    
    for (int i = 0; i < nums.length - 2; i++) {
        if (i > 0 && nums[i] == nums[i-1]) continue; // Skip duplicates
        
        int left = i + 1, right = nums.length - 1;
        while (left < right) {
            int sum = nums[i] + nums[left] + nums[right];
            if (sum == 0) {
                result.add(Arrays.asList(nums[i], nums[left], nums[right]));
                while (left < right && nums[left] == nums[left+1]) left++;
                while (left < right && nums[right] == nums[right-1]) right--;
                left++; right--;
            } else if (sum < 0) left++;
            else right--;
        }
    }
    return result;
}

// Pattern 2: Container With Most Water
static int maxArea(int[] height) {
    int left = 0, right = height.length - 1, maxWater = 0;
    while (left < right) {
        int water = Math.min(height[left], height[right]) * (right - left);
        maxWater = Math.max(maxWater, water);
        if (height[left] < height[right]) left++;
        else right--;
    }
    return maxWater;
}

// Pattern 3: Dutch National Flag - Sort Colors [0,1,2]
static void sortColors(int[] nums) {
    int low = 0, mid = 0, high = nums.length - 1;
    while (mid <= high) {
        if (nums[mid] == 0) swap(nums, low++, mid++);
        else if (nums[mid] == 1) mid++;
        else swap(nums, mid, high--);
    }
}

// Pattern 4: Trapping Rain Water
static int trap(int[] height) {
    int left = 0, right = height.length - 1;
    int leftMax = 0, rightMax = 0, water = 0;
    
    while (left < right) {
        if (height[left] < height[right]) {
            leftMax = Math.max(leftMax, height[left]);
            water += leftMax - height[left];
            left++;
        } else {
            rightMax = Math.max(rightMax, height[right]);
            water += rightMax - height[right];
            right--;
        }
    }
    return water;
}

// Pattern 5: Fast-Slow Pointer - Find Cycle Start in Linked List
static ListNode detectCycle(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) { // Cycle detected
            slow = head;
            while (slow != fast) {
                slow = slow.next;
                fast = fast.next;
            }
            return slow; // Start of cycle
        }
    }
    return null; // No cycle
}

// Pattern 6: Remove Duplicates from Sorted Array (in-place)
static int removeDuplicates(int[] nums) {
    if (nums.length == 0) return 0;
    int slow = 0;
    for (int fast = 1; fast < nums.length; fast++) {
        if (nums[fast] != nums[slow]) {
            nums[++slow] = nums[fast];
        }
    }
    return slow + 1;
}`,
    keyPoints: [
      "Opposite direction: converge from both ends of sorted array",
      "Same direction: fast pointer explores, slow pointer marks result position",
      "Fast-slow: Floyd's cycle detection in O(n) time, O(1) space",
      "Dutch National Flag: 3-way partition with three pointers",
      "Trapping Rain Water: classic two-pointer from both ends",
      "Always consider sorting first for two-pointer to work"
    ]
  },
  {
    title: "20. Monotonic Stack & Queue",
    content: `**Monotonic Stack:**
A stack that maintains elements in strictly increasing or decreasing order. Used to find the next greater/smaller element efficiently.

**Key Insight:** When you need to find "next greater element" or "previous smaller element" for every element, monotonic stack gives O(n) instead of O(n²).

**Types:**
1. **Monotonic Increasing Stack:** Find next smaller element
   - Pop when current < top (top found its answer)
2. **Monotonic Decreasing Stack:** Find next greater element
   - Pop when current > top (top found its answer)

**Classic Problems:**
- Next Greater Element (I, II, III)
- Daily Temperatures
- Largest Rectangle in Histogram
- Trapping Rain Water
- Stock Span Problem
- Sum of Subarray Minimums

**Monotonic Deque (Double-ended Queue):**
- Sliding Window Maximum/Minimum in O(n)
- Maintains candidates in deque, removes outdated elements`,
    codeExample: `// 1. Next Greater Element - O(n) using Monotonic Stack
static int[] nextGreaterElement(int[] nums) {
    int n = nums.length;
    int[] result = new int[n];
    Arrays.fill(result, -1);
    Deque<Integer> stack = new ArrayDeque<>(); // Stores indices
    
    for (int i = 0; i < n; i++) {
        while (!stack.isEmpty() && nums[stack.peek()] < nums[i]) {
            result[stack.pop()] = nums[i]; // nums[i] is NGE for popped
        }
        stack.push(i);
    }
    return result;
    // Input:  [2, 1, 2, 4, 3]
    // Output: [4, 2, 4, -1, -1]
}

// 2. Daily Temperatures - Days until warmer temperature
static int[] dailyTemperatures(int[] temps) {
    int n = temps.length;
    int[] result = new int[n];
    Deque<Integer> stack = new ArrayDeque<>();
    
    for (int i = 0; i < n; i++) {
        while (!stack.isEmpty() && temps[stack.peek()] < temps[i]) {
            int prev = stack.pop();
            result[prev] = i - prev; // Days to wait
        }
        stack.push(i);
    }
    return result;
}

// 3. Largest Rectangle in Histogram - O(n)
static int largestRectangleArea(int[] heights) {
    Deque<Integer> stack = new ArrayDeque<>();
    int maxArea = 0, n = heights.length;
    
    for (int i = 0; i <= n; i++) {
        int h = (i == n) ? 0 : heights[i];
        while (!stack.isEmpty() && h < heights[stack.peek()]) {
            int height = heights[stack.pop()];
            int width = stack.isEmpty() ? i : i - stack.peek() - 1;
            maxArea = Math.max(maxArea, height * width);
        }
        stack.push(i);
    }
    return maxArea;
}

// 4. Sliding Window Maximum using Monotonic Deque - O(n)
static int[] maxSlidingWindow(int[] nums, int k) {
    int n = nums.length;
    int[] result = new int[n - k + 1];
    Deque<Integer> deque = new ArrayDeque<>(); // Decreasing order
    
    for (int i = 0; i < n; i++) {
        // Remove elements outside window
        while (!deque.isEmpty() && deque.peekFirst() < i - k + 1)
            deque.pollFirst();
        
        // Maintain decreasing order - remove smaller elements
        while (!deque.isEmpty() && nums[deque.peekLast()] < nums[i])
            deque.pollLast();
        
        deque.offerLast(i);
        
        if (i >= k - 1)
            result[i - k + 1] = nums[deque.peekFirst()]; // Max is at front
    }
    return result;
    // Input:  [1,3,-1,-3,5,3,6,7], k=3
    // Output: [3,3,5,5,6,7]
}

// 5. Stock Span Problem
static int[] stockSpan(int[] prices) {
    int n = prices.length;
    int[] span = new int[n];
    Deque<Integer> stack = new ArrayDeque<>();
    
    for (int i = 0; i < n; i++) {
        while (!stack.isEmpty() && prices[stack.peek()] <= prices[i])
            stack.pop();
        span[i] = stack.isEmpty() ? i + 1 : i - stack.peek();
        stack.push(i);
    }
    return span;
}`,
    keyPoints: [
      "Monotonic stack: O(n) for next/previous greater/smaller element",
      "Decreasing stack for next greater, increasing for next smaller",
      "Store indices, not values, for distance calculations",
      "Largest Rectangle in Histogram: classic monotonic stack problem",
      "Sliding Window Maximum: use monotonic deque for O(n)",
      "Each element is pushed and popped at most once = O(n) total"
    ]
  },
  {
    title: "21. Interval Problems",
    content: `**Interval Problem Patterns:**

Interval problems are a common interview category. They involve ranges [start, end] and operations like merging, inserting, or finding overlaps.

**Key Techniques:**
1. **Sort by start time** (or end time depending on problem)
2. **Check overlap:** a.end >= b.start (after sorting)
3. **Merge:** combine overlapping intervals
4. **Sweep Line:** process events at start/end points

**Common Problems:**
- Merge Intervals
- Insert Interval
- Non-Overlapping Intervals (minimum removals)
- Meeting Rooms I & II
- Minimum Number of Arrows to Burst Balloons
- Employee Free Time

**Overlap Conditions (sorted by start):**
- No overlap: a.end < b.start
- Overlap: a.end >= b.start
- Merge: new interval = [min(a.start, b.start), max(a.end, b.end)]`,
    codeExample: `// 1. Merge Intervals
static int[][] merge(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> a[0] - b[0]);
    List<int[]> merged = new ArrayList<>();
    
    for (int[] interval : intervals) {
        if (merged.isEmpty() || merged.get(merged.size()-1)[1] < interval[0]) {
            merged.add(interval); // No overlap
        } else {
            merged.get(merged.size()-1)[1] = 
                Math.max(merged.get(merged.size()-1)[1], interval[1]); // Merge
        }
    }
    return merged.toArray(new int[0][]);
}

// 2. Insert Interval
static int[][] insert(int[][] intervals, int[] newInterval) {
    List<int[]> result = new ArrayList<>();
    int i = 0, n = intervals.length;
    
    // Add all intervals before newInterval
    while (i < n && intervals[i][1] < newInterval[0])
        result.add(intervals[i++]);
    
    // Merge overlapping intervals
    while (i < n && intervals[i][0] <= newInterval[1]) {
        newInterval[0] = Math.min(newInterval[0], intervals[i][0]);
        newInterval[1] = Math.max(newInterval[1], intervals[i][1]);
        i++;
    }
    result.add(newInterval);
    
    // Add remaining intervals
    while (i < n) result.add(intervals[i++]);
    
    return result.toArray(new int[0][]);
}

// 3. Meeting Rooms II - Minimum conference rooms needed
static int minMeetingRooms(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> a[0] - b[0]);
    PriorityQueue<Integer> pq = new PriorityQueue<>(); // Min-heap of end times
    
    for (int[] interval : intervals) {
        if (!pq.isEmpty() && pq.peek() <= interval[0]) {
            pq.poll(); // Reuse room
        }
        pq.offer(interval[1]); // Allocate room
    }
    return pq.size(); // Number of rooms needed
}

// 4. Non-Overlapping Intervals - Min removals for no overlap
static int eraseOverlapIntervals(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> a[1] - b[1]); // Sort by END time
    int removals = 0, prevEnd = Integer.MIN_VALUE;
    
    for (int[] interval : intervals) {
        if (interval[0] >= prevEnd) {
            prevEnd = interval[1]; // No overlap, keep it
        } else {
            removals++; // Overlap, remove current (greedy)
        }
    }
    return removals;
}

// 5. Minimum Arrows to Burst Balloons
static int findMinArrowShots(int[][] points) {
    Arrays.sort(points, (a, b) -> Integer.compare(a[1], b[1]));
    int arrows = 1, end = points[0][1];
    
    for (int i = 1; i < points.length; i++) {
        if (points[i][0] > end) {
            arrows++;
            end = points[i][1];
        }
    }
    return arrows;
}`,
    keyPoints: [
      "Always sort intervals first (by start or end depending on problem)",
      "Merge: sort by start, extend end if overlapping",
      "Meeting Rooms II: use min-heap of end times to track room availability",
      "Non-overlapping: sort by END time for greedy minimum removals",
      "Sweep line: process start/end events chronologically",
      "Interval problems are very common in FAANG interviews"
    ]
  }
];
