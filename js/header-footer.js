const isNestedPage =
  window.location.pathname.includes("/services/");

const basePath = isNestedPage ? "../" : "";

/* =========================
   HEADER LOAD
========================= */

fetch(`${basePath}components/header.html`)

.then((res) => res.text())

.then((data) => {

  document.getElementById("header").innerHTML = data;
  // ACTIVE MENU

const currentPage =
  window.location.pathname
  .split("/")
  .pop();

const navLinks =
  document.querySelectorAll(".nav-links a");

navLinks.forEach((link) => {

  const linkPage =
    link.getAttribute("href");

  if(linkPage === currentPage){

    link.classList.add("active");

  }

});

  /* =========================
     FIX LINKS FOR NESTED PAGES
  ========================= */

  if(isNestedPage){

    // ALL LINKS

    const allLinks =
      document.querySelectorAll("a");

    allLinks.forEach((link) => {

      const href =
        link.getAttribute("href");

      if(
        href &&
        !href.startsWith("http") &&
        !href.startsWith("https") &&
        !href.startsWith("tel:") &&
        !href.startsWith("mailto:") &&
        !href.startsWith("#") &&
        !href.startsWith("javascript") &&
        !href.startsWith("../")
      ){

        link.setAttribute(
          "href",
          "../" + href
        );

      }

    });

    // LOGO IMAGE

    const logoImage =
      document.querySelector(".logo img");

    if(logoImage){

      logoImage.src =
        "../images/logo1.jpg";

    }

  }

  /* =========================
     MOBILE MENU
  ========================= */

  const menuToggle =
    document.getElementById("menuToggle");

  const navbar =
    document.getElementById("navbar");

  if(menuToggle && navbar){

    menuToggle.addEventListener("click", () => {

      navbar.classList.toggle("active");

    });

  }

  /* =========================
     MOBILE DROPDOWN
  ========================= */

  const dropdown =
    document.getElementById("dropdown");

  if(dropdown){

    dropdown.addEventListener("click", (e) => {

      if(window.innerWidth <= 768){

        e.stopPropagation();

        dropdown.classList.toggle("active");

      }

    });

  }

})

.catch((error) => {

  console.log("Header Load Error :", error);

});

/* =========================
   FOOTER LOAD
========================= */

fetch(`${basePath}components/footer.html`)

.then((res) => res.text())

.then((data) => {

  document.getElementById("footer").innerHTML = data;

  /* =========================
     FIX FOOTER LINKS
  ========================= */

  if(isNestedPage){

    const footerLinks =
      document.querySelectorAll("#footer a");

    footerLinks.forEach((link) => {

      const href =
        link.getAttribute("href");

      if(
        href &&
        !href.startsWith("http") &&
        !href.startsWith("https") &&
        !href.startsWith("tel:") &&
        !href.startsWith("mailto:") &&
        !href.startsWith("#") &&
        !href.startsWith("../")
      ){

        link.setAttribute(
          "href",
          "../" + href
        );

      }

    });

    // FOOTER LOGO

    const footerLogo =
      document.querySelector(".footer-logo img");

    if(footerLogo){

      footerLogo.src =
        "../images/logo1.jpg";

    }

  }

})

.catch((error) => {

  console.log("Footer Load Error :", error);

});

console.log("Header & Footer Loaded Successfully");


