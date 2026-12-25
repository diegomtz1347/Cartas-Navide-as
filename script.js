
const $ = (id) => document.getElementById(id);
const welcome = $("welcome");
const stage = $("envelopeStage");
const wrap = $("envelopeWrap");
const letter = $("letter");
const final = $("final");
let opened = false;

let greetingAdvanced = false;
function continueFromGreeting(){
  if(greetingAdvanced || welcome.classList.contains("hidden")) return;
  greetingAdvanced = true;
  welcome.classList.add("fade-out");
  window.setTimeout(() => {
    welcome.classList.add("hidden");
    stage.classList.remove("hidden");
    stage.classList.add("fade-in");
  }, 850);
}

// The greeting stays on screen until the recipient taps anywhere.
document.addEventListener("click", (event) => {
  if(!greetingAdvanced && !welcome.classList.contains("hidden")){
    continueFromGreeting();
  }
});
document.addEventListener("keydown", (event) => {
  if(!greetingAdvanced && (event.key === "Enter" || event.key === " ")){
    continueFromGreeting();
  }
});

function openLetter(){
  if(opened) return;
  opened = true;
  wrap.classList.add("open");
  letter.setAttribute("aria-hidden","false");
}
function closeLetter(){
  if(!opened) return;
  wrap.classList.remove("open");
  letter.setAttribute("aria-hidden","true");
  opened = false;
  window.setTimeout(() => {
    stage.classList.add("fade-out");
    window.setTimeout(() => {
      stage.classList.add("hidden");
      final.classList.remove("hidden");
      final.classList.add("fade-in");
    }, 800);
  }, 1050);
}
wrap.addEventListener("click", openLetter);
wrap.addEventListener("keydown", e => {
  if(e.key === "Enter" || e.key === " "){e.preventDefault();openLetter();}
});
$("closeLetter").addEventListener("click", e => {e.stopPropagation();closeLetter();});
