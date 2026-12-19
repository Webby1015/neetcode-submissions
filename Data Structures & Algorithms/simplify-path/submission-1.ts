class Solution {
    /**
     * @param {string} path
     * @return {string}
     */
    simplifyPath(path: string): string {
        let fullpath = path.split("/");
        let stack = [];
        let res = "/";
        for (let i of fullpath) {
            if (i != "") {
                if (i.includes(".") && i.length <= 2) {
                    if (i.length == 2) {
                        stack.pop();
                    }
                } else stack.push(i);
            }
        }
        return (res += stack.join("/"));
    }
}
