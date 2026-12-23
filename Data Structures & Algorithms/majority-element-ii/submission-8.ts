class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    majorityElement(nums: number[]): number[] {
        const map = new Map<number, number>();
        const threshold = Math.floor(nums.length / 3);
        const res: number[] = [];

        for (const num of nums) {
            map.set(num, (map.get(num) ?? 0) + 1);
        }

        for (const [num, count] of map) {
            if (count > threshold) res.push(num);
        }

        return res;
    }
}
