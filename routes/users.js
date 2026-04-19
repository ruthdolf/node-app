//creating a "Mini-App" that only cares about things related to users.

const express = require('express')
const router = express.Router()

router.get('/', (req, res) => { // /users
    res.send('User List')
});

router.get('/new', (req, res) => { // /users/new
    res.send('New User Form')
});
/*
module reads from top to bottom
therefore, /users/new must be defined before the dynamic route /users/:id
*/

router.post('/', (req, res) => { //receives data from the form and creates a new user, then redirects to the user list
    res.send('Create User')
});

//get, put, delete routes for a specific user based on their ID
router
    .route('/:id')
    .get((req, res) => { //:id means "This part of the URL is a variable" (dynamic parameter)
        res.send(`Get user with ID ${req.params.id}`) //store the id in req.params.id
    })
    .put((req, res) => { 
        res.send(`Update user with ID ${req.params.id}`)
    })
    .delete((req, res) => { 
        res.send(`Delete user with ID ${req.params.id}`)
    })


const users = [{ name: 'Alice' }, { name: 'Bob' }, { name: 'Charlie' }]
router.param("id", (req, res, next, id) => { //middleware that runs before any route with :id is processed
    console.log(id) //logs the user ID to the console whenever a route with :id is accessed
    req.user = users[id]
    next()//proceed to the next middleware or route handler
})

module.exports = router //export the router so it can be used in server.js