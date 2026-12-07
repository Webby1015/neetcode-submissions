class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles: number[], h: number): number {
        let max = Math.max(...piles);
        let k = 0
        if (h == piles.length) return max;
        let min_k = Infinity;
        while (k <= max) {
            let time = this.timeForSpeed(piles, k);
            // console.log(time)
            if (time <= h && min_k >= k) {
                min_k = k;
            }
            k++;
        }
        return min_k == Infinity ? 0 : min_k;
    }
    timeForSpeed(piles: number[], speed: number): number {
        let hours = 0;
        for (const pile of piles) {
            hours += Math.ceil(pile / speed);
        }
        return hours;
    }
}
