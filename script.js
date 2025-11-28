// Page navigation functions
function showHome() {
  var pages = document.querySelectorAll(".page");
  for (var i = 0; i < pages.length; i++) {
    pages[i].classList.remove("active");
  }
  document.getElementById("homePage").classList.add("active");
}

function showConverter(converterId) {
  var pages = document.querySelectorAll(".page");
  for (var i = 0; i < pages.length; i++) {
    pages[i].classList.remove("active");
  }
  document.getElementById(converterId).classList.add("active");

  // Run conversion when page is shown
  if (converterId === "px-to-rem") {
    convertPxToRem();
  } else if (converterId === "px-to-em") {
    convertPxToEm();
  } else if (converterId === "px-to-percentage") {
    convertPxToPercentage();
  }
}

// Run when page loads
window.onload = function () {
  convertPxToRem();
  convertPxToEm();
  convertPxToPercentage();
};

// PX to REM conversion
function convertPxToRem() {
  var pxInput = document.getElementById("pxRemInput");
  var remOutput = document.getElementById("remOutput");
  var baseSize = document.getElementById("baseSizeRem");

  if (pxInput && remOutput && baseSize) {
    var pxValue = parseFloat(pxInput.value);
    if (isNaN(pxValue)) {
      pxValue = 0;
    }
    var base = parseFloat(baseSize.value);
    if (isNaN(base)) {
      base = 16;
    }
    var remValue = pxValue / base;
    remOutput.textContent = remValue.toFixed(4);
  }
}

// PX to EM conversion
function convertPxToEm() {
  var pxInput = document.getElementById("pxEmInput");
  var emOutput = document.getElementById("emOutput");
  var baseSize = document.getElementById("baseSizeEm");

  if (pxInput && emOutput && baseSize) {
    var pxValue = parseFloat(pxInput.value);
    if (isNaN(pxValue)) {
      pxValue = 0;
    }
    var base = parseFloat(baseSize.value);
    if (isNaN(base)) {
      base = 16;
    }
    var emValue = pxValue / base;
    emOutput.textContent = emValue.toFixed(4);
  }
}

// PX to Percentage conversion
function convertPxToPercentage() {
  var pxInput = document.getElementById("pxPercentageInput");
  var percentageOutput = document.getElementById("percentageOutput");
  var baseSize = document.getElementById("baseSizePercentage");

  if (pxInput && percentageOutput && baseSize) {
    var pxValue = parseFloat(pxInput.value);
    if (isNaN(pxValue)) {
      pxValue = 0;
    }
    var base = parseFloat(baseSize.value);
    if (isNaN(base)) {
      base = 16;
    }
    var percentageValue = (pxValue / base) * 100;
    percentageOutput.textContent = percentageValue.toFixed(1);
  }
}

// Copy to clipboard function
function copyToClipboard(elementId, button) {
  var element = document.getElementById(elementId);
  if (!element) {
    return;
  }

  var text = "";
  if (element.tagName === "INPUT") {
    text = element.value;
  } else {
    text = element.textContent;
  }

  // Try to copy to clipboard
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(
      function () {
        // Show success
        if (button) {
          var originalText = button.textContent;
          button.textContent = "Copied!";
          setTimeout(function () {
            button.textContent = originalText;
          }, 1000);
        }
      },
      function (err) {
        alert("Failed to copy to clipboard");
      }
    );
  } else {
    // Fallback for older browsers
    alert("Copy feature not available in this browser");
  }
}
