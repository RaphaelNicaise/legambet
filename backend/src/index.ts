import express from 'express';

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3001;


app.get('/', (req, res) => res.send('Backend corriendo'));
// Health check

app.listen(PORT, () => {
    console.log(`Server corriendo en http://localhost:${PORT}`);
});

