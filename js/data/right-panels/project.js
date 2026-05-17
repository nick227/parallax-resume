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
      <h3>DH Agent Platform</h3>
      <p>Shared platform for API testing, chat, content generation, design help, and workflow automation. Versioned APIs with auth and quotas, natural language to command schemas, retrieval systems with evaluation, and GitLab review automation.</p>
    </li>
    <li class="surface">
      <h3>DH Image Pipeline</h3>
      <p>Image generation for editor actions and batch jobs. Queues and workers tuned for speed, provider adapters with failover and rate limits, metadata for audit and cost tracking, and page-builder integration for templated content.</p>
    </li>
    <li class="surface">
      <h3>DH Automation Engine</h3>
      <p>n8n and custom services for scheduled jobs, branching workflows, screenplay tooling, and Whisper transcription. Clear retry and dead-letter paths, repeatable inputs for regulated content, storage rules for privacy, and monitoring for failures.</p>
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
