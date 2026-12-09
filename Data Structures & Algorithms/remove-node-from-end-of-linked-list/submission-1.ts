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
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head: ListNode | null, n: number): ListNode {
        let curr = head;
        let size = 0;

        while (curr) {
            curr = curr.next;
            size++;
        }

        let remove_at = size - n;

        if (remove_at == 0) return head.next;

        curr = head;
        let i = 0;
        let prev = new ListNode(null);

        while (i < size) {
            if (i == remove_at) {
                if (curr.next != null) {
                    prev.next = curr.next;
                } else {
                    prev.next = null;
                }

                // console.log(prev.val, curr.val);
            }

            prev = curr;

            curr = curr.next;

            i++;
        }
        return head;
    }
}
