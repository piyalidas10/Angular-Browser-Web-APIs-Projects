# Browsers Web APIs integration with Angular
Here’s a curated list of the most popular and widely used Web APIs that browsers provide today — grouped by their use cases. These APIs are built into browsers and accessible through JavaScript without extra libraries.

## 🧩 1. Core & DOM APIs
These form the backbone of web development — used in almost every app.

| API                             | Purpose                                                                                          |
| ------------------------------- | ------------------------------------------------------------------------------------------------ |
| **DOM (Document Object Model)** | Manipulate HTML and XML documents dynamically (`document.querySelector`, `element.append`, etc.) |
| **Fetch API**                   | Modern replacement for `XMLHttpRequest` — used for making network requests.                      |
| **URL & URLSearchParams**       | Parse and manipulate URLs easily.                                                                |
| **History API**                 | Manage browser history (`pushState`, `replaceState`) for SPAs.                                   |
| **Storage API**                 | Persistent key-value stores like `localStorage`, `sessionStorage`.                               |
| **Clipboard API**               | Read and write text to the clipboard (copy/paste).                                               |

## 🧠 2. Performance & Observability
Used to track, measure, or optimize web app performance.

| API                           | Purpose                                                                                 |
| ----------------------------- | --------------------------------------------------------------------------------------- |
| **Performance API**           | Measure page load and runtime performance (`performance.now()`, `PerformanceObserver`). |
| **Intersection Observer API** | Detect when elements enter or leave the viewport (for lazy loading, animations).        |
| **Resize Observer API**       | Watch for size changes in elements.                                                     |
| **Mutation Observer API**     | Watch for DOM changes.                                                                  |
| **Network Information API**   | Get info about the user’s connection (speed, type).                                     |

## 🎨 3. Graphics, Media & Animation
Enable interactive visuals and media control.

| API                             | Purpose                                                                       |
| ------------------------------- | ----------------------------------------------------------------------------- |
| **Canvas API**                  | 2D graphics and pixel manipulation.                                           |
| **WebGL / WebGPU**              | Hardware-accelerated 3D rendering.                                            |
| **Web Animations API**          | Programmatic control of animations (`element.animate()`).                     |
| **MediaDevices (getUserMedia)** | Access camera and microphone.                                                 |
| **Media Session API**           | Control media playback with OS-level controls (lock screen, headset buttons). |

## 📦 4. Data, Storage & Files
For offline use, persistent data, and working with files.

| API                        | Purpose                                                  |
| -------------------------- | -------------------------------------------------------- |
| **IndexedDB API**          | Client-side NoSQL database for large structured data.    |
| **Cache Storage API**      | Store network responses (used by Service Workers).       |
| **File API**               | Access and manipulate user-selected files.               |
| **File System Access API** | Read and write files directly to the user’s file system. |
| **StorageManager API**     | Manage and estimate storage space.                       |


## 🌐 5. Network & Real-time Communication
APIs for building connected, real-time applications.

| API                                  | Purpose                                          |
| ------------------------------------ | ------------------------------------------------ |
| **WebSocket API**                    | Full-duplex communication with servers.          |
| **Server-Sent Events (EventSource)** | Receive continuous updates from a server.        |
| **WebRTC API**                       | Peer-to-peer audio, video, and data channels.    |
| **Background Sync API**              | Retry failed requests when the network is back.  |
| **Network Information API**          | Detect online/offline state and connection type. |
| **Network Information API**          | Detect online/offline state and connection type. |


## 🔒 6. Security & Permissions
Handle authentication, cryptography, and privacy.

| API                                   | Purpose                                                             |
| ------------------------------------- | ------------------------------------------------------------------- |
| **Credentials Management API**        | Manage user credentials and logins.                                 |
| **WebAuthn (Web Authentication API)** | Passwordless login using biometrics or security keys.               |
| **Permissions API**                   | Query and manage API permission states.                             |
| **Crypto API**                        | Perform secure cryptographic operations (hashing, generating keys). |
| **Content Security Policy (CSP)**     | Define what resources can be loaded. *(configured via headers)*     |


## 📱 7. Device & Hardware APIs
Bridge web apps with user devices.

| API                                                | Purpose                                   |
| -------------------------------------------------- | ----------------------------------------- |
| **Battery Status API**                             | Check device battery level/status.        |
| **Vibration API**                                  | Trigger vibrations on supported devices.  |
| **Orientation & Motion API**                       | Access gyroscope/accelerometer data.      |
| **Geolocation API**                                | Get the user’s current location.          |
| **Web Bluetooth / Web USB / Web Serial / Web NFC** | Communicate with nearby hardware devices. |


## 🕹️ 8. Progressive Web App (PWA) APIs
APIs that make web apps installable and offline-capable.

| API                      | Purpose                                                       |
| ------------------------ | ------------------------------------------------------------- |
| **Service Workers**      | Run background scripts, cache assets, and enable offline use. |
| **Push API**             | Receive push notifications.                                   |
| **Notifications API**    | Display system-level notifications.                           |
| **Manifest API**         | Define app metadata (icon, name, theme) for installation.     |
| **Background Fetch API** | Continue downloads even after the browser is closed.          |


## 🤖 9. AI & Modern Experimental APIs
Emerging APIs in modern browsers.

| API                                | Purpose                                                |
| ---------------------------------- | ------------------------------------------------------ |
| **Web Speech API**                 | Speech recognition and text-to-speech.                 |
| **WebXR API**                      | Augmented and virtual reality experiences.             |
| **Shape Detection API**            | Detect faces, barcodes, or text from images.           |
| **File Handling API**              | Let PWAs open files directly from the OS.              |
| **Web Neural Network API (WebNN)** | Hardware-accelerated ML in the browser (experimental). |


## 🧭 Bonus: Developer Favorites (2025 Trend)
Top APIs developers actively use in modern apps:

    -   fetch()
    -   localStorage / sessionStorage
    -   ServiceWorker + CacheStorage
    -   IntersectionObserver
    -   WebSocket
    -   WebAuthn
    -   Web Animations
    -   getUserMedia()
    -   Clipboard
    -   File System Access
    -   IndexedDB