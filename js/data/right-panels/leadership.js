import { getCompanyLogo } from '../company-logos.js';

export default `
<section class="panel">
  <header>
    <h2 class="display">Team leadership</h2>
    <p class="lead">Delivery ownership, hiring, and coordination across local and distributed teams.</p>
  </header>
  <ul class="grid blocks leadership" aria-label="Team leadership experience">
    <li class="surface wide">
      <div class="row">
        <span class="display"><span class="logo">${getCompanyLogo('Digital Harbor')}</span> Digital Harbor</span>
      </div>
      <p class="role">Team Lead, Software Engineering. Three teams; two company initiatives.</p>
      <ul>
        <li>Led three engineering teams and kicked off two company-wide initiatives.</li>
        <li>Owned roadmap, planning, and release cadence across forms, AI, and platform work.</li>
        <li>Ran monthly demos and workshops with product so feedback landed before release.</li>
        <li>Drove ~80% faster production through shared UI and service patterns teams reused.</li>
        <li>Set cross-team standards for APIs, code review, and delivery so work merged predictably.</li>
        <li>Rolled out an agent-to-API platform across 100+ internal services without blocking feature squads.</li>
      </ul>
    </li>
    <li class="surface wide">
      <div class="row">
        <span class="display"><span class="logo">${getCompanyLogo('Cisco')}</span> Cisco</span>
      </div>
      <p class="role">Senior Software Engineer. Local hiring; two offshore engineering teams.</p>
      <ul>
        <li>Hired locally and ran interview loops for engineering candidates.</li>
        <li>Led two offshore teams alongside the local squad on alerting and ticketing.</li>
        <li>Aligned local and offshore on shared release, review, and API practices.</li>
        <li>Ran scrum with product and stakeholders—roadmap tradeoffs and architecture demos.</li>
        <li>Kept high-volume event pipeline delivery on cadence across distributed squads.</li>
        <li>Coordinated Angular UI libraries adopted company-wide across many consuming teams.</li>
      </ul>
    </li>
    <li class="surface wide">
      <h3 class="display">Beliefs and practices</h3>
      <ul>
        <li>Scrum for blockers and next steps—not extra ceremony.</li>
        <li>Flag unclear requirements, dependencies, and scope early.</li>
        <li>Break down tickets, review designs, and unblock when work stalls.</li>
        <li>Status tied to what shipped, what changed, and open decisions.</li>
        <li>Protect team focus when outside pressure starts to scatter priorities.</li>
        <li>Stay in the code when specs get ambiguous—not just status meetings.</li>
      </ul>
    </li>
  </ul>
</section>`;
