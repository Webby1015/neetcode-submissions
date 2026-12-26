class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */

    // O(n*k) O(k)
    // longestCommonPrefix(strs: string[]): string {
    //     if(strs.length == 1) return strs[0]
    //     const common = strs.pop()
    //     let common_prefix = ""
    //     let i = 0
    //     while(i<common.length){
    //         for(let str of strs){
    //             if(common[i]==str[i]) continue
    //             else return common_prefix
    //         }
    //         common_prefix += common[i]
    //         i++
    //     }
    //     return common_prefix
    // }

    longestCommonPrefix(strs: string[]): string {
        for (let i = 0; i < strs[0].length; i++) {
            for (let s of strs) {
                if (i === s.length || s[i] !== strs[0][i]) {
                    return s.slice(0, i);
                }
            }
        }
        return strs[0];
    }
}
