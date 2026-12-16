import react from "./assets/react.svg"
import { Hello } from "./Hello"
import { person } from "./examples/modules"

function App() {
  return (
    <div>
      <h1>Hello, Syntax!</h1>
      <p>This is our first paragraph.</p>
      <img src={react} />
      <hr />
      <Hello name={person.name} age={person.age} />
    </div>
  )
}

export default App
