// Le Père Noël passe en bas, ou le traîneau avec les rennes passe en haut.
// Images : pere_noel.png et renne.png (tournées vers la droite, fond transparent)

(function () {
  function attendre(premier) {
    // premier passage après 2 secondes, puis entre 5 et 20 secondes
    const delai = premier ? 2000 : 5000 + Math.random() * 15000;
    setTimeout(passer, delai);
  }

  function passer() {
    const enHaut = Math.random() < 0.5;

    const image = document.createElement("img");
    image.src = enHaut ? "renne.png" : "pere_noel.png";
    image.alt = "";

    image.style.position = "fixed";
    image.style.left = "0";
    image.style.height = enHaut ? "110px" : "130px";
    image.style.zIndex = "5";
    image.style.pointerEvents = "none"; // ne gêne pas les clics
    if (enHaut) {
      image.style.top = "10px";
    } else {
      image.style.bottom = "0";
    }

    // traverse l'écran de gauche à droite
    function traverser(element) {
      const trajet = element.animate(
        [
          { transform: "translateX(-" + element.offsetWidth + "px)" },
          { transform: "translateX(" + window.innerWidth + "px)" }
        ],
        { duration: 7000, easing: "linear", fill: "both" }
      );
      trajet.onfinish = function () {
        element.remove();
        attendre();
      };
    }

    image.onload = function () {
      traverser(image);
    };

    // image introuvable : une étiquette passe à sa place avec le nom attendu
    image.onerror = function () {
      const etiquette = document.createElement("div");
      etiquette.textContent = "Image introuvable : " + image.getAttribute("src");
      etiquette.style.cssText = image.style.cssText +
        ";height:auto;padding:10px;background:#fff;color:#8e1f1f;border:2px dashed #8e1f1f;white-space:nowrap";
      image.replaceWith(etiquette);
      traverser(etiquette);
    };

    // cachée hors de l'écran tant qu'elle n'est pas chargée
    image.style.transform = "translateX(-100vw)";
    document.body.appendChild(image);
  }

  attendre(true);
})();
