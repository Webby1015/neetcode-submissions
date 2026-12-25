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
    preorderTraversal(root: TreeNode | null): number[] {
        if (root == null) return [];
        let stack = [root];
        let res = [];
        while (stack.length > 0) {
            let curr = stack.pop();
            res.push(curr.val);
            if (curr.right) stack.push(curr.right);
            if (curr.left) stack.push(curr.left);
        }
        return res;
    }
}
