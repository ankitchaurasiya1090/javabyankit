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

**Approach (Short):**
Use Kadane's Algorithm: maintain current sum and reset to 0 when it becomes negative. Track maximum sum seen.

**Detailed Explanation (Kadane's Algorithm):**
1. Initialize currentSum = 0, maxSum = nums[0]
2. For each element:
   - Add element to currentSum
   - Update maxSum if currentSum is larger
   - If currentSum < 0, reset to 0 (start fresh)
3. Return maxSum

**Key Insight:** A negative prefix never helps maximize sum. When currentSum goes negative, discard it.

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

**Multiple Approaches:**
1. **Brute Force O(n²):** Try all subarrays
2. **Kadane's O(n) (Recommended):** Dynamic programming approach
3. **Divide & Conquer O(n log n):** Split array and merge results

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
        "Kadane's Algorithm is essential for interviews",
        "Key insight: negative prefix is never helpful",
        "Initialize maxSum to nums[0], not 0 (for all-negatives)",
        "Classic DP problem with O(1) space optimization"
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

**Approach (Short):**
Product except self = (product of all left elements) × (product of all right elements). Build prefix and suffix products.

**Detailed Explanation:**
1. Create result array of same length
2. First pass (left to right): Build prefix products
   - result[i] = product of all elements to the left
3. Second pass (right to left): Multiply by suffix products
   - Multiply result[i] by product of all elements to the right
4. Return result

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

**Multiple Approaches:**
1. **Brute Force O(n²):** For each element, multiply all others
2. **Two Arrays O(n):** Prefix and suffix arrays
3. **Single Array O(n) (Recommended):** Use result array + one variable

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
    
    // Alternative: Two separate arrays (easier to understand)
    public int[] productExceptSelfTwoArrays(int[] nums) {
        int n = nums.length;
        int[] prefix = new int[n];
        int[] suffix = new int[n];
        int[] result = new int[n];
        
        // Build prefix products
        prefix[0] = 1;
        for (int i = 1; i < n; i++) {
            prefix[i] = prefix[i - 1] * nums[i - 1];
        }
        
        // Build suffix products
        suffix[n - 1] = 1;
        for (int i = n - 2; i >= 0; i--) {
            suffix[i] = suffix[i + 1] * nums[i + 1];
        }
        
        // Combine
        for (int i = 0; i < n; i++) {
            result[i] = prefix[i] * suffix[i];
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
        "Product except self = prefix × suffix",
        "First pass builds prefix, second multiplies suffix",
        "O(1) space by reusing result array",
        "Division-free constraint requires this approach"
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

**Approach (Short):**
Use two pointers: one at start, one at end. Swap characters and move pointers toward center.

**Detailed Explanation:**
1. Initialize left = 0, right = s.length - 1
2. While left < right:
   - Swap s[left] and s[right]
   - Move left forward, right backward
3. Array is now reversed in-place

**Multiple Approaches:**
1. **Two Pointers (Recommended):** Swap from ends
2. **Recursion:** Swap then recurse on inner portion (uses O(n) stack space)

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
        "Two-pointer technique is fundamental",
        "In-place means no new array allocation",
        "Swap requires temp variable (or XOR trick)",
        "Process n/2 swaps for n elements"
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

**Approach (Short):**
Use two pointers from both ends, skipping non-alphanumeric characters, comparing lowercase characters.

**Detailed Explanation:**
1. Initialize left = 0, right = s.length() - 1
2. While left < right:
   - Skip non-alphanumeric characters from left
   - Skip non-alphanumeric characters from right
   - Compare characters (case-insensitive)
   - If not equal, return false
3. Return true if all comparisons passed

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
    
    // Alternative: Clean string first (uses O(n) space)
    public boolean isPalindromeClean(String s) {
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
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        System.out.println(sol.isPalindrome("A man, a plan, a canal: Panama")); // true
        System.out.println(sol.isPalindrome("race a car")); // false
        System.out.println(sol.isPalindrome(" ")); // true
    }
}`,
      keyPoints: [
        "Two pointers from ends, moving inward",
        "Skip non-alphanumeric characters",
        "Case-insensitive comparison",
        "O(1) space by not creating cleaned string"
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

**Approach (Short):**
Count character frequencies in both strings and compare. Or sort both strings and check equality.

**Detailed Explanation (Counting):**
1. If lengths differ, return false
2. Create frequency array of size 26
3. For each char in s: increment count
4. For each char in t: decrement count
5. If all counts are 0, strings are anagrams

**Multiple Approaches:**
1. **Sorting O(n log n):** Sort both and compare
   - Pros: Simple, one-liner
   - Cons: Slower, modifies strings
2. **Hash Map O(n):** Count frequencies
3. **Array O(n) (Recommended):** Use int[26] for lowercase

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
    // Optimal: Frequency counting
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
    
    // Alternative: Sorting approach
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
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        System.out.println(sol.isAnagram("anagram", "nagaram")); // true
        System.out.println(sol.isAnagram("rat", "car")); // false
        System.out.println(sol.isAnagram("a", "a")); // true
    }
}`,
      keyPoints: [
        "Length check first for early exit",
        "Use int[26] for lowercase English letters",
        "Increment and decrement in same loop",
        "All zeros means valid anagram"
      ]
    },
    {
      title: "9. Longest Substring Without Repeating Characters (Medium)",
      content: `**Problem Statement:**
Given a string \`s\`, find the length of the longest substring without repeating characters.

**Constraints:**
- 0 ≤ s.length ≤ 5 × 10⁴
- s consists of English letters, digits, symbols, and spaces

**Sample Input/Output:**
\`\`\`
Input: s = "abcabcbb"
Output: 3
Explanation: "abc" is the longest substring

Input: s = "bbbbb"
Output: 1
\`\`\`

**Approach (Short):**
Sliding window with HashSet. Expand right pointer, shrink left when duplicate found, track maximum window size.

**Detailed Explanation:**
1. Use two pointers: left and right (sliding window)
2. Use HashSet to track characters in current window
3. For each character at right:
   - If not in set: add it, update maxLength
   - If in set: remove chars from left until duplicate is removed
4. Return maxLength

**Trace for "abcabcbb":**
\`\`\`
left=0, right=0: 'a' not in set → add 'a', max=1, set={a}
left=0, right=1: 'b' not in set → add 'b', max=2, set={a,b}
left=0, right=2: 'c' not in set → add 'c', max=3, set={a,b,c}
left=0, right=3: 'a' in set → remove 'a', left=1, set={b,c}
                 'a' not in set → add 'a', set={b,c,a}
... continue
\`\`\`

**Multiple Approaches:**
1. **Brute Force O(n³):** Check all substrings
2. **Sliding Window + HashSet O(n) (Recommended)**
3. **Sliding Window + HashMap O(n):** Store last index of each char for faster jumps

**Time Complexity:** O(n) - each char visited at most twice
**Space Complexity:** O(min(m,n)) where m is charset size

**Edge Cases:**
- Empty string (return 0)
- Single character (return 1)
- All same characters (return 1)
- All unique characters (return length)

**Test Cases:**
\`\`\`
Input: "pwwkew" → Output: 3 ("wke")
Input: " " → Output: 1
Input: "au" → Output: 2
\`\`\`

**Interview Tips:**
- Clarify charset: ASCII? Unicode?
- HashMap approach can jump left pointer directly
- Classic sliding window problem`,
      codeExample: `// Longest Substring Without Repeating Characters
// O(n) time, O(min(m,n)) space - Sliding Window
import java.util.HashSet;
import java.util.Set;
import java.util.HashMap;
import java.util.Map;

public class Solution {
    // Approach 1: Sliding Window with HashSet
    public int lengthOfLongestSubstring(String s) {
        Set<Character> set = new HashSet<>();
        int maxLength = 0;
        int left = 0;
        
        for (int right = 0; right < s.length(); right++) {
            char c = s.charAt(right);
            
            // Remove characters from left until no duplicate
            while (set.contains(c)) {
                set.remove(s.charAt(left));
                left++;
            }
            
            // Add current character
            set.add(c);
            
            // Update maximum length
            maxLength = Math.max(maxLength, right - left + 1);
        }
        
        return maxLength;
    }
    
    // Approach 2: HashMap for O(1) jump (more efficient)
    public int lengthOfLongestSubstringOptimized(String s) {
        // Store character -> last seen index
        Map<Character, Integer> map = new HashMap<>();
        int maxLength = 0;
        int left = 0;
        
        for (int right = 0; right < s.length(); right++) {
            char c = s.charAt(right);
            
            // If char seen before and is in current window
            if (map.containsKey(c) && map.get(c) >= left) {
                // Jump left pointer past the duplicate
                left = map.get(c) + 1;
            }
            
            // Update last seen position
            map.put(c, right);
            
            // Update maximum
            maxLength = Math.max(maxLength, right - left + 1);
        }
        
        return maxLength;
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        System.out.println(sol.lengthOfLongestSubstring("abcabcbb")); // 3
        System.out.println(sol.lengthOfLongestSubstring("bbbbb"));    // 1
        System.out.println(sol.lengthOfLongestSubstring("pwwkew"));   // 3
    }
}`,
      keyPoints: [
        "Sliding window pattern with two pointers",
        "HashSet tracks current window characters",
        "HashMap can optimize by storing indices",
        "Window size = right - left + 1"
      ]
    },
    {
      title: "10. Merge Sorted Array (Easy)",
      content: `**Problem Statement:**
Given two sorted integer arrays \`nums1\` and \`nums2\`, merge \`nums2\` into \`nums1\` as one sorted array. \`nums1\` has enough space (m + n elements) with first m elements initialized.

**Constraints:**
- nums1.length == m + n
- nums2.length == n
- 0 ≤ m, n ≤ 200
- -10⁹ ≤ nums1[i], nums2[j] ≤ 10⁹

**Sample Input/Output:**
\`\`\`
Input: nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3
Output: [1,2,2,3,5,6]
\`\`\`

**Approach (Short):**
Merge from the end (right to left) to avoid overwriting elements. Compare largest elements and place at back of nums1.

**Detailed Explanation:**
1. Use three pointers: p1 at end of nums1's elements (m-1), p2 at end of nums2 (n-1), p at end of nums1 (m+n-1)
2. Compare nums1[p1] and nums2[p2]
3. Place larger at nums1[p], decrement appropriate pointers
4. Continue until all nums2 elements are placed

**Key Insight:** Merging from end prevents overwriting unprocessed elements.

**Time Complexity:** O(m + n)
**Space Complexity:** O(1) - in-place

**Edge Cases:**
- nums2 is empty (nothing to merge)
- nums1 is empty (copy nums2)
- All nums2 elements smaller than nums1

**Test Cases:**
\`\`\`
Input: nums1=[1], m=1, nums2=[], n=0 → Output: [1]
Input: nums1=[0], m=0, nums2=[1], n=1 → Output: [1]
Input: nums1=[4,5,6,0,0,0], m=3, nums2=[1,2,3], n=3 → Output: [1,2,3,4,5,6]
\`\`\`

**Interview Tips:**
- Start from end to avoid shifting elements
- Handle remaining elements in nums2
- nums1 remaining elements already in place`,
      codeExample: `// Merge Sorted Array - O(m+n) time, O(1) space
// Three pointers, merge from end

public class Solution {
    public void merge(int[] nums1, int m, int[] nums2, int n) {
        // Pointers for nums1, nums2, and merged position
        int p1 = m - 1;      // Last element in nums1
        int p2 = n - 1;      // Last element in nums2
        int p = m + n - 1;   // Last position in result
        
        // Merge from end to start
        while (p1 >= 0 && p2 >= 0) {
            if (nums1[p1] > nums2[p2]) {
                nums1[p] = nums1[p1];
                p1--;
            } else {
                nums1[p] = nums2[p2];
                p2--;
            }
            p--;
        }
        
        // Copy remaining elements from nums2 (if any)
        // Note: if p1 >= 0, elements already in correct place
        while (p2 >= 0) {
            nums1[p] = nums2[p2];
            p2--;
            p--;
        }
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        
        int[] nums1 = {1,2,3,0,0,0};
        int[] nums2 = {2,5,6};
        sol.merge(nums1, 3, nums2, 3);
        
        for (int num : nums1) {
            System.out.print(num + " "); // 1 2 2 3 5 6
        }
    }
}`,
      keyPoints: [
        "Merge from end to avoid overwriting",
        "Three pointers: two for reading, one for writing",
        "Only need to handle leftover nums2 elements",
        "nums1 leftovers are already in place"
      ]
    },
    {
      title: "## Linked Lists (11-15)",
      content: `Linked list problems test pointer manipulation skills. Master these fundamental operations.`,
      keyPoints: [
        "Two-pointer (fast/slow) technique",
        "Dummy head node simplifies edge cases",
        "Pointer rewiring for reversal",
        "Cycle detection (Floyd's algorithm)"
      ]
    },
    {
      title: "11. Reverse Linked List (Easy)",
      content: `**Problem Statement:**
Given the head of a singly linked list, reverse the list and return the reversed list's head.

**Constraints:**
- Number of nodes: [0, 5000]
- -5000 ≤ Node.val ≤ 5000

**Sample Input/Output:**
\`\`\`
Input: head = [1,2,3,4,5]
Output: [5,4,3,2,1]
\`\`\`

**Approach (Short):**
Iteratively change each node's next pointer to point to previous node. Track previous, current, and next nodes.

**Detailed Explanation:**
1. Initialize prev = null, curr = head
2. While curr is not null:
   - Save next = curr.next
   - Reverse pointer: curr.next = prev
   - Move prev and curr forward
3. Return prev (new head)

**Trace for [1→2→3→4→5]:**
\`\`\`
Initial: prev=null, curr=1
Step 1: next=2, 1.next=null, prev=1, curr=2
Step 2: next=3, 2.next=1, prev=2, curr=3
Step 3: next=4, 3.next=2, prev=3, curr=4
Step 4: next=5, 4.next=3, prev=4, curr=5
Step 5: next=null, 5.next=4, prev=5, curr=null
Return prev=5 → [5→4→3→2→1]
\`\`\`

**Multiple Approaches:**
1. **Iterative O(n) (Recommended):** Change pointers one by one
2. **Recursive O(n):** Reverse recursively (uses O(n) stack space)

**Time Complexity:** O(n)
**Space Complexity:** O(1) iterative, O(n) recursive

**Edge Cases:**
- Empty list (return null)
- Single node (return as-is)

**Test Cases:**
\`\`\`
Input: [1,2] → Output: [2,1]
Input: [] → Output: []
Input: [1] → Output: [1]
\`\`\`

**Interview Tips:**
- Draw the pointer changes on paper
- Don't lose the next pointer before rewiring
- Follow-up: "Reverse in groups of k"`,
      codeExample: `// Reverse Linked List - O(n) time, O(1) space
// Iterative pointer reversal

class ListNode {
    int val;
    ListNode next;
    ListNode(int val) { this.val = val; }
}

public class Solution {
    // Iterative approach (recommended)
    public ListNode reverseList(ListNode head) {
        ListNode prev = null;
        ListNode curr = head;
        
        while (curr != null) {
            // Save next node before we overwrite
            ListNode next = curr.next;
            
            // Reverse the pointer
            curr.next = prev;
            
            // Move prev and curr forward
            prev = curr;
            curr = next;
        }
        
        // prev is now the new head
        return prev;
    }
    
    // Recursive approach
    public ListNode reverseListRecursive(ListNode head) {
        // Base case: empty or single node
        if (head == null || head.next == null) {
            return head;
        }
        
        // Reverse the rest of the list
        ListNode newHead = reverseListRecursive(head.next);
        
        // Make the next node point back to current
        head.next.next = head;
        head.next = null;
        
        return newHead;
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        
        // Create: 1 -> 2 -> 3 -> 4 -> 5
        ListNode head = new ListNode(1);
        head.next = new ListNode(2);
        head.next.next = new ListNode(3);
        head.next.next.next = new ListNode(4);
        head.next.next.next.next = new ListNode(5);
        
        ListNode reversed = sol.reverseList(head);
        
        // Print: 5 -> 4 -> 3 -> 2 -> 1
        while (reversed != null) {
            System.out.print(reversed.val + " ");
            reversed = reversed.next;
        }
    }
}`,
      keyPoints: [
        "Save next before modifying curr.next",
        "prev becomes new head after loop",
        "Three variables: prev, curr, next",
        "Most fundamental linked list operation"
      ]
    },
    {
      title: "12. Linked List Cycle (Easy)",
      content: `**Problem Statement:**
Given the head of a linked list, determine if the list has a cycle (where a node's next points to a previous node).

**Constraints:**
- Number of nodes: [0, 10⁴]
- -10⁵ ≤ Node.val ≤ 10⁵

**Sample Input/Output:**
\`\`\`
Input: head = [3,2,0,-4], pos = 1 (tail connects to node 1)
Output: true
\`\`\`

**Approach (Short):**
Floyd's Cycle Detection: Use slow and fast pointers. If they meet, there's a cycle. If fast reaches null, no cycle.

**Detailed Explanation:**
1. Initialize slow = head, fast = head
2. Move slow by 1 step, fast by 2 steps
3. If fast reaches null → no cycle
4. If slow == fast → cycle detected

**Why it works:** If there's a cycle, fast will eventually catch up to slow inside the cycle (like runners on a circular track).

**Time Complexity:** O(n)
**Space Complexity:** O(1)

**Edge Cases:**
- Empty list (no cycle)
- Single node pointing to itself (cycle)
- Single node with no cycle

**Test Cases:**
\`\`\`
Input: [1,2], pos=0 → Output: true
Input: [1], pos=-1 → Output: false
Input: [], pos=-1 → Output: false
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
        "Floyd's Tortoise and Hare algorithm",
        "Slow moves 1, fast moves 2",
        "They meet inside cycle if one exists",
        "O(1) space vs O(n) with HashSet"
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

**Approach (Short):**
Use a dummy head and compare nodes from both lists, attaching smaller one to result. Handle remaining nodes.

**Detailed Explanation:**
1. Create dummy node (simplifies edge cases)
2. Use current pointer starting at dummy
3. Compare list1 and list2 heads:
   - Attach smaller node to current.next
   - Move the pointer of chosen list forward
4. Attach remaining nodes from non-empty list
5. Return dummy.next (actual head)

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
        "Dummy head avoids edge case handling",
        "Compare heads, attach smaller",
        "Don't forget remaining nodes",
        "Return dummy.next, not dummy"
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

**Approach (Short):**
Use two pointers with n-node gap. When fast reaches end, slow is at node before target. Remove by skipping.

**Detailed Explanation:**
1. Create dummy node before head
2. Move fast pointer n+1 steps ahead
3. Move both pointers until fast reaches null
4. slow.next is the node to remove
5. Skip it: slow.next = slow.next.next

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
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        
        // Create: 1 -> 2 -> 3 -> 4 -> 5
        ListNode head = new ListNode(1);
        head.next = new ListNode(2);
        head.next.next = new ListNode(3);
        head.next.next.next = new ListNode(4);
        head.next.next.next.next = new ListNode(5);
        
        ListNode result = sol.removeNthFromEnd(head, 2);
        
        // Print: 1 -> 2 -> 3 -> 5
        while (result != null) {
            System.out.print(result.val + " ");
            result = result.next;
        }
    }
}`,
      keyPoints: [
        "Two pointers with n-step gap",
        "When fast is at end, slow is at target's predecessor",
        "Dummy node handles removing head",
        "Single pass makes this elegant"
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

**Approach (Short):**
Slow and fast pointers: slow moves 1 step, fast moves 2 steps. When fast reaches end, slow is at middle.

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
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        
        // Create: 1 -> 2 -> 3 -> 4 -> 5
        ListNode head = new ListNode(1);
        head.next = new ListNode(2);
        head.next.next = new ListNode(3);
        head.next.next.next = new ListNode(4);
        head.next.next.next.next = new ListNode(5);
        
        ListNode middle = sol.middleNode(head);
        System.out.println(middle.val); // 3
    }
}`,
      keyPoints: [
        "Fast pointer travels 2x speed",
        "When fast finishes, slow is halfway",
        "For even length, returns second middle",
        "Foundation for many linked list problems"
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

**Approach (Short):**
Use a stack. Push opening brackets, pop and compare for closing brackets. Valid if stack is empty at end.

**Detailed Explanation:**
1. Create empty stack
2. For each character:
   - If opening bracket: push to stack
   - If closing bracket: check if stack is empty (invalid) or top matches (pop)
3. Return true if stack is empty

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
    
    // Alternative without HashMap
    public boolean isValidSimple(String s) {
        Stack<Character> stack = new Stack<>();
        
        for (char c : s.toCharArray()) {
            if (c == '(' || c == '{' || c == '[') {
                stack.push(c);
            } else {
                if (stack.isEmpty()) return false;
                char top = stack.pop();
                if (c == ')' && top != '(') return false;
                if (c == '}' && top != '{') return false;
                if (c == ']' && top != '[') return false;
            }
        }
        
        return stack.isEmpty();
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        System.out.println(sol.isValid("()[]{}")); // true
        System.out.println(sol.isValid("([)]"));   // false
        System.out.println(sol.isValid("{[]}"));   // true
    }
}`,
      keyPoints: [
        "Stack naturally handles nesting",
        "Push opening, pop and match for closing",
        "Check stack empty at end",
        "HashMap simplifies bracket matching"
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

**Approach (Short):**
Two stacks: input stack for push, output stack for pop/peek. Transfer elements when output is empty.

**Detailed Explanation:**
1. stack1 (input): receives all push operations
2. stack2 (output): used for pop/peek
3. When pop/peek and stack2 empty: transfer all from stack1 to stack2
4. Transfer reverses order, achieving FIFO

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
    
    public static void main(String[] args) {
        MyQueue queue = new MyQueue();
        queue.push(1);
        queue.push(2);
        System.out.println(queue.peek());  // 1
        System.out.println(queue.pop());   // 1
        System.out.println(queue.empty()); // false
    }
}`,
      keyPoints: [
        "Two stacks: one for input, one for output",
        "Transfer reverses order (LIFO → FIFO)",
        "Transfer only when output is empty",
        "Amortized O(1) because each element moves twice max"
      ]
    },
    {
      title: "18. Min Stack (Medium)",
      content: `**Problem Statement:**
Design a stack that supports push, pop, top, and getMin operations, all in O(1) time.

**Constraints:**
- -2³¹ ≤ val ≤ 2³¹ - 1
- pop, top, getMin always called on non-empty stack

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

**Approach (Short):**
Use two stacks: main stack for values, min stack for tracking minimums. Both push/pop in sync when needed.

**Multiple Approaches:**
1. **Two stacks:** Push to minStack only if new element ≤ current min
2. **Single stack with pairs:** Store (value, currentMin) pairs
3. **Single stack with encoding:** Math trick to store both in one value

**Time Complexity:** O(1) for all operations
**Space Complexity:** O(n)

**Edge Cases:**
- Duplicate minimums
- Pop the minimum element
- All same values

**Interview Tips:**
- Key insight: track min at each stack state
- Follow-up: "Optimize space" → Only push to minStack when value ≤ current min`,
      codeExample: `// Min Stack - O(1) all operations
import java.util.Stack;

class MinStack {
    private Stack<Integer> stack;
    private Stack<Integer> minStack;
    
    public MinStack() {
        stack = new Stack<>();
        minStack = new Stack<>();
    }
    
    public void push(int val) {
        stack.push(val);
        
        // Push to minStack if empty or val <= current min
        if (minStack.isEmpty() || val <= minStack.peek()) {
            minStack.push(val);
        }
    }
    
    public void pop() {
        int popped = stack.pop();
        
        // Pop from minStack if we're removing current min
        if (popped == minStack.peek()) {
            minStack.pop();
        }
    }
    
    public int top() {
        return stack.peek();
    }
    
    public int getMin() {
        return minStack.peek();
    }
    
    public static void main(String[] args) {
        MinStack minStack = new MinStack();
        minStack.push(-2);
        minStack.push(0);
        minStack.push(-3);
        System.out.println(minStack.getMin()); // -3
        minStack.pop();
        System.out.println(minStack.getMin()); // -2
    }
}

// Alternative: Store pairs (value, minAtThisPoint)
class MinStackPairs {
    private Stack<int[]> stack;
    
    public MinStackPairs() {
        stack = new Stack<>();
    }
    
    public void push(int val) {
        int min = stack.isEmpty() ? val : Math.min(val, stack.peek()[1]);
        stack.push(new int[] {val, min});
    }
    
    public void pop() {
        stack.pop();
    }
    
    public int top() {
        return stack.peek()[0];
    }
    
    public int getMin() {
        return stack.peek()[1];
    }
}`,
      keyPoints: [
        "Track minimum at each stack state",
        "minStack only stores when new min encountered",
        "Use <= not < to handle duplicate minimums",
        "Pairs approach simpler but uses more space"
      ]
    },
    {
      title: "19. Next Greater Element I (Easy)",
      content: `**Problem Statement:**
Given two arrays where nums1 is subset of nums2, for each element in nums1, find the next greater element in nums2 (first element to its right that is larger). Return -1 if none exists.

**Constraints:**
- 1 ≤ nums1.length ≤ nums2.length ≤ 1000
- All elements are unique
- nums1 is subset of nums2

**Sample Input/Output:**
\`\`\`
Input: nums1 = [4,1,2], nums2 = [1,3,4,2]
Output: [-1,3,-1]
Explanation: 
  4 → no greater element → -1
  1 → next greater is 3
  2 → no greater element → -1
\`\`\`

**Approach (Short):**
Use monotonic decreasing stack on nums2. When popping, current element is the next greater for popped elements. Store in HashMap.

**Detailed Explanation:**
1. Iterate through nums2
2. While stack not empty and current > stack.top():
   - Pop and record: popped element's next greater is current
3. Push current to stack
4. Remaining stack elements have no next greater (-1)
5. Look up nums1 elements in map

**Time Complexity:** O(n + m)
**Space Complexity:** O(n)

**Edge Cases:**
- Largest element has no next greater
- Strictly decreasing nums2
- Single element

**Interview Tips:**
- Monotonic stack is key pattern
- Process nums2 first, then look up nums1`,
      codeExample: `// Next Greater Element - O(n) time using monotonic stack
import java.util.Stack;
import java.util.Map;
import java.util.HashMap;

public class Solution {
    public int[] nextGreaterElement(int[] nums1, int[] nums2) {
        // Map: element → next greater element
        Map<Integer, Integer> nextGreater = new HashMap<>();
        
        // Monotonic decreasing stack
        Stack<Integer> stack = new Stack<>();
        
        // Process nums2
        for (int num : nums2) {
            // Pop elements smaller than current
            while (!stack.isEmpty() && stack.peek() < num) {
                // Current num is next greater for popped element
                nextGreater.put(stack.pop(), num);
            }
            stack.push(num);
        }
        
        // Remaining elements have no next greater
        while (!stack.isEmpty()) {
            nextGreater.put(stack.pop(), -1);
        }
        
        // Build result for nums1
        int[] result = new int[nums1.length];
        for (int i = 0; i < nums1.length; i++) {
            result[i] = nextGreater.get(nums1[i]);
        }
        
        return result;
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        int[] result = sol.nextGreaterElement(
            new int[]{4,1,2}, 
            new int[]{1,3,4,2}
        );
        for (int r : result) System.out.print(r + " "); // -1 3 -1
    }
}`,
      keyPoints: [
        "Monotonic decreasing stack pattern",
        "When popping, current is next greater for popped",
        "HashMap stores results for O(1) lookup",
        "Elements remaining in stack have no next greater"
      ]
    },
    {
      title: "20. Daily Temperatures (Medium)",
      content: `**Problem Statement:**
Given an array of daily temperatures, return array where answer[i] is the number of days until a warmer temperature. If no future day is warmer, put 0.

**Constraints:**
- 1 ≤ temperatures.length ≤ 10⁵
- 30 ≤ temperatures[i] ≤ 100

**Sample Input/Output:**
\`\`\`
Input: temperatures = [73,74,75,71,69,72,76,73]
Output: [1,1,4,2,1,1,0,0]
\`\`\`

**Approach (Short):**
Monotonic decreasing stack storing indices. When current temp > stack.top() temp, pop and calculate days difference.

**Detailed Explanation:**
1. Stack stores indices (not values)
2. For each day i:
   - While temp[i] > temp[stack.top()]:
     - Pop index j, answer[j] = i - j
   - Push i
3. Remaining indices in stack get 0 (no warmer day)

**Time Complexity:** O(n)
**Space Complexity:** O(n)

**Edge Cases:**
- Monotonically increasing (all 1s except last)
- Monotonically decreasing (all 0s)
- All same temperature

**Interview Tips:**
- Store indices, not values
- Distance = currentIndex - poppedIndex
- Similar pattern to Next Greater Element`,
      codeExample: `// Daily Temperatures - O(n) time, O(n) space
// Monotonic stack storing indices
import java.util.Stack;

public class Solution {
    public int[] dailyTemperatures(int[] temperatures) {
        int n = temperatures.length;
        int[] answer = new int[n];
        
        // Stack stores indices of temperatures
        Stack<Integer> stack = new Stack<>();
        
        for (int i = 0; i < n; i++) {
            // Pop indices with lower temperatures
            while (!stack.isEmpty() && 
                   temperatures[i] > temperatures[stack.peek()]) {
                int prevIndex = stack.pop();
                answer[prevIndex] = i - prevIndex;
            }
            stack.push(i);
        }
        
        // Remaining indices stay 0 (default)
        return answer;
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        int[] temps = {73,74,75,71,69,72,76,73};
        int[] result = sol.dailyTemperatures(temps);
        for (int r : result) System.out.print(r + " "); 
        // Output: 1 1 4 2 1 1 0 0
    }
}`,
      keyPoints: [
        "Stack stores indices for distance calculation",
        "Distance = current index - popped index",
        "Default answer is 0 (no warmer day)",
        "Classic monotonic stack application"
      ]
    },
    {
      title: "## Trees & Binary Search (21-26)",
      content: `Tree problems are extremely common in interviews. Master traversals, recursion, and BST properties.`,
      keyPoints: [
        "Inorder, preorder, postorder traversals",
        "Recursive vs iterative approaches",
        "BST property: left < root < right",
        "Level-order traversal uses queue"
      ]
    },
    {
      title: "21. Maximum Depth of Binary Tree (Easy)",
      content: `**Problem Statement:**
Given the root of a binary tree, return its maximum depth. Maximum depth is the number of nodes along the longest path from root to leaf.

**Constraints:**
- Number of nodes: [0, 10⁴]
- -100 ≤ Node.val ≤ 100

**Sample Input/Output:**
\`\`\`
Input: root = [3,9,20,null,null,15,7]
Output: 3
\`\`\`

**Approach (Short):**
Recursively find max depth of left and right subtrees, return 1 + max(left, right).

**Multiple Approaches:**
1. **DFS Recursive (Recommended):** Simple recursive formula
2. **BFS Iterative:** Level-order traversal, count levels
3. **DFS Iterative:** Use stack with depth tracking

**Time Complexity:** O(n)
**Space Complexity:** O(h) where h is height

**Edge Cases:**
- Empty tree (return 0)
- Single node (return 1)
- Skewed tree (becomes O(n) space)

**Interview Tips:**
- Height vs Depth terminology
- Follow-up: "Minimum depth" → Stop at first leaf`,
      codeExample: `// Maximum Depth of Binary Tree - O(n) time
import java.util.LinkedList;
import java.util.Queue;

class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int val) { this.val = val; }
}

public class Solution {
    // Approach 1: DFS Recursive (cleanest)
    public int maxDepth(TreeNode root) {
        if (root == null) return 0;
        
        int leftDepth = maxDepth(root.left);
        int rightDepth = maxDepth(root.right);
        
        return 1 + Math.max(leftDepth, rightDepth);
    }
    
    // One-liner version
    public int maxDepthOneLiner(TreeNode root) {
        return root == null ? 0 : 
            1 + Math.max(maxDepth(root.left), maxDepth(root.right));
    }
    
    // Approach 2: BFS Level Order
    public int maxDepthBFS(TreeNode root) {
        if (root == null) return 0;
        
        Queue<TreeNode> queue = new LinkedList<>();
        queue.offer(root);
        int depth = 0;
        
        while (!queue.isEmpty()) {
            depth++;
            int levelSize = queue.size();
            
            for (int i = 0; i < levelSize; i++) {
                TreeNode node = queue.poll();
                if (node.left != null) queue.offer(node.left);
                if (node.right != null) queue.offer(node.right);
            }
        }
        
        return depth;
    }
}`,
      keyPoints: [
        "Base case: null returns 0",
        "Recursive: 1 + max(left, right)",
        "BFS counts number of levels",
        "Space complexity depends on tree shape"
      ]
    },
    {
      title: "22. Invert Binary Tree (Easy)",
      content: `**Problem Statement:**
Given the root of a binary tree, invert the tree (mirror it) and return its root.

**Constraints:**
- Number of nodes: [0, 100]
- -100 ≤ Node.val ≤ 100

**Sample Input/Output:**
\`\`\`
Input: root = [4,2,7,1,3,6,9]
Output: [4,7,2,9,6,3,1]
\`\`\`

**Approach (Short):**
Recursively swap left and right children for every node.

**Time Complexity:** O(n)
**Space Complexity:** O(h)

**Edge Cases:**
- Empty tree
- Single node
- Only left or right child

**Interview Tips:**
- Famous "Google interview" question
- Can be done iteratively with queue too`,
      codeExample: `// Invert Binary Tree - O(n) time, O(h) space

class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int val) { this.val = val; }
}

public class Solution {
    // Recursive approach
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
    
    // Alternative: swap after recursion
    public TreeNode invertTreeAlt(TreeNode root) {
        if (root == null) return null;
        
        TreeNode left = invertTree(root.left);
        TreeNode right = invertTree(root.right);
        
        root.left = right;
        root.right = left;
        
        return root;
    }
}`,
      keyPoints: [
        "Swap children at each node",
        "Order doesn't matter (pre/post-order both work)",
        "Base case: null node",
        "One of the most famous interview questions"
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

**Approach (Short):**
Use min/max bounds. Each node must be within valid range. Update bounds when traversing left (max=root.val) and right (min=root.val).

**Detailed Explanation:**
1. Root can be any value: (-∞, +∞)
2. Left child must be in (-∞, root.val)
3. Right child must be in (root.val, +∞)
4. Recursively validate with updated bounds

**Common Mistake:** Checking only parent-child relationship misses cases like a node deep in left subtree being greater than root.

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
    // Approach 1: Min/Max bounds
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
    
    // Approach 2: Inorder traversal (should be ascending)
    private Integer prev = null;
    
    public boolean isValidBSTInorder(TreeNode root) {
        if (root == null) return true;
        
        // Check left subtree
        if (!isValidBSTInorder(root.left)) return false;
        
        // Check current (should be greater than previous)
        if (prev != null && root.val <= prev) return false;
        prev = root.val;
        
        // Check right subtree
        return isValidBSTInorder(root.right);
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        
        TreeNode root = new TreeNode(5);
        root.left = new TreeNode(1);
        root.right = new TreeNode(4);
        root.right.left = new TreeNode(3);
        root.right.right = new TreeNode(6);
        
        System.out.println(sol.isValidBST(root)); // false
    }
}`,
      keyPoints: [
        "Every node has valid range (min, max)",
        "Left child narrows max, right narrows min",
        "Use Long to avoid integer overflow",
        "Inorder traversal of BST is sorted"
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

**Approach (Short):**
Use BST property. If both p and q are smaller than root, go left. If both larger, go right. Otherwise, root is LCA.

**Detailed Explanation:**
1. If both p and q < root → LCA is in left subtree
2. If both p and q > root → LCA is in right subtree
3. Otherwise (split or one equals root) → root is LCA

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
    // Iterative approach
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

**Approach (Short):**
BFS with queue. Process all nodes at current level before moving to next. Track level by processing queue size nodes at a time.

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
    public List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> result = new ArrayList<>();
        if (root == null) return result;
        
        Queue<TreeNode> queue = new LinkedList<>();
        queue.offer(root);
        
        while (!queue.isEmpty()) {
            int levelSize = queue.size();
            List<Integer> level = new ArrayList<>();
            
            // Process all nodes at current level
            for (int i = 0; i < levelSize; i++) {
                TreeNode node = queue.poll();
                level.add(node.val);
                
                // Add children for next level
                if (node.left != null) queue.offer(node.left);
                if (node.right != null) queue.offer(node.right);
            }
            
            result.add(level);
        }
        
        return result;
    }
    
    // Recursive DFS approach
    public List<List<Integer>> levelOrderDFS(TreeNode root) {
        List<List<Integer>> result = new ArrayList<>();
        dfs(root, 0, result);
        return result;
    }
    
    private void dfs(TreeNode node, int level, List<List<Integer>> result) {
        if (node == null) return;
        
        // Add new list for this level if needed
        if (level >= result.size()) {
            result.add(new ArrayList<>());
        }
        
        result.get(level).add(node.val);
        dfs(node.left, level + 1, result);
        dfs(node.right, level + 1, result);
    }
}`,
      keyPoints: [
        "BFS with queue is natural for level-order",
        "Process levelSize nodes before next level",
        "DFS alternative tracks level number",
        "Foundation for zigzag, average of levels, etc."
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

Input: nums = [-1,0,3,5,9,12], target = 2
Output: -1
\`\`\`

**Approach (Short):**
Divide search space in half each iteration. Compare middle element with target and adjust bounds.

**Detailed Explanation:**
1. Initialize left = 0, right = nums.length - 1
2. While left ≤ right:
   - Calculate mid = left + (right - left) / 2
   - If nums[mid] == target: return mid
   - If nums[mid] < target: search right half (left = mid + 1)
   - If nums[mid] > target: search left half (right = mid - 1)
3. Return -1 if not found

**Time Complexity:** O(log n)
**Space Complexity:** O(1)

**Edge Cases:**
- Single element
- Target at beginning or end
- Target not in array
- Target smaller/larger than all elements

**Interview Tips:**
- mid = left + (right - left) / 2 prevents overflow
- left ≤ right (inclusive bounds)
- Foundation for many advanced problems`,
      codeExample: `// Binary Search - O(log n) time, O(1) space

public class Solution {
    public int search(int[] nums, int target) {
        int left = 0;
        int right = nums.length - 1;
        
        while (left <= right) {
            // Prevent integer overflow
            int mid = left + (right - left) / 2;
            
            if (nums[mid] == target) {
                return mid;
            } else if (nums[mid] < target) {
                // Target in right half
                left = mid + 1;
            } else {
                // Target in left half
                right = mid - 1;
            }
        }
        
        // Target not found
        return -1;
    }
    
    // Recursive version
    public int searchRecursive(int[] nums, int target) {
        return binarySearch(nums, target, 0, nums.length - 1);
    }
    
    private int binarySearch(int[] nums, int target, int left, int right) {
        if (left > right) return -1;
        
        int mid = left + (right - left) / 2;
        
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) {
            return binarySearch(nums, target, mid + 1, right);
        }
        return binarySearch(nums, target, left, mid - 1);
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        System.out.println(sol.search(new int[]{-1,0,3,5,9,12}, 9));  // 4
        System.out.println(sol.search(new int[]{-1,0,3,5,9,12}, 2));  // -1
    }
}`,
      keyPoints: [
        "mid = left + (right - left) / 2 prevents overflow",
        "Use inclusive bounds: left <= right",
        "Adjust bounds by mid +/- 1 to avoid infinite loop",
        "Foundation for first/last occurrence, rotated arrays"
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

Input: s = "loveleetcode"
Output: 2 (character 'v')
\`\`\`

**Approach (Short):**
First pass: count frequency of each character. Second pass: find first character with count 1.

**Time Complexity:** O(n)
**Space Complexity:** O(1) - fixed size array of 26

**Edge Cases:**
- All characters repeat
- Single character
- All same characters

**Interview Tips:**
- int[26] is more efficient than HashMap for lowercase only
- Two passes is optimal`,
      codeExample: `// First Unique Character - O(n) time, O(1) space

public class Solution {
    public int firstUniqChar(String s) {
        // Count frequency using array (lowercase only)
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
    
    // Alternative with HashMap (for any characters)
    public int firstUniqCharHashMap(String s) {
        java.util.Map<Character, Integer> count = new java.util.HashMap<>();
        
        for (char c : s.toCharArray()) {
            count.put(c, count.getOrDefault(c, 0) + 1);
        }
        
        for (int i = 0; i < s.length(); i++) {
            if (count.get(s.charAt(i)) == 1) {
                return i;
            }
        }
        
        return -1;
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        System.out.println(sol.firstUniqChar("leetcode"));     // 0
        System.out.println(sol.firstUniqChar("loveleetcode")); // 2
        System.out.println(sol.firstUniqChar("aabb"));         // -1
    }
}`,
      keyPoints: [
        "Two passes: count then find",
        "int[26] for lowercase letters",
        "Return index, not character",
        "O(1) space for fixed alphabet"
      ]
    },
    {
      title: "28. Group Anagrams (Medium)",
      content: `**Problem Statement:**
Given an array of strings, group anagrams together. An anagram is a rearrangement of letters.

**Constraints:**
- 1 ≤ strs.length ≤ 10⁴
- 0 ≤ strs[i].length ≤ 100
- Lowercase English letters only

**Sample Input/Output:**
\`\`\`
Input: strs = ["eat","tea","tan","ate","nat","bat"]
Output: [["bat"],["nat","tan"],["ate","eat","tea"]]
\`\`\`

**Approach (Short):**
Use sorted string as key in HashMap. All anagrams have the same sorted form. Group strings by their sorted key.

**Multiple Approaches:**
1. **Sorted key O(n * k log k):** Sort each string, use as key
2. **Count key O(n * k):** Use character count as key (e.g., "a1b2c1")

**Time Complexity:** O(n * k log k) where k is max string length
**Space Complexity:** O(n * k)

**Edge Cases:**
- Empty strings (group together)
- Single character strings
- All strings are anagrams

**Interview Tips:**
- Character count key is theoretically faster
- Order of groups in output doesn't matter`,
      codeExample: `// Group Anagrams - O(n * k log k) time
import java.util.*;

public class Solution {
    // Approach 1: Sorted string as key
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> map = new HashMap<>();
        
        for (String s : strs) {
            // Sort characters to create key
            char[] chars = s.toCharArray();
            Arrays.sort(chars);
            String key = new String(chars);
            
            // Add to group
            map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
        }
        
        return new ArrayList<>(map.values());
    }
    
    // Approach 2: Character count as key (faster)
    public List<List<String>> groupAnagramsCount(String[] strs) {
        Map<String, List<String>> map = new HashMap<>();
        
        for (String s : strs) {
            // Create count-based key
            int[] count = new int[26];
            for (char c : s.toCharArray()) {
                count[c - 'a']++;
            }
            
            // Build key string like "a1b0c2..."
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < 26; i++) {
                sb.append((char)('a' + i)).append(count[i]);
            }
            String key = sb.toString();
            
            map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
        }
        
        return new ArrayList<>(map.values());
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        String[] strs = {"eat","tea","tan","ate","nat","bat"};
        System.out.println(sol.groupAnagrams(strs));
    }
}`,
      keyPoints: [
        "Anagrams share the same sorted form",
        "HashMap groups strings by key",
        "computeIfAbsent simplifies code",
        "Count-based key avoids O(k log k) sorting"
      ]
    },
    {
      title: "29. Subarray Sum Equals K (Medium)",
      content: `**Problem Statement:**
Given an integer array and an integer k, return the total number of subarrays whose sum equals k.

**Constraints:**
- 1 ≤ nums.length ≤ 2 × 10⁴
- -1000 ≤ nums[i] ≤ 1000
- -10⁷ ≤ k ≤ 10⁷

**Sample Input/Output:**
\`\`\`
Input: nums = [1,1,1], k = 2
Output: 2 (subarrays [1,1] at positions 0-1 and 1-2)
\`\`\`

**Approach (Short):**
Use prefix sum with HashMap. For each prefix sum, check if (prefixSum - k) exists. That means there's a subarray summing to k.

**Detailed Explanation:**
1. HashMap stores {prefix_sum → count}
2. For each element:
   - Update current prefix sum
   - If (prefixSum - k) in map, add its count to result
   - Increment count of current prefixSum in map
3. Initialize map with {0: 1} for subarrays starting at index 0

**Why it works:** If prefix[j] - prefix[i] = k, then subarray [i+1, j] sums to k.

**Time Complexity:** O(n)
**Space Complexity:** O(n)

**Edge Cases:**
- Negative numbers
- k = 0
- Single element equals k
- All elements sum to k

**Interview Tips:**
- Don't forget to initialize map with {0: 1}
- Can't use sliding window (negative numbers)`,
      codeExample: `// Subarray Sum Equals K - O(n) time, O(n) space
import java.util.HashMap;
import java.util.Map;

public class Solution {
    public int subarraySum(int[] nums, int k) {
        // Map: prefix_sum -> count of occurrences
        Map<Integer, Integer> prefixCount = new HashMap<>();
        
        // Initialize: empty prefix has sum 0
        prefixCount.put(0, 1);
        
        int count = 0;
        int prefixSum = 0;
        
        for (int num : nums) {
            prefixSum += num;
            
            // Check if there's a prefix that gives us k
            // prefixSum - (prefixSum - k) = k
            if (prefixCount.containsKey(prefixSum - k)) {
                count += prefixCount.get(prefixSum - k);
            }
            
            // Add current prefix sum to map
            prefixCount.put(prefixSum, 
                prefixCount.getOrDefault(prefixSum, 0) + 1);
        }
        
        return count;
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        System.out.println(sol.subarraySum(new int[]{1,1,1}, 2)); // 2
        System.out.println(sol.subarraySum(new int[]{1,2,3}, 3)); // 2
        System.out.println(sol.subarraySum(new int[]{1,-1,0}, 0)); // 3
    }
}`,
      keyPoints: [
        "Prefix sum + HashMap pattern",
        "Check if (currentSum - k) seen before",
        "Initialize map with {0: 1}",
        "Can't use sliding window with negatives"
      ]
    },
    {
      title: "30. Top K Frequent Elements (Medium)",
      content: `**Problem Statement:**
Given an integer array and integer k, return the k most frequent elements. Answer may be returned in any order.

**Constraints:**
- 1 ≤ nums.length ≤ 10⁵
- -10⁴ ≤ nums[i] ≤ 10⁴
- k is in range [1, number of unique elements]
- Answer is guaranteed to be unique

**Sample Input/Output:**
\`\`\`
Input: nums = [1,1,1,2,2,3], k = 2
Output: [1,2]
\`\`\`

**Approach (Short):**
Count frequencies with HashMap, then use min-heap of size k to find top k elements.

**Multiple Approaches:**
1. **Heap O(n log k):** Min-heap of size k
2. **Bucket Sort O(n):** Frequency buckets
3. **QuickSelect O(n) average:** Partition around kth element

**Time Complexity:** O(n log k) with heap, O(n) with bucket sort
**Space Complexity:** O(n)

**Interview Tips:**
- Bucket sort is O(n) when frequency range is bounded
- QuickSelect is O(n) average but O(n²) worst case`,
      codeExample: `// Top K Frequent Elements
import java.util.*;

public class Solution {
    // Approach 1: HashMap + Min Heap - O(n log k)
    public int[] topKFrequent(int[] nums, int k) {
        // Count frequencies
        Map<Integer, Integer> count = new HashMap<>();
        for (int num : nums) {
            count.put(num, count.getOrDefault(num, 0) + 1);
        }
        
        // Min heap by frequency (keep k largest)
        PriorityQueue<Integer> heap = new PriorityQueue<>(
            (a, b) -> count.get(a) - count.get(b)
        );
        
        for (int num : count.keySet()) {
            heap.offer(num);
            if (heap.size() > k) {
                heap.poll(); // Remove smallest frequency
            }
        }
        
        // Extract k elements
        int[] result = new int[k];
        for (int i = 0; i < k; i++) {
            result[i] = heap.poll();
        }
        return result;
    }
    
    // Approach 2: Bucket Sort - O(n)
    public int[] topKFrequentBucket(int[] nums, int k) {
        // Count frequencies
        Map<Integer, Integer> count = new HashMap<>();
        for (int num : nums) {
            count.put(num, count.getOrDefault(num, 0) + 1);
        }
        
        // Bucket by frequency (index = frequency)
        List<Integer>[] buckets = new List[nums.length + 1];
        for (int i = 0; i < buckets.length; i++) {
            buckets[i] = new ArrayList<>();
        }
        
        for (Map.Entry<Integer, Integer> entry : count.entrySet()) {
            buckets[entry.getValue()].add(entry.getKey());
        }
        
        // Collect top k from highest frequency buckets
        int[] result = new int[k];
        int index = 0;
        for (int i = buckets.length - 1; i >= 0 && index < k; i--) {
            for (int num : buckets[i]) {
                result[index++] = num;
                if (index == k) break;
            }
        }
        
        return result;
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        int[] result = sol.topKFrequent(new int[]{1,1,1,2,2,3}, 2);
        System.out.println(Arrays.toString(result)); // [1, 2]
    }
}`,
      keyPoints: [
        "HashMap for frequency counting",
        "Min-heap of size k keeps top k",
        "Bucket sort uses frequency as index",
        "Both HashMap + Heap is classic pattern"
      ]
    },
    {
      title: "31. Intersection of Two Arrays II (Easy)",
      content: `**Problem Statement:**
Given two integer arrays, return an array of their intersection. Each element should appear as many times as it shows in both arrays. Result can be in any order.

**Constraints:**
- 1 ≤ nums1.length, nums2.length ≤ 1000
- 0 ≤ nums1[i], nums2[i] ≤ 1000

**Sample Input/Output:**
\`\`\`
Input: nums1 = [1,2,2,1], nums2 = [2,2]
Output: [2,2]
\`\`\`

**Approach (Short):**
Count frequency of elements in smaller array. Iterate through larger array, add to result if count > 0, decrement count.

**Multiple Approaches:**
1. **HashMap O(m+n):** Count one array, iterate other
2. **Sorting O(m log m + n log n):** Sort both, two pointers

**Time Complexity:** O(m + n)
**Space Complexity:** O(min(m, n))

**Edge Cases:**
- No intersection
- One array is subset of other
- Arrays of very different sizes

**Interview Tips:**
- Ask: "Which array is smaller?" (count that one)
- Follow-up: "What if arrays are sorted?" → Use two pointers
- Follow-up: "What if nums2 stored on disk?" → Read nums2 in chunks`,
      codeExample: `// Intersection of Two Arrays II - O(m+n) time
import java.util.*;

public class Solution {
    // HashMap approach
    public int[] intersect(int[] nums1, int[] nums2) {
        // Count elements in smaller array
        if (nums1.length > nums2.length) {
            return intersect(nums2, nums1);
        }
        
        Map<Integer, Integer> count = new HashMap<>();
        for (int num : nums1) {
            count.put(num, count.getOrDefault(num, 0) + 1);
        }
        
        List<Integer> result = new ArrayList<>();
        for (int num : nums2) {
            if (count.getOrDefault(num, 0) > 0) {
                result.add(num);
                count.put(num, count.get(num) - 1);
            }
        }
        
        // Convert to array
        return result.stream().mapToInt(i -> i).toArray();
    }
    
    // Sorting + Two Pointers approach
    public int[] intersectSorted(int[] nums1, int[] nums2) {
        Arrays.sort(nums1);
        Arrays.sort(nums2);
        
        List<Integer> result = new ArrayList<>();
        int i = 0, j = 0;
        
        while (i < nums1.length && j < nums2.length) {
            if (nums1[i] < nums2[j]) {
                i++;
            } else if (nums1[i] > nums2[j]) {
                j++;
            } else {
                result.add(nums1[i]);
                i++;
                j++;
            }
        }
        
        return result.stream().mapToInt(x -> x).toArray();
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        int[] result = sol.intersect(new int[]{1,2,2,1}, new int[]{2,2});
        System.out.println(Arrays.toString(result)); // [2, 2]
    }
}`,
      keyPoints: [
        "Count smaller array for space efficiency",
        "Decrement count when adding to result",
        "Sorting approach uses O(1) extra space",
        "Follow-up questions are common"
      ]
    },
    {
      title: "## Sorting & Searching (32-35)",
      content: `Sorting and searching algorithms are fundamental. Know when to use each approach.`,
      keyPoints: [
        "Common sorts: Merge, Quick, Heap",
        "Binary search and its variations",
        "O(n log n) is optimal for comparison-based sorting",
        "Counting/Radix sort for specific cases"
      ]
    },
    {
      title: "32. Merge Sort Array (Medium)",
      content: `**Problem Statement:**
Implement merge sort to sort an integer array in ascending order.

**Constraints:**
- 0 ≤ nums.length ≤ 5 × 10⁴
- -5 × 10⁴ ≤ nums[i] ≤ 5 × 10⁴

**Sample Input/Output:**
\`\`\`
Input: nums = [5,2,3,1]
Output: [1,2,3,5]
\`\`\`

**Approach (Short):**
Divide array in half recursively until single elements, then merge sorted halves back together.

**Detailed Explanation:**
1. Base case: array of size 0 or 1 is sorted
2. Find middle, recursively sort left and right halves
3. Merge two sorted halves using two pointers

**Time Complexity:** O(n log n) - always
**Space Complexity:** O(n) for merge buffer

**Edge Cases:**
- Empty array
- Single element
- Already sorted
- Reverse sorted

**Interview Tips:**
- Stable sort (preserves order of equal elements)
- Good for linked lists (no random access needed)
- Predictable O(n log n) unlike QuickSort`,
      codeExample: `// Merge Sort - O(n log n) time, O(n) space
import java.util.Arrays;

public class Solution {
    public int[] sortArray(int[] nums) {
        if (nums.length <= 1) return nums;
        
        mergeSort(nums, 0, nums.length - 1);
        return nums;
    }
    
    private void mergeSort(int[] nums, int left, int right) {
        if (left >= right) return;
        
        int mid = left + (right - left) / 2;
        
        // Recursively sort halves
        mergeSort(nums, left, mid);
        mergeSort(nums, mid + 1, right);
        
        // Merge sorted halves
        merge(nums, left, mid, right);
    }
    
    private void merge(int[] nums, int left, int mid, int right) {
        // Create temp arrays
        int[] leftArr = Arrays.copyOfRange(nums, left, mid + 1);
        int[] rightArr = Arrays.copyOfRange(nums, mid + 1, right + 1);
        
        int i = 0, j = 0, k = left;
        
        // Merge back
        while (i < leftArr.length && j < rightArr.length) {
            if (leftArr[i] <= rightArr[j]) {
                nums[k++] = leftArr[i++];
            } else {
                nums[k++] = rightArr[j++];
            }
        }
        
        // Copy remaining elements
        while (i < leftArr.length) nums[k++] = leftArr[i++];
        while (j < rightArr.length) nums[k++] = rightArr[j++];
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        int[] nums = {5, 2, 3, 1};
        System.out.println(Arrays.toString(sol.sortArray(nums))); // [1,2,3,5]
    }
}`,
      keyPoints: [
        "Divide and conquer paradigm",
        "Always O(n log n) - no worst case",
        "Stable sort maintains relative order",
        "Extra space for merging"
      ]
    },
    {
      title: "33. Quick Sort (Medium)",
      content: `**Problem Statement:**
Implement quick sort to sort an integer array in ascending order.

**Approach (Short):**
Choose a pivot, partition array so elements smaller are on left, larger on right. Recursively sort partitions.

**Detailed Explanation:**
1. Choose pivot (commonly last element or random)
2. Partition: rearrange so all < pivot are left, all > pivot are right
3. Recursively sort left and right partitions
4. Array is sorted when all partitions have size 1

**Time Complexity:** O(n log n) average, O(n²) worst case
**Space Complexity:** O(log n) for recursion stack

**Edge Cases:**
- Already sorted (worst case for naive pivot selection)
- All same elements
- Reverse sorted

**Interview Tips:**
- In-place sort (O(1) extra space, not counting recursion)
- Unstable sort
- Random pivot avoids worst case`,
      codeExample: `// Quick Sort - O(n log n) average time, O(log n) space
import java.util.Arrays;
import java.util.Random;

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
        
        // Partition
        int partitionIdx = partition(nums, left, right);
        
        // Recursively sort partitions
        quickSort(nums, left, partitionIdx - 1);
        quickSort(nums, partitionIdx + 1, right);
    }
    
    private int partition(int[] nums, int left, int right) {
        int pivot = nums[right];
        int i = left; // Position for smaller elements
        
        for (int j = left; j < right; j++) {
            if (nums[j] < pivot) {
                swap(nums, i, j);
                i++;
            }
        }
        
        // Place pivot in correct position
        swap(nums, i, right);
        return i;
    }
    
    private void swap(int[] nums, int i, int j) {
        int temp = nums[i];
        nums[i] = nums[j];
        nums[j] = temp;
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        int[] nums = {5, 2, 3, 1};
        System.out.println(Arrays.toString(sol.sortArray(nums))); // [1,2,3,5]
    }
}`,
      keyPoints: [
        "In-place partitioning around pivot",
        "Random pivot prevents worst case",
        "Partition index divides array",
        "Average O(n log n), worst O(n²)"
      ]
    },
    {
      title: "34. Search in Rotated Sorted Array (Medium)",
      content: `**Problem Statement:**
Given a sorted array rotated at unknown pivot and a target, return target's index or -1. Array values are unique. Must be O(log n).

**Constraints:**
- 1 ≤ nums.length ≤ 5000
- All values are unique
- Array was sorted ascending, then rotated

**Sample Input/Output:**
\`\`\`
Input: nums = [4,5,6,7,0,1,2], target = 0
Output: 4
\`\`\`

**Approach (Short):**
Modified binary search. Determine which half is sorted, then check if target is in that half.

**Detailed Explanation:**
1. Find mid, determine which half is sorted
2. If left half sorted (nums[left] <= nums[mid]):
   - If target in [left, mid), search left
   - Else search right
3. If right half sorted:
   - If target in (mid, right], search right
   - Else search left

**Time Complexity:** O(log n)
**Space Complexity:** O(1)

**Edge Cases:**
- Not rotated (fully sorted)
- Rotated at first or last element
- Single element
- Target at rotation point

**Interview Tips:**
- At least one half is always sorted
- Use <= for left comparison to handle edge cases`,
      codeExample: `// Search in Rotated Sorted Array - O(log n)

public class Solution {
    public int search(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        
        while (left <= right) {
            int mid = left + (right - left) / 2;
            
            if (nums[mid] == target) {
                return mid;
            }
            
            // Left half is sorted
            if (nums[left] <= nums[mid]) {
                // Target in left sorted half?
                if (nums[left] <= target && target < nums[mid]) {
                    right = mid - 1;
                } else {
                    left = mid + 1;
                }
            }
            // Right half is sorted
            else {
                // Target in right sorted half?
                if (nums[mid] < target && target <= nums[right]) {
                    left = mid + 1;
                } else {
                    right = mid - 1;
                }
            }
        }
        
        return -1;
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        System.out.println(sol.search(new int[]{4,5,6,7,0,1,2}, 0)); // 4
        System.out.println(sol.search(new int[]{4,5,6,7,0,1,2}, 3)); // -1
        System.out.println(sol.search(new int[]{1}, 0)); // -1
    }
}`,
      keyPoints: [
        "One half is always sorted",
        "Determine which half, check if target there",
        "Use <= for left boundary comparison",
        "Classic binary search variation"
      ]
    },
    {
      title: "35. Find First and Last Position (Medium)",
      content: `**Problem Statement:**
Given a sorted array of integers, find the starting and ending position of a given target. Return [-1,-1] if not found. Must be O(log n).

**Constraints:**
- 0 ≤ nums.length ≤ 10⁵
- Array sorted in non-decreasing order
- -10⁹ ≤ nums[i] ≤ 10⁹

**Sample Input/Output:**
\`\`\`
Input: nums = [5,7,7,8,8,10], target = 8
Output: [3,4]
\`\`\`

**Approach (Short):**
Two binary searches: one to find leftmost occurrence (first), one to find rightmost occurrence (last).

**Detailed Explanation:**
1. Binary search for first position:
   - When nums[mid] == target, continue searching left
   - Record mid as potential answer
2. Binary search for last position:
   - When nums[mid] == target, continue searching right
   - Record mid as potential answer

**Time Complexity:** O(log n) - two binary searches
**Space Complexity:** O(1)

**Edge Cases:**
- Target not in array
- Single occurrence of target
- All elements are target
- Empty array

**Interview Tips:**
- Don't return early when finding target
- Keep searching to find boundaries`,
      codeExample: `// Find First and Last Position - O(log n)

public class Solution {
    public int[] searchRange(int[] nums, int target) {
        int[] result = {-1, -1};
        
        if (nums.length == 0) return result;
        
        // Find first occurrence
        result[0] = findFirst(nums, target);
        
        // Find last occurrence
        result[1] = findLast(nums, target);
        
        return result;
    }
    
    private int findFirst(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        int result = -1;
        
        while (left <= right) {
            int mid = left + (right - left) / 2;
            
            if (nums[mid] == target) {
                result = mid;         // Record potential answer
                right = mid - 1;      // Keep searching left
            } else if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        
        return result;
    }
    
    private int findLast(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        int result = -1;
        
        while (left <= right) {
            int mid = left + (right - left) / 2;
            
            if (nums[mid] == target) {
                result = mid;         // Record potential answer
                left = mid + 1;       // Keep searching right
            } else if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        
        return result;
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        int[] result = sol.searchRange(new int[]{5,7,7,8,8,10}, 8);
        System.out.println("[" + result[0] + "," + result[1] + "]"); // [3,4]
    }
}`,
      keyPoints: [
        "Two separate binary searches",
        "For first: when found, search left",
        "For last: when found, search right",
        "Record answer before narrowing search"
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
You are climbing a staircase with n steps. Each time you can climb 1 or 2 steps. How many distinct ways can you climb to the top?

**Constraints:**
- 1 ≤ n ≤ 45

**Sample Input/Output:**
\`\`\`
Input: n = 3
Output: 3
Explanation: 1+1+1, 1+2, 2+1
\`\`\`

**Approach (Short):**
Fibonacci pattern: ways(n) = ways(n-1) + ways(n-2). Can reach step n from step n-1 or n-2.

**Detailed Explanation:**
- To reach step n: either come from step n-1 (1 step) or step n-2 (2 steps)
- ways(n) = ways(n-1) + ways(n-2)
- Base cases: ways(1) = 1, ways(2) = 2

**Multiple Approaches:**
1. **Recursion O(2ⁿ):** Exponential, too slow
2. **Memoization O(n):** Top-down with cache
3. **DP Array O(n):** Bottom-up
4. **O(1) Space (Recommended):** Only need last two values

**Time Complexity:** O(n)
**Space Complexity:** O(1)

**Edge Cases:**
- n = 1 → 1 way
- n = 2 → 2 ways

**Interview Tips:**
- Recognize Fibonacci pattern
- Start with recursion, optimize to DP`,
      codeExample: `// Climbing Stairs - O(n) time, O(1) space

public class Solution {
    // Optimal: O(1) space
    public int climbStairs(int n) {
        if (n <= 2) return n;
        
        int prev2 = 1; // ways to reach step 1
        int prev1 = 2; // ways to reach step 2
        
        for (int i = 3; i <= n; i++) {
            int current = prev1 + prev2;
            prev2 = prev1;
            prev1 = current;
        }
        
        return prev1;
    }
    
    // DP Array approach
    public int climbStairsDP(int n) {
        if (n <= 2) return n;
        
        int[] dp = new int[n + 1];
        dp[1] = 1;
        dp[2] = 2;
        
        for (int i = 3; i <= n; i++) {
            dp[i] = dp[i - 1] + dp[i - 2];
        }
        
        return dp[n];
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
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        System.out.println(sol.climbStairs(3)); // 3
        System.out.println(sol.climbStairs(5)); // 8
    }
}`,
      keyPoints: [
        "Fibonacci pattern: f(n) = f(n-1) + f(n-2)",
        "Only need last two values for O(1) space",
        "Classic introduction to DP",
        "Base cases: f(1)=1, f(2)=2"
      ]
    },
    {
      title: "37. House Robber (Medium)",
      content: `**Problem Statement:**
You are a robber planning to rob houses along a street. Each house has money. You cannot rob two adjacent houses (alarm triggers). Find maximum money you can rob.

**Constraints:**
- 1 ≤ nums.length ≤ 100
- 0 ≤ nums[i] ≤ 400

**Sample Input/Output:**
\`\`\`
Input: nums = [2,7,9,3,1]
Output: 12
Explanation: Rob houses 1, 3, 5 → 2 + 9 + 1 = 12
\`\`\`

**Approach (Short):**
For each house, choose max of (rob this + max from i-2) or (skip this, use max from i-1).

**Detailed Explanation:**
- State: dp[i] = max money robbing first i houses
- Transition: dp[i] = max(dp[i-1], dp[i-2] + nums[i])
- Either skip current (take dp[i-1]) or rob current (nums[i] + dp[i-2])

**Time Complexity:** O(n)
**Space Complexity:** O(1)

**Edge Cases:**
- Single house
- Two houses
- All zeros

**Interview Tips:**
- Follow-up: "Houses in circle" → Split into two subproblems
- Start by defining state clearly`,
      codeExample: `// House Robber - O(n) time, O(1) space

public class Solution {
    // Optimal: O(1) space
    public int rob(int[] nums) {
        if (nums.length == 1) return nums[0];
        
        int prev2 = nums[0];           // max robbing first house only
        int prev1 = Math.max(nums[0], nums[1]); // max robbing first two
        
        for (int i = 2; i < nums.length; i++) {
            int current = Math.max(prev1, prev2 + nums[i]);
            prev2 = prev1;
            prev1 = current;
        }
        
        return prev1;
    }
    
    // DP Array approach
    public int robDP(int[] nums) {
        if (nums.length == 1) return nums[0];
        
        int[] dp = new int[nums.length];
        dp[0] = nums[0];
        dp[1] = Math.max(nums[0], nums[1]);
        
        for (int i = 2; i < nums.length; i++) {
            dp[i] = Math.max(dp[i - 1], dp[i - 2] + nums[i]);
        }
        
        return dp[nums.length - 1];
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        System.out.println(sol.rob(new int[]{2,7,9,3,1})); // 12
        System.out.println(sol.rob(new int[]{1,2,3,1}));   // 4
    }
}`,
      keyPoints: [
        "dp[i] = max(dp[i-1], dp[i-2] + nums[i])",
        "Either skip current or rob current",
        "Only need last two values",
        "Classic DP problem"
      ]
    },
    {
      title: "38. Fibonacci Number (Easy)",
      content: `**Problem Statement:**
Calculate F(n), where F(0) = 0, F(1) = 1, F(n) = F(n-1) + F(n-2) for n > 1.

**Constraints:**
- 0 ≤ n ≤ 30

**Sample Input/Output:**
\`\`\`
Input: n = 4
Output: 3 (0, 1, 1, 2, 3)
\`\`\`

**Approach (Short):**
Iterative computation keeping only last two values. Add them to get next.

**Multiple Approaches:**
1. **Recursion O(2ⁿ):** Exponential - never use in interviews
2. **Memoization O(n):** Cache results
3. **Iterative O(n), O(1) space (Recommended)**
4. **Matrix Exponentiation O(log n):** Advanced

**Time Complexity:** O(n)
**Space Complexity:** O(1)

**Edge Cases:**
- n = 0 → 0
- n = 1 → 1

**Interview Tips:**
- Know all approaches and trade-offs
- Recursive without memo is always wrong answer`,
      codeExample: `// Fibonacci Number - O(n) time, O(1) space

public class Solution {
    // Optimal iterative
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
    
    // NEVER USE: Exponential recursion
    public int fibBad(int n) {
        if (n <= 1) return n;
        return fibBad(n - 1) + fibBad(n - 2);  // O(2^n) - TOO SLOW!
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        System.out.println(sol.fib(4));  // 3
        System.out.println(sol.fib(10)); // 55
    }
}`,
      keyPoints: [
        "F(n) = F(n-1) + F(n-2)",
        "Only need last two values",
        "Never use plain recursion",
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
Given a non-empty array where every element appears twice except for one, find that single one. Must have O(n) time and O(1) space.

**Constraints:**
- 1 ≤ nums.length ≤ 3 × 10⁴
- Each element appears twice except one

**Sample Input/Output:**
\`\`\`
Input: nums = [4,1,2,1,2]
Output: 4
\`\`\`

**Approach (Short):**
XOR all elements. Pairs cancel out (a^a=0), leaving the single number.

**Detailed Explanation:**
- XOR properties: a^a = 0, a^0 = a
- XOR is commutative and associative
- (a^b^a) = (a^a)^b = 0^b = b
- All pairs cancel, only single remains

**Time Complexity:** O(n)
**Space Complexity:** O(1)

**Edge Cases:**
- Single element array
- Single number at beginning/end

**Interview Tips:**
- XOR is the magic trick here
- Know XOR properties cold`,
      codeExample: `// Single Number - O(n) time, O(1) space

public class Solution {
    public int singleNumber(int[] nums) {
        int result = 0;
        
        // XOR all numbers
        // Pairs cancel: a ^ a = 0
        // Single remains: a ^ 0 = a
        for (int num : nums) {
            result ^= num;
        }
        
        return result;
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        System.out.println(sol.singleNumber(new int[]{4,1,2,1,2})); // 4
        System.out.println(sol.singleNumber(new int[]{2,2,1}));     // 1
    }
}`,
      keyPoints: [
        "XOR: a^a=0, a^0=a",
        "Pairs cancel out",
        "Order doesn't matter (commutative)",
        "Classic bit manipulation problem"
      ]
    },
    {
      title: "40. Reverse Integer (Medium)",
      content: `**Problem Statement:**
Given a 32-bit signed integer, return it with digits reversed. Return 0 if the result overflows.

**Constraints:**
- -2³¹ ≤ x ≤ 2³¹ - 1

**Sample Input/Output:**
\`\`\`
Input: x = 123
Output: 321

Input: x = -123
Output: -321
\`\`\`

**Approach (Short):**
Extract digits using modulo 10, build reversed number. Check for overflow before multiplying by 10.

**Detailed Explanation:**
1. Get last digit: digit = x % 10
2. Remove last digit: x = x / 10
3. Build result: result = result * 10 + digit
4. Check overflow before step 3

**Overflow Check:**
- If result > Integer.MAX_VALUE/10, will overflow
- If result == Integer.MAX_VALUE/10 and digit > 7, will overflow
- Similar for negative

**Time Complexity:** O(log x) - number of digits
**Space Complexity:** O(1)

**Edge Cases:**
- Negative numbers
- Numbers ending in 0
- Integer.MIN_VALUE (special case)
- Overflow cases

**Interview Tips:**
- Handle overflow carefully
- Integer.MIN_VALUE has no positive equivalent`,
      codeExample: `// Reverse Integer - O(log n) time, O(1) space

public class Solution {
    public int reverse(int x) {
        int result = 0;
        
        while (x != 0) {
            // Get last digit
            int digit = x % 10;
            x /= 10;
            
            // Check overflow BEFORE multiplying
            // Integer.MAX_VALUE = 2147483647
            // Integer.MIN_VALUE = -2147483648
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
    
    // Alternative using long (less elegant but simpler)
    public int reverseSimple(int x) {
        long result = 0;
        
        while (x != 0) {
            result = result * 10 + x % 10;
            x /= 10;
        }
        
        // Check if result fits in int
        if (result > Integer.MAX_VALUE || result < Integer.MIN_VALUE) {
            return 0;
        }
        
        return (int) result;
    }
    
    public static void main(String[] args) {
        Solution sol = new Solution();
        System.out.println(sol.reverse(123));        // 321
        System.out.println(sol.reverse(-123));       // -321
        System.out.println(sol.reverse(1534236469)); // 0 (overflow)
    }
}`,
      keyPoints: [
        "Extract digits with % 10",
        "Build result with * 10 + digit",
        "Check overflow BEFORE operation",
        "Modulo preserves sign in Java"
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
