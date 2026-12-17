import Card from "../Card"

export function PersonView({ person }) {
    return (
        <Card>
            <NameTitle name={person.name} />
            <AgeParagraph age={person.age} />
            <HeightParagraph height={person.height} />
        </Card>
    )
}

function NameTitle({ name }){
    const styles = {
        fontStyle: "italic"
    }
    const fullName = `${name.first} ${name.last}`
    return <h1 style={styles}>{fullName}</h1>
}

function AgeParagraph({ age }) {
    return <p className="font-bold bg-amber-300 hover:bg-red-200">The person is {age} years old.</p>
}

function HeightParagraph({ height }) {
    return <p>The person is {height} cm tall.</p>
}