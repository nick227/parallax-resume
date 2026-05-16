export default `
<section class="panel">
  <figure class="media">
    <img src="https://picsum.photos/seed/systems-scale/720/280" width="720" height="280" alt="" decoding="async" loading="lazy" />
  </figure>
  <header>
    <h2 class="display">System design</h2>
    <p class="lead">Protect the environment. Keep it maintainable. Make it fast.</p>
    <p class="muted">Good systems are clear enough to change and boring enough to trust.</p>
  </header>
  <ul class="blocks">
    <li class="surface">
      <h3>OpenAPI first</h3>
      <p>OpenAPI is the single source of truth for the full stack.</p>
      <ul>
        <li>Routes, models, clients, docs, and tests come from one contract.</li>
        <li>Front end and back end change together instead of drifting apart.</li>
      </ul>
    </li>
    <li class="surface">
      <h3>Fresh data beats clever caching</h3>
      <p>The secret to database speed is a single read of fresh data.</p>
      <ul>
        <li>Shape queries around the screen or action that needs them.</li>
        <li>Avoid stale state, duplicate reads, and hidden request waterfalls.</li>
      </ul>
    </li>
    <li class="surface">
      <h3>Protect production first</h3>
      <p>My first priority is protecting the environment.</p>
      <ul>
        <li>Clear deploy paths, rollback plans, logs, and ownership.</li>
        <li>No feature is worth making the system harder to operate.</li>
      </ul>
    </li>
    <li class="surface">
      <h3>Maintainability creates speed</h3>
      <p>Readable contracts, small surfaces, and simple flows make teams faster.</p>
      <ul>
        <li>Keep naming, errors, and data shapes boring and consistent.</li>
        <li>Optimize for the next person who has to change it.</li>
      </ul>
    </li>
  </ul>
</section>`;
