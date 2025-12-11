// Loading画面
const loadingAreaGrey = document.querySelector("#loading");
const loadingText = document.querySelector("#loading p");
window.addEventListener("load", () => {
  loadingAreaGrey.animate(
    {
      opacity: [1, 0],
      visibility: "hidden",
    },
    {
      duration: 2000,
      easing: "ease",
      delay: 1200,
      fill: "forwards",
    }
  );
  loadingText.animate(
    {
      opacity: 1,
      offset: 0.8,
    },
    {
      opacity: 0,
      offset: 1,
      duration: 1000,
      easing: "ease",
      fill: "forwards",
    }
  );
});

// 監視対象が範囲内に現れたら実行する動作
const animateFade = (entries, obs) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.animate(
        {
          opacity: [0, 1],
          filter: ["blur(.4rem)", "blur(0)"],
          translate: ["0 4rem", 0],
        },
        {
          duration: 2000,
          easing: "ease",
          fill: "forwards",
        }
      );
      // 一度実行したら終了
      obs.unobserve(entry.target);
    }
  });
};

// 監視設定
const fadeObserver = new IntersectionObserver(animateFade);

// .fadeinを監視するよう指示
const fadeElements = document.querySelectorAll(".fadein");
fadeElements.forEach((fadeElement) => {
  fadeObserver.observe(fadeElement);
});
