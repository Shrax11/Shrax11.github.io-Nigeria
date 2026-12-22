
/* =====================================
   NAIJA LEGACY - MAIN JAVASCRIPT
===================================== */

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const opened = navLinks.classList.toggle("open");

    menuToggle.classList.toggle("active", opened);
    menuToggle.setAttribute("aria-expanded", opened);
  });

  // CLOSE MENU WHEN A LINK IS CLICKED

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // CLOSE MENU WHEN CLICKING OUTSIDE

  document.addEventListener("click", event => {
    if (
      !menuToggle.contains(event.target) &&
      !navLinks.contains(event.target)
    ) {
      navLinks.classList.remove("open");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

// SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach(element => {
    element.classList.add("active");
  });
}

// ACTIVE NAVIGATION LINK

const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll("#navLinks a").forEach(link => {
  const linkPage = link.getAttribute("href");

  if (linkPage === currentPage) {
    link.classList.add("active");
  } else {
    link.classList.remove("active");
  }
});

// SHARED FOOTER

const footer = document.getElementById("footer");

if (footer) {
  footer.innerHTML = `
    <div class="container footer-inner">

      <a href="index.html" class="logo">
        NAIJA<span> LEGACY</span>
      </a>

      <p>
        Celebrating our past.<br>
        Appreciating our present.<br>
        Inspiring our future.
      </p>

      <div class="footer-links">
        <a href="index.html">Home</a>
        <a href="history.html">History</a>
        <a href="achievements.html">Achievements</a>
        <a href="culture.html">Culture</a>
        <a href="recent-events.html">Recent Events</a>
        <a href="about.html">About</a>
      </div>

      <div class="footer-bottom">
        © ${new Date().getFullYear()} Naija Legacy.
        Proudly celebrating Nigeria 🇳🇬
      </div>

    </div>
  `;
}

// SMOOTH PAGE NAVIGATION

document.querySelectorAll('a[href$=".html"]').forEach(link => {
  link.addEventListener("click", event => {
    const destination = new URL(link.href, window.location.href);

    if (destination.origin === window.location.origin &&
        destination.pathname === window.location.pathname) {
      return;
    }

    // Allow the browser to navigate normally.
  });
});

// INITIALISE

window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

console.log("Naija Legacy website successfully loaded!");
