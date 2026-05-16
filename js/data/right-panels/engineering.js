export default `
<section class="panel">
  <figure class="media">
    <img src="https://picsum.photos/seed/openapi-contract/720/280" width="720" height="280" alt="" decoding="async" loading="lazy" />
  </figure>
  <div class="pills" aria-label="Engineering tools and practices">
    <span class="pill">OpenAPI</span>
    <span class="pill">Git</span>
    <span class="pill">CI/CD</span>
    <span class="pill">Jest</span>
    <span class="pill">Docker</span>
    <span class="pill">Kubernetes</span>
    <span class="pill">GraphQL</span>
    <span class="pill">REST</span>
  </div>
  <header>
    <h2 class="display">OpenAPI-driven service contracts</h2>
    <p class="lead">Routes, models, response envelopes, and error contracts are defined in a shared OpenAPI specification. That document is the integration point for generated clients, server stubs, review in pull requests, and automated validation in continuous integration.</p>
    <p class="muted">The goal is to keep human review focused on behavior and invariants while machines handle repetitive wiring. The same discipline supports performance work: explicit contracts make it easier to locate hot paths, cache safely, and reason about partial failures.</p>
  </header>
  <ul class="blocks">
    <li class="surface">
      <h3>Code generation from the specification</h3>
      <p>A tested generator converts the OpenAPI document into framework wiring executed in CI. That removes repetitive controller, DTO, and validation scaffolding while preserving a single reviewed source of truth for public behavior.</p>
      <ul>
        <li>Generator output diff-reviewed like application code, not treated as opaque build artifact.</li>
        <li>Version bumps to the spec accompanied by migration notes for consumers.</li>
        <li>Breaking changes surfaced through compatibility checks and staged rollout where needed.</li>
        <li>Examples and fixtures generated or validated from the same schema to prevent drift.</li>
      </ul>
    </li>
    <li class="surface">
      <h3>Typed clients and generated hooks</h3>
      <p>Browser code imports a generated SDK aligned to the specification, or React hooks generated from the same document. That removes stringly-typed URLs and ad hoc payload shapes from components and concentrates change in one reviewed file.</p>
      <ul>
        <li>Shared error types and response envelopes across web and service tests.</li>
        <li>Hook boundaries that map cleanly to cache keys and invalidation rules.</li>
        <li>Optional request middleware for tracing identifiers and auth refresh behavior.</li>
        <li>Documentation and playground flows generated from the same artifact as production clients.</li>
      </ul>
    </li>
    <li class="surface">
      <h3>Front-end delivery and complexity control</h3>
      <p>Front-end architecture favors URL-addressable state, route-level loading boundaries, and the smallest client bundle that satisfies product requirements. Additional abstraction layers require justification through reuse, safety, or measurable delivery benefit.</p>
      <ul>
        <li>Lazy routes and code splitting aligned to navigation graphs users actually follow.</li>
        <li>Prefetch only where metrics show predictable next steps to avoid wasted bandwidth.</li>
        <li>State colocation to avoid global stores that obscure data flow.</li>
        <li>YAGNI as an explicit review criterion in architecture discussions.</li>
      </ul>
    </li>
    <li class="surface">
      <h3>Performance and scalability</h3>
      <p>Scalability work emphasizes I/O patterns, fan-out, query shape, and backpressure. Large reads are paginated or streamed; expensive work moves to bounded workers; regressions such as N+1 access patterns or unbounded retries are covered by automated tests, traces, and dashboards.</p>
      <ul>
        <li>Profiling before structural rewrites; measurement-first change management.</li>
        <li>Horizontal scale treated as a complement to efficient single-node behavior, not a substitute.</li>
        <li>Load tests that include cold caches and partial outages, not only steady-state happy paths.</li>
        <li>Capacity documentation updated when dependencies or payload shapes change materially.</li>
      </ul>
    </li>
  </ul>
</section>`;
