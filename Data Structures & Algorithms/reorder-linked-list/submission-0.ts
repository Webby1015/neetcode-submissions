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
     * @return {void}
     */
    reorderList(head: ListNode | null): void {
        let curr = head;
        let first = new ListNode(null);
        let second = new ListNode(null);
        let fh = first;
        let sh = second;
        let size = 0;
        let i = 1;

        while (curr) {
            curr = curr.next;
            size++;
        }

        curr = head;

        while (curr) {
            if (i <= Math.ceil(size / 2)) {
                fh.next = curr;
                fh = fh.next;
            } else {
                sh.next = curr;
                sh = sh.next;
            }
            curr = curr.next;
            i++;
        }

        fh.next = null;
        sh.next = null;
        first = first.next;
        second = second.next;
        second = this.reverse(second);

        curr = new ListNode(null);
        i = 1;

        while (i <= size) {
            if (i % 2 == 0) {
                curr.next = second;
                second = second.next
            } else {
                curr.next = first;
                first = first.next
            }
            curr = curr.next;
            i++;
        }

        // console.log(res);
    }

    reverse(head: ListNode | null): ListNode {
        let prev = null;
        while (head) {
            let next = head.next;
            head.next = prev;
            prev = head;
            head = next;
        }
        return prev;
    }
}
