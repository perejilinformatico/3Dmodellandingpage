const i = document.querySelector(".button__no");
const x = document.querySelector("button");
const z = document.querySelector(".secret__div");
const p = document.getElementsByClassName("app__div")[0];
const l = document.getElementsByClassName("h1__text")[0];

x.addEventListener("click", () => {
  z.style.display = "block";
  z.style.opacity = "0";
  z.classList.add("ass");
  z.style.opacity = "1";
  l.textContent = "Que puto! 🏳️‍🌈"; 
  p.style.display = "none";
});

i.addEventListener("click", () => {
   window.location.href = "https://www.facebook.com/groups/1272185320563808/";
});