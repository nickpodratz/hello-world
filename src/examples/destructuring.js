import exports, { person, name } from "./modules.js"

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

console.log(person)

console.log("Exports contains everything:", exports)