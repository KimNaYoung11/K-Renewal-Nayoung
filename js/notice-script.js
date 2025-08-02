document.addEventListener("DOMContentLoaded", function () {
    const newsTab = document.getElementById("newsTab");
    const noticeTab = document.getElementById("noticeTab");
    const newsPage = document.querySelector(".newsPage");
    const noticePage = document.querySelector(".noticePage");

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
  });