function Person({ person }) {
  return (
    <div>
      <h3>Name: {person.name}</h3>
      <p>Age: {person.age}</p>
      <p>Skill: {person.skill}</p>
      <hr />
    </div>
  );
}

export default Person;