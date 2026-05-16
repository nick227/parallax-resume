import { getCompanyLogo } from '../company-logos.js';

export default `
<section class="panel">
  <header>
    <h2 class="display">Planning and delivery</h2>
  </header>
  <ul class="blocks">
    <li class="surface">
      <h3><span class="logo">${getCompanyLogo('Digital Harbor')}</span> Digital Harbor</h3>
      <p>Team lead. ~80% faster production via shared components. Monthly demos/workshops with product management.</p>
    </li>
    <li class="surface">
      <h3><span class="logo">${getCompanyLogo('Cisco')}</span> Cisco</h3>
      <p>Roadmap tradeoffs, architecture demos, API specs. Scrum with product and stakeholders.</p>
    </li>
    <li class="surface">
      <h3>Nexstar and Multiview</h3>
      <p>60+ station CMS migration; 1M+ users. Wireframes to B2B launch with sales, design, and executives.</p>
    </li>
  </ul>
</section>`;
