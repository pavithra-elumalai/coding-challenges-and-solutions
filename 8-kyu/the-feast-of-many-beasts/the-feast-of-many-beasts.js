function feast(beast, dish) {
 const checkAnimal = beast.slice(0,1)+beast.slice(-1)
    const checkDish = dish.slice(0,1)+dish.slice(-1)
    return checkAnimal===checkDish
}