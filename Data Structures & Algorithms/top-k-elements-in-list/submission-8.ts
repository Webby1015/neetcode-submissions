class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */

    //  o(n) o(n)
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

    // bucket sort
    // make a frequency map
    // make a an array of array having nums.length elemetns 
    // (as that is the most a frequency can be)
    // by the number of frequency insert each element by how many times they appear
    // example 1 appears 3 times , we'll push 1 in 3rd array.
    // while returning 
    // we'll return all elements in each array from most frequency till k elements
    
    topKFrequent(nums: number[], k: number): number[] {
        const frequencyMap = new Map<number, number>();
        const freq: number[][] = Array.from({ length: nums.length + 1 }, () => []);
        let res = []
        for (const num of nums) {
            const currentCount = frequencyMap.get(num) ?? 0;
            frequencyMap.set(num, currentCount + 1);
        }

        // now we don't need to sort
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
