document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebar-backdrop");
  const toggleButton = document.getElementById("sidebar-toggle");
  const closeButton = document.getElementById("sidebar-close");

  const headerScroll = () => {
    const headerActive = document.getElementById("header-active-nav");
    if (headerActive) {
      if (window.scrollY > 500) {
        headerActive.classList.remove("header-normal");
      } else {
        headerActive.classList.add("header-active");
      }
    }
  };

  const toggleSidebar = () => {
    const isSidebarOpen = !sidebar.classList.contains("-translate-x-full");
    if (isSidebarOpen) {
      sidebar.classList.add("-translate-x-full");
      backdrop.classList.add("hidden");
    } else {
      sidebar.classList.remove("-translate-x-full");
      backdrop.classList.remove("hidden");
    }
  };

  // Event listener to open/close the sidebar using the toggle button
  toggleButton.addEventListener("click", toggleSidebar);

  // Event listener to close the sidebar using the close button
  closeButton.addEventListener("click", toggleSidebar);

  // Event listener to close the sidebar by clicking the backdrop
  backdrop.addEventListener("click", toggleSidebar);

  const nav = document.getElementById("main-nav");
  if (nav) {
    nav.addEventListener("click", function (e) {
      const li = e.target.closest("li");
      if (!li) return;
      // Remove active from all
      nav.querySelectorAll("li").forEach((el) => el.classList.remove("active"));
      // Add active to clicked
      li.classList.add("active");
    });
  }
  const scrollToTopButton = document.getElementById("scroll-to-top");
  if (scrollToTopButton) {
    scrollToTopButton.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }
  const scrollToTop = () => {
    const scrollToTopButton = document.getElementById("scroll-to-top");
    if (scrollToTopButton) {
      if (window.scrollY > 500) {
        scrollToTopButton.classList.remove("hidden");
      } else {
        scrollToTopButton.classList.add("hidden");
      }
    }
  };

  // Initial check on page h

  // FAQ Accordion logic explained step by step:
  // 1. Select all FAQ question buttons inside the accordion.
  document
    .querySelectorAll("#faq-accordion .faq-question")
    .forEach((btn, idx, arr) => {
      // 2. Add a click event listener to each button.
      btn.addEventListener("click", function () {
        // 3. On click, loop through all buttons.
        arr.forEach((otherBtn, i) => {
          const answer = otherBtn.parentElement.querySelector(".faq-answer");
          const arrow = otherBtn.querySelector(".faq-arrow");
          if (otherBtn === btn) {
            // 4. If it's the clicked button:
            //    - Show its answer.
            //    - Set aria-expanded to true.
            //    - Add 'faq-active' class.
            //    - Change icon to plus.
            answer.classList.remove("hidden");
            answer.classList.add("block");
            otherBtn.classList.add("faq-active");
            otherBtn.setAttribute("aria-expanded", "true");
            arrow.classList.remove("ph-plus");
            arrow.classList.add("ph-minus");
          } else {
            // 5. For all other buttons:
            //    - Hide their answers.
            //    - Set aria-expanded to false.
            //    - Remove 'faq-active' class.
            //    - Change icon to minus.
            answer.classList.add("hidden");
            answer.classList.remove("block");
            otherBtn.classList.remove("faq-active");
            otherBtn.setAttribute("aria-expanded", "false");
            arrow.classList.remove("ph-minus");
            arrow.classList.add("ph-plus");
          }
        });
      });
    });
  window.addEventListener("scroll", scrollToTop, headerScroll);
  scrollToTop();
  headerScroll();
});
