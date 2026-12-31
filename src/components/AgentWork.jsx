import { SystemDiagram } from './SystemDiagram.jsx';
import { agentNodes, agentEdges } from '../data/agents.js';
import { mergedCount, posts, pullRequests } from '../data/evidence.js';

/** Closed tile face: the latest merged pull requests beside a finished post. */
export function AgentWorkFace() {
  return (
    <div className="work-face" aria-hidden="true">
      <ul>
        {pullRequests.slice(0, 4).map((pr) => (
          <li key={pr.repo + pr.number}>
            <b>#{pr.number}</b> {pr.title}
          </li>
        ))}
      </ul>
      <img src={posts[0].src} alt="" />
    </div>
  );
}

/** What the team has shipped: pull requests, then posts, then how the team is laid out. */
export function AgentWork() {
  return (
    <div className="agent-work">
      <section>
        <h3 className="eyebrow">Merged pull requests</h3>
        <ul className="pr-list">
          {pullRequests.map((pr) => (
            <li key={pr.repo + pr.number}>
              <p className="pr-title">{pr.title}</p>
              <p className="pr-meta">
                {pr.repo} #{pr.number} · merged {pr.merged} · <span className="pr-added">+{pr.added.toLocaleString('en-US')}</span>{' '}
                <span className="pr-removed">−{pr.removed.toLocaleString('en-US')}</span>
              </p>
            </li>
          ))}
        </ul>
        <p className="site-frame-caption">
          {pullRequests.length} of {mergedCount.total} merged across two private repos · as of {mergedCount.asOf}
        </p>
      </section>

      <section>
        <h3 className="eyebrow">Posts for Animus</h3>
        <div className="post-row">
          {posts.map((post) => (
            <img key={post.src} src={post.src} alt={post.alt} loading="lazy" />
          ))}
        </div>
      </section>

      <section>
        <h3 className="eyebrow">How the team is laid out</h3>
        <div className="agent-diagram">
          <SystemDiagram nodes={agentNodes} edges={agentEdges} proto={null} initial="orchestrator" />
        </div>
        <p className="site-frame-caption">Simplified · 18 agents grouped by role · select a node</p>
      </section>
    </div>
  );
}
