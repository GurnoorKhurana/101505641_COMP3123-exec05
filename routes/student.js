const express = require('express');
const studentRouter = express.Router();

// Student router level middleware
studentRouter.use((req, res, next) => {
    console.log('Student Router Middleware');
    next();
});

studentRouter.get('/', (req, res) => {
    res.send('<h1>Student Home Page</h1>');
}); 

studentRouter.get('/list', (req, res) => {
    res.send('<h1>List of Students</h1>');
});

studentRouter.post('/add', (req, res) => {
    res.send('<h1>Add a new student</h1>');
});

studentRouter.delete('/delete/:id', (req, res) => {
    const studentId = req.params.id;
    res.send(`<h1>Delete student with ID: ${studentId}</h1>`);
});
studentRouter.put('/update/:id', (req, res) => {
    const studentId = req.params.id;
    res.send(`<h1>Update student with ID: ${studentId}</h1>`);
});
studentRouter.get('/error', (req, res) => {
    throw new Error('This is a forced error in Student Router.');
});

// route error handling middleware
studentRouter.use((err, req, res, next) => {
    console.error("error handler: ", err.message);
    res.status(500).send('Something broke in Student Router!');
});

module.exports = studentRouter;