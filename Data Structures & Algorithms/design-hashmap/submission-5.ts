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
        const index = key % this.size;
        const i = this.keys[index].indexOf(key);
        if (i !== -1) {
            this.values[index][i] = value;
        } else {
            this.keys[index].push(key);
            this.values[index].push(value);
        }
    }

    get(key: number): number {
        const index = key % this.size;
        const i = this.keys[index].indexOf(key);
        return i !== -1 ? this.values[index][i] : -1;
    }

    remove(key: number): void {
        const index = key % this.size;
        const keysBucket = this.keys[index];
        const valuesBucket = this.values[index];
        const i = keysBucket.indexOf(key);
        if (i !== -1) {
            const last = keysBucket.length - 1;
            keysBucket[i] = keysBucket[last];
            valuesBucket[i] = valuesBucket[last];
            keysBucket.pop();
            valuesBucket.pop();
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
