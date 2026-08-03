const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

//  USERS 


app.get('/users', (req, res) => {
  res.json({ message: "This is the GET user path" });
});


app.post('/users', (req, res) => {
  res.json({ message: "This is the POST path and a user was added" });
});


app.put('/users', (req, res) => {
  res.json({ message: "This is the PUT path and a user was replaced" });
});


app.patch('/users', (req, res) => {
  res.json({ message: "This is the PATCH path and a user is updated" });
});


app.delete('/users', (req, res) => {
  res.json({ message: "This is the DELETE path and a user is removed" });
});

// PRODUCTS --


app.get('/products', (req, res) => {
  res.json({ message: "This is the GET product path" });
});


app.post('/products', (req, res) => {
  res.json({ message: "This is the POST path and a product was added" });
});


app.put('/products', (req, res) => {
  res.json({ message: "This is the PUT path and a product was replaced" });
});


app.patch('/products', (req, res) => {
  res.json({ message: "This is the PATCH path and a product was updated" });
});


app.delete('/products', (req, res) => {
  res.json({ message: "This is the DELETE path and a product was removed" });
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});