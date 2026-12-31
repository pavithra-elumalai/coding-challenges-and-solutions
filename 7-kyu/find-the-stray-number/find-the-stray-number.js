function stray(numbers) {
  return Number(numbers.filter(num => 
    numbers.indexOf(num) === numbers.lastIndexOf(num)
))
}