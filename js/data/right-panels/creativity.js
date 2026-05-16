export default `
<section class="panel">
  <figure class="media">
    <img src="https://picsum.photos/seed/creative-lab/720/300" width="720" height="300" alt="" decoding="async" loading="lazy" />
  </figure>
  <div class="pills" aria-label="Design and creativity tools">
    <span class="pill">Figma</span>
    <span class="pill">Design Systems</span>
    <span class="pill">Typography</span>
    <span class="pill">Color Theory</span>
    <span class="pill">Accessibility</span>
    <span class="pill">UI Patterns</span>
    <span class="pill">Wireframing</span>
    <span class="pill">Prototyping</span>
  </div>
  <header>
    <h2 class="display">Interface design principles</h2>
    <p class="lead">Software is evaluated by how quickly users can complete primary tasks with low error rates. Visual and interaction design should reduce cognitive load, communicate state clearly, and avoid ornament that competes with functional information.</p>
    <p class="muted">These principles apply both to marketing surfaces and to dense operational tools. The checklist below is how I structure reviews when layout, typography, and motion must justify their cost in implementation and maintenance.</p>
  </header>
  <ul class="blocks">
    <li class="surface">
      <h3>Layout structure and hierarchy</h3>
      <p>Screens benefit from a single dominant structural model, such as a vertical reading order or horizontal bands. Each view should establish hierarchy, reserve emphasis for the primary action, and avoid parallel focal points that force scanning without guidance.</p>
      <ul>
        <li>Primary and secondary actions distinguished by position, weight, and spacing—not color alone.</li>
        <li>Density tuned to task length: data-heavy views use tables and alignment; short tasks stay shallow.</li>
        <li>Responsive breakpoints tested as reflow rules, not independent one-off layouts per device.</li>
        <li>Motion used for orientation and feedback, not decoration that lengthens perceived latency.</li>
      </ul>
    </li>
    <li class="surface">
      <h3>Color, contrast, and emphasis</h3>
      <p>A constrained palette improves scanability when contrast, spacing, and typographic scale carry hierarchy. Accent color should encode meaning: status, category, danger, or success—not visual novelty without semantic load.</p>
      <ul>
        <li>Baseline neutrals for structure; limited accent set for interactive and semantic states.</li>
        <li>WCAG-oriented contrast checks on text, controls, and focus rings—not only headline copy.</li>
        <li>Iconography paired with labels where ambiguity would slow task completion.</li>
        <li>Dark and light variants planned as systems, not afterthought overrides.</li>
      </ul>
    </li>
    <li class="surface">
      <h3>Index and detail workflows</h3>
      <p>Many products map cleanly to index and detail patterns: browse, filter, open, edit, return. That constraint reduces route explosion, limits bespoke templates, and supports consistent responsive behavior across phone, tablet, and desktop breakpoints.</p>
      <ul>
        <li>List views with stable column semantics and predictable sort and filter persistence.</li>
        <li>Detail views that expose audit-friendly metadata where operations require traceability.</li>
        <li>Deep links that restore list context when users return from an item view.</li>
        <li>Empty, loading, and error states treated as first-class screens, not placeholder strings.</li>
      </ul>
    </li>
  </ul>
</section>`;
