export function PersonView({ person }) {
    return (
        <>
            <NameTitle name={person.name} />
            <AgeParagraph age={person.age} />
            <HeightParagraph height={person.height} />
        </>
    )
}

function NameTitle({ name }){
    const fullName = `${name.first} ${name.last}`
    return <h1>{fullName}</h1>
}

function AgeParagraph({ age }) {
    return <p>The person is {age} years old.</p>
}

function HeightParagraph({ height }) {
    return <p>The person is {height} cm tall.</p>
}