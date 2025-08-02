document.addEventListener("DOMContentLoaded", function () {
  // ▼ 주요 DOM 요소 선택
  const filters = document.querySelectorAll(".filter");
  const selectedTags = document.getElementById("selectedTags");
  const countDisplay = document.getElementById("selectedCount");
  const resetBtn = document.getElementById("resetBtn");
  const resultCount = document.getElementById("resultCount");
  const sortFilter = document.getElementById("sortFilter");
  const viewButtons = document.querySelectorAll(".view_btn");

  // 선택된 필터 항목 저장용 배열과 현재 보기 방식
  let selectedValues = [];
  let currentView = 'list';

  // ▼ 필터 드롭다운 변경 시 처리
  filters.forEach(select => {
    select.addEventListener("change", function () {
      const value = this.value;                 // 드롭다운에서 선택한 값
      const type = this.dataset.type;           // 필터 타입 (ex. category, artist 등)
      const id = `${type}:${value}`;            // 고유 ID (중복 방지용)

      // 중복 선택 방지
      if (!selectedValues.find(item => item.id === id)) {
        selectedValues.push({ type, value, id });
        renderTags();          // 태그 다시 그리기
        updateQueryParams();   // URL 업데이트
      }
    });
  });

  // ▼ 선택된 필터를 태그로 표시
  function renderTags() {
    if (!selectedTags || !countDisplay) return; // null 검사

    selectedTags.innerHTML = ""; // 기존 태그 초기화

    selectedValues.forEach((item, idx) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.innerHTML = `
        ${item.type}: ${item.value}
        <button class="remove" data-index="${idx}" aria-label="삭제">×</button>
      `;
      selectedTags.appendChild(span);
    });

    // 선택된 필터 개수 표시
    countDisplay.textContent = selectedValues.length;

    // 태그 내 삭제 버튼 클릭 시 동작
    document.querySelectorAll(".remove").forEach(btn => {
      btn.addEventListener("click", function () {
        const index = parseInt(this.getAttribute("data-index"));
        selectedValues.splice(index, 1); // 배열에서 제거
        renderTags();          // 다시 그리기
        updateQueryParams();   // URL 반영
      });
    });
  }

  // ▼ 선택된 필터 상태를 URL 쿼리로 반영
  function updateQueryParams() {
    const params = new URLSearchParams();

    selectedValues.forEach(item => {
      params.append(item.type, item.value);
    });

    // 정렬 기준과 보기 방식도 추가
    if (sortFilter) params.set('sort', sortFilter.value);
    params.set('view', currentView);

    // URL 동기화 (페이지 이동 없이)
    const newUrl = window.location.pathname + '?' + params.toString();
    window.history.replaceState({}, '', newUrl);
  }

  // ▼ 초기화 버튼 클릭 시 모든 필터 제거
  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      selectedValues = [];         // 배열 초기화
      renderTags();
      updateQueryParams();
      if (countDisplay) countDisplay.textContent = 0;

      // 필터 드롭다운 초기화
      filters.forEach(select => {
        select.selectedIndex = 0;
      });
    });
  }

  // ▼ 정렬 필터 변경 시 쿼리 업데이트 + 필터링 실행
  if (sortFilter) {
    sortFilter.addEventListener("change", () => {
      updateQueryParams();
      simulateFiltering(); // (현재는 랜덤)
    });
  }

  // ▼ 보기 방식 버튼 클릭 처리
  viewButtons.forEach(btn => {
    btn.addEventListener("click", function () {
      viewButtons.forEach(b => b.classList.remove("active"));
      this.classList.add("active");
      currentView = this.dataset.mode;
      updateQueryParams();
      simulateFiltering();
    });
  });

  // ▼ 필터링 결과 수 시뮬레이션 (랜덤 예시)
  function simulateFiltering() {
    if (!resultCount) return;
    const baseCount = 243;
    const randomExtra = Math.floor(Math.random() * 50); // 0~49
    resultCount.textContent = baseCount + randomExtra;
  }

  // ▼ 초기 상태에서 list 보기 버튼 활성화
  const defaultViewBtn = document.querySelector('.view_btn[data-mode="list"]');
  if (defaultViewBtn) defaultViewBtn.classList.add("active");



  
  // ▼ 상세검색 버튼 눌렀을 때 펼치기/접기 ← 이 위치로 옮기기
  const detailBtn = document.querySelector('.detail_btn');
  const detailWrap = document.querySelector('.detail_filter_wrap');

  if (detailBtn && detailWrap) {
    detailBtn.addEventListener('click', () => {
      detailWrap.style.display =
        detailWrap.style.display === 'none' || detailWrap.style.display === ''
          ? 'block'
          : 'none';
    });
  }

  // 기존 필터 관련 코드들 계속...
});




//슬라이드 도트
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


document.addEventListener("DOMContentLoaded", function () {
  const track = document.querySelector(".slide-track");
  const slides = document.querySelectorAll(".slide-track .img");
  const prevBtn = document.querySelector(".prev");
  const nextBtn = document.querySelector(".next");
  const dotsContainer = document.querySelector(".dots");

  let currentIndex = 0;
  const totalSlides = slides.length;

  // 도트 생성
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => {
      currentIndex = i;
      updateSlide();
    });
    dotsContainer.appendChild(dot);
  }

  const dots = document.querySelectorAll(".dot");

  function updateSlide() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    // 도트 활성화
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });
  }

  prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateSlide();
  });

  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateSlide();
  });
});
