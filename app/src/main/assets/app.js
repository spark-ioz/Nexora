"use strict";
const $ = (q) => document.querySelector(q),
  main = $("main"),
  nav = $("nav");
const esc = (x) =>
  String(x)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const paths = {
  Library: "M4 4v16M9 4v16M14 5l4-1 4 15-4 1z",
  Subjects: "M3 4h7v7H3zM14 4h7v7h-7zM3 15h7v6H3zM14 15h7v6h-7z",
  Saved: "M6 21V5Q6 3 8 3H16Q18 3 18 5V21L12 17Z",
  Settings:
    "M3 7h10m4 0h4M3 17h4m4 0h10M13 7a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M7 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
  add: "M5 12h14M12 5v14",
  search: "M17 10a7 7 0 1 1-14 0a7 7 0 1 1 14 0M15 15l6 6",
  back: "M20 12H4l7-7M4 12l7 7",
  right: "M9 6l6 6-6 6",
  close: "M6 6l12 12M6 18L18 6",
  pin: "M8 3h8l-1 7 4 4H5l4-4zM12 14v7",
  share: "M12 15V3m-5 5 5-5 5 5M5 12H3v9h18v-9",
  clip: "M8 12l7-7a4 4 0 0 1 6 6L11 21a6 6 0 0 1-8-9l10-10M7 14a2 2 0 0 0 3 3l8-8",
  bin: "M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7",
  export: "M12 3v12l-5-5m5 5 5-5M4 16v5h16v-5",
  restore: "M4 10a8 8 0 1 1 1 7M4 4v6h6",
  moon: "M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z",
  sun: "M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
  write: "M4 16 17 3l4 4-13 13-5 1zM14 6l4 4",
  mark: "M2 22V3L8 1V20ZM9 2L15 10V23L9 15ZM16 4L22 2V21L16 23Z",
};
function icon(k) {
  return (
    '<svg aria-hidden="true" viewBox="0 0 24 24" ' +
    (k === "mark"
      ? 'fill="currentColor"'
      : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"') +
    '><path d="' +
    paths[k] +
    '"/></svg>'
  );
}
function btn(action, k, label, cls = "", show = false) {
  return (
    '<button class="' +
    cls +
    '" data-do="' +
    action +
    '" aria-label="' +
    esc(label) +
    '">' +
    (k ? icon(k) : "") +
    (show ? esc(label) : "") +
    "</button>"
  );
}
const art =
  '<svg class="art" viewBox="0 0 174 194"><defs><linearGradient id="fade"><stop stop-color="#123f35"/><stop offset=".55" stop-color="#123f35" stop-opacity="0"/></linearGradient></defs><circle cx="117" cy="66" r="32" fill="#e6efa9"/><path fill="#89ac85" d="M0 148L68 82L85 95L134 57L174 88V194H0Z"/><path fill="#528972" d="M0 178L79 92L105 109L174 64V194H0Z"/><path fill="#295f52" d="M0 159Q70 141 96 128T174 92V194H0Z"/>' +
  Array.from(
    { length: 17 },
    (_, i) =>
      '<path d="M28 ' +
      (159 + i * 4) +
      "Q100 " +
      (130 + i * 5) +
      " 174 " +
      (96 + i * 6) +
      '" stroke="#92bd96" opacity=".55" fill="none"/>',
  ).join("") +
  '<path fill="#0a302b" d="M0 194Q99 178 174 119V194Z"/>' +
  Array.from(
    { length: 21 },
    (_, i) =>
      '<path fill="#0a302b" transform="translate(' +
      (55 + i * 6) +
      " " +
      (185 - i * 3) +
      ") scale(" +
      (0.32 + i * 0.025 + Math.sin(i * 2) * 0.17) +
      ')" d="M0-82L-7-51H-4L-11-32H-7L-15-8H-2V9H2V-8H15L7-32H11L4-51H7Z"/>',
  ).join("") +
  '<path d="M55 45q5-2 9 2q3-6 8-6M72 30q4-1 7 2q3-5 7-5" fill="none" stroke="#e6efa9" stroke-width="1.6"/><rect width="174" height="194" fill="url(#fade)"/></svg>';
const books =
  '<svg viewBox="0 0 104 72"><path d="M16 46l56-5 13 7-1 12-55 6-13-7z" fill="#347360"/><path d="M30 56l54-6v8l-54 6z" fill="#e6e6ce"/><path d="M17 31l57-5 16 6-1 13-58 6-14-8z" fill="#c58155"/><path d="M31 40l57-6v9l-57 6z" fill="#fff2da"/><path d="M23 18l45-9 16 8v12l-46 8-15-7z" fill="#194a3d"/><path d="M39 27l44-8v8l-44 8z" fill="#e1eab3"/><path d="M65 26v16l4-4 4 3V25z" fill="#e9ae46"/></svg>';
const colors = [
  "#216051",
  "#994b39",
  "#3f567e",
  "#765383",
  "#905b2b",
  "#356577",
];
function cover(s) {
  return (
    "--cover:" +
    colors[
      Array.from(s).reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 0) %
        colors.length
    ]
  );
}
function motif(s) {
  return (
    '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor">' +
    Array.from(
      { length: 7 },
      (_, i) =>
        '<ellipse cx="20" cy="20" rx="' +
        (6 + (s.length % 5)) +
        '" ry="18" transform="rotate(' +
        i * 26 +
        ' 20 20)"/>',
    ).join("") +
    "</svg>"
  );
}
let fileTarget,
  page = "Library",
  subject = "",
  query = "",
  sort = "Recent",
  notes = [],
  active = [],
  subjects = [],
  draft = null,
  timer,
  flashTimer,
  theme = Native.theme(),
  dirty = false;
const darkQuery = matchMedia("(prefers-color-scheme: dark)");
function apply() {
  let dark =
    theme === "dark" ||
    (theme === "auto" && (Native.night ? Native.night() : darkQuery.matches));
  document.documentElement.classList.toggle("dark", dark);
  Native.mode(theme, dark);
}
darkQuery.addListener(apply);
apply();
function toast(s) {
  $("aside").textContent = s;
  clearTimeout(flashTimer);
  flashTimer = setTimeout(() => ($("aside").textContent = ""), 2200);
}
function group(n) {
  return n.subject.trim() || "Unsorted";
}
function counts(n, word) {
  return n + " " + word + (n === 1 ? "" : "s");
}
function reloadLibrary() {
  notes = JSON.parse(Native.list());
  active = notes.filter((n) => !n.trash);
  subjects = [...new Set(active.map(group))].sort((a, b) => a.localeCompare(b));
  if (!draft) render();
}
function go(p, s = "") {
  page = p;
  query = "";
  subject = s;
  render();
  scrollTo(0, 0);
}
function render() {
  main.className = "";
  nav.innerHTML = ["Library", "Subjects", "add", "Saved", "Settings"]
    .map((k) =>
      btn(
        k,
        k,
        k === "add" ? "New note" : k,
        k === "add" ? "add" : page === k ? "active" : "",
        k !== "add",
      ),
    )
    .join("");
  let head =
    '<header><div class="brand">' +
    icon("mark") +
    "Nexora</div>" +
    btn(
      "toggle",
      document.documentElement.classList.contains("dark") ? "sun" : "moon",
      "Switch theme",
      "box",
    ) +
    "</header>";
  if (page === "Settings") {
    main.innerHTML =
      head +
      '<h1>Settings</h1><div class="over">Appearance</div><div class="switch">' +
      ["auto", "light", "dark"]
        .map((v, i) =>
          btn(
            v,
            "",
            ["System", "Light", "Dark"][i],
            v === theme ? "active" : "",
            true,
          ),
        )
        .join("") +
      "</div><h2>Library data</h2>" +
      setting(
        "backup",
        "export",
        "Export backup",
        "ZIP with notes, bin and attachments",
      ) +
      setting(
        "import",
        "restore",
        "Restore backup",
        "Adds missing notes and keeps existing copies",
      ) +
      setting(
        "Bin",
        "bin",
        "Bin",
        counts(notes.length - active.length, "note"),
      ) +
      "<br><p>Notes stay on this device. Keep a backup before uninstalling. Exported ZIP files are unencrypted.</p><br><small>Nexora 2.0.0 · SQLite</small>";
    return;
  }
  if (page === "Subjects" && !subject) {
    main.innerHTML =
      head +
      "<h1>Subjects</h1>" +
      (subjects.length
        ? '<div class="shelf">' +
          subjects
            .map(
              (s, i) =>
                '<button class="book" data-do="group:' +
                i +
                '" style="' +
                cover(s) +
                '">' +
                motif(s) +
                "<strong>" +
                esc(s) +
                "</strong><small>" +
                counts(active.filter((n) => group(n) === s).length, "note") +
                "</small></button>",
            )
            .join("") +
          "</div>"
        : empty(
            "No subjects yet",
            "Give a note a subject to start a collection.",
          ));
    return;
  }
  if (subject || page === "Bin")
    head =
      "<header>" +
      btn("back", "back", "Back", "box") +
      '<span class="over">' +
      (subject ? "Subjects" : "Settings") +
      "</span></header>";
  let date = new Date().toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "long",
  });
  main.innerHTML =
    head +
    (page === "Library"
      ? '<section class="hero">' +
        art +
        '<div class="over">' +
        date +
        "</div><h1>My library</h1><p>" +
        counts(active.length, "note") +
        " &nbsp;·&nbsp; " +
        counts(subjects.length, "subject") +
        "</p>" +
        btn("add", "add", "New note", "primary", true) +
        "</section>"
      : "<h1>" + esc(subject || page) + "</h1>") +
    '<div class="search">' +
    icon("search") +
    '<input id="query" type="search" placeholder="Search notes, tags or files" aria-label="Search" value="' +
    esc(query) +
    '"></div><section id="results"></section>';
  $("#query").oninput = (e) => {
    query = e.target.value;
    results();
  };
  results();
}
function setting(action, k, title, detail) {
  return (
    '<button data-do="' +
    action +
    '" class="setting">' +
    icon(k) +
    '<span class="grow">' +
    title +
    "<small>" +
    detail +
    "</small></span>" +
    icon("right") +
    "</button>"
  );
}
function empty(title, desc) {
  return (
    '<div class="empty">' +
    books +
    "<h2>" +
    title +
    "</h2><p>" +
    desc +
    "</p>" +
    (page !== "Bin" && !query && page !== "Saved"
      ? btn("add", "write", "Write a note", "text", true)
      : "") +
    "</div>"
  );
}
function results() {
  let arr = (page === "Bin" ? notes.filter((n) => n.trash) : active).filter(
    (n) =>
      (!subject || group(n) === subject) &&
      (page !== "Saved" || n.star) &&
      [n.title, n.body, n.tags, group(n), ...n.files.map((f) => f.name)]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  if (sort === "A–Z") arr.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === "Oldest") arr.reverse();
  const section = (title, list, select) =>
    list.length
      ? '<div class="bar"><h2>' +
        title +
        "</h2>" +
        (select
          ? '<select aria-label="Sort notes" id="sort">' +
            ["Recent", "Oldest", "A–Z"]
              .map(
                (s) =>
                  "<option " +
                  (s === sort ? "selected" : "") +
                  ">" +
                  s +
                  "</option>",
              )
              .join("") +
            "</select>"
          : "") +
        '</div><div class="list">' +
        list.map(card).join("") +
        "</div>"
      : "";
  let pins = arr.filter((n) => n.pin);
  $("#results").innerHTML = arr.length
    ? section("Pinned", pins, true) +
      section(
        query ? "Results" : sort === "Recent" ? "Recent notes" : "Notes",
        arr.filter((n) => !n.pin),
        !pins.length,
      )
    : query
      ? empty("No matches", "Try another title, tag or filename.")
      : page === "Bin"
        ? empty("Bin is empty", "Removed notes will appear here.")
        : page === "Saved"
          ? empty("No bookmarks", "Tap the bookmark on a note to save it here.")
          : empty(
              "Your first page",
              "Keep class notes, lecture slides and reading material together.",
            );
  if ($("#sort"))
    $("#sort").onchange = (e) => {
      sort = e.target.value;
      results();
    };
}
function card(n) {
  let s = group(n),
    date = new Date(n.time).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
    });
  return (
    '<article class="note" tabindex="0" role="button" data-do="edit:' +
    n.id +
    '"><div class="cover" style="' +
    cover(s) +
    '">' +
    motif(s) +
    '</div><div class="info"><h3 class="ellipsis">' +
    esc(n.title || "Untitled") +
    "</h3><p>" +
    esc(n.body.trim().slice(0, 90) || n.files[0]?.name || n.tags || "No text") +
    '</p><div class="meta"><b class="ellipsis">' +
    esc(s) +
    "</b> · " +
    date +
    (n.files.length ? icon("clip") + n.files.length : "") +
    "</div></div>" +
    btn(
      (n.trash ? "restore:" : "star:") + n.id,
      n.trash ? "restore" : "Saved",
      n.trash ? "Restore" : n.star ? "Remove bookmark" : "Bookmark",
      !n.trash && n.star ? "on" : "",
    ) +
    "</article>"
  );
}
function edit(n) {
  draft = n
    ? JSON.parse(JSON.stringify(n))
    : {
        id: Native.uuid(),
        title: "",
        body: "",
        subject: subject === "Unsorted" ? "" : subject,
        tags: "",
        pin: false,
        star: false,
        trash: false,
        files: [],
        time: Date.now(),
      };
  dirty = false;
  nav.innerHTML = "";
  main.className = "editor";
  scrollTo(0, 0);
  const d = draft;
  main.innerHTML =
    "<header>" +
    btn("back", "back", "Back") +
    '<small class="grow" id="status">' +
    (n ? "Saved" : "New note") +
    "</small>" +
    btn("done", "", d.trash ? "Restore" : "Done", "primary", true) +
    '</header><input id="title" placeholder="Note title" aria-label="Title" maxlength="240"><div class="row"><input id="subject" list="groups" placeholder="Subject" aria-label="Subject" maxlength="80"><datalist id="groups">' +
    subjects.map((s) => '<option value="' + esc(s) + '"></option>').join("") +
    '</datalist><input id="tags" placeholder="# Tags" aria-label="Tags" maxlength="300"></div><textarea id="body" aria-label="Note text" maxlength="45000" placeholder="Start writing…"></textarea><div id="files"></div><div class="tools"></div><small id="words"></small>';
  for (let k of ["title", "subject", "tags", "body"]) {
    let el = $("#" + k);
    el.value = d[k];
    el.readOnly = d.trash;
    el.oninput = () => {
      d[k] = el.value;
      changed();
      size();
    };
  }
  size();
  tools();
  if (!n) $("#title").focus();
}
function size() {
  let el = $("#body");
  el.style.height = "auto";
  el.style.height = el.scrollHeight + 4 + "px";
  $("#words").textContent =
    counts(draft.body.trim().split(/\s+/).filter(Boolean).length, "word") +
    " · " +
    new Date(draft.time).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
}
function tools() {
  const d = draft;
  $(".tools").innerHTML = d.trash
    ? btn("purge", "bin", "Delete forever", "danger", true)
    : btn("attach", "clip", "Attach files") +
      btn("pin", "pin", "Pin", d.pin ? "on" : "") +
      btn("star", "Saved", "Bookmark", d.star ? "on" : "") +
      btn("share", "share", "Share text") +
      btn("trash", "bin", "Move to bin", "danger");
  $("#files").innerHTML = d.files
    .map(
      (f, i) =>
        '<div class="row">' +
        btn("open:" + i, "clip", f.name, "grow setting", true) +
        (d.trash ? "" : btn("remove:" + i, "close", "Remove attachment")) +
        "</div>",
    )
    .join("");
}
function attach(f) {
  if (draft && !draft.trash && draft.id === fileTarget) {
    draft.files.push(f);
    tools();
    changed();
    save();
  }
}
function changed() {
  dirty = true;
  $("#status").textContent = "Editing";
  clearTimeout(timer);
  timer = setTimeout(save, 550);
}
function save() {
  clearTimeout(timer);
  if (!draft || !dirty) return true;
  if (
    !draft.title.trim() &&
    !draft.body.trim() &&
    !draft.files.length &&
    !notes.some((n) => n.id === draft.id)
  ) {
    return true;
  }
  draft.time = Date.now();
  if (!Native.save(JSON.stringify(draft))) {
    $("#status").textContent = "Save failed";
    return false;
  }
  $("#status").textContent = "Saved";
  dirty = false;
  return true;
}
function removed() {
  draft = null;
  reloadLibrary();
  toast("Deleted");
}
function leave() {
  if (save()) {
    draft = null;
    reloadLibrary();
    scrollTo(0, 0);
  }
}
function back() {
  if (draft) leave();
  else if (query) go(page, subject);
  else if (subject) go("Subjects");
  else if (page === "Bin") go("Settings");
  else if (page !== "Library") go("Library");
  else return false;
  return true;
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) save();
});
document.addEventListener("click", (e) => {
  const button = e.target.closest("[data-do]");
  if (!button) return;
  const [a, id] = button.dataset.do.split(":");
  const n = notes.find((x) => x.id === id);
  if (["Library", "Subjects", "Settings", "Saved", "Bin"].includes(a))
    return go(a);
  if (["auto", "dark", "light", "toggle"].includes(a)) {
    theme =
      a === "toggle"
        ? document.documentElement.classList.contains("dark")
          ? "light"
          : "dark"
        : a;
    apply();
    return render();
  }
  switch (a) {
    case "group":
      return go("Subjects", subjects[id]);
    case "add":
      return edit();
    case "edit":
      return edit(n);
    case "back":
      return back();
    case "done":
      if (draft.trash) {
        draft.trash = false;
        changed();
      } else if (
        !draft.title.trim() &&
        !draft.body.trim() &&
        !draft.files.length &&
        !notes.some((x) => x.id === draft.id)
      )
        return toast("Add a title, text or file");
      return leave();
    case "pin":
    case "star":
    case "restore":
      if (draft) {
        draft[a] = !draft[a];
        tools();
        changed();
        return;
      }
      if (a === "restore") n.trash = false;
      else n.star = !n.star;
      if (Native.save(JSON.stringify(n))) {
        reloadLibrary();
        if (a === "restore") toast("Note restored");
      }
      return;
    case "purge":
      return Native.purge(draft.id);
    case "trash":
      draft.trash = true;
      changed();
      leave();
      if (!draft) toast("Moved to Settings → Bin");
      return;
    case "share":
      return Native.share([draft.title, draft.body].join("\n\n"));
    case "attach":
      fileTarget = draft.id;
      if (save()) Native.pick(1);
      return;
    case "open": {
      const f = draft.files[id];
      return Native.open(f.key, f.name, f.type || "application/octet-stream");
    }
    case "remove":
      draft.files.splice(+id, 1);
      tools();
      changed();
      return;
    case "backup":
      return Native.pick(2);
    case "import":
      return Native.pick(3);
  }
});
reloadLibrary();
if (Native.start() === "new") edit();
else if (Native.start() === "Saved") go("Saved");

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.matches("article")) e.target.click();
});
