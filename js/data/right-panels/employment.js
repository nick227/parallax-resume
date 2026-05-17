import { getCompanyLogo } from '../company-logos.js';

export default `
<section class="panel">
  <header>
    <h2 class="display">Professional experience</h2>
    <p class="lead">Mostly SaaS, enterprise ops, and media—building product and leading teams along the way.</p>
  </header>
  <ul class="grid blocks employment" aria-label="Nick's employment history">
    <li class="surface wide">
      <div class="row">
        <span class="display"><span class="logo">${getCompanyLogo('Digital Harbor')}</span> Digital Harbor</span>
        <span class="meta">Sep 2020 – Mar 2025</span>
      </div>
      <p class="role">Team Lead, Software Engineering</p>
      <ul>
        <li>Led three teams and kicked off two company initiatives.</li>
        <li>Shipped forms, a page builder, and AI features customers used daily.</li>
        <li>Built an internal agent platform across 100+ services.</li>
        <li>Added code review automation, image pipelines, and workflow tools.</li>
      </ul>
    </li>
    <li class="surface wide">
      <div class="row">
        <span class="display"><span class="logo">${getCompanyLogo('Cisco')}</span> Cisco</span>
        <span class="meta">Dec 2012 – Mar 2020</span>
      </div>
      <p class="role">Senior Software Engineer</p>
      <ul>
        <li>Ran alerting and ticketing at scale—pipelines, search/graph, and APIs.</li>
        <li>Angular libraries adopted well beyond my own squad.</li>
        <li>Hired locally and led two offshore teams on one release cadence.</li>
      </ul>
    </li>
    <li class="surface">
      <div class="row">
        <span class="display"><span class="logo">${getCompanyLogo('Nexstar')}</span> Nexstar</span>
        <span class="meta">Broadcast digital</span>
      </div>
      <p class="role">Software Engineer</p>
      <ul>
        <li>TV station sites on a shared CMS.</li>
        <li>Migrated 60+ stations without breaking ad or traffic peaks.</li>
        <li>Tuned for 1M+ daily users during national news spikes.</li>
      </ul>
    </li>
    <li class="surface">
      <div class="row">
        <span class="display"><span class="logo">${getCompanyLogo('Impremedia')}</span> Impremedia</span>
        <span class="meta">National publishing</span>
      </div>
      <p class="role">Software Engineer</p>
      <ul>
        <li>National papers and magazines on one platform.</li>
        <li>Syndication, multi-brand sites, and print-driven newsroom deadlines.</li>
      </ul>
    </li>
    <li class="surface">
      <div class="row">
        <span class="display"><span class="logo">${getCompanyLogo('Multiview')}</span> Multiview</span>
        <span class="meta">B2B + video</span>
      </div>
      <p class="role">Software Engineer</p>
      <ul>
        <li>B2B web and video from wireframe through launch.</li>
        <li>Day-to-day with sales, design, and executive stakeholders.</li>
      </ul>
    </li>
  </ul>
</section>`;
