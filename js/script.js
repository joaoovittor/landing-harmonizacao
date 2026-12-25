document.documentElement.classList.add("js");

const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector("#navegacao-principal");

if (menuToggle instanceof HTMLButtonElement && primaryNavigation instanceof HTMLElement) {
  const closeNavigation = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu de navegação");
    primaryNavigation.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute(
      "aria-label",
      isExpanded ? "Abrir menu de navegação" : "Fechar menu de navegação"
    );
    primaryNavigation.classList.toggle("is-open", !isExpanded);
  });

  primaryNavigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNavigation);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      closeNavigation();
      menuToggle.focus();
    }
  });
}

const clinicStoryTrigger = document.querySelector(".about__link");
const clinicStoryDialog = document.querySelector("#clinic-story-dialog");
const clinicStoryClose = clinicStoryDialog?.querySelector(".clinic-dialog__close");

if (
  clinicStoryTrigger instanceof HTMLButtonElement &&
  clinicStoryDialog instanceof HTMLDialogElement &&
  clinicStoryClose instanceof HTMLButtonElement
) {
  clinicStoryTrigger.addEventListener("click", () => {
    clinicStoryDialog.showModal();
  });

  clinicStoryClose.addEventListener("click", () => {
    clinicStoryDialog.close();
  });

  clinicStoryDialog.addEventListener("click", (event) => {
    if (event.target === clinicStoryDialog) {
      clinicStoryDialog.close();
    }
  });

  clinicStoryDialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      clinicStoryDialog.close();
    }
  });
}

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

const revealElements = document.querySelectorAll(
  ".hero, .procedures, .clinic, .about, .reviews, .faq, .site-footer__main"
);

revealElements.forEach((element) => {
  element.classList.add("scroll-reveal");

  if (element.getBoundingClientRect().top <= window.innerHeight * 0.82) {
    element.classList.add("is-visible");
  }
});

let previousScrollY = window.scrollY;

window.addEventListener(
  "scroll",
  () => {
    const currentScrollY = window.scrollY;
    const scrollingDown = currentScrollY > previousScrollY;
    previousScrollY = currentScrollY;

    if (!scrollingDown) {
      return;
    }

    const revealLine = window.innerHeight * 0.82;

    revealElements.forEach((element) => {
      if (
        !element.classList.contains("is-visible") &&
        element.getBoundingClientRect().top <= revealLine
      ) {
        element.classList.add("is-visible");
      }
    });
  },
  { passive: true }
);

const procedureDetails = {
  "toxina-botulinica": {
    name: "Toxina Botulínica",
    description:
      "Suaviza linhas de expressão com naturalidade, respeitando os traços e a harmonia de cada rosto.",
    indication:
      "Para quem deseja suavizar linhas de expressão, após avaliação individualizada.",
    duration: "Cerca de 30 minutos.",
    recovery: "Imediata."
  },
  "preenchimento-facial": {
    name: "Preenchimento Facial",
    description:
      "Ajuda a repor volume e valorizar o contorno facial de forma equilibrada e harmônica.",
    indication:
      "Para reposição de volume e definição de contornos, conforme avaliação profissional.",
    duration: "Cerca de 45 minutos.",
    recovery: "Retorno imediato às atividades."
  },
  bioestimuladores: {
    name: "Bioestimuladores",
    description:
      "Estimula a produção natural de colágeno e contribui para a firmeza e qualidade da pele.",
    indication:
      "Para quem busca estimular o colágeno e melhorar a firmeza da pele.",
    duration: "Cerca de 45 minutos.",
    recovery: "Imediata."
  },
  "limpeza-de-pele": {
    name: "Limpeza de Pele",
    description:
      "Promove renovação celular e remoção profunda de impurezas para uma pele mais limpa e revitalizada.",
    indication:
      "Indicada para higienizar a pele, remover impurezas e apoiar sua renovação.",
    duration: "Cerca de 60 minutos.",
    recovery: "Imediata."
  }
};

const procedureDialog = document.querySelector("#procedure-dialog");
const procedureDialogClose = procedureDialog?.querySelector(".clinic-dialog__close");
const procedureTitle = document.querySelector("#procedure-dialog-title");
const procedureDescription = document.querySelector("#procedure-dialog-description");
const procedureIndication = document.querySelector("#procedure-dialog-indication");
const procedureDuration = document.querySelector("#procedure-dialog-duration");
const procedureRecovery = document.querySelector("#procedure-dialog-recovery");
const procedureCta = document.querySelector("#procedure-dialog-cta");
const headerWhatsappLink = document.querySelector(".site-header a[href*='wa.me/']");

if (
  procedureDialog instanceof HTMLDialogElement &&
  procedureDialogClose instanceof HTMLButtonElement &&
  procedureTitle instanceof HTMLHeadingElement &&
  procedureDescription instanceof HTMLElement &&
  procedureIndication instanceof HTMLElement &&
  procedureDuration instanceof HTMLElement &&
  procedureRecovery instanceof HTMLElement &&
  procedureCta instanceof HTMLAnchorElement &&
  headerWhatsappLink instanceof HTMLAnchorElement
) {
  const whatsappNumber = new URL(headerWhatsappLink.href).pathname.replace(/\D/g, "");

  if (!whatsappNumber) {
    console.error("Não foi possível identificar o número do WhatsApp configurado no cabeçalho.");
  } else {
    document.querySelectorAll(".procedure-card__trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const treatment = procedureDetails[trigger.dataset.treatment];

        if (!treatment) {
          console.error(`Não há detalhes cadastrados para o procedimento "${trigger.dataset.treatment}".`);
          return;
        }

        procedureTitle.textContent = treatment.name;
        procedureDescription.textContent = treatment.description;
        procedureIndication.textContent = treatment.indication;
        procedureDuration.textContent = treatment.duration;
        procedureRecovery.textContent = treatment.recovery;

        const message =
          `Olá! Vi o site da Lumière Estética Avançada e gostaria de agendar uma avaliação para ${treatment.name}.`;
        procedureCta.href =
          `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
        procedureCta.textContent = `Agendar avaliação para ${treatment.name} →`;

        procedureDialog.showModal();
      });
    });

    procedureDialogClose.addEventListener("click", () => {
      procedureDialog.close();
    });

    procedureDialog.addEventListener("click", (event) => {
      if (event.target === procedureDialog) {
        procedureDialog.close();
      }
    });

    procedureDialog.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        procedureDialog.close();
      }
    });
  }
} else {
  console.error("Os elementos necessários para abrir os detalhes dos procedimentos não foram encontrados.");
}
