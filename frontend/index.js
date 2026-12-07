const users=[
  {
    "name":"John Doe",
    "gender": "Male",
    "image": "john.png"
  },
  {
    "name": "Jane Doe",
    "gender": "Female",
    "image": "jane.png"
  }
];
var curid=0;
function toggleUser(){
  if(curid===0){
    curid=1;
  }
  else{
    curid=0;
  }
  let username=document.getElementById("user-name");
  let usergender=document.getElementById("user-gender");
  let userimage=document.getElementById("user-image");
  username.innerText=users[curid].name;
  usergender.innerText=users[curid].gender;
  userimage.src=users[curid].image;
};
function randomUser(){
    //https://www.randomuser.me/
    fetch("https://www.randomuser.me/api")
      .then(function(res){
        return res.json();
      })
      .then(function(data){
        let userGender = document.getElementById("user-gender");
        userGender.innerText = data.results[0].gender;
        let userName = document.getElementById("user-name");
        userName.innerText = data.results[0].name.first+" "+data.results[0].name.last;
        let userImage = document.getElementById("user-image");
        userImage.src = data.results[0].picture.large;
        });
};