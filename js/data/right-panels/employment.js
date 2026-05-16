import { getCompanyLogo } from '../company-logos.js';

export default `
<section class="panel">
  <header>
    <h2 class="display">Professional experience</h2>
    <p class="lead">Principal-level scope across product engineering, platform work, and team leadership: shipping customer-facing software, hardening integrations, and coordinating distributed teams in telecom, media, and SaaS-style product companies.</p>
    <p class="muted">Each role below lists a clear title line, dates where fixed, and recruiter-friendly keywords (stack, scale, and leadership) so you can map this history to your reqs quickly.</p>
  </header>
  <ol class="timeline" aria-label="Nick's employment history">
    <li data-accent="violet">
      <span class="dot" aria-hidden="true"></span>
      <div class="surface">
        <div class="row">
          <span class="display"><span class="logo">${getCompanyLogo('Digital Harbor')}</span> Digital Harbor</span>
          <span class="meta">Sep 2020 – Mar 2025</span>
        </div>
        <p class="lead"><strong>Team Lead, Software Engineering.</strong> Led three engineering teams; started two company initiatives. Owned delivery for forms and WYSIWYG publishing, AI product surfaces, an agent-to-API platform used across 100+ internal services, GitLab-based AI code review automation, and cross-cutting platform integration.</p>
        <p class="muted">Keywords: team lead, initiative owner, TypeScript/Node services, AI/LLM product features, API design, CI/CD collaboration, customer-facing SaaS.</p>
      </div>
    </li>
    <li data-accent="teal">
      <span class="dot" aria-hidden="true"></span>
      <div class="surface">
        <div class="row">
          <span class="display"><span class="logo">${getCompanyLogo('Cisco')}</span> Cisco</span>
          <span class="meta">Dec 2012 – Mar 2020</span>
        </div>
        <p class="lead"><strong>Senior Software Engineer.</strong> Delivered enterprise alerting and ticketing platforms at scale: Splunk deployment and operations work, high-volume event pipelines, Elasticsearch and Neo4j-backed search and graph services, and TypeScript/Node APIs. Shipped Angular UI libraries adopted broadly inside the company. Hired locally and ran two offshore engineering teams with shared release and review practices.</p>
        <p class="muted">Keywords: senior engineer, Splunk, Elasticsearch, Neo4j, Angular, TypeScript, Node.js, distributed teams, hiring manager, enterprise operations.</p>
      </div>
    </li>
    <li data-accent="orange">
      <span class="dot" aria-hidden="true"></span>
      <div class="surface">
        <div class="row">
          <span class="display"><span class="logo">${getCompanyLogo('Nexstar')}</span> Nexstar</span>
          <span class="meta">Broadcast digital (prior role)</span>
        </div>
        <p class="lead"><strong>Software Engineer, digital platforms.</strong> Built and supported television digital products on a shared multi-tenant CMS: legacy content ingestion, large-scale migration execution across 60+ station sites, ad-related surfaces tied to revenue, and performance work for national traffic peaks (1M+ daily users in aggregate).</p>
        <p class="muted">Keywords: CMS, media, high traffic, migration, multi-site rollout, advertising integrations, broadcast partner coordination.</p>
      </div>
    </li>
    <li data-accent="stone">
      <span class="dot" aria-hidden="true"></span>
      <div class="surface">
        <div class="row">
          <span class="display"><span class="logo">${getCompanyLogo('Impremedia')}</span> Impremedia</span>
          <span class="meta">National publishing (prior role)</span>
        </div>
        <p class="lead"><strong>Software Engineer, publishing systems.</strong> Delivered digital pipelines for a portfolio of national newspapers and magazines: syndication, brand-specific presentation, content workflows, and schedules aligned to print-driven newsroom deadlines.</p>
        <p class="muted">Keywords: publishing, editorial workflows, syndication, multi-brand platform, content operations.</p>
      </div>
    </li>
    <li data-accent="sky">
      <span class="dot" aria-hidden="true"></span>
      <div class="surface">
        <div class="row">
          <span class="display"><span class="logo">${getCompanyLogo('Multiview')}</span> Multiview</span>
          <span class="meta">B2B + video (prior role)</span>
        </div>
        <p class="lead"><strong>Software Engineer (embedded / full-stack).</strong> Took B2B web and online video projects from wireframe through launch alongside sales, design, and executive stakeholders; focused on clear scope, production-ready handoffs, and measurable go-live criteria.</p>
        <p class="muted">Keywords: B2B, full-stack delivery, stakeholder collaboration, online video, requirements-to-ship ownership.</p>
      </div>
    </li>
  </ol>
</section>`;
