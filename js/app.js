(() => {
  const toastElements = [...document.querySelectorAll(".toast")];
  const timers = new WeakMap();

  function hideToast(toast) {
    toast.classList.add("is-hidden");
    const timer = timers.get(toast);
    if (timer) window.clearTimeout(timer);
  }

  function showToast(toast) {
    toast.classList.remove("is-hidden");
    const previous = timers.get(toast);
    if (previous) window.clearTimeout(previous);
    const timer = window.setTimeout(() => hideToast(toast), 5000);
    timers.set(toast, timer);
  }

  toastElements.forEach(toast => {
    toast.querySelector(".close").addEventListener("click", () => hideToast(toast));
  });

  document.querySelectorAll("[data-show]").forEach(button => {
    button.addEventListener("click", () => {
      const toast = document.querySelector(
        button.dataset.show === "basic" ? ".basic-toast" : ".premium-toast"
      );
      showToast(toast);
    });
  });

  // Keep the two reference examples visible initially, as in the video.
  // The demo buttons can re-open a toast after it is dismissed.
})();