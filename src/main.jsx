if (document.documentElement.dataset.redirect !== "1") {
  const script = document.createElement("script");
  script.src = "/js/site.js";
  script.async = false;
  document.body.appendChild(script);
}
