import express from 'express';

const app = express();

// app.get('/', (request, response) => {
//     response.send('Server is ready!');
// });

// Get a list of 5 jokes
app.get('/api/jokes', (request, response) => {
    const jokes = [
        {
            id: 1,
            title: 'One joke',
            content: 'This is joke one'
        },
        {
            id: 2,
            title: 'Two joke',
            content: 'This is joke two'
        },
        {
            id: 3,
            title: 'Three joke',
            content: 'This is joke three'
        },
        {
            id: 4,
            title: 'Four joke',
            content: 'This is joke four'
        },
        {
            id: 5,
            title: 'Five joke',
            content: 'This is joke five'
        }
    ];

    response.send(jokes);
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Serve at http://localhost:${port}`);
});