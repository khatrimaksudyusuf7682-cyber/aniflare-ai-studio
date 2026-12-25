ANIFLARE AI STUDIO — Android starter project

This is a mobile-friendly PWA starter. It is NOT yet an AI video generator and is NOT an APK.
It currently provides a project dashboard, scene prompt notes, dialogue notes, character notes, image preview, and offline app shell.

NEXT:
1. Host these files on an HTTPS static host.
2. Open the hosted site in Chrome on Android and use Install app / Add to Home screen.
3. To make an APK, package the hosted PWA with a trusted Android wrapper such as PWABuilder and follow its signing/build steps.
4. Real AI video, text-to-speech, lip-sync and rendering require connected model services and a backend. Check each provider's current free limits. Never put secret API keys in browser JavaScript.

The app saves notes only in the browser's local storage? This starter keeps notes in the current page session; add persistent storage before production use.
