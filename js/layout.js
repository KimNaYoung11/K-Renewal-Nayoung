$(function () {
  const isMainPage = document.getElementById('intro') !== null;

  // ✅ 모바일 메뉴 열림 여부 확인 함수
  function isMobileMenuOpen() {
    const menu = document.getElementById('mobileMenu');
    return menu && menu.classList.contains('show');
  }

  // ✅ header 로드
  $("#header").load("header.html", function () {
    console.log("Header loaded");

    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu) {
      mobileMenu.style.transition = 'none';
      mobileMenu.classList.remove('show');
      mobileMenu.classList.add('hidden');

      requestAnimationFrame(() => {
        mobileMenu.style.transition = '';
      });
    }

    if (typeof ScrollTrigger !== 'undefined' && typeof gsap !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
      requestAnimationFrame(() => {
        ScrollTrigger.refresh(true);
      });
    } else {
      console.error("GSAP 또는 ScrollTrigger가 로드되지 않았습니다.");
    }

    gsap.set("header", { y: "-100%" });

    if (isMainPage) {
      gsap.set("header", { y: "-100%" });

      // ✅ 메인 페이지 전용 ScrollTrigger
      ScrollTrigger.create({
        trigger: "#intro",
        start: "top top",
        end: "bottom top",
        onEnter: () => {
          if (isMobileMenuOpen()) return;
          gsap.to("header", { y: "-100%", duration: 0.3, ease: "power1.out" });
        },
        onEnterBack: () => {
          if (isMobileMenuOpen()) return;
          gsap.to("header", { y: "-100%", duration: 0.3, ease: "power1.out" });
        }
      });

      ScrollTrigger.create({
        trigger: ".main",
        start: "top-=120 top",
        end: "bottom top",
        onEnter: () => {
          if (isMobileMenuOpen()) return;
          gsap.to("header", { y: 0, duration: 0.3, ease: "power1.out" });
        },
        onEnterBack: () => {
          if (isMobileMenuOpen()) return;
          gsap.to("header", { y: 0, duration: 0.3, ease: "power1.out" });
        }
      });

      ScrollTrigger.create({
        trigger: ".main",
        start: "bottom top",
        end: "max",
        onUpdate: (self) => {
          if (isMobileMenuOpen()) return;
          if (self.direction === 1) {
            gsap.to("header", { y: "-100%", duration: 0.3, ease: "power1.out" });
          } else {
            gsap.to("header", { y: 0, duration: 0.3, ease: "power1.out" });
          }
        }
      });

    } else {
      gsap.set("header", { y: 0 });

      // ✅ 서브 페이지 헤더 show/hide
      let lastScrollTop = 0;
      window.addEventListener("scroll", () => {
        if (isMobileMenuOpen()) return;

        const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
        if (currentScroll > lastScrollTop) {
          gsap.to("header", { y: "-100%", duration: 0.3, ease: "power1.out" });
        } else {
          gsap.to("header", { y: 0, duration: 0.3, ease: "power1.out" });
        }
        lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
      });
    }

    // ✅ 모바일 메뉴 토글
    const menuToggle = document.getElementById('menuToggle');
    const closeMenu = document.getElementById('closeMenu');
    const menuGroups = document.querySelectorAll('.menu-group');

    if (menuToggle && mobileMenu && closeMenu) {
      menuToggle.addEventListener('click', () => {
        mobileMenu.classList.remove('hidden');
        mobileMenu.classList.add('show');
      });

      closeMenu.addEventListener('click', () => {
        mobileMenu.classList.remove('show');
        mobileMenu.classList.add('hidden');
      });
    }

    // ✅ 모바일 메뉴 아코디언
    if (menuGroups.length > 0) {
      menuGroups.forEach(group => {
        const menuItem = group.querySelector('.menu-item');
        const arrow = group.querySelector('.arrow');
        const submenu = group.querySelector('.submenu');

        if (menuItem && submenu) {
          menuItem.addEventListener('click', () => {
            const isActive = submenu.classList.contains('active');

            // 모든 메뉴 닫기
            menuGroups.forEach(g => {
              g.classList.remove('open');
              const sm = g.querySelector('.submenu');
              const ar = g.querySelector('.arrow');
              if (sm) sm.classList.remove('active');
              if (ar) ar.classList.remove('rotate');
            });

            // 현재 메뉴 토글
            if (!isActive) {
              submenu.classList.add('active');
              if (arrow) arrow.classList.add('rotate');
              group.classList.add('open');
            }
          });
        }
      });
    }
  });

  // ✅ header background show/hide
  window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (!header) return;
    if (window.scrollY > 10) {
      header.classList.add('hide');
    } else {
      header.classList.remove('hide');
    }
  });

// ✅ intro.html 로드
if (isMainPage) {
  $("#intro").load("intro.html", function () {
    console.log("✅ intro.html 로딩 완료");

    // 이미지 포함 모든 로딩이 끝난 뒤
    imagesLoaded("#intro", { background: true }, function () {
      console.log("✅ intro.html 이미지까지 로딩 완료");

      if (typeof setupIntroScrollTrigger === 'function') {
        setupIntroScrollTrigger(); // ✅ 이 시점에만 트리거 생성
      }

      setTimeout(() => {
        ScrollTrigger.refresh(true); // ✅ 정확한 레이아웃 기반 재계산
        window.dispatchEvent(new Event("resize")); // ✅ 강제 리사이즈
      }, 100);
    });
  });
}

  // ✅ footer 로드
  $("#footer").load("footer.html", function () {
    console.log("Footer loaded");
    const $marquee = $(".marquee");
    $marquee.removeClass("marquee").width();
    $marquee.addClass("marquee");
  });

  $("#footer2").load("footer2.html");
});

// ✅ 페이지 로드 완료 시 모든 트리거 초기화 후 재실행
window.addEventListener("load", function () {
  ScrollTrigger.getAll().forEach(trigger => trigger.kill());

  // 1. 트리거 등록
  if (typeof setupIntroScrollTrigger === 'function') setupIntroScrollTrigger();
  if (typeof setupMainScrollTriggers === 'function') setupMainScrollTriggers();

  // 2. 최소 300~500ms 정도 레이아웃 안정화 후 refresh 실행
  setTimeout(() => {
    ScrollTrigger.refresh();
  }, 500); // ← 너무 짧게 주면 여전히 꼬일 수 있으니 넉넉히
});