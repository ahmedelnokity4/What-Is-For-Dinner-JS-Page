var tabNames = ["ingredients", "instructions", "nutrition", "tips"];

function showTab(tabName) {
  for (var i = 0; i < tabNames.length; i++) {
    document.getElementById(tabNames[i] + "-tab").classList.add("d-none");
    document.getElementById(tabNames[i] + "-btn").classList.remove("active");
  }

  document.getElementById(tabName + "-tab").classList.remove("d-none");
  document.getElementById(tabName + "-btn").classList.add("active");
}
