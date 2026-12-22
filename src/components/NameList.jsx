function NameList() {
  const names = ['Shajj', 'Araa', 'Diana', 'Shajj'];

  const nameList = names.map((name, index) => (
    <h2 key={index}>
      {index} {name}
    </h2>
  ));

  return (
    <div>
      <h1>Index as Key Tutorial</h1>
      {nameList}
    </div>
  );
}

export default NameList;