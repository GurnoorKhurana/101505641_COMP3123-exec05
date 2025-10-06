const express = require('express');
const employeeRouter = express.Router();

// Employee router level middleware
employeeRouter.use((req, res, next) => {
    console.log('Employee Router Middleware');
    next();
});

employeeRouter.get('/list', (req, res) => {
    res.send('<h1>List of Employees</h1>');
});

employeeRouter.post('/add', (req, res) => {
    res.send('<h1>Add a new employee</h1>');
});

employeeRouter.delete('/delete/:id', (req, res) => {
    const empId = req.params.id;
    res.send(`<h1>Delete employee with ID: ${empId}</h1>`);
});
employeeRouter.put('/update/:id', (req, res) => {
    const empId = req.params.id;
    res.send(`<h1>Update employee with ID: ${empId}</h1>`);
});

employeeRouter.get('/error', (req, res) => {
    throw new Error('This is a forced error in Employee Router.');
});

// route error handling middleware
employeeRouter.use((err, req, res, next) => {
    console.error("error handler: ", err.message);
    res.status(500).send('Oh no! Something broke in Employee Router!');
});
module.exports = employeeRouter;