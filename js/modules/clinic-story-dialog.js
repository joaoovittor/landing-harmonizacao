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
