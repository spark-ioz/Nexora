# Nexora 2.0.0

Standalone Android study notebook. Install Nexora-2.0.0.apk alongside the original app. The new package io.nexora.study starts empty. Keep the original app installed to access v1 notes.

## Using the app

Write a note, type a subject, and use the paperclip to copy documents into private storage. Tap the pin to keep a note at the top, or bookmark it for Saved. Settings includes appearance, bin, export and restore. Restore adds missing note IDs and skips existing IDs, including notes in the bin. Export includes the bin. Treat ZIP archives as private because they are unencrypted. Back up before uninstalling or changing phones.

## Development

Use JDK 17, Android SDK 35 and an up-to-date Android System WebView. Run ./gradlew assembleDebug or gradlew.bat assembleDebug. Debug builds use a different signing key. Never commit signing material. Preserve the v2 release key for future upgrades.

The bundled HTML/CSS/JS runs in a local WebView without internet permission. MainActivity handles SQLite, the system document picker, backup archives and sharing. Files serves private attachments with temporary read grants. NexoraWidget opens quick actions. Each SQLite row holds one note with indexed modification time and JSON content. Attachments live in private files under generated IDs.

## Limits and verification

Designed for personal libraries. All note text loads in memory. Each body accepts 45,000 characters. Attachments up to 1 GiB each, subject to free space. Backup metadata is capped at 32 MB. Detached file copies may remain in app storage. No cloud sync or automatic v1 import.

Run tests/ui.py from the project root with Python Playwright and Chromium installed. The tests use a simulated bridge. Verify widget actions, file grants, rotation, process recovery, export, restore and duplicate handling on a device before relying on the app for your only copy.
