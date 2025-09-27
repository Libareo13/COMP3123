const express = require('express');
//TODO - Use Employee Module here
const employee = require('./Employee');

console.log("Lab 03 -  NodeJs");

//TODO - Fix any errors you found working with lab exercise

//Define Server Port
const port = process.env.PORT || 8081;

//Create Web Server using express framework
const app = express();

app.get('/', (req, res) => {
    //TODO - Display message "<h1>Welcome to Lab Exercise 03</h1>"
    res.status(200).send('<h1>Welcome to Lab Exercise 03</h1>');
});

app.get('/employee', (req, res) => {
    //TODO - Display all details for employees in JSON format
    res.status(200).json(employee.employees);
});

app.get('/employee/names', (req, res) => {
    //TODO - Display only all employees {first name + lastname} in Ascending order in JSON Array
    //e.g. [ "Ash Lee", "Mac Mohan", "Pritesh Patel"]
    res.status(200).json(employee.getEmployeeNames());
});

app.get('/employee/totalsalary', (req, res) => {
    //TODO - Display Sum of all employees salary in given JSON format 
    //e.g. { "total_salary" : 100 }
    res.status(200).json(employee.getTotalSalary());
});

app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});