(function () {
  "use strict";

  var form = document.getElementById("download-form");
  var input = document.getElementById("video-url");
  var errorBox = document.getElementById("form-error");
  var results = document.getElementById("results");
  var resultsPlatform = document.getElementById("results-platform");
  var resultsTitle = document.getElementById("results-title");
  var optionsList = document.getElementById("options-list");
  var pasteBtn = document.getElementById("paste-btn");
  var clearBtn = document.getElementById("clear-btn");
  var resetBtn = document.getElementById("reset-btn");

  document.getElementById("year").textContent = String(new Date().getFullYear());

  var PLATFORMS = [
    { name: "TikTok", hosts: ["tiktok.com", "vm.tiktok.com"], formats: ["mp4", "mp3"] },
    { name: "Instagram", hosts: ["instagram.com", "instagr.am"], formats: ["mp4", "mp3"] },
    { name: "YouTube", hosts: ["youtube.com", "youtu.be", "m.youtube.com"], formats: ["mp4", "mp3"] },
    { name: "Facebook", hosts: ["facebook.com", "fb.watch", "m.facebook.com"], formats: ["mp4", "mp3"] },
    { name: "X", hosts: ["x.com", "twitter.com"], formats: ["mp4", "mp3"] },
    { name: "Vimeo", hosts: ["vimeo.com"], formats: ["mp4", "mp3"] },
    { name: "Reddit", hosts: ["reddit.com", "v.redd.it"], formats: ["mp4", "mp3"] }
  ];

  var OPTIONS = {
    mp4: [
      { format: "MP4", quality: "1080p", meta: "Full HD · about 24 MB" },
      { format: "MP4", quality: "720p", meta: "HD · about 11 MB" },
      { format: "MP4", quality: "480p", meta: "Small · about 5 MB" }
    ],
    mp3: [
      { format: "MP3", quality: "Audio", meta: "128 kbps · about 3 MB" }
    ]
  };

  function normalizeUrl(raw) {
    var value = String(raw || "").trim();
    if (!value) return null;
    if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(value)) {
      value = "https://" + value;
    }
    try {
      var url = new URL(value);
      if (url.protocol !== "http:" && url.protocol !== "https:") return null;
      if (!url.hostname.includes(".")) return null;
      return url;
    } catch (err) {
      return null;
    }
  }

  function findPlatform(url) {
    var host = url.hostname.replace(/^www\./, "").toLowerCase();
    for (var i = 0; i < PLATFORMS.length; i++) {
      var hosts = PLATFORMS[i].hosts;
      for (var j = 0; j < hosts.length; j++) {
        if (host === hosts[j] || host.endsWith("." + hosts[j])) {
          return PLATFORMS[i];
        }
      }
    }
    return null;
  }

  function showError(message) {
    errorBox.textContent = message;
    errorBox.hidden = false;
    input.classList.add("is-invalid");
    results.hidden = true;
  }

  function clearError() {
    errorBox.hidden = true;
    errorBox.textContent = "";
    input.classList.remove("is-invalid");
  }

  function makeOption(item) {
    var li = document.createElement("li");
    li.className = "option";

    var main = document.createElement("div");
    main.className = "option-main";

    var format = document.createElement("span");
    format.className = "option-format";
    format.textContent = item.format;

    var quality = document.createElement("span");
    quality.className = "option-quality";
    quality.textContent = item.quality;

    var meta = document.createElement("span");
    meta.className = "option-meta";
    meta.textContent = item.meta;

    main.appendChild(format);
    main.appendChild(quality);
    main.appendChild(meta);

    var button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-ghost option-btn";
    button.textContent = "Save";
    button.addEventListener("click", function () {
      toast("This page has no server yet. The file cannot be saved.");
    });

    li.appendChild(main);
    li.appendChild(button);
    return li;
  }

  function renderOptions(platform) {
    optionsList.textContent = "";
    var list = [];
    platform.formats.forEach(function (key) {
      list = list.concat(OPTIONS[key] || []);
    });
    list.forEach(function (item) {
      optionsList.appendChild(makeOption(item));
    });
  }

  function showResults(url, platform) {
    resultsPlatform.textContent = platform.name;
    var path = url.pathname.replace(/\/+$/, "");
    resultsTitle.textContent = url.hostname + path;
    renderOptions(platform);
    results.hidden = false;
    results.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  var toastEl = null;
  var toastTimer = null;
  function toast(message) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add("is-open");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-open");
    }, 3200);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearError();

    var url = normalizeUrl(input.value);
    if (!url) {
      showError("Enter a valid video link, for example https://www.tiktok.com/@user/video/123.");
      input.focus();
      return;
    }

    var platform = findPlatform(url);
    if (!platform) {
      showError("This site is not supported yet. Try a TikTok, Instagram, YouTube, Facebook, X, Vimeo or Reddit link.");
      input.focus();
      return;
    }

    showResults(url, platform);
  });

  input.addEventListener("input", function () {
    if (errorBox.hidden === false) clearError();
  });

  pasteBtn.addEventListener("click", function () {
    if (!navigator.clipboard || !navigator.clipboard.readText) {
      toast("Your browser does not let this page read the clipboard.");
      input.focus();
      return;
    }
    navigator.clipboard.readText().then(function (text) {
      input.value = text.trim();
      clearError();
      input.focus();
    }).catch(function () {
      toast("The browser blocked clipboard access. Paste with Ctrl+V.");
      input.focus();
    });
  });

  clearBtn.addEventListener("click", function () {
    input.value = "";
    clearError();
    results.hidden = true;
    input.focus();
  });

  resetBtn.addEventListener("click", function () {
    input.value = "";
    clearError();
    results.hidden = true;
    input.focus();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();
