const name = {
    first: "Max",
    last: "Mustermann"
}

const person = {
    name: name,
    age: 32,
    height: 185
}

console.log(person.name.last)

const { name: { first: firstName } } = person

console.log(firstName)

function printName({ first, last }) {
    console.log(`Name is ${first} ${last}`)
}

printName(name)

function printAge({ age }) {
    console.log(`The person is ${age} year old.`)
}

printAge(person)