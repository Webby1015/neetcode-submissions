class Solution {
    /**
     * @param {string[]} logs
     * @return {number}
     */
    minOperations(logs: string[]): number {
        let stack = []
        for(let i of logs){
            if(i=="../"){
                if(stack.length>0) stack.pop()
            } 
            else if(i=="./") continue
            else stack.push(i)
        }
        return stack.length
    }
}
