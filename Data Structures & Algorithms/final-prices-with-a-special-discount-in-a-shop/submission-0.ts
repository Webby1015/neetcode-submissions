class Solution {
    /**
     * @param {number[]} prices
     * @return {number[]}
     */
    finalPrices(prices: number[]): number[] {
        let index_stack = []
        let res = [...prices]
        for(let i=0;i<prices.length;i++){
            while (index_stack.length>0 && prices[index_stack[index_stack.length-1]]>=prices[i]){
                res[index_stack.pop()] -= prices[i]
            }
            index_stack.push(i)
        }
        return res
    }
}
