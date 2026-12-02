class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */

    // this approach can have issues if the end of the string is same is joiner
    // encode(strs: string[]): string {
    //     let joiner = ">@*#*@<";
    //     const count = strs.length;
    //     const res = strs.join(joiner) + joiner + `${count}`;
    //     return res;
    // }
    // /**
    //  * @param {string} str
    //  * @returns {string[]}
    //  */
    // decode(str: string): string[] {
    //     let splitter = ">@*#*@<";
    //     const res = str.split(splitter)
    //     const count = +res.pop()
    //     if(count==0) return []
    //     return res;
    // }


    // This approach dones not have the sxame problem as we are checking from first #
    // since the string is always encoded the first # will always be the one we added.
    // and the length before that is to verify if the string aquired is correct size.
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs: string[]): string {
        const res: string[] = [];
        for (let s of strs) {
            res.push(String(s.length), '#', s);
        }
        return res.join('');
    }
    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        let res: string[] = [];
        let i = 0;
        while (i < str.length) {
            let j = i;
            while (str[j] !== '#') {
                j++;
            }
            let length = parseInt(str.substring(i, j));
            i = j + 1;
            j = i + length;
            res.push(str.substring(i, j));
            i = j;
        }
        return res;
    }
    
}