export default `
<section class="panel">
  <figure class="media">
    <img src="https://picsum.photos/seed/graph-store/720/280" width="720" height="280" alt="" decoding="async" loading="lazy" />
  </figure>
  <header>
    <h2 class="display">Data modeling, persistence, and query design</h2>
    <p class="lead">The schema and data-access layer define the contract for correctness, reporting, and recovery. Work has included relational databases, graph storage, search indices, migration design, and service boundaries that protect persistence from unbounded client behavior.</p>
    <p class="muted">The sections below separate schema discipline, graph-shaped workloads, and operational safeguards. Together they describe how persistence choices are reviewed under load, failure, and organizational change—not only at initial design time.</p>
  </header>
  <ul class="blocks">
    <li class="surface">
      <h3>DAO and schema discipline</h3>
      <p>Persistence behavior should be explicit in migrations, constraints, and access patterns. Reviews emphasize correctness under concurrency, safe evolution of existing rows, and predictable behavior for batch and replay workloads.</p>
      <ul>
        <li>Nullability, foreign keys, cascade rules, and transactional boundaries documented alongside code.</li>
        <li>Pagination, streaming, and batch sizing chosen to match index behavior and lock contention.</li>
        <li>Idempotent write paths where retries, replays, or dual-writes are possible.</li>
        <li>Migration plans with verification steps and measurable rollback criteria.</li>
      </ul>
    </li>
    <li class="surface">
      <h3>Graph workloads with Neo4j</h3>
      <p>Graph storage is appropriate when relationships are part of the primary query, including dependency traversal, lineage questions, ownership mapping, and impact analysis. Production use required the same rigor as relational systems: write volume, query plans, index coverage, and recovery posture.</p>
      <ul>
        <li>Modeling decisions reviewed against expected traversal patterns and worst-case hop depth.</li>
        <li>Write batching and ingestion pacing aligned to cluster capacity and operational windows.</li>
        <li>Reindex and rebuild procedures treated as first-class operational events, not one-off scripts.</li>
        <li>Integration with search and ticketing surfaces where graph answers feed operator workflows.</li>
      </ul>
    </li>
    <li class="surface">
      <h3>Search indices and operational safeguards</h3>
      <p>Elasticsearch and similar indices complement relational and graph stores when full-text relevance, aggregations, or high-read fan-out are dominant. Mixed persistence requires coordinated retry policy, refresh semantics, and feature flags for high-risk paths.</p>
      <ul>
        <li>Backpressure and rate limits at service boundaries to prevent persistence stampedes.</li>
        <li>Explicit correlation identifiers across writes for traceability during incidents.</li>
        <li>Dashboards and alerts that distinguish ingestion lag from query saturation.</li>
        <li>Documented recovery steps when index drift or partial failure must be corrected under time pressure.</li>
      </ul>
    </li>
  </ul>
</section>`;
