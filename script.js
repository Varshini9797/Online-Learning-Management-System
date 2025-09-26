
//     document.getElementById("signupForm").addEventListener("submit",function(event){
//         event.preventDefault();
//         let msg=document.getElementById("successMsg");
//         msg.style.display="block";
//         setTimeout(function(){
//             window.location.href="login.html";
//         },2000);
//     });

// document.addEventListener("DOMContentLoaded",function(){
//     document.getElementById("LoginForm").addEventListener("submit",function(event){
//         event.preventDefault();
//         let msg=document.getElementById("successfullMsg");
//         msg.style.display="block";

//         setTimeout(function(){
//             window.location.href="course.html";
//         },2000);
//     });  
// });  

// document.addEventListener("DOMContentLoaded", function() {
//     const loginForm = document.getElementById("LoginForm");
//     const msg = document.getElementById("successfullMsg");

//     loginForm.addEventListener("submit", function(event){
//         event.preventDefault(); // prevents page reload
//         msg.style.display = "block"; // show message

//         setTimeout(function(){
//             window.location.href = "course.html"; // redirect after 2 seconds
//         }, 2000);
//     });
// });



document.addEventListener("DOMContentLoaded", function() {

    // Signup form
    const signupForm = document.getElementById("signupForm");
    const signupMsg = document.getElementById("successMsg");

    if (signupForm) {
        signupForm.addEventListener("submit", function(event) {
            event.preventDefault();
            signupMsg.style.display = "block";
            setTimeout(function(){
                window.location.href = "login.html";
            }, 2000);
        });
    }

    // Login form
    const loginForm = document.getElementById("LoginForm");
    const loginMsg = document.getElementById("successfullMsg");

    if (loginForm) {
        loginForm.addEventListener("submit", function(event) {
            event.preventDefault();
            loginMsg.style.display = "block";
            setTimeout(function(){
                window.location.href = "course.html";
            }, 2000);
        });
    }
});


document.addEventListener("DOMContentLoaded", function() {
  let score = 0;
  let answered = 0;
  const totalQuestions = document.querySelectorAll(".question-box").length;

  document.querySelectorAll(".option").forEach(option => {
    option.addEventListener("click", function() {
      if (this.classList.contains("correct") || this.classList.contains("wrong")) return;

      let isCorrect = this.dataset.correct === "true";

      if (isCorrect) {
        this.classList.add("correct");
        score++;
      } else {
        this.classList.add("wrong");
        // highlight correct answer
        this.parentElement.querySelectorAll(".option").forEach(opt => {
          if (opt.dataset.correct === "true") opt.classList.add("correct");
        });
      }

      answered++;
      if (answered === totalQuestions) {
        document.getElementById("result").innerText = "Your Score: " + score + "/" + totalQuestions;
        document.getElementById("afterQuiz").classList.remove("hidden");
      }
    });
  });
});

function addPost() {
  let title = document.getElementById("postTitle").value;
  let content = document.getElementById("postContent").value;

  if(title && content) {
    let postDiv = document.createElement("div");
    postDiv.classList.add("post");
    postDiv.innerHTML = `<h3>${title}</h3><p>${content}</p>`;
    document.getElementById("posts").prepend(postDiv);

    document.getElementById("postTitle").value = "";
    document.getElementById("postContent").value = "";
  } else {
    alert("Please enter both title and content.");
  }
}

function sendMessage() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  if(name && email && message) {
    alert("Thank you " + name + "! Your message has been sent.");
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("message").value = "";
  } else {
    alert("Please fill all fields.");
  }
}






