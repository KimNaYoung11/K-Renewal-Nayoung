//스크롤 부드럽게 
const lenis = new Lenis({
  duration: 4,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
});

function raf(time) {
  lenis.raf(time);
  ScrollTrigger.update();
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// 새로고침 시 맨 위로
history.scrollRestoration = "manual";

window.onload = function () {
  setTimeout(() => {
    lenis.scrollTo(0, { immediate: true }); // Lenis 전용 스크롤
  }, 100);
};


//#링크 튕기는거 막기
$(document).on('click', 'a[href="#"]', function(e){
    e.preventDefault();
});

//scrolla
$(function() {
	$('.animate').scrolla({
		mobile: true, //모바일버전시 활성화
		once: false //스크롤시 딱 한번만 하고싶을땐 true
	});    
}); 

//splitting.js
document.addEventListener("DOMContentLoaded", function () {
  Splitting();
});


// GSAP 스크롤 트리거

window.addEventListener("load", () => {
  setTimeout(() => {
    ScrollTrigger.refresh(true);
  }, 100); // 약간의 지연을 줘서 layout 안정화
});


// ✅ body.on 상태 통합 제어 함수
function updateBodyOn() {
  const mainOn = document.querySelector(".main")?.classList.contains("on");
  const collectionOn = document.querySelector(".collection")?.classList.contains("on");
  const docentIntroOn = document.querySelector(".docent-intro")?.classList.contains("on");
  const docentOn = document.querySelector(".docent")?.classList.contains("on");

  if (docentOn) {
    document.body.classList.remove("on"); 
  } else if (mainOn || collectionOn || docentIntroOn) {
    document.body.classList.add("on");
  } else {
    document.body.classList.remove("on");
  }
}

// ✅ 모든 스크롤 트리거 초기화 및 재설정
function initAllScrollTriggers() {
  ScrollTrigger.getAll().forEach(trigger => trigger.kill()); // 기존 트리거 제거
  ScrollTrigger.refresh(); // DOM 갱신된 위치 기준으로 초기화

  setupMainScrollTriggers(); // 🔁 이 함수가 네가 만든 메인 + 섹션 트리거 세팅 담당
}

// ✅ main 섹션
function setupMainScrollTriggers() {
  // ✅ .main에서 스크롤 한 번 멈추기
ScrollTrigger.create({
  trigger: ".main",
  start: "top top",
  end: "bottom top",
  onEnter: self => {
    document.querySelector(".main")?.classList.add("on");
    updateBodyOn();
    // ✅ 스크롤 잠깐 멈춤
    lenis.stop(); // Lenis 스크롤 일시정지
    setTimeout(() => {
      lenis.start(); // 약간 멈췄다가 다시 스크롤 허용
    }, 800); // 0.8초 후 다시 스크롤 가능

    // ✅ 스크롤 위치를 고정
    lenis.scrollTo(self.start, { immediate: true });
  },
  onEnterBack: self => {
    document.querySelector(".main")?.classList.add("on");
    updateBodyOn();

    lenis.stop();
    setTimeout(() => {
      lenis.start();
    }, 800);

    lenis.scrollTo(self.start, { immediate: true });
  },
  onLeave: () => {
    document.querySelector(".main")?.classList.remove("on");
    updateBodyOn();
  },
  onLeaveBack: () => {
    document.querySelector(".main")?.classList.remove("on");
    updateBodyOn();
  }
});
  
  // ✅ COLLECTION 섹션
  ScrollTrigger.create({
    trigger: ".collection",
    start: "top top",
    end: "bottom+=500 top",
    // markers: {startColor: "green", endColor: "green"},
  
    onEnter: () => {
      document.querySelector(".collection")?.classList.add("on");
      updateBodyOn();
    },
    onLeave: () => {
      document.querySelector(".collection")?.classList.remove("on");
      updateBodyOn();
    },
    onEnterBack: () => {
      document.querySelector(".collection")?.classList.add("on");
      updateBodyOn();
    },
    onLeaveBack: () => {
      document.querySelector(".collection")?.classList.remove("on");
      updateBodyOn();
    }
  });
  
  if (document.querySelector(".docent-header")) {
    gsap.set(".docent-header", { opacity: 0, y: 20 });
  
    function showDocentHeader() {
      gsap.killTweensOf(".docent-header");
      gsap.to(".docent-header", {
        opacity: 1,
        y: 0,
        duration: 0.3,
        ease: "power2.out"
      });
    }
  
    function hideDocentHeader() {
      gsap.killTweensOf(".docent-header");
      gsap.to(".docent-header", {
        opacity: 0,
        y: 20,
        duration: 0.5,
        ease: "power2.in"
      });
    }
  
  // ✅ DOCENT 섹션
    ScrollTrigger.create({
      trigger: ".docent",
      start: "20% center",
      end: "81% center",
      // markers:true,
      onEnter: () => {
        document.querySelector(".docent")?.classList.add("on");
        document.querySelector(".docent-intro")?.classList.add("on");
        updateBodyOn();
        showDocentHeader();
      },
      onLeave: () => {
        document.querySelector(".docent")?.classList.remove("on");
        document.querySelector(".docent-intro")?.classList.remove("on");
        updateBodyOn();
        hideDocentHeader();
      },
      onEnterBack: () => {
        document.querySelector(".docent")?.classList.add("on");
        document.querySelector(".docent-intro")?.classList.add("on");
        updateBodyOn();
        showDocentHeader();
      },
      onLeaveBack: () => {
        document.querySelector(".docent")?.classList.remove("on");
        document.querySelector(".docent-intro")?.classList.remove("on");
        updateBodyOn();
        hideDocentHeader();
      }
    });
    let docentPauseTriggered = false;

ScrollTrigger.create({
  trigger: ".docent",
  start: "top 25%",
  end: "85% bottom",
  // markers:true,
  onLeave: () => {
    if (!docentPauseTriggered) {
      docentPauseTriggered = true;
      lenis.stop();
      setTimeout(() => {
        lenis.start();
      }, 800); // 0.8초 멈춤
    }
  },
  onEnterBack: () => {
    docentPauseTriggered = false; // 뒤에서 다시 들어오면 다시 멈춤 허용
  }
});
  }

  const program = document.querySelector(".program");
  
  if (program) {
    const offset = program.offsetHeight * 0.1;
  
  // ✅ VARIOUS 섹션
    ScrollTrigger.create({
      trigger: ".various",
      start: `top-=${offset * 2} center`,
      end: window.innerWidth < 481 ? "bottom center" : `bottom+=${offset * 2.5} center`,
      // markers: {startColor: "green",endColor: "yellow"},
  
      onEnter: () => {
        document.querySelector(".various")?.classList.add("on");
        updateBodyOn();
      },
      onLeave: () => {
        document.querySelector(".various")?.classList.remove("on");
        updateBodyOn();
      },
      onEnterBack: () => {
        document.querySelector(".various")?.classList.add("on");
        updateBodyOn();
      },
      onLeaveBack: () => {
        document.querySelector(".various")?.classList.remove("on");
        updateBodyOn();
      }
    });
  
  // ✅ PROGRAM 섹션
  ScrollTrigger.create({
    trigger: ".program",
    start: window.innerWidth < 481 ? "top center" : "25% center",
    end: "max",
    // markers: {startColor: "red",endColor: "red"},
  
    onEnter: () => {
      document.querySelector(".program")?.classList.add("on");
      updateBodyOn();
    },
    onLeave: () => {
      document.querySelector(".program")?.classList.remove("on");
      updateBodyOn();
    },
    onEnterBack: () => {
      document.querySelector(".program")?.classList.add("on");
      updateBodyOn();
    },
    onLeaveBack: () => {
      document.querySelector(".program")?.classList.remove("on");
      updateBodyOn();
    }
  });
  
  
  }else {
    // .program 섹션이 없는 페이지에서는 이 부분은 실행하지 않음
    // console.log("⚠️ .program 섹션이 없어 program 관련 스크립트는 실행 안 함");
  }
}



// 메인 슬라이드 스크립트
window.addEventListener("DOMContentLoaded", () => {
  const posterWrapper = document.querySelector(".main .inner .slider .slides");
  const posters = posterWrapper.querySelectorAll(".poster");
  const posterWidth = document.querySelector(".poster").clientWidth;
  const totalSlides = posters.length;

  const currentNumber = document.querySelector(".slide-number .current");
  const totalNumber = document.querySelector(".slide-number .total");
  totalNumber.textContent = `0${totalSlides}`;

  let currentIndex = 0;
  let isAnimating = false;

  function updateSlideNumber(index) {
    if (window.innerWidth > 620 && currentNumber) {
      currentNumber.textContent = `0${(index % totalSlides) + 1}`;
    }
  }

  function getActiveTitleWrapper() {
    return window.innerWidth <= 620
      ? document.querySelector(".textBox.mobile .slider2 .slides2")
      : document.querySelector(".textBox:not(.mobile) .slider2 .slides2");
  }

  function slide(wrapper, amount, isVertical = false) {
    return new Promise((resolve) => {
      const prop = isVertical ? "translateY" : "translateX";
      const transitionProp = isVertical ? "height" : "width";
      const childSelector = isVertical ? ".title" : ".poster";

      const childSize = wrapper.querySelector(childSelector)[
        isVertical ? "clientHeight" : "clientWidth"
      ];

      wrapper.style.transition = "transform 0.8s ease-in-out";
      wrapper.style.transform = `${prop}(-${childSize}px)`;

      const handleTransitionEnd = () => {
        wrapper.removeEventListener("transitionend", handleTransitionEnd);
        wrapper.style.transition = "none";

        if (amount === 1) {
          const first = wrapper.firstElementChild;
          wrapper.appendChild(first);
        } else {
          const last = wrapper.lastElementChild;
          wrapper.insertBefore(last, wrapper.firstElementChild);
        }

        wrapper.style.transform = `${prop}(0)`;
        resolve();
      };

      wrapper.addEventListener("transitionend", handleTransitionEnd);
    });
  }

  async function goToNextSlide() {
    if (isAnimating) return;
    isAnimating = true;

    const titleWrapper = getActiveTitleWrapper();

    await Promise.all([
      slide(posterWrapper, 1, false),
      slide(titleWrapper, 1, true),
    ]);

    currentIndex = (currentIndex + 1) % totalSlides;
    updateSlideNumber(currentIndex);
    isAnimating = false;
  }

  async function goToPrevSlide() {
    if (isAnimating) return;
    isAnimating = true;

    const titleWrapper = getActiveTitleWrapper();

    const posters = posterWrapper.querySelectorAll(".poster");
    const lastPoster = posters[posters.length - 1];
    posterWrapper.insertBefore(lastPoster, posters[0]);

    const titles = titleWrapper.querySelectorAll(".title");
    const lastTitle = titles[titles.length - 1];
    titleWrapper.insertBefore(lastTitle, titles[0]);

    posterWrapper.style.transition = "none";
    titleWrapper.style.transition = "none";

    const posterWidth = lastPoster.clientWidth;
    const titleHeight = lastTitle.clientHeight;

    posterWrapper.style.transform = `translateX(-${posterWidth}px)`;
    titleWrapper.style.transform = `translateY(-${titleHeight}px)`;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        posterWrapper.style.transition = "transform 0.8s ease-in-out";
        titleWrapper.style.transition = "transform 0.8s ease-in-out";

        posterWrapper.style.transform = "translateX(0)";
        titleWrapper.style.transform = "translateY(0)";
      });
    });

    posterWrapper.addEventListener("transitionend", () => {
      isAnimating = false;
    }, { once: true });

    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateSlideNumber(currentIndex);
  }

  // 버튼 이벤트
  document.querySelector(".arrow.right").addEventListener("click", goToNextSlide);
  document.querySelector(".arrow.left").addEventListener("click", goToPrevSlide);

  // 자동 슬라이드
  setInterval(goToNextSlide, 5000);
  updateSlideNumber(currentIndex);
});



import gsap from 'https://cdn.skypack.dev/gsap@3.7.0';
import ScrollTrigger from 'https://cdn.skypack.dev/gsap@3.7.0/ScrollTrigger';
import Draggable from 'https://cdn.skypack.dev/gsap@3.7.0/Draggable';

gsap.registerPlugin(ScrollTrigger, Draggable);

const BOXES = gsap.utils.toArray('.box');

if (BOXES.length > 0) {  // <-- .box 요소가 존재할 때만 실행

  gsap.set('.box', {
    yPercent: -50,
    display: 'block',
  });

  const STAGGER = 0.1;
  const DURATION = 1;
  const OFFSET = 0;

  const LOOP = gsap.timeline({
    paused: true,
    repeat: -1,
    ease: 'none',
  });

  const SHIFTS = [...BOXES, ...BOXES, ...BOXES];

  SHIFTS.forEach((BOX, index) => {
    const BOX_TL = gsap
      .timeline()
      .set(BOX, {
        xPercent: 250,
        rotateY: -50,
        opacity: 0,
        scale: 0.5,
      })
      .to(
        BOX,
        {
          opacity: 1,
          scale: 1,
          duration: 0.1,
        },
        0,
      )
      .to(
        BOX,
        {
          opacity: 0,
          scale: 0.5,
          duration: 0.1,
        },
        0.9,
      )
      .fromTo(
        BOX,
        { xPercent: 250 },
        {
          xPercent: -350,
          duration: 1,
          immediateRender: false,
          ease: 'power1.inOut',
        },
        0,
      )
      .fromTo(
        BOX,
        { rotateY: -50 },
        {
          rotateY: 50,
          immediateRender: false,
          duration: 1,
          ease: 'power4.inOut',
        },
        0,
      )
      .to(
        BOX,
        {
          z: 100,
          scale: 1.25,
          duration: 0.1,
          repeat: 1,
          yoyo: true,
        },
        0.4,
      )
      .fromTo(
        BOX,
        { zIndex: 1 },
        {
          zIndex: BOXES.length,
          repeat: 1,
          yoyo: true,
          ease: 'none',
          duration: 0.5,
          immediateRender: false,
        },
        0,
      );

    LOOP.add(BOX_TL, index * STAGGER);
  });

  const CYCLE_DURATION = STAGGER * BOXES.length;
  const START_TIME = CYCLE_DURATION + DURATION * 0.5 + OFFSET;

  const LOOP_HEAD = gsap.fromTo(
    LOOP,
    { totalTime: START_TIME },
    {
      totalTime: `+=${CYCLE_DURATION}`,
      duration: 1,
      ease: 'none',
      repeat: -1,
      paused: true,
    },
  );

  const PLAYHEAD = {
    position: 0,
  };

  const POSITION_WRAP = gsap.utils.wrap(0, LOOP_HEAD.duration());

  const updateBrightness = () => {
    const positionWrapped = gsap.utils.wrap(0, 1, SCRUB.vars.position);
    const currentIndex = Math.round(positionWrapped * BOXES.length) % BOXES.length;

    BOXES.forEach((box, i) => {
      if (i === currentIndex) {
        box.classList.add('active');
        box.style.filter = 'brightness(1)';
      } else {
        box.classList.remove('active');
        box.style.filter = 'brightness(0.4)';
      }
    });
  };

  const SCRUB = gsap.to(PLAYHEAD, {
    position: 0,
    onUpdate: () => {
      LOOP_HEAD.totalTime(POSITION_WRAP(PLAYHEAD.position));
      updateBrightness();
    },
    paused: true,
    duration: 0.25,
    ease: 'power3',
  });

  const SNAP = gsap.utils.snap(1 / BOXES.length);

  const scrollToPosition = (position) => {
    const SNAP_POS = SNAP(position);

    LOOP_HEAD.totalTime(SNAP_POS);

    SCRUB.vars.position = SNAP_POS;
    SCRUB.invalidate().restart();

    updateBrightness();
  };

  const NEXT = () => scrollToPosition(SCRUB.vars.position - 1 / BOXES.length);
  const PREV = () => scrollToPosition(SCRUB.vars.position + 1 / BOXES.length);

  document.addEventListener('keydown', (event) => {
    if (event.code === 'ArrowLeft' || event.code === 'KeyA') NEXT();
    if (event.code === 'ArrowRight' || event.code === 'KeyD') PREV();
  });

  const boxes = document.querySelector('.boxes');

  if (boxes) {
    boxes.addEventListener('click', (e) => {
      const BOX = e.target.closest('.box');
      if (BOX) {
        let TARGET = BOXES.indexOf(BOX);
        let CURRENT = gsap.utils.wrap(
          0,
          BOXES.length,
          Math.floor(BOXES.length * SCRUB.vars.position),
        );

        let BUMP = TARGET - CURRENT;
        if (TARGET > CURRENT && TARGET - CURRENT > BOXES.length * 0.5) {
          BUMP = (BOXES.length - BUMP) * -1;
        }
        if (CURRENT > TARGET && CURRENT - TARGET > BOXES.length * 0.5) {
          BUMP = BOXES.length + BUMP;
        }
        scrollToPosition(SCRUB.vars.position + BUMP * (1 / BOXES.length));
      }
    });
  } else {
    // console.warn('.boxes 요소를 찾을 수 없습니다. 해당 페이지에 .boxes가 없을 수 있습니다.');
  }

  window.BOXES = BOXES;

  document.querySelector('.next').addEventListener('click', NEXT);
  document.querySelector('.prev').addEventListener('click', PREV);

  gsap.set('button', {
    z: 200,
  });

  Draggable.create('.drag-proxy', {
    type: 'x',
    trigger: '.box',
    onPress() {
      this.startOffset = SCRUB.vars.position;
    },
    onDrag() {
      SCRUB.vars.position = this.startOffset + (this.startX - this.x) * 0.001;
      SCRUB.invalidate().restart();
    },
    onDragEnd() {
      scrollToPosition(SCRUB.vars.position);
    },
  });
  updateBrightness(); // 초기 밝기 상태 적용
} else {
  // console.warn('.box 요소가 없어서 GSAP 애니메이션이 실행되지 않았습니다.');
}



//programe 스크립트
$(document).ready(function(){
  if ($.fn.marquee) {
    $('.program .marquee-wrap.pc').marquee({
      direction: 'left',
      speed: 50,
      gap: 0,
      duplicated: true,
      delayBeforeStart: 0,
      pauseOnHover: false,
      startVisible: true
    });
  }
});



// about-visit-newsletter 스크립트
const teasers = document.querySelectorAll('.teaser');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const viewportHeight = window.innerHeight;

  teasers.forEach(teaser => {
    const offsetTop = teaser.offsetTop;
    const distance = scrollY - offsetTop + viewportHeight;

    if (distance > 0 && distance < viewportHeight * 2) {
      // 배경 이동량 조정
      const bgMove = distance * 0.2; // 숫자(0.1~0.5)는 민감도 조절
      teaser.style.backgroundPosition = `center ${-bgMove}px`;
    }
  });
});

//cursor 커서 스크립트
function followCursor() {
  const cursor = document.querySelector(".cursor-follow");
  const allAbout = document.querySelector(".allAbout");
  if (!cursor || !allAbout) return;

  let posX = window.innerWidth / 2;
  let posY = window.innerHeight / 2;
  let mouseX = posX;
  let mouseY = posY;

  const delay = 0.15;
  let isInside = false; // 커서가 allAbout 안에 있는지 여부

  function animate() {
    posX += (mouseX - posX) * delay;
    posY += (mouseY - posY) * delay;

    cursor.style.left = posX + "px";
    cursor.style.top = posY + "px";

    requestAnimationFrame(animate);
  }

  // 마우스 무브 이벤트로 좌표 업데이트 및 allAbout 내부 여부 판단
  document.addEventListener("mousemove", e => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    const rect = allAbout.getBoundingClientRect();
    if (
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom
    ) {
      // allAbout 영역 안
      if (!isInside) {
        isInside = true;
        cursor.style.transition = "transform 0.3s, opacity 0.3s";
        cursor.style.transform = "scale(1)";
        cursor.style.opacity = "1";
      }
    } else {
      // allAbout 영역 밖
      if (isInside) {
        isInside = false;
        cursor.style.transition = "transform 0.3s, opacity 0.3s";
        cursor.style.transform = "scale(0)";
        cursor.style.opacity = "0";
      }
    }
  });

  animate();

  // 기존 hover 시 커서 확대 기능 유지
  const hoverElems = document.querySelectorAll("[data-show-cursor]");
  hoverElems.forEach(el => {
    el.addEventListener("mouseenter", () => {
      if (isInside) {
        cursor.style.transform = "scale(1)";
      }
    });
    el.addEventListener("mouseleave", () => {
      if (isInside) {
        cursor.style.transform = "scale(1)";
      }
    });
  });
}
followCursor();


//소장품 Collection
//container-scroll
$(document).ready(function () {
  var innerScroll = $('.grid-container');
  var outerScroll = $('.main');
  var isInnerScrolling = false;

  innerScroll.on('wheel', function (e) {
    var scrollTopOuter = $(window).scrollTop();

    // 특정 범위에서만 이 로직을 실행할 경우
    if (scrollTopOuter > 1700 && scrollTopOuter < 3000) {
      var scrollTop = innerScroll.scrollTop();
      var scrollHeight = innerScroll[0].scrollHeight;
      var innerHeight = innerScroll.height();
      var delta = e.originalEvent.deltaY;

      // 아래로 스크롤
      if (delta > 0) {
        if (scrollTop + innerHeight >= scrollHeight) {
          console.log('1');
          isInnerScrolling = false;
        } else {
          console.log('2');
          isInnerScrolling = true;
        }
      } else {
        // 위로 스크롤
        if (scrollTop <= 0) {
          console.log('3');
          isInnerScrolling = false;
        } else {
          console.log('4');
          isInnerScrolling = true;
        }
      }

      if (isInnerScrolling) {
        e.preventDefault(); // 외부 스크롤 막음
      }
    }
  });

  // 바깥쪽 .main 영역의 스크롤 방지
  outerScroll.on('wheel', function (e) {
    if (isInnerScrolling) {
      e.preventDefault();
    }
  });
});



// 뉴스와 공지
document.addEventListener("DOMContentLoaded", function () {
    const newsTab = document.getElementById("newsTab");
    const noticeTab = document.getElementById("noticeTab");
    const newsPage = document.querySelector(".newsPage");
    const noticePage = document.querySelector(".noticePage");

    if (newsTab && noticeTab && newsPage && noticePage) {
      newsTab.addEventListener("click", function (e) {
        e.preventDefault();
        // 탭 active 클래스 설정
        newsTab.classList.add("active");
        noticeTab.classList.remove("active");
        // 내용 active 클래스 설정
        newsPage.classList.add("active");
        noticePage.classList.remove("active");
      });

      noticeTab.addEventListener("click", function (e) {
        e.preventDefault();
        // 탭 active 클래스 설정
        noticeTab.classList.add("active");
        newsTab.classList.remove("active");
        // 내용 active 클래스 설정
        noticePage.classList.add("active");
        newsPage.classList.remove("active");
      });
    }
  });

document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.getElementById("menuToggle");
  const closeMenu = document.getElementById("closeMenu");
  const mobileMenu = document.getElementById("mobileMenu");

  if (menuToggle && closeMenu && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      mobileMenu.classList.add("show");
      mobileMenu.classList.remove("hidden");
    });

    closeMenu.addEventListener("click", () => {
      mobileMenu.classList.remove("show");
      mobileMenu.classList.add("hidden");
    });
  } else {
    // console.warn("모바일 메뉴 요소가 존재하지 않음");
  }
});

window.setupMainScrollTriggers = setupMainScrollTriggers;