/**
 Do not return anything, modify nums in-place instead.
 */
function nextPermutation(nums: number[]): void {
    let index1 = -1
    let index2 = -1

    for (let i = nums.length - 2; i >= 0; i--) {
        if (nums[i] < nums[i + 1]) {
            index1 = i
            break
        }
    }

    if (index1 === -1) {
        nums.reverse()
        return
    }

    for (let j = nums.length - 1; j >= index1; j--) {
        if (nums[j] > nums[index1]) {
            index2 = j
            break
        }
    }

    [nums[index1], nums[index2]] = [nums[index2], nums[index1]]

    const reversed = nums.splice(index1 + 1).reverse()
    nums.splice(index1 + 1, 0, ...reversed)


};

// pattern recognition - 
// 1. Constraint -> The nums length is small so recursion is possible. Since I am only allowed constant extra memory I can't build the array. I just need to use the algorithm to find the next match.
// 2. input -> 
