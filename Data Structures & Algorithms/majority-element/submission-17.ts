class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */

    // O(nlogn)
    // majorityElement(nums: number[]): number {
    //     if (nums.length === 1) return nums[0];
    //     let count = 0;
    //     const threshold = Math.floor(nums.length / 2);
    //     nums.sort((a,b)=>a-b)
    //     for(let i = 1;i<nums.length;i++){
    //         if(nums[i]==nums[i-1]) count++
    //         if(count >=threshold) return nums[i]
    //     }
    // }

    // since the majority element will always exist more then half of the array
    // so it must be present in the middle of the array.
    // O(nlogn)
    // majorityElement(nums: number[]): number {
    //     nums.sort();
    //     return nums[Math.floor(nums.length / 2)];
    // }

    // O(n) O(n)
    majorityElement(nums: number[]): number {
        if (nums.length === 1) return nums[0];
        const map = new Map<number, number>();
        const threshold = Math.floor(nums.length / 2);
        for (let i = 0; i < nums.length; i++) {
            if (map.has(nums[i])) {
                if (map.get(nums[i]) == threshold) return nums[i];
                map.set(nums[i], map.get(nums[i]) + 1);
            } else map.set(nums[i], 1);
        }
    }
}