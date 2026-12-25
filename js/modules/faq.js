const faqItems = [...document.querySelectorAll(".faq__item")];

const setFaqItemOpen = (activeItem, shouldOpen) => {
  faqItems.forEach((item) => {
    const question = item.querySelector(".faq__question");
    const answer = item.querySelector(".faq__answer-panel");

    if (!(question instanceof HTMLButtonElement) || !(answer instanceof HTMLElement)) {
      console.error("Um item da seção de dúvidas está sem sua pergunta ou resposta vinculada.");
      return;
    }

    const isOpen = item === activeItem && shouldOpen;
    item.classList.toggle("is-open", isOpen);
    question.setAttribute("aria-expanded", String(isOpen));
    answer.setAttribute("aria-hidden", String(!isOpen));
    answer.inert = !isOpen;
  });
};

faqItems.forEach((item) => {
  item.addEventListener("click", () => {
    setFaqItemOpen(item, !item.classList.contains("is-open"));
  });
});
