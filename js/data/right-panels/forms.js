export default `
<section class="panel">
  <ul class="blocks">
    <li class="surface">
      <h3>Declarative, data-driven interfaces</h3>
      <p>I like front ends where the page is driven by clear data, not scattered one-off behavior. The more a screen can be described by schema, state, permissions, and component contracts, the easier it is for a team to keep moving.</p>
    </li>
    <li class="surface">
      <h3>Most pages are indexes or items</h3>
      <p>A lot of product UI gets simpler when you treat pages as either an index or an item. Index pages help people find, filter, sort, compare, and move through records. Item pages help them read, edit, review, approve, or act on one thing.</p>
      <ul>
        <li>Search, filters, paging, and saved views solve most index-page problems.</li>
        <li>Stable URLs make state shareable and support back-button behavior.</li>
        <li>Item screens need clear sections, change tracking, validation, and recovery paths.</li>
        <li>Good empty, loading, and error states are part of the workflow, not decoration.</li>
      </ul>
    </li>
    <li class="surface">
      <h3>Frameworks, teams, and React</h3>
      <p>Frameworks are useful when a team needs solid features to build around: routing, forms, data loading, testing, accessibility patterns, and shared conventions. React remains the best ecosystem for most product teams because the library, tooling, hiring pool, and third-party support are hard to beat.</p>
    </li>
    <li class="surface">
      <h3>Server-side SDKs and clean browser code</h3>
      <p>The browser should not carry every integration detail. Server-side SDKs keep secrets, provider quirks, retries, rate limits, and audit behavior close to the backend while giving the front end a smaller, safer contract.</p>
      <ul>
        <li>OpenAPI-driven clients and server stubs for predictable service contracts.</li>
        <li>Backend SDKs that wrap AI, search, media, auth, and workflow providers.</li>
        <li>Front-end calls shaped around product actions instead of vendor APIs.</li>
        <li>Shared types so UI, services, and tests agree on payloads and errors.</li>
      </ul>
    </li>
  </ul>
</section>`;
