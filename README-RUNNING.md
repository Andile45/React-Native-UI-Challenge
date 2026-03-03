Running the project (web) — PowerShell instructions

Install dependencies:

    npm install

Install Expo SVG runtime (needed for icons):

    # If using Expo managed workflow (recommended)
    expo install react-native-svg
    # OR with npm/yarn
    npm install react-native-svg

Start the dev server (scripts already inject EXPO_ROUTER_APP_ROOT=app):

    # Recommended
    npm start
    # Or run web specifically
    npm run web
    # To clear packager cache
    npm start -- --reset-cache
    # Or use npx (uses local expo)
    npx expo start -c

Open the Exchange screen

- Click the Open Exchange UI link on the Home page, or open the route manually in the browser:

    http://localhost:19006/exchange

(Expo will show the exact local URL in the terminal — use that host and add /exchange.)

Why we set EXPO_ROUTER_APP_ROOT

- The project uses expo-router and file-based routing in the app/ folder. The web helper requires an env var EXPO_ROUTER_APP_ROOT to locate the router root. The start scripts set this automatically using cross-env.

If you still see the default starter Home page or the require.context error

1. Restart the dev server clearing cache:

    npx expo start -c

2. If you previously saw "Invalid call ... process.env.EXPO_ROUTER_APP_ROOT" then set the env var manually and restart:

    $env:EXPO_ROUTER_APP_ROOT = 'app'
    npx expo start -c

3. If expo start fails with a network/fetch error (e.g. "TypeError: fetch failed") it usually indicates a network/proxy issue. Try:

    # Quick connectivity test
    Test-NetConnection -ComputerName exp.host -Port 443

    # Quick direct fetch from node to reveal error details
    node -e "fetch('https://exp.host/--/api/v2/versions').then(r=>r.text()).then(console.log).catch(e=>{console.error(e);process.exit(1)})"

If the node fetch fails, check proxy env vars and npm proxy:

    Get-ChildItem Env:HTTP_PROXY, Env:HTTPS_PROXY, Env:ALL_PROXY, Env:NO_PROXY
    npm config get proxy
    npm config get https-proxy

If you are behind a corporate proxy, configure npm to use it or try on a different network (phone hotspot).

If you want me to automate the Google Drive upload or produce a production build script, tell me and I will add it.
