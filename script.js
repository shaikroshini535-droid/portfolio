window.addEventListener("scroll", () => {
  const cards = document.querySelectorAll(".card,.skill-box,.project-card");

  cards.forEach(card => {
    const position = card.getBoundingClientRect().top;

    if(position < window.innerHeight - 100){
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }
  });
});

const items = document.querySelectorAll(".card,.skill-box,.project-card");

items.forEach(item => {
  item.style.opacity = "0";
  item.style.transform = "translateY(50px)";
  item.style.transition = "0.8s";
});