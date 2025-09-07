let hours = 3;
let minutes = 28;
let seconds = 35;

function updateTimer() {

  if (seconds === 0) {
    if (minutes === 0) {
      if (hours === 0) {
        clearInterval(timer);
        document.getElementById("countdown").innerText = "00 : 00 : 00";
        return;
      }
      hours--;
      minutes = 59;
      seconds = 59;
    } else {
      minutes--;
      seconds = 59;
    }
  } else {
    seconds--;
  }


  let h = hours.toString().padStart(2, "0");
  let m = minutes.toString().padStart(2, "0");
  let s = seconds.toString().padStart(2, "0");

  document.getElementById("countdown").innerText = `${h} : ${m} : ${s}`;
}


let timer = setInterval(updateTimer, 1000);



function changeImage(el) {
  document.getElementById("mainImage").src = el.src;
  document.querySelectorAll(".thumb-img").forEach(img => img.classList.remove("active"));
  el.classList.add("active");
}

function changeQty(num) {
  let qtyInput = document.getElementById("qty");
  let current = parseInt(qtyInput.value);
  if (current + num > 0) {
    qtyInput.value = current + num;
  }
}



let backToTopBtn = document.getElementById("backToTop");

window.onscroll = function () {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    backToTopBtn.style.display = "block";
  } else {
    backToTopBtn.style.display = "none";
  }
};

backToTopBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

