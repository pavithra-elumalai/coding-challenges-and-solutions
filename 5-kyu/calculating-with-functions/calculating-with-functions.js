    };
}
​
function minus(num) {
    return function(number) {
        return number - num;
    };
}
​
function times(num) {
    return function(number) {
        return number * num;
    };
}
​
function dividedBy(num) {
    return function(number) {
        return Math.floor(number / num);
    };
}
​
​