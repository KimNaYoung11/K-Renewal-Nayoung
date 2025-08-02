window.addEventListener("DOMContentLoaded", () => {
  const artSections = document.querySelectorAll("section.art1");

  artSections.forEach(section => {
    const posterWrapper = section.querySelector(".slides");

    const getPosterSize = () => {
      const poster = section.querySelector(".poster");
      const isMobile = window.innerWidth <= 1024;
      return isMobile
        ? poster.offsetHeight + 40  // margin-bottom 포함
        : poster.offsetWidth + 10;
    };

    let isAnimating = false;

    function setBigClass(index = 0) {
      const posters = posterWrapper.querySelectorAll(".poster");
      posters.forEach(p => p.classList.remove("big"));
      if (posters.length > index) posters[index].classList.add("big");
    }

    function nextPoster() {
      if (isAnimating) return;
      isAnimating = true;

      const posters = posterWrapper.querySelectorAll(".poster");
      const isMobile = window.innerWidth <= 1024;
      const moveDistance = getPosterSize() * 0.57;

      if (isMobile) {
        // STEP 1: 마지막 포스터를 맨 위로
        const lastPoster = posters[posters.length - 1];
        posterWrapper.insertBefore(lastPoster, posters[0]);

        // STEP 2: 순간적으로 아래로 이동시켜 놓고
        posterWrapper.style.transition = "none";
        posterWrapper.style.transform = `translateY(-${moveDistance}px)`;

        // STEP 3: 트랜지션 적용 후 다시 원래 위치로 이동 (위에서 등장 효과)
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            posterWrapper.style.transition = "transform 0.8s ease-in-out";
            posterWrapper.style.transform = "translateY(0)";
          });
        });

        setTimeout(() => {
          isAnimating = false;
          setBigClass(0);
        }, 800);
      } else {
        // 기존 가로 슬라이드 동작
        const moveDistanceX = moveDistance;
        const firstPoster = posters[0];

        posters.forEach(p => p.classList.remove("big"));
        if (posters[1]) posters[1].classList.add("big");

        posterWrapper.style.transition = "transform 0.8s ease-in-out";
        posterWrapper.style.transform = `translateX(-${moveDistanceX}px)`;

        setTimeout(() => {
          posterWrapper.style.transition = "none";
          posterWrapper.appendChild(firstPoster);
          posterWrapper.style.transform = "translateX(0)";
          isAnimating = false;
        }, 800);
      }
    }

    section.querySelector(".arrow.right").addEventListener("click", nextPoster);

    setBigClass(0);
  });
});

