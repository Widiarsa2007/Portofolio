const tombolMenuMobile = document.getElementById("btn-menu");
const menuUtama = document.querySelector(".daftar-menu");

tombolMenuMobile.addEventListener("click", function () {
  menuUtama.classList.toggle("menu-terbuka");
});

const tautanMenu = document.querySelectorAll(".daftar-menu a");
tautanMenu.forEach(function (tautan) {
  tautan.addEventListener("click", function () {
    if (menuUtama.classList.contains("menu-terbuka")) {
      menuUtama.classList.remove("menu-terbuka");
    }
  });
});

const tombolScrollAtas = document.getElementById("btn-scroll-top");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    tombolScrollAtas.classList.add("mode-tampil");
  } else {
    tombolScrollAtas.classList.remove("mode-tampil");
  }
});

tombolScrollAtas.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

const formPesan = document.getElementById("contact-form-data");
const inputNama = document.getElementById("name-input");
const inputEmail = document.getElementById("email-input");
const inputPesan = document.getElementById("message-input");

const peringatanNama = document.getElementById("name-error");
const peringatanEmail = document.getElementById("email-error");
const peringatanPesan = document.getElementById("message-error");

formPesan.addEventListener("submit", function (event) {
  event.preventDefault();
  let statusValid = true;

  if (inputNama.value.trim() === "") {
    peringatanNama.textContent = "Nama tidak boleh kosong.";
    peringatanNama.style.display = "block";
    statusValid = false;
  } else {
    peringatanNama.style.display = "none";
  }

  const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!polaEmail.test(inputEmail.value)) {
    peringatanEmail.textContent = "Masukkan format email yang valid.";
    peringatanEmail.style.display = "block";
    statusValid = false;
  } else {
    peringatanEmail.style.display = "none";
  }

  if (inputPesan.value.trim().length < 10) {
    peringatanPesan.textContent =
      "Pesan harus terdiri dari minimal 10 karakter.";
    peringatanPesan.style.display = "block";
    statusValid = false;
  } else {
    peringatanPesan.style.display = "none";
  }

  if (statusValid) {
    alert("Pesan berhasil dikirim! Terima kasih.");
    formPesan.reset();
  }
});

const progressBars = document.querySelectorAll(".progress-fill");

const observerProgress = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const progressBar = entry.target;
        progressBar.style.width = progressBar.dataset.width;
        observerProgress.unobserve(progressBar);
      }
    });
  },
  {
    threshold: 0.5,
  },
);

progressBars.forEach(function (progressBar) {
  observerProgress.observe(progressBar);
});

const observerScroll = new IntersectionObserver(
  function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("efek-aktif");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
  },
);

document
  .querySelectorAll(".efek-muncul, .dari-kiri, .dari-kanan, .zoom-masuk")
  .forEach(function (elemen) {
    observerScroll.observe(elemen);
  });
