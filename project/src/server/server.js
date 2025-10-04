require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: 'http://localhost:3000',
}));
app.use(express.json());

const users = [];

const USER_REGEX = /^[A-z][A-z0-9-_]{3,23}$/;
const PWD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%]).{8,24}$/;

app.post('/register', async (req, res) => {
  const { user, pwd } = req.body;

  if (!USER_REGEX.test(user) || !PWD_REGEX.test(pwd)) {
    return res.status(400).json({ message: 'Invalid username or password format.' });
  }

  const duplicate = users.find(u => u.user === user);
  if (duplicate) {
    return res.status(409).json({ message: 'Username Taken' });
  }

  try {
    const hashedPwd = await bcrypt.hash(pwd, 10);

    users.push({ user, pwd: hashedPwd });

    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
