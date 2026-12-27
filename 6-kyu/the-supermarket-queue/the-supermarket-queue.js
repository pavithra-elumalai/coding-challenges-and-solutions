function queueTime(customers, n) {
  let tills = Array(n).fill(0)
  for(let i=0;i<customers.length;i++){
    let minTills = tills.indexOf(Math.min(...tills))
    tills[minTills] += customers[i]
  }
  return Math.max(...tills)
}