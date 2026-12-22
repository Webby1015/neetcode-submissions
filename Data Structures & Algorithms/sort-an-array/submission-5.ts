class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */

    sortArray(nums: number[]): number[] {
        return this.mergeSort(nums);
    }

    mergeSort(arr: number[]): number[] {
        if (arr.length <= 1) {
            return arr;
        }

        let mid = Math.floor(arr.length / 2);
        let leftHalf = arr.slice(0, mid);
        let rightHalf = arr.slice(mid);

        let sortedLeft = this.mergeSort(leftHalf);
        let sortedRight = this.mergeSort(rightHalf);

        return this.merge(sortedLeft, sortedRight);
    }

    merge(left: number[], right: number[]): number[] {
        let result: number[] = [];
        let i = 0;
        let j = 0;

        while (i < left.length && j < right.length) {
            if (left[i] <= right[j]) {
                result.push(left[i]);
                i++;
            } else {
                result.push(right[j]);
                j++;
            }
        }

        while (i < left.length) {
            result.push(left[i]);
            i++;
        }

        while (j < right.length) {
            result.push(right[j]);
            j++;
        }

        return result;
    }
}
