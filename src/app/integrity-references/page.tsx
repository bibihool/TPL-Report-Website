import Link from "next/link";

export default function IntegrityReferencesPage() {
  return (
    <div>
      <div className="page-header">
        <p className="eyebrow">Topic 5 &amp; Section C • Academic Integrity &amp; References</p>
        <h1>Group Declaration, Code/AI Origin &amp; APA Bibliography</h1>
        <p style={{ marginBottom: 0, color: "var(--text-muted)" }}>
          Multimedia University FIST academic integrity declaration, project milestone record, AI usage disclosure,
          and APA 7th edition references.
        </p>
      </div>

      <h2>5.1 Group Member &amp; Academic Integrity Declaration (Trimester 2630)</h2>
      <div className="callout">
        <strong>Declaration Statement:</strong> We hereby declare that all group members&apos; names are correctly
        included. We certify that no part of this assignment has been copied from any other student&apos;s work or from
        any other source except where due acknowledgement is made in the references. Every member is able to explain
        and defend all submitted content, including declared AI-assisted parts.
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>No.</th>
              <th>Student ID</th>
              <th>Student Name</th>
              <th>Assigned Module &amp; Report Section</th>
              <th>Signature</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td><code>251UT240VZ</code></td>
              <td><code>YII CHIN HOO</code></td>
              <td>Topic 1 (Background), Website Setup, Auth (<code>lib/auth.ts</code>)</td>
              <td><em>Signed</em></td>
              <td>14 Jan 2027</td>
            </tr>
            <tr>
              <td>2</td>
              <td><code>251UT240V1</code></td>
              <td><code>LEW JIA SIONG</code></td>
              <td>Topic 2 (Names/Expressions), REST API (<code>api/notes/route.ts</code>)</td>
              <td><em>Signed</em></td>
              <td>14 Jan 2027</td>
            </tr>
            <tr>
              <td>3</td>
              <td><code>253UT256DC</code></td>
              <td><code>YU ZI H'NG</code></td>
              <td>Topic 2 (Control/Subprograms), File Reader (<code>lib/tools.ts</code>)</td>
              <td><em>Signed</em></td>
              <td>14 Jan 2027</td>
            </tr>
            <tr>
              <td>4</td>
              <td><code>253UT25651</code></td>
              <td><code>ALJAM BASSAM</code></td>
              <td>Topic 3 &amp; 4 (MCP Route <code>api/mcp/route.ts</code>, Training &amp; Video)</td>
              <td><em>Signed</em></td>
              <td>14 Jan 2027</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>5.2 Code Origin &amp; Declared AI Tools Usage</h2>
      <p>
        <strong>Sample Application Origin:</strong> <em>Next.js MCP Chatbot</em> was developed by our group using
        official open-source libraries from Next.js (MIT License), <code>@modelcontextprotocol/sdk</code> (MIT
        License), <code>mcp-handler</code> (Apache-2.0 License), <code>@libsql/client</code> (MIT License), and <code>jose</code> (MIT License).
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>AI Tool Used</th>
              <th>Purpose</th>
              <th>Affected Parts</th>
              <th>Human Verification</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Gemini (Google AI)</strong></td>
              <td>Structuring report sections against the TPL 6213 rubric, verifying APA 7th formatting, and scaffolding Next.js App Router pages.</td>
              <td>Report web pages and initial <code>api/mcp/route.ts</code> template.</td>
              <td>All code was compiled under <code>tsc --strict</code>, tested locally and on Vercel, and reviewed by all 4 members.</td>
            </tr>
            <tr>
              <td><strong>GitHub Copilot</strong></td>
              <td>Inline TypeScript autocompletion for SQL queries and Zod schemas.</td>
              <td><code>app/api/chat/route.ts</code> and <code>lib/tools.ts</code>.</td>
              <td>Verified line-by-line during team code walkthroughs; all members can defend every function.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>5.3 Project Milestones &amp; Achievements</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Week</th>
              <th>Milestone</th>
              <th>Team Responsibility</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Week 3</td>
              <td><strong>M1 Proposal &amp; Website Skeleton:</strong> Group list, TypeScript + Next.js (MCP) selection, two-source popularity evidence, multi-page Next.js structure.</td>
              <td>All Members</td>
            </tr>
            <tr>
              <td>Week 4</td>
              <td><strong>Background Research (Topic 1):</strong> History, paradigms, GitHub Octoverse &amp; Stack Overflow 2026 analysis, Sebesta implementation model.</td>
              <td>Member 1 &amp; Member 3</td>
            </tr>
            <tr>
              <td>Week 6</td>
              <td><strong>M2 Sample Application Checkpoint:</strong> Next.js MCP Chatbot running with SQLite/Turso, signed-cookie auth, file reader, MCP route, and system flowchart.</td>
              <td>Member 2, Member 3 &amp; Member 4</td>
            </tr>
            <tr>
              <td>Weeks 6–10</td>
              <td><strong>Training Video (&lt;10 mins) &amp; Vercel Deployment:</strong> Record 8-min walkthrough video; deploy live sample app and report site to Vercel Free Tier.</td>
              <td>All Members</td>
            </tr>
            <tr>
              <td>Week 12</td>
              <td><strong>Live Short Training (15 mins + 5 mins Q&amp;A):</strong> Classroom demo, 5-question assessed quiz, and performance evaluation.</td>
              <td>All Members</td>
            </tr>
            <tr>
              <td>14 Jan 2027</td>
              <td><strong>Final Submission (10:00 AM):</strong> Softcopy PDF compiled from the web report, live URLs, and signed Declaration.</td>
              <td>All Members</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>5.4 References (APA 7th Edition)</h2>
      <div className="card">
        <ul style={{ listStyleType: "none", paddingLeft: 0, marginBottom: 0 }}>
          <li style={{ paddingLeft: "2rem", textIndent: "-2rem", marginBottom: "0.75rem" }}>
            Anthropic. (2024). <em>Introducing the Model Context Protocol</em>. Anthropic News.{" "}
            <a href="https://www.anthropic.com/news/model-context-protocol" target="_blank" rel="noreferrer">
              https://www.anthropic.com/news/model-context-protocol
            </a>
          </li>
          <li style={{ paddingLeft: "2rem", textIndent: "-2rem", marginBottom: "0.75rem" }}>
            GitHub. (2025, October 28). <em>Octoverse: A new developer joins GitHub every second as AI leads TypeScript to #1</em>. The GitHub Blog.{" "}
            <a href="https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/" target="_blank" rel="noreferrer">
              https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/
            </a>
          </li>
          <li style={{ paddingLeft: "2rem", textIndent: "-2rem", marginBottom: "0.75rem" }}>
            Microsoft. (2026). <em>TypeScript documentation: Handbook and language specification</em>.{" "}
            <a href="https://www.typescriptlang.org/docs/" target="_blank" rel="noreferrer">
              https://www.typescriptlang.org/docs/
            </a>
          </li>
          <li style={{ paddingLeft: "2rem", textIndent: "-2rem", marginBottom: "0.75rem" }}>
            Model Context Protocol. (2026). <em>TypeScript SDK (@modelcontextprotocol/server) documentation</em>. GitHub.{" "}
            <a href="https://github.com/modelcontextprotocol/typescript-sdk" target="_blank" rel="noreferrer">
              https://github.com/modelcontextprotocol/typescript-sdk
            </a>
          </li>
          <li style={{ paddingLeft: "2rem", textIndent: "-2rem", marginBottom: "0.75rem" }}>
            Sebesta, R. W. (2022). <em>Concepts of programming languages</em> (12th ed.). Pearson.
          </li>
          <li style={{ paddingLeft: "2rem", textIndent: "-2rem", marginBottom: "0.75rem" }}>
            Stack Overflow. (2026). <em>2026 Stack Overflow Developer Survey: Technology and programming languages</em>.{" "}
            <a href="https://survey.stackoverflow.co/2026/technology" target="_blank" rel="noreferrer">
              https://survey.stackoverflow.co/2026/technology
            </a>
          </li>
          <li style={{ paddingLeft: "2rem", textIndent: "-2rem", marginBottom: "0.75rem" }}>
            Vercel. (2025, October 21). <em>Next.js 16 release notes: Turbopack, Cache Components, and Next.js DevTools MCP</em>.{" "}
            <a href="https://nextjs.org/blog/next-16" target="_blank" rel="noreferrer">
              https://nextjs.org/blog/next-16
            </a>
          </li>
          <li style={{ paddingLeft: "2rem", textIndent: "-2rem", marginBottom: 0 }}>
            Vercel Labs. (2026). <em>mcp-handler: Run a Model Context Protocol server on Next.js and Fetch-compatible frameworks</em>. GitHub.{" "}
            <a href="https://github.com/vercel-labs/mcp-handler" target="_blank" rel="noreferrer">
              https://github.com/vercel-labs/mcp-handler
            </a>
          </li>
        </ul>
      </div>

      <div className="page-nav">
        <Link href="/short-training" className="btn">
          &larr; Page 4: Short Training
        </Link>
        <Link href="/print" className="btn btn-primary">
          Open Compile-to-PDF View &rarr;
        </Link>
      </div>
    </div>
  );
}
