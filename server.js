const express = require('express');
const path = require('path');
const { workingHours } = require('./middleware/workingHours');

const app = express();
const PORT = process.env.PORT || 3000;
const page = (name) => (req, res) => res.sendFile(path.join(__dirname, 'views', name));

app.use(workingHours);
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', page('index.html'));
app.get('/services', page('services.html'));
app.get('/contact', page('contact.html'));

app.use((req, res) => res.status(404).send('Page introuvable'));

app.listen(PORT, () => console.log('Serveur sur http://localhost:' + PORT));
