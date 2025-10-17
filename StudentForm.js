import React, { useState } from 'react';

export default function StudentForm() {
  const [data, setData] = useState({ name: '', age: '', className: '' });
  const handleChange = e => setData({ ...data, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    alert(JSON.stringify(data));
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" value={data.name} onChange={handleChange} />
      <input name="age" type="number" placeholder="Age" value={data.age} onChange={handleChange} />
      <input name="className" placeholder="Class" value={data.className} onChange={handleChange} />
      <button type="submit">Submit</button>
    </form>
  );
}
