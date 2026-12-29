class Solution {
    /**
     * @param {number} x
     * @return {number}
     */
    // mySqrt(x: number): number {
    //     if (x === 0) {
    //         return 0;
    //     }

    //     let res = 1;
    //     for (let i = 1; i <= x; i++) {
    //         if (i * i > x) {
    //             return res;
    //         }
    //         res = i;
    //     }

    //     return res;
    // }


    mySqrt(x: number): number {
        let l = 0,
            r = x;
        let res = 0;

        while (l <= r) {
            const m = Math.floor(l + (r - l) / 2);
            if (m * m > x) {
                r = m - 1;
            } else if (m * m < x) {
                l = m + 1;
                res = m;
            } else {
                return m;
            }
        }

        return res;
    }
}
