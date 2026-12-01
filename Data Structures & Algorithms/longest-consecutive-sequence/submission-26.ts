class Solution {
    // O(n^2) TLE
    // longestConsecutive(nums: number[]): number {
    //     let max_count = 0;
    //     const store = new Set<number>(nums);

    //     for (let num of nums) {
    //         let count = 0,
    //             curr = num;
    //         while (store.has(curr)) {
    //             count++;
    //             curr++;
    //         }
    //         if(count>=max_count) max_count = count
    //     }
    //     return max_count;
    // }


    // O(nlogn) sorting
    longestConsecutive(nums: number[]): number {
        if (nums.length === 0) {
            return 0;
        }
        nums.sort((a, b) => a - b);
        let count =1 ;
        let max_count = 1;
        for(let i=1;i<nums.length;i++){
            if(nums[i]-nums[i-1]==1) count++
            else if(nums[i]==nums[i-1]) continue
            else count = 1
            if(count>max_count) max_count = count
        }
        return max_count;
    }


    /**
     * @param {number[]} nums
     * @return {number}
     */

    // longestConsecutive(nums: number[]): number {
    //     if (nums.length == 0) return 0;
    //     if (nums.length == 1) return 1;
    //     let c = 1;
    //     let max = 1;
    //     nums.sort((a, b) => a - b);
    //     for (let i = 0; i < nums.length - 1; i++) {
    //         if (nums[i + 1] - nums[i] == 1) c++;
    //         else if(nums[i + 1] - nums[i] > 0 ) c = 1;
    //         if(c>=max) max = c;
    //     }
    //     return max;
    // }

    // longestConsecutive(nums: number[]): number {
    //     const numSet = new Set<number>(nums);
    //     let longest = 0;

    //     for (let num of numSet) {
    //         if (!numSet.has(num - 1)) {
    //             let length = 1;
    //             while (numSet.has(num + length)) {
    //                 length++;
    //             }
    //             longest = Math.max(longest, length);
    //         }
    //     }
    //     return longest;
    // }
}
