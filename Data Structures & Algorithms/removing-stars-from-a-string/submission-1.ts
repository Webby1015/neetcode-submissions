class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    removeStars(s: string): string {
        let stack = []
        for(let i of s){
           if(i=='*'){
            stack.pop()
           }else{
            stack.push(i)
           }
        }
        return stack.join('')
    }
}
