class FreqStack {
    private map;
    private stack: number[];
    constructor() {
        this.map = new Map();
        this.stack = [];
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val: number): void {
        this.stack.push(val);
        this.map.set(val, this.map.has(val) ? this.map.get(val) + 1 : 1);
        // console.log("Push :", this.stack);
    }

    /**
     * @return {number}
     */
    pop(): number {
        const maxFreq = Math.max(...this.map.values());
        let mostFrequent = -1;
        let lastIndex = -1;

        for (const [val, count] of this.map.entries()) {
            if (count === maxFreq) {
                const idx = this.stack.lastIndexOf(val);
                if (idx > lastIndex) {
                    lastIndex = idx;
                    mostFrequent = val;
                }
            }
        }

        if (lastIndex !== -1) {
            this.stack.splice(lastIndex, 1);
            this.map.set(mostFrequent, this.map.get(mostFrequent)! - 1);
        }

        return mostFrequent;
    }
}

/**
 * Your FreqStack object will be instantiated and called as such:
 * var obj = new FreqStack()
 * obj.push(val)
 * var param_2 = obj.pop()
 */
