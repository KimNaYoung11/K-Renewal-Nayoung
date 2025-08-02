//카드 슬라이드
document.addEventListener('DOMContentLoaded', () => {
  const enableDragScroll = (wrapperId) => {
    const el = document.getElementById(wrapperId);
    if (!el) return; // 요소 없으면 중단

    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    el.addEventListener('mousedown', (e) => {
      isDown = true;
      startX = e.pageX - el.offsetLeft;
      scrollLeft = el.scrollLeft;
      el.classList.add('active');
    });

    document.addEventListener('mouseup', () => {
      isDown = false;
      el.classList.remove('active');
    });

    document.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      const x = e.pageX - el.offsetLeft;
      const walk = (x - startX) * 0.8;
      el.scrollLeft = scrollLeft - walk;
    });
  };

  enableDragScroll('exhibition-scroll');
  enableDragScroll('program-scroll');

});


const moreBtn = document.querySelector('.more-btn');
const aboutDesc = document.querySelector('.about-description');

let isCollapsed = true;

moreBtn.addEventListener('click', () => {
  isCollapsed = !isCollapsed;

  if (isCollapsed) {
    aboutDesc.classList.add('collapsed');
    moreBtn.textContent = '설명 더보기';
  } else {
    aboutDesc.classList.remove('collapsed');
    moreBtn.textContent = '접기';
  }
});