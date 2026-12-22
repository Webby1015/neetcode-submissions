class MyHashMap {
    private keys: number[][];
    private values: number[][];
    private size: number;
    constructor() {
        this.size = 769;
        this.keys = Array.from({ length: this.size }, () => []);
        this.values = Array.from({ length: this.size }, () => []);
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key: number, value: number): void {
        let index = key % this.size;
        if (this.keys[index].includes(key)) {
            let i = this.keys[index].indexOf(key);
            this.values[index][i] = value;
        } else {
            this.keys[index].push(key);
            this.values[index].push(value);
        }
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key: number): number {
        let index = key % this.size;
        if (this.keys[index].includes(key)) {
            let i = this.keys[index].indexOf(key);
            return this.values[index][i];
        }
        return -1;
    }

    /**
     * @param {number} key
     * @return {void}
     */
    remove(key: number): void {
        let index = key % this.size;
        if (this.keys[index].includes(key)) {
            let i = this.keys[index].indexOf(key);
            this.keys[index].splice(i,1)
            this.values[index].splice(i,1)
        }
    }
}

/**
 * Your MyHashMap object will be instantiated and called as such:
 * var obj = new MyHashMap()
 * obj.put(key,value)
 * var param_2 = obj.get(key)
 * obj.remove(key)
 */
