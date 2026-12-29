(function () {
  var root = document.getElementById("cost-calculator");
  if (!root) return;

  var items = Array.prototype.slice.call(root.querySelectorAll("input[data-min]"));
  var totalEl = document.getElementById("cost-total");
  var detailEl = document.getElementById("cost-detail");
  var waEl = document.getElementById("cost-wa");
  var phone = root.getAttribute("data-wa") || "6282231050400";

  function rp(n) {
    return "Rp" + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  function render() {
    var min = 0;
    var max = 0;
    var names = [];

    items.forEach(function (el) {
      var row = el.closest(".cost-item");
      if (el.checked) {
        min += Number(el.getAttribute("data-min") || 0);
        max += Number(el.getAttribute("data-max") || 0);
        names.push(el.getAttribute("data-label") || el.value);
      }
      if (row) row.classList.toggle("is-checked", el.checked);
    });

    if (totalEl) totalEl.textContent = min === max ? rp(min) : rp(min) + " – " + rp(max);

    if (detailEl) {
      detailEl.textContent = names.length
        ? names.length + " komponen dipilih: " + names.join(", ") + "."
        : "Belum ada komponen dipilih. Centang yang kamu perlukan.";
    }

    if (waEl) {
      var msg =
        "Halo SAIL Academy Pare, saya sudah hitung estimasi biaya: " +
        (names.length ? names.join(", ") : "-") +
        ". Total estimasi " + rp(min) + " – " + rp(max) +
        ". Saya ingin konsultasi langkah berikutnya.";
      waEl.href = "https://wa.me/" + phone + "?text=" + encodeURIComponent(msg);
    }
  }

  items.forEach(function (el) {
    el.addEventListener("change", render);
  });

  render();
})();
