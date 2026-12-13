(function () {
  "use strict";

  function updateRows(container) {
    var rows = container.querySelectorAll(".shahighotok-choice-row");
    rows.forEach(function (row, index) {
      var number = index + 1;
      row.querySelector(".shahighotok-choice-number").textContent = number;
      row.querySelector(".shahighotok-choice-input").setAttribute(
        "aria-label",
        "Dropdown choice " + number,
      );
    });
  }

  function addRow(container) {
    var list = container.querySelector(".shahighotok-choice-items");
    var row = document.createElement("div");
    var number = list.querySelectorAll(".shahighotok-choice-row").length + 1;
    var numberLabel = document.createElement("span");
    var input = document.createElement("input");
    var removeButton = document.createElement("button");

    row.className = "shahighotok-choice-row";
    numberLabel.className = "shahighotok-choice-number";
    numberLabel.setAttribute("aria-hidden", "true");
    numberLabel.textContent = number;

    input.type = "text";
    input.name = container.dataset.fieldName;
    input.className = "shahighotok-choice-input";
    input.setAttribute("aria-label", "Dropdown choice " + number);
    input.placeholder = "Enter a choice";

    removeButton.type = "button";
    removeButton.className = "shahighotok-choice-remove";
    removeButton.textContent = "Remove";

    row.append(numberLabel, input, removeButton);
    list.appendChild(row);
    updateRows(container);
    input.focus();
    container.querySelector(".shahighotok-choice-status").textContent =
      "Choice added.";
  }

  document.addEventListener("click", function (event) {
    var addButton = event.target.closest(".shahighotok-choice-add");
    if (addButton) {
      addRow(addButton.closest(".shahighotok-choice-list-widget"));
      return;
    }

    var removeButton = event.target.closest(".shahighotok-choice-remove");
    if (!removeButton) {
      return;
    }

    var container = removeButton.closest(".shahighotok-choice-list-widget");
    var row = removeButton.closest(".shahighotok-choice-row");
    var nextInput =
      row.nextElementSibling?.querySelector(".shahighotok-choice-input") ||
      row.previousElementSibling?.querySelector(".shahighotok-choice-input");
    row.remove();
    updateRows(container);
    if (nextInput) {
      nextInput.focus();
    } else {
      container.querySelector(".shahighotok-choice-add").focus();
    }
    container.querySelector(".shahighotok-choice-status").textContent =
      "Choice removed.";
  });
})();
