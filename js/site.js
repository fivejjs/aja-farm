/* =========================================================================
   AJA Farm — page behaviour.

   Two jobs only:
     1. put the right narrator mascot in the right place (from js/data.js)
     2. build the profit-and-loss table, adding up every total as it goes

   If this file fails to load, the page still reads: the prose is in the
   HTML, and the money section explains that it needs scripting.
   ========================================================================= */

(function () {
  "use strict";

  var data = window.AJA;

  /* ---------------------------------------------------------------------
     1. Narrators
     The mapping lives in js/data.js. Every element that names a narrator
     gets its picture from there, so a swap is a one-line edit.
     --------------------------------------------------------------------- */
  function applyNarrators() {
    if (!data || !data.mascots) return;

    document.querySelectorAll("[data-narrator]").forEach(function (img) {
      var farmer = img.getAttribute("data-narrator");
      var pose = data.mascots[farmer];
      if (!pose) return;
      img.src = "assets/mascots/" + pose + ".webp";
      if (data.mascotAlt && data.mascotAlt[pose]) {
        img.alt = data.mascotAlt[pose];
      }
    });

    document.querySelectorAll("[data-narrated-by]").forEach(function (section) {
      var farmer = section.getAttribute("data-narrated-by");
      var pose = data.mascots[farmer];
      var img = section.querySelector(".mascot-narrator");
      if (!pose || !img) return;
      img.src = "assets/mascots/" + pose + ".webp";
    });
  }

  /* ---------------------------------------------------------------------
     2. Money
     --------------------------------------------------------------------- */
  var money = new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  var count = new Intl.NumberFormat("en-AU", { maximumFractionDigits: 3 });

  function dollars(n) {
    // Intl renders AUD in this locale as "$1,234.56"; normalise the rare
    // "A$" prefix so the column stays tidy.
    return money.format(n).replace(/^A\$/, "$");
  }

  // How much does one line cost in a given year?
  function amountIn(item, yearIndex) {
    var applies = (item.repeat === false) ? yearIndex === 0 : true;
    return applies ? item.quantity * item.unit : 0;
  }

  function groupTotals(group, yearIndex) {
    return group.items.reduce(function (sum, item) {
      return sum + amountIn(item, yearIndex);
    }, 0);
  }

  function itemsTotals(items, yearIndex) {
    return items.reduce(function (sum, item) {
      return sum + amountIn(item, yearIndex);
    }, 0);
  }

  function cell(text, className) {
    var td = document.createElement("td");
    td.textContent = text;
    if (className) td.className = className;
    return td;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function buildStatement() {
    var head = document.getElementById("statement-head");
    var body = document.getElementById("statement-body");
    var foot = document.getElementById("statement-foot");
    var wrap = document.getElementById("statement-wrap");
    if (!head || !body || !foot || !wrap) return;
    if (!data || !data.outgoings) return;

    var years = data.years;

    /* ---- header ---- */
    var headRow = document.createElement("tr");
    headRow.appendChild(el("th", "col-item", "Item"));
    headRow.appendChild(el("th", "col-num", "Qty"));
    headRow.appendChild(el("th", "col-num", "Unit price"));
    years.forEach(function (year) {
      headRow.appendChild(el("th", "col-num col-year", String(year)));
    });
    head.appendChild(headRow);

    /* ---- outgoings, group by group ---- */
    data.outgoings.forEach(function (group) {
      var groupRow = document.createElement("tr");
      groupRow.className = "group-row";
      var th = document.createElement("th");
      th.colSpan = 3;
      th.textContent = group.name;
      th.scope = "rowgroup";
      groupRow.appendChild(th);
      years.forEach(function (year, i) {
        var total = groupTotals(group, i);
        var td = cell(total ? dollars(total) : "—", "col-num");
        groupRow.appendChild(td);
      });
      body.appendChild(groupRow);

      group.items.forEach(function (item) {
        var row = document.createElement("tr");

        var nameCell = document.createElement("th");
        nameCell.scope = "row";
        nameCell.className = "col-item";
        nameCell.textContent = item.name;
        if (item.fixed) {
          var mark = el("span", "fix-mark", "†");
          mark.title = item.fixed;
          mark.setAttribute("aria-label", "corrected: " + item.fixed);
          nameCell.appendChild(mark);
        }
        row.appendChild(nameCell);

        row.appendChild(cell(count.format(item.quantity), "col-num"));
        row.appendChild(cell(dollars(item.unit), "col-num"));

        years.forEach(function (year, i) {
          var amount = amountIn(item, i);
          row.appendChild(cell(amount ? dollars(amount) : "—", "col-num"));
        });
        body.appendChild(row);
      });
    });

    /* ---- totals ---- */
    var outgoings = years.map(function (year, i) {
      return data.outgoings.reduce(function (sum, group) {
        return sum + groupTotals(group, i);
      }, 0);
    });

    var income = years.map(function (year, i) {
      return itemsTotals(data.income, i);
    });

    var profit = years.map(function (year, i) {
      return income[i] - outgoings[i];
    });

    function totalRow(label, values, className) {
      var row = document.createElement("tr");
      if (className) row.className = className;
      var th = document.createElement("th");
      th.colSpan = 3;
      th.scope = "row";
      th.textContent = label;
      row.appendChild(th);
      values.forEach(function (value) {
        row.appendChild(cell(dollars(value), "col-num"));
      });
      return row;
    }

    foot.appendChild(totalRow("Total outgoings", outgoings));
    foot.appendChild(totalRow("Total income", income));
    foot.appendChild(totalRow("Profit", profit, "profit-row"));

    /* ---- self-check: the arithmetic must hold, or say so loudly ---- */
    years.forEach(function (year, i) {
      var expected = income[i] - outgoings[i];
      if (Math.abs(profit[i] - expected) > 0.005) {
        console.error("AJA Farm: profit check failed for " + year);
      }
    });

    wrap.hidden = false;
  }

  /* ---------------------------------------------------------------------
     Odds and ends
     --------------------------------------------------------------------- */
  function wirePrint() {
    var btn = document.getElementById("print-btn");
    if (!btn) return;
    btn.addEventListener("click", function () {
      window.print();
    });
  }

  /* The donation button is a playful ask, so it answers with a polite
     thank-you. Opening it as a modal <dialog> keeps focus, Escape and the
     close button working without any extra wiring. */
  function wireDonate() {
    var btn = document.getElementById("donate-btn");
    var dialog = document.getElementById("donate-dialog");
    if (!btn || !dialog) return;

    btn.addEventListener("click", function () {
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
        return;
      }
      // Old browsers without <dialog>: still deliver the thank-you.
      var heading = dialog.querySelector("h2");
      window.alert(
        heading ? heading.textContent : "Thank you so much! We really appreciate your donation."
      );
    });
  }

  function stampYear() {
    var year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  function start() {
    applyNarrators();
    buildStatement();
    wirePrint();
    wireDonate();
    stampYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
