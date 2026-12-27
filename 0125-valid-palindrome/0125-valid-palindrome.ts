function isPalindrome(s: string): boolean {

    const isAlphanumeric = (str) => /^[a-z0-9]+$/i.test(str);

    let l = 0
    let r = s.length - 1
    while (l < r) {
        while (!isAlphanumeric(s[l]) && l < r) {
            l++
        }
        while (!isAlphanumeric(s[r]) && r > l) {
            r--
        }
        if (s[l].toLowerCase() !== s[r].toLowerCase()) {
            return false
        }
        l++
        r--
    }

    return true

};