// Mobile navigation and booking enquiry behaviour.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "×" : "☰";
  });
}

document.querySelectorAll(".year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const bookingForm = document.querySelector("#bookingForm");

if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(bookingForm);
    const name = formData.get("name");
    const service = formData.get("service");
    const date = formData.get("date") || "Not specified";
    const message = formData.get("message") || "No extra details";

    const enquiry = [
      "Hello Orapa Smart Photo Studio!",
      "",
      "My name is " + name + ".",
      "I would like to enquire about: " + service + ".",
      "Preferred date: " + date + ".",
      "Details: " + message
    ].join("\n");

   <a href="https://web.whatsapp.com/" target="_blank" rel="noopener">Chat on WhatsApp ↗</a>

    window.location.href = whatsappUrl;
  });
}


/* =====================================
   ORAPA STUDIO GALLERY SLIDESHOW
===================================== */

const galleryImages = document.querySelectorAll(".gallery-grid img");

const galleryPhotos = [
  "assets/images/gallery-1.jpg",
  "assets/images/gallery-2.jpg",
  "assets/images/gallery-3.jpg",
  "assets/images/gallery-4.jpg",
  "assets/images/gallery-5.jpg",
  "assets/images/gallery-6.jpg",
  "assets/images/hero.jpg"
];

galleryImages.forEach((img, index) => {
  let currentIndex = index % galleryPhotos.length;

  if (galleryPhotos.length < 2) return;

  setInterval(() => {
    const nextIndex = (currentIndex + 1) % galleryPhotos.length;

    const nextPhoto = new Image();

    nextPhoto.onload = () => {
      img.classList.add("fade-out");

      setTimeout(() => {
        img.src = nextPhoto.src;
        currentIndex = nextIndex;

        img.classList.remove("fade-out");
      }, 700);
    };

    nextPhoto.onerror = () => {
      console.error("Image not found:", galleryPhotos[nextIndex]);
      currentIndex = nextIndex;
    };

    nextPhoto.src = galleryPhotos[nextIndex];
  }, 30000);
});


/* =====================================
   ORAPA STUDIO HERO SLIDESHOW
===================================== */

const heroImage = document.getElementById("heroSlideshow");

const heroImages = [
  "assets/images/hero.jpg",
  "assets/images/gallery-2.jpg",
];

let currentImage = 0;

if (heroImage && heroImages.length > 1) {
  setInterval(() => {
    const nextIndex = (currentImage + 1) % heroImages.length;
    const nextPhoto = new Image();

    nextPhoto.onload = () => {
      heroImage.classList.add("fade-out");

      setTimeout(() => {
        heroImage.src = nextPhoto.src;
        currentImage = nextIndex;
        heroImage.classList.remove("fade-out");
      }, 600);
    };

    nextPhoto.onerror = () => {
      console.error("Image not found:", heroImages[nextIndex]);
      currentImage = nextIndex;
    };

    nextPhoto.src = heroImages[nextIndex];
  }, 20000);
}
