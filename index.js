const express = require('express');
const studentRouter = require('./routes/student');
const employeeRouter = require('./routes/employee');
const e = require('express');


const app = express();
const SERVER_PORT = process.env.PORT || 3000;

// build in routes
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// application-level middleware
app.use((req, res, next) => {
    console.log(`${req.method} request for '${req.url}' - ${new Date().toISOString()}`);
    next();
});




// custom routes
app.use('/api/v1/employee', employeeRouter);
app.use('/api/v1/student', studentRouter);


// http://localhost:3000/
app.get('/', (req, res) => {
    res.send('<h1>Hello World!</h1>');
});

// http://localhost:3000/error
app.get('/error', (req, res) => {
    throw new Error('This is a forced error.');
});

// error handling middleware
app.use((err, req, res, next) => {
    console.error("error handler: ", err.message);
    res.status(500).send('Something broke!');
});

app.listen(SERVER_PORT, () => {
    console.log(`Server is running on port ${SERVER_PORT}`);
});