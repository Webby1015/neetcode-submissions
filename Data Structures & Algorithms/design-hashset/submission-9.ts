class MyHashSet {
    private data: number[][]
    private size: number
    constructor() {
        this.size = 769
        this.data = Array.from({ length: this.size }, () => [])
    }

    /**
     * @param {number} key
     * @return {void}
     */
    add(key: number): void {
        let i = key % this.size
        if (!this.data[i].includes(key)) this.data[i].push(key)
    }

    /**
     * @param {number} key
     * @return {void}
     */
    remove(key: number): void {
        let i = key % this.size
        this.data[i] = this.data[i].filter(item => item !== key)
    }
    /**
     * @param {number} key
     * @return {boolean}
     */
    contains(key: number): boolean {
        let i = key % this.size
        if (this.data[i].includes(key)) return true
        return false
    }
}

/**
 * Your MyHashSet object will be instantiated and called as such:
 * var obj = new MyHashSet()
 * obj.add(key)
 * obj.remove(key)
 * var param_3 = obj.contains(key)
 */


 