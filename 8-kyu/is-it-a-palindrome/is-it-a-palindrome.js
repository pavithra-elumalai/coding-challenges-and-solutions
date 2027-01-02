function isPalindrome(x) {
       x = x.toLowerCase();
  return x.split("").reverse().join("") === x;
}