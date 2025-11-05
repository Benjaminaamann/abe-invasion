function showContent(section) {
  // Skjul alle sektioner
  const allSections = document.querySelectorAll(".content-section");
  allSections.forEach((sec) => {
    sec.classList.remove("active");
  });

  // Vis den valgte sektion
  const selectedSection = document.getElementById(section);
  if (selectedSection) {
    selectedSection.classList.add("active");
  }
}

// Vis første sektion som standard når siden loader
window.addEventListener("load", function () {
  showContent("hvem");
});
