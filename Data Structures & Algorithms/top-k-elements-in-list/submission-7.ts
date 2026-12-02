class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */

    //  o(n)
    // topKFrequent(nums: number[], k: number): number[] {
    //     const frequencyMap = new Map<number, number>();
    //     const res = []
    //     for (const num of nums) {
    //         const currentCount = frequencyMap.get(num) ?? 0;
    //         frequencyMap.set(num, currentCount + 1);
    //     }

    //     const sortedEntries = [...frequencyMap.entries()].sort((a, b) => b[1] - a[1]);

    //     return sortedEntries.slice(0, k).map(([num]) => num);
    // }

    topKFrequent(nums: number[], k: number): number[] {
        const frequencyMap = new Map<number, number>();
        const freq: number[][] = Array.from({ length: nums.length + 1 }, () => []);
        let res = []
        for (const num of nums) {
            const currentCount = frequencyMap.get(num) ?? 0;
            frequencyMap.set(num, currentCount + 1);
        }
        for(let [i,j] of frequencyMap.entries()){
            freq[j].push(i)
        }

        for(let i = freq.length-1;i>=0;i--){
            if(k==0) break
            for( let j of freq[i]){
                res.push(j)
                k--
            }
        }

        return res;
    }
}
