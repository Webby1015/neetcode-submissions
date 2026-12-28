class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    // Brute force O(n^2)
    // hasDuplicate(nums: number[]): boolean {
    //     for (let i = 0; i < nums.length; i++) {
    //         for (let j = i + 1; j < nums.length; j++) {
    //             if (nums[i] == nums[j]) return true;
    //         }
    //     }
    //     return false;
    // }

    // Sorting O(nlogn)
    // hasDuplicate(nums: number[]): boolean {
    //     nums.sort((a,b)=>a-b);
    //     for (let i = 1; i < nums.length; i++) {
    //         if (nums[i] == nums[i - 1]) return true;
    //     }
    //     return false;
    // }

    // HashSetSize O(n) O(n)
    // hasDuplicate(nums: number[]): boolean {
    //     return new Set(nums).size !== nums.length;
    // }

    // HashSet Optimal  O(n) O(n)
    hasDuplicate(nums: number[]): boolean {
        const num_count: Set<Number> = new Set();
        for (let i of nums) {
            if (num_count.has(i)) return true;
            num_count.add(i);
        }
        return false;
    }
}
