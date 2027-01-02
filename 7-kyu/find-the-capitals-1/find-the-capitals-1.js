var capitals = function (word) {
  return word.split("").map((char, index) => {
  return char.charCodeAt(0) >= 65 && char.charCodeAt(0) <= 90 ? index : -1;
}).filter(index => index !== -1);
};