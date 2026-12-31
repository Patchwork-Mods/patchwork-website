// Points the Download button straight at the right file for the visitor's OS,
// using the newest release (prereleases included, since patchwork is in
// alpha). If anything fails, the button keeps linking to the releases page.
(async () => {
  const button = document.getElementById("download");
  const note = document.getElementById("download-note");
  const ua = navigator.userAgent;

  // [label, pattern for the release file], matching packaging/release-notes.sh.
  let want;
  if (/Windows/.test(ua)) want = ["Windows", /-setup\.exe$/];
  else if (/Mac OS X|Macintosh/.test(ua)) want = ["macOS", /\.dmg$/];
  else if (/Linux/.test(ua) && !/Android/.test(ua)) {
    const arm = /aarch64|arm64/i.test(ua);
    want = [arm ? "Linux (ARM64)" : "Linux", arm ? /_aarch64\.AppImage$/ : /_amd64\.AppImage$/];
  }
  if (!want) return;

  try {
    const res = await fetch("https://api.github.com/repos/patchwork-mods/patchwork/releases?per_page=5");
    if (!res.ok) return;
    const release = (await res.json()).find((r) => !r.draft);
    const asset = release?.assets.find((a) => want[1].test(a.name));
    if (!asset) return;
    button.href = asset.browser_download_url;
    button.textContent = `Download for ${want[0]}`;
    note.textContent = `${release.tag_name} · Free and open source (MIT)`;
  } catch {
    // Offline or rate-limited: the releases page link stays.
  }
})();
