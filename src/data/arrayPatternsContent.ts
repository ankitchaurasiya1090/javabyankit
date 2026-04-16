import { ContentSection } from "./courseContent";

export const arrayPatternsSections: ContentSection[] = [
  {
    title: "🔥 Master Array Patterns – Introduction",
    content: `**Why Learn Array Patterns?**

Most array problems in coding interviews follow a small set of repeatable patterns. Once you recognize the pattern, the solution becomes almost mechanical.

**The 10 Core Array Patterns:**
1. **Two Pointer** – Shrink search space from both ends
2. **Sliding Window** – Track a moving subarray/window
3. **Prefix Sum** – Precompute cumulative sums for range queries
4. **Kadane's Algorithm** – Maximum subarray sum
5. **Dutch National Flag** – 3-way partitioning
6. **Merge Intervals** – Overlapping interval problems
7. **Cyclic Sort** – Place elements at correct indices
8. **Binary Search on Arrays** – Search in sorted/rotated arrays
9. **Monotonic Stack** – Next Greater/Smaller Element
10. **Hashing for Arrays** – Frequency counting & lookups

**How to Use This Guide:**
- Each pattern has: Explanation → Template Code → 3+ Example Problems → Tips
- Practice in order — patterns build on each other
- After mastering these, you'll solve 80%+ of array interview questions`,
    keyPoints: [
      "10 patterns cover 80%+ of array interview questions",
      "Each pattern has a reusable code template",
      "Practice pattern recognition before jumping to code",
      "Most Medium/Hard array problems are pattern combinations"
    ]
  },
  {
    title: "Pattern 1: Two Pointer",
    content: `**What is the Two Pointer Pattern?**
Use two pointers (usually left and right) to traverse the array from both ends or at different speeds. This eliminates the need for nested loops, reducing O(n²) to O(n).

**When to Use:**
- Sorted arrays with target sum
- Removing duplicates in-place
- Reversing arrays/strings
- Partitioning problems
- Palindrome checks

**Types of Two Pointer:**
1. **Opposite Direction** – left starts at 0, right at end → move inward
2. **Same Direction (Fast/Slow)** – both start at 0, move at different speeds

**Time Complexity:** O(n) | **Space:** O(1)

**Real-World Uses:**
- Database query optimization (merge joins)
- Network packet matching
- Text diffing algorithms`,
    codeExample: `// ===== PATTERN TEMPLATE: Two Pointer =====

// Type 1: Opposite Direction
public static int[] twoSum(int[] sorted, int target) {
    int left = 0, right = sorted.length - 1;
    while (left < right) {
        int sum = sorted[left] + sorted[right];
        if (sum == target) return new int[]{left, right};
        else if (sum < target) left++;
        else right--;
    }
    return new int[]{-1, -1};
}

// Type 2: Fast/Slow (Remove Duplicates)
public static int removeDuplicates(int[] nums) {
    if (nums.length == 0) return 0;
    int slow = 0;
    for (int fast = 1; fast < nums.length; fast++) {
        if (nums[fast] != nums[slow]) {
            slow++;
            nums[slow] = nums[fast];
        }
    }
    return slow + 1;
}

// ===== PROBLEM 1: Container With Most Water =====
// Given heights[], find two lines that form container with most water
public static int maxArea(int[] height) {
    int left = 0, right = height.length - 1;
    int maxWater = 0;
    while (left < right) {
        int water = Math.min(height[left], height[right]) * (right - left);
        maxWater = Math.max(maxWater, water);
        if (height[left] < height[right]) left++;
        else right--;
    }
    return maxWater;
}
// Input: [1,8,6,2,5,4,8,3,7] → Output: 49

// ===== PROBLEM 2: 3Sum =====
// Find all unique triplets that sum to zero
public static List<List<Integer>> threeSum(int[] nums) {
    Arrays.sort(nums);
    List<List<Integer>> result = new ArrayList<>();
    for (int i = 0; i < nums.length - 2; i++) {
        if (i > 0 && nums[i] == nums[i-1]) continue; // skip duplicates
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
// Input: [-1,0,1,2,-1,-4] → Output: [[-1,-1,2],[-1,0,1]]

// ===== PROBLEM 3: Trapping Rain Water =====
public static int trap(int[] height) {
    int left = 0, right = height.length - 1;
    int leftMax = 0, rightMax = 0, water = 0;
    while (left < right) {
        if (height[left] <= height[right]) {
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
// Input: [0,1,0,2,1,0,1,3,2,1,2,1] → Output: 6`,
    keyPoints: [
      "Always check: Is the array sorted? → Two Pointer likely applies",
      "Opposite pointers for pair problems, fast/slow for in-place ops",
      "3Sum = fix one + Two Pointer on rest → O(n²) from O(n³)",
      "Trapping Rain Water is the classic 'hard' Two Pointer problem"
    ]
  },
  {
    title: "Pattern 2: Sliding Window",
    content: `**What is the Sliding Window Pattern?**
Maintain a window (subarray) that slides across the array. Expand the right end to include new elements, shrink the left end to maintain constraints. Converts O(n²) brute force to O(n).

**When to Use:**
- "Find subarray/substring with property X"
- Maximum/minimum sum of subarray of size K
- Longest/shortest subarray with a condition
- String pattern matching

**Two Types:**
1. **Fixed Size Window** – Window size K is given
2. **Variable Size Window** – Window grows/shrinks based on condition

**Time Complexity:** O(n) | **Space:** O(1) to O(k)

**Key Insight:** Instead of recalculating the entire window, just add the new element and remove the old one.`,
    codeExample: `// ===== FIXED WINDOW: Max Sum Subarray of Size K =====
public static int maxSumSubarray(int[] arr, int k) {
    int windowSum = 0, maxSum = 0;
    // Build first window
    for (int i = 0; i < k; i++) windowSum += arr[i];
    maxSum = windowSum;
    // Slide the window
    for (int i = k; i < arr.length; i++) {
        windowSum += arr[i] - arr[i - k]; // add new, remove old
        maxSum = Math.max(maxSum, windowSum);
    }
    return maxSum;
}
// Input: [2,1,5,1,3,2], k=3 → Output: 9 (subarray [5,1,3])

// ===== VARIABLE WINDOW: Longest Substring Without Repeating =====
public static int lengthOfLongestSubstring(String s) {
    Set<Character> set = new HashSet<>();
    int left = 0, maxLen = 0;
    for (int right = 0; right < s.length(); right++) {
        while (set.contains(s.charAt(right))) {
            set.remove(s.charAt(left));
            left++;
        }
        set.add(s.charAt(right));
        maxLen = Math.max(maxLen, right - left + 1);
    }
    return maxLen;
}
// Input: "abcabcbb" → Output: 3 ("abc")

// ===== VARIABLE WINDOW: Minimum Size Subarray Sum =====
public static int minSubArrayLen(int target, int[] nums) {
    int left = 0, sum = 0, minLen = Integer.MAX_VALUE;
    for (int right = 0; right < nums.length; right++) {
        sum += nums[right];
        while (sum >= target) {
            minLen = Math.min(minLen, right - left + 1);
            sum -= nums[left];
            left++;
        }
    }
    return minLen == Integer.MAX_VALUE ? 0 : minLen;
}
// Input: target=7, nums=[2,3,1,2,4,3] → Output: 2 ([4,3])

// ===== VARIABLE WINDOW: Max Consecutive Ones III =====
// Flip at most k zeros to get longest consecutive 1s
public static int longestOnes(int[] nums, int k) {
    int left = 0, zeros = 0, maxLen = 0;
    for (int right = 0; right < nums.length; right++) {
        if (nums[right] == 0) zeros++;
        while (zeros > k) {
            if (nums[left] == 0) zeros--;
            left++;
        }
        maxLen = Math.max(maxLen, right - left + 1);
    }
    return maxLen;
}
// Input: [1,1,1,0,0,0,1,1,1,1,0], k=2 → Output: 6`,
    keyPoints: [
      "Fixed window: size given → just slide. Variable: condition given → expand/shrink",
      "Template: expand right, shrink left while condition violated",
      "Sliding Window + HashMap = powerful combo for string problems",
      "Always track: window start, window end, and the condition"
    ]
  },
  {
    title: "Pattern 3: Prefix Sum",
    content: `**What is the Prefix Sum Pattern?**
Precompute a cumulative sum array where prefix[i] = sum of elements from index 0 to i. This allows O(1) range sum queries after O(n) preprocessing.

**When to Use:**
- Range sum queries
- Subarray sum equals K
- Equilibrium index
- Product of array except self

**Formula:**
- prefix[0] = arr[0]
- prefix[i] = prefix[i-1] + arr[i]
- Sum(i..j) = prefix[j] - prefix[i-1]

**Time:** O(n) build + O(1) per query | **Space:** O(n)`,
    codeExample: `// ===== BUILD PREFIX SUM =====
public static int[] buildPrefix(int[] arr) {
    int[] prefix = new int[arr.length];
    prefix[0] = arr[0];
    for (int i = 1; i < arr.length; i++) {
        prefix[i] = prefix[i - 1] + arr[i];
    }
    return prefix;
}
// Range sum [i..j] = prefix[j] - (i > 0 ? prefix[i-1] : 0)

// ===== PROBLEM 1: Subarray Sum Equals K =====
// Count subarrays with sum = k using prefix sum + HashMap
public static int subarraySum(int[] nums, int k) {
    Map<Integer, Integer> prefixCount = new HashMap<>();
    prefixCount.put(0, 1); // empty subarray
    int sum = 0, count = 0;
    for (int num : nums) {
        sum += num;
        // If (sum - k) exists in map, those subarrays sum to k
        count += prefixCount.getOrDefault(sum - k, 0);
        prefixCount.merge(sum, 1, Integer::sum);
    }
    return count;
}
// Input: [1,1,1], k=2 → Output: 2 ([1,1] at idx 0-1 and 1-2)

// ===== PROBLEM 2: Product of Array Except Self =====
public static int[] productExceptSelf(int[] nums) {
    int n = nums.length;
    int[] result = new int[n];
    // Left prefix products
    result[0] = 1;
    for (int i = 1; i < n; i++) {
        result[i] = result[i - 1] * nums[i - 1];
    }
    // Right prefix products (in-place)
    int rightProduct = 1;
    for (int i = n - 1; i >= 0; i--) {
        result[i] *= rightProduct;
        rightProduct *= nums[i];
    }
    return result;
}
// Input: [1,2,3,4] → Output: [24,12,8,6]

// ===== PROBLEM 3: Contiguous Array (Equal 0s and 1s) =====
public static int findMaxLength(int[] nums) {
    Map<Integer, Integer> map = new HashMap<>();
    map.put(0, -1);
    int maxLen = 0, count = 0;
    for (int i = 0; i < nums.length; i++) {
        count += (nums[i] == 1) ? 1 : -1;
        if (map.containsKey(count)) {
            maxLen = Math.max(maxLen, i - map.get(count));
        } else {
            map.put(count, i);
        }
    }
    return maxLen;
}
// Input: [0,1,0,1,0,1,1] → Output: 6`,
    keyPoints: [
      "Prefix Sum + HashMap = Count subarrays with sum K in O(n)",
      "Product Except Self uses left and right prefix products",
      "Convert 0→-1 trick for equal 0s and 1s problems",
      "Prefix sum works for 2D arrays too (used in matrix problems)"
    ]
  },
  {
    title: "Pattern 4: Kadane's Algorithm",
    content: `**What is Kadane's Algorithm?**
Find the maximum sum contiguous subarray in O(n). The key insight: at each position, either extend the current subarray or start a new one.

**When to Use:**
- Maximum subarray sum
- Maximum product subarray
- Maximum circular subarray sum
- Stock buy/sell problems

**Core Idea:**
\`currentMax = max(nums[i], currentMax + nums[i])\`
If adding the current element makes the sum worse than starting fresh, start fresh.

**Time:** O(n) | **Space:** O(1)`,
    codeExample: `// ===== KADANE'S TEMPLATE =====
public static int maxSubArray(int[] nums) {
    int currentMax = nums[0];
    int globalMax = nums[0];
    for (int i = 1; i < nums.length; i++) {
        currentMax = Math.max(nums[i], currentMax + nums[i]);
        globalMax = Math.max(globalMax, currentMax);
    }
    return globalMax;
}
// Input: [-2,1,-3,4,-1,2,1,-5,4] → Output: 6 ([4,-1,2,1])

// ===== VARIANT: Maximum Product Subarray =====
public static int maxProduct(int[] nums) {
    int maxProd = nums[0], minProd = nums[0], result = nums[0];
    for (int i = 1; i < nums.length; i++) {
        if (nums[i] < 0) { // Negative flips max and min
            int temp = maxProd;
            maxProd = minProd;
            minProd = temp;
        }
        maxProd = Math.max(nums[i], maxProd * nums[i]);
        minProd = Math.min(nums[i], minProd * nums[i]);
        result = Math.max(result, maxProd);
    }
    return result;
}
// Input: [2,3,-2,4] → Output: 6 ([2,3])

// ===== VARIANT: Maximum Circular Subarray Sum =====
public static int maxSubarraySumCircular(int[] nums) {
    int totalSum = 0;
    int maxSum = nums[0], curMax = 0;
    int minSum = nums[0], curMin = 0;
    for (int num : nums) {
        curMax = Math.max(num, curMax + num);
        maxSum = Math.max(maxSum, curMax);
        curMin = Math.min(num, curMin + num);
        minSum = Math.min(minSum, curMin);
        totalSum += num;
    }
    // If all elements are negative, maxSum is the answer
    return maxSum < 0 ? maxSum : Math.max(maxSum, totalSum - minSum);
}
// Input: [5,-3,5] → Output: 10 (circular: [5,5])

// ===== VARIANT: Best Time to Buy and Sell Stock =====
public static int maxProfit(int[] prices) {
    int minPrice = Integer.MAX_VALUE, maxProfit = 0;
    for (int price : prices) {
        minPrice = Math.min(minPrice, price);
        maxProfit = Math.max(maxProfit, price - minPrice);
    }
    return maxProfit;
}
// Input: [7,1,5,3,6,4] → Output: 5 (buy@1, sell@6)`,
    keyPoints: [
      "Kadane's core: extend or restart at each element",
      "For product: track both max AND min (negatives flip them)",
      "Circular variant: max(normal Kadane, totalSum - minSubarray)",
      "Stock problem is Kadane's in disguise — track min price so far"
    ]
  },
  {
    title: "Pattern 5: Dutch National Flag",
    content: `**What is the Dutch National Flag Pattern?**
Partition an array into three groups using three pointers (low, mid, high). Named after the Dutch flag's three color stripes.

**When to Use:**
- Sort an array with only 3 distinct values (Sort Colors)
- 3-way partitioning for quicksort
- Move all zeros to end
- Segregate negative, zero, positive numbers

**How It Works:**
- \`low\`: boundary for group 1 (left)
- \`mid\`: current element being examined
- \`high\`: boundary for group 3 (right)
- Elements between low and mid are group 2

**Time:** O(n) single pass | **Space:** O(1)`,
    codeExample: `// ===== DUTCH NATIONAL FLAG: Sort Colors =====
// Sort array with only 0s, 1s, 2s in single pass
public static void sortColors(int[] nums) {
    int low = 0, mid = 0, high = nums.length - 1;
    while (mid <= high) {
        if (nums[mid] == 0) {
            swap(nums, low, mid);
            low++;
            mid++;
        } else if (nums[mid] == 1) {
            mid++;
        } else { // nums[mid] == 2
            swap(nums, mid, high);
            high--;
            // Don't increment mid — swapped element needs checking
        }
    }
}

private static void swap(int[] arr, int i, int j) {
    int temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
}
// Input: [2,0,2,1,1,0] → Output: [0,0,1,1,2,2]

// ===== VARIANT: Move Zeros to End =====
public static void moveZeroes(int[] nums) {
    int insertPos = 0;
    for (int num : nums) {
        if (num != 0) nums[insertPos++] = num;
    }
    while (insertPos < nums.length) nums[insertPos++] = 0;
}
// Input: [0,1,0,3,12] → Output: [1,3,12,0,0]

// ===== VARIANT: Segregate Negatives and Positives =====
public static void segregate(int[] arr) {
    int low = 0, high = arr.length - 1;
    while (low < high) {
        if (arr[low] < 0) low++;
        else if (arr[high] >= 0) high--;
        else swap(arr, low, high);
    }
}
// Input: [-1,2,-3,4,5,-6] → Output: [-1,-6,-3,4,5,2]`,
    keyPoints: [
      "Key trick: don't increment mid when swapping with high (unknown element)",
      "Single pass O(n) — much better than sorting O(n log n)",
      "Move Zeros is a simplified 2-partition version",
      "Useful as quicksort partition for arrays with many duplicates"
    ]
  },
  {
    title: "Pattern 6: Merge Intervals",
    content: `**What is the Merge Intervals Pattern?**
Sort intervals by start time, then merge overlapping ones. Core pattern for scheduling, calendar, and range-based problems.

**When to Use:**
- Merge overlapping intervals
- Insert new interval
- Meeting rooms (can attend all / min rooms needed)
- Interval intersection

**Steps:**
1. Sort by start time
2. Compare current interval's start with previous interval's end
3. If overlapping → merge (extend end). If not → add new interval.

**Time:** O(n log n) for sort | **Space:** O(n)`,
    codeExample: `// ===== MERGE INTERVALS =====
public static int[][] merge(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> a[0] - b[0]);
    List<int[]> merged = new ArrayList<>();
    merged.add(intervals[0]);
    for (int i = 1; i < intervals.length; i++) {
        int[] last = merged.get(merged.size() - 1);
        if (intervals[i][0] <= last[1]) {
            last[1] = Math.max(last[1], intervals[i][1]); // merge
        } else {
            merged.add(intervals[i]); // no overlap
        }
    }
    return merged.toArray(new int[0][]);
}
// Input: [[1,3],[2,6],[8,10],[15,18]]
// Output: [[1,6],[8,10],[15,18]]

// ===== INSERT INTERVAL =====
public static int[][] insert(int[][] intervals, int[] newInterval) {
    List<int[]> result = new ArrayList<>();
    int i = 0;
    // Add all intervals before newInterval
    while (i < intervals.length && intervals[i][1] < newInterval[0]) {
        result.add(intervals[i++]);
    }
    // Merge overlapping intervals with newInterval
    while (i < intervals.length && intervals[i][0] <= newInterval[1]) {
        newInterval[0] = Math.min(newInterval[0], intervals[i][0]);
        newInterval[1] = Math.max(newInterval[1], intervals[i][1]);
        i++;
    }
    result.add(newInterval);
    // Add remaining intervals
    while (i < intervals.length) result.add(intervals[i++]);
    return result.toArray(new int[0][]);
}

// ===== MEETING ROOMS II: Min Rooms Needed =====
public static int minMeetingRooms(int[][] intervals) {
    int[] starts = new int[intervals.length];
    int[] ends = new int[intervals.length];
    for (int i = 0; i < intervals.length; i++) {
        starts[i] = intervals[i][0];
        ends[i] = intervals[i][1];
    }
    Arrays.sort(starts);
    Arrays.sort(ends);
    int rooms = 0, endIdx = 0;
    for (int start : starts) {
        if (start < ends[endIdx]) rooms++;
        else endIdx++;
    }
    return rooms;
}
// Input: [[0,30],[5,10],[15,20]] → Output: 2`,
    keyPoints: [
      "Always sort by start time first",
      "Overlap condition: current.start <= prev.end",
      "Meeting Rooms II uses the sweep line technique",
      "Insert interval: 3-phase approach (before, merge, after)"
    ]
  },
  {
    title: "Pattern 7: Cyclic Sort",
    content: `**What is Cyclic Sort?**
When array contains numbers in range [1, n] or [0, n], place each number at its correct index. This reveals missing/duplicate numbers without extra space.

**When to Use:**
- Find missing number
- Find all missing numbers
- Find duplicate number
- First missing positive

**Core Idea:**
For value v, it should be at index v-1 (for 1-indexed). Keep swapping until each element is in its place.

**Time:** O(n) | **Space:** O(1)`,
    codeExample: `// ===== CYCLIC SORT TEMPLATE =====
public static void cyclicSort(int[] nums) {
    int i = 0;
    while (i < nums.length) {
        int correctIdx = nums[i] - 1; // where this element should be
        if (nums[i] != nums[correctIdx]) {
            swap(nums, i, correctIdx);
        } else {
            i++;
        }
    }
}

// ===== Find Missing Number (range 0..n) =====
public static int missingNumber(int[] nums) {
    int i = 0, n = nums.length;
    while (i < n) {
        if (nums[i] < n && nums[i] != i) {
            swap(nums, i, nums[i]);
        } else {
            i++;
        }
    }
    for (i = 0; i < n; i++) {
        if (nums[i] != i) return i;
    }
    return n;
}
// Input: [3,0,1] → Output: 2

// ===== Find All Duplicates =====
public static List<Integer> findDuplicates(int[] nums) {
    List<Integer> result = new ArrayList<>();
    int i = 0;
    while (i < nums.length) {
        int correctIdx = nums[i] - 1;
        if (nums[i] != nums[correctIdx]) {
            swap(nums, i, correctIdx);
        } else {
            i++;
        }
    }
    for (i = 0; i < nums.length; i++) {
        if (nums[i] != i + 1) result.add(nums[i]);
    }
    return result;
}
// Input: [4,3,2,7,8,2,3,1] → Output: [2,3]

// ===== First Missing Positive =====
public static int firstMissingPositive(int[] nums) {
    int n = nums.length, i = 0;
    while (i < n) {
        int correctIdx = nums[i] - 1;
        if (nums[i] > 0 && nums[i] <= n && nums[i] != nums[correctIdx]) {
            swap(nums, i, correctIdx);
        } else {
            i++;
        }
    }
    for (i = 0; i < n; i++) {
        if (nums[i] != i + 1) return i + 1;
    }
    return n + 1;
}
// Input: [3,4,-1,1] → Output: 2`,
    keyPoints: [
      "Only works when values are in a known range [1..n] or [0..n]",
      "After cyclic sort, misplaced elements reveal answers",
      "First Missing Positive is a classic Hard problem — cyclic sort solves it in O(n)",
      "Don't confuse with counting sort — cyclic sort swaps in-place"
    ]
  },
  {
    title: "Pattern 8: Binary Search on Arrays",
    content: `**Binary Search Patterns for Arrays**
Beyond basic binary search, these patterns handle rotated arrays, search spaces, and answer-based binary search.

**When to Use:**
- Sorted or rotated sorted arrays
- "Find minimum/maximum that satisfies condition"
- Search in 2D matrix
- Kth smallest/largest element

**Key Variants:**
1. **Standard** – Find target in sorted array
2. **Lower/Upper Bound** – First/last occurrence
3. **Rotated Array** – Search in rotated sorted array
4. **Answer Binary Search** – Binary search on the answer space

**Time:** O(log n) | **Space:** O(1)`,
    codeExample: `// ===== LOWER BOUND: First Occurrence =====
public static int lowerBound(int[] arr, int target) {
    int lo = 0, hi = arr.length - 1, result = -1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] == target) { result = mid; hi = mid - 1; }
        else if (arr[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return result;
}

// ===== SEARCH IN ROTATED SORTED ARRAY =====
public static int searchRotated(int[] nums, int target) {
    int lo = 0, hi = nums.length - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) return mid;
        // Left half is sorted
        if (nums[lo] <= nums[mid]) {
            if (target >= nums[lo] && target < nums[mid]) hi = mid - 1;
            else lo = mid + 1;
        } else { // Right half is sorted
            if (target > nums[mid] && target <= nums[hi]) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    return -1;
}
// Input: [4,5,6,7,0,1,2], target=0 → Output: 4

// ===== FIND MINIMUM IN ROTATED ARRAY =====
public static int findMin(int[] nums) {
    int lo = 0, hi = nums.length - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] > nums[hi]) lo = mid + 1;
        else hi = mid;
    }
    return nums[lo];
}
// Input: [3,4,5,1,2] → Output: 1

// ===== ANSWER BINARY SEARCH: Koko Eating Bananas =====
// Find minimum speed to eat all bananas in h hours
public static int minEatingSpeed(int[] piles, int h) {
    int lo = 1, hi = Arrays.stream(piles).max().getAsInt();
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        int hours = 0;
        for (int p : piles) hours += (p + mid - 1) / mid;
        if (hours <= h) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
// Input: piles=[3,6,7,11], h=8 → Output: 4`,
    keyPoints: [
      "Always use lo + (hi - lo) / 2 to avoid integer overflow",
      "Rotated array: one half is always sorted — check that half first",
      "Answer binary search: binary search on the ANSWER, not the array",
      "Lower/Upper bound: keep searching even after finding target"
    ]
  },
  {
    title: "Pattern 9: Monotonic Stack",
    content: `**What is a Monotonic Stack?**
A stack that maintains elements in strictly increasing or decreasing order. Used to find the Next Greater/Smaller Element efficiently.

**When to Use:**
- Next Greater Element (NGE)
- Next Smaller Element
- Largest Rectangle in Histogram
- Daily Temperatures
- Stock Span Problem

**How It Works:**
- Traverse array, maintain a stack of indices
- Pop elements that violate the monotonic property
- The popped element's answer is the current element

**Time:** O(n) — each element pushed/popped at most once | **Space:** O(n)`,
    codeExample: `// ===== NEXT GREATER ELEMENT =====
public static int[] nextGreaterElement(int[] nums) {
    int n = nums.length;
    int[] result = new int[n];
    Arrays.fill(result, -1);
    Deque<Integer> stack = new ArrayDeque<>(); // stores indices
    for (int i = 0; i < n; i++) {
        while (!stack.isEmpty() && nums[stack.peek()] < nums[i]) {
            result[stack.pop()] = nums[i];
        }
        stack.push(i);
    }
    return result;
}
// Input: [2,1,2,4,3] → Output: [4,2,4,-1,-1]

// ===== DAILY TEMPERATURES =====
public static int[] dailyTemperatures(int[] temps) {
    int n = temps.length;
    int[] result = new int[n];
    Deque<Integer> stack = new ArrayDeque<>();
    for (int i = 0; i < n; i++) {
        while (!stack.isEmpty() && temps[stack.peek()] < temps[i]) {
            int idx = stack.pop();
            result[idx] = i - idx;
        }
        stack.push(i);
    }
    return result;
}
// Input: [73,74,75,71,69,72,76,73]
// Output: [1,1,4,2,1,1,0,0]

// ===== LARGEST RECTANGLE IN HISTOGRAM =====
public static int largestRectangleArea(int[] heights) {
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
// Input: [2,1,5,6,2,3] → Output: 10 (5×2 rectangle)

// ===== STOCK SPAN PROBLEM =====
// Days since price was higher
public static int[] stockSpan(int[] prices) {
    int[] span = new int[prices.length];
    Deque<Integer> stack = new ArrayDeque<>();
    for (int i = 0; i < prices.length; i++) {
        while (!stack.isEmpty() && prices[stack.peek()] <= prices[i]) {
            stack.pop();
        }
        span[i] = stack.isEmpty() ? i + 1 : i - stack.peek();
        stack.push(i);
    }
    return span;
}
// Input: [100,80,60,70,60,75,85] → Output: [1,1,1,2,1,4,6]`,
    keyPoints: [
      "Monotonic increasing stack → finds Next Greater Element",
      "Monotonic decreasing stack → finds Next Smaller Element",
      "Largest Rectangle in Histogram is the ultimate monotonic stack problem",
      "Always store INDICES in stack, not values — you need position info"
    ]
  },
  {
    title: "Pattern 10: Hashing for Arrays",
    content: `**Hashing Pattern for Array Problems**
Use HashMap/HashSet for O(1) lookups to solve problems that would otherwise require O(n²) brute force.

**When to Use:**
- Two Sum (unsorted array)
- Finding duplicates
- Longest consecutive sequence
- Group anagrams
- Frequency counting

**Key Idea:** Trade space for time — store seen elements for instant lookup.

**Time:** O(n) average | **Space:** O(n)`,
    codeExample: `// ===== TWO SUM (Unsorted) =====
public static int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> map = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int complement = target - nums[i];
        if (map.containsKey(complement)) {
            return new int[]{map.get(complement), i};
        }
        map.put(nums[i], i);
    }
    return new int[]{-1, -1};
}
// Input: [2,7,11,15], target=9 → Output: [0,1]

// ===== LONGEST CONSECUTIVE SEQUENCE =====
public static int longestConsecutive(int[] nums) {
    Set<Integer> set = new HashSet<>();
    for (int n : nums) set.add(n);
    int maxLen = 0;
    for (int n : set) {
        // Only start counting from sequence beginning
        if (!set.contains(n - 1)) {
            int length = 1;
            while (set.contains(n + length)) length++;
            maxLen = Math.max(maxLen, length);
        }
    }
    return maxLen;
}
// Input: [100,4,200,1,3,2] → Output: 4 (sequence: 1,2,3,4)

// ===== TOP K FREQUENT ELEMENTS (Bucket Sort) =====
public static int[] topKFrequent(int[] nums, int k) {
    Map<Integer, Integer> freq = new HashMap<>();
    for (int n : nums) freq.merge(n, 1, Integer::sum);
    
    // Bucket sort: index = frequency
    List<Integer>[] buckets = new List[nums.length + 1];
    for (var entry : freq.entrySet()) {
        int f = entry.getValue();
        if (buckets[f] == null) buckets[f] = new ArrayList<>();
        buckets[f].add(entry.getKey());
    }
    
    int[] result = new int[k];
    int idx = 0;
    for (int i = buckets.length - 1; i >= 0 && idx < k; i--) {
        if (buckets[i] != null) {
            for (int num : buckets[i]) {
                if (idx < k) result[idx++] = num;
            }
        }
    }
    return result;
}
// Input: [1,1,1,2,2,3], k=2 → Output: [1,2]

// ===== GROUP ANAGRAMS =====
public static List<List<String>> groupAnagrams(String[] strs) {
    Map<String, List<String>> map = new HashMap<>();
    for (String s : strs) {
        char[] chars = s.toCharArray();
        Arrays.sort(chars);
        String key = new String(chars);
        map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
    }
    return new ArrayList<>(map.values());
}
// Input: ["eat","tea","tan","ate","nat","bat"]
// Output: [["eat","tea","ate"],["tan","nat"],["bat"]]`,
    keyPoints: [
      "HashMap for index/value lookups, HashSet for existence checks",
      "Longest Consecutive: only start counting from sequence START (check n-1)",
      "Bucket sort + HashMap = O(n) alternative to heap for Top K",
      "Sorted char array as key = perfect anagram grouping strategy"
    ]
  },
  {
    title: "🎯 Array Pattern Cheat Sheet",
    content: `**Quick Pattern Recognition Guide**

**See sorted array?** → Two Pointer or Binary Search
**See "subarray" in problem?** → Sliding Window or Prefix Sum
**See "maximum/minimum subarray sum"?** → Kadane's Algorithm
**See "sort with 2-3 values"?** → Dutch National Flag
**See "overlapping intervals"?** → Merge Intervals
**See "numbers in range 1..n"?** → Cyclic Sort
**See "next greater/smaller"?** → Monotonic Stack
**See "find pair/duplicate/frequency"?** → Hashing

**Pattern Combination Matrix:**
| Problem Type | Primary | + Secondary |
|---|---|---|
| Subarray sum = K | Prefix Sum | + Hashing |
| Longest substring | Sliding Window | + Hashing |
| 3Sum / 4Sum | Two Pointer | + Sorting |
| Median of stream | Binary Search | + Heap |
| Trapping Rain Water | Two Pointer | OR Monotonic Stack |
| Skyline Problem | Merge Intervals | + Heap |

**Interview Strategy:**
1. Read the problem → identify constraints (sorted? range? subarray?)
2. Match to pattern → write template
3. Adapt template → handle edge cases
4. Verify with examples → trace through code
5. Analyze complexity → confirm it meets requirements`,
    keyPoints: [
      "Most array problems use 1-2 patterns — identify them first",
      "Start with brute force, then optimize using the matching pattern",
      "Edge cases: empty array, single element, all same elements, all negative",
      "Practice 3-5 problems per pattern to build muscle memory"
    ]
  }
];
