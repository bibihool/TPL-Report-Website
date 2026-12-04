import Link from "next/link";

export default function IntegrityReferencesPage() {
  return (
    <div>
      <div className="page-header">
        <p className="eyebrow">TO-DO • Academic Integrity &amp; Submission Checklist</p>
        <h1>Integrity Declaration, AI Disclosure &amp; Final Submission</h1>
        <p style={{ marginBottom: 0, color: "var(--text-muted)" }}>
          Complete all items before <strong>14 Jan 2027, 10:00 AM</strong>.
        </p>
      </div>

      <div className="callout danger">
        <strong>Plagiarism penalty: -40 marks.</strong> Every member must be able to explain and defend all submitted content.
      </div>

      <h2>1. Group Declaration (All 4 Members Must Sign)</h2>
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
              <td>☐ <em>Pending</em></td>
              <td>☐ <em>Pending</em></td>
            </tr>
            <tr>
              <td>2</td>
              <td><code>251UT240V1</code></td>
              <td><code>LEW JIA SIONG</code></td>
              <td>Topic 2 (Names/Expressions), REST API (<code>app/api/chat/route.ts</code>)</td>
              <td>☐ <em>Pending</em></td>
              <td>☐ <em>Pending</em></td>
            </tr>
            <tr>
              <td>3</td>
              <td><code>253UT256DC</code></td>
              <td><code>YU ZI H'NG</code></td>
              <td>Topic 2 (Control/Subprograms), File Reader &amp; MCP (<code>lib/tools.ts</code>)</td>
              <td>☐ <em>Pending</em></td>
              <td>☐ <em>Pending</em></td>
            </tr>
            <tr>
              <td>4</td>
              <td><code>253UT25651</code></td>
              <td><code>ALJAM BASSAM</code></td>
              <td>Topic 3 &amp; 4 (MCP Route <code>app/api/[transport]/route.ts</code>, Training &amp; Video)</td>
              <td>☐ <em>Pending</em></td>
              <td>☐ <em>Pending</em></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="card">
        <p>
          <strong>Declaration Statement:</strong> We hereby declare that all group members&apos; names are correctly
          included. We certify that no part of this assignment has been copied from any other student&apos;s work or from
          any other source except where due acknowledgement is made in the references. Every member is able to explain
          and defend all submitted content, including declared AI-assisted parts.
        </p>
        <p style={{ marginBottom: 0 }}>
          <strong>Action:</strong> Print this page or use digital signatures. All 4 members must sign before submission.
        </p>
      </div>

      <h2>2. Code Origin &amp; AI Tools Disclosure</h2>
      <div className="card">
        <p>
          <strong>Sample Application Origin:</strong> <em>Next.js MCP Chatbot</em> was developed by our group using
          official open-source libraries from Next.js (MIT License), <code>@modelcontextprotocol/sdk</code> (MIT
          License), <code>mcp-handler</code> (Apache-2.0 License), <code>@libsql/client</code> (MIT License), and <code>jose</code> (MIT License).
        </p>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>AI Tool Used</th>
              <th>Purpose</th>
              <th>Affected Parts</th>
              <th>Human Verification</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Gemini (Google AI)</strong></td>
              <td>Structuring report sections against the TPL 6213 rubric, verifying APA 7th formatting, scaffolding Next.js App Router pages.</td>
              <td>Report web pages and initial <code>app/api/[transport]/route.ts</code> template.</td>
              <td>All code compiled under <code>tsc --strict</code>, tested locally and on Vercel, reviewed by all 4 members.</td>
              <td>☐ Declared &amp; Verified</td>
            </tr>
            <tr>
              <td><strong>GitHub Copilot</strong></td>
              <td>Inline TypeScript autocompletion for SQL queries and Zod schemas.</td>
              <td><code>app/api/chat/route.ts</code> and <code>lib/tools.ts</code>.</td>
              <td>Verified line-by-line during team code walkthroughs; all members can defend every function.</td>
              <td>☐ Declared &amp; Verified</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>3. APA 7th Edition References — Verify All Entries</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Reference</th>
              <th>URL Verified</th>
              <th>Format Checked</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>Anthropic. (2024). <em>Introducing the Model Context Protocol</em>. Anthropic News.</td>
              <td>☐</td>
              <td>☐</td>
              <td>☐</td>
            </tr>
            <tr>
              <td>2</td>
              <td>GitHub. (2025, Oct 28). <em>Octoverse: A new developer joins GitHub every second as AI leads TypeScript to #1</em>. The GitHub Blog.</td>
              <td>☐</td>
              <td>☐</td>
              <td>☐</td>
            </tr>
            <tr>
              <td>3</td>
              <td>Microsoft. (2026). <em>TypeScript documentation: Handbook and language specification</em>.</td>
              <td>☐</td>
              <td>☐</td>
              <td>☐</td>
            </tr>
            <tr>
              <td>4</td>
              <td>Model Context Protocol. (2026). <em>TypeScript SDK (@modelcontextprotocol/server) documentation</em>. GitHub.</td>
              <td>☐</td>
              <td>☐</td>
              <td>☐</td>
            </tr>
            <tr>
              <td>5</td>
              <td>Sebesta, R. W. (2022). <em>Concepts of programming languages</em> (12th ed.). Pearson.</td>
              <td>N/A (book)</td>
              <td>☐</td>
              <td>☐</td>
            </tr>
            <tr>
              <td>6</td>
              <td>Stack Overflow. (2026). <em>2026 Stack Overflow Developer Survey: Technology and programming languages</em>.</td>
              <td>☐</td>
              <td>☐</td>
              <td>☐</td>
            </tr>
            <tr>
              <td>7</td>
              <td>Vercel. (2025, Oct 21). <em>Next.js 16 release notes: Turbopack, Cache Components, and Next.js DevTools MCP</em>.</td>
              <td>☐</td>
              <td>☐</td>
              <td>☐</td>
            </tr>
            <tr>
              <td>8</td>
              <td>Vercel Labs. (2026). <em>mcp-handler: Run a Model Context Protocol server on Next.js</em>. GitHub.</td>
              <td>☐</td>
              <td>☐</td>
              <td>☐</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>4. Final Submission Package</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Details</th>
              <th>Owner</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Compiled PDF Report</td>
              <td>Generated from <code>/print</code> page (Ctrl+P → Save as PDF). All 5 pages, APA refs, working links.</td>
              <td>Member 1</td>
              <td>☐</td>
            </tr>
            <tr>
              <td>Live Report URL</td>
              <td>{'https://<report>.vercel.app'}</td>
              <td>Member 1</td>
              <td>☐</td>
            </tr>
            <tr>
              <td>Sample Application URL</td>
              <td>{'https://<app>.vercel.app'}</td>
              <td>Member 1</td>
              <td>☐</td>
            </tr>
            <tr>
              <td>MCP Endpoint URL</td>
              <td>{'https://<app>.vercel.app/api/mcp'}</td>
              <td>Member 4</td>
              <td>☐</td>
            </tr>
            <tr>
              <td>Signed Declaration</td>
              <td>Scanned/PDF of all 4 signatures from Section 1 above.</td>
              <td>All</td>
              <td>☐</td>
            </tr>
            <tr>
              <td>Training Video Link</td>
              <td>Unlisted YouTube or Google Drive link (8-min walkthrough).</td>
              <td>Member 4</td>
              <td>☐</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="callout success">
        <strong>Submit by 10:00 AM, 14 January 2027</strong> via LMS: PDF + all URLs + signed declaration.
      </div>

      <div className="page-nav">
        <Link href="/short-training" className="btn">
          &larr; To-Do: Training &amp; Deployment
        </Link>
        <Link href="/print" className="btn btn-primary">
          Open Compile-to-PDF View &rarr;
        </Link>
      </div>
    </div>
  );
}