{
  let hambuger = document.getElementById("hamburger");
  let mainMenu = document.getElementById("main-menu");
  let closeMenu = document.getElementById("close-menu");
  hambuger.addEventListener("click", () => {
    mainMenu.classList.toggle("active");
  });
  closeMenu.addEventListener("click", () => {
    hambuger.classList.toggle("active");
    mainMenu.classList.toggle("active");
  });

  let dropdownWrap = document.querySelectorAll(".dropdown-wrap");

  dropdownWrap.forEach((wrap) => {
    wrap.addEventListener("click", () => {
      let menu = wrap.querySelector(".sub-menu");

      dropdownWrap.forEach((otherWrap) => {
        if (otherWrap !== wrap) {
          let otherMenu = otherWrap.querySelector(".sub-menu");
          otherMenu.style.maxHeight = null;
          otherMenu.classList.remove("open");
          otherWrap.classList.remove("open");
        }
      });

      if (!menu.classList.contains("open")) {
        menu.style.maxHeight = menu.scrollHeight + "px";
        menu.classList.add("open");
        wrap.classList.add("open");
      } else {
        menu.style.maxHeight = null;
        menu.classList.remove("open");
        wrap.classList.remove("open");
      }
    });
  });
}

{
  let swiper = new Swiper(".ingredients", {
    slidesPerView: 1,
    spaceBetween: 10,
    breakpoints: {
      768: {
        slidesPerView: 4,
      },
    },
    navigation: {
      nextEl: ".ingredients-next",
      prevEl: ".ingredients-prev",
    },
  });
}

{
  let swiper = new Swiper(".review1", {
    slidesPerView: 1,
    breakpoints: {
      768: {
        slidesPerView: 3,
      },
    },
  });
}

{
  const stBtns = document.querySelectorAll(".rev-tab-btn");
  const stContents = document.querySelectorAll(".rev-content");

  stBtns.forEach((stBtn) => {
    stBtn.addEventListener("click", () => {
      const targetTab = stBtn.getAttribute("data-target");

      stBtns.forEach((btn) => btn.classList.remove("active"));
      stContents.forEach((stContent) => stContent.classList.remove("active"));

      stBtn.classList.add("active");
      document.getElementById(targetTab).classList.add("active");
    });
  });
}

{
  const stBtns = document.querySelectorAll(".st-btn");
  const stContents = document.querySelectorAll(".st-content");

  stBtns.forEach((stBtn) => {
    stBtn.addEventListener("click", () => {
      const targetTab = stBtn.getAttribute("data-target");

      stBtns.forEach((btn) => btn.classList.remove("active"));
      stContents.forEach((stContent) => stContent.classList.remove("active"));

      stBtn.classList.add("active");
      document.getElementById(targetTab).classList.add("active");
    });
  });
}
{
  const videoWraps = document.querySelectorAll(".video-wrap");
  videoWraps.forEach((wrap) => {
    wrap.addEventListener("click", () => {
      const video = wrap.querySelector(".video-play");
      const playIcon = wrap.querySelector(".play-icon");

      if (video.paused || video.ended) {
        video.play();
        playIcon.style.display = "none";
      } else {
        video.pause();
        playIcon.style.display = "block";
      }
    });
  });
}

$(".marquee").marquee({
  duration: 15000,
  gap: 0,
  delayBeforeStart: 0,
  direction: "left",
  duplicated: true,
  duplicateCount: 5,
  startVisible: true,
  pauseOnHover: true,
});

{
  let accordionHead = document.querySelectorAll(".accordion-head");
  let accordionContent = document.querySelectorAll(".accordion-content");
  accordionHead.forEach((head) => {
    head.addEventListener("click", () => {
      accordionContent.forEach((content) => {
        if (content.parentElement === head.parentElement) {
          if (!content.classList.contains("open")) {
            content.style.maxHeight = content.scrollHeight + "px";
            content.classList.add("open");
            head.classList.add("open");
          } else {
            content.style.maxHeight = null;
            content.classList.remove("open");
            head.classList.remove("open");
          }
        } else {
          content.style.maxHeight = null;
          content.classList.remove("open");
          let otherHead = content.previousElementSibling;
          if (otherHead) {
            otherHead.classList.remove("open");
          }
        }
      });
    });
  });
}
