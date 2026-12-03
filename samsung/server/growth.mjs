import express from 'express';

const channels = new Set(['direct', 'github', 'tiktok', 'linkedin', 'creator', 'aftvnews', 'friend', 'shorts', 'betabound', 'peerlist', 'qa']);
export const channelOf = value => channels.has(value) ? value : 'direct';
const kit = 'https://github.com/thellis954/attunetv/releases/latest/download/AttuneTV-Setup.zip';
const report = 'https://github.com/thellis954/attunetv/issues/new?template=setup-feedback.md';
export async function count(store, source, event) {
  const day = new Date().toISOString().slice(0, 10);
  await store.run('INSERT INTO attune_growth(day,source,event,n) VALUES(?,?,?,1) ON CONFLICT(day,source,event) DO UPDATE SET n=attune_growth.n+1', day, channelOf(source), event);
}

export function addDownloadRoutes(app, store, origin) {
  app.get(['/get', '/get/:channel'], (req, res) => {
    const source = channelOf(req.params.channel);
    res.set('Content-Security-Policy', "default-src 'self'; form-action 'self' https://github.com https://release-assets.githubusercontent.com; frame-ancestors 'none'; base-uri 'none'");
    res.type('html').send(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Get AttuneTV</title>
    <meta property="og:type" content="website"><meta property="og:title" content="AttuneTV — An ad-free home screen for your Fire TV">
    <meta property="og:description" content="Pin your favorite apps over a daily photograph. Pair your phone when a question comes up during a show.">
    <meta property="og:image" content="https://raw.githubusercontent.com/thellis954/attunetv/main/docs/demo/fire-tv-home-cover.jpg">
    <meta property="og:image:width" content="1280"><meta property="og:image:height" content="640">
    <meta property="og:image:alt" content="AttuneTV’s ad-free Home on an Insignia Fire TV, with a cityscape and a dock of favorite apps.">
    <meta name="twitter:card" content="summary_large_image"><link rel="stylesheet" href="/get.css"><main>
    <p class="brand">AttuneTV</p><h1>An ad-free home screen<br>for your Fire TV.</h1>
    <p>Pin your favorite apps over a daily photograph and add the weather or your calendar. Home works without AI. To ask about a show, pair your phone and enter your episode. Answers use your own provider API key with separate billing.</p>
    ${source === 'betabound' ? '<p><strong>Join the free Fire TV Home beta test.</strong> On an Android-based Fire TV, install the kit below and pin one app. Use “Share a setup result” below to tell us your TV model and the last step you reached. The launcher test requires no AI account.</p>' : ''}
    <form method="post"><button formaction="/get/${source}/kit">Download the TV setup kit</button><button class="secondary" formaction="/get/${source}/preview">Try with a computer and phone</button></form>
    <p>On your phone now? Open this page on your computer to install or scan the pairing code. The kit includes the Fire TV APK and the Samsung package. Samsung requires signing for your TV.</p>
    <p><a href="https://github.com/thellis954/attunetv/blob/main/docs/setup.md">Choose your TV and see the steps</a> · <a href="https://raw.githubusercontent.com/thellis954/attunetv/main/docs/demo/companion-tour.mp4">Watch the 15-second tour</a></p>
    <aside><h2>Trying it out?</h2><p>Our counters record the channel, setup clicks and companion milestones. You can optionally tell us how setup went on GitHub. Your feedback and GitHub name will be public.</p>
    <a href="${report}&amp;body=${encodeURIComponent('Found AttuneTV via: '+source+'\nDevice and browser: \nLast step reached (downloaded / installed / paired / useful answer / used again): \nWhat worked or got in the way? Omit keys, QR codes and conversations.')}">Share a setup result</a>
    <p>Know someone who asks questions during movies? Share this address with them:<br><a href="/get/friend">attunetv-samsung.vercel.app/get/friend</a></p></aside></main></html>`);
  });
  app.post('/get/:channel/:action', express.urlencoded({extended:false, limit:'1kb'}), async (req, res) => {
    if (req.headers.origin !== origin) return res.sendStatus(403);
    const source = channelOf(req.params.channel), action = req.params.action;
    if (!['kit', 'preview'].includes(action)) return res.sendStatus(404);
    // Measurement is best effort. A failed counter must never strand a download.
    try { await count(store, source, action === 'kit' ? 'kit_click' : 'preview_click'); } catch {}
    if (action === 'preview') res.cookie('attune_source', source, {httpOnly:true, sameSite:'strict', secure:origin.startsWith('https:'), path:'/api/tv', maxAge:600000});
    res.redirect(303, action === 'kit' ? kit : '/tv');
  });
}

export const phoneFooter = `<footer class="conversation"><button id="share-project" type="button">Share AttuneTV with a friend</button>
<p id="share-result" aria-live="polite"></p>
<details><summary>Join the private tester list</summary>
<form id="tester-checkin"><label for="tester-name">Tester nickname</label><input id="tester-name" maxlength="32" minlength="2" pattern="[A-Za-z0-9_-]{2,32}" autocomplete="off" required>
<label><input type="checkbox" id="tester-consent" required> Share my nickname, join date, future completed answer count and last answer date privately with the maker.</label>
<p>You can use an alias. This report excludes your questions, viewing history and account details. Joining is optional. Remove your entry here at any time.</p>
<button>Save my tester entry</button><button id="remove-tester" type="button">Remove my entry</button><p id="tester-result" aria-live="polite"></p></form></details>
<script src="/phone-feedback.js" defer></script></footer>`;
