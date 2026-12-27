/**
 Do not return anything, modify nums1 in-place instead.
 */
function merge(nums1: number[], m: number, nums2: number[], n: number): void {
    // GO through the array nums1 and nums2 until m. If picking up m's element, don't do anything. If picking up n's element, replace it with m's and keep the second pointer there
    if (nums2.length === 0) return

    let secondPointer = 0

    for (let i = 0; i < m; i++) {
        if (nums1[i] <= nums2[secondPointer]) {
            // picking m's element, do nothing
        } else {
            // picking n's element
            // Swap, and then place the current element in the right place in nums2?
            [nums1[i], nums2[secondPointer]] = [nums2[secondPointer], nums1[i]]
            let tempPointer = secondPointer

            while (nums2[tempPointer] >= nums2[tempPointer + 1] && tempPointer < nums2.length) {
                [nums2[tempPointer], nums2[tempPointer + 1]] = [nums2[tempPointer + 1], nums2[tempPointer]]
                tempPointer++
            }
        }
    }

    for (let j = 0; j < nums2.length; j++) {
        nums1[m + j] = nums2[j]
    }
};