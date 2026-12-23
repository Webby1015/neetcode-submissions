class Solution {
    // O(n^2) O(1) TLE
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


    // O(nlogn) O(1) sorting
    longestConsecutive(nums: number[]): number {
        if (nums.length == 0) return 0;
        if (nums.length == 1) return 1;
        let c = 1;
        let max = 1;
        nums.sort((a, b) => a - b);
        for (let i = 0; i < nums.length - 1; i++) {
            if (nums[i + 1] - nums[i] == 1) c++;
            else if(nums[i + 1] - nums[i] > 0 ) c = 1;
            if(c>=max) max = c;
        }
        return max;
    }

    // O(n) O(n)
    // we are skipping all the elemetns that are already part of a sequence,
    // so we have to check each element only once.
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
