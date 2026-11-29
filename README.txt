SACRED HEART CHURCH - AUTOMATIC TAMIL MASS READINGS

Files:
- index.html: updated homepage with automatic daily readings.
- netlify/functions/readings.js: server-side fetcher for Catholic Gallery.
- netlify.toml: Netlify configuration.

INSTALL / DEPLOY:
1. Back up your current website project.
2. Copy this index.html into your website root, replacing the old homepage.
3. Copy the netlify folder and netlify.toml into the same project root.
4. Keep your existing css, js, images, videos and other asset folders unchanged.
5. Push the complete project to the Git repository connected to Netlify.
6. Deploy the site on Netlify.
7. Test https://YOUR-DOMAIN/.netlify/functions/readings . It should return JSON.
8. Open your homepage and check the “இன்றைய இறைவார்த்தை” section.

IMPORTANT:
- Requires Netlify Functions. Opening index.html directly or hosting on a static-only service will not run the automatic fetch.
- Readings are requested when a visitor opens the homepage. Netlify caches the response for 15 minutes.
- This integration reads the daily reference text from Catholic Gallery. If their page layout changes, the parser may need updating. The full source link remains visible as a fallback.
