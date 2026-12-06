/* Le délai négatif répartit les flocons dès la première image. */
(function () {
  var layer = document.querySelector(".snow");
  var flakes = document.createDocumentFragment();
  for (var i = 0; i < 46; i++) {
    var flake = document.createElement("span");
    var seconds = 9 + Math.random() * 14;
    flake.textContent = i % 3 === 0 ? "❅" : "❄";
    flake.style.left = Math.random() * 100 + "%";
    flake.style.fontSize = (9 + Math.random() * 16) + "px";
    flake.style.opacity = 0.25 + Math.random() * 0.5;
    flake.style.animationDuration = seconds + "s";
    flake.style.animationDelay = -(Math.random() * seconds) + "s";
    flakes.appendChild(flake);
  }
  layer.appendChild(flakes);
})();
