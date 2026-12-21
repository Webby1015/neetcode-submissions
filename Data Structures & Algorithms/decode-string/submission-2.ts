class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    decodeString(s: string): string {
        let stack = [];
        for (let i of s) {
            if (i != "]") stack.push(i);
            else {
                let substr = "";
                while (stack[stack.length - 1] != "[") {
                    substr = stack.pop() + substr;
                }
                stack.pop();

                let k = "";
                while (stack.length > 0 && /^\d$/.test(stack[stack.length - 1])) {
                    k = stack.pop() + k;
                }
                stack.push(substr.repeat(+k));
            }
        }

        return stack.join("");
    }
}
