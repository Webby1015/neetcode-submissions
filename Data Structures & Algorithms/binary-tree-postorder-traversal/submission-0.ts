/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */
class Solution {
    /**
     * @param {TreeNode} root
     * @return {number[]}
     */
    postorderTraversal(root: TreeNode | null): number[] {
        if (root === null) return [];
        let stack = [root];
        let result = [];
        while (stack.length > 0) {
            let current = stack.pop();
            result.push(current.val);
            // Push left first so right is popped before left (Root -> Right -> Left), then reverse
            if (current.left) stack.push(current.left);
            if (current.right) stack.push(current.right);
        }
        return result.reverse();
    }
}
