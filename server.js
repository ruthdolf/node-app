//import express module
const express = require('express');
const app = express();

//EJs
app.set('view engine', 'ejs');
    //EJS allows you to write regular HTML, but with the power to "embed" JavaScript directly inside it

app.use(logger) //use the logger middleware for all routes

//Route
app.get('/', (req, res) => { 
    res.render('index', { text: '"This text is from the server"' });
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

//create a mini instance of Express called router,
const userRouter = require('./routes/users');
app.use('/users', userRouter);
/*
-when a request is made to the /users path, the userRouter will handle it
-the userRouter is defined in the routes/users.js file, which contains specific routes related to users
-this allows for better organization and separation of concerns in the codebase
*/

//const postRouter = require('./routes/posts');
//app.use('/posts', postRouter);

function logger(req, res, next) { //middleware function that logs the request method and URL to the console
    console.log(req.originalUrl) //logs the original URL of the request to the console
    next() //proceed to the next middleware or route handler
}

//Port
app.listen(3000, () => {
  console.log('Node API app is running on port 3000');
});
/*
-node.js starts the server and actively listens for incoming requests on port 3000
-when the server is running, it logs the msg to the console
*/