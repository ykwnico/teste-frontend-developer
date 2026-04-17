const items = document.querySelectorAll(".faq-item");

items.forEach(item => {
  item.addEventListener("click", () => {
    const answer = item.querySelector(".faq-answer");

    const isOpen = item.classList.contains("active");

    items.forEach(i => {
      i.classList.remove("active");
      i.querySelector(".faq-answer").style.maxHeight = null;
    });

    if (!isOpen) {
      item.classList.add("active");
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
});