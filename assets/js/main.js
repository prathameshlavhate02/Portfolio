(function () {
  "use strict";

  // Select the form with the class .php-email-form
  let form = document.querySelector('.php-email-form');

  form.addEventListener('submit', function (event) {
    event.preventDefault(); // Prevent the default browser form submission

    // Get the display elements
    let loading = form.querySelector('.loading');
    let errorMessage = form.querySelector('.error-message');
    let sentMessage = form.querySelector('.sent-message');

    // Show loading message, hide others
    loading.style.display = 'block';
    errorMessage.style.display = 'none';
    sentMessage.style.display = 'none';

    // Use the Fetch API to send the form data
    fetch(form.action, {
      method: form.method,
      body: new FormData(form),
      headers: {
        'X-Requested-With': 'XMLHttpRequest'
      }
    })
    .then(response => {
      // Check if the server response is OK (status 200-299)
      if (response.ok) {
        return response.text();
      } else {
        // If not OK, throw an error to be caught by the .catch block
        throw new Error(`Server error: ${response.status} ${response.statusText}`);
      }
    })
    .then(data => {
      // Hide loading message
      loading.style.display = 'none';
      
      // Check the text response from the PHP script
      if (data.trim() === 'Your message has been sent. Thank you!') {
        sentMessage.innerHTML = data.trim();
        sentMessage.style.display = 'block';
        form.reset(); // Clear the form fields
      } else {
        // If the PHP script returned an error message, display it
        errorMessage.innerHTML = data.trim() || 'Form submission failed!';
        errorMessage.style.display = 'block';
      }
    })
    .catch(error => {
      // This block catches network errors or errors thrown from the .then block
      loading.style.display = 'none';
      errorMessage.innerHTML = 'Oops! A network error occurred. Please try again later.';
      errorMessage.style.display = 'block';
      console.error('Form submission error:', error);
    });
  });
})();



/**
* Template Name: MyResume
* Template URL: https://bootstrapmade.com/free-html-bootstrap-template-my-resume/
* Updated: Jun 29 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Header toggle
   */
  const headerToggleBtn = document.querySelector('.header-toggle');

  function headerToggle() {
    document.querySelector('#header').classList.toggle('header-show');
    headerToggleBtn.classList.toggle('bi-list');
    headerToggleBtn.classList.toggle('bi-x');
  }
  headerToggleBtn.addEventListener('click', headerToggle);

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.header-show')) {
        headerToggle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Init typed.js
   */
  const selectTyped = document.querySelector('.typed');
  if (selectTyped) {
    let typed_strings = selectTyped.getAttribute('data-typed-items');
    typed_strings = typed_strings.split(',');
    new Typed('.typed', {
      strings: typed_strings,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000
    });
  }

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Animate the skills items on reveal
   */
  let skillsAnimation = document.querySelectorAll('.skills-animation');
  skillsAnimation.forEach((item) => {
    new Waypoint({
      element: item,
      offset: '80%',
      handler: function(direction) {
        let progress = item.querySelectorAll('.progress .progress-bar');
        progress.forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  });

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

})();

/*--------------------------------------------------------------
# Certificates & Gallery - Interactive Showcase
--------------------------------------------------------------*/

document.addEventListener("DOMContentLoaded", function () {

  // Certificate collection
  const certificates = [
    {
      image: "assets/img/certificate/50day.png",
      name: "50 Days of LeetCode",
      issuer: "Successfully completed the 50 Days of LeetCode challenge."
    },
    {
      image: "assets/img/certificate/100day.png",
      name: "100 Days of LeetCode",
      issuer: "Successfully completed the 100 Days of LeetCode challenge."
    },
    {
      image: "assets/img/certificate/hackathon-1.jpeg",
      name: "SIH Internal Hackathon",
      issuer: "Internal hackathon conducted by SIH with 1st prize at college level."
    },
    {
      image: "assets/img/certificate/hackathon-2.jpeg",
      name: "SIH Internal Hackathon",
      issuer: "Internal hackathon conducted by SIH with 1st prize at college level."
    },
    {
      image: "assets/img/certificate/arcade.png",
      name: "Google Arcade Program",
      issuer: "Successfully completed the Google Arcade Program with 90 points."
    },
    {
      image: "assets/img/certificate/codewonders.jpg",
      name: "CodeWonders",
      issuer: "Full Stack Development in PHP - Foundation."
    },
    {
      image: "assets/img/certificate/future-intern.jpg",
      name: "Future Interns",
      issuer: "Full Stack Web Development Internship."
    },
    {
      image: "assets/img/certificate/google-simplearn.jpg",
      name: "Simplilearn SkillUP",
      issuer: "Introduction to Generative AI Studio."
    },
    {
      image: "assets/img/certificate/tata.jpg",
      name: "TATA Forage",
      issuer: "Data Visualisation: Empowering Business with Effective Insights."
    },
    {
      image: "assets/img/certificate/walstar.jpg",
      name: "Walstar Technologies",
      issuer: "Web Development Internship."
    },
    {
      image: "assets/img/certificate/c++.jpeg",
      name: "C++ Programming",
      issuer: "Successfully completed the C++ Programming course."
    },
    {
      image: "assets/img/certificate/Dyp-1.jpeg",
      name: "Workshop on AR/VR",
      issuer: "Successfully completed the workshop on AR/VR conducted by DYP-CET."
    },
    {
      image: "assets/img/certificate/Dyp-2.jpeg",
      name: "Workshop on AR/VR",
      issuer: "Successfully completed the workshop on AR/VR conducted by DYP-CET."
    },
    {
      image: "assets/img/certificate/google-cloud.jpeg",
      name: "Google Cloud",
      issuer: "Google Cloud Fundamentals: Core Infrastructure."
    }
  ];

  let currentIndex = 0;

  // DOM elements
  const featuredImage =
    document.getElementById("featuredCertificate");

  const certificateFrame =
    document.getElementById("certificateFrame");

  const certificateName =
    document.getElementById("certificateName");

  const certificateIssuer =
    document.getElementById("certificateIssuer");

  const certificateCounter =
    document.getElementById("certificateCounter");

  const certificateProgress =
    document.getElementById("certificateProgress");

  const thumbnails =
    document.getElementById("certificateThumbnails");

  const prevButton =
    document.getElementById("certPrev");

  const nextButton =
    document.getElementById("certNext");

  const galleryCount =
    document.getElementById("galleryCount");

  // Check required elements
  if (
    !featuredImage ||
    !certificateFrame ||
    !certificateName ||
    !certificateIssuer ||
    !certificateCounter ||
    !certificateProgress ||
    !thumbnails ||
    !prevButton ||
    !nextButton
  ) {
    console.error("Certificate gallery elements missing.");
    return;
  }

  const total = certificates.length;

  // Update total certificate count
  if (galleryCount) {
    galleryCount.textContent =
      String(total).padStart(2, "0") + " CERTIFICATES";
  }

  /*--------------------------------------------------------------
  # Create Certificate Thumbnails
  --------------------------------------------------------------*/

  certificates.forEach((certificate, index) => {

    const button = document.createElement("button");

    button.className = "certificate-thumb";
    button.type = "button";

    button.setAttribute(
      "aria-label",
      "View " + certificate.name
    );

    button.setAttribute("aria-pressed", "false");

    const image = document.createElement("img");

    image.src = certificate.image;
    image.alt = certificate.name;
    image.loading = "lazy";

    button.appendChild(image);

    button.addEventListener("click", function () {
      showCertificate(index, true);
    });

    thumbnails.appendChild(button);

  });

  /*--------------------------------------------------------------
  # Display Certificate
  --------------------------------------------------------------*/

  function showCertificate(index, userInteraction = false) {

    // Keep index within certificate collection
    currentIndex = (index + total) % total;

    const certificate = certificates[currentIndex];

    const formattedCurrent =
      String(currentIndex + 1).padStart(2, "0");

    const formattedTotal =
      String(total).padStart(2, "0");

    // Image transition
    featuredImage.classList.add("changing");

    const newImage = new Image();

    newImage.onload = function () {

      featuredImage.src = certificate.image;
      featuredImage.alt = certificate.name;

      requestAnimationFrame(function () {
        featuredImage.classList.remove("changing");
      });

    };

    newImage.onerror = function () {

      featuredImage.classList.remove("changing");

      console.error(
        "Certificate image not found:",
        certificate.image
      );

    };

    newImage.src = certificate.image;

    // Update certificate information
    certificateName.textContent = certificate.name;

    certificateIssuer.textContent = certificate.issuer;

    certificateCounter.textContent =
      formattedCurrent + " / " + formattedTotal;

    // Update progress bar
    certificateProgress.style.width =
      ((currentIndex + 1) / total * 100) + "%";

    // Update active thumbnail
    const allThumbnails =
      thumbnails.querySelectorAll(".certificate-thumb");

    allThumbnails.forEach(function (thumbnail, i) {

      const isActive = i === currentIndex;

      thumbnail.classList.toggle("active", isActive);

      thumbnail.setAttribute(
        "aria-pressed",
        String(isActive)
      );

      /*
       * IMPORTANT:
       * Do not scroll the page during initial loading.
       * Scroll the thumbnail only after the visitor
       * manually selects or navigates a certificate.
       */
      if (isActive && userInteraction) {

        thumbnail.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "nearest"
        });

      }

    });

    // Animate featured certificate frame
    certificateFrame.classList.remove("animate");

    void certificateFrame.offsetWidth;

    certificateFrame.classList.add("animate");

  }

  /*--------------------------------------------------------------
  # Previous Certificate
  --------------------------------------------------------------*/

  prevButton.addEventListener("click", function () {
    showCertificate(currentIndex - 1, true);
  });

  /*--------------------------------------------------------------
  # Next Certificate
  --------------------------------------------------------------*/

  nextButton.addEventListener("click", function () {
    showCertificate(currentIndex + 1, true);
  });

  /*--------------------------------------------------------------
  # Keyboard Navigation
  --------------------------------------------------------------*/

  document.addEventListener("keydown", function (event) {

    const section = document.getElementById("certificates");

    if (!section || !section.contains(document.activeElement)) {
      return;
    }

    if (event.key === "ArrowRight") {
      showCertificate(currentIndex + 1, true);
    }

    if (event.key === "ArrowLeft") {
      showCertificate(currentIndex - 1, true);
    }

  });

  /*--------------------------------------------------------------
  # Initial Certificate
  --------------------------------------------------------------*/

  // Initialize the first certificate without scrolling the page.
  showCertificate(0, false);

});


// project section


const projectTrack = document.querySelector(".project-track");

const nextProject = document.getElementById("projectNext");
const prevProject = document.getElementById("projectPrev");

if (projectTrack && nextProject && prevProject) {

  nextProject.addEventListener("click", () => {
    projectTrack.scrollBy({
      left: projectTrack.clientWidth * 0.75,
      behavior: "smooth"
    });
  });

  prevProject.addEventListener("click", () => {
    projectTrack.scrollBy({
      left: -projectTrack.clientWidth * 0.75,
      behavior: "smooth"
    });
  });

}
