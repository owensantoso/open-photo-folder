# Open Photo Folder

A tiny GitHub Pages redirector that accepts an absolute macOS folder path and launches the Apple Shortcut named **Open Photo Folder**. The path is passed to the Shortcut as text.

Google Sheets links use HTTPS, but launching a local `shortcuts://` URL directly is not consistently supported. This HTTPS intermediary gives the sheet a normal web link, then asks macOS to open Shortcuts. The preferred URL fragment keeps the local folder path out of the HTTP request sent to GitHub Pages.

## Create the Shortcut

1. In the macOS Shortcuts app, create a shortcut named exactly **Open Photo Folder**.
2. Add a **Run Shell Script** action.
3. Set **Pass Input** to **as arguments**.
4. Use this script:

   ```sh
   open "$1"
   ```

The Shortcut receives the complete folder path as text input. Chrome or macOS may ask for permission to open Shortcuts. Browsers can also block automatic external-protocol launches; use the large **Open folder in Shortcuts** fallback button when that happens.

## Redirect URL

Prefer a fragment URL:

```text
https://owensantoso.github.io/open-photo-folder/#path=%2FVolumes%2FT7%2FPhotos
```

The query-string fallback is also supported:

```text
https://owensantoso.github.io/open-photo-folder/?path=%2FVolumes%2FT7%2FPhotos
```

## Google Sheets

Put this formula in column O. It combines the parent folder in `'Start Here'!$B$21` with the original folder name in `AE2`:

```gs
=IF(AE2="","",HYPERLINK("https://owensantoso.github.io/open-photo-folder/#path="&ENCODEURL(REGEXREPLACE('Start Here'!$B$21,"/$","")&"/"&AE2),AE2))
```

## Test

Run the dependency-free checks with Node.js:

```sh
node redirect.test.js
```
