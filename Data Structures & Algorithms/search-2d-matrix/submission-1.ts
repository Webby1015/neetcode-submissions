class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {
        let left = 0;
        let right = matrix.length - 1;
        let m = matrix[0].length;
        while (left <= right) {
            let middle = Math.floor((left + right) / 2);
            if (target >= matrix[middle][0] && target <= matrix[middle][m - 1]) {
                return this.search(matrix[middle], target);
            } else if (target > matrix[middle][0]) left = middle + 1;
            else if (target < matrix[middle][m - 1]) right = middle - 1;
        }
        return false;
    }

    search(nums: number[], target: number): boolean {
        let left = 0;
        let right = nums.length - 1;
        while (left <= right) {
            let middle = Math.floor((left + right) / 2);
            if (nums[middle] == target) return true;
            else if (target > nums[middle]) left = middle + 1;
            else if (target < nums[middle]) right = middle - 1;
        }
        return false;
    }
}
