/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {boolean}
     */
    hasCycle(head: ListNode | null): boolean {
        let set = new Set
        set.add(head)
        while(head){
            if(set.has(head.next)) return true
            set.add(head.next)
            head = head.next
        }
        return false
    }
}
