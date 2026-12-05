class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */

    // brute force linear search O(n)
    // searchInsert(nums: number[], target: number): number {
    //     let i = 0;
    //     while (i < nums.length) {
    //         if(nums[i]>=target) return i
    //         // else if(nums[i]==target) return i
    //         i++;
    //     }
    //     return nums.length
    // }

    // searchInsert(nums: number[], target: number): number {
    //     let left = 0;
    //     let right = nums.length - 1;
    //     let middle = Math.floor((left+right)/2)
    //     while (left <= right) {
    //         // console.log(middle)
    //         // console.log(nums[left],nums[middle],nums[right],'----->',target)
    //         middle = Math.floor((left+right)/2)
    //         if(nums[middle]==target) return middle
    //         else if(target>nums[middle]) left = middle +1
    //         else if(target<nums[middle]) right = middle -1
    //     }
    //     return left
    // }

    searchInsert(nums: number[], target: number): number {
        let l = 0,
            r = nums.length;
        while (l < r) {
            let m = l + Math.floor((r - l) / 2);
            if (nums[m] >= target) {
                r = m;
            } else {
                l = m + 1;
            }
        }
        return l;
    }
}
