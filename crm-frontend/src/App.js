import React, { useState, useEffect } from "react";

function App() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", company: "" });

  useEffect(() => {
    fetch("http://localhost:5000/contacts")
      .then(res => res.json())
      .then(data => setContacts(data));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("http://localhost:5000/contacts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    })
    .then(res => res.json())
    .then(data => {
      setContacts([data, ...contacts]);
      setForm({ name: "", email: "", company: "" });
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>CRM Dashboard</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          required
        />{" "}
        <input
          placeholder="Email"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
        />{" "}
        <input
          placeholder="Company"
          value={form.company}
          onChange={e => setForm({ ...form, company: e.target.value })}
        />{" "}
        <button type="submit">Add</button>
      </form>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Company</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map(c => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>{c.company}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
