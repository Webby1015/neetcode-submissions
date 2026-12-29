class Solution {
    /**
     * @param {number[]} weights
     * @param {number} days
     * @return {number}
     */

    // without binery search
    // shipWithinDays(weights: number[], days: number): number {
    //     let min_limit = Math.ceil(weights.reduce((s, c) => s + c, 0) / days);
    //     let max_weight = Math.max(...weights);
    //     let start = Math.max(min_limit, max_weight);
    //     let days_to_ship = this.daysToCarry(weights, start);
    //     while(days_to_ship>days){
    //         start++
    //         days_to_ship = this.daysToCarry(weights, start);
    //     }
    //     return start;
    // }

    // daysToCarry(weights: number[], weight_limit: number): number {
    //     let days = 0;
    //     let i = 0;
    //     while (i < weights.length) {
    //         let temp = weight_limit;
    //         while(temp>=0){
    //             temp-=weights[i]
    //             i++
    //         }
    //         if(temp<0){
    //             i--;
    //         }
    //         days++
    //     }
    //     return days;
    // }

    shipWithinDays(weights: number[], days: number): number {
        let right = weights.reduce((s, c) => s + c, 0);
        let min_limit = Math.ceil(right / days);
        let max_weight = Math.max(...weights);
        let left = Math.max(min_limit, max_weight);
        while (left <= right) {
            const middle = left + Math.floor((right - left) / 2);
            const days_to_ship = this.daysToCarry(weights, middle);

            if (days_to_ship <= days) {
                right = middle - 1;
            } else {
                left = middle + 1;
            }
        }
        return left;
    }

    daysToCarry(weights: number[], weight_limit: number): number {
        let days = 0;
        let i = 0;
        while (i < weights.length) {
            let temp = weight_limit;
            while (temp >= 0) {
                temp -= weights[i];
                i++;
            }
            if (temp < 0) {
                i--;
            }
            days++;
        }
        return days;
    }
}
