let fullName = "Cleo de Jesus"

console.log(fullName.split(" "))

let arrayString = fullName.split(" ")
console.table(arrayString)

let arrayCount = arrayString.length
console.log(arrayCount)

let name = arrayString[0]
console.log(name);


function Welcome() {
    console.log("Hello eric! Dentro da function");
    
    
}

Welcome()

let nomecompleto = "Lucas wendel do lyan brito silva santos nathalia lima limeira alves vitor miguel"
function nome(nomecompleto) {
    let nomeArray = nomecompleto.split(" ")
    let primeiroNome = nomeArray[0]
    let ultimoNome = nomeArray[nomeArray.length-1]

    return `Hello ${primeiroNome} ${ultimoNome}`

    
}

console.log(nome(nomecompleto));
