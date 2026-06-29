let time = 60;
let score = 0;

const questions = [
  { q:"HTML full form?", a:["Hyper Text Markup Language","High Text Markup","Home Tool"], correct:0 },
  { q:"CSS used for?", a:["Styling","Database","Gaming"], correct:0 },
  { q:"JS full form?", a:["JavaScript","Java Source","Just Script"], correct:0 },
  { q:"CPU stands for?", a:["Central Processing Unit","Computer Personal Unit","Central Print Unit"], correct:0 },
  { q:"RAM is?", a:["Random Access Memory","Read Access Memory","Run Access Memory"], correct:0 },
  { q:"Which is a browser?", a:["Chrome","Python","Java"], correct:0 },
  { q:"HTML tag for link?", a:["<a>","<p>","<img>"], correct:0 },
  { q:"CSS stands for?", a:["Cascading Style Sheets","Color Style System","Computer Style"], correct:0 },
  { q:"JS runs in?", a:["Browser","Printer","Scanner"], correct:0 },
  { q:"File extension of HTML?", a:[".html",".css",".js"], correct:0 }
];

function loadQuiz(){
  let quiz = document.getElementById("quiz");

  questions.forEach((q,i)=>{
    quiz.innerHTML += `
      <div class="card">
        <h3>${i+1}. ${q.q}</h3>
        <div class="options">
    `;

    q.a.forEach((opt,j)=>{
      quiz.innerHTML += `
        <label class="option">
          <input type="radio" name="q${i}" value="${j}">
          <span>${opt}</span>
        </label>
      `;
    });

    quiz.innerHTML += `</div></div>`;
  });

  startTimer();
}

// ⏱️ Timer
function startTimer(){
  let t = setInterval(()=>{
    time--;
    document.getElementById("time").innerText = time;

    if(time <= 0){
      clearInterval(t);
      submitQuiz();
    }
  },1000);
}

// 📤 Submit
function submitQuiz(){
  score = 0;

  questions.forEach((q,i)=>{
    let ans = document.querySelector(`input[name=q${i}]:checked`);
    if(ans && ans.value == q.correct){
      score++;
    }
  });

  localStorage.setItem("score", score);
  localStorage.setItem("total", questions.length);

  window.location.href="result.html";
}