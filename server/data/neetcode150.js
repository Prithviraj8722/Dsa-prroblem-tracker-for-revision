// NeetCode 150 Complete Problem Dataset
const neetcode150 = [
  // 1. Arrays & Hashing (9 problems)
  {
    problemName: "Contains Duplicate",
    leetcodeNumber: 217,
    category: "Arrays & Hashing",
    difficulty: "Easy",
    pattern: "Hash Set",
    solutionLink: "https://leetcode.com/problems/contains-duplicate/",
    notes: "Use a HashSet to check if elements have been seen before in O(n) time."
  },
  {
    problemName: "Valid Anagram",
    leetcodeNumber: 242,
    category: "Arrays & Hashing",
    difficulty: "Easy",
    pattern: "Hash Map / Frequency Array",
    solutionLink: "https://leetcode.com/problems/valid-anagram/",
    notes: "Count character frequencies using an array of size 26 or a hash map."
  },
  {
    problemName: "Two Sum",
    leetcodeNumber: 1,
    category: "Arrays & Hashing",
    difficulty: "Easy",
    pattern: "Hash Map",
    solutionLink: "https://leetcode.com/problems/two-sum/",
    notes: "Store complement (target - num) in hash map mapped to its index."
  },
  {
    problemName: "Group Anagrams",
    leetcodeNumber: 49,
    category: "Arrays & Hashing",
    difficulty: "Medium",
    pattern: "Hash Map / Key Encoding",
    solutionLink: "https://leetcode.com/problems/group-anagrams/",
    notes: "Group by sorted string or character count tuple key."
  },
  {
    problemName: "Top K Frequent Elements",
    leetcodeNumber: 347,
    category: "Arrays & Hashing",
    difficulty: "Medium",
    pattern: "Bucket Sort / Min Heap",
    solutionLink: "https://leetcode.com/problems/top-k-frequent-elements/",
    notes: "Bucket sort by frequency gives O(n) time complexity."
  },
  {
    problemName: "Product of Array Except Self",
    leetcodeNumber: 238,
    category: "Arrays & Hashing",
    difficulty: "Medium",
    pattern: "Prefix & Suffix Products",
    solutionLink: "https://leetcode.com/problems/product-of-array-except-self/",
    notes: "Compute prefix products in first pass, suffix products in second pass in O(1) extra space."
  },
  {
    problemName: "Valid Sudoku",
    leetcodeNumber: 36,
    category: "Arrays & Hashing",
    difficulty: "Medium",
    pattern: "Hash Set / Bitmask",
    solutionLink: "https://leetcode.com/problems/valid-sudoku/",
    notes: "Track rows, cols, and 3x3 boxes using 9 sets or bitmasks."
  },
  {
    problemName: "Encode and Decode Strings",
    leetcodeNumber: 271,
    category: "Arrays & Hashing",
    difficulty: "Medium",
    pattern: "Length Prefix Encoding",
    solutionLink: "https://leetcode.com/problems/encode-and-decode-strings/",
    notes: "Prefix each string with its length and a delimiter like '4#word'."
  },
  {
    problemName: "Longest Consecutive Sequence",
    leetcodeNumber: 128,
    category: "Arrays & Hashing",
    difficulty: "Medium",
    pattern: "Hash Set Sequence",
    solutionLink: "https://leetcode.com/problems/longest-consecutive-sequence/",
    notes: "Only start counting sequence from numbers where num - 1 is not in set."
  },

  // 2. Two Pointers (5 problems)
  {
    problemName: "Valid Palindrome",
    leetcodeNumber: 125,
    category: "Two Pointers",
    difficulty: "Easy",
    pattern: "Opposite Direction Pointers",
    solutionLink: "https://leetcode.com/problems/valid-palindrome/",
    notes: "Skip non-alphanumeric characters, compare left and right characters."
  },
  {
    problemName: "Two Sum II - Input Array Is Sorted",
    leetcodeNumber: 167,
    category: "Two Pointers",
    difficulty: "Medium",
    pattern: "Two Pointers on Sorted Array",
    solutionLink: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/",
    notes: "Left pointer moves right if sum < target, right moves left if sum > target."
  },
  {
    problemName: "3Sum",
    leetcodeNumber: 15,
    category: "Two Pointers",
    difficulty: "Medium",
    pattern: "Sort + Two Pointers",
    solutionLink: "https://leetcode.com/problems/3sum/",
    notes: "Sort array, fix first number, use two pointers for remaining two. Skip duplicates."
  },
  {
    problemName: "Container With Most Water",
    leetcodeNumber: 11,
    category: "Two Pointers",
    difficulty: "Medium",
    pattern: "Greedy Two Pointers",
    solutionLink: "https://leetcode.com/problems/container-with-most-water/",
    notes: "Move the pointer with shorter height inward to search for larger area."
  },
  {
    problemName: "Trapping Rain Water",
    leetcodeNumber: 42,
    category: "Two Pointers",
    difficulty: "Hard",
    pattern: "Two Pointers / Prefix Max",
    solutionLink: "https://leetcode.com/problems/trapping-rain-water/",
    notes: "Maintain leftMax and rightMax, process the smaller boundary side."
  },

  // 3. Sliding Window (6 problems)
  {
    problemName: "Best Time to Buy and Sell Stock",
    leetcodeNumber: 121,
    category: "Sliding Window",
    difficulty: "Easy",
    pattern: "Single Pass / Min So Far",
    solutionLink: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
    notes: "Track minimum price seen so far and maximize current price - minPrice."
  },
  {
    problemName: "Longest Substring Without Repeating Characters",
    leetcodeNumber: 3,
    category: "Sliding Window",
    difficulty: "Medium",
    pattern: "Dynamic Window / Hash Map",
    solutionLink: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
    notes: "Keep hash map of character last seen index. Adjust left pointer when duplicate occurs."
  },
  {
    problemName: "Longest Repeating Character Replacement",
    leetcodeNumber: 424,
    category: "Sliding Window",
    difficulty: "Medium",
    pattern: "Dynamic Window / Max Frequency",
    solutionLink: "https://leetcode.com/problems/longest-repeating-character-replacement/",
    notes: "Window is valid if (windowLength - maxFrequency) <= k."
  },
  {
    problemName: "Permutation in String",
    leetcodeNumber: 567,
    category: "Sliding Window",
    difficulty: "Medium",
    pattern: "Fixed Size Window / Frequency Array",
    solutionLink: "https://leetcode.com/problems/permutation-in-string/",
    notes: "Fixed window of size len(s1), match char frequencies between window and s1."
  },
  {
    problemName: "Minimum Window Substring",
    leetcodeNumber: 76,
    category: "Sliding Window",
    difficulty: "Hard",
    pattern: "Dynamic Window / Match Count",
    solutionLink: "https://leetcode.com/problems/minimum-window-substring/",
    notes: "Expand right until window contains all required chars, shrink left to minimize window."
  },
  {
    problemName: "Sliding Window Maximum",
    leetcodeNumber: 239,
    category: "Sliding Window",
    difficulty: "Hard",
    pattern: "Monotonic Deque",
    solutionLink: "https://leetcode.com/problems/sliding-window-maximum/",
    notes: "Maintain indices in monotonically decreasing deque of elements."
  },

  // 4. Stack (7 problems)
  {
    problemName: "Valid Parentheses",
    leetcodeNumber: 20,
    category: "Stack",
    difficulty: "Easy",
    pattern: "Matching Parentheses",
    solutionLink: "https://leetcode.com/problems/valid-parentheses/",
    notes: "Use stack to match opening brackets with corresponding closing brackets."
  },
  {
    problemName: "Min Stack",
    leetcodeNumber: 155,
    category: "Stack",
    difficulty: "Medium",
    pattern: "Parallel Min Stack",
    solutionLink: "https://leetcode.com/problems/min-stack/",
    notes: "Maintain auxiliary stack of minimum values alongside main stack."
  },
  {
    problemName: "Evaluate Reverse Polish Notation",
    leetcodeNumber: 150,
    category: "Stack",
    difficulty: "Medium",
    pattern: "Postfix Evaluation",
    solutionLink: "https://leetcode.com/problems/evaluate-reverse-polish-notation/",
    notes: "Push operands to stack, pop two operands upon encountering an operator."
  },
  {
    problemName: "Generate Parentheses",
    leetcodeNumber: 22,
    category: "Stack",
    difficulty: "Medium",
    pattern: "Backtracking / Stack",
    solutionLink: "https://leetcode.com/problems/generate-parentheses/",
    notes: "Add '(' if open < n, add ')' if close < open."
  },
  {
    problemName: "Daily Temperatures",
    leetcodeNumber: 739,
    category: "Stack",
    difficulty: "Medium",
    pattern: "Monotonic Decreasing Stack",
    solutionLink: "https://leetcode.com/problems/daily-temperatures/",
    notes: "Store indices in monotonic decreasing stack to find next greater element."
  },
  {
    problemName: "Car Fleet",
    leetcodeNumber: 853,
    category: "Stack",
    difficulty: "Medium",
    pattern: "Sorting + Stack",
    solutionLink: "https://leetcode.com/problems/car-fleet/",
    notes: "Sort by starting position descending. Calculate time to target. Stack holds distinct fleets."
  },
  {
    problemName: "Largest Rectangle in Histogram",
    leetcodeNumber: 84,
    category: "Stack",
    difficulty: "Hard",
    pattern: "Monotonic Increasing Stack",
    solutionLink: "https://leetcode.com/problems/largest-rectangle-in-histogram/",
    notes: "Maintain indices of increasing heights. Pop and calculate max area when a smaller height appears."
  },

  // 5. Binary Search (7 problems)
  {
    problemName: "Binary Search",
    leetcodeNumber: 704,
    category: "Binary Search",
    difficulty: "Easy",
    pattern: "Standard Binary Search",
    solutionLink: "https://leetcode.com/problems/binary-search/",
    notes: "Standard mid = left + (right - left) / 2 logic."
  },
  {
    problemName: "Search a 2D Matrix",
    leetcodeNumber: 74,
    category: "Binary Search",
    difficulty: "Medium",
    pattern: "Flattened 2D Search",
    solutionLink: "https://leetcode.com/problems/search-a-2d-matrix/",
    notes: "Treat m x n matrix as 1D array of length m*n: row = mid / n, col = mid % n."
  },
  {
    problemName: "Koko Eating Bananas",
    leetcodeNumber: 875,
    category: "Binary Search",
    difficulty: "Medium",
    pattern: "Binary Search on Answer",
    solutionLink: "https://leetcode.com/problems/koko-eating-bananas/",
    notes: "Binary search speed range [1, max(piles)] and check total hours needed."
  },
  {
    problemName: "Find Minimum in Rotated Sorted Array",
    leetcodeNumber: 153,
    category: "Binary Search",
    difficulty: "Medium",
    pattern: "Rotated Sorted Array",
    solutionLink: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",
    notes: "Compare mid with right boundary: if nums[mid] > nums[right], min is on right."
  },
  {
    problemName: "Search in Rotated Sorted Array",
    leetcodeNumber: 33,
    category: "Binary Search",
    difficulty: "Medium",
    pattern: "Rotated Sorted Array",
    solutionLink: "https://leetcode.com/problems/search-in-rotated-sorted-array/",
    notes: "Identify which half is sorted, then check if target lies in sorted range."
  },
  {
    problemName: "Time Based Key-Value Store",
    leetcodeNumber: 981,
    category: "Binary Search",
    difficulty: "Medium",
    pattern: "Map of Arrays + Upper Bound",
    solutionLink: "https://leetcode.com/problems/time-based-key-value-store/",
    notes: "Store (timestamp, value) pairs in array per key. Binary search timestamp."
  },
  {
    problemName: "Median of Two Sorted Arrays",
    leetcodeNumber: 4,
    category: "Binary Search",
    difficulty: "Hard",
    pattern: "Partitioning Binary Search",
    solutionLink: "https://leetcode.com/problems/median-of-two-sorted-arrays/",
    notes: "Binary search partition on smaller array so left half contains (m + n + 1) / 2 elements."
  },

  // 6. Linked List (11 problems)
  {
    problemName: "Reverse Linked List",
    leetcodeNumber: 206,
    category: "Linked List",
    difficulty: "Easy",
    pattern: "Iterative Pointer Swap",
    solutionLink: "https://leetcode.com/problems/reverse-linked-list/",
    notes: "prev = null, curr = head; in loop: next = curr.next, curr.next = prev, prev = curr, curr = next."
  },
  {
    problemName: "Merge Two Sorted Lists",
    leetcodeNumber: 21,
    category: "Linked List",
    difficulty: "Easy",
    pattern: "Dummy Node + Two Pointers",
    solutionLink: "https://leetcode.com/problems/merge-two-sorted-lists/",
    notes: "Use dummy head and splice smaller node iteratively."
  },
  {
    problemName: "Reorder List",
    leetcodeNumber: 143,
    category: "Linked List",
    difficulty: "Medium",
    pattern: "Find Middle + Reverse + Merge",
    solutionLink: "https://leetcode.com/problems/reorder-list/",
    notes: "Fast/slow pointers to find middle, reverse second half, merge alternatively."
  },
  {
    problemName: "Remove Nth Node From End of List",
    leetcodeNumber: 19,
    category: "Linked List",
    difficulty: "Medium",
    pattern: "Fast & Slow Pointer Gap",
    solutionLink: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
    notes: "Advance fast pointer n steps ahead, then move both until fast hits end."
  },
  {
    problemName: "Copy List with Random Pointer",
    leetcodeNumber: 138,
    category: "Linked List",
    difficulty: "Medium",
    pattern: "Hash Map / Interweaving Nodes",
    solutionLink: "https://leetcode.com/problems/copy-list-with-random-pointer/",
    notes: "Map oldNode -> newNode or interweave cloned nodes directly."
  },
  {
    problemName: "Add Two Numbers",
    leetcodeNumber: 2,
    category: "Linked List",
    difficulty: "Medium",
    pattern: "Digit-by-Digit Addition",
    solutionLink: "https://leetcode.com/problems/add-two-numbers/",
    notes: "Traverse both lists tracking carry digit."
  },
  {
    problemName: "Linked List Cycle",
    leetcodeNumber: 141,
    category: "Linked List",
    difficulty: "Easy",
    pattern: "Floyd's Tortoise and Hare",
    solutionLink: "https://leetcode.com/problems/linked-list-cycle/",
    notes: "Slow pointer moves 1 step, fast pointer moves 2 steps. If they meet, cycle exists."
  },
  {
    problemName: "Find the Duplicate Number",
    leetcodeNumber: 287,
    category: "Linked List",
    difficulty: "Medium",
    pattern: "Floyd's Cycle Detection",
    solutionLink: "https://leetcode.com/problems/find-the-duplicate-number/",
    notes: "Treat array as linked list where nums[i] is next pointer."
  },
  {
    problemName: "LRU Cache",
    leetcodeNumber: 146,
    category: "Linked List",
    difficulty: "Medium",
    pattern: "Hash Map + Doubly Linked List",
    solutionLink: "https://leetcode.com/problems/lru-cache/",
    notes: "Hash map for O(1) lookup, Doubly Linked List for O(1) removal and moving to front."
  },
  {
    problemName: "Merge k Sorted Lists",
    leetcodeNumber: 23,
    category: "Linked List",
    difficulty: "Hard",
    pattern: "Min Heap / Divide & Conquer",
    solutionLink: "https://leetcode.com/problems/merge-k-sorted-lists/",
    notes: "Pairwise merge lists or use min-heap containing head of each list."
  },
  {
    problemName: "Reverse Nodes in k-Group",
    leetcodeNumber: 25,
    category: "Linked List",
    difficulty: "Hard",
    pattern: "Group Reversal",
    solutionLink: "https://leetcode.com/problems/reverse-nodes-in-k-group/",
    notes: "Check if k nodes exist, reverse k nodes, recursively connect to remaining list."
  },

  // 7. Trees (15 problems)
  {
    problemName: "Invert Binary Tree",
    leetcodeNumber: 226,
    category: "Trees",
    difficulty: "Easy",
    pattern: "DFS / Recursion",
    solutionLink: "https://leetcode.com/problems/invert-binary-tree/",
    notes: "Swap left and right children recursively."
  },
  {
    problemName: "Maximum Depth of Binary Tree",
    leetcodeNumber: 104,
    category: "Trees",
    difficulty: "Easy",
    pattern: "DFS / Height Calculation",
    solutionLink: "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
    notes: "1 + max(depth(left), depth(right))."
  },
  {
    problemName: "Diameter of Binary Tree",
    leetcodeNumber: 543,
    category: "Trees",
    difficulty: "Easy",
    pattern: "Bottom-Up DFS",
    solutionLink: "https://leetcode.com/problems/diameter-of-binary-tree/",
    notes: "Calculate height of subtrees; diameter at node = leftHeight + rightHeight."
  },
  {
    problemName: "Balanced Binary Tree",
    leetcodeNumber: 110,
    category: "Trees",
    difficulty: "Easy",
    pattern: "Bottom-Up Height DFS",
    solutionLink: "https://leetcode.com/problems/balanced-binary-tree/",
    notes: "Return -1 if subtree unbalanced, else return height."
  },
  {
    problemName: "Same Tree",
    leetcodeNumber: 100,
    category: "Trees",
    difficulty: "Easy",
    pattern: "Simultaneous DFS",
    solutionLink: "https://leetcode.com/problems/same-tree/",
    notes: "Compare roots and recursively check left with left, right with right."
  },
  {
    problemName: "Subtree of Another Tree",
    leetcodeNumber: 572,
    category: "Trees",
    difficulty: "Easy",
    pattern: "Tree Traversal + Same Tree",
    solutionLink: "https://leetcode.com/problems/subtree-of-another-tree/",
    notes: "Check isSameTree on root or recurse on root.left and root.right."
  },
  {
    problemName: "Lowest Common Ancestor of a Binary Search Tree",
    leetcodeNumber: 235,
    category: "Trees",
    difficulty: "Medium",
    pattern: "BST Property Traversal",
    solutionLink: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/",
    notes: "If p and q are both smaller, go left. If both larger, go right. Otherwise split point is LCA."
  },
  {
    problemName: "Binary Tree Level Order Traversal",
    leetcodeNumber: 102,
    category: "Trees",
    difficulty: "Medium",
    pattern: "BFS with Queue",
    solutionLink: "https://leetcode.com/problems/binary-tree-level-order-traversal/",
    notes: "Process queue level-by-level using queue length snapshot."
  },
  {
    problemName: "Binary Tree Right Side View",
    leetcodeNumber: 199,
    category: "Trees",
    difficulty: "Medium",
    pattern: "BFS Level Order / Right-First DFS",
    solutionLink: "https://leetcode.com/problems/binary-tree-right-side-view/",
    notes: "Take the last element of each level in BFS or right-first DFS."
  },
  {
    problemName: "Count Good Nodes in Binary Tree",
    leetcodeNumber: 1448,
    category: "Trees",
    difficulty: "Medium",
    pattern: "DFS with Running Max",
    solutionLink: "https://leetcode.com/problems/count-good-nodes-in-binary-tree/",
    notes: "Track maximum value along path from root to current node."
  },
  {
    problemName: "Validate Binary Search Tree",
    leetcodeNumber: 98,
    category: "Trees",
    difficulty: "Medium",
    pattern: "DFS with Min/Max Bounds",
    solutionLink: "https://leetcode.com/problems/validate-binary-search-tree/",
    notes: "Pass valid value range (minVal, maxVal) down the recursive tree."
  },
  {
    problemName: "Kth Smallest Element in a BST",
    leetcodeNumber: 230,
    category: "Trees",
    difficulty: "Medium",
    pattern: "In-Order Traversal",
    solutionLink: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/",
    notes: "In-order traversal visits BST nodes in sorted order. Stop at kth."
  },
  {
    problemName: "Construct Binary Tree from Preorder and Inorder Traversal",
    leetcodeNumber: 105,
    category: "Trees",
    difficulty: "Medium",
    pattern: "Divide and Conquer",
    solutionLink: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/",
    notes: "First element of preorder is root. Find index in inorder to split left and right subtrees."
  },
  {
    problemName: "Binary Tree Maximum Path Sum",
    leetcodeNumber: 124,
    category: "Trees",
    difficulty: "Hard",
    pattern: "Post-Order DFS",
    solutionLink: "https://leetcode.com/problems/binary-tree-maximum-path-sum/",
    notes: "Compute max contribution from child (ignore negative contributions). Update global max."
  },
  {
    problemName: "Serialize and Deserialize Binary Tree",
    leetcodeNumber: 297,
    category: "Trees",
    difficulty: "Hard",
    pattern: "Preorder / BFS Serialization",
    solutionLink: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/",
    notes: "Use preorder DFS with 'N' for null nodes and commas as delimiter."
  },

  // 8. Tries (3 problems)
  {
    problemName: "Implement Trie (Prefix Tree)",
    leetcodeNumber: 208,
    category: "Tries",
    difficulty: "Medium",
    pattern: "Trie Node Structure",
    solutionLink: "https://leetcode.com/problems/implement-trie-prefix-tree/",
    notes: "Node with children map/array and isEndOfWord boolean flag."
  },
  {
    problemName: "Design Add and Search Words Data Structure",
    leetcodeNumber: 211,
    category: "Tries",
    difficulty: "Medium",
    pattern: "Trie + Wildcard DFS",
    solutionLink: "https://leetcode.com/problems/design-add-and-search-words-data-structure/",
    notes: "Standard Trie insertion; for '.' search, recursively try all child branches."
  },
  {
    problemName: "Word Search II",
    leetcodeNumber: 212,
    category: "Tries",
    difficulty: "Hard",
    pattern: "Trie + Backtracking Grid DFS",
    solutionLink: "https://leetcode.com/problems/word-search-ii/",
    notes: "Insert all words into Trie, then backtrack on 2D board traversing Trie nodes."
  },

  // 9. Heap / Priority Queue (7 problems)
  {
    problemName: "Kth Largest Element in a Stream",
    leetcodeNumber: 703,
    category: "Heap / Priority Queue",
    difficulty: "Easy",
    pattern: "Min Heap of Size K",
    solutionLink: "https://leetcode.com/problems/kth-largest-element-in-a-stream/",
    notes: "Maintain min heap with at most k elements. Top is the kth largest."
  },
  {
    problemName: "Last Stone Weight",
    leetcodeNumber: 1046,
    category: "Heap / Priority Queue",
    difficulty: "Easy",
    pattern: "Max Heap Simulation",
    solutionLink: "https://leetcode.com/problems/last-stone-weight/",
    notes: "Pop two heaviest stones from max-heap, push remaining difference if > 0."
  },
  {
    problemName: "K Closest Points to Origin",
    leetcodeNumber: 973,
    category: "Heap / Priority Queue",
    difficulty: "Medium",
    pattern: "Max Heap / QuickSelect",
    solutionLink: "https://leetcode.com/problems/k-closest-points-to-origin/",
    notes: "Max heap of size k based on Euclidean distance x^2 + y^2."
  },
  {
    problemName: "Kth Largest Element in an Array",
    leetcodeNumber: 215,
    category: "Heap / Priority Queue",
    difficulty: "Medium",
    pattern: "Min Heap / QuickSelect",
    solutionLink: "https://leetcode.com/problems/kth-largest-element-in-an-array/",
    notes: "Min heap of size k or QuickSelect in average O(n) time."
  },
  {
    problemName: "Task Scheduler",
    leetcodeNumber: 621,
    category: "Heap / Priority Queue",
    difficulty: "Medium",
    pattern: "Greedy / Math / Max Heap",
    solutionLink: "https://leetcode.com/problems/task-scheduler/",
    notes: "Formula: (maxFreq - 1) * (n + 1) + countOfMaxFreqTasks, bounded below by total tasks."
  },
  {
    problemName: "Design Twitter",
    leetcodeNumber: 355,
    category: "Heap / Priority Queue",
    difficulty: "Medium",
    pattern: "Hash Map + Merge K Sorted Lists",
    solutionLink: "https://leetcode.com/problems/design-twitter/",
    notes: "User map with followers and tweets. Max heap to merge 10 most recent tweets."
  },
  {
    problemName: "Find Median from Data Stream",
    leetcodeNumber: 295,
    category: "Heap / Priority Queue",
    difficulty: "Hard",
    pattern: "Two Heaps (Min Heap & Max Heap)",
    solutionLink: "https://leetcode.com/problems/find-median-from-data-stream/",
    notes: "Max heap for lower half, Min heap for upper half. Balance sizes within 1."
  },

  // 10. Backtracking (9 problems)
  {
    problemName: "Subsets",
    leetcodeNumber: 78,
    category: "Backtracking",
    difficulty: "Medium",
    pattern: "Include / Exclude Backtracking",
    solutionLink: "https://leetcode.com/problems/subsets/",
    notes: "At each index, make choice to include or exclude nums[i]."
  },
  {
    problemName: "Combination Sum",
    leetcodeNumber: 39,
    category: "Backtracking",
    difficulty: "Medium",
    pattern: "Backtracking with Reuse",
    solutionLink: "https://leetcode.com/problems/combination-sum/",
    notes: "Allow reusing same element (index doesn't increment), stop when sum >= target."
  },
  {
    problemName: "Permutations",
    leetcodeNumber: 46,
    category: "Backtracking",
    difficulty: "Medium",
    pattern: "Used Array Backtracking",
    solutionLink: "https://leetcode.com/problems/permutations/",
    notes: "Track visited elements or swap in place to generate all arrangements."
  },
  {
    problemName: "Subsets II",
    leetcodeNumber: 90,
    category: "Backtracking",
    difficulty: "Medium",
    pattern: "Sort + Duplicate Skip",
    solutionLink: "https://leetcode.com/problems/subsets-ii/",
    notes: "Sort array first. When excluding an element, skip all subsequent duplicates."
  },
  {
    problemName: "Combination Sum II",
    leetcodeNumber: 40,
    category: "Backtracking",
    difficulty: "Medium",
    pattern: "Sort + Skip Duplicates at Level",
    solutionLink: "https://leetcode.com/problems/combination-sum-ii/",
    notes: "Sort array, each element used once, skip if i > start && nums[i] == nums[i-1]."
  },
  {
    problemName: "Word Search",
    leetcodeNumber: 79,
    category: "Backtracking",
    difficulty: "Medium",
    pattern: "Grid DFS Backtracking",
    solutionLink: "https://leetcode.com/problems/word-search/",
    notes: "Temporarily mark board[r][c] visited, explore 4 neighbors, unmark before returning."
  },
  {
    problemName: "Palindrome Partitioning",
    leetcodeNumber: 131,
    category: "Backtracking",
    difficulty: "Medium",
    pattern: "Prefix Palindrome Check",
    solutionLink: "https://leetcode.com/problems/palindrome-partitioning/",
    notes: "Partition if s[start...i] is palindrome, backtrack on remaining substring."
  },
  {
    problemName: "Letter Combinations of a Phone Number",
    leetcodeNumber: 17,
    category: "Backtracking",
    difficulty: "Medium",
    pattern: "Digit Mapping DFS",
    solutionLink: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/",
    notes: "Map digit to letters, explore combinations recursively index-by-index."
  },
  {
    problemName: "N-Queens",
    leetcodeNumber: 51,
    category: "Backtracking",
    difficulty: "Hard",
    pattern: "Column & Diagonal Sets",
    solutionLink: "https://leetcode.com/problems/n-queens/",
    notes: "Track cols, positive diagonals (r + c), and negative diagonals (r - c)."
  },

  // 11. Graphs (13 problems)
  {
    problemName: "Number of Islands",
    leetcodeNumber: 200,
    category: "Graphs",
    difficulty: "Medium",
    pattern: "Grid BFS / DFS",
    solutionLink: "https://leetcode.com/problems/number-of-islands/",
    notes: "Iterate grid. When '1' found, increment count and sink connected land with DFS/BFS."
  },
  {
    problemName: "Max Area of Island",
    leetcodeNumber: 695,
    category: "Graphs",
    difficulty: "Medium",
    pattern: "Grid DFS Size Counting",
    solutionLink: "https://leetcode.com/problems/max-area-of-island/",
    notes: "Return 1 + area of 4 neighbors, mark cells visited."
  },
  {
    problemName: "Clone Graph",
    leetcodeNumber: 133,
    category: "Graphs",
    difficulty: "Medium",
    pattern: "DFS / BFS with Hash Map",
    solutionLink: "https://leetcode.com/problems/clone-graph/",
    notes: "Map original node -> cloned node to handle cycles and repeat visits."
  },
  {
    problemName: "Walls and Gates",
    leetcodeNumber: 286,
    category: "Graphs",
    difficulty: "Medium",
    pattern: "Multi-Source BFS",
    solutionLink: "https://leetcode.com/problems/walls-and-gates/",
    notes: "Add all gates (0) to queue initially, advance layer by layer."
  },
  {
    problemName: "Rotting Oranges",
    leetcodeNumber: 994,
    category: "Graphs",
    difficulty: "Medium",
    pattern: "Multi-Source BFS",
    solutionLink: "https://leetcode.com/problems/rotting-oranges/",
    notes: "Push all rotten oranges into queue, spread rot level by level tracking minutes."
  },
  {
    problemName: "Pacific Atlantic Water Flow",
    leetcodeNumber: 417,
    category: "Graphs",
    difficulty: "Medium",
    pattern: "Reverse Ocean DFS / BFS",
    solutionLink: "https://leetcode.com/problems/pacific-atlantic-water-flow/",
    notes: "Start DFS from ocean borders uphill. Intersect reachable cells."
  },
  {
    problemName: "Surrounded Regions",
    leetcodeNumber: 130,
    category: "Graphs",
    difficulty: "Medium",
    pattern: "Border Flood Fill",
    solutionLink: "https://leetcode.com/problems/surrounded-regions/",
    notes: "Mark 'O's connected to border as safe. Flip remaining 'O's to 'X'."
  },
  {
    problemName: "Course Schedule",
    leetcodeNumber: 207,
    category: "Graphs",
    difficulty: "Medium",
    pattern: "Topological Sort / Cycle Detection",
    solutionLink: "https://leetcode.com/problems/course-schedule/",
    notes: "Kahn's algorithm (in-degrees) or DFS with 3-state coloring."
  },
  {
    problemName: "Course Schedule II",
    leetcodeNumber: 210,
    category: "Graphs",
    difficulty: "Medium",
    pattern: "Topological Sort Order",
    solutionLink: "https://leetcode.com/problems/course-schedule-ii/",
    notes: "Return ordering of nodes processed with zero in-degree."
  },
  {
    problemName: "Graph Valid Tree",
    leetcodeNumber: 261,
    category: "Graphs",
    difficulty: "Medium",
    pattern: "Union Find / Cycle + Connected",
    solutionLink: "https://leetcode.com/problems/graph-valid-tree/",
    notes: "Must have n - 1 edges and be fully connected without cycles."
  },
  {
    problemName: "Number of Connected Components in an Undirected Graph",
    leetcodeNumber: 323,
    category: "Graphs",
    difficulty: "Medium",
    pattern: "Union-Find (Disjoint Set Union)",
    solutionLink: "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/",
    notes: "Initialize n components, decrement count whenever two distinct roots union."
  },
  {
    problemName: "Redundant Connection",
    leetcodeNumber: 684,
    category: "Graphs",
    difficulty: "Medium",
    pattern: "Union-Find Cycle Edge",
    solutionLink: "https://leetcode.com/problems/redundant-connection/",
    notes: "Find the edge where both endpoints already belong to the same component."
  },
  {
    problemName: "Word Ladder",
    leetcodeNumber: 127,
    category: "Graphs",
    difficulty: "Hard",
    pattern: "Shortest Path BFS / Word Patterns",
    solutionLink: "https://leetcode.com/problems/word-ladder/",
    notes: "Build pattern map (e.g. '*ot' -> [hot, dot, lot]), BFS from beginWord."
  },

  // 12. Advanced Graphs (6 problems)
  {
    problemName: "Reconstruct Itinerary",
    leetcodeNumber: 332,
    category: "Advanced Graphs",
    difficulty: "Hard",
    pattern: "Hierholzer's Eulerian Path",
    solutionLink: "https://leetcode.com/problems/reconstruct-itinerary/",
    notes: "Sort destinations lexically, DFS until dead end, build path backwards."
  },
  {
    problemName: "Min Cost to Connect All Points",
    leetcodeNumber: 1584,
    category: "Advanced Graphs",
    difficulty: "Medium",
    pattern: "Prim's / Kruskal's MST",
    solutionLink: "https://leetcode.com/problems/min-cost-to-connect-all-points/",
    notes: "Prim's algorithm with min-heap tracking cheapest edge to unvisited point."
  },
  {
    problemName: "Network Delay Time",
    leetcodeNumber: 743,
    category: "Advanced Graphs",
    difficulty: "Medium",
    pattern: "Dijkstra's Shortest Path",
    solutionLink: "https://leetcode.com/problems/network-delay-time/",
    notes: "Min heap Dijkstra from source k. Return max time across all nodes."
  },
  {
    problemName: "Swim in Rising Water",
    leetcodeNumber: 778,
    category: "Advanced Graphs",
    difficulty: "Hard",
    pattern: "Dijkstra / Binary Search + BFS",
    solutionLink: "https://leetcode.com/problems/swim-in-rising-water/",
    notes: "Dijkstra priority queue tracking max elevation encountered along path."
  },
  {
    problemName: "Alien Dictionary",
    leetcodeNumber: 269,
    category: "Advanced Graphs",
    difficulty: "Hard",
    pattern: "Topological Sort / DAG",
    solutionLink: "https://leetcode.com/problems/alien-dictionary/",
    notes: "Compare adjacent words to extract character order dependencies, then topological sort."
  },
  {
    problemName: "Cheapest Flights Within K Stops",
    leetcodeNumber: 787,
    category: "Advanced Graphs",
    difficulty: "Medium",
    pattern: "Bellman-Ford / BFS with Prices",
    solutionLink: "https://leetcode.com/problems/cheapest-flights-within-k-stops/",
    notes: "Run Bellman-Ford for k + 1 iterations with snapshot of previous distances."
  },

  // 13. 1-D Dynamic Programming (12 problems)
  {
    problemName: "Climbing Stairs",
    leetcodeNumber: 70,
    category: "1-D Dynamic Programming",
    difficulty: "Easy",
    pattern: "Fibonacci Sequence DP",
    solutionLink: "https://leetcode.com/problems/climbing-stairs/",
    notes: "dp[i] = dp[i-1] + dp[i-2]. Store only previous two values in O(1) space."
  },
  {
    problemName: "Min Cost Climbing Stairs",
    leetcodeNumber: 746,
    category: "1-D Dynamic Programming",
    difficulty: "Easy",
    pattern: "1D Array DP",
    solutionLink: "https://leetcode.com/problems/min-cost-climbing-stairs/",
    notes: "dp[i] = cost[i] + min(dp[i+1], dp[i+2])."
  },
  {
    problemName: "House Robber",
    leetcodeNumber: 198,
    category: "1-D Dynamic Programming",
    difficulty: "Medium",
    pattern: "Include / Exclude 1D DP",
    solutionLink: "https://leetcode.com/problems/house-robber/",
    notes: "rob = max(prevRob + nums[i], currRob)."
  },
  {
    problemName: "House Robber II",
    leetcodeNumber: 213,
    category: "1-D Dynamic Programming",
    difficulty: "Medium",
    pattern: "Circular DP Reduction",
    solutionLink: "https://leetcode.com/problems/house-robber-ii/",
    notes: "Max of running House Robber I on nums[0...n-2] and nums[1...n-1]."
  },
  {
    problemName: "Longest Palindromic Substring",
    leetcodeNumber: 5,
    category: "1-D Dynamic Programming",
    difficulty: "Medium",
    pattern: "Expand Around Center",
    solutionLink: "https://leetcode.com/problems/longest-palindromic-substring/",
    notes: "Expand outwards from odd centers (i, i) and even centers (i, i+1)."
  },
  {
    problemName: "Palindromic Substrings",
    leetcodeNumber: 647,
    category: "1-D Dynamic Programming",
    difficulty: "Medium",
    pattern: "Expand Around Center",
    solutionLink: "https://leetcode.com/problems/palindromic-substrings/",
    notes: "Count valid palindromes by expanding around all 2n-1 potential centers."
  },
  {
    problemName: "Decode Ways",
    leetcodeNumber: 91,
    category: "1-D Dynamic Programming",
    difficulty: "Medium",
    pattern: "Prefix Decision DP",
    solutionLink: "https://leetcode.com/problems/decode-ways/",
    notes: "dp[i] takes dp[i-1] if single digit 1-9 is valid + dp[i-2] if two digit 10-26 is valid."
  },
  {
    problemName: "Coin Change",
    leetcodeNumber: 322,
    category: "1-D Dynamic Programming",
    difficulty: "Medium",
    pattern: "Unbounded Knapsack DP",
    solutionLink: "https://leetcode.com/problems/coin-change/",
    notes: "dp[amount] = 1 + min(dp[amount - coin] for coin in coins)."
  },
  {
    problemName: "Maximum Product Subarray",
    leetcodeNumber: 152,
    category: "1-D Dynamic Programming",
    difficulty: "Medium",
    pattern: "Min & Max Product Tracking",
    solutionLink: "https://leetcode.com/problems/maximum-product-subarray/",
    notes: "Maintain currMin and currMax because negative times negative becomes positive."
  },
  {
    problemName: "Word Break",
    leetcodeNumber: 139,
    category: "1-D Dynamic Programming",
    difficulty: "Medium",
    pattern: "Substring Match DP",
    solutionLink: "https://leetcode.com/problems/word-break/",
    notes: "dp[i] is true if dp[j] is true and s[j...i] is in word dictionary."
  },
  {
    problemName: "Longest Increasing Subsequence",
    leetcodeNumber: 300,
    category: "1-D Dynamic Programming",
    difficulty: "Medium",
    pattern: "Patience Sorting / Binary Search",
    solutionLink: "https://leetcode.com/problems/longest-increasing-subsequence/",
    notes: "O(n log n) by maintaining tails array and inserting with binary search."
  },
  {
    problemName: "Partition Equal Subset Sum",
    leetcodeNumber: 416,
    category: "1-D Dynamic Programming",
    difficulty: "Medium",
    pattern: "0/1 Knapsack DP",
    solutionLink: "https://leetcode.com/problems/partition-equal-subset-sum/",
    notes: "Check if subset sum equals totalSum / 2 using 1D boolean DP array."
  },

  // 14. 2-D Dynamic Programming (11 problems)
  {
    problemName: "Unique Paths",
    leetcodeNumber: 62,
    category: "2-D Dynamic Programming",
    difficulty: "Medium",
    pattern: "Grid DP / Combinatorics",
    solutionLink: "https://leetcode.com/problems/unique-paths/",
    notes: "dp[r][c] = dp[r+1][c] + dp[r][c+1]. Can be reduced to 1D row array."
  },
  {
    problemName: "Longest Common Subsequence",
    leetcodeNumber: 1143,
    category: "2-D Dynamic Programming",
    difficulty: "Medium",
    pattern: "2D Grid DP",
    solutionLink: "https://leetcode.com/problems/longest-common-subsequence/",
    notes: "If s1[i] == s2[j], 1 + dp[i+1][j+1]; else max(dp[i+1][j], dp[i][j+1])."
  },
  {
    problemName: "Best Time to Buy and Sell Stock with Cooldown",
    leetcodeNumber: 309,
    category: "2-D Dynamic Programming",
    difficulty: "Medium",
    pattern: "State Machine DP",
    solutionLink: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/",
    notes: "States: Buying, Selling, Cooldown."
  },
  {
    problemName: "Coin Change II",
    leetcodeNumber: 518,
    category: "2-D Dynamic Programming",
    difficulty: "Medium",
    pattern: "Unbounded Knapsack Combinations",
    solutionLink: "https://leetcode.com/problems/coin-change-ii/",
    notes: "dp[a] += dp[a - coin] for coin in coins."
  },
  {
    problemName: "Target Sum",
    leetcodeNumber: 494,
    category: "2-D Dynamic Programming",
    difficulty: "Medium",
    pattern: "Subset Sum Reduction DP",
    solutionLink: "https://leetcode.com/problems/target-sum/",
    notes: "Transform to finding subset with sum P = (target + totalSum) / 2."
  },
  {
    problemName: "Interleaving String",
    leetcodeNumber: 97,
    category: "2-D Dynamic Programming",
    difficulty: "Medium",
    pattern: "2D Grid Matching DP",
    solutionLink: "https://leetcode.com/problems/interleaving-string/",
    notes: "dp[i][j] checks if s1[i...] and s2[j...] form s3[i+j...]."
  },
  {
    problemName: "Longest Increasing Path in a Matrix",
    leetcodeNumber: 329,
    category: "2-D Dynamic Programming",
    difficulty: "Hard",
    pattern: "DFS with Memoization",
    solutionLink: "https://leetcode.com/problems/longest-increasing-path-in-a-matrix/",
    notes: "DFS memoized on (r, c) exploring 4 directions with strictly greater values."
  },
  {
    problemName: "Distinct Subsequences",
    leetcodeNumber: 115,
    category: "2-D Dynamic Programming",
    difficulty: "Hard",
    pattern: "2D Matching Count DP",
    solutionLink: "https://leetcode.com/problems/distinct-subsequences/",
    notes: "If s[i] == t[j], dp[i+1][j+1] + dp[i+1][j]; else dp[i+1][j]."
  },
  {
    problemName: "Edit Distance",
    leetcodeNumber: 72,
    category: "2-D Dynamic Programming",
    difficulty: "Medium",
    pattern: "Classic 2D Levenshtein DP",
    solutionLink: "https://leetcode.com/problems/edit-distance/",
    notes: "1 + min(insert, delete, replace) when characters differ."
  },
  {
    problemName: "Burst Balloons",
    leetcodeNumber: 312,
    category: "2-D Dynamic Programming",
    difficulty: "Hard",
    pattern: "Interval DP",
    solutionLink: "https://leetcode.com/problems/burst-balloons/",
    notes: "Pick balloon k as the LAST balloon to burst in interval (left, right)."
  },
  {
    problemName: "Regular Expression Matching",
    leetcodeNumber: 10,
    category: "2-D Dynamic Programming",
    difficulty: "Hard",
    pattern: "2D Regex Parsing DP",
    solutionLink: "https://leetcode.com/problems/regular-expression-matching/",
    notes: "Handle '*' by taking 0 occurrences or 1 occurrence if preceding character matches."
  },

  // 15. Greedy (8 problems)
  {
    problemName: "Maximum Subarray",
    leetcodeNumber: 53,
    category: "Greedy",
    difficulty: "Medium",
    pattern: "Kadane's Algorithm",
    solutionLink: "https://leetcode.com/problems/maximum-subarray/",
    notes: "Reset running sum to 0 if it drops below 0."
  },
  {
    problemName: "Jump Game",
    leetcodeNumber: 55,
    category: "Greedy",
    difficulty: "Medium",
    pattern: "Backward Goal Post / Max Reach",
    solutionLink: "https://leetcode.com/problems/jump-game/",
    notes: "Track furthest reachable index or shift goal post leftwards from n-1."
  },
  {
    problemName: "Jump Game II",
    leetcodeNumber: 45,
    category: "Greedy",
    difficulty: "Medium",
    pattern: "BFS Window / Greedy Jumps",
    solutionLink: "https://leetcode.com/problems/jump-game-ii/",
    notes: "Level-order window: jump when reaching end of current reach window."
  },
  {
    problemName: "Gas Station",
    leetcodeNumber: 134,
    category: "Greedy",
    difficulty: "Medium",
    pattern: "Running Deficit Reset",
    solutionLink: "https://leetcode.com/problems/gas-station/",
    notes: "If total gas < total cost, impossible. Otherwise start candidate after deepest dip."
  },
  {
    problemName: "Hand of Straights",
    leetcodeNumber: 846,
    category: "Greedy",
    difficulty: "Medium",
    pattern: "Min Heap / Ordered Frequency",
    solutionLink: "https://leetcode.com/problems/hand-of-straights/",
    notes: "Process minimum available card, ensure groupSize consecutive cards exist."
  },
  {
    problemName: "Merge Triplets to Form Target Triplet",
    leetcodeNumber: 1899,
    category: "Greedy",
    difficulty: "Medium",
    pattern: "Greedy Filtering",
    solutionLink: "https://leetcode.com/problems/merge-triplets-to-form-target-triplet/",
    notes: "Discard triplets where any element exceeds target, then check match on remaining."
  },
  {
    problemName: "Partition Labels",
    leetcodeNumber: 763,
    category: "Greedy",
    difficulty: "Medium",
    pattern: "Last Occurrence Interval",
    solutionLink: "https://leetcode.com/problems/partition-labels/",
    notes: "Record last index of each character. Extend partition boundary to max last index."
  },
  {
    problemName: "Valid Parenthesis String",
    leetcodeNumber: 678,
    category: "Greedy",
    difficulty: "Medium",
    pattern: "Min / Max Open Parentheses Range",
    solutionLink: "https://leetcode.com/problems/valid-parenthesis-string/",
    notes: "Track range of possible open parentheses [cmin, cmax]."
  },

  // 16. Intervals (6 problems)
  {
    problemName: "Insert Interval",
    leetcodeNumber: 57,
    category: "Intervals",
    difficulty: "Medium",
    pattern: "Linear Sweep & Merge",
    solutionLink: "https://leetcode.com/problems/insert-interval/",
    notes: "Add all intervals before newInterval, merge overlapping, add remaining."
  },
  {
    problemName: "Merge Intervals",
    leetcodeNumber: 56,
    category: "Intervals",
    difficulty: "Medium",
    pattern: "Sort by Start Time",
    solutionLink: "https://leetcode.com/problems/merge-intervals/",
    notes: "Sort by start. If current start <= last end, merge by updating end = max(end1, end2)."
  },
  {
    problemName: "Non-overlapping Intervals",
    leetcodeNumber: 435,
    category: "Intervals",
    difficulty: "Medium",
    pattern: "Greedy Interval Scheduling",
    solutionLink: "https://leetcode.com/problems/non-overlapping-intervals/",
    notes: "Sort by end time. Always keep the interval that finishes earlier."
  },
  {
    problemName: "Meeting Rooms",
    leetcodeNumber: 252,
    category: "Intervals",
    difficulty: "Easy",
    pattern: "Sort & Overlap Check",
    solutionLink: "https://leetcode.com/problems/meeting-rooms/",
    notes: "Sort by start time. Return false if intervals[i][0] < intervals[i-1][1]."
  },
  {
    problemName: "Meeting Rooms II",
    leetcodeNumber: 253,
    category: "Intervals",
    difficulty: "Medium",
    pattern: "Min Heap / Chronological Events",
    solutionLink: "https://leetcode.com/problems/meeting-rooms-ii/",
    notes: "Sort start and end arrays separately or use min heap of end times."
  },
  {
    problemName: "Minimum Interval to Include Each Query",
    leetcodeNumber: 1851,
    category: "Intervals",
    difficulty: "Hard",
    pattern: "Sorted Queries + Min Heap",
    solutionLink: "https://leetcode.com/problems/minimum-interval-to-include-each-query/",
    notes: "Sort intervals and queries. Push valid intervals into min heap sorted by size."
  },

  // 17. Math & Geometry (8 problems)
  {
    problemName: "Rotate Image",
    leetcodeNumber: 48,
    category: "Math & Geometry",
    difficulty: "Medium",
    pattern: "Transpose & Reflect",
    solutionLink: "https://leetcode.com/problems/rotate-image/",
    notes: "Transpose matrix (swap matrix[i][j] with matrix[j][i]), then reverse each row."
  },
  {
    problemName: "Spiral Matrix",
    leetcodeNumber: 54,
    category: "Math & Geometry",
    difficulty: "Medium",
    pattern: "4-Boundary Shrinking",
    solutionLink: "https://leetcode.com/problems/spiral-matrix/",
    notes: "Traverse top, right, bottom, left while shrinking boundaries (top++, right--, etc.)."
  },
  {
    problemName: "Set Matrix Zeroes",
    leetcodeNumber: 73,
    category: "Math & Geometry",
    difficulty: "Medium",
    pattern: "In-Place First Row/Col Flags",
    solutionLink: "https://leetcode.com/problems/set-matrix-zeroes/",
    notes: "Use first row and column as flags to achieve O(1) extra space."
  },
  {
    problemName: "Happy Number",
    leetcodeNumber: 202,
    category: "Math & Geometry",
    difficulty: "Easy",
    pattern: "Floyd's Cycle Detection / Set",
    solutionLink: "https://leetcode.com/problems/happy-number/",
    notes: "Sum square of digits until 1 or cycle detected with fast/slow pointers."
  },
  {
    problemName: "Plus One",
    leetcodeNumber: 66,
    category: "Math & Geometry",
    difficulty: "Easy",
    pattern: "Carry Simulation",
    solutionLink: "https://leetcode.com/problems/plus-one/",
    notes: "Add one starting from last digit, propagate carry."
  },
  {
    problemName: "Pow(x, n)",
    leetcodeNumber: 50,
    category: "Math & Geometry",
    difficulty: "Medium",
    pattern: "Binary Exponentiation",
    solutionLink: "https://leetcode.com/problems/powx-n/",
    notes: "Divide and conquer power calculation in O(log n) time."
  },
  {
    problemName: "Multiply Strings",
    leetcodeNumber: 43,
    category: "Math & Geometry",
    difficulty: "Medium",
    pattern: "Columnar Multiplication",
    solutionLink: "https://leetcode.com/problems/multiply-strings/",
    notes: "num1[i] * num2[j] goes into positions [i + j, i + j + 1]."
  },
  {
    problemName: "Detect Squares",
    leetcodeNumber: 2013,
    category: "Math & Geometry",
    difficulty: "Medium",
    pattern: "Hash Map of Points",
    solutionLink: "https://leetcode.com/problems/detect-squares/",
    notes: "For query (x, y), look for diagonal points with equal width and height."
  },

  // 18. Bit Manipulation (7 problems)
  {
    problemName: "Single Number",
    leetcodeNumber: 136,
    category: "Bit Manipulation",
    difficulty: "Easy",
    pattern: "XOR Accumulation",
    solutionLink: "https://leetcode.com/problems/single-number/",
    notes: "XOR of duplicate numbers is 0. XOR all elements to find single number."
  },
  {
    problemName: "Number of 1 Bits",
    leetcodeNumber: 191,
    category: "Bit Manipulation",
    difficulty: "Easy",
    pattern: "Brian Kernighan's Algorithm",
    solutionLink: "https://leetcode.com/problems/number-of-1-bits/",
    notes: "n = n & (n - 1) clears lowest set bit in each step."
  },
  {
    problemName: "Counting Bits",
    leetcodeNumber: 338,
    category: "Bit Manipulation",
    difficulty: "Easy",
    pattern: "Bit DP",
    solutionLink: "https://leetcode.com/problems/counting-bits/",
    notes: "dp[i] = dp[i >> 1] + (i & 1)."
  },
  {
    problemName: "Reverse Bits",
    leetcodeNumber: 190,
    category: "Bit Manipulation",
    difficulty: "Easy",
    pattern: "Bit Shifting Loop",
    solutionLink: "https://leetcode.com/problems/reverse-bits/",
    notes: "Extract bit with (n >> i) & 1 and place at (31 - i)."
  },
  {
    problemName: "Missing Number",
    leetcodeNumber: 268,
    category: "Bit Manipulation",
    difficulty: "Easy",
    pattern: "XOR / Gauss Formula",
    solutionLink: "https://leetcode.com/problems/missing-number/",
    notes: "XOR all indices 0...n with all elements in nums."
  },
  {
    problemName: "Sum of Two Integers",
    leetcodeNumber: 371,
    category: "Bit Manipulation",
    difficulty: "Medium",
    pattern: "Bitwise Adder (XOR + AND Carry)",
    solutionLink: "https://leetcode.com/problems/sum-of-two-integers/",
    notes: "sum = a ^ b, carry = (a & b) << 1 until carry is 0."
  },
  {
    problemName: "Reverse Integer",
    leetcodeNumber: 7,
    category: "Bit Manipulation",
    difficulty: "Medium",
    pattern: "Digit Modulo + Overflow Check",
    solutionLink: "https://leetcode.com/problems/reverse-integer/",
    notes: "Extract digits with % 10, check 32-bit signed integer overflow before multiplying by 10."
  }
];

const categories = [
  "Arrays & Hashing",
  "Two Pointers",
  "Sliding Window",
  "Stack",
  "Binary Search",
  "Linked List",
  "Trees",
  "Tries",
  "Heap / Priority Queue",
  "Backtracking",
  "Graphs",
  "Advanced Graphs",
  "1-D Dynamic Programming",
  "2-D Dynamic Programming",
  "Greedy",
  "Intervals",
  "Math & Geometry",
  "Bit Manipulation"
];

module.exports = {
  neetcode150,
  categories
};
