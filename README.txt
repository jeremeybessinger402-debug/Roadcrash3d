ROADCRASH 3D v2 — enhanced Android driving-game prototype

WHAT'S IMPROVED
- Replaced arcade position movement with a 3D rigid-body physics world (cannon-es).
- Four-wheel raycast suspension with spring/damping, tire friction, steering and braking.
- Mass-based chassis, gravity, momentum, angular response and collision bodies.
- Improved vehicle model with windows, trim, lamps, wheels and rims.
- Shadows, tone mapping, fog, track markings, roadside barriers, trees and obstacles.
- Touch controls, keyboard controls, speed, RPM/gear display, collision feedback and recovery.

HONEST LIMITATIONS
This is a substantially improved prototype, not a 100x-equivalent of BeamNG.drive.
It does not yet include BeamNG's soft-body node/beam deformation, advanced tire model,
licensed vehicles, traffic AI, sound design, damageable individual panels, or a huge
streaming open world. Damage is currently a collision/condition meter, not true body
deformation. Performance depends on the Android device and browser.

RUN
1. Extract this project in Replit or another Node.js web IDE.
2. Run: npm install
3. Run: npm run start -- --host 0.0.0.0
4. Open the preview in Chrome. Internet is required for the Three.js and cannon-es CDN imports.

BUILD AN APK
1. npm install
2. npm run build
3. npx cap add android   (only once)
4. npx cap sync android
5. Open the android/ folder in Android Studio on a computer.
6. Build > Build Bundle(s) / APK(s) > Build APK(s).

This ZIP is source code, not a compiled APK. Android SDK/Gradle tooling is needed for APK output.


OFFLINE MODE (v2.1)
-------------------
This build caches the game shell plus the Three.js renderer and cannon-es
physics library in the service worker cache.

FIRST-TIME SETUP:
1. Deploy/run the game from an HTTPS address (Replit's web URL is HTTPS).
2. Open it once while connected to the internet and wait for the game to load.
3. Reload the page once. The service worker installs and downloads the 3D
   libraries into the device cache. Wait for the reload to finish.
4. In Chrome on Android, use the browser menu > Add to Home screen / Install.
5. Open the installed RoadCrash 3D app once, then test by turning on Airplane
   mode and launching it again.

IMPORTANT:
- A browser cannot download remote libraries for the very first time with no
  internet. The first online launch is required to cache them.
- After successful caching, the game itself (graphics, physics, controls and
  track) can load offline. Replit hosting is still needed for the first setup.
- Clear site data/cache and the offline files will need to be downloaded again.
- This is a browser/PWA offline build, not a compiled APK.


ANDROID APK BUILD (v2.2)
-----------------------
The game now imports Three.js and cannon-es from local npm packages. Vite
bundles them into the app, so the installed APK does not need internet for
the game engine, physics, graphics, or gameplay.

BUILD THE APK USING GITHUB ACTIONS (phone-friendly):
1. Create a GitHub account and a new repository (Private is okay).
2. Upload the CONTENTS of this folder to the repository root.
3. Open the repository's Actions tab.
4. Select “Build RoadCrash Android APK” and tap “Run workflow”.
5. Wait for the workflow to finish successfully.
6. Open that workflow run and download the “RoadCrash-3D-APK” artifact.
7. Extract the downloaded artifact ZIP; it contains app-debug.apk.
8. Tap app-debug.apk to install it on Android.

NOTES:
- This ZIP is a builder project, not the APK itself. GitHub Actions compiles it.
- The debug APK is for personal testing, not Play Store publishing.
- The game assets and JS dependencies are bundled into the APK for offline use.
- The cloud build requires internet while it downloads Android build tools.
