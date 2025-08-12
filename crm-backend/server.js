const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Temporary in-memory storage
let contacts = [
  { id: 1, name: 'John Doe', email: 'john@example.com', company: 'ABC Corp' }
];

// Get all contacts
app.get('/contacts', (req, res) => {
  res.json(contacts);
});

// Add new contact
app.post('/contacts', (req, res) => {
  const { name, email, company } = req.body;
  if (!name) return res.status(400).json({ msg: 'Name is required' });
  const newContact = { id: Date.now(), name, email, company };
  contacts.push(newContact);
  res.json(newContact);
});

app.listen(5000, () => console.log('Backend running on port 5000'));
