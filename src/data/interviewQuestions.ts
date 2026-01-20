import { TopicContent } from "./courseContent";

export const interviewQuestionsContent: TopicContent = {
  overview: "Master the top 40 most frequently asked coding interview questions for entry/junior Java developer roles. Each problem includes multiple approaches, detailed explanations, optimized Java solutions, complexity analysis, and interview tips.",
  sections: [
    {
      title: "# Interview Questions - Complete Guide",
      content: `This comprehensive section covers the **40 most essential coding interview questions** that every Java developer must master. Problems are organized by topic and difficulty, progressing from fundamental concepts to more challenging algorithms.

**What's Covered:**
- Arrays & Strings (Problems 1-10)
- Linked Lists (Problems 11-15)
- Stacks & Queues (Problems 16-20)
- Trees & Binary Search (Problems 21-26)
- Hashing & HashMaps (Problems 27-31)
- Sorting & Searching (Problems 32-35)
- Recursion & Dynamic Programming (Problems 36-38)
- Math & Bit Manipulation (Problems 39-40)

**How to Use This Guide:**
1. Read the problem statement carefully
2. Try solving it yourself first (15-20 minutes)
3. Review the approaches and pick one
4. Study the Java solution and understand each line
5. Analyze time/space complexity
6. Practice with the test cases
7. Review interview tips for follow-up questions`,
      keyPoints: [
        "40 most frequently asked interview questions",
        "Multiple approaches with pros/cons for each problem",
        "Complete, runnable Java 8+ solutions",
        "Time and space complexity analysis",
        "Edge cases and test cases included",
        "Interview tips and follow-up questions"
      ]
    },
    {
      title: "## Arrays & Strings (1-10)",
      content: `Arrays and strings are the foundation of coding interviews. Master these 10 problems to build strong fundamentals.`,
      keyPoints: [
        "Two-pointer technique",
        "Sliding window pattern",
        "In-place modifications",
        "Hash-based lookups",
        "String manipulation"
      ]
    },
    {
      title: "1. Two Sum (Easy)",
      content: `**Problem Statement:**
Given an array of integers \`nums\` and an integer \`target\`, return the indices of two numbers that add up to \`target\`. You may assume each input has exactly one solution, and you may not use the same element twice.

**Constraints:**
- 2 ≤ nums.length ≤ 10⁴
- -10⁹ ≤ nums[i] ≤ 10⁹
- -10⁹ ≤ target ≤ 10⁹
- Exactly one valid answer exists

**Sample Input/Output:**
\`\`\`
Input: nums = [2, 7, 11, 15], target = 9
Output: [0, 1]
Explanation: nums[0] + nums[1] = 2 + 7 = 9
\`\`\`

**Quick Explanation:**
Find two numbers that add up to target. Use a HashMap to store seen numbers and check if the complement (target - current) exists.

**🐌 Brute Force Solution:**
Use two nested loops to check every possible pair of numbers.
• Time: O(n²) - Check n×n pairs
• Space: O(1) - No extra space needed
• Approach: For each element, iterate through rest of array to find complement

\`\`\`java
// Brute Force: Check all pairs
public int[] twoSumBrute(int[] nums, int target) {
    for (int i = 0; i < nums.length; i++) {
        for (int j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] == target) {
                return new int[] { i, j };
            }
        }
    }
    return new int[] {};
}
\`\`\`

**🚀 Optimal Solution:**
Use a HashMap to store each number as we iterate. For each number, check if its complement exists in the map.
• Time: O(n) - Single pass through array
• Space: O(n) - HashMap storage
• Key Insight: We only need one pass because we store numbers as we go

\`\`\`java
// Optimal: HashMap lookup
public int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> map = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int complement = target - nums[i];
        if (map.containsKey(complement)) {
            return new int[] { map.get(complement), i };
        }
        map.put(nums[i], i);
    }
    return new int[] {};
}
\`\`\`

**💡 Why Optimal is Better:**
HashMap provides O(1) lookup, reducing nested loop to single pass. Instead of comparing every pair, we remember what we've seen.

**Trace for [2,7,11,15], target=9:**
\`\`\`
i=0: nums[0]=2, complement=7, map={}, not found → map={2:0}
i=1: nums[1]=7, complement=2, map={2:0}, FOUND! → return [0,1]
\`\`\`

**Time Complexity:** O(n) - single pass through array

**Space Complexity:** O(n) - HashMap storage

**Edge Cases:**
- Negative numbers in array
- Target is zero
- Duplicate values (e.g., [3,3], target=6)
- Two elements only

**Test Cases:**
\`\`\`
Input: [3,2,4], target=6 → Output: [1,2]
Input: [3,3], target=6 → Output: [0,1]
Input: [-1,-2,-3,-4,-5], target=-8 → Output: [2,4]
\`\`\`

**Interview Tips:**
- Ask: "Can I use the same element twice?" (No)
- Ask: "Is there always exactly one solution?" (Yes)
- Follow-up: "What if there are multiple pairs?" → Return all pairs
- Follow-up: "What if array is sorted?" → Use two pointers O(1) space`,
      codeExample: `// Two Sum - Complete Solution with Both Approaches
import java.util.HashMap;
import java.util.Map;

public class Solution {
    // ====== BRUTE FORCE: O(n²) time, O(1) space ======
    public int[] twoSumBruteForce(int[] nums, int target) {
        // Check every possible pair
        for (int i = 0; i < nums.length; i++) {
            for (int j = i + 1; j < nums.length; j++) {
                if (nums[i] + nums[j] == target) {
                    return new int[] { i, j };
                }
            }
        }
        return new int[] {}; // No solution found
    }
    
    // ====== OPTIMAL: O(n) time, O(n) space ======
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            
            // Check if complement was seen before
            if (map.containsKey(complement)) {
                return new int[] { map.get(complement), i };
            }
            
            // Store current number with its index
            map.put(nums[i], i);
        }
        
        return new int[] {};
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        
        // Test both approaches
        int[] result1 = sol.twoSum(new int[]{2,7,11,15}, 9);
        System.out.println("Optimal: [" + result1[0] + "," + result1[1] + "]");
        
        int[] result2 = sol.twoSumBruteForce(new int[]{2,7,11,15}, 9);
        System.out.println("Brute Force: [" + result2[0] + "," + result2[1] + "]");
    }
}`,
      keyPoints: [
        "Brute Force: O(n²) nested loops checking all pairs",
        "Optimal: O(n) HashMap stores complement for O(1) lookup",
        "Trade-off: Space for time - use O(n) space to get O(n) time",
        "Classic interview opener - master both approaches"
      ]
    },
    {
      title: "2. Best Time to Buy and Sell Stock (Easy)",
      content: `**Problem Statement:**
Given an array \`prices\` where \`prices[i]\` is the stock price on day i, find the maximum profit from one buy and one sell. You must buy before selling. Return 0 if no profit possible.

**Constraints:**
- 1 ≤ prices.length ≤ 10⁵
- 0 ≤ prices[i] ≤ 10⁴

**Sample Input/Output:**
\`\`\`
Input: prices = [7, 1, 5, 3, 6, 4]
Output: 5
Explanation: Buy on day 2 (price=1), sell on day 5 (price=6), profit=5
\`\`\`

**Quick Explanation:**
Track the lowest price seen so far and calculate profit at each step. The key insight is you always want to buy at the lowest point before selling.

**🐌 Brute Force Solution:**
Try every possible buy-sell pair with nested loops.
• Time: O(n²) - Check all pairs where buy < sell day
• Space: O(1) - Only track max profit
• Approach: For each buy day, check all future sell days

\`\`\`java
// Brute Force: Try all buy-sell pairs
public int maxProfitBrute(int[] prices) {
    int maxProfit = 0;
    for (int buy = 0; buy < prices.length; buy++) {
        for (int sell = buy + 1; sell < prices.length; sell++) {
            int profit = prices[sell] - prices[buy];
            maxProfit = Math.max(maxProfit, profit);
        }
    }
    return maxProfit;
}
\`\`\`

**🚀 Optimal Solution:**
Single pass: Track minimum price and maximum profit simultaneously.
• Time: O(n) - One pass through array
• Space: O(1) - Two variables only
• Key Insight: At each price, best profit = current - minSoFar

\`\`\`java
// Optimal: Track min price and max profit
public int maxProfit(int[] prices) {
    int minPrice = Integer.MAX_VALUE;
    int maxProfit = 0;
    for (int price : prices) {
        minPrice = Math.min(minPrice, price);
        maxProfit = Math.max(maxProfit, price - minPrice);
    }
    return maxProfit;
}
\`\`\`

**💡 Why Optimal is Better:**
Instead of checking all pairs, we realize: for any selling day, we should have bought at the minimum price before that day. So we track the running minimum.

**Trace for [7,1,5,3,6,4]:**
\`\`\`
i=0: price=7, minPrice=7, profit=0, maxProfit=0
i=1: price=1, minPrice=1, profit=0, maxProfit=0
i=2: price=5, minPrice=1, profit=4, maxProfit=4
i=3: price=3, minPrice=1, profit=2, maxProfit=4
i=4: price=6, minPrice=1, profit=5, maxProfit=5 ← Answer!
i=5: price=4, minPrice=1, profit=3, maxProfit=5
\`\`\`

**Time Complexity:** O(n) - single pass

**Space Complexity:** O(1) - only two variables

**Edge Cases:**
- Prices only decrease (return 0)
- Single day (return 0)
- All same prices (return 0)
- Best profit at end of array

**Test Cases:**
\`\`\`
Input: [7,6,4,3,1] → Output: 0 (prices only fall)
Input: [1,2] → Output: 1
Input: [2,4,1] → Output: 2
\`\`\`

**Interview Tips:**
- Don't use MAX_VALUE if constraints guarantee positive prices
- Follow-up: "Multiple transactions allowed?" → Sum all positive differences
- Follow-up: "At most 2 transactions?" → DP approach`,
      codeExample: `// Best Time to Buy and Sell Stock - Both Approaches
public class Solution {
    // ====== BRUTE FORCE: O(n²) time, O(1) space ======
    public int maxProfitBruteForce(int[] prices) {
        int maxProfit = 0;
        for (int buy = 0; buy < prices.length; buy++) {
            for (int sell = buy + 1; sell < prices.length; sell++) {
                int profit = prices[sell] - prices[buy];
                if (profit > maxProfit) {
                    maxProfit = profit;
                }
            }
        }
        return maxProfit;
    }
    
    // ====== OPTIMAL: O(n) time, O(1) space ======
    public int maxProfit(int[] prices) {
        if (prices == null || prices.length < 2) return 0;
        
        int minPrice = Integer.MAX_VALUE;
        int maxProfit = 0;
        
        for (int price : prices) {
            // Track the minimum price seen so far
            minPrice = Math.min(minPrice, price);
            // Calculate profit if we sell today
            maxProfit = Math.max(maxProfit, price - minPrice);
        }
        
        return maxProfit;
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        System.out.println(sol.maxProfit(new int[]{7,1,5,3,6,4})); // 5
        System.out.println(sol.maxProfit(new int[]{7,6,4,3,1}));   // 0
    }
}`,
      keyPoints: [
        "Brute Force: O(n²) checks all buy-sell pairs",
        "Optimal: O(n) tracks running minimum price",
        "Key insight: Best sell price needs lowest buy price before it",
        "O(1) space - only need minPrice and maxProfit"
      ]
    },
    {
      title: "3. Contains Duplicate (Easy)",
      content: `**Problem Statement:**
Given an integer array \`nums\`, return \`true\` if any value appears at least twice, and \`false\` if every element is distinct.

**Constraints:**
- 1 ≤ nums.length ≤ 10⁵
- -10⁹ ≤ nums[i] ≤ 10⁹

**Sample Input/Output:**
\`\`\`
Input: nums = [1, 2, 3, 1]
Output: true

Input: nums = [1, 2, 3, 4]
Output: false
\`\`\`

**Quick Explanation:**
Check if any element appears more than once. Use a HashSet for O(1) lookups to check if we've seen an element before.

**🐌 Brute Force Solution:**
Compare every pair of elements using nested loops.
• Time: O(n²) - Check all pairs
• Space: O(1) - No extra storage
• Approach: For each element, check all other elements

\`\`\`java
// Brute Force: Compare all pairs
public boolean containsDuplicateBrute(int[] nums) {
    for (int i = 0; i < nums.length; i++) {
        for (int j = i + 1; j < nums.length; j++) {
            if (nums[i] == nums[j]) {
                return true;
            }
        }
    }
    return false;
}
\`\`\`

**🚀 Optimal Solution:**
Use a HashSet - add each element and check if it already exists.
• Time: O(n) - Single pass with O(1) set operations
• Space: O(n) - HashSet storage
• Key Insight: HashSet provides O(1) contains check

\`\`\`java
// Optimal: HashSet for O(1) lookup
public boolean containsDuplicate(int[] nums) {
    Set<Integer> seen = new HashSet<>();
    for (int num : nums) {
        if (seen.contains(num)) return true;
        seen.add(num);
    }
    return false;
}
\`\`\`

**💡 Why Optimal is Better:**
HashSet.contains() is O(1) average, so we reduce from O(n²) to O(n). Alternative: Sort first O(n log n), then check adjacent elements.

**Time Complexity:** O(n) - single pass

**Space Complexity:** O(n) - HashSet storage

**Edge Cases:**
- Single element (false)
- Two identical elements (true)
- All unique elements
- Large array with duplicate at end

**Test Cases:**
\`\`\`
Input: [1,1,1,3,3,4,3,2,4,2] → Output: true
Input: [1] → Output: false
Input: [1,2,3,4,5,6,7,8,9,1] → Output: true
\`\`\`

**Interview Tips:**
- Ask about space constraints (if O(1) required, use sorting)
- One-liner: return set.size() < nums.length
- Follow-up: "Find all duplicates" → Return list`,
      codeExample: `// Contains Duplicate - Both Approaches
import java.util.*;

public class Solution {
    // ====== BRUTE FORCE: O(n²) time, O(1) space ======
    public boolean containsDuplicateBruteForce(int[] nums) {
        for (int i = 0; i < nums.length; i++) {
            for (int j = i + 1; j < nums.length; j++) {
                if (nums[i] == nums[j]) {
                    return true;
                }
            }
        }
        return false;
    }
    
    // ====== OPTIMAL: O(n) time, O(n) space ======
    public boolean containsDuplicate(int[] nums) {
        Set<Integer> seen = new HashSet<>();
        for (int num : nums) {
            if (seen.contains(num)) {
                return true; // Found duplicate!
            }
            seen.add(num);
        }
        return false;
    }
    
    // ====== ALTERNATIVE: Sorting O(n log n), O(1) space ======
    public boolean containsDuplicateSorting(int[] nums) {
        Arrays.sort(nums);
        for (int i = 1; i < nums.length; i++) {
            if (nums[i] == nums[i - 1]) return true;
        }
        return false;
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        System.out.println(sol.containsDuplicate(new int[]{1,2,3,1})); // true
        System.out.println(sol.containsDuplicate(new int[]{1,2,3,4})); // false
    }
}`,
      keyPoints: [
        "Brute Force: O(n²) compare all pairs",
        "Optimal: O(n) HashSet with O(1) lookup",
        "Alternative: Sort O(n log n) then check adjacent",
        "Trade-off: HashSet uses O(n) space for O(n) time"
      ]
    },
    {
      title: "4. Maximum Subarray (Easy → Medium)",
      content: `**Problem Statement:**
Given an integer array \`nums\`, find the contiguous subarray with the largest sum and return that sum.

**Constraints:**
- 1 ≤ nums.length ≤ 10⁵
- -10⁴ ≤ nums[i] ≤ 10⁴

**Sample Input/Output:**
\`\`\`
Input: nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
Output: 6
Explanation: Subarray [4, -1, 2, 1] has maximum sum = 6
\`\`\`

**Quick Explanation:**
Use Kadane's Algorithm: maintain current sum and reset to 0 when it becomes negative. Track maximum sum seen.

**🐌 Brute Force Solution:**
Try all possible subarrays with nested loops.
• Time: O(n²) - Check all subarrays
• Space: O(1) - Only track max sum
• Approach: For each start position, try all end positions

\`\`\`java
// Brute Force: Try all subarrays
public int maxSubArrayBrute(int[] nums) {
    int maxSum = Integer.MIN_VALUE;
    for (int i = 0; i < nums.length; i++) {
        int currentSum = 0;
        for (int j = i; j < nums.length; j++) {
            currentSum += nums[j];
            maxSum = Math.max(maxSum, currentSum);
        }
    }
    return maxSum;
}
\`\`\`

**🚀 Optimal Solution (Kadane's Algorithm):**
Single pass: Track current sum, reset when negative.
• Time: O(n) - One pass through array
• Space: O(1) - Two variables only
• Key Insight: A negative prefix never helps maximize sum

\`\`\`java
// Optimal: Kadane's Algorithm
public int maxSubArray(int[] nums) {
    int maxSum = nums[0];
    int currentSum = 0;
    for (int num : nums) {
        currentSum += num;
        maxSum = Math.max(maxSum, currentSum);
        if (currentSum < 0) currentSum = 0;
    }
    return maxSum;
}
\`\`\`

**💡 Why Optimal is Better:**
Kadane's insight: if the sum of a prefix is negative, it can only decrease the sum of any subarray that includes it. So we discard negative prefixes and start fresh.

**Trace for [-2,1,-3,4,-1,2,1,-5,4]:**
\`\`\`
i=0: num=-2, currentSum=-2→0, maxSum=-2
i=1: num=1, currentSum=1, maxSum=1
i=2: num=-3, currentSum=-2→0, maxSum=1
i=3: num=4, currentSum=4, maxSum=4
i=4: num=-1, currentSum=3, maxSum=4
i=5: num=2, currentSum=5, maxSum=5
i=6: num=1, currentSum=6, maxSum=6
i=7: num=-5, currentSum=1, maxSum=6
i=8: num=4, currentSum=5, maxSum=6
Return 6
\`\`\`

**Time Complexity:** O(n) - single pass
**Space Complexity:** O(1) - constant variables

**Edge Cases:**
- All negative numbers (return largest negative)
- Single element
- All positive numbers (return total sum)

**Test Cases:**
\`\`\`
Input: [1] → Output: 1
Input: [-1] → Output: -1
Input: [5,4,-1,7,8] → Output: 23
\`\`\`

**Interview Tips:**
- Handle all-negative arrays correctly (don't return 0)
- Follow-up: "Return the actual subarray" → Track start/end indices
- Follow-up: "Circular array" → Modified Kadane's or use min subarray`,
      codeExample: `// Maximum Subarray - Kadane's Algorithm
// O(n) time, O(1) space

public class Solution {
    // ====== BRUTE FORCE: O(n²) time, O(1) space ======
    public int maxSubArrayBruteForce(int[] nums) {
        int maxSum = Integer.MIN_VALUE;
        for (int i = 0; i < nums.length; i++) {
            int currentSum = 0;
            for (int j = i; j < nums.length; j++) {
                currentSum += nums[j];
                maxSum = Math.max(maxSum, currentSum);
            }
        }
        return maxSum;
    }
    
    // ====== OPTIMAL: Kadane's Algorithm O(n) time, O(1) space ======
    public int maxSubArray(int[] nums) {
        // maxSum starts with first element to handle all-negatives
        int maxSum = nums[0];
        int currentSum = 0;
        
        for (int num : nums) {
            // Add current element
            currentSum += num;
            
            // Update maximum if current is better
            maxSum = Math.max(maxSum, currentSum);
            
            // Reset if sum becomes negative (fresh start)
            if (currentSum < 0) {
                currentSum = 0;
            }
        }
        
        return maxSum;
    }
    
    // Alternative: Track subarray indices
    public int[] maxSubArrayWithIndices(int[] nums) {
        int maxSum = nums[0];
        int currentSum = 0;
        int start = 0, end = 0, tempStart = 0;
        
        for (int i = 0; i < nums.length; i++) {
            currentSum += nums[i];
            
            if (currentSum > maxSum) {
                maxSum = currentSum;
                start = tempStart;
                end = i;
            }
            
            if (currentSum < 0) {
                currentSum = 0;
                tempStart = i + 1;
            }
        }
        
        return new int[] {start, end, maxSum};
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        System.out.println(sol.maxSubArray(new int[]{-2,1,-3,4,-1,2,1,-5,4})); // 6
        System.out.println(sol.maxSubArray(new int[]{1}));                      // 1
        System.out.println(sol.maxSubArray(new int[]{-1}));                     // -1
        System.out.println(sol.maxSubArray(new int[]{5,4,-1,7,8}));             // 23
    }
}`,
      keyPoints: [
        "Brute Force: O(n²) tries all subarrays",
        "Optimal: Kadane's O(n) - reset when sum goes negative",
        "Key insight: negative prefix never helps",
        "Initialize maxSum to nums[0] for all-negative arrays"
      ]
    },
    {
      title: "5. Product of Array Except Self (Medium)",
      content: `**Problem Statement:**
Given an integer array \`nums\`, return an array \`answer\` where \`answer[i]\` equals the product of all elements except \`nums[i]\`. You must solve it without division and in O(n) time.

**Constraints:**
- 2 ≤ nums.length ≤ 10⁵
- -30 ≤ nums[i] ≤ 30
- Product of any prefix/suffix fits in 32-bit integer
- Cannot use division

**Sample Input/Output:**
\`\`\`
Input: nums = [1, 2, 3, 4]
Output: [24, 12, 8, 6]
Explanation: 
  answer[0] = 2*3*4 = 24
  answer[1] = 1*3*4 = 12
  answer[2] = 1*2*4 = 8
  answer[3] = 1*2*3 = 6
\`\`\`

**Quick Explanation:**
Product except self = (product of all left elements) × (product of all right elements). Build prefix and suffix products.

**🐌 Brute Force Solution:**
For each element, multiply all other elements.
• Time: O(n²) - For each of n elements, multiply n-1 elements
• Space: O(1) - Only output array
• Approach: Nested loops to skip current element

\`\`\`java
// Brute Force: Multiply all except current
public int[] productExceptSelfBrute(int[] nums) {
    int n = nums.length;
    int[] result = new int[n];
    for (int i = 0; i < n; i++) {
        int product = 1;
        for (int j = 0; j < n; j++) {
            if (i != j) product *= nums[j];
        }
        result[i] = product;
    }
    return result;
}
\`\`\`

**🚀 Optimal Solution:**
Two-pass approach: Build prefix products, then multiply by suffix products.
• Time: O(n) - Two passes through array
• Space: O(1) - Output array doesn't count as extra space
• Key Insight: result[i] = prefix[i] × suffix[i]

\`\`\`java
// Optimal: Prefix and suffix products
public int[] productExceptSelf(int[] nums) {
    int n = nums.length;
    int[] result = new int[n];
    
    // First pass: prefix products
    result[0] = 1;
    for (int i = 1; i < n; i++) {
        result[i] = result[i - 1] * nums[i - 1];
    }
    
    // Second pass: multiply by suffix
    int suffix = 1;
    for (int i = n - 1; i >= 0; i--) {
        result[i] *= suffix;
        suffix *= nums[i];
    }
    
    return result;
}
\`\`\`

**💡 Why Optimal is Better:**
Instead of recalculating products for each position (O(n) per position), we precompute prefix and suffix products. Each element is visited only twice.

**Trace for [1,2,3,4]:**
\`\`\`
Initial: result = [1, 1, 1, 1]

Left pass (prefix products):
  i=1: result[1] = result[0] * nums[0] = 1*1 = 1
  i=2: result[2] = result[1] * nums[1] = 1*2 = 2
  i=3: result[3] = result[2] * nums[2] = 2*3 = 6
  result = [1, 1, 2, 6]

Right pass (multiply suffix):
  suffix = 1
  i=3: result[3] = 6 * 1 = 6, suffix = 1*4 = 4
  i=2: result[2] = 2 * 4 = 8, suffix = 4*3 = 12
  i=1: result[1] = 1 * 12 = 12, suffix = 12*2 = 24
  i=0: result[0] = 1 * 24 = 24
  result = [24, 12, 8, 6]
\`\`\`

**Time Complexity:** O(n) - two passes
**Space Complexity:** O(1) - output array doesn't count as extra space

**Edge Cases:**
- Contains zero (other elements become 0 except at zero's position)
- Contains multiple zeros (all positions become 0)
- Negative numbers
- Two elements only

**Test Cases:**
\`\`\`
Input: [-1,1,0,-3,3] → Output: [0,0,9,0,0]
Input: [0,0] → Output: [0,0]
Input: [2,3] → Output: [3,2]
\`\`\`

**Interview Tips:**
- "No division" constraint is key - can't just divide total product
- Ask about handling zeros (tricky edge case)
- O(1) space means excluding output array`,
      codeExample: `// Product of Array Except Self - O(n) time, O(1) space
// Two-pass approach: prefix then suffix products

public class Solution {
    // ====== BRUTE FORCE: O(n²) time, O(1) space ======
    public int[] productExceptSelfBruteForce(int[] nums) {
        int n = nums.length;
        int[] result = new int[n];
        for (int i = 0; i < n; i++) {
            int product = 1;
            for (int j = 0; j < n; j++) {
                if (i != j) product *= nums[j];
            }
            result[i] = product;
        }
        return result;
    }
    
    // ====== OPTIMAL: O(n) time, O(1) space ======
    public int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        int[] result = new int[n];
        
        // First pass: prefix products (left to right)
        // result[i] = product of all elements to the left of i
        result[0] = 1; // nothing to the left of first element
        for (int i = 1; i < n; i++) {
            result[i] = result[i - 1] * nums[i - 1];
        }
        
        // Second pass: multiply by suffix products (right to left)
        // Use single variable to track running suffix product
        int suffix = 1;
        for (int i = n - 1; i >= 0; i--) {
            result[i] *= suffix;
            suffix *= nums[i];
        }
        
        return result;
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        int[] result = sol.productExceptSelf(new int[]{1,2,3,4});
        // Output: [24, 12, 8, 6]
        for (int r : result) System.out.print(r + " ");
    }
}`,
      keyPoints: [
        "Brute Force: O(n²) multiplies n-1 elements for each position",
        "Optimal: O(n) uses prefix × suffix products",
        "First pass builds prefix, second multiplies suffix",
        "O(1) space by reusing result array"
      ]
    },
    {
      title: "6. Reverse String (Easy)",
      content: `**Problem Statement:**
Write a function that reverses a character array in-place. You must do this by modifying the input array with O(1) extra memory.

**Constraints:**
- 1 ≤ s.length ≤ 10⁵
- s[i] is a printable ASCII character

**Sample Input/Output:**
\`\`\`
Input: s = ['h','e','l','l','o']
Output: ['o','l','l','e','h']
\`\`\`

**Quick Explanation:**
Use two pointers: one at start, one at end. Swap characters and move pointers toward center.

**🐌 Brute Force Solution:**
Create a new array and copy elements in reverse order.
• Time: O(n) - Copy all elements
• Space: O(n) - New array needed
• Approach: Not in-place, violates constraint

\`\`\`java
// Brute Force: New array (NOT recommended - uses O(n) space)
public char[] reverseStringBrute(char[] s) {
    char[] result = new char[s.length];
    for (int i = 0; i < s.length; i++) {
        result[i] = s[s.length - 1 - i];
    }
    return result;
}
\`\`\`

**🚀 Optimal Solution:**
Two-pointer swap: swap from both ends toward center.
• Time: O(n/2) = O(n) - Process each element once
• Space: O(1) - Only temp variable for swap
• Key Insight: In-place swapping needs only one temp variable

\`\`\`java
// Optimal: Two-pointer in-place swap
public void reverseString(char[] s) {
    int left = 0, right = s.length - 1;
    while (left < right) {
        char temp = s[left];
        s[left] = s[right];
        s[right] = temp;
        left++;
        right--;
    }
}
\`\`\`

**💡 Why Optimal is Better:**
In-place swapping uses O(1) space while the brute force creates a new array. The two-pointer technique is a fundamental pattern for array problems.

**Time Complexity:** O(n/2) = O(n)
**Space Complexity:** O(1) - in-place swap

**Edge Cases:**
- Single character
- Two characters
- Empty array (handle gracefully)
- Palindrome input

**Test Cases:**
\`\`\`
Input: ['H','a','n','n','a','H'] → Output: ['H','a','n','n','a','H']
Input: ['a'] → Output: ['a']
Input: ['a','b'] → Output: ['b','a']
\`\`\`

**Interview Tips:**
- In-place means O(1) space, no new array
- XOR swap is clever but less readable
- Follow-up: "Reverse words in string" → Different problem`,
      codeExample: `// Reverse String - O(n) time, O(1) space
// Two-pointer swap approach

public class Solution {
    // ====== BRUTE FORCE: O(n) time, O(n) space (NOT in-place) ======
    public char[] reverseStringBruteForce(char[] s) {
        char[] result = new char[s.length];
        for (int i = 0; i < s.length; i++) {
            result[i] = s[s.length - 1 - i];
        }
        return result;
    }
    
    // ====== OPTIMAL: O(n) time, O(1) space ======
    public void reverseString(char[] s) {
        int left = 0;
        int right = s.length - 1;
        
        while (left < right) {
            // Swap characters at left and right positions
            char temp = s[left];
            s[left] = s[right];
            s[right] = temp;
            
            // Move pointers toward center
            left++;
            right--;
        }
    }
    
    // Alternative: XOR swap (no temp variable)
    public void reverseStringXOR(char[] s) {
        int left = 0, right = s.length - 1;
        
        while (left < right) {
            s[left] ^= s[right];
            s[right] ^= s[left];
            s[left] ^= s[right];
            left++;
            right--;
        }
    }
    
    // Recursive approach (uses O(n) stack space)
    public void reverseStringRecursive(char[] s) {
        helper(s, 0, s.length - 1);
    }
    
    private void helper(char[] s, int left, int right) {
        if (left >= right) return;
        
        char temp = s[left];
        s[left] = s[right];
        s[right] = temp;
        
        helper(s, left + 1, right - 1);
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        char[] s = {'h','e','l','l','o'};
        sol.reverseString(s);
        System.out.println(s); // olleh
    }
}`,
      keyPoints: [
        "Brute Force: O(n) space creates new array",
        "Optimal: O(1) space with two-pointer swap",
        "Two-pointer technique is fundamental",
        "In-place means no new array allocation"
      ]
    },
    {
      title: "7. Valid Palindrome (Easy)",
      content: `**Problem Statement:**
Given a string \`s\`, return \`true\` if it is a palindrome after converting all uppercase letters to lowercase and removing all non-alphanumeric characters.

**Constraints:**
- 1 ≤ s.length ≤ 2 × 10⁵
- s consists of printable ASCII characters

**Sample Input/Output:**
\`\`\`
Input: s = "A man, a plan, a canal: Panama"
Output: true
Explanation: "amanaplanacanalpanama" is a palindrome
\`\`\`

**Quick Explanation:**
Use two pointers from both ends, skipping non-alphanumeric characters, comparing lowercase characters.

**🐌 Brute Force Solution:**
Clean the string first (remove non-alphanumeric, lowercase), then check palindrome.
• Time: O(n) - Two passes
• Space: O(n) - New cleaned string
• Approach: Create new string, then compare

\`\`\`java
// Brute Force: Clean string first
public boolean isPalindromeBrute(String s) {
    String cleaned = s.replaceAll("[^A-Za-z0-9]", "").toLowerCase();
    int left = 0, right = cleaned.length() - 1;
    while (left < right) {
        if (cleaned.charAt(left) != cleaned.charAt(right)) return false;
        left++;
        right--;
    }
    return true;
}
\`\`\`

**🚀 Optimal Solution:**
Two pointers without creating new string - skip non-alphanumeric in-place.
• Time: O(n) - Single pass
• Space: O(1) - Only pointer variables
• Key Insight: Skip invalid characters while comparing

\`\`\`java
// Optimal: Two pointers, skip non-alphanumeric
public boolean isPalindrome(String s) {
    int left = 0, right = s.length() - 1;
    while (left < right) {
        while (left < right && !Character.isLetterOrDigit(s.charAt(left))) left++;
        while (left < right && !Character.isLetterOrDigit(s.charAt(right))) right--;
        if (Character.toLowerCase(s.charAt(left)) != Character.toLowerCase(s.charAt(right))) {
            return false;
        }
        left++;
        right--;
    }
    return true;
}
\`\`\`

**💡 Why Optimal is Better:**
Avoids creating a new string (O(n) space). Instead, we skip invalid characters in-place while comparing, using only O(1) space.

**Time Complexity:** O(n) - each character visited at most twice
**Space Complexity:** O(1) - only pointer variables

**Edge Cases:**
- Empty string (true)
- Single character (true)
- Only non-alphanumeric chars (true)
- All same character

**Test Cases:**
\`\`\`
Input: "race a car" → Output: false
Input: " " → Output: true
Input: "0P" → Output: false (0 ≠ P)
\`\`\`

**Interview Tips:**
- Character.isLetterOrDigit() handles alphanumeric check
- Character.toLowerCase() for case-insensitive
- Don't forget to handle indices going out of bounds`,
      codeExample: `// Valid Palindrome - O(n) time, O(1) space
// Two pointers with character filtering

public class Solution {
    // ====== BRUTE FORCE: O(n) time, O(n) space ======
    public boolean isPalindromeBruteForce(String s) {
        // Remove non-alphanumeric and convert to lowercase
        String cleaned = s.replaceAll("[^A-Za-z0-9]", "").toLowerCase();
        
        int left = 0;
        int right = cleaned.length() - 1;
        
        while (left < right) {
            if (cleaned.charAt(left) != cleaned.charAt(right)) {
                return false;
            }
            left++;
            right--;
        }
        
        return true;
    }
    
    // ====== OPTIMAL: O(n) time, O(1) space ======
    public boolean isPalindrome(String s) {
        int left = 0;
        int right = s.length() - 1;
        
        while (left < right) {
            // Skip non-alphanumeric from left
            while (left < right && !Character.isLetterOrDigit(s.charAt(left))) {
                left++;
            }
            
            // Skip non-alphanumeric from right
            while (left < right && !Character.isLetterOrDigit(s.charAt(right))) {
                right--;
            }
            
            // Compare characters (case-insensitive)
            if (Character.toLowerCase(s.charAt(left)) != 
                Character.toLowerCase(s.charAt(right))) {
                return false;
            }
            
            left++;
            right--;
        }
        
        return true;
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        System.out.println(sol.isPalindrome("A man, a plan, a canal: Panama")); // true
        System.out.println(sol.isPalindrome("race a car")); // false
        System.out.println(sol.isPalindrome(" ")); // true
    }
}`,
      keyPoints: [
        "Brute Force: O(n) space for cleaned string",
        "Optimal: O(1) space with two pointers skipping invalid chars",
        "Case-insensitive comparison with toLowerCase()",
        "isLetterOrDigit() checks alphanumeric"
      ]
    },
    {
      title: "8. Valid Anagram (Easy)",
      content: `**Problem Statement:**
Given two strings \`s\` and \`t\`, return \`true\` if \`t\` is an anagram of \`s\`, and \`false\` otherwise. An anagram uses all original letters exactly once.

**Constraints:**
- 1 ≤ s.length, t.length ≤ 5 × 10⁴
- s and t consist of lowercase English letters

**Sample Input/Output:**
\`\`\`
Input: s = "anagram", t = "nagaram"
Output: true

Input: s = "rat", t = "car"
Output: false
\`\`\`

**Quick Explanation:**
Count character frequencies in both strings and compare. Or sort both strings and check equality.

**🐌 Brute Force Solution:**
Sort both strings and compare.
• Time: O(n log n) - Sorting dominates
• Space: O(n) - Space for sorted arrays
• Approach: Anagrams have same sorted form

\`\`\`java
// Brute Force: Sorting
public boolean isAnagramBrute(String s, String t) {
    if (s.length() != t.length()) return false;
    char[] sArr = s.toCharArray();
    char[] tArr = t.toCharArray();
    Arrays.sort(sArr);
    Arrays.sort(tArr);
    return Arrays.equals(sArr, tArr);
}
\`\`\`

**🚀 Optimal Solution:**
Use frequency array of size 26 - increment for s, decrement for t.
• Time: O(n) - Single pass through both strings
• Space: O(1) - Fixed size array of 26
• Key Insight: Anagrams have identical character counts

\`\`\`java
// Optimal: Frequency counting
public boolean isAnagram(String s, String t) {
    if (s.length() != t.length()) return false;
    int[] count = new int[26];
    for (int i = 0; i < s.length(); i++) {
        count[s.charAt(i) - 'a']++;
        count[t.charAt(i) - 'a']--;
    }
    for (int c : count) {
        if (c != 0) return false;
    }
    return true;
}
\`\`\`

**💡 Why Optimal is Better:**
Frequency counting is O(n) while sorting is O(n log n). We use a fixed-size array (26 letters), so space is O(1).

**Time Complexity:** O(n) with counting, O(n log n) with sorting
**Space Complexity:** O(1) - fixed size array of 26

**Edge Cases:**
- Different lengths (false immediately)
- Empty strings (true if both empty)
- Single characters
- Same string

**Test Cases:**
\`\`\`
Input: s="a", t="a" → Output: true
Input: s="ab", t="ba" → Output: true
Input: s="ab", t="a" → Output: false
\`\`\`

**Interview Tips:**
- Ask: "Only lowercase letters?" (affects array size)
- Follow-up: "Unicode characters?" → Use HashMap instead
- Follow-up: "Group anagrams" → Related problem`,
      codeExample: `// Valid Anagram - O(n) time, O(1) space
// Character frequency counting with array
import java.util.Arrays;

public class Solution {
    // ====== BRUTE FORCE: O(n log n) time, O(n) space ======
    public boolean isAnagramSorting(String s, String t) {
        if (s.length() != t.length()) {
            return false;
        }
        
        char[] sArr = s.toCharArray();
        char[] tArr = t.toCharArray();
        Arrays.sort(sArr);
        Arrays.sort(tArr);
        
        return Arrays.equals(sArr, tArr);
    }
    
    // ====== OPTIMAL: O(n) time, O(1) space ======
    public boolean isAnagram(String s, String t) {
        // Quick length check
        if (s.length() != t.length()) {
            return false;
        }
        
        // Frequency array for 26 lowercase letters
        int[] count = new int[26];
        
        // Increment for s, decrement for t
        for (int i = 0; i < s.length(); i++) {
            count[s.charAt(i) - 'a']++;
            count[t.charAt(i) - 'a']--;
        }
        
        // All counts should be 0 for anagram
        for (int c : count) {
            if (c != 0) {
                return false;
            }
        }
        
        return true;
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        System.out.println(sol.isAnagram("anagram", "nagaram")); // true
        System.out.println(sol.isAnagram("rat", "car"));         // false
    }
}`,
      keyPoints: [
        "Brute Force: O(n log n) sorting approach",
        "Optimal: O(n) frequency counting with int[26]",
        "Space O(1) for fixed alphabet size",
        "Check length first for early exit"
      ]
    },
    {
      title: "9. Longest Substring Without Repeating Characters (Medium)",
      content: `**Problem Statement:**
Given a string \`s\`, find the length of the longest substring without repeating characters.

**Constraints:**
- 0 ≤ s.length ≤ 5 × 10⁴
- s consists of English letters, digits, symbols, spaces

**Sample Input/Output:**
\`\`\`
Input: s = "abcabcbb"
Output: 3
Explanation: "abc" is the longest substring without repeating characters
\`\`\`

**Quick Explanation:**
Sliding window with HashSet/HashMap. Expand window right, shrink from left when duplicate found.

**🐌 Brute Force Solution:**
Check every possible substring for uniqueness.
• Time: O(n³) - Check all substrings, verify each
• Space: O(min(n, m)) - Character set size
• Approach: Triple nested loops

\`\`\`java
// Brute Force: Check all substrings
public int lengthOfLongestSubstringBrute(String s) {
    int maxLen = 0;
    for (int i = 0; i < s.length(); i++) {
        for (int j = i; j < s.length(); j++) {
            if (allUnique(s, i, j)) {
                maxLen = Math.max(maxLen, j - i + 1);
            }
        }
    }
    return maxLen;
}

private boolean allUnique(String s, int start, int end) {
    Set<Character> set = new HashSet<>();
    for (int i = start; i <= end; i++) {
        if (set.contains(s.charAt(i))) return false;
        set.add(s.charAt(i));
    }
    return true;
}
\`\`\`

**🚀 Optimal Solution:**
Sliding window with HashMap storing last index of each character.
• Time: O(n) - Each character visited at most twice
• Space: O(min(n, m)) - Character set size
• Key Insight: Jump left pointer to position after duplicate

\`\`\`java
// Optimal: Sliding window with HashMap
public int lengthOfLongestSubstring(String s) {
    Map<Character, Integer> lastSeen = new HashMap<>();
    int maxLen = 0, left = 0;
    for (int right = 0; right < s.length(); right++) {
        char c = s.charAt(right);
        if (lastSeen.containsKey(c) && lastSeen.get(c) >= left) {
            left = lastSeen.get(c) + 1;
        }
        lastSeen.put(c, right);
        maxLen = Math.max(maxLen, right - left + 1);
    }
    return maxLen;
}
\`\`\`

**💡 Why Optimal is Better:**
Instead of checking every substring, we slide a window. When a duplicate is found, we jump the left pointer to skip past the previous occurrence, avoiding redundant checks.

**Trace for "abcabcbb":**
\`\`\`
right=0: c='a', left=0, lastSeen={a:0}, maxLen=1
right=1: c='b', left=0, lastSeen={a:0,b:1}, maxLen=2
right=2: c='c', left=0, lastSeen={a:0,b:1,c:2}, maxLen=3
right=3: c='a', 'a' at 0 >= left(0), left=1, lastSeen={a:3,b:1,c:2}, maxLen=3
right=4: c='b', 'b' at 1 >= left(1), left=2, lastSeen={a:3,b:4,c:2}, maxLen=3
...
\`\`\`

**Time Complexity:** O(n) - each character visited at most twice
**Space Complexity:** O(min(n, m)) where m is character set size

**Edge Cases:**
- Empty string (return 0)
- All same characters (return 1)
- All unique characters (return n)
- Single character

**Test Cases:**
\`\`\`
Input: "bbbbb" → Output: 1
Input: "pwwkew" → Output: 3 ("wke")
Input: " " → Output: 1
\`\`\`

**Interview Tips:**
- Sliding window is classic pattern for substring problems
- HashMap vs HashSet: HashMap can jump, HashSet must slide
- Follow-up: "K distinct characters" → Similar approach`,
      codeExample: `// Longest Substring Without Repeating Characters
// O(n) time, O(min(n, m)) space
import java.util.*;

public class Solution {
    // ====== BRUTE FORCE: O(n³) time ======
    public int lengthOfLongestSubstringBruteForce(String s) {
        int maxLen = 0;
        for (int i = 0; i < s.length(); i++) {
            for (int j = i; j < s.length(); j++) {
                if (allUnique(s, i, j)) {
                    maxLen = Math.max(maxLen, j - i + 1);
                }
            }
        }
        return maxLen;
    }
    
    private boolean allUnique(String s, int start, int end) {
        Set<Character> set = new HashSet<>();
        for (int i = start; i <= end; i++) {
            if (set.contains(s.charAt(i))) return false;
            set.add(s.charAt(i));
        }
        return true;
    }
    
    // ====== OPTIMAL: O(n) time, sliding window ======
    public int lengthOfLongestSubstring(String s) {
        Map<Character, Integer> lastSeen = new HashMap<>();
        int maxLen = 0;
        int left = 0;
        
        for (int right = 0; right < s.length(); right++) {
            char c = s.charAt(right);
            
            // If character seen and within current window
            if (lastSeen.containsKey(c) && lastSeen.get(c) >= left) {
                // Move left past the previous occurrence
                left = lastSeen.get(c) + 1;
            }
            
            // Update last seen position
            lastSeen.put(c, right);
            
            // Update max length
            maxLen = Math.max(maxLen, right - left + 1);
        }
        
        return maxLen;
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        System.out.println(sol.lengthOfLongestSubstring("abcabcbb")); // 3
        System.out.println(sol.lengthOfLongestSubstring("bbbbb"));    // 1
        System.out.println(sol.lengthOfLongestSubstring("pwwkew"));   // 3
    }
}`,
      keyPoints: [
        "Brute Force: O(n³) checks all substrings",
        "Optimal: O(n) sliding window with HashMap",
        "HashMap stores last index for O(1) jump",
        "Window size = right - left + 1"
      ]
    },
    {
      title: "10. Move Zeroes (Easy)",
      content: `**Problem Statement:**
Given an integer array \`nums\`, move all 0's to the end while maintaining the relative order of the non-zero elements. Must be done in-place.

**Constraints:**
- 1 ≤ nums.length ≤ 10⁴
- -2³¹ ≤ nums[i] ≤ 2³¹ - 1

**Sample Input/Output:**
\`\`\`
Input: nums = [0, 1, 0, 3, 12]
Output: [1, 3, 12, 0, 0]
\`\`\`

**Quick Explanation:**
Use two pointers - one for reading (non-zeros), one for writing. Swap non-zeros to front, zeros naturally move to end.

**🐌 Brute Force Solution:**
Create new array, copy non-zeros first, then zeros.
• Time: O(n) - Two passes
• Space: O(n) - New array needed
• Approach: Not in-place, violates constraint

\`\`\`java
// Brute Force: Extra space (NOT in-place)
public int[] moveZeroesBrute(int[] nums) {
    int[] result = new int[nums.length];
    int index = 0;
    for (int num : nums) {
        if (num != 0) result[index++] = num;
    }
    return result;
}
\`\`\`

**🚀 Optimal Solution:**
Two pointers: swap non-zeros to front position.
• Time: O(n) - Single pass
• Space: O(1) - In-place
• Key Insight: Keep a "write pointer" for non-zeros

\`\`\`java
// Optimal: Two-pointer swap
public void moveZeroes(int[] nums) {
    int writeIdx = 0;
    for (int i = 0; i < nums.length; i++) {
        if (nums[i] != 0) {
            int temp = nums[writeIdx];
            nums[writeIdx] = nums[i];
            nums[i] = temp;
            writeIdx++;
        }
    }
}
\`\`\`

**💡 Why Optimal is Better:**
Swapping in-place uses O(1) space. The write pointer keeps track of where the next non-zero should go. All elements after write pointer become zeros naturally.

**Trace for [0,1,0,3,12]:**
\`\`\`
Initial: writeIdx=0
i=0: nums[0]=0, skip
i=1: nums[1]=1, swap with nums[0], writeIdx=1 → [1,0,0,3,12]
i=2: nums[2]=0, skip
i=3: nums[3]=3, swap with nums[1], writeIdx=2 → [1,3,0,0,12]
i=4: nums[4]=12, swap with nums[2], writeIdx=3 → [1,3,12,0,0]
\`\`\`

**Time Complexity:** O(n) - single pass
**Space Complexity:** O(1) - in-place

**Edge Cases:**
- No zeros
- All zeros
- Single element
- Zeros already at end

**Test Cases:**
\`\`\`
Input: [0] → Output: [0]
Input: [1,0] → Output: [1,0]
Input: [0,0,1] → Output: [1,0,0]
\`\`\`

**Interview Tips:**
- In-place is the key requirement
- Maintain relative order of non-zeros
- Swap approach minimizes writes compared to shift approach`,
      codeExample: `// Move Zeroes - O(n) time, O(1) space
// Two-pointer in-place swap

public class Solution {
    // ====== BRUTE FORCE: O(n) time, O(n) space (NOT in-place) ======
    public int[] moveZeroesBruteForce(int[] nums) {
        int[] result = new int[nums.length];
        int index = 0;
        for (int num : nums) {
            if (num != 0) result[index++] = num;
        }
        // Rest are already zeros (default value)
        return result;
    }
    
    // ====== OPTIMAL: O(n) time, O(1) space ======
    public void moveZeroes(int[] nums) {
        int writeIdx = 0; // Position to write next non-zero
        
        for (int i = 0; i < nums.length; i++) {
            if (nums[i] != 0) {
                // Swap non-zero to writeIdx position
                int temp = nums[writeIdx];
                nums[writeIdx] = nums[i];
                nums[i] = temp;
                writeIdx++;
            }
        }
    }
    
    // Alternative: Copy then fill zeros
    public void moveZeroesAlt(int[] nums) {
        int writeIdx = 0;
        
        // Copy all non-zeros to front
        for (int num : nums) {
            if (num != 0) {
                nums[writeIdx++] = num;
            }
        }
        
        // Fill remaining with zeros
        while (writeIdx < nums.length) {
            nums[writeIdx++] = 0;
        }
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        int[] nums = {0, 1, 0, 3, 12};
        sol.moveZeroes(nums);
        for (int n : nums) System.out.print(n + " "); // 1 3 12 0 0
    }
}`,
      keyPoints: [
        "Brute Force: O(n) space creates new array",
        "Optimal: O(1) space with two-pointer swap",
        "Write pointer tracks next non-zero position",
        "Relative order preserved, zeros move to end"
      ]
    },
    {
      title: "## Linked Lists (11-15)",
      content: `Linked list problems test your pointer manipulation skills. Master traversal, reversal, and the fast/slow pointer technique.`,
      keyPoints: [
        "Pointer manipulation",
        "Fast and slow pointers",
        "Dummy head technique",
        "In-place modifications"
      ]
    },
    {
      title: "11. Reverse Linked List (Easy)",
      content: `**Problem Statement:**
Given the head of a singly linked list, reverse the list and return the new head.

**Constraints:**
- Number of nodes: [0, 5000]
- -5000 ≤ Node.val ≤ 5000

**Sample Input/Output:**
\`\`\`
Input: head = [1,2,3,4,5]
Output: [5,4,3,2,1]
\`\`\`

**Quick Explanation:**
Iterate through the list, reversing each pointer to point to the previous node instead of the next.

**🐌 Brute Force Solution:**
Use a stack or array to store values, then create new list.
• Time: O(n) - Two passes
• Space: O(n) - Extra storage
• Approach: Store all values, rebuild in reverse

\`\`\`java
// Brute Force: Using stack
public ListNode reverseListBrute(ListNode head) {
    Stack<Integer> stack = new Stack<>();
    ListNode curr = head;
    while (curr != null) {
        stack.push(curr.val);
        curr = curr.next;
    }
    ListNode dummy = new ListNode(0);
    curr = dummy;
    while (!stack.isEmpty()) {
        curr.next = new ListNode(stack.pop());
        curr = curr.next;
    }
    return dummy.next;
}
\`\`\`

**🚀 Optimal Solution:**
Iteratively reverse pointers using three pointers: prev, curr, next.
• Time: O(n) - Single pass
• Space: O(1) - Only three pointers
• Key Insight: Save next before reversing, then advance

\`\`\`java
// Optimal: Iterative pointer reversal
public ListNode reverseList(ListNode head) {
    ListNode prev = null;
    ListNode curr = head;
    while (curr != null) {
        ListNode next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
    }
    return prev;
}
\`\`\`

**💡 Why Optimal is Better:**
In-place reversal uses only O(1) space. We simply redirect each pointer to the previous node as we traverse.

**Trace for 1→2→3→4→5:**
\`\`\`
Initial: prev=null, curr=1
Step 1: next=2, 1.next=null, prev=1, curr=2 → null←1  2→3→4→5
Step 2: next=3, 2.next=1, prev=2, curr=3 → null←1←2  3→4→5
Step 3: next=4, 3.next=2, prev=3, curr=4 → null←1←2←3  4→5
Step 4: next=5, 4.next=3, prev=4, curr=5 → null←1←2←3←4  5
Step 5: next=null, 5.next=4, prev=5, curr=null → null←1←2←3←4←5
Return prev (5)
\`\`\`

**Time Complexity:** O(n) - visit each node once
**Space Complexity:** O(1) - only three pointers

**Edge Cases:**
- Empty list (return null)
- Single node (return same node)
- Two nodes

**Test Cases:**
\`\`\`
Input: [] → Output: []
Input: [1] → Output: [1]
Input: [1,2] → Output: [2,1]
\`\`\`

**Interview Tips:**
- Draw the pointers to visualize
- Common follow-up: reverse between positions m and n
- Recursive solution uses O(n) stack space`,
      codeExample: `// Reverse Linked List - O(n) time, O(1) space

class ListNode {
    int val;
    ListNode next;
    ListNode(int val) { this.val = val; }
}

public class Solution {
    // ====== BRUTE FORCE: O(n) time, O(n) space ======
    public ListNode reverseListBruteForce(ListNode head) {
        java.util.Stack<Integer> stack = new java.util.Stack<>();
        ListNode curr = head;
        while (curr != null) {
            stack.push(curr.val);
            curr = curr.next;
        }
        ListNode dummy = new ListNode(0);
        curr = dummy;
        while (!stack.isEmpty()) {
            curr.next = new ListNode(stack.pop());
            curr = curr.next;
        }
        return dummy.next;
    }
    
    // ====== OPTIMAL: O(n) time, O(1) space ======
    public ListNode reverseList(ListNode head) {
        ListNode prev = null;
        ListNode curr = head;
        
        while (curr != null) {
            // Save next before reversing
            ListNode next = curr.next;
            
            // Reverse the pointer
            curr.next = prev;
            
            // Advance pointers
            prev = curr;
            curr = next;
        }
        
        // prev is new head
        return prev;
    }
    
    // Recursive approach (O(n) space for stack)
    public ListNode reverseListRecursive(ListNode head) {
        if (head == null || head.next == null) {
            return head;
        }
        
        ListNode newHead = reverseListRecursive(head.next);
        head.next.next = head;
        head.next = null;
        
        return newHead;
    }
}`,
      keyPoints: [
        "Brute Force: O(n) space using stack/array",
        "Optimal: O(1) space with three pointers",
        "Pattern: save next, reverse, advance",
        "Foundation for many linked list problems"
      ]
    },
    {
      title: "12. Linked List Cycle (Easy)",
      content: `**Problem Statement:**
Given the head of a linked list, determine if it has a cycle. A cycle exists if a node can be reached again by following next pointers.

**Constraints:**
- Number of nodes: [0, 10⁴]
- -10⁵ ≤ Node.val ≤ 10⁵
- pos is -1 or valid index

**Sample Input/Output:**
\`\`\`
Input: head = [3,2,0,-4], pos = 1 (tail connects to node index 1)
Output: true
\`\`\`

**Quick Explanation:**
Use Floyd's Cycle Detection (tortoise and hare): slow pointer moves 1 step, fast moves 2 steps. If they meet, there's a cycle.

**🐌 Brute Force Solution:**
Use a HashSet to track visited nodes.
• Time: O(n) - Visit each node once
• Space: O(n) - Store all nodes
• Approach: If we see a node twice, there's a cycle

\`\`\`java
// Brute Force: HashSet
public boolean hasCycleBrute(ListNode head) {
    Set<ListNode> seen = new HashSet<>();
    ListNode curr = head;
    while (curr != null) {
        if (seen.contains(curr)) return true;
        seen.add(curr);
        curr = curr.next;
    }
    return false;
}
\`\`\`

**🚀 Optimal Solution (Floyd's Algorithm):**
Two pointers: slow (1 step) and fast (2 steps). They meet inside cycle.
• Time: O(n) - Fast pointer covers at most 2n steps
• Space: O(1) - Only two pointers
• Key Insight: In a cycle, fast will eventually lap slow

\`\`\`java
// Optimal: Floyd's Tortoise and Hare
public boolean hasCycle(ListNode head) {
    if (head == null || head.next == null) return false;
    ListNode slow = head;
    ListNode fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) return true;
    }
    return false;
}
\`\`\`

**💡 Why Optimal is Better:**
Floyd's algorithm uses O(1) space by using two pointers instead of storing visited nodes. The fast pointer either reaches null (no cycle) or catches up to slow (cycle).

**Time Complexity:** O(n)
**Space Complexity:** O(1)

**Edge Cases:**
- Empty list (no cycle)
- Single node without cycle
- Single node with self-loop
- Cycle at beginning

**Test Cases:**
\`\`\`
Input: [1], no cycle → Output: false
Input: [1,2], no cycle → Output: false
Input: [1,2], tail connects to head → Output: true
\`\`\`

**Interview Tips:**
- Floyd's algorithm is essential knowledge
- Follow-up: "Find where cycle starts" → Reset one pointer to head after detection`,
      codeExample: `// Linked List Cycle - Floyd's Algorithm
// O(n) time, O(1) space

class ListNode {
    int val;
    ListNode next;
    ListNode(int x) {
        val = x;
        next = null;
    }
}

public class Solution {
    // ====== BRUTE FORCE: O(n) time, O(n) space ======
    public boolean hasCycleBruteForce(ListNode head) {
        java.util.Set<ListNode> seen = new java.util.HashSet<>();
        ListNode curr = head;
        while (curr != null) {
            if (seen.contains(curr)) return true;
            seen.add(curr);
            curr = curr.next;
        }
        return false;
    }
    
    // ====== OPTIMAL: O(n) time, O(1) space ======
    public boolean hasCycle(ListNode head) {
        if (head == null || head.next == null) {
            return false;
        }
        
        ListNode slow = head;
        ListNode fast = head;
        
        // Fast moves 2 steps, slow moves 1 step
        while (fast != null && fast.next != null) {
            slow = slow.next;        // 1 step
            fast = fast.next.next;   // 2 steps
            
            // If they meet, there's a cycle
            if (slow == fast) {
                return true;
            }
        }
        
        // Fast reached end - no cycle
        return false;
    }
    
    // Follow-up: Find where cycle begins
    public ListNode detectCycle(ListNode head) {
        if (head == null) return null;
        
        ListNode slow = head;
        ListNode fast = head;
        
        // Detect cycle
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            
            if (slow == fast) {
                // Reset one pointer to head
                slow = head;
                while (slow != fast) {
                    slow = slow.next;
                    fast = fast.next;
                }
                return slow; // Cycle start
            }
        }
        
        return null; // No cycle
    }
}`,
      keyPoints: [
        "Brute Force: O(n) space using HashSet",
        "Optimal: Floyd's O(1) space with two pointers",
        "Slow moves 1, fast moves 2",
        "They meet inside cycle if one exists"
      ]
    },
    {
      title: "13. Merge Two Sorted Lists (Easy)",
      content: `**Problem Statement:**
Merge two sorted linked lists and return the head of the merged sorted list. Build result by splicing together nodes from both lists.

**Constraints:**
- Number of nodes in both lists: [0, 50]
- -100 ≤ Node.val ≤ 100
- Both lists are sorted in non-decreasing order

**Sample Input/Output:**
\`\`\`
Input: list1 = [1,2,4], list2 = [1,3,4]
Output: [1,1,2,3,4,4]
\`\`\`

**Quick Explanation:**
Use a dummy head and compare nodes from both lists, attaching smaller one to result. Handle remaining nodes.

**🐌 Brute Force Solution:**
Collect all values in array, sort, create new list.
• Time: O((m+n) log(m+n)) - Sorting dominates
• Space: O(m+n) - Array for all values
• Approach: Ignore sorted property

\`\`\`java
// Brute Force: Collect, sort, rebuild
public ListNode mergeTwoListsBrute(ListNode l1, ListNode l2) {
    List<Integer> values = new ArrayList<>();
    while (l1 != null) { values.add(l1.val); l1 = l1.next; }
    while (l2 != null) { values.add(l2.val); l2 = l2.next; }
    Collections.sort(values);
    ListNode dummy = new ListNode(0);
    ListNode curr = dummy;
    for (int val : values) {
        curr.next = new ListNode(val);
        curr = curr.next;
    }
    return dummy.next;
}
\`\`\`

**🚀 Optimal Solution:**
Compare heads and link smaller node, then advance that pointer.
• Time: O(m+n) - Visit each node once
• Space: O(1) - Only pointers
• Key Insight: Lists are already sorted, just merge

\`\`\`java
// Optimal: Two-pointer merge
public ListNode mergeTwoLists(ListNode l1, ListNode l2) {
    ListNode dummy = new ListNode(0);
    ListNode curr = dummy;
    while (l1 != null && l2 != null) {
        if (l1.val <= l2.val) {
            curr.next = l1;
            l1 = l1.next;
        } else {
            curr.next = l2;
            l2 = l2.next;
        }
        curr = curr.next;
    }
    curr.next = (l1 != null) ? l1 : l2;
    return dummy.next;
}
\`\`\`

**💡 Why Optimal is Better:**
We leverage that both lists are already sorted. By comparing heads, we always pick the smallest available element in O(1) time.

**Time Complexity:** O(m + n)
**Space Complexity:** O(1)

**Edge Cases:**
- One or both lists empty
- One list exhausts before other
- Lists of different lengths

**Test Cases:**
\`\`\`
Input: [], [] → Output: []
Input: [], [0] → Output: [0]
Input: [2], [1] → Output: [1,2]
\`\`\`

**Interview Tips:**
- Dummy node pattern is crucial
- Follow-up: "Merge k sorted lists" → Use heap or divide & conquer`,
      codeExample: `// Merge Two Sorted Lists - O(m+n) time, O(1) space
// Dummy head technique

class ListNode {
    int val;
    ListNode next;
    ListNode(int val) { this.val = val; }
}

public class Solution {
    // ====== BRUTE FORCE: O((m+n)log(m+n)) time, O(m+n) space ======
    public ListNode mergeTwoListsBruteForce(ListNode l1, ListNode l2) {
        java.util.List<Integer> values = new java.util.ArrayList<>();
        while (l1 != null) { values.add(l1.val); l1 = l1.next; }
        while (l2 != null) { values.add(l2.val); l2 = l2.next; }
        java.util.Collections.sort(values);
        ListNode dummy = new ListNode(0);
        ListNode curr = dummy;
        for (int val : values) {
            curr.next = new ListNode(val);
            curr = curr.next;
        }
        return dummy.next;
    }
    
    // ====== OPTIMAL: O(m+n) time, O(1) space ======
    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {
        // Dummy node simplifies edge cases
        ListNode dummy = new ListNode(0);
        ListNode current = dummy;
        
        // Compare and link smaller node
        while (list1 != null && list2 != null) {
            if (list1.val <= list2.val) {
                current.next = list1;
                list1 = list1.next;
            } else {
                current.next = list2;
                list2 = list2.next;
            }
            current = current.next;
        }
        
        // Attach remaining nodes
        current.next = (list1 != null) ? list1 : list2;
        
        // Return actual head (skip dummy)
        return dummy.next;
    }
    
    // Recursive approach
    public ListNode mergeTwoListsRecursive(ListNode l1, ListNode l2) {
        if (l1 == null) return l2;
        if (l2 == null) return l1;
        
        if (l1.val < l2.val) {
            l1.next = mergeTwoListsRecursive(l1.next, l2);
            return l1;
        } else {
            l2.next = mergeTwoListsRecursive(l1, l2.next);
            return l2;
        }
    }
}`,
      keyPoints: [
        "Brute Force: O((m+n)log(m+n)) ignores sorted property",
        "Optimal: O(m+n) leverages sorted lists",
        "Dummy head avoids edge case handling",
        "Don't forget remaining nodes"
      ]
    },
    {
      title: "14. Remove Nth Node From End of List (Medium)",
      content: `**Problem Statement:**
Given a linked list, remove the nth node from the end and return the head. Do this in one pass.

**Constraints:**
- Number of nodes: [1, 30]
- 0 ≤ Node.val ≤ 100
- 1 ≤ n ≤ number of nodes

**Sample Input/Output:**
\`\`\`
Input: head = [1,2,3,4,5], n = 2
Output: [1,2,3,5]
Explanation: Remove 4 (2nd from end)
\`\`\`

**Quick Explanation:**
Use two pointers with n-node gap. When fast reaches end, slow is at node before target. Remove by skipping.

**🐌 Brute Force Solution:**
Two passes: first count length, second find and remove.
• Time: O(n) - Two passes
• Space: O(1) - Only counter
• Approach: Position = length - n

\`\`\`java
// Brute Force: Two passes
public ListNode removeNthFromEndBrute(ListNode head, int n) {
    int length = 0;
    ListNode curr = head;
    while (curr != null) { length++; curr = curr.next; }
    
    int removeIdx = length - n;
    if (removeIdx == 0) return head.next;
    
    curr = head;
    for (int i = 0; i < removeIdx - 1; i++) curr = curr.next;
    curr.next = curr.next.next;
    return head;
}
\`\`\`

**🚀 Optimal Solution:**
One pass with two pointers n+1 apart.
• Time: O(n) - Single pass
• Space: O(1) - Two pointers
• Key Insight: When fast is at end, slow is at predecessor

\`\`\`java
// Optimal: Two pointers with n-gap
public ListNode removeNthFromEnd(ListNode head, int n) {
    ListNode dummy = new ListNode(0);
    dummy.next = head;
    ListNode fast = dummy, slow = dummy;
    for (int i = 0; i <= n; i++) fast = fast.next;
    while (fast != null) {
        slow = slow.next;
        fast = fast.next;
    }
    slow.next = slow.next.next;
    return dummy.next;
}
\`\`\`

**💡 Why Optimal is Better:**
By maintaining a gap of n nodes between two pointers, when the fast pointer reaches the end, the slow pointer is exactly at the node before the one to remove.

**Time Complexity:** O(n) - single pass
**Space Complexity:** O(1)

**Edge Cases:**
- Remove head node (n equals list length)
- Single node list
- n = 1 (remove last node)

**Test Cases:**
\`\`\`
Input: [1], n=1 → Output: []
Input: [1,2], n=1 → Output: [1]
Input: [1,2], n=2 → Output: [2]
\`\`\`

**Interview Tips:**
- Dummy node handles "remove head" case
- One pass requirement is key`,
      codeExample: `// Remove Nth Node From End - O(n) time, O(1) space
// Two pointers with n-gap technique

class ListNode {
    int val;
    ListNode next;
    ListNode(int val) { this.val = val; }
}

public class Solution {
    // ====== BRUTE FORCE: O(n) two passes ======
    public ListNode removeNthFromEndBruteForce(ListNode head, int n) {
        int length = 0;
        ListNode curr = head;
        while (curr != null) { length++; curr = curr.next; }
        
        int removeIdx = length - n;
        if (removeIdx == 0) return head.next;
        
        curr = head;
        for (int i = 0; i < removeIdx - 1; i++) curr = curr.next;
        curr.next = curr.next.next;
        return head;
    }
    
    // ====== OPTIMAL: O(n) single pass ======
    public ListNode removeNthFromEnd(ListNode head, int n) {
        // Dummy handles edge case of removing head
        ListNode dummy = new ListNode(0);
        dummy.next = head;
        
        ListNode fast = dummy;
        ListNode slow = dummy;
        
        // Move fast n+1 steps ahead
        for (int i = 0; i <= n; i++) {
            fast = fast.next;
        }
        
        // Move both until fast reaches end
        while (fast != null) {
            slow = slow.next;
            fast = fast.next;
        }
        
        // Remove the nth node
        slow.next = slow.next.next;
        
        return dummy.next;
    }
}`,
      keyPoints: [
        "Brute Force: Two passes - count then remove",
        "Optimal: Single pass with two pointers",
        "Pointers maintain n-step gap",
        "Dummy node handles removing head"
      ]
    },
    {
      title: "15. Middle of the Linked List (Easy)",
      content: `**Problem Statement:**
Given the head of a linked list, return the middle node. If two middle nodes, return the second middle.

**Constraints:**
- Number of nodes: [1, 100]
- 1 ≤ Node.val ≤ 100

**Sample Input/Output:**
\`\`\`
Input: head = [1,2,3,4,5]
Output: [3,4,5] (node with value 3)

Input: head = [1,2,3,4,5,6]
Output: [4,5,6] (second middle, value 4)
\`\`\`

**Quick Explanation:**
Slow and fast pointers: slow moves 1 step, fast moves 2 steps. When fast reaches end, slow is at middle.

**🐌 Brute Force Solution:**
Two passes: count length, then find middle.
• Time: O(n) - Two passes
• Space: O(1) - Only counter
• Approach: Middle is at length/2

\`\`\`java
// Brute Force: Two passes
public ListNode middleNodeBrute(ListNode head) {
    int length = 0;
    ListNode curr = head;
    while (curr != null) { length++; curr = curr.next; }
    
    curr = head;
    for (int i = 0; i < length / 2; i++) curr = curr.next;
    return curr;
}
\`\`\`

**🚀 Optimal Solution:**
Fast/slow pointers: fast moves 2x speed.
• Time: O(n) - Single pass
• Space: O(1) - Two pointers
• Key Insight: Fast travels 2x distance of slow

\`\`\`java
// Optimal: Fast and slow pointers
public ListNode middleNode(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow;
}
\`\`\`

**💡 Why Optimal is Better:**
Single pass instead of two. When fast reaches the end (having traveled n steps), slow has traveled n/2 steps, landing on the middle.

**Time Complexity:** O(n)
**Space Complexity:** O(1)

**Edge Cases:**
- Single node (return that node)
- Two nodes (return second)

**Test Cases:**
\`\`\`
Input: [1] → Output: [1]
Input: [1,2] → Output: [2]
\`\`\`

**Interview Tips:**
- Classic slow/fast pointer application
- Works because fast travels 2x distance`,
      codeExample: `// Middle of Linked List - O(n) time, O(1) space
// Slow and fast pointer technique

class ListNode {
    int val;
    ListNode next;
    ListNode(int val) { this.val = val; }
}

public class Solution {
    // ====== BRUTE FORCE: O(n) two passes ======
    public ListNode middleNodeBruteForce(ListNode head) {
        int length = 0;
        ListNode curr = head;
        while (curr != null) { length++; curr = curr.next; }
        
        curr = head;
        for (int i = 0; i < length / 2; i++) curr = curr.next;
        return curr;
    }
    
    // ====== OPTIMAL: O(n) single pass ======
    public ListNode middleNode(ListNode head) {
        ListNode slow = head;
        ListNode fast = head;
        
        // Fast moves 2 steps, slow moves 1
        // When fast reaches end, slow is at middle
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        
        return slow;
    }
}`,
      keyPoints: [
        "Brute Force: Two passes - count then find",
        "Optimal: Single pass with fast/slow pointers",
        "Fast travels 2x speed",
        "For even length, returns second middle"
      ]
    },
    {
      title: "## Stacks & Queues (16-20)",
      content: `Stack and queue problems test your understanding of LIFO/FIFO data structures. Essential for parsing, expression evaluation, and BFS.`,
      keyPoints: [
        "Stack: LIFO (Last In, First Out)",
        "Queue: FIFO (First In, First Out)",
        "Monotonic stack pattern",
        "Two stacks can simulate a queue"
      ]
    },
    {
      title: "16. Valid Parentheses (Easy)",
      content: `**Problem Statement:**
Given a string containing just '(', ')', '{', '}', '[', ']', determine if the input string is valid. Open brackets must be closed by the same type and in correct order.

**Constraints:**
- 1 ≤ s.length ≤ 10⁴
- s consists of parentheses only

**Sample Input/Output:**
\`\`\`
Input: s = "()[]{}"
Output: true

Input: s = "([)]"
Output: false
\`\`\`

**Quick Explanation:**
Use a stack. Push opening brackets, pop and compare for closing brackets. Valid if stack is empty at end.

**🐌 Brute Force Solution:**
Repeatedly remove adjacent pairs until no more can be removed.
• Time: O(n²) - Each removal is O(n), may need n/2 passes
• Space: O(n) - String manipulation
• Approach: Replace "()", "[]", "{}" with empty string

\`\`\`java
// Brute Force: Repeated replacement
public boolean isValidBrute(String s) {
    while (s.contains("()") || s.contains("[]") || s.contains("{}")) {
        s = s.replace("()", "").replace("[]", "").replace("{}", "");
    }
    return s.isEmpty();
}
\`\`\`

**🚀 Optimal Solution:**
Stack-based matching: push opening, pop and match closing.
• Time: O(n) - Single pass
• Space: O(n) - Stack size
• Key Insight: Most recent opening must match first closing

\`\`\`java
// Optimal: Stack-based matching
public boolean isValid(String s) {
    Stack<Character> stack = new Stack<>();
    Map<Character, Character> map = Map.of(')', '(', '}', '{', ']', '[');
    for (char c : s.toCharArray()) {
        if (map.containsKey(c)) {
            if (stack.isEmpty() || stack.pop() != map.get(c)) return false;
        } else {
            stack.push(c);
        }
    }
    return stack.isEmpty();
}
\`\`\`

**💡 Why Optimal is Better:**
Stack naturally handles nesting. Each character is processed once, giving O(n) time instead of O(n²) for repeated string operations.

**Time Complexity:** O(n)
**Space Complexity:** O(n)

**Edge Cases:**
- Single bracket (invalid)
- All opening brackets (invalid)
- Empty string (valid)
- Nested brackets

**Test Cases:**
\`\`\`
Input: "()" → Output: true
Input: "([)]" → Output: false
Input: "{[]}" → Output: true
\`\`\`

**Interview Tips:**
- HashMap can map closing to opening brackets
- Stack must be empty at end
- Classic stack problem`,
      codeExample: `// Valid Parentheses - O(n) time, O(n) space
// Stack-based matching
import java.util.Stack;
import java.util.Map;
import java.util.HashMap;

public class Solution {
    // ====== BRUTE FORCE: O(n²) time ======
    public boolean isValidBruteForce(String s) {
        while (s.contains("()") || s.contains("[]") || s.contains("{}")) {
            s = s.replace("()", "").replace("[]", "").replace("{}", "");
        }
        return s.isEmpty();
    }
    
    // ====== OPTIMAL: O(n) time ======
    public boolean isValid(String s) {
        Stack<Character> stack = new Stack<>();
        
        // Map closing bracket to opening bracket
        Map<Character, Character> map = new HashMap<>();
        map.put(')', '(');
        map.put('}', '{');
        map.put(']', '[');
        
        for (char c : s.toCharArray()) {
            if (map.containsKey(c)) {
                // Closing bracket
                if (stack.isEmpty() || stack.pop() != map.get(c)) {
                    return false;
                }
            } else {
                // Opening bracket
                stack.push(c);
            }
        }
        
        // Valid only if all brackets matched
        return stack.isEmpty();
    }
}`,
      keyPoints: [
        "Brute Force: O(n²) repeated string replacement",
        "Optimal: O(n) stack-based matching",
        "Stack naturally handles nesting",
        "Check stack empty at end"
      ]
    },
    {
      title: "17. Implement Queue using Stacks (Easy)",
      content: `**Problem Statement:**
Implement a FIFO queue using only two stacks. Support push, pop, peek, and empty operations.

**Constraints:**
- 1 ≤ x ≤ 9
- At most 100 calls to push, pop, peek, empty
- All pop and peek calls are valid

**Sample Input/Output:**
\`\`\`
MyQueue queue = new MyQueue();
queue.push(1); queue.push(2);
queue.peek();  // returns 1
queue.pop();   // returns 1
queue.empty(); // returns false
\`\`\`

**Quick Explanation:**
Two stacks: input stack for push, output stack for pop/peek. Transfer elements when output is empty.

**🐌 Brute Force Solution:**
Transfer all elements between stacks for every operation.
• Time: O(n) per operation
• Space: O(n)
• Approach: Reverse order for each pop

**🚀 Optimal Solution:**
Lazy transfer: only transfer from input to output when output is empty.
• Time: Amortized O(1) per operation
• Space: O(n)
• Key Insight: Each element is transferred at most once

\`\`\`java
// Optimal: Lazy transfer between stacks
class MyQueue {
    Stack<Integer> input = new Stack<>();
    Stack<Integer> output = new Stack<>();
    
    public void push(int x) { input.push(x); }
    
    public int pop() {
        peek();
        return output.pop();
    }
    
    public int peek() {
        if (output.isEmpty()) {
            while (!input.isEmpty()) output.push(input.pop());
        }
        return output.peek();
    }
    
    public boolean empty() { return input.isEmpty() && output.isEmpty(); }
}
\`\`\`

**💡 Why Optimal is Better:**
Amortized O(1) because each element is pushed/popped from each stack at most once. The transfer happens only when needed, not for every operation.

**Time Complexity:** Amortized O(1) for all operations
**Space Complexity:** O(n)

**Edge Cases:**
- Pop/peek on empty queue (guaranteed valid per constraints)
- Alternating push and pop operations

**Interview Tips:**
- Amortized analysis: each element transferred at most once
- Know the difference: implement stack using queues is also common`,
      codeExample: `// Queue using Two Stacks - Amortized O(1) operations
import java.util.Stack;

class MyQueue {
    private Stack<Integer> input;   // For push
    private Stack<Integer> output;  // For pop/peek
    
    // ====== OPTIMAL: Lazy transfer ======
    public MyQueue() {
        input = new Stack<>();
        output = new Stack<>();
    }
    
    // Push: O(1)
    public void push(int x) {
        input.push(x);
    }
    
    // Pop: Amortized O(1)
    public int pop() {
        peek(); // Ensure output has elements
        return output.pop();
    }
    
    // Peek: Amortized O(1)
    public int peek() {
        if (output.isEmpty()) {
            // Transfer all from input to output
            while (!input.isEmpty()) {
                output.push(input.pop());
            }
        }
        return output.peek();
    }
    
    // Empty: O(1)
    public boolean empty() {
        return input.isEmpty() && output.isEmpty();
    }
}`,
      keyPoints: [
        "Two stacks: input for push, output for pop/peek",
        "Lazy transfer only when output is empty",
        "Transfer reverses order (LIFO → FIFO)",
        "Amortized O(1) per operation"
      ]
    },
    {
      title: "18. Min Stack (Medium)",
      content: `**Problem Statement:**
Design a stack that supports push, pop, top, and getMin operations, all in O(1) time.

**Constraints:**
- Methods pop, top, getMin called on non-empty stacks
- -2³¹ ≤ val ≤ 2³¹ - 1
- At most 3 × 10⁴ calls

**Sample Input/Output:**
\`\`\`
MinStack minStack = new MinStack();
minStack.push(-2);
minStack.push(0);
minStack.push(-3);
minStack.getMin(); // returns -3
minStack.pop();
minStack.getMin(); // returns -2
\`\`\`

**Quick Explanation:**
Maintain two stacks: one for values, one for minimums. Or store pairs (value, min at this point).

**🐌 Brute Force Solution:**
Scan entire stack to find minimum.
• Time: O(n) for getMin
• Space: O(n)
• Approach: Linear search each time

**🚀 Optimal Solution:**
Store (value, currentMin) pairs or use auxiliary min stack.
• Time: O(1) for all operations
• Space: O(n)
• Key Insight: Track min at each stack level

\`\`\`java
// Optimal: Two stacks approach
class MinStack {
    Stack<Integer> stack = new Stack<>();
    Stack<Integer> minStack = new Stack<>();
    
    public void push(int val) {
        stack.push(val);
        int min = minStack.isEmpty() ? val : Math.min(val, minStack.peek());
        minStack.push(min);
    }
    
    public void pop() { stack.pop(); minStack.pop(); }
    public int top() { return stack.peek(); }
    public int getMin() { return minStack.peek(); }
}
\`\`\`

**💡 Why Optimal is Better:**
By tracking the minimum at each level of the stack, we achieve O(1) getMin. The auxiliary stack mirrors the main stack, storing the minimum value at each point.

**Time Complexity:** O(1) for all operations
**Space Complexity:** O(n)

**Edge Cases:**
- Duplicates of minimum value
- Push then immediate pop
- All same values

**Interview Tips:**
- Space optimization: only push to minStack when new min
- Alternative: store (value, min) pairs`,
      codeExample: `// Min Stack - O(1) time for all operations
import java.util.Stack;

class MinStack {
    // ====== OPTIMAL: Two stacks ======
    private Stack<Integer> stack;
    private Stack<Integer> minStack;
    
    public MinStack() {
        stack = new Stack<>();
        minStack = new Stack<>();
    }
    
    public void push(int val) {
        stack.push(val);
        // Push minimum at this point
        int min = minStack.isEmpty() ? val : Math.min(val, minStack.peek());
        minStack.push(min);
    }
    
    public void pop() {
        stack.pop();
        minStack.pop();
    }
    
    public int top() {
        return stack.peek();
    }
    
    public int getMin() {
        return minStack.peek();
    }
}

// Alternative: Single stack with pairs
class MinStackPairs {
    private Stack<int[]> stack; // [value, min]
    
    public MinStackPairs() {
        stack = new Stack<>();
    }
    
    public void push(int val) {
        int min = stack.isEmpty() ? val : Math.min(val, stack.peek()[1]);
        stack.push(new int[]{val, min});
    }
    
    public void pop() { stack.pop(); }
    public int top() { return stack.peek()[0]; }
    public int getMin() { return stack.peek()[1]; }
}`,
      keyPoints: [
        "Brute Force: O(n) scans for min each time",
        "Optimal: O(1) with auxiliary min stack",
        "Each level tracks current minimum",
        "Alternative: store (value, min) pairs"
      ]
    },
    {
      title: "19. Daily Temperatures (Medium)",
      content: `**Problem Statement:**
Given array \`temperatures\`, return array where answer[i] is the number of days to wait for a warmer temperature. If no future warmer day, answer[i] = 0.

**Constraints:**
- 1 ≤ temperatures.length ≤ 10⁵
- 30 ≤ temperatures[i] ≤ 100

**Sample Input/Output:**
\`\`\`
Input: temperatures = [73,74,75,71,69,72,76,73]
Output: [1,1,4,2,1,1,0,0]
\`\`\`

**Quick Explanation:**
Use a monotonic decreasing stack storing indices. When we find a warmer day, pop and calculate distances.

**🐌 Brute Force Solution:**
For each day, scan forward for warmer day.
• Time: O(n²) - Nested loops
• Space: O(1) - Only output array
• Approach: Linear search for each element

\`\`\`java
// Brute Force: Linear search for each day
public int[] dailyTemperaturesBrute(int[] temps) {
    int[] result = new int[temps.length];
    for (int i = 0; i < temps.length; i++) {
        for (int j = i + 1; j < temps.length; j++) {
            if (temps[j] > temps[i]) {
                result[i] = j - i;
                break;
            }
        }
    }
    return result;
}
\`\`\`

**🚀 Optimal Solution:**
Monotonic stack: store indices, pop when current is warmer.
• Time: O(n) - Each element pushed/popped once
• Space: O(n) - Stack size
• Key Insight: Stack holds indices of unresolved temperatures

\`\`\`java
// Optimal: Monotonic decreasing stack
public int[] dailyTemperatures(int[] temps) {
    int[] result = new int[temps.length];
    Stack<Integer> stack = new Stack<>();
    for (int i = 0; i < temps.length; i++) {
        while (!stack.isEmpty() && temps[i] > temps[stack.peek()]) {
            int idx = stack.pop();
            result[idx] = i - idx;
        }
        stack.push(i);
    }
    return result;
}
\`\`\`

**💡 Why Optimal is Better:**
Each element is pushed and popped at most once, giving O(n) time. The stack maintains indices of "waiting" temperatures in decreasing order.

**Time Complexity:** O(n)
**Space Complexity:** O(n)

**Edge Cases:**
- All same temperatures (all zeros)
- Strictly increasing (all ones except last)
- Strictly decreasing (all zeros)

**Interview Tips:**
- Store indices, not values in stack
- Monotonic stack is powerful pattern`,
      codeExample: `// Daily Temperatures - O(n) time, O(n) space
// Monotonic stack pattern
import java.util.Stack;

public class Solution {
    // ====== BRUTE FORCE: O(n²) time ======
    public int[] dailyTemperaturesBruteForce(int[] temperatures) {
        int[] result = new int[temperatures.length];
        for (int i = 0; i < temperatures.length; i++) {
            for (int j = i + 1; j < temperatures.length; j++) {
                if (temperatures[j] > temperatures[i]) {
                    result[i] = j - i;
                    break;
                }
            }
        }
        return result;
    }
    
    // ====== OPTIMAL: O(n) time, monotonic stack ======
    public int[] dailyTemperatures(int[] temperatures) {
        int[] result = new int[temperatures.length];
        Stack<Integer> stack = new Stack<>(); // Store indices
        
        for (int i = 0; i < temperatures.length; i++) {
            // Pop all colder temperatures
            while (!stack.isEmpty() && temperatures[i] > temperatures[stack.peek()]) {
                int idx = stack.pop();
                result[idx] = i - idx; // Days to wait
            }
            stack.push(i);
        }
        
        // Remaining indices have no warmer day (already 0)
        return result;
    }
}`,
      keyPoints: [
        "Brute Force: O(n²) scans forward for each day",
        "Optimal: O(n) monotonic decreasing stack",
        "Store indices to calculate distances",
        "Each element pushed/popped at most once"
      ]
    },
    {
      title: "20. Evaluate Reverse Polish Notation (Medium)",
      content: `**Problem Statement:**
Evaluate an arithmetic expression in Reverse Polish Notation (postfix). Valid operators are +, -, *, /. Division truncates toward zero.

**Constraints:**
- 1 ≤ tokens.length ≤ 10⁴
- Each token is operator or integer in range [-200, 200]
- Expression always evaluates to valid integer

**Sample Input/Output:**
\`\`\`
Input: tokens = ["2","1","+","3","*"]
Output: 9
Explanation: ((2 + 1) * 3) = 9
\`\`\`

**Quick Explanation:**
Use a stack. Push numbers, when operator found, pop two operands, compute, push result.

**🐌 Brute Force Solution:**
Parse expression and convert to regular notation first.
• Time: Complex parsing, not practical
• Space: O(n)
• Approach: Overcomplicated

**🚀 Optimal Solution:**
Stack-based evaluation: push numbers, compute on operators.
• Time: O(n) - Single pass
• Space: O(n) - Stack size
• Key Insight: RPN eliminates need for parentheses

\`\`\`java
// Optimal: Stack evaluation
public int evalRPN(String[] tokens) {
    Stack<Integer> stack = new Stack<>();
    for (String token : tokens) {
        if ("+-*/".contains(token)) {
            int b = stack.pop(), a = stack.pop();
            switch (token) {
                case "+": stack.push(a + b); break;
                case "-": stack.push(a - b); break;
                case "*": stack.push(a * b); break;
                case "/": stack.push(a / b); break;
            }
        } else {
            stack.push(Integer.parseInt(token));
        }
    }
    return stack.pop();
}
\`\`\`

**💡 Why Optimal is Better:**
RPN is designed for stack-based evaluation. No need to handle operator precedence or parentheses - just process left to right.

**Time Complexity:** O(n)
**Space Complexity:** O(n)

**Edge Cases:**
- Negative numbers
- Division with negative operands
- Single number

**Interview Tips:**
- Pop order matters: second popped is left operand
- Java division truncates toward zero`,
      codeExample: `// Evaluate Reverse Polish Notation - O(n) time, O(n) space
import java.util.Stack;

public class Solution {
    // ====== OPTIMAL: Stack evaluation ======
    public int evalRPN(String[] tokens) {
        Stack<Integer> stack = new Stack<>();
        
        for (String token : tokens) {
            if ("+-*/".contains(token)) {
                // Operator: pop two operands
                int b = stack.pop(); // Second operand
                int a = stack.pop(); // First operand
                
                int result;
                switch (token) {
                    case "+": result = a + b; break;
                    case "-": result = a - b; break;
                    case "*": result = a * b; break;
                    case "/": result = a / b; break; // Truncates toward zero
                    default: throw new IllegalArgumentException();
                }
                
                stack.push(result);
            } else {
                // Number: push to stack
                stack.push(Integer.parseInt(token));
            }
        }
        
        return stack.pop();
    }
}`,
      keyPoints: [
        "Stack-based: push numbers, compute on operators",
        "Pop order: second popped is left operand",
        "RPN eliminates precedence/parentheses",
        "Division truncates toward zero in Java"
      ]
    },
    {
      title: "## Trees & Binary Search (21-26)",
      content: `Tree problems test recursion and traversal skills. Binary search is fundamental for O(log n) lookups.`,
      keyPoints: [
        "Inorder, preorder, postorder traversals",
        "Recursive vs iterative approaches",
        "BST property for O(log n) operations",
        "Level-order traversal with queue"
      ]
    },
    {
      title: "21. Maximum Depth of Binary Tree (Easy)",
      content: `**Problem Statement:**
Given the root of a binary tree, return its maximum depth (number of nodes along the longest path from root to leaf).

**Constraints:**
- Number of nodes: [0, 10⁴]
- -100 ≤ Node.val ≤ 100

**Sample Input/Output:**
\`\`\`
Input: root = [3,9,20,null,null,15,7]
Output: 3
\`\`\`

**Quick Explanation:**
Recursively find max depth of left and right subtrees, return 1 + max of both.

**🐌 Brute Force Solution:**
BFS with level counting.
• Time: O(n) - Visit all nodes
• Space: O(n) - Queue size
• Approach: Level-order traversal

\`\`\`java
// Brute Force: BFS level counting
public int maxDepthBFS(TreeNode root) {
    if (root == null) return 0;
    Queue<TreeNode> queue = new LinkedList<>();
    queue.offer(root);
    int depth = 0;
    while (!queue.isEmpty()) {
        int size = queue.size();
        for (int i = 0; i < size; i++) {
            TreeNode node = queue.poll();
            if (node.left != null) queue.offer(node.left);
            if (node.right != null) queue.offer(node.right);
        }
        depth++;
    }
    return depth;
}
\`\`\`

**🚀 Optimal Solution:**
Recursive DFS: depth = 1 + max(left, right).
• Time: O(n) - Visit all nodes
• Space: O(h) - Recursion stack height
• Key Insight: Tree depth = 1 + max child depth

\`\`\`java
// Optimal: Recursive DFS
public int maxDepth(TreeNode root) {
    if (root == null) return 0;
    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}
\`\`\`

**💡 Why Optimal is Better:**
Both are O(n) time, but DFS is more elegant with just 3 lines of code. For balanced trees, DFS uses O(log n) space vs O(n) for BFS.

**Time Complexity:** O(n)
**Space Complexity:** O(h) where h is height

**Edge Cases:**
- Empty tree (return 0)
- Single node (return 1)
- Skewed tree (list-like)

**Interview Tips:**
- DFS for most tree problems
- BFS when level information needed`,
      codeExample: `// Maximum Depth of Binary Tree - O(n) time, O(h) space

class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int val) { this.val = val; }
}

public class Solution {
    // ====== BFS Approach: O(n) time, O(n) space ======
    public int maxDepthBFS(TreeNode root) {
        if (root == null) return 0;
        java.util.Queue<TreeNode> queue = new java.util.LinkedList<>();
        queue.offer(root);
        int depth = 0;
        while (!queue.isEmpty()) {
            int size = queue.size();
            for (int i = 0; i < size; i++) {
                TreeNode node = queue.poll();
                if (node.left != null) queue.offer(node.left);
                if (node.right != null) queue.offer(node.right);
            }
            depth++;
        }
        return depth;
    }
    
    // ====== OPTIMAL: DFS O(n) time, O(h) space ======
    public int maxDepth(TreeNode root) {
        if (root == null) return 0;
        
        int leftDepth = maxDepth(root.left);
        int rightDepth = maxDepth(root.right);
        
        return 1 + Math.max(leftDepth, rightDepth);
    }
}`,
      keyPoints: [
        "BFS: Level-order counting, O(n) space",
        "DFS: Recursive, O(h) space",
        "Depth = 1 + max(left depth, right depth)",
        "Base case: null → 0"
      ]
    },
    {
      title: "22. Invert Binary Tree (Easy)",
      content: `**Problem Statement:**
Given the root of a binary tree, invert the tree (swap left and right children at every node) and return the root.

**Constraints:**
- Number of nodes: [0, 100]
- -100 ≤ Node.val ≤ 100

**Sample Input/Output:**
\`\`\`
Input: root = [4,2,7,1,3,6,9]
Output: [4,7,2,9,6,3,1]
\`\`\`

**Quick Explanation:**
At each node, swap left and right children, then recursively invert both subtrees.

**🐌 Brute Force Solution:**
BFS with queue, swap children at each level.
• Time: O(n) - Visit all nodes
• Space: O(n) - Queue size

**🚀 Optimal Solution:**
Recursive DFS: swap children, recurse on both.
• Time: O(n) - Visit all nodes
• Space: O(h) - Recursion stack

\`\`\`java
// Optimal: Recursive swap
public TreeNode invertTree(TreeNode root) {
    if (root == null) return null;
    TreeNode temp = root.left;
    root.left = root.right;
    root.right = temp;
    invertTree(root.left);
    invertTree(root.right);
    return root;
}
\`\`\`

**💡 Why Optimal is Better:**
DFS is more intuitive for tree transformations. The recursive solution is just 5 lines and handles all cases elegantly.

**Time Complexity:** O(n)
**Space Complexity:** O(h)

**Edge Cases:**
- Empty tree
- Single node
- Already symmetric

**Interview Tips:**
- Famous interview question (Homebrew creator)
- Order of swap vs recurse doesn't matter`,
      codeExample: `// Invert Binary Tree - O(n) time, O(h) space

class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int val) { this.val = val; }
}

public class Solution {
    // ====== OPTIMAL: Recursive DFS ======
    public TreeNode invertTree(TreeNode root) {
        if (root == null) return null;
        
        // Swap left and right
        TreeNode temp = root.left;
        root.left = root.right;
        root.right = temp;
        
        // Recurse on children
        invertTree(root.left);
        invertTree(root.right);
        
        return root;
    }
    
    // BFS alternative
    public TreeNode invertTreeBFS(TreeNode root) {
        if (root == null) return null;
        java.util.Queue<TreeNode> queue = new java.util.LinkedList<>();
        queue.offer(root);
        while (!queue.isEmpty()) {
            TreeNode node = queue.poll();
            TreeNode temp = node.left;
            node.left = node.right;
            node.right = temp;
            if (node.left != null) queue.offer(node.left);
            if (node.right != null) queue.offer(node.right);
        }
        return root;
    }
}`,
      keyPoints: [
        "Swap children at each node",
        "Pre/post order both work",
        "Base case: null → null",
        "Famous interview question"
      ]
    },
    {
      title: "23. Validate Binary Search Tree (Medium)",
      content: `**Problem Statement:**
Given the root of a binary tree, determine if it is a valid BST. A valid BST has: left subtree contains only nodes with keys less than root, right subtree only greater, and both subtrees are also BSTs.

**Constraints:**
- Number of nodes: [1, 10⁴]
- -2³¹ ≤ Node.val ≤ 2³¹ - 1

**Sample Input/Output:**
\`\`\`
Input: root = [5,1,4,null,null,3,6]
Output: false
Explanation: Root's right child is 4, but 4 < 5
\`\`\`

**Quick Explanation:**
Use min/max bounds. Each node must be within valid range. Update bounds when traversing left (max=root.val) and right (min=root.val).

**🐌 Brute Force Solution:**
Check only parent-child relationships.
• Time: O(n)
• Space: O(h)
• Problem: Misses grandparent violations

**🚀 Optimal Solution:**
Pass valid range [min, max] to each node.
• Time: O(n) - Visit all nodes
• Space: O(h) - Recursion stack
• Key Insight: Each node has a valid range

\`\`\`java
// Optimal: Range validation
public boolean isValidBST(TreeNode root) {
    return validate(root, Long.MIN_VALUE, Long.MAX_VALUE);
}

private boolean validate(TreeNode node, long min, long max) {
    if (node == null) return true;
    if (node.val <= min || node.val >= max) return false;
    return validate(node.left, min, node.val) && validate(node.right, node.val, max);
}
\`\`\`

**💡 Why Optimal is Better:**
By passing valid ranges, we catch violations at any depth. Just checking parent-child would miss cases like a node deep in the left subtree being greater than the root.

**Time Complexity:** O(n)
**Space Complexity:** O(h)

**Edge Cases:**
- Single node (valid)
- Integer overflow with min/max values
- Duplicate values (typically not allowed in BST)

**Interview Tips:**
- Inorder traversal should be sorted (alternative approach)
- Use Long.MIN_VALUE/MAX_VALUE or nullable bounds`,
      codeExample: `// Validate BST - O(n) time, O(h) space

class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int val) { this.val = val; }
}

public class Solution {
    // ====== OPTIMAL: Range validation ======
    public boolean isValidBST(TreeNode root) {
        return validate(root, Long.MIN_VALUE, Long.MAX_VALUE);
    }
    
    private boolean validate(TreeNode node, long min, long max) {
        if (node == null) return true;
        
        // Check current node
        if (node.val <= min || node.val >= max) {
            return false;
        }
        
        // Check subtrees with updated bounds
        return validate(node.left, min, node.val) &&
               validate(node.right, node.val, max);
    }
    
    // Alternative: Inorder traversal (should be ascending)
    private Integer prev = null;
    
    public boolean isValidBSTInorder(TreeNode root) {
        if (root == null) return true;
        if (!isValidBSTInorder(root.left)) return false;
        if (prev != null && root.val <= prev) return false;
        prev = root.val;
        return isValidBSTInorder(root.right);
    }
}`,
      keyPoints: [
        "Pass valid [min, max] range to each node",
        "Use Long to avoid integer overflow",
        "Left child: max = parent.val",
        "Right child: min = parent.val"
      ]
    },
    {
      title: "24. Lowest Common Ancestor of a BST (Medium)",
      content: `**Problem Statement:**
Given a BST and two nodes p and q, find their lowest common ancestor (LCA). LCA is the lowest node that has both p and q as descendants.

**Constraints:**
- Number of nodes: [2, 10⁵]
- All values are unique
- p and q exist in tree and are different

**Sample Input/Output:**
\`\`\`
Input: root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8
Output: 6
\`\`\`

**Quick Explanation:**
Use BST property. If both p and q are smaller than root, go left. If both larger, go right. Otherwise, root is LCA.

**🐌 Brute Force Solution:**
Find paths to both nodes, compare for first common ancestor.
• Time: O(n) - Two path-finding traversals
• Space: O(h) - Store paths

**🚀 Optimal Solution:**
Use BST property to find split point.
• Time: O(h) - Only traverse one path
• Space: O(1) - Iterative
• Key Insight: LCA is where p and q split

\`\`\`java
// Optimal: BST property
public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
    while (root != null) {
        if (p.val < root.val && q.val < root.val) root = root.left;
        else if (p.val > root.val && q.val > root.val) root = root.right;
        else return root;
    }
    return null;
}
\`\`\`

**💡 Why Optimal is Better:**
BST property allows O(h) time instead of O(n). We don't need to find complete paths - just identify where p and q split.

**Time Complexity:** O(h) where h is height
**Space Complexity:** O(1) iterative, O(h) recursive

**Edge Cases:**
- p or q is the root
- p is ancestor of q (or vice versa)
- p and q in different subtrees

**Interview Tips:**
- BST property makes this O(h), not O(n)
- For regular binary tree, different approach needed`,
      codeExample: `// LCA of BST - O(h) time, O(1) space iterative

class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int val) { this.val = val; }
}

public class Solution {
    // ====== OPTIMAL: Iterative ======
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        while (root != null) {
            if (p.val < root.val && q.val < root.val) {
                // Both in left subtree
                root = root.left;
            } else if (p.val > root.val && q.val > root.val) {
                // Both in right subtree
                root = root.right;
            } else {
                // Split point - this is the LCA
                return root;
            }
        }
        return null;
    }
    
    // Recursive approach
    public TreeNode lowestCommonAncestorRecursive(TreeNode root, TreeNode p, TreeNode q) {
        if (p.val < root.val && q.val < root.val) {
            return lowestCommonAncestorRecursive(root.left, p, q);
        }
        if (p.val > root.val && q.val > root.val) {
            return lowestCommonAncestorRecursive(root.right, p, q);
        }
        return root;
    }
}`,
      keyPoints: [
        "BST property enables O(h) solution",
        "Split point is the LCA",
        "Works even if p or q is the LCA itself",
        "Iterative is more space efficient"
      ]
    },
    {
      title: "25. Binary Tree Level Order Traversal (Medium)",
      content: `**Problem Statement:**
Given the root of a binary tree, return the level order traversal (values grouped by level, left to right).

**Constraints:**
- Number of nodes: [0, 2000]
- -1000 ≤ Node.val ≤ 1000

**Sample Input/Output:**
\`\`\`
Input: root = [3,9,20,null,null,15,7]
Output: [[3],[9,20],[15,7]]
\`\`\`

**Quick Explanation:**
BFS with queue. Process all nodes at current level before moving to next. Track level by processing queue size nodes at a time.

**🚀 Optimal Solution (BFS):**
Queue-based level-order traversal.
• Time: O(n) - Visit all nodes
• Space: O(n) - Queue size
• Key Insight: Process levelSize nodes per iteration

\`\`\`java
public List<List<Integer>> levelOrder(TreeNode root) {
    List<List<Integer>> result = new ArrayList<>();
    if (root == null) return result;
    Queue<TreeNode> queue = new LinkedList<>();
    queue.offer(root);
    while (!queue.isEmpty()) {
        int levelSize = queue.size();
        List<Integer> level = new ArrayList<>();
        for (int i = 0; i < levelSize; i++) {
            TreeNode node = queue.poll();
            level.add(node.val);
            if (node.left != null) queue.offer(node.left);
            if (node.right != null) queue.offer(node.right);
        }
        result.add(level);
    }
    return result;
}
\`\`\`

**Time Complexity:** O(n)
**Space Complexity:** O(n)

**Edge Cases:**
- Empty tree
- Single node
- Complete binary tree

**Interview Tips:**
- Foundation for many tree problems
- Zigzag level order is common variant`,
      codeExample: `// Level Order Traversal - O(n) time, O(n) space
import java.util.*;

class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int val) { this.val = val; }
}

public class Solution {
    // ====== OPTIMAL: BFS ======
    public List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> result = new ArrayList<>();
        if (root == null) return result;
        
        Queue<TreeNode> queue = new LinkedList<>();
        queue.offer(root);
        
        while (!queue.isEmpty()) {
            int levelSize = queue.size();
            List<Integer> level = new ArrayList<>();
            
            for (int i = 0; i < levelSize; i++) {
                TreeNode node = queue.poll();
                level.add(node.val);
                if (node.left != null) queue.offer(node.left);
                if (node.right != null) queue.offer(node.right);
            }
            
            result.add(level);
        }
        
        return result;
    }
    
    // DFS alternative
    public List<List<Integer>> levelOrderDFS(TreeNode root) {
        List<List<Integer>> result = new ArrayList<>();
        dfs(root, 0, result);
        return result;
    }
    
    private void dfs(TreeNode node, int level, List<List<Integer>> result) {
        if (node == null) return;
        if (level >= result.size()) result.add(new ArrayList<>());
        result.get(level).add(node.val);
        dfs(node.left, level + 1, result);
        dfs(node.right, level + 1, result);
    }
}`,
      keyPoints: [
        "BFS with queue is natural for level-order",
        "Process levelSize nodes per iteration",
        "DFS alternative tracks level number",
        "Foundation for zigzag, average of levels"
      ]
    },
    {
      title: "26. Binary Search (Easy)",
      content: `**Problem Statement:**
Given a sorted array of integers and a target, return the index of target or -1 if not found. Algorithm must be O(log n).

**Constraints:**
- 1 ≤ nums.length ≤ 10⁴
- nums is sorted in ascending order
- All elements are unique

**Sample Input/Output:**
\`\`\`
Input: nums = [-1,0,3,5,9,12], target = 9
Output: 4
\`\`\`

**Quick Explanation:**
Divide search space in half each iteration. Compare middle element with target and adjust bounds.

**🐌 Brute Force Solution:**
Linear search through entire array.
• Time: O(n) - Check each element
• Space: O(1)

**🚀 Optimal Solution:**
Binary search halving the search space.
• Time: O(log n) - Halve each iteration
• Space: O(1)
• Key Insight: Sorted property allows elimination

\`\`\`java
public int search(int[] nums, int target) {
    int left = 0, right = nums.length - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}
\`\`\`

**💡 Why Optimal is Better:**
Binary search achieves O(log n) by eliminating half the remaining elements with each comparison. For 1 billion elements, only ~30 comparisons needed.

**Time Complexity:** O(log n)
**Space Complexity:** O(1)

**Edge Cases:**
- Single element
- Target at beginning or end
- Target not in array

**Interview Tips:**
- mid = left + (right - left) / 2 prevents overflow
- left ≤ right (inclusive bounds)`,
      codeExample: `// Binary Search - O(log n) time, O(1) space

public class Solution {
    // ====== BRUTE FORCE: O(n) linear search ======
    public int searchBruteForce(int[] nums, int target) {
        for (int i = 0; i < nums.length; i++) {
            if (nums[i] == target) return i;
        }
        return -1;
    }
    
    // ====== OPTIMAL: O(log n) binary search ======
    public int search(int[] nums, int target) {
        int left = 0;
        int right = nums.length - 1;
        
        while (left <= right) {
            int mid = left + (right - left) / 2; // Prevent overflow
            
            if (nums[mid] == target) {
                return mid;
            } else if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        
        return -1;
    }
}`,
      keyPoints: [
        "Brute Force: O(n) linear search",
        "Optimal: O(log n) halves search space",
        "mid = left + (right - left) / 2 prevents overflow",
        "Foundation for many advanced problems"
      ]
    },
    {
      title: "## Hashing & HashMaps (27-31)",
      content: `HashMap problems leverage O(1) lookup for efficient algorithms. Essential for frequency counting and quick lookups.`,
      keyPoints: [
        "O(1) average lookup, insert, delete",
        "Frequency counting pattern",
        "Grouping by key pattern",
        "Handle collisions awareness"
      ]
    },
    {
      title: "27. First Unique Character in String (Easy)",
      content: `**Problem Statement:**
Given a string, find the first non-repeating character and return its index. Return -1 if none exists.

**Constraints:**
- 1 ≤ s.length ≤ 10⁵
- s consists of lowercase English letters only

**Sample Input/Output:**
\`\`\`
Input: s = "leetcode"
Output: 0 (character 'l')
\`\`\`

**Quick Explanation:**
First pass: count frequency of each character. Second pass: find first character with count 1.

**🐌 Brute Force Solution:**
For each character, check if it appears again.
• Time: O(n²) - Nested loops
• Space: O(1)

**🚀 Optimal Solution:**
Two-pass frequency counting.
• Time: O(n) - Two passes
• Space: O(1) - Fixed 26 letters
• Key Insight: Frequency array for O(1) lookup

\`\`\`java
public int firstUniqChar(String s) {
    int[] count = new int[26];
    for (char c : s.toCharArray()) count[c - 'a']++;
    for (int i = 0; i < s.length(); i++) {
        if (count[s.charAt(i) - 'a'] == 1) return i;
    }
    return -1;
}
\`\`\`

**Time Complexity:** O(n)
**Space Complexity:** O(1) - fixed size array of 26

**Interview Tips:**
- int[26] is more efficient than HashMap for lowercase only
- Two passes is optimal`,
      codeExample: `// First Unique Character - O(n) time, O(1) space

public class Solution {
    // ====== BRUTE FORCE: O(n²) time ======
    public int firstUniqCharBruteForce(String s) {
        for (int i = 0; i < s.length(); i++) {
            boolean unique = true;
            for (int j = 0; j < s.length(); j++) {
                if (i != j && s.charAt(i) == s.charAt(j)) {
                    unique = false;
                    break;
                }
            }
            if (unique) return i;
        }
        return -1;
    }
    
    // ====== OPTIMAL: O(n) time ======
    public int firstUniqChar(String s) {
        int[] count = new int[26];
        
        // First pass: count frequencies
        for (char c : s.toCharArray()) {
            count[c - 'a']++;
        }
        
        // Second pass: find first with count 1
        for (int i = 0; i < s.length(); i++) {
            if (count[s.charAt(i) - 'a'] == 1) {
                return i;
            }
        }
        
        return -1;
    }
}`,
      keyPoints: [
        "Brute Force: O(n²) nested loops",
        "Optimal: O(n) two-pass frequency counting",
        "int[26] for lowercase letters",
        "O(1) space for fixed alphabet"
      ]
    },
    {
      title: "28. Group Anagrams (Medium)",
      content: `**Problem Statement:**
Given an array of strings, group anagrams together.

**Constraints:**
- 1 ≤ strs.length ≤ 10⁴
- 0 ≤ strs[i].length ≤ 100
- Lowercase English letters only

**Sample Input/Output:**
\`\`\`
Input: strs = ["eat","tea","tan","ate","nat","bat"]
Output: [["bat"],["nat","tan"],["ate","eat","tea"]]
\`\`\`

**Quick Explanation:**
Use sorted string as key in HashMap. All anagrams have the same sorted form.

**🐌 Brute Force Solution:**
Compare every pair using isAnagram.
• Time: O(n² × k) where k is string length
• Space: O(1)

**🚀 Optimal Solution:**
Sorted string as HashMap key.
• Time: O(n × k log k) - Sort each string
• Space: O(n × k)

\`\`\`java
public List<List<String>> groupAnagrams(String[] strs) {
    Map<String, List<String>> map = new HashMap<>();
    for (String s : strs) {
        char[] arr = s.toCharArray();
        Arrays.sort(arr);
        String key = new String(arr);
        map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
    }
    return new ArrayList<>(map.values());
}
\`\`\`

**Time Complexity:** O(n × k log k)
**Space Complexity:** O(n × k)

**Interview Tips:**
- Character count key is O(n × k) but more complex`,
      codeExample: `// Group Anagrams - O(n × k log k) time
import java.util.*;

public class Solution {
    // ====== OPTIMAL: Sorted key ======
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> map = new HashMap<>();
        
        for (String s : strs) {
            char[] arr = s.toCharArray();
            Arrays.sort(arr);
            String key = new String(arr);
            
            map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
        }
        
        return new ArrayList<>(map.values());
    }
    
    // Alternative: Count key O(n × k)
    public List<List<String>> groupAnagramsCount(String[] strs) {
        Map<String, List<String>> map = new HashMap<>();
        
        for (String s : strs) {
            int[] count = new int[26];
            for (char c : s.toCharArray()) count[c - 'a']++;
            String key = Arrays.toString(count);
            map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
        }
        
        return new ArrayList<>(map.values());
    }
}`,
      keyPoints: [
        "Sorted string as key O(n × k log k)",
        "Character count key O(n × k)",
        "All anagrams share same sorted form",
        "computeIfAbsent simplifies code"
      ]
    },
    {
      title: "29. Intersection of Two Arrays II (Easy)",
      content: `**Problem Statement:**
Given two integer arrays, return an array of their intersection. Each element in result appears as many times as it shows in both arrays.

**Constraints:**
- 1 ≤ nums1.length, nums2.length ≤ 1000
- 0 ≤ nums1[i], nums2[i] ≤ 1000

**Sample Input/Output:**
\`\`\`
Input: nums1 = [1,2,2,1], nums2 = [2,2]
Output: [2,2]
\`\`\`

**🐌 Brute Force Solution:**
For each element in nums1, find in nums2 and mark as used.
• Time: O(n × m)
• Space: O(min(n, m))

**🚀 Optimal Solution:**
HashMap to count smaller array, iterate larger.
• Time: O(n + m)
• Space: O(min(n, m))

\`\`\`java
public int[] intersect(int[] nums1, int[] nums2) {
    if (nums1.length > nums2.length) return intersect(nums2, nums1);
    Map<Integer, Integer> map = new HashMap<>();
    for (int n : nums1) map.merge(n, 1, Integer::sum);
    List<Integer> result = new ArrayList<>();
    for (int n : nums2) {
        if (map.getOrDefault(n, 0) > 0) {
            result.add(n);
            map.merge(n, -1, Integer::sum);
        }
    }
    return result.stream().mapToInt(i -> i).toArray();
}
\`\`\`

**Time Complexity:** O(n + m)
**Space Complexity:** O(min(n, m))`,
      codeExample: `// Intersection of Two Arrays II - O(n + m) time
import java.util.*;

public class Solution {
    // ====== BRUTE FORCE: O(n × m) time ======
    public int[] intersectBruteForce(int[] nums1, int[] nums2) {
        List<Integer> result = new ArrayList<>();
        boolean[] used = new boolean[nums2.length];
        for (int n : nums1) {
            for (int j = 0; j < nums2.length; j++) {
                if (!used[j] && nums2[j] == n) {
                    result.add(n);
                    used[j] = true;
                    break;
                }
            }
        }
        return result.stream().mapToInt(i -> i).toArray();
    }
    
    // ====== OPTIMAL: O(n + m) time ======
    public int[] intersect(int[] nums1, int[] nums2) {
        if (nums1.length > nums2.length) {
            return intersect(nums2, nums1); // Smaller array first
        }
        
        Map<Integer, Integer> map = new HashMap<>();
        for (int n : nums1) {
            map.merge(n, 1, Integer::sum);
        }
        
        List<Integer> result = new ArrayList<>();
        for (int n : nums2) {
            if (map.getOrDefault(n, 0) > 0) {
                result.add(n);
                map.merge(n, -1, Integer::sum);
            }
        }
        
        return result.stream().mapToInt(i -> i).toArray();
    }
}`,
      keyPoints: [
        "Count smaller array in HashMap",
        "Decrement count when matching",
        "O(min(n,m)) space optimization",
        "If sorted: two pointers O(1) space"
      ]
    },
    {
      title: "30. Subarray Sum Equals K (Medium)",
      content: `**Problem Statement:**
Given an array of integers and an integer k, return the total number of subarrays whose sum equals k.

**Constraints:**
- 1 ≤ nums.length ≤ 2 × 10⁴
- -1000 ≤ nums[i] ≤ 1000
- -10⁷ ≤ k ≤ 10⁷

**Sample Input/Output:**
\`\`\`
Input: nums = [1,1,1], k = 2
Output: 2
\`\`\`

**🐌 Brute Force Solution:**
Check all subarrays.
• Time: O(n²)
• Space: O(1)

**🚀 Optimal Solution:**
Prefix sum with HashMap.
• Time: O(n)
• Space: O(n)
• Key Insight: If prefixSum - k exists, subarray sum = k

\`\`\`java
public int subarraySum(int[] nums, int k) {
    Map<Integer, Integer> prefixCount = new HashMap<>();
    prefixCount.put(0, 1);
    int sum = 0, count = 0;
    for (int num : nums) {
        sum += num;
        count += prefixCount.getOrDefault(sum - k, 0);
        prefixCount.merge(sum, 1, Integer::sum);
    }
    return count;
}
\`\`\`

**Time Complexity:** O(n)
**Space Complexity:** O(n)`,
      codeExample: `// Subarray Sum Equals K - O(n) time, O(n) space
import java.util.*;

public class Solution {
    // ====== BRUTE FORCE: O(n²) time ======
    public int subarraySumBruteForce(int[] nums, int k) {
        int count = 0;
        for (int i = 0; i < nums.length; i++) {
            int sum = 0;
            for (int j = i; j < nums.length; j++) {
                sum += nums[j];
                if (sum == k) count++;
            }
        }
        return count;
    }
    
    // ====== OPTIMAL: O(n) time ======
    public int subarraySum(int[] nums, int k) {
        Map<Integer, Integer> prefixCount = new HashMap<>();
        prefixCount.put(0, 1); // Empty prefix
        
        int sum = 0, count = 0;
        for (int num : nums) {
            sum += num;
            // If (sum - k) exists, subarray [that point + 1, current] sums to k
            count += prefixCount.getOrDefault(sum - k, 0);
            prefixCount.merge(sum, 1, Integer::sum);
        }
        
        return count;
    }
}`,
      keyPoints: [
        "Brute Force: O(n²) checks all subarrays",
        "Optimal: O(n) prefix sum + HashMap",
        "prefixSum - k = previous prefix means subarray = k",
        "Initialize with (0, 1) for subarrays from start"
      ]
    },
    {
      title: "31. Top K Frequent Elements (Medium)",
      content: `**Problem Statement:**
Given an integer array and an integer k, return the k most frequent elements.

**Constraints:**
- 1 ≤ nums.length ≤ 10⁵
- -10⁴ ≤ nums[i] ≤ 10⁴
- k is in range [1, number of unique elements]

**Sample Input/Output:**
\`\`\`
Input: nums = [1,1,1,2,2,3], k = 2
Output: [1,2]
\`\`\`

**🐌 Brute Force Solution:**
Count, sort by frequency, take top k.
• Time: O(n log n)
• Space: O(n)

**🚀 Optimal Solution:**
Bucket sort by frequency.
• Time: O(n)
• Space: O(n)

\`\`\`java
public int[] topKFrequent(int[] nums, int k) {
    Map<Integer, Integer> count = new HashMap<>();
    for (int n : nums) count.merge(n, 1, Integer::sum);
    
    List<Integer>[] buckets = new List[nums.length + 1];
    for (var entry : count.entrySet()) {
        int freq = entry.getValue();
        if (buckets[freq] == null) buckets[freq] = new ArrayList<>();
        buckets[freq].add(entry.getKey());
    }
    
    List<Integer> result = new ArrayList<>();
    for (int i = buckets.length - 1; i >= 0 && result.size() < k; i--) {
        if (buckets[i] != null) result.addAll(buckets[i]);
    }
    return result.stream().mapToInt(i -> i).toArray();
}
\`\`\`

**Time Complexity:** O(n)
**Space Complexity:** O(n)`,
      codeExample: `// Top K Frequent Elements - O(n) time
import java.util.*;

public class Solution {
    // ====== BRUTE FORCE: O(n log n) with sorting ======
    public int[] topKFrequentSort(int[] nums, int k) {
        Map<Integer, Integer> count = new HashMap<>();
        for (int n : nums) count.merge(n, 1, Integer::sum);
        
        return count.entrySet().stream()
            .sorted((a, b) -> b.getValue() - a.getValue())
            .limit(k)
            .mapToInt(Map.Entry::getKey)
            .toArray();
    }
    
    // ====== OPTIMAL: O(n) bucket sort ======
    public int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> count = new HashMap<>();
        for (int n : nums) count.merge(n, 1, Integer::sum);
        
        List<Integer>[] buckets = new List[nums.length + 1];
        for (var entry : count.entrySet()) {
            int freq = entry.getValue();
            if (buckets[freq] == null) buckets[freq] = new ArrayList<>();
            buckets[freq].add(entry.getKey());
        }
        
        List<Integer> result = new ArrayList<>();
        for (int i = buckets.length - 1; i >= 0 && result.size() < k; i--) {
            if (buckets[i] != null) result.addAll(buckets[i]);
        }
        
        return result.stream().mapToInt(i -> i).toArray();
    }
}`,
      keyPoints: [
        "Brute Force: O(n log n) sort by frequency",
        "Optimal: O(n) bucket sort",
        "Max frequency ≤ n, so fixed buckets",
        "Collect from highest buckets first"
      ]
    },
    {
      title: "## Sorting & Searching (32-35)",
      content: `Sorting and searching algorithms are fundamental. Know the complexities and when to use each.`,
      keyPoints: [
        "Quick sort: O(n log n) average, O(n²) worst",
        "Merge sort: O(n log n) guaranteed",
        "Binary search: O(log n) on sorted data",
        "Heap for top-k problems"
      ]
    },
    {
      title: "32. Merge Sort (Medium)",
      content: `**Problem Statement:**
Implement merge sort to sort an integer array in ascending order.

**🐌 Brute Force (Selection Sort):**
Find minimum, swap to front, repeat.
• Time: O(n²)
• Space: O(1)

**🚀 Optimal (Merge Sort):**
Divide array, sort halves, merge.
• Time: O(n log n)
• Space: O(n)

\`\`\`java
public void mergeSort(int[] nums, int left, int right) {
    if (left >= right) return;
    int mid = left + (right - left) / 2;
    mergeSort(nums, left, mid);
    mergeSort(nums, mid + 1, right);
    merge(nums, left, mid, right);
}

private void merge(int[] nums, int left, int mid, int right) {
    int[] temp = new int[right - left + 1];
    int i = left, j = mid + 1, k = 0;
    while (i <= mid && j <= right) {
        temp[k++] = nums[i] <= nums[j] ? nums[i++] : nums[j++];
    }
    while (i <= mid) temp[k++] = nums[i++];
    while (j <= right) temp[k++] = nums[j++];
    System.arraycopy(temp, 0, nums, left, temp.length);
}
\`\`\`

**Time Complexity:** O(n log n)
**Space Complexity:** O(n)`,
      codeExample: `// Merge Sort - O(n log n) time, O(n) space
import java.util.Arrays;

public class Solution {
    // ====== BRUTE FORCE: Selection Sort O(n²) ======
    public int[] sortArrayBruteForce(int[] nums) {
        for (int i = 0; i < nums.length; i++) {
            int minIdx = i;
            for (int j = i + 1; j < nums.length; j++) {
                if (nums[j] < nums[minIdx]) minIdx = j;
            }
            int temp = nums[i];
            nums[i] = nums[minIdx];
            nums[minIdx] = temp;
        }
        return nums;
    }
    
    // ====== OPTIMAL: Merge Sort O(n log n) ======
    public int[] sortArray(int[] nums) {
        mergeSort(nums, 0, nums.length - 1);
        return nums;
    }
    
    private void mergeSort(int[] nums, int left, int right) {
        if (left >= right) return;
        
        int mid = left + (right - left) / 2;
        mergeSort(nums, left, mid);
        mergeSort(nums, mid + 1, right);
        merge(nums, left, mid, right);
    }
    
    private void merge(int[] nums, int left, int mid, int right) {
        int[] temp = new int[right - left + 1];
        int i = left, j = mid + 1, k = 0;
        
        while (i <= mid && j <= right) {
            temp[k++] = nums[i] <= nums[j] ? nums[i++] : nums[j++];
        }
        while (i <= mid) temp[k++] = nums[i++];
        while (j <= right) temp[k++] = nums[j++];
        
        System.arraycopy(temp, 0, nums, left, temp.length);
    }
}`,
      keyPoints: [
        "Brute Force: O(n²) selection/bubble sort",
        "Optimal: O(n log n) divide and conquer",
        "Stable sort (preserves order of equal elements)",
        "O(n) extra space for merging"
      ]
    },
    {
      title: "33. Quick Sort (Medium)",
      content: `**Problem Statement:**
Implement quick sort to sort an integer array in ascending order.

**🚀 Quick Sort:**
Choose pivot, partition, recursively sort.
• Time: O(n log n) average, O(n²) worst
• Space: O(log n) for stack

\`\`\`java
public void quickSort(int[] nums, int left, int right) {
    if (left >= right) return;
    int pivotIdx = partition(nums, left, right);
    quickSort(nums, left, pivotIdx - 1);
    quickSort(nums, pivotIdx + 1, right);
}

private int partition(int[] nums, int left, int right) {
    int pivot = nums[right], i = left;
    for (int j = left; j < right; j++) {
        if (nums[j] < pivot) swap(nums, i++, j);
    }
    swap(nums, i, right);
    return i;
}
\`\`\`

**Time Complexity:** O(n log n) average
**Space Complexity:** O(log n)`,
      codeExample: `// Quick Sort - O(n log n) average time
import java.util.*;

public class Solution {
    private Random rand = new Random();
    
    public int[] sortArray(int[] nums) {
        quickSort(nums, 0, nums.length - 1);
        return nums;
    }
    
    private void quickSort(int[] nums, int left, int right) {
        if (left >= right) return;
        
        // Random pivot to avoid O(n²) on sorted input
        int pivotIdx = left + rand.nextInt(right - left + 1);
        swap(nums, pivotIdx, right);
        
        int partitionIdx = partition(nums, left, right);
        quickSort(nums, left, partitionIdx - 1);
        quickSort(nums, partitionIdx + 1, right);
    }
    
    private int partition(int[] nums, int left, int right) {
        int pivot = nums[right];
        int i = left;
        
        for (int j = left; j < right; j++) {
            if (nums[j] < pivot) {
                swap(nums, i++, j);
            }
        }
        
        swap(nums, i, right);
        return i;
    }
    
    private void swap(int[] nums, int i, int j) {
        int temp = nums[i];
        nums[i] = nums[j];
        nums[j] = temp;
    }
}`,
      keyPoints: [
        "In-place partitioning around pivot",
        "Random pivot prevents worst case",
        "O(log n) stack space",
        "Unstable sort"
      ]
    },
    {
      title: "34. Search in Rotated Sorted Array (Medium)",
      content: `**Problem Statement:**
Given a sorted array rotated at unknown pivot and a target, return target's index or -1.

**Sample Input/Output:**
\`\`\`
Input: nums = [4,5,6,7,0,1,2], target = 0
Output: 4
\`\`\`

**🐌 Brute Force:**
Linear search.
• Time: O(n)

**🚀 Optimal:**
Modified binary search.
• Time: O(log n)
• Key Insight: One half is always sorted

\`\`\`java
public int search(int[] nums, int target) {
    int left = 0, right = nums.length - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;
        if (nums[left] <= nums[mid]) { // Left sorted
            if (nums[left] <= target && target < nums[mid]) right = mid - 1;
            else left = mid + 1;
        } else { // Right sorted
            if (nums[mid] < target && target <= nums[right]) left = mid + 1;
            else right = mid - 1;
        }
    }
    return -1;
}
\`\`\`

**Time Complexity:** O(log n)
**Space Complexity:** O(1)`,
      codeExample: `// Search in Rotated Sorted Array - O(log n)

public class Solution {
    // ====== BRUTE FORCE: O(n) ======
    public int searchBruteForce(int[] nums, int target) {
        for (int i = 0; i < nums.length; i++) {
            if (nums[i] == target) return i;
        }
        return -1;
    }
    
    // ====== OPTIMAL: O(log n) ======
    public int search(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        
        while (left <= right) {
            int mid = left + (right - left) / 2;
            
            if (nums[mid] == target) return mid;
            
            // Left half is sorted
            if (nums[left] <= nums[mid]) {
                if (nums[left] <= target && target < nums[mid]) {
                    right = mid - 1;
                } else {
                    left = mid + 1;
                }
            }
            // Right half is sorted
            else {
                if (nums[mid] < target && target <= nums[right]) {
                    left = mid + 1;
                } else {
                    right = mid - 1;
                }
            }
        }
        
        return -1;
    }
}`,
      keyPoints: [
        "Brute Force: O(n) linear search",
        "Optimal: O(log n) modified binary search",
        "One half is always sorted",
        "Determine which half, check if target there"
      ]
    },
    {
      title: "35. Find First and Last Position (Medium)",
      content: `**Problem Statement:**
Given a sorted array, find the starting and ending position of a given target.

**Sample Input/Output:**
\`\`\`
Input: nums = [5,7,7,8,8,10], target = 8
Output: [3,4]
\`\`\`

**🚀 Optimal:**
Two binary searches: one for first, one for last.
• Time: O(log n)
• Space: O(1)

\`\`\`java
public int[] searchRange(int[] nums, int target) {
    return new int[]{findFirst(nums, target), findLast(nums, target)};
}

private int findFirst(int[] nums, int target) {
    int left = 0, right = nums.length - 1, result = -1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) { result = mid; right = mid - 1; }
        else if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return result;
}
\`\`\`

**Time Complexity:** O(log n)
**Space Complexity:** O(1)`,
      codeExample: `// Find First and Last Position - O(log n)

public class Solution {
    public int[] searchRange(int[] nums, int target) {
        return new int[]{findFirst(nums, target), findLast(nums, target)};
    }
    
    private int findFirst(int[] nums, int target) {
        int left = 0, right = nums.length - 1, result = -1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) {
                result = mid;
                right = mid - 1; // Keep searching left
            } else if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        return result;
    }
    
    private int findLast(int[] nums, int target) {
        int left = 0, right = nums.length - 1, result = -1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) {
                result = mid;
                left = mid + 1; // Keep searching right
            } else if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        return result;
    }
}`,
      keyPoints: [
        "Two separate binary searches",
        "For first: when found, search left",
        "For last: when found, search right",
        "Record answer before narrowing"
      ]
    },
    {
      title: "## Recursion & Dynamic Programming (36-38)",
      content: `Recursion and DP are essential for solving complex problems by breaking them into subproblems.`,
      keyPoints: [
        "Identify base case and recursive case",
        "Memoization avoids recomputation",
        "Bottom-up DP often more efficient",
        "State definition is crucial"
      ]
    },
    {
      title: "36. Climbing Stairs (Easy)",
      content: `**Problem Statement:**
You are climbing n steps. Each time you can climb 1 or 2 steps. How many distinct ways to reach the top?

**Sample Input/Output:**
\`\`\`
Input: n = 3
Output: 3 (1+1+1, 1+2, 2+1)
\`\`\`

**🐌 Brute Force:**
Plain recursion.
• Time: O(2ⁿ) - Exponential
• Space: O(n)

**🚀 Optimal:**
Fibonacci pattern with O(1) space.
• Time: O(n)
• Space: O(1)

\`\`\`java
public int climbStairs(int n) {
    if (n <= 2) return n;
    int prev2 = 1, prev1 = 2;
    for (int i = 3; i <= n; i++) {
        int curr = prev1 + prev2;
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}
\`\`\`

**Time Complexity:** O(n)
**Space Complexity:** O(1)`,
      codeExample: `// Climbing Stairs - O(n) time, O(1) space

public class Solution {
    // ====== BRUTE FORCE: O(2^n) - DON'T USE ======
    public int climbStairsBruteForce(int n) {
        if (n <= 2) return n;
        return climbStairsBruteForce(n - 1) + climbStairsBruteForce(n - 2);
    }
    
    // ====== OPTIMAL: O(n) time, O(1) space ======
    public int climbStairs(int n) {
        if (n <= 2) return n;
        
        int prev2 = 1; // ways to step 1
        int prev1 = 2; // ways to step 2
        
        for (int i = 3; i <= n; i++) {
            int current = prev1 + prev2;
            prev2 = prev1;
            prev1 = current;
        }
        
        return prev1;
    }
    
    // Memoization approach
    public int climbStairsMemo(int n) {
        int[] memo = new int[n + 1];
        return helper(n, memo);
    }
    
    private int helper(int n, int[] memo) {
        if (n <= 2) return n;
        if (memo[n] != 0) return memo[n];
        memo[n] = helper(n - 1, memo) + helper(n - 2, memo);
        return memo[n];
    }
}`,
      keyPoints: [
        "Brute Force: O(2ⁿ) exponential recursion",
        "Optimal: O(n) with O(1) space",
        "Fibonacci pattern: f(n) = f(n-1) + f(n-2)",
        "Only need last two values"
      ]
    },
    {
      title: "37. House Robber (Medium)",
      content: `**Problem Statement:**
Rob houses along a street. Cannot rob two adjacent houses. Find maximum money.

**Sample Input/Output:**
\`\`\`
Input: nums = [2,7,9,3,1]
Output: 12 (rob houses 1, 3, 5)
\`\`\`

**🚀 Optimal:**
dp[i] = max(dp[i-1], dp[i-2] + nums[i])
• Time: O(n)
• Space: O(1)

\`\`\`java
public int rob(int[] nums) {
    if (nums.length == 1) return nums[0];
    int prev2 = nums[0];
    int prev1 = Math.max(nums[0], nums[1]);
    for (int i = 2; i < nums.length; i++) {
        int curr = Math.max(prev1, prev2 + nums[i]);
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}
\`\`\`

**Time Complexity:** O(n)
**Space Complexity:** O(1)`,
      codeExample: `// House Robber - O(n) time, O(1) space

public class Solution {
    // ====== BRUTE FORCE: O(2^n) recursion ======
    public int robBruteForce(int[] nums) {
        return robHelper(nums, nums.length - 1);
    }
    
    private int robHelper(int[] nums, int i) {
        if (i < 0) return 0;
        return Math.max(robHelper(nums, i - 2) + nums[i], robHelper(nums, i - 1));
    }
    
    // ====== OPTIMAL: O(n) time, O(1) space ======
    public int rob(int[] nums) {
        if (nums.length == 1) return nums[0];
        
        int prev2 = nums[0];
        int prev1 = Math.max(nums[0], nums[1]);
        
        for (int i = 2; i < nums.length; i++) {
            int current = Math.max(prev1, prev2 + nums[i]);
            prev2 = prev1;
            prev1 = current;
        }
        
        return prev1;
    }
}`,
      keyPoints: [
        "dp[i] = max(skip current, rob current)",
        "Either take prev1 or prev2 + nums[i]",
        "O(1) space: only need last two values",
        "Classic DP problem"
      ]
    },
    {
      title: "38. Fibonacci Number (Easy)",
      content: `**Problem Statement:**
Calculate F(n), where F(0) = 0, F(1) = 1, F(n) = F(n-1) + F(n-2).

**🐌 Brute Force:**
Plain recursion O(2ⁿ).

**🚀 Optimal:**
Iterative with O(1) space.

\`\`\`java
public int fib(int n) {
    if (n <= 1) return n;
    int prev2 = 0, prev1 = 1;
    for (int i = 2; i <= n; i++) {
        int curr = prev1 + prev2;
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}
\`\`\`

**Time Complexity:** O(n)
**Space Complexity:** O(1)`,
      codeExample: `// Fibonacci Number - O(n) time, O(1) space

public class Solution {
    // ====== BRUTE FORCE: O(2^n) - NEVER USE ======
    public int fibBruteForce(int n) {
        if (n <= 1) return n;
        return fibBruteForce(n - 1) + fibBruteForce(n - 2);
    }
    
    // ====== OPTIMAL: O(n) time, O(1) space ======
    public int fib(int n) {
        if (n <= 1) return n;
        
        int prev2 = 0;
        int prev1 = 1;
        
        for (int i = 2; i <= n; i++) {
            int current = prev1 + prev2;
            prev2 = prev1;
            prev1 = current;
        }
        
        return prev1;
    }
    
    // Memoization approach
    public int fibMemo(int n) {
        if (n <= 1) return n;
        int[] memo = new int[n + 1];
        memo[1] = 1;
        return fibHelper(n, memo);
    }
    
    private int fibHelper(int n, int[] memo) {
        if (n <= 1) return n;
        if (memo[n] != 0) return memo[n];
        memo[n] = fibHelper(n - 1, memo) + fibHelper(n - 2, memo);
        return memo[n];
    }
}`,
      keyPoints: [
        "Brute Force: O(2ⁿ) - never use",
        "Optimal: O(n) iterative",
        "Only need last two values",
        "Foundation for DP understanding"
      ]
    },
    {
      title: "## Math & Bit Manipulation (39-40)",
      content: `Mathematical and bit manipulation problems test logical thinking and optimization skills.`,
      keyPoints: [
        "XOR properties: a^a=0, a^0=a",
        "Bit shifting for multiplication/division by 2",
        "Modular arithmetic for large numbers",
        "Power of 2 check: n & (n-1) == 0"
      ]
    },
    {
      title: "39. Single Number (Easy)",
      content: `**Problem Statement:**
Given array where every element appears twice except one, find the single one. O(n) time, O(1) space.

**Sample Input/Output:**
\`\`\`
Input: nums = [4,1,2,1,2]
Output: 4
\`\`\`

**🐌 Brute Force:**
HashSet.
• Time: O(n)
• Space: O(n)

**🚀 Optimal:**
XOR all elements - pairs cancel.
• Time: O(n)
• Space: O(1)

\`\`\`java
public int singleNumber(int[] nums) {
    int result = 0;
    for (int num : nums) result ^= num;
    return result;
}
\`\`\`

**Time Complexity:** O(n)
**Space Complexity:** O(1)`,
      codeExample: `// Single Number - O(n) time, O(1) space

public class Solution {
    // ====== BRUTE FORCE: O(n) time, O(n) space ======
    public int singleNumberBruteForce(int[] nums) {
        java.util.Set<Integer> set = new java.util.HashSet<>();
        for (int num : nums) {
            if (set.contains(num)) set.remove(num);
            else set.add(num);
        }
        return set.iterator().next();
    }
    
    // ====== OPTIMAL: O(n) time, O(1) space ======
    public int singleNumber(int[] nums) {
        int result = 0;
        for (int num : nums) {
            result ^= num; // XOR
        }
        return result;
    }
}`,
      keyPoints: [
        "Brute Force: O(n) space with HashSet",
        "Optimal: XOR - pairs cancel (a^a=0)",
        "XOR is commutative and associative",
        "Classic bit manipulation problem"
      ]
    },
    {
      title: "40. Reverse Integer (Medium)",
      content: `**Problem Statement:**
Given a 32-bit signed integer, return it with digits reversed. Return 0 if overflow.

**Sample Input/Output:**
\`\`\`
Input: x = 123
Output: 321
\`\`\`

**🚀 Solution:**
Extract digits with mod 10, check overflow before building.
• Time: O(log x)
• Space: O(1)

\`\`\`java
public int reverse(int x) {
    int result = 0;
    while (x != 0) {
        int digit = x % 10;
        x /= 10;
        if (result > Integer.MAX_VALUE / 10 || 
            (result == Integer.MAX_VALUE / 10 && digit > 7)) return 0;
        if (result < Integer.MIN_VALUE / 10 || 
            (result == Integer.MIN_VALUE / 10 && digit < -8)) return 0;
        result = result * 10 + digit;
    }
    return result;
}
\`\`\`

**Time Complexity:** O(log x)
**Space Complexity:** O(1)`,
      codeExample: `// Reverse Integer - O(log n) time, O(1) space

public class Solution {
    public int reverse(int x) {
        int result = 0;
        
        while (x != 0) {
            int digit = x % 10;
            x /= 10;
            
            // Check overflow BEFORE multiplying
            if (result > Integer.MAX_VALUE / 10 ||
                (result == Integer.MAX_VALUE / 10 && digit > 7)) {
                return 0;
            }
            if (result < Integer.MIN_VALUE / 10 ||
                (result == Integer.MIN_VALUE / 10 && digit < -8)) {
                return 0;
            }
            
            result = result * 10 + digit;
        }
        
        return result;
    }
    
    // Alternative using long (simpler but less elegant)
    public int reverseSimple(int x) {
        long result = 0;
        while (x != 0) {
            result = result * 10 + x % 10;
            x /= 10;
        }
        if (result > Integer.MAX_VALUE || result < Integer.MIN_VALUE) {
            return 0;
        }
        return (int) result;
    }
}`,
      keyPoints: [
        "Extract digits with % 10",
        "Check overflow BEFORE operation",
        "Modulo preserves sign in Java",
        "Alternative: use long for simpler overflow check"
      ]
    },
    {
      title: "## Further Practice",
      content: `After mastering these 40 problems, continue with these 5 challenging problems to deepen your skills:

1. **LRU Cache** - Design problem combining HashMap and doubly linked list
2. **Word Search** - Backtracking on 2D grid
3. **Median of Two Sorted Arrays** - Advanced binary search, O(log(m+n))
4. **Serialize and Deserialize Binary Tree** - Tree traversal with encoding
5. **Trapping Rain Water** - Two pointers or monotonic stack

**Next Steps:**
- Practice on LeetCode/HackerRank
- Time yourself (20-30 min per problem)
- Focus on explaining your approach
- Review failed attempts and learn patterns
- Mock interviews with peers

**Key Interview Strategies:**
- Always clarify requirements before coding
- Think out loud throughout the process
- Start with brute force, then optimize
- Test with examples before submitting
- Discuss time/space complexity proactively`,
      keyPoints: [
        "These 40 problems cover 90% of junior interview concepts",
        "Master patterns, not just solutions",
        "Practice explaining while coding",
        "Time yourself: 20-30 minutes per problem",
        "Review and understand each solution deeply"
      ]
    }
  ],
  practiceProblems: [
    { title: "Two Sum Variations", difficulty: "Easy", description: "Solve Two Sum II (sorted array) and Three Sum", solution: "Two pointers for sorted, HashMap for unsorted, sort + two pointers for 3Sum" },
    { title: "Reverse String Variations", difficulty: "Easy", description: "Reverse words in string, reverse only vowels", solution: "Split by space for words, two pointers skipping non-vowels for vowels" },
    { title: "Linked List Cycle II", difficulty: "Medium", description: "Find where the cycle begins in a linked list", solution: "Floyd's: after detection, reset one pointer to head, move both by 1 until they meet" },
    { title: "Implement Stack using Queues", difficulty: "Easy", description: "Implement LIFO stack using two queues", solution: "Push O(n): add to empty queue, transfer all from other queue. Pop O(1)." },
    { title: "Kth Largest Element", difficulty: "Medium", description: "Find the kth largest element in an unsorted array", solution: "Min-heap of size k or QuickSelect O(n) average" },
    { title: "Binary Tree Right Side View", difficulty: "Medium", description: "Return values visible from right side of tree", solution: "BFS level-order, take last element of each level" },
    { title: "House Robber II", difficulty: "Medium", description: "Houses arranged in circle, can't rob adjacent", solution: "Max of (rob 0 to n-2) and (rob 1 to n-1) to handle circular" },
    { title: "Number of 1 Bits", difficulty: "Easy", description: "Count number of 1 bits in integer", solution: "n & (n-1) removes rightmost 1 bit; count iterations" },
    { title: "Missing Number", difficulty: "Easy", description: "Find missing number from 0 to n", solution: "XOR all numbers with indices 0 to n, or use sum formula" },
    { title: "Power of Two", difficulty: "Easy", description: "Check if number is power of 2", solution: "n > 0 && (n & (n-1)) == 0" }
  ]
};
