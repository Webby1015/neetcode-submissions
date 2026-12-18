class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    makeGood(s: string): string {
        let stack = [];
        for (const ch of s) {
            const top = stack[stack.length - 1];
            if (top && Math.abs(top.charCodeAt(0) - ch.charCodeAt(0)) === 32) {
                stack.pop();
            } else {
                stack.push(ch);
            }
        }
        return stack.join("");
    }
}
