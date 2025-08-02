document.addEventListener('DOMContentLoaded', () => {
  // 1. Q&A toggle (Accordion 방식)
  document.querySelectorAll('.textBox ul li').forEach(li => {
    const a = li.querySelector('a.left');
    const button = li.querySelector('.toggle-btn');
    const content = li.querySelector('.content');
    const img = button.querySelector('img');

    const toggleContent = () => {
      const isOpen = content.style.display === 'block';

      // 먼저 모든 항목 닫기
      document.querySelectorAll('.textBox ul li').forEach(otherLi => {
        const otherContent = otherLi.querySelector('.content');
        const otherImg = otherLi.querySelector('.toggle-btn img');
        otherContent.style.display = 'none';
        otherLi.classList.remove('open');
        if (otherImg) {
          otherImg.src = 'img/arrow_down.png';
        }
      });

      // 지금 누른 항목만 열기 (닫으려던 거 아니면)
      if (!isOpen) {
        content.style.display = 'block';
        img.src = 'img/arrow_up.png';
        li.classList.add('open');
      }
    };

    a.addEventListener('click', toggleContent);
    button.addEventListener('click', toggleContent);
  });

  // 2. Mobile Menu toggle
  const toggleBtn = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const closeBtn = document.getElementById("closeMenu");

  toggleBtn?.addEventListener("click", () => {
    mobileMenu.classList.remove("hidden");
    mobileMenu.classList.add("show");
    document.body.classList.add("menu-open");
  });

  closeBtn?.addEventListener("click", () => {
    mobileMenu.classList.remove("show");
    mobileMenu.classList.add("hidden");
    document.body.classList.remove("menu-open");
  });

  // 3. Submenu toggle
  const menuGroups = document.querySelectorAll(".menu-group");
  menuGroups.forEach(group => {
    const arrow = group.querySelector(".arrow");
    const submenu = group.querySelector(".submenu");

    if (arrow && submenu) {
      arrow.addEventListener("click", () => {
        submenu.classList.toggle("active");
        arrow.classList.toggle("rotate");
      });
    }
  });
});
