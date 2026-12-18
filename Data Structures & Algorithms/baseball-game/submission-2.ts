class Solution {
    /**
     * @param {string[]} operations
     * @return {number}
     */
    calPoints(operations: string[]): number {
        let score_stack = [];
        for (let i of operations) {
            if (i == "+") {
                score_stack.push(
                    score_stack[score_stack.length - 1] + score_stack[score_stack.length - 2],
                );
            }
            else if(i=="D"){
                score_stack.push(score_stack[score_stack.length-1]*2)
            }
            else if(i=="C"){
                score_stack.pop()
            }else{
                score_stack.push(+i)
            }
        }
        return score_stack.reduce((sum,i)=>i+sum,0)
    }
}
