const express = require('express');

const app = express();

app.use(express.json());

let users = [];
let posts = [];
let currentUser = null;

app.get('/', (req, res) => {

res.send(`

<!DOCTYPE html>

<html lang="en">

<head>

<meta charset="UTF-8">

<meta name="viewport"
      content="width=device-width, initial-scale=1.0">

<title>Mini Social Media</title>

<style>

*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:Arial;
}

body{
    background:#f0f2f5;
}

.page{
    display:none;
}

.active{
    display:block;
}

.container{
    display:flex;
    justify-content:center;
    align-items:center;
    height:100vh;
}

.card{
    background:white;
    width:380px;
    padding:30px;
    border-radius:12px;
    box-shadow:0 2px 10px rgba(0,0,0,0.1);
}

.main-title{
    text-align:center;
    color:#1877f2;
    margin-bottom:10px;
}

.page-heading{
    text-align:center;
    color:gray;
    margin-bottom:20px;
}

input, textarea{
    width:100%;
    padding:12px;
    margin-top:10px;
    border:1px solid #ccc;
    border-radius:8px;
}

textarea{
    height:100px;
    resize:none;
}

button{
    width:100%;
    padding:12px;
    margin-top:15px;
    border:none;
    border-radius:8px;
    background:#1877f2;
    color:white;
    cursor:pointer;
}

button:hover{
    background:#0d65d9;
}

nav{
    background:white;
    padding:15px 20px;
    display:flex;
    justify-content:space-between;
    align-items:center;
    box-shadow:0 2px 5px rgba(0,0,0,0.1);
}

nav h2{
    color:#1877f2;
}

nav button{
    width:auto;
    padding:10px 15px;
    margin-left:10px;
}

.main{
    width:600px;
    margin:30px auto;
}

.home-title{
    text-align:center;
    color:#1877f2;
    margin-bottom:20px;
}

.post-box{
    background:white;
    padding:20px;
    border-radius:12px;
}

.post{
    background:white;
    padding:20px;
    border-radius:12px;
    margin-top:20px;
    box-shadow:0 2px 5px rgba(0,0,0,0.1);
}

.post h3{
    color:#1877f2;
}

.actions{
    margin-top:10px;
}

.actions button{
    width:auto;
}

.comment{
    background:#eee;
    padding:8px;
    border-radius:6px;
    margin-top:5px;
}

.profile-card{
    width:400px;
    margin:50px auto;
    background:white;
    padding:30px;
    border-radius:12px;
    text-align:center;
}

.profile-title{
    color:#1877f2;
    margin-bottom:15px;
}

a{
    color:#1877f2;
    text-decoration:none;
}

</style>

</head>

<body>

<!-- SIGNUP PAGE -->

<div id="signupPage" class="page active">

    <div class="container">

        <div class="card">

            <h1 class="main-title">
                Mini Social Media
            </h1>

            <h2 class="page-heading">
                Create Account Page
            </h2>

            <input
                type="text"
                id="signupUsername"
                placeholder="Enter Username"
            >

            <input
                type="password"
                id="signupPassword"
                placeholder="Enter Password"
            >

            <button onclick="signup()">

                Create Account

            </button>

            <p style="margin-top:15px;text-align:center;">

                Already have account?

                <a href="#"
                   onclick="showPage('loginPage')">

                    Login

                </a>

            </p>

        </div>

    </div>

</div>


<!-- LOGIN PAGE -->

<div id="loginPage" class="page">

    <div class="container">

        <div class="card">

            <h1 class="main-title">
                Mini Social Media
            </h1>

            <h2 class="page-heading">
                Login Page
            </h2>

            <input
                type="text"
                id="loginUsername"
                placeholder="Enter Username"
            >

            <input
                type="password"
                id="loginPassword"
                placeholder="Enter Password"
            >

            <button onclick="login()">

                Login

            </button>

            <p style="margin-top:15px;text-align:center;">

                New user?

                <a href="#"
                   onclick="showPage('signupPage')">

                    Signup

                </a>

            </p>

        </div>

    </div>

</div>


<!-- HOME PAGE -->

<div id="homePage" class="page">

    <nav>

        <h2>
            Mini Social Media
        </h2>

        <div>

            <button onclick="showProfile()">

                Profile

            </button>

            <button onclick="logout()">

                Logout

            </button>

        </div>

    </nav>


    <div class="main">

        <h1 class="home-title">
            Home Feed Page
        </h1>

        <div class="post-box">

            <textarea
                id="postInput"
                placeholder="What's on your mind?"
            ></textarea>

            <button onclick="createPost()">

                Create Post

            </button>

        </div>

        <div id="postsContainer"></div>

    </div>

</div>


<!-- PROFILE PAGE -->

<div id="profilePage" class="page">

    <nav>

        <h2>
            Mini Social Media
        </h2>

        <button onclick="showPage('homePage')">

            Home

        </button>

    </nav>


    <div class="profile-card">

        <h1 class="profile-title">
            Profile Page
        </h1>

        <h2 id="profileName"></h2>

        <p id="followersCount"></p>

        <button onclick="followUser()">

            Follow User

        </button>

    </div>

</div>


<script>

let users = [];

let posts = [];

let currentUser = null;


// PAGE NAVIGATION

function showPage(pageId){

    document.querySelectorAll('.page')
        .forEach(page => {

            page.classList.remove('active');

        });

    document.getElementById(pageId)
        .classList.add('active');
}


// SIGNUP

function signup(){

    const username =
        document.getElementById('signupUsername').value;

    const password =
        document.getElementById('signupPassword').value;

    if(username === '' || password === ''){

        alert('Please fill all fields');

        return;
    }

    const user = {

        username,
        password,
        followers:0

    };

    users.push(user);

    alert('Account Created Successfully');

    showPage('loginPage');
}


// LOGIN

function login(){

    const username =
        document.getElementById('loginUsername').value;

    const password =
        document.getElementById('loginPassword').value;

    const foundUser = users.find(user =>

        user.username === username &&
        user.password === password

    );

    if(foundUser){

        currentUser = foundUser;

        showPage('homePage');

        loadPosts();

    }else{

        alert('Invalid Username or Password');

    }
}


// LOGOUT

function logout(){

    currentUser = null;

    showPage('loginPage');
}


// CREATE POST

function createPost(){

    const content =
        document.getElementById('postInput').value;

    if(content === ''){

        alert('Write something');

        return;
    }

    const post = {

        id:Date.now(),

        username:currentUser.username,

        content,

        likes:0,

        comments:[]

    };

    posts.unshift(post);

    document.getElementById('postInput').value='';

    loadPosts();
}


// LOAD POSTS

function loadPosts(){

    const container =
        document.getElementById('postsContainer');

    container.innerHTML='';

    posts.forEach(post => {

        let commentsHTML='';

        post.comments.forEach(comment => {

            commentsHTML +=

            '<div class="comment">'+
            comment+
            '</div>';

        });

        container.innerHTML +=

        '<div class="post">'+

            '<h3>'+
            post.username+
            '</h3>'+

            '<p style="margin-top:10px;">'+
            post.content+
            '</p>'+

            '<div class="actions">'+

                '<button onclick="likePost('+
                post.id+
                ')">❤️ Like '+
                post.likes+
                '</button>'+

            '</div>'+

            '<input type="text" id="comment-'+
            post.id+
            '" placeholder="Write Comment">'+

            '<button onclick="addComment('+
            post.id+
            ')">Add Comment</button>'+

            commentsHTML+

        '</div>';

    });

}


// LIKE POST

function likePost(id){

    posts = posts.map(post => {

        if(post.id === id){

            post.likes++;

        }

        return post;

    });

    loadPosts();
}


// ADD COMMENT

function addComment(id){

    const commentInput =
        document.getElementById('comment-'+id);

    const text = commentInput.value;

    if(text === ''){

        return;
    }

    posts = posts.map(post => {

        if(post.id === id){

            post.comments.push(text);

        }

        return post;

    });

    loadPosts();
}


// PROFILE PAGE

function showProfile(){

    document.getElementById('profileName')
        .innerText = currentUser.username;

    document.getElementById('followersCount')
        .innerText =
        'Followers: ' + currentUser.followers;

    showPage('profilePage');
}


// FOLLOW USER

function followUser(){

    currentUser.followers++;

    document.getElementById('followersCount')
        .innerText =
        'Followers: ' + currentUser.followers;
}

</script>

</body>

</html>

`);

});


app.listen(3000, () => {

    console.log(
        'Server running on http://localhost:3000'
    );

});