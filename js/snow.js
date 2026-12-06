/* Le délai négatif répartit les flocons dès la première image. */
(function () {
  var layer = document.querySelector(".snow");
  var flakes = document.createDocumentFragment();
  for (var i = 0; i < 46; i++) {
    var flake = document.createElement("span");
    var seconds = 9 + Math.random() * 14;
    if (i % 4 === 0) {
      flake.textContent = "❄";
      flake.style.fontSize = (9 + Math.random() * 8) + "px";
    } else {
      var size = (1 + Math.random() * 3) + "px";
      flake.className = "powder";
      flake.style.width = size;
      flake.style.height = size;
    }
    flake.style.left = Math.random() * 100 + "%";

    flake.style.opacity = 0.25 + Math.random() * 0.5;
    flake.style.animationDuration = seconds + "s";
    flake.style.animationDelay = -(Math.random() * seconds) + "s";
    flakes.appendChild(flake);
  }
  layer.appendChild(flakes);
})();
