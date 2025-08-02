gsap.registerPlugin(ScrollTrigger);

// ✅ 전역 변수 중복 선언 방지
if (typeof introTriggers === 'undefined') {
  var introTriggers = [];
}

// ✅ 전역 함수화
function setupIntroScrollTrigger() {
  introTriggers.forEach(trigger => trigger.kill());
  introTriggers = [];

  const intro = document.querySelector(".intro");
  if (!intro) return;

  if (window.innerWidth > 768) {
    gsap.set(".intro .img-scale-container", {
      scale: 1,
      transformOrigin: "center center"
    });

    introTriggers.push(
      ScrollTrigger.create({
        trigger: ".intro",
        start: "top top",
        end: "+=4000",
        scrub: true,
        pin: true,
        anticipatePin: 1,
      })
    );

    introTriggers.push(
      gsap.to(".intro .img-scale-container", {
        scale: 9,
        ease: "none",
        transformOrigin: "center center",
        scrollTrigger: {
          trigger: ".intro",
          start: "top center",
          end: "+=4000",
          scrub: 0.3,
        }
      }).scrollTrigger
    );

    introTriggers.push(
      ScrollTrigger.create({
        trigger: ".intro",
        start: "top center",
        end: "+=4000",
        scrub: 0.3,
        onUpdate: (self) => {
          const progress = self.progress;
          const fadeStart = 0.8;
          const fadeEnd = 1;
          let currentOpacity;

          if (progress < fadeStart) {
            currentOpacity = 1;
          } else if (progress >= fadeEnd) {
            currentOpacity = 0;
          } else {
            currentOpacity = 0.8 - ((progress - fadeStart) / (fadeEnd - fadeStart));
          }

          gsap.set([".intro .img-wrapper", ".intro .title .mainTitle h1"], {
            opacity: currentOpacity
          });
        }
      })
    );

    gsap.set(".intro", { height: "auto" });

  } else {
    // 모바일 대응
    gsap.set(".intro", { height: "100vh" });
    gsap.set([".intro .img-wrapper", ".intro .title .mainTitle h1"], {
      opacity: 1
    });
    gsap.set(".intro .img-scale-container", {
      scale: 1
    });
  }

  ScrollTrigger.refresh();
}

// ✅ 전역 노출 (layout.js에서 실행 가능하게)
window.setupIntroScrollTrigger = setupIntroScrollTrigger;

// ✅ 리사이즈 대응 (자동 재실행)
window.addEventListener("resize", () => {
  setupIntroScrollTrigger();
});
