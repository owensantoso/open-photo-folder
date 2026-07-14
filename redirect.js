(function (global) {
  "use strict";

  const shortcutBase =
    "shortcuts://run-shortcut?name=Open%20Photo%20Folder&input=text&text=";

  function decodePath(value) {
    if (value === null) return null;

    try {
      const path = decodeURIComponent(value.replace(/\+/g, " ")).trim();
      return path.startsWith("/Volumes/") || path.startsWith("/Users/")
        ? path
        : null;
    } catch {
      return null;
    }
  }

  function rawPath(parameters) {
    for (const part of parameters.split("&")) {
      const separator = part.indexOf("=");
      const key = separator === -1 ? part : part.slice(0, separator);
      if (key === "path") return separator === -1 ? "" : part.slice(separator + 1);
    }
    return null;
  }

  function getPath(urlString) {
    const url = new URL(urlString);
    const fragmentPath = rawPath(url.hash.slice(1));
    return decodePath(fragmentPath !== null ? fragmentPath : rawPath(url.search.slice(1)));
  }

  function buildShortcutsUrl(path) {
    return shortcutBase + encodeURIComponent(path);
  }

  global.OpenPhotoFolder = { getPath, buildShortcutsUrl };
})(typeof window === "undefined" ? globalThis : window);
