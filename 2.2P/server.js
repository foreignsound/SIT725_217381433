// Import the Express module so we can create a web server.
const express = require('express');
// Import Node.js's built-in 'path' module to help with file paths.
const path = require('path');
// Create an instance of an Express application.
const app = express();
// Define the port number to listen on.
// It uses an environment variable PORT if provided; otherwise, it defaults to 3000.
const PORT = process.env.PORT || 3000;
// Set up middleware to serve static files from the "public" folder.
app.use(express.static(path.join(__dirname, 'public')));
// Define a GET endpoint at '/add' that calculates the sum of 2 numbers.
app.get('/add', (req, res) => {
    // Extract the 'num' query parameter from the request and convert it to a floating point number.
    const num1 = parseFloat(req.query.num1);
    const num2 = parseFloat(req.query.num2);

    // Check if 'num1' or 'num2' is not a valid number. If it's not, send an error message as the response.
    if (isNaN(num1) || isNaN(num2)) {
        return res.send("Error: Please provide valid numbers using query parameter 'num1' and 'num2'.");
    }

    // Calculate the sum of 2 numbers.
    const sum = num1 + num2;

    // Send a plain text response showing the result.
    res.send(`The sum of ${num1} and ${num2} is: ${sum}`);
});
// Start the server and have it listen on the specified port.
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});