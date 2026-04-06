let history = []

function add(a,b){
    let result = a + b;
    history.push(`${a} + ${b} = ${result}`)
    return result
}

function subtract(a,b){
    let result = a - b
    history.push(`${a} - ${b} = ${result}`)
    return result
}

function multiply(a,b){
    let result = a * b
    history.push(`${a} * ${b} = ${result}`)
    return result
}

function divide(a,b){
    if(b === 0){
        history.push(`${a} / ${b} = Error: Cannot divide by 0`)
        return "Cannot divide by 0"
    }
    let result = a / b
    history.push(`${a} / ${b} = ${result}`)
    return result
}
console.log(add(7,9))
console.log(subtract(7,9))
console.log(multiply(7,9))
console.log(divide(7,9))
console.log(divide(9,0))
console.log(history)