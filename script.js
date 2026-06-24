const startBtn =
document.getElementById("start-btn");

const welcomeScreen =
document.getElementById("welcome-screen");

const categoryScreen =
document.getElementById("category-screen");

const quizScreen =
document.getElementById("quiz-screen");

const resultScreen =
document.getElementById("result-screen");

const questionElement =
document.getElementById("question");

const answerButtons =
document.getElementById("answer-buttons");

const nextBtn =
document.getElementById("next-btn");

const scoreText =
document.getElementById("score-text");

const restartBtn =
document.getElementById("restart-btn");

let currentQuestionIndex = 0;

let score = 0;

let currentQuiz = [];

const quizData = {

html:[

{
question:"What does HTML stand for?",

answers:[
{text:"Hyper Text Markup Language", correct:true},
{text:"High Transfer Machine Language", correct:false},
{text:"Hyperlinks Text Language", correct:false},
{text:"Home Tool Markup Language", correct:false}
]
},

{
question:"HTML is used for?",

answers:[
{text:"Styling", correct:false},
{text:"Structure", correct:true},
{text:"Database", correct:false},
{text:"Server", correct:false}
]
}

],

css:[

{
question:"CSS is used for?",

answers:[
{text:"Styling", correct:true},
{text:"Database", correct:false},
{text:"Server", correct:false},
{text:"Logic", correct:false}
]
},

{
question:"Which property changes text color?",

answers:[
{text:"font-size", correct:false},
{text:"background", correct:false},
{text:"color", correct:true},
{text:"display", correct:false}
]
}

],

js:[

{
question:"JavaScript is used for?",

answers:[
{text:"Styling", correct:false},
{text:"Logic", correct:true},
{text:"Database", correct:false},
{text:"Structure", correct:false}
]
},

{
question:"Which keyword declares variable?",

answers:[
{text:"var", correct:true},
{text:"color", correct:false},
{text:"html", correct:false},
{text:"select", correct:false}
]
}

]

};

startBtn.addEventListener(
"click",
() => {

welcomeScreen.classList.add("hide");

categoryScreen.classList.remove("hide");

});

function startCategoryQuiz(category){

currentQuiz = quizData[category];

currentQuestionIndex = 0;

score = 0;

categoryScreen.classList.add("hide");

quizScreen.classList.remove("hide");

showQuestion();
}

function showQuestion(){

resetState();

let currentQuestion =
currentQuiz[currentQuestionIndex];

questionElement.innerHTML =
currentQuestion.question;

currentQuestion.answers.forEach(answer => {

const button =
document.createElement("button");

button.innerHTML =
answer.text;

button.classList.add("btn");

answerButtons.appendChild(button);

if(answer.correct){

button.dataset.correct =
answer.correct;
}

button.addEventListener(
"click",
selectAnswer
);

});
}

function resetState(){

nextBtn.style.display =
"none";

while(answerButtons.firstChild){

answerButtons.removeChild(
answerButtons.firstChild
);

}
}

function selectAnswer(e){

const selectedBtn =
e.target;

const correct =
selectedBtn.dataset.correct
=== "true";

if(correct){

selectedBtn.classList.add(
"correct"
);

score++;

}else{

selectedBtn.classList.add(
"wrong"
);
}

Array.from(answerButtons.children)
.forEach(button => {

if(button.dataset.correct
=== "true"){

button.classList.add(
"correct"
);
}

button.disabled = true;

});

nextBtn.style.display =
"block";
}

nextBtn.addEventListener(
"click",
() => {

currentQuestionIndex++;

if(currentQuestionIndex
< currentQuiz.length){

showQuestion();

}else{

showResult();
}
});

function showResult(){

quizScreen.classList.add(
"hide"
);

resultScreen.classList.remove(
"hide"
);

scoreText.innerHTML =
`Your Score:
${score}/${currentQuiz.length}`;
}

restartBtn.addEventListener(
"click",
() => {

resultScreen.classList.add(
"hide"
);

welcomeScreen.classList.remove(
"hide"
);
});