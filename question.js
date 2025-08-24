import { mockData } from "./data.js";
const slider = document.getElementById("slider");
const next = document.getElementById("next");
const QnCountShow = document.getElementById("h3Id");
let difficulty = localStorage.getItem("difficulty");
const container = document.getElementById("quiz-container");
let category = localStorage.getItem("category");
const quesionPage = document.getElementById("container");
const ScoreBoard = document.getElementById("container2");
const scoreText = document.getElementById("H1score");
const remarks = document.getElementById("remarks");
const reStartBtn = document.getElementById("button1");
const loader = document.getElementById("loader");
let scoreCount = 0;
let currentIndex = 0;
let quizData = [];
let QnCount = 1;
const saveDifficulty = difficulty;
const saveCategory = category;
reStartBtn.onclick = function () {
  localStorage.setItem("difficulty", saveDifficulty);
  localStorage.setItem("category", saveCategory);
  console.log(difficulty);
};

if (difficulty === null && category === null) {
  window.location.href = "error.html";
}

function updateUI() {
  const value = ((slider.value - slider.min) / (slider.max - slider.min)) * 100;
  slider.style.background = `linear-gradient(to right, #007bff ${value}%, #1b2331 ${value}%)`;
}

const showScoreBoard = () => {
  ScoreBoard.style.display = "inline-block";
  quesionPage.style.display = "none";
  next.style.display = "none";
};

next.addEventListener("click", () => {
  if (currentIndex === quizData.length - 1) {
    showScoreBoard();
    if (scoreCount == 5) {
      remarks.textContent = "Excellent";
      scoreText.textContent = `🥳 You Scored ${scoreCount} out of 5`;
      remarks.style.color = "blue";
    } else if (scoreCount == 4) {
      remarks.textContent = "Very Good";
      scoreText.textContent = `🫡 You Scored ${scoreCount} out of 5`;
      remarks.style.color = "#d29f4c";
    }else if (scoreCount == 3) {
      remarks.textContent = "Average";
      scoreText.textContent = `😊 You Scored ${scoreCount} out of 5`;
      remarks.style.color = "#d29f4c";
    }else if (scoreCount == 2) {
      remarks.textContent = "Not Bad";
      scoreText.textContent = `😒 You Scored ${scoreCount} out of 5`;
      remarks.style.color = "#d29f4c";
    } else {
      scoreText.textContent = `😭 You Scored ${scoreCount} out of 5`;
      remarks.textContent = "Need some Improvement";
      remarks.style.color = "red";
    }
    return;
  }

  QnCount++;
  currentIndex++;
  const current = parseInt(slider.value);
  const max = parseInt(slider.max);
  QnCountShow.innerHTML = `Question ${QnCount} of 5`;
  showQuestion(currentIndex);
  if (current < max) {
    slider.value = current + 1;
    updateUI();
  }
});
// fetch api

const fetchApi = async () => {
  loader.style.display = "block"; 
  const url = `https://quizapi.io/api/v1/questions?limit=5&category=${category}&difficulty=${difficulty}`;
  try {
    const response = await fetch(url, {
      headers: {
        "X-Api-Key": "51jEaDxELVf9QMbQJQfhEZdHWX7ZrZsyG5LNkeJw",
      },
    });

    if (!response.ok) throw new Error(`API Error: ${response.status}`);

    const data = await response.json();
    console.log(data);



    quizData = data.map((q) => ({
      question: q.question,
      answers: q.answers,
      correct_answers: q.correct_answers,
    }));
    console.log("✅ Using live API data");
  } catch (err) {
    console.warn("⚠️ Using mock data instead due to error:", err.message);
    quizData = mockData.filter(
      (item) => item.category === category && item.difficulty === difficulty
    );
    // console.log(quizData);
  }

  loader.style.display = "none";
  localStorage.removeItem("difficulty");
  localStorage.removeItem("category");
  showQuestion(currentIndex);
};

const showQuestion = (index) => {
  container.innerHTML = ""; // Clear existing content
  next.disabled = true;
  const q = quizData[index];
  if (!q) return;
  const questionBlock = document.createElement("div");
  questionBlock.classList.add("question-block");

  const qText = document.createElement("h3");
  qText.textContent = `${index + 1}. ${q.question}`;
  questionBlock.appendChild(qText);

  const answer_block = document.createElement("div");
  questionBlock.appendChild(answer_block);
  answer_block.classList.add("answer-block");

  Object.entries(q.answers).forEach(([key, value]) => {
    if (value) {
      const btn = document.createElement("button");
      btn.textContent = value;
      btn.classList.add("answer-btn");
      answer_block.appendChild(btn);
      btn.addEventListener("click", () => {
        const clickedKey = key + "_correct"; // e.g., answer_a_correct
        const isCorrect = q.correct_answers[clickedKey] === "true";
        if (isCorrect) {
          btn.style.backgroundColor = "green";
          scoreCount++;
          console.log(scoreCount)
        } else {
          btn.style.backgroundColor = "red";
          const actualCorrectKey = Object.entries(q.correct_answers).find(([k,val])=>val ==="true")?.[0]
          if(actualCorrectKey){
            const correctAnswerId=actualCorrectKey.replace("_correct","")
            Object.entries(q.answers).forEach(([ansKey,value],idx)=>{
              if(value && ansKey ===correctAnswerId){
                const correctBtn = answer_block.querySelectorAll("button")[idx]
                correctBtn.style.backgroundColor ="green"
              }
            })
          }
        }
        // Disable all buttons after one is clicked
        const allBtns = answer_block.querySelectorAll("button");
        allBtns.forEach((b) => {

          (b.disabled = true),
            (b.style.boxShadow = "0 0 0 0 "),
            (b.style.scale = "1"),
            (b.style.color = "#000");
        });
        next.disabled = false;
      });
    }
  });

  container.appendChild(questionBlock);
};

fetchApi();


