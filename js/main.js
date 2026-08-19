const cards = document.querySelectorAll(".stack-card");

cards.forEach((card, index) => {
  card.addEventListener("click", () => {
    cards.forEach((item) => {
      item.classList.remove("active");
    });

    card.classList.add("active");
  });
});