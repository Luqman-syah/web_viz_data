(function () {
  "use strict";

  // --- Nav ---
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      navToggle.classList.toggle("open");
      navLinks.classList.toggle("open");
    });

    document.querySelectorAll(".nav-link").forEach(function (link) {
      link.addEventListener("click", function () {
        navToggle.classList.remove("open");
        navLinks.classList.remove("open");
      });
    });
  }

  // --- Scroll-spy ---
  var sections = document.querySelectorAll(".section[id]");
  var navItems = document.querySelectorAll(".nav-link");

  function updateActiveNav() {
    var scrollY = window.scrollY + 100;

    var currentId = sections[0].id;

    sections.forEach(function (section) {
      if (scrollY >= section.offsetTop) {
        currentId = section.id;
      }
    });

    var nearBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 5;
    if (nearBottom) {
      currentId = sections[sections.length - 1].id;
    }

    navItems.forEach(function (item) {
      item.classList.remove("active");
      if (item.getAttribute("href") === "#" + currentId) {
        item.classList.add("active");
      }
    });
  }

  var ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) {
      requestAnimationFrame(function () {
        updateActiveNav();
        ticking = false;
      });
      ticking = true;
    }
  });

  updateActiveNav();

  // --- Typewriter ---
  var text = "Data Enthusiast | Analysis - Viz - Machine Learning";
  var el = document.getElementById("typewriter");
  if (el) {
    var charIdx = 0;
    var speed = 80;

    function typeLoop() {
      el.textContent = text.substring(0, charIdx + 1);
      charIdx++;

      if (charIdx < text.length) {
        setTimeout(typeLoop, speed);
      } else {
        setTimeout(eraseAll, 2000);
      }
    }

    function eraseAll() {
      el.textContent = "";
      charIdx = 0;
      setTimeout(typeLoop, 300);
    }

    typeLoop();
  }
  // --- Data Rain ---
  var canvas = document.getElementById("dataRain");
  if (canvas) {
    var ctx = canvas.getContext("2d");
    var chars = "0123456789%#$&+=@/*{}[]<>|_~^";
    var drops = [];
    var fontSize = 14;
    var cols;

    function resizeCanvas() {
      var rect = canvas.parentElement.getBoundingClientRect();
      canvas.height = rect.height;
      canvas.width = Math.min(200, rect.width * 0.25);
      cols = Math.floor(canvas.width / fontSize);
      while (drops.length < cols) {
        drops.push(Math.random() * -canvas.height);
      }
      drops.length = cols;
    }

    function drawRain() {
      ctx.fillStyle = "rgba(244, 241, 233, 0.08)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = fontSize + "px monospace";
      ctx.fillStyle = "#6B8E5A";

      for (var i = 0; i < drops.length; i++) {
        var char = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(char, i * fontSize, drops[i]);
        drops[i] += fontSize * (0.15 + Math.random() * 0.3);

        if (drops[i] > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
      }

      requestAnimationFrame(drawRain);
    }

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    drawRain();
  }
})();
