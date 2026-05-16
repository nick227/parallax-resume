/** Replace these IDs with public uploads; current values are open video samples for layout review. */
const YOUTUBE_POOL = [
    'YE7VzlLtp-4',
    'HomAZcKm3Jo',
    'R6MlUcmOul8',
    'WhWc3b3KhnY',
    'TLkA0RELQ1g',
    '41hv2tW5Lc4'
];

function pickThreeRandom(ids) {
    const copy = [...ids];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const t = copy[i];
        copy[i] = copy[j];
        copy[j] = t;
    }
    return copy.slice(0, 3);
}

const [embedA, embedB, embedC] = pickThreeRandom(YOUTUBE_POOL);

export default `
<section class="panel">
  <figure class="media">
    <img src="https://picsum.photos/seed/gallery-wall/720/220" width="720" height="220" alt="" decoding="async" loading="lazy" />
  </figure>
  <header>
    <h2 class="display">Photography, video, and applied composition</h2>
    <p class="lead">Creative practice has included photography, videography, collaborative YouTube production, songwriting, and sketch writing. The same judgment about framing, pacing, contrast, and editorial selection applies directly to software interfaces and product storytelling.</p>
    <p class="muted">The embed grid demonstrates layout treatment for motion content; replace the ID pool at the top of <code>art.js</code> with your public uploads when the channel is ready. Until then, samples rotate on refresh for layout QA only.</p>
  </header>
  <div class="grid media" aria-label="Three featured video embeds">
    <figure class="media">
      <figcaption class="kicker">Video sample A</figcaption>
      <div class="frame">
        <iframe src="https://www.youtube-nocookie.com/embed/${embedA}?rel=0" title="Featured video one" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </figure>
    <figure class="media">
      <figcaption class="kicker">Video sample B</figcaption>
      <div class="frame">
        <iframe src="https://www.youtube-nocookie.com/embed/${embedB}?rel=0" title="Featured video two" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </figure>
    <figure class="media">
      <figcaption class="kicker">Video sample C</figcaption>
      <div class="frame">
        <iframe src="https://www.youtube-nocookie.com/embed/${embedC}?rel=0" title="Featured video three" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </figure>
  </div>
  <p class="muted">The sample grid rotates from the ID list in <code>art.js</code> and can be replaced with public uploads.</p>
  <ul class="blocks">
    <li class="surface">
      <h3>Composition and editing</h3>
      <p>Image composition and color grading inform interface decisions about hierarchy, visual density, cropping, sequencing, and attention management. These concerns apply to editorial layouts, dashboards, and marketing surfaces alike.</p>
      <ul>
        <li>Establishing focal paths so scanning order matches task priority.</li>
        <li>Cropping and aspect decisions that survive responsive reflow.</li>
        <li>Color grading discipline: contrast first, accent second, decoration last.</li>
        <li>Motion restraint so transitions communicate state without adding latency perception.</li>
      </ul>
    </li>
    <li class="surface">
      <h3>Writing and production practice</h3>
      <p>Songwriting and sketch writing reinforce concise editing, narrative structure, rhythm, and audience awareness. Those habits transfer to technical documentation, in-product copy, interface labels, and recorded demos.</p>
      <ul>
        <li>Cutting drafts until each line earns its place on the page or screen.</li>
        <li>Rehearsal and storyboarding before recording to reduce rework in post.</li>
        <li>Consistent terminology across scripts, UI, and support material.</li>
        <li>Feedback cycles with collaborators grounded in specific timestamps and notes.</li>
      </ul>
    </li>
    <li class="surface">
      <h3>Crossover to product engineering</h3>
      <p>Creative practice informs how I review product surfaces: legibility under stress, default paths that respect user time, and assets that remain maintainable when marketing or editorial requests shift.</p>
      <ul>
        <li>Thumbnail and hero imagery treated as performance and accessibility budgets, not only aesthetics.</li>
        <li>Video and audio embeds with captions, poster frames, and lazy loading defaults.</li>
        <li>Brand variation expressed through tokens and layout rules instead of one-off CSS.</li>
        <li>Handoff artifacts that engineers can implement without guessing intent.</li>
      </ul>
    </li>
  </ul>
</section>`;
