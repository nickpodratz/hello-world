
export function Hello({ name: { last: lastName }, age }) {
  const agePrefix = age > 80 ? "old" : "young";
  return (
    <p>
      Hello {agePrefix} {lastName}
    </p>
  )
}