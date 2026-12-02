import express from 'express';

const channels = new Set(['direct', 'github', 'tiktok', 'linkedin', 'creator', 'aftvnews', 'friend', 'qa']);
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
    res.type('html').send(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Get AttuneTV</title><link rel="stylesheet" href="/get.css"><main>
    <p class="brand">AttuneTV</p><h1>The show on your TV.<br>The conversation in your hand.</h1>
    <p>Pair your phone, enter your episode and ask about the scene while everyone keeps watching. Real answers use your provider API key and separate billing.</p>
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
