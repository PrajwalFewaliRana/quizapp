const toggle = document.getElementById("input");
let dark = true; // This must be outside the event listener!

toggle.addEventListener("click", () => {
  if (dark) {
    document.body.style.backgroundColor = "white";
    document.getElementById("container").style.boxShadow ="0px 0px 20px black"
  } else {
    document.body.style.backgroundColor = "#1b2331";
  }
  dark = !dark; // Toggle the dark variable
});

const next = document.getElementById("start");
next.addEventListener("click", (e) => {
  const difficulty = document.getElementById("difficulty").value;
  const category = document.getElementById("category").value;
  if (difficulty != "" && category != "") {
    localStorage.setItem("difficulty", difficulty);
    localStorage.setItem("category", category);
    window.location.href ="question.html"
  }else{
      alert("Please select category and difficulty")
      // window.location.href ="/"
  }
  
});
