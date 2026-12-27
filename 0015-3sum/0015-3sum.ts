function threeSum(nums: number[]): number[][] {
    const result: number[][] = []
    nums.sort((a, b) => a - b) // O(nlogn)

    for (let i = 0; i < nums.length; i++) { // O(n^2)
        if (nums[i] > 0) break
        if (i > 0 && nums[i] === nums[i - 1]) continue
        let l = i + 1
        let r = nums.length - 1
        while (l < r) {
            let sum = nums[i] + nums[l] + nums[r]
            if (sum === 0) {
                result.push([nums[i], nums[l], nums[r]])
                l++
                r--
                while (l < r && nums[l] === nums[l - 1]) l++
                while (l < r && nums[r] === nums[r + 1]) r--
            } else if (sum < 0) {
                l++
            } else {
                r--
            }
        }
    }


    return result
};

// Lessons learned
// 1. My solution was correct and you don't always need to think of a whole new approach for optimizations
// 2. Simple skipping of characters and removing string concatenation can also improve performance.



// Pattern recognition
// 1. Constraint analysis -> nums.length is 3000, this can exponentially increase if taken with brute force or recursion. So none of them can be possible here
// Either two pointer, DP, greedy
// 2. Output Analysis -> return numbers and not a combination. 