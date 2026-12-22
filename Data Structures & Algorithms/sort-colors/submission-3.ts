class Solution {
    /**
     * @param {number[]} nums
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    sortColors(nums: number[]): void {
        this.insertionSort(nums);
    }

    insertionSort(arr) {
        let n = arr.length;

        for (let i = 1; i < n; i++) {
            let current = arr[i];
            let j = i - 1;

            while (j >= 0 && arr[j] > current) {
                arr[j + 1] = arr[j];
                j--;
            }

            arr[j + 1] = current;
        }

        return arr;
    }
}
