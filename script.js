// SCROLL REVEAL

const cards = document.querySelectorAll(
".card, .gallery-card, .skill, .info-card"
);

function reveal(){

  const trigger = window.innerHeight * 0.85;

  cards.forEach(card => {

    const top = card.getBoundingClientRect().top;

    if(top < trigger){

      card.style.opacity = "1";
      card.style.transform = "translateY(0)";

    }

  });

}

window.addEventListener("scroll", reveal);

reveal();

// TYPING EFFECT

const heroTitle = document.querySelector(".hero h1");

if(heroTitle){

  const text = heroTitle.innerText;

  heroTitle.innerText = "";

  let i = 0;

  function typing(){

    if(i < text.length){

      heroTitle.innerHTML += text.charAt(i);

      i++;

      setTimeout(typing,80);

    }

  }

  typing();

}

// BACK TO TOP BUTTON

const topBtn = document.createElement("button");

topBtn.innerHTML = "⬆";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "20px";
topBtn.style.right = "20px";
topBtn.style.borderRadius = "50%";
topBtn.style.display = "none";
topBtn.style.zIndex = "999";

window.addEventListener("scroll", () => {

  if(window.scrollY > 300){

    topBtn.style.display = "block";

  }else{

    topBtn.style.display = "none";

  }

});

topBtn.addEventListener("click", () => {

  window.scrollTo({
    top:0,
    behavior:"smooth"
  });

});