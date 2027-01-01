class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */

    // O(n)
    // findMin(nums: number[]): number {
    //     return Math.min(...nums)
    // }

    // findMin(nums: number[]): number {
    //     let left = 0;
    //     let right = nums.length - 1;
    //     let res = nums[left];

    //     while (left <= right) {
    //         // console.log("Left :",left,"Right :",right,"Res :",res)
    //         if (nums[left] < nums[right]) {
    //             // console.log("updating res:",res,nums[left])
    //             res = Math.min(res, nums[left]);
    //             break;
    //         }

    //         let middle = left + Math.floor((right-left) / 2);
    //         // console.log("updating res:",res,nums[middle])
    //         res = Math.min(res, nums[middle]);
    //         if (nums[middle] >= nums[left]) {
    //             left = middle + 1;
    //         } else if(nums[middle] < nums[left]) {
    //             right = middle - 1;
    //         }
    //     }
    //     return res;
    // }

    findMin(nums: number[]): number {
        let l = 0;
        let r = nums.length - 1;

        while (l < r) {
            const m = Math.floor((l + r) / 2);
            if (nums[m] > nums[r]) {
                l = m + 1;
            } else {
                r = m;
            }
        }
        return nums[l];
    }
}
