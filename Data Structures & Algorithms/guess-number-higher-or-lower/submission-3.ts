/**
 * Forward declaration of guess API.
 * @param {number} num   your guess
 * @return 	     -1 if num is higher than the picked number
 *			      1 if num is lower than the picked number
 *               otherwise return 0
 * function guess(num) {}
 */

class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    guessNumber(n: number): number {
        let low = 1;
        let high = n;

        while (low <= high) {
            const mid = low + Math.floor((high - low) / 2);
            const hint = guess(mid);

            if (hint === 0) return mid;
            if (hint > 0) low = mid + 1;
            else high = mid - 1;
        }

        return -1;
    }
}
