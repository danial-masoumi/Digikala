function setSkillsEvents() {
  const skills = document.querySelector("#skills");

  if (skills) {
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
  }

  const learning = document.querySelector("#currently-learning");

  if (learning) {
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
  }
}

setSkillsEvents();
// -------------------------------------------

const skills2 = document.querySelector("#skills");

const observer2 = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        skills2.querySelectorAll(".progress-ring").forEach((ring) => {
          const progress = ring.dataset.progress;
          ring.style.strokeDashoffset = 100 - progress;
        });

        observer2.unobserve(skills2);
      }
    });
  },
  { threshold: 0.2 },
);

if (skills2) {
  observer2.observe(skills2);
}

const learning2 = document.querySelector("#skills2");

const observerLearning2 = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        learning2.querySelectorAll(".progress-ring").forEach((ring) => {
          const progress = ring.dataset.progress;
          ring.style.strokeDashoffset = 100 - progress;
        });

        observerLearning2.unobserve(learning2);
      }
    });
  },
  { threshold: 0.2 },
);

if (learning2) {
  observerLearning2.observe(learning2);
}
// -----------------------------------------
async function changeLanguage(url) {
  const response = await fetch(url);
  const html = await response.text();

  const newDocument = new DOMParser().parseFromString(html, "text/html");

  document.body.innerHTML = newDocument.body.innerHTML;

  document.documentElement.lang = newDocument.documentElement.lang;
  document.documentElement.dir = newDocument.documentElement.dir;

  setLanguageEvents();
  setSkillsEvents();
}

function setLanguageEvents() {
  const languageBtn = document.querySelector("#language");
  const languageBtn2 = document.querySelector("#language2");

  if (languageBtn) {
    languageBtn.addEventListener("click", () => {
      changeLanguage("../../../english_index.html");
    });
  }

  if (languageBtn2) {
    languageBtn2.addEventListener("click", () => {
      changeLanguage("../../../index.html");
    });
  }
}

setLanguageEvents();