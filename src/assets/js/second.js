const skills = document.querySelector("#skills");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        document.querySelectorAll(".progress-ring").forEach((ring) => {
          const progress = ring.dataset.progress;
          ring.style.strokeDashoffset = 100 - progress;
        });

        observer.unobserve(skills);
      }
    });
  },
  { threshold: 0.2 },
);

observer.observe(skills);
const learning = document.querySelector("#currently-learning");

const observerLearning = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        learning.querySelectorAll(".progress-ring").forEach((ring) => {
          const progress = ring.dataset.progress;
          ring.style.strokeDashoffset = 100 - progress;
        });

        observerLearning.unobserve(learning);
      }
    });
  },
  { threshold: 0.2 },
);

observerLearning.observe(learning);
async function changeLanguage(url) {
  const response = await fetch(url);
  const html = await response.text();

  const newDocument = new DOMParser().parseFromString(html, "text/html");

  document.body.innerHTML = newDocument.body.innerHTML;

  document.documentElement.lang = newDocument.documentElement.lang;
  document.documentElement.dir = newDocument.documentElement.dir;

  setLanguageEvents();
}

function setLanguageEvents() {
  const languageBtn2 = document.querySelector("#language2");

  if (languageBtn2) {
    languageBtn2.addEventListener("click", () => {
      changeLanguage("../../../index.html");
    });
  }
}

setLanguageEvents();