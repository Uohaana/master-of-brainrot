const memePhrases = [
  '"Rizz check complete. The group chat has approved the fit."',
  '"No cap, this is giving main character with a side quest."',
  '"POV: you opened one short video and lost an entire afternoon."',
  '"The aura points are fluctuating, but the confidence is stable."',
  '"Let them cook. Actually, maybe check the smoke alarm."',
  '"Chat, is this real or did the algorithm invent it?"',
  '"This fit is so clean the comments section got quiet."',
  '"Touch grass pending. One more scroll first."',
  '"Canon event detected. Do not interfere."',
  '"NPC energy outside, final boss energy in the group chat."',
  '"Skibidi levels are concerning. Vibes remain immaculate."',
  '"Ohio called. It wants its plot twist back."',
  '"Mewing streak: private. Aura: public."',
  '"Brainrot, but make it weirdly strategic."',
  '"The algorithm knows too much and the snacks know too little."',
  '"We got a little silly. Then the comments made it lore."',
  '"SON MODE: quiet, expensive, and impossible to ignore."',
  '"SIGMA BOI energy. No explanation. Just aura."',
  '"67 energy. Low context. High confidence."',
  '"DAB DETECTED. The room is now officially underperforming."',
  '"This is the exact vibe: no panic, no apology, all aura."',
  '"The stare says business. The face says legend."',
  '"Sigma energy. Son energy. Chaos energy. All of it."',
  '"This website is not subtle. It is iconic."',
  '"No context needed. The confidence does all the talking."',
  '"67 and still somehow the most composed person in the room."',
  '"Main character with the walk of a sigma and the grin of a son."',
  '"Too calm. Too confident. Too unbothered."',
  '"The room is quiet, but the aura is screaming."',
  '"We are not dramatic. We are just highly effective."',
  '"Every plan starts as a joke and ends as a legend."',
  '"The confidence is unverified, but the vibes are immaculate."',
  '"He walked in like a meme and left like a myth."',
  '"This is not chaos. This is strategy with a louder soundtrack."',
  '"Low context, high standards, maximum aura."',
  '"The internet called. It wants the mood back."',
  '"The face says calm. The energy says impossible."'
];

const memeGalleryData = [
  { tag: 'SON', label: 'SON MODE', image: 'https://i.imgflip.com/30b1gx.jpg' },
  { tag: 'SIGMA', label: 'SIGMA BOI', image: 'https://i.kym-cdn.com/entries/icons/original/000/026/152/gigachad.jpg' },
  { tag: '67', label: '67 ENERGY', image: 'https://i.imgflip.com/1bij.jpg' },
  { tag: 'DAB', label: 'DAB DETECTED', image: 'https://i.kym-cdn.com/entries/icons/original/000/018/012/this_is_fine.jpg' },
  { tag: 'SON', label: 'NO CONTEXT', image: 'https://i.imgflip.com/2z5a4v.jpg' },
  { tag: 'SIGMA', label: 'AURA ONLY', image: 'https://i.kym-cdn.com/entries/icons/original/000/022/940/cover4.jpg' },
  { tag: '67', label: 'CALM AF', image: 'https://i.kym-cdn.com/entries/icons/original/000/016/546/tumblr_nxpf86At6d1tcn90ko1_500.jpg' },
  { tag: 'DAB', label: 'SWAG RAID', image: 'https://i.kym-cdn.com/entries/icons/original/000/022/017/thumb.png' },
  { tag: 'SON', label: 'EYE CONTACT ONLY', image: 'https://i.kym-cdn.com/entries/icons/original/000/027/475/Screen_Shot_2018-10-25_at_11.02.15_AM.png' },
  { tag: 'SIGMA', label: 'DEADPAN LEGEND', image: 'https://i.imgflip.com/1swyga.jpg' },
  { tag: '67', label: 'LOW CONTEXT', image: 'https://i.kym-cdn.com/entries/icons/original/000/013/564/doge.jpg' },
  { tag: 'DAB', label: 'WALK OF SHAME', image: 'https://i.imgflip.com/4/43hc6.jpg' },
  { tag: 'SON', label: 'UNBOTHERED MODE', image: 'https://i.imgflip.com/4/1yrb4m.jpg' },
  { tag: 'SIGMA', label: 'WEIRDLY ICONIC', image: 'https://i.imgflip.com/4/4ydnpt.jpg' },
  { tag: '67', label: 'SMOOTH BRAIN', image: 'https://i.kym-cdn.com/entries/icons/original/000/030/710/dd0.png' },
  { tag: 'DAB', label: 'NO APOLOGY', image: 'https://i.imgflip.com/4/2y6itk.jpg' },
  { tag: 'SON', label: 'ACT LIKE YOU KNOW', image: 'https://i.imgflip.com/4/25w3gc.jpg' },
  { tag: 'SIGMA', label: 'NO ONE ASKED', image: 'https://i.kym-cdn.com/entries/icons/original/000/026/489/thinking.jpg' },
  { tag: '67', label: 'CHILL MODE', image: 'https://i.imgflip.com/4/2lq6p2.jpg' },
  { tag: 'DAB', label: 'PITCH CONFIDENCE', image: 'https://i.kym-cdn.com/entries/icons/original/000/000/091/TrollFace.jpg' },
  { tag: 'SON', label: 'BRO THINKS', image: 'https://i.imgflip.com/4/2xcfqx.jpg' },
  { tag: 'SIGMA', label: 'JUST AURA', image: 'https://i.kym-cdn.com/entries/icons/original/000/025/090/tumblr_inline_p22adoj5O81qzamak_500.jpg' },
  { tag: '67', label: 'INNER PEACE', image: 'https://i.imgflip.com/4/1ag5gf.jpg' },
  { tag: 'DAB', label: 'I SAID IT', image: 'https://i.imgflip.com/4/1s4c5l.jpg' },
  { tag: 'SON', label: 'THE FACE', image: 'https://i.kym-cdn.com/entries/icons/original/000/024/965/well.jpg' },
  { tag: 'SIGMA', label: 'CALM BUT DANGEROUS', image: 'https://i.imgflip.com/4/2scrgp.jpg' },
  { tag: '67', label: 'VERY SMOOTH', image: 'https://i.kym-cdn.com/entries/icons/original/000/017/981/The_Real_Kermit.jpg' },
  { tag: 'DAB', label: 'WEIRD VIBES', image: 'https://i.imgflip.com/4/2nk5z0.jpg' },
  { tag: 'SON', label: 'DEADPAN MAGIC', image: 'https://i.kym-cdn.com/entries/icons/original/000/025/669/d8g.jpg' },
  { tag: 'SIGMA', label: 'BRAIN OFF', image: 'https://i.imgflip.com/4/14wqa4.jpg' },
  { tag: '67', label: 'NOT TODAY', image: 'https://i.kym-cdn.com/entries/icons/original/000/001/007/lolwut.jpg' },
  { tag: 'DAB', label: 'MAXIMUM ENERGY', image: 'https://i.imgflip.com/4/2f4ypb.jpg' },
  { tag: 'SON', label: 'LOW CONTEXT LEGEND', image: 'https://i.kym-cdn.com/entries/icons/original/000/023/987/overcome.jpg' },
  { tag: 'SIGMA', label: 'THE PLAN', image: 'https://i.imgflip.com/4/34yt33.jpg' },
  { tag: '67', label: 'NO IDEA, STILL COOL', image: 'https://i.kym-cdn.com/entries/icons/original/000/015/976/plutchik-wheel.jpg' },
  { tag: 'DAB', label: 'ZERO PANIC', image: 'https://i.imgflip.com/4/3b1jlz.jpg' },
  { tag: 'SON', label: 'I KNOW EXACTLY', image: 'https://i.kym-cdn.com/entries/icons/original/000/017/203/ScreenShot2012-06-08at9.52.10PM.png' },
  { tag: 'SIGMA', label: 'THE WALK', image: 'https://i.imgflip.com/4/2owbvl.jpg' },
  { tag: '67', label: 'NO CONTEXT GLOW', image: 'https://i.kym-cdn.com/entries/icons/original/000/027/989/Screen_Shot_2019-01-04_at_3.18.05_PM.jpg' },
  { tag: 'DAB', label: 'TOTAL CONTROL', image: 'https://i.imgflip.com/4/2qmr9g.jpg' },
  { tag: 'SON', label: 'THE LEGEND STARE', image: 'https://i.kym-cdn.com/entries/icons/original/000/025/817/Screen_Shot_2018-03-30_at_11.34.27_AM.png' },
  { tag: 'SIGMA', label: 'AURA ENGINE', image: 'https://i.imgflip.com/4/2wkt4w.jpg' },
  { tag: '67', label: 'BLUNT BUT PERFECT', image: 'https://i.kym-cdn.com/entries/icons/original/000/009/566/koolaidman.png' },
  { tag: 'DAB', label: 'RELAXED CONTROL', image: 'https://i.imgflip.com/4/2jrjlw.jpg' },
  { tag: 'SON', label: 'NO PANIC, JUST VIBES', image: 'https://i.kym-cdn.com/entries/icons/original/000/019/735/why-can-t-i-hold-all-these-limes-motivational-poster-1.jpg' },
  { tag: 'SIGMA', label: 'STRATEGY MODE', image: 'https://i.imgflip.com/4/3smdmh.jpg' },
  { tag: '67', label: 'NOD AND MOVE', image: 'https://i.kym-cdn.com/entries/icons/original/000/000/157/nes.jpg' },
  { tag: 'DAB', label: 'THE CHOSEN LOOK', image: 'https://i.imgflip.com/4/28dzyp.jpg' },
  { tag: 'SON', label: 'UNBOTHERED BEAST', image: 'https://i.kym-cdn.com/entries/icons/original/000/012/073/7nTnr.jpg' },
  { tag: 'SIGMA', label: 'FINAL FORM', image: 'https://i.imgflip.com/4/3p9lw8.jpg' },
  { tag: '67', label: 'THE SILENT WIN', image: 'https://i.kym-cdn.com/entries/icons/original/000/013/111/xkcd-fuck-grapefruit.jpg' },
  { tag: 'DAB', label: 'VIBE CHECK PASSED', image: 'https://i.imgflip.com/4/1wz4hs.jpg' },
  { tag: 'SON', label: 'THE ROOM GOES QUIET', image: 'https://i.kym-cdn.com/entries/icons/original/000/027/924/claiming.jpg' },
  { tag: 'SIGMA', label: 'ONLY AURA', image: 'https://i.imgflip.com/4/2d40ym.jpg' },
  { tag: '67', label: 'WHO ASKED', image: 'https://i.kym-cdn.com/entries/icons/original/000/015/725/DLtzM1VCAAA3qIQ.jpg' },
  { tag: 'DAB', label: 'DRAMA FREE', image: 'https://i.imgflip.com/4/2w9fwp.jpg' },
  { tag: 'SON', label: 'JUST NOD', image: 'https://i.kym-cdn.com/entries/icons/original/000/019/484/n6eupc.jpg' },
  { tag: 'SIGMA', label: 'COLD BRAIN', image: 'https://i.imgflip.com/4/2phds1.jpg' },
  { tag: '67', label: 'LOW CONTEXT, HIGH IMPACT', image: 'https://i.kym-cdn.com/entries/icons/original/000/024/580/moarkewl.jpg' },
  { tag: 'DAB', label: 'AURA LIKE A TICKER', image: 'https://i.imgflip.com/4/2nhdpc.jpg' },
  { tag: 'SON', label: "I DIDN'T EVEN TRY", image: 'https://i.kym-cdn.com/entries/icons/original/000/001/582/picard-facepalm.jpg' },
  { tag: 'SIGMA', label: 'SILENT POWER', image: 'https://i.imgflip.com/4/39xplt.jpg' },
  { tag: '67', label: 'LITTLE BIT OF CHAOS', image: 'https://i.kym-cdn.com/entries/icons/original/000/000/745/nfNeT.jpg' },
  { tag: 'DAB', label: 'CONTROLLED CHAOS', image: 'https://i.imgflip.com/4/5a8p5g.jpg' },
  { tag: 'SON', label: 'THE FACE OF A WIN', image: 'https://i.kym-cdn.com/entries/icons/original/000/010/390/ohyou.jpg' },
  { tag: 'SIGMA', label: "DON'T PANIC", image: 'https://i.imgflip.com/4/2w8l54.jpg' },
  { tag: '67', label: 'ALMOST CALM', image: 'https://i.kym-cdn.com/entries/icons/original/000/016/212/manning.jpg' },
  { tag: 'DAB', label: 'UNFLAPPABLE', image: 'https://i.imgflip.com/4/47m0fh.jpg' },
  { tag: 'SON', label: 'I SAW THE PLAN', image: 'https://i.kym-cdn.com/entries/icons/original/000/000/080/sadafrog.jpg' },
  { tag: 'SIGMA', label: 'MONEY LOOK', image: 'https://i.imgflip.com/4/2qb1hb.jpg' },
  { tag: '67', label: 'THE QUIET VICTORY', image: 'https://i.kym-cdn.com/entries/icons/original/000/001/593/whoops.jpg' },
  { tag: 'DAB', label: 'THAT ONE LOOK', image: 'https://i.kym-cdn.com/entries/icons/original/000/023/034/cover5.jpg' }
,
  { tag: 'GEN Z', label: 'NO CAP, ALL VIBES', image: 'https://api.memegen.link/images/drake/no_cap/actually_no_cap.png' },
  { tag: 'GEN Z', label: 'RIZZ CHECK', image: 'https://api.memegen.link/images/drake/rizz/no_cap.png' },
  { tag: 'GEN Z', label: 'LET HIM COOK', image: 'https://api.memegen.link/images/this-is-fine/let_him_cook/it_is_fine.png' },
  { tag: 'GEN Z', label: 'MAIN CHARACTER ARC', image: 'https://api.memegen.link/images/success/side_quest/complete.png' },
  { tag: 'GEN Z', label: 'POV: YOU OPENED TIKTOK', image: 'https://api.memegen.link/images/distracted-boyfriend/one_video/the_entire_evening.png' },
  { tag: 'GEN Z', label: 'ITS GIVING', image: 'https://api.memegen.link/images/change-my-mind/its_giving/actually.png' },
  { tag: 'GEN Z', label: 'TOUCH GRASS LATER', image: 'https://api.memegen.link/images/wonka/one_more_scroll/then_grass.png' },
  { tag: 'GEN Z', label: 'CANON EVENT', image: 'https://api.memegen.link/images/sad-frog/canon_event/do_not_interfere.png' },
  { tag: 'GEN Z', label: 'GROUP CHAT APPROVED', image: 'https://api.memegen.link/images/buzz/make_a_decision/ask_the_group_chat.png' },
  { tag: 'GEN Z', label: 'THE FIT IS CLEAN', image: 'https://api.memegen.link/images/success/fit_check/passed.png' },
  { tag: 'GEN Z', label: 'ALGORITHM VICTIM', image: 'https://api.memegen.link/images/uno/one_more_video/three_hours_later.png' },
  { tag: 'GEN Z', label: 'SIDE QUEST ENERGY', image: 'https://api.memegen.link/images/epic-handshake/main_quest/side_quest.png' },
  { tag: 'GEN ALPHA', label: 'SKIBIDI DETECTED', image: 'https://api.memegen.link/images/drake/skibidi/actually_skibidi.png' },
  { tag: 'GEN ALPHA', label: 'OHIO FINAL BOSS', image: 'https://api.memegen.link/images/epic-handshake/ohio/plot_twist.png' },
  { tag: 'GEN ALPHA', label: 'MOGGING THE TIMELINE', image: 'https://api.memegen.link/images/rollsafe/mogging/with_strategy.png' },
  { tag: 'GEN ALPHA', label: 'MEWING STREAK', image: 'https://api.memegen.link/images/expanding-brain/mewing/still_mewing.png' },
  { tag: 'GEN ALPHA', label: 'AURA FARM', image: 'https://api.memegen.link/images/success/aura_farm/harvest_complete.png' },
  { tag: 'GEN ALPHA', label: 'SIGMA LORE DROP', image: 'https://api.memegen.link/images/waiting/one_lore_drop/entire_fandom.png' },
  { tag: 'GEN ALPHA', label: 'NPC TO MAIN CHARACTER', image: 'https://api.memegen.link/images/upgrade/npc_mode/main_character_mode.png' },
  { tag: 'GEN ALPHA', label: 'BRAINROT SPEEDRUN', image: 'https://api.memegen.link/images/fast-turtle/learned_one_word/used_it_everywhere.png' },
  { tag: 'GEN ALPHA', label: 'CHAT, IS THIS REAL?', image: 'https://api.memegen.link/images/confused/this_is_real/asking_chat.png' },
  { tag: 'GEN ALPHA', label: 'LOW TAPER FADE ENERGY', image: 'https://api.memegen.link/images/stonks/low_taper_fade/stonks.png' },
  { tag: 'GEN ALPHA', label: 'NOOB TO LOREMASTER', image: 'https://api.memegen.link/images/grad/started_as_a_noob/ended_as_lore.png' },
  { tag: 'GEN ALPHA', label: 'THE COMMENT SECTION WON', image: 'https://api.memegen.link/images/awkward/posted_once/comments_took_over.png' },
  { tag: 'GEN ALPHA', label: 'EMOTIONAL DAMAGE, BUT FUNNY', image: 'https://api.memegen.link/images/always-has-been/always_has_been/brainrot.png' },
  { tag: 'BRAINROT', label: 'LORE ACCURATE', image: 'https://api.memegen.link/images/rollsafe/lore_accurate/no_context_needed.png' },
  { tag: 'BRAINROT', label: 'ONE MORE SCROLL', image: 'https://api.memegen.link/images/wonka/one_more_scroll/then_sleep.png' },
  { tag: 'BRAINROT', label: 'THE ALGORITHM WON', image: 'https://api.memegen.link/images/epic-handshake/me_and_the_algorithm/locked_in.png' },
  { tag: 'BRAINROT', label: 'COMMENT SECTION LORE', image: 'https://api.memegen.link/images/spongebob/one_comment/entire_backstory.png' },
  { tag: 'BRAINROT', label: 'YAPPING CHAMPION', image: 'https://api.memegen.link/images/tenguy/started_talking/never_stopped.png' },
  { tag: 'BRAINROT', label: 'NO THOUGHTS, JUST SOUND', image: 'https://api.memegen.link/images/empty/brain_empty/vibes_full.png' },
  { tag: 'BRAINROT', label: 'ABSOLUTE CINEMA', image: 'https://api.memegen.link/images/leo/this_is/absolute_cinema.png' },
  { tag: 'BRAINROT', label: 'THE GROUP CHAT ARCHIVE', image: 'https://api.memegen.link/images/boardroom/one_message/forty_replies.png' },
  { tag: 'BRAINROT', label: 'UNSERIOUS BUT CORRECT', image: 'https://api.memegen.link/images/change-my-mind/unserious/correct.png' },
  { tag: 'BRAINROT', label: 'VIBE CHECK: PASSED', image: 'https://api.memegen.link/images/success/vibe_check/passed.png' },
  { tag: 'BRAINROT', label: 'THE SILLY SEASON', image: 'https://api.memegen.link/images/party/parliament/is_silly.png' },
  { tag: 'BRAINROT', label: 'DEEP FRIED OPINION', image: 'https://api.memegen.link/images/chef/this_opinion/is_deep_fried.png' },
  { tag: 'BRAINROT', label: 'CERTIFIED YAP SESSION', image: 'https://api.memegen.link/images/drake/brief_explanation/two_hour_yap_session.png' },
];

const memePhrase = document.getElementById('meme-phrase');
const shuffleButton = document.getElementById('shuffle-meme');
const filterButtons = [...document.querySelectorAll('[data-filter]')];
const filterStatus = document.querySelector('[data-filter-status]');

function updateMeme() {
  if (!memePhrase) return;
  const current = memePhrase.textContent;
  let nextPhrase = current;
  while (nextPhrase === current && memePhrases.length > 1) {
    nextPhrase = memePhrases[Math.floor(Math.random() * memePhrases.length)];
  }
  memePhrase.textContent = nextPhrase;
}

function renderGallery(filter = 'all') {
  const targets = [
    document.getElementById('meme-gallery'),
    document.getElementById('meme-vault')
  ].filter(Boolean);
  const entries = filter === 'all'
    ? memeGalleryData
    : memeGalleryData.filter((entry) => entry.tag === filter);

  targets.forEach((container) => {
    container.innerHTML = entries.map((entry) => `
      <article class="gallery-tile" data-category="${entry.tag}">
        <span class="tile-tag">${entry.tag}</span>
        <a class="tile-image-link" href="${entry.image}" target="_blank" rel="noreferrer" aria-label="Open ${entry.label} image">
          <img src="${entry.image}" alt="${entry.label}" loading="lazy" decoding="async" />
        </a>
        <strong>LOL</strong>
        <h3>${entry.label}</h3>
        <p>That moment when the strategy is weird, the timing is perfect, and the internet is absolutely not ready.</p>
      </article>
    `).join('');

    container.querySelectorAll('img').forEach((image) => {
      image.addEventListener('error', () => {
        image.src = 'images.png';
        image.alt = 'Local reaction image fallback';
      }, { once: true });
    });
  });

  if (filterStatus) {
    filterStatus.textContent = filter === 'all'
      ? `Showing all ${memeGalleryData.length} reactions.`
      : `Showing ${entries.length} ${filter} reactions.`;
  }
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    renderGallery(filter);
  });
});

shuffleButton?.addEventListener('click', updateMeme);
updateMeme();
renderGallery();
