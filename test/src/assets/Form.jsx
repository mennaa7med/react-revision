
import { useState } from "react";

function Form() {
  const [user, setUser] = useState({
    name: "",
    age: "",
    job: ""
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setUser({
      ...user,
      [name]: value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log(user);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        value={user.name}
        onChange={handleChange}
        placeholder="enter your name"
      />

      <input
        name="age"
        value={user.age}
        onChange={handleChange}
        placeholder="enter your age"
      />

      <input
        name="job"
        value={user.job}
        onChange={handleChange}
        placeholder="enter your job"
      />

      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>
      <p>Job: {user.job}</p>

      <button type="submit">Submit</button>
    </form>
  );
}

export default Form;
