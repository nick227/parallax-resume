export default `
<section class="panel">
  <div class="pills" aria-label="AI tools and platforms">
    <span class="pill">LangChain</span>
    <span class="pill">Pinecone</span>
    <span class="pill">Ollama</span>
    <span class="pill">OpenAI</span>
    <span class="pill">Claude</span>
    <span class="pill">Gemini</span>
    <span class="pill">Whisper</span>
    <span class="pill">n8n</span>
  </div>
  <header>
    <h2 class="display">Production AI systems</h2>
    <p class="lead">I build AI features that work inside real products. That means clear contracts, cost controls, review paths, and monitoring from the start.</p>
    <p class="muted">Recent work includes agent tools, retrieval, image generation, voice transcription, and automation pipelines.</p>
  </header>
  <ul class="blocks">
    <li class="surface">
      <h3>Internal agent platform</h3>
      <p>Built a shared platform for agents used in API testing, chat, content generation, design help, and workflow automation.</p>
      <ul>
        <li>Versioned internal APIs with auth, quotas, and lifecycle handling.</li>
        <li>Natural language mapped to command schemas for safer UI generation.</li>
        <li>Retrieval systems built for evaluation and steady improvement.</li>
        <li>GitLab review automation with readable output on every change.</li>
      </ul>
    </li>
    <li class="surface">
      <h3>Image generation at scale</h3>
      <p>Built image pipelines for quick editor actions and large batch jobs, with provider isolation and traceable outputs.</p>
      <ul>
        <li>Queues and workers tuned for editor speed and batch windows.</li>
        <li>Provider adapters with failover, rate limits, and error handling.</li>
        <li>Metadata for audit, regeneration, and cost tracking.</li>
        <li>Page-builder integration for templated content.</li>
      </ul>
    </li>
    <li class="surface">
      <h3>Automation and voice workflows</h3>
      <p>Used n8n and custom services for scheduled jobs, branching workflows, screenplay tooling, and Whisper transcription.</p>
      <ul>
        <li>Clear success, retry, and dead-letter paths.</li>
        <li>Repeatable inputs for regulated or reusable content.</li>
        <li>Storage rules aligned to privacy and licensing needs.</li>
        <li>Monitoring for queue depth, failures, and provider latency.</li>
      </ul>
    </li>
    <li class="surface">
      <h3>Framework and SDK choices</h3>
      <p>Chose LangChain, LlamaIndex, direct SDKs, or HTTP calls based on the workflow, risk, and long-term maintenance cost.</p>
      <ul>
        <li>LangChain for orchestration, tool routing, and memory.</li>
        <li>LlamaIndex for ingestion, chunking, re-ranking, and retrieval tests.</li>
        <li>Direct SDKs or HTTP when the integration is small and stable.</li>
      </ul>
    </li>
  </ul>
</section>`;
