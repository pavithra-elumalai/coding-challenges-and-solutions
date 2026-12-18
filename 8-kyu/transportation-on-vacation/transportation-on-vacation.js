function rentalCarCost(d) {
  // Your solution here
    const everyDayCost=40;
  return checkDays = d<=2 ? everyDayCost*d : 
                     d>=7 ? (everyDayCost*d-50) :
                     d>=3 ? (everyDayCost*d-20) : 
                     "Invalid" 
}