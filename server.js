//import express module
const express = require('express');
const app = express();

//Route
app.get('/', (req, res) => { 
    res.send('Hello')
});
/*
-user types localhost:3000/ and hits enter
-browser sends a GET request to the server at the root URL ('/') (computer's port 3000)
-server receives the request
-server matches it to the defined route app.get('/') (root URL)
-2 objs created: req (client info) and res (an empty "delivery box" that you will use to send something back)
-res.send is executed, sending 'Hello" in the delivery box back across the internet to the browser
-browser receives the response and displays 'Hello' on the page
*/


//Port
app.listen(3000, () => {
  console.log('Node API app is running on port 3000');
});
/*
-node.js starts the server and actively listens for incoming requests on port 3000
-when the server is running, it logs the msg to the console

*/