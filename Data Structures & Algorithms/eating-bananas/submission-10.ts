class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles: number[], h: number): number {
        const max = Math.max(...piles);
        let res = max;
        let low_speed = 1;
        let high_right = max;
        while (low_speed<=high_right) {
            let avg_speed = low_speed + Math.floor((high_right - low_speed) / 2);
            let time = this.timeToEat(piles, avg_speed);
            if (time <= h) {
                high_right = avg_speed - 1;
                res = Math.min(res, avg_speed);
            } else {
                low_speed = avg_speed + 1;
            }
        }
        return res;
    }

    timeToEat(piles: number[], speed: number): number {
        let hours = 0;
        for (let i of piles) {
            let hour = Math.ceil(i / speed);
            hours += hour;
        }
        return hours;
    }
}
