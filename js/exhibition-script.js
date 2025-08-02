//1.스크립트 위로 튕기는것
$(document).on('click', 'a[href="#"]', function(e){
  e.preventDefault();
});




document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("section.ex");

  sections.forEach(section => {
    const slider = section.querySelector(".mainSlider");
    const slides = section.querySelectorAll(".mainSlide");
    const dots = section.querySelectorAll(".dot");
    const tabs = section.querySelectorAll(".top .right ul li");
    const rightBoxes = section.querySelectorAll(".right-tab");
    const btnRight = section.querySelector(".arrow.right");
    const btnLeft = section.querySelector(".arrow.left");

    let currentIndex = 0;
    let currentPosterWrapper = section.querySelector(".right-tab.active .rBox");
    let isAnimating = false;

    // ✅ 슬라이드 이동 함수
    function goToSlide(index) {
      slider.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach(dot => dot.classList.remove("active"));
      dots[index].classList.add("active");
    }

    function nextSlide() {
      currentIndex = (currentIndex + 1) % slides.length;
      goToSlide(currentIndex);
    }

    let slideInterval = setInterval(nextSlide, 3500); // 자동 슬라이드

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        clearInterval(slideInterval);
        currentIndex = i;
        goToSlide(currentIndex);
      });
    });

    goToSlide(currentIndex);

    // ✅ 슬라이드 버튼 함수들
    function getPosterWidthWithGap() {
      const poster = currentPosterWrapper?.querySelector(".poster");
      if (!poster) return 0;
      const style = window.getComputedStyle(poster);
      const marginRight = parseFloat(style.marginRight || 0);
      const marginLeft = parseFloat(style.marginLeft || 0);
      return poster.offsetWidth + marginLeft + marginRight;
    }

    function getMoveX() {
      const base = getPosterWidthWithGap();
      if (window.innerWidth >= 1280) return base + 29;
      else return base;
    }

    function nextPoster() {
      if (isAnimating || !currentPosterWrapper) return;
      isAnimating = true;

      const moveX = getMoveX();
      const firstPoster = currentPosterWrapper.querySelector(".poster");
      const clone = firstPoster.cloneNode(true);
      currentPosterWrapper.appendChild(clone);

      currentPosterWrapper.style.transition = "transform 0.6s ease-in-out";
      currentPosterWrapper.style.transform = `translateX(-${moveX}px)`;

      setTimeout(() => {
        currentPosterWrapper.style.transition = "none";
        currentPosterWrapper.style.transform = "translateX(0)";
        currentPosterWrapper.removeChild(firstPoster);
        isAnimating = false;
      }, 600);
    }

    function prevPoster() {
      if (isAnimating || !currentPosterWrapper) return;
      isAnimating = true;

      const moveX = getMoveX();
      const posters = currentPosterWrapper.querySelectorAll(".poster");
      const lastPoster = posters[posters.length - 1];
      const clone = lastPoster.cloneNode(true);
      currentPosterWrapper.insertBefore(clone, posters[0]);

      currentPosterWrapper.style.transition = "none";
      currentPosterWrapper.style.transform = `translateX(-${moveX}px)`;

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          currentPosterWrapper.style.transition = "transform 0.6s ease-in-out";
          currentPosterWrapper.style.transform = "translateX(0)";
        });
      });

      setTimeout(() => {
        const postersAfter = currentPosterWrapper.querySelectorAll(".poster");
        currentPosterWrapper.removeChild(postersAfter[postersAfter.length - 1]);
        isAnimating = false;
      }, 600);
    }

    if (btnRight) btnRight.addEventListener("click", nextPoster);
    if (btnLeft) btnLeft.addEventListener("click", prevPoster);

    // ✅ 탭 기능 (섹션 내에서만 동작하도록)
    tabs.forEach((tab, index) => {
      if (index === tabs.length - 1) return; // 마지막 아이콘 제외

      tab.addEventListener("click", (e) => {
        e.preventDefault();

        tabs.forEach((el, i) => {
          if (i !== tabs.length - 1) el.classList.remove("active");
        });
        tab.classList.add("active");

        rightBoxes.forEach((box) => box.classList.remove("active"));
        if (rightBoxes[index]) {
          rightBoxes[index].classList.add("active");
          currentPosterWrapper = rightBoxes[index].querySelector(".rBox");
        }
      });
    });
  });
});





/* 아이콘 li 클릭시 드롭다운 메뉴 */
document.addEventListener("DOMContentLoaded", () => {
  // 모든 .right에 대해 반복
  const rightBoxes = document.querySelectorAll(".right");

  rightBoxes.forEach((rightBox) => {
    const anchor = rightBox.querySelector("ul > li:last-child > a");

    if (!anchor) return;

    // 클릭 시 자신에게만 .active 토글
    anchor.addEventListener("click", (e) => {
      e.preventDefault();

      // 먼저, 모든 .right 안의 a에서 .active 제거
      document.querySelectorAll(".right ul > li:last-child > a.active").forEach((el) => {
        if (el !== anchor) el.classList.remove("active");
      });

      // 자기 자신은 toggle
      anchor.classList.toggle("active");
    });
  });

  // 문서 전체 클릭 시 외부 영역이면 모두 닫기
  document.addEventListener("click", (e) => {
    const isInsideRight = [...document.querySelectorAll(".right")].some((rightBox) =>
      rightBox.contains(e.target)
    );

    if (!isInsideRight) {
      document.querySelectorAll(".right ul > li:last-child > a.active").forEach((el) => {
        el.classList.remove("active");
      });
    }
  });
});




