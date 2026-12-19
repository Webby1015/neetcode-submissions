class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target: number, position: number[], speed: number[]): number {
        if(position.length==1) return 1
        let pos_sped = [];
        let stack = []
        let times = [];
        for (let i = 0; i < speed.length; i++) {
            pos_sped.push([position[i], speed[i]]);
        }
        pos_sped.sort((a, b) => b[0] - a[0]);
        for (let i = 0; i < pos_sped.length; i++) {
            let time = (target - pos_sped[i][0]) / pos_sped[i][1];
            times.push(time)
        }

        for(let i of times){
            if(stack.length==0 || i > stack[stack.length-1]){
                stack.push(i)
            }
        }
        return stack.length;
    }
}
