# TransitMate

TransitMate is a complete frontend-only prototype of a travel companion matching app for long-distance train journeys.

It is built using:
- Plain HTML
- Shared CSS
- Vanilla JavaScript
- Tailwind CSS via CDN
- Leaflet.js via CDN
- localStorage for persistence

There is no backend, no Node.js, no build step, and no server requirement.

## What this includes

- Local onboarding and fake sign-in
- Fake Aadhaar verification flow
- Mock train routes, users, journeys, matches, and messages
- Journey posting and browser-side match finding
- Match request management
- Local chat storage
- Journey Mode with Leaflet map and SOS simulation
- Traveler profile pages
- Post-journey rating flow

## How to run locally

1. Download or copy all files into one folder.
2. Open `index.html` in your browser.
3. Start using the app.

Because everything is static, it works directly from files.

## How to deploy on GitHub Pages

1. Create a new GitHub repository.
2. Upload all project files and folders to the repository root.
3. Commit and push to the `main` branch.
4. Open the repository on GitHub.
5. Go to **Settings**.
6. Click **Pages** in the left sidebar.
7. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
8. Choose the **main** branch.
9. Keep the folder as **/root**.
10. Click **Save**.
11. GitHub will publish your site.
12. Your GitHub Pages URL will be ready after deployment completes.

## Notes

- User data is stored only in the browser using localStorage.
- To reset the app, clear your browser localStorage for the site.
- This is a demo prototype and does not connect to real identity systems, maps, GPS, SMS, or backend services.
