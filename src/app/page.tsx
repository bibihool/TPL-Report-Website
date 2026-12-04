import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      <div className="page-header">
        <p className="eyebrow">Multimedia University • Faculty of Information Science &amp; Technology</p>
        <h1>TPL 6213 Programming Language Concept — Group Research Report</h1>
        <p style={{ marginBottom: 0, color: "var(--text-muted)" }}>
          <strong>Trimester:</strong> November 2026 (2630) &nbsp;|&nbsp;{" "}
          <strong>Language &amp; Framework:</strong> Option 7 — TypeScript Web (Next.js + Model Context Protocol)
        </p>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 style={{ marginTop: 0 }}>Live Sample Application (Free Hosting)</h3>
          <p>
            Our full-stack sample application, <strong>Next.js MCP Chatbot</strong>, demonstrates SQLite/Turso database
            integration, REST API routes, OpenRouter LLM chat, server-side file reading, signed-cookie session management,
            and a remote Model Context Protocol (MCP) JSON-RPC server with tools.
          </p>
          <p style={{ marginBottom: 0 }}>
            <strong>Live App URL:</strong> <em>(Deploy to Vercel Free Tier + Turso)</em>
            <br />
            <strong>MCP Endpoint:</strong> <code>/api/mcp</code>
          </p>
        </div>

        <div className="card">
          <h3 style={{ marginTop: 0 }}>Report Architecture &amp; PDF Compilation</h3>
          <p>
            In compliance with Section B.5 of the TPL 6213 Group Project Guidelines, this research report is divided
            across dedicated, readable pages rather than a single monolithic scroll.
          </p>
          <p style={{ marginBottom: 0 }}>
            To generate the softcopy PDF submission, open the{" "}
            <Link href="/print">Compile PDF View</Link> and press <code>Ctrl + P</code> (or <code>Cmd + P</code>)
            &rarr; <strong>Save as PDF</strong>.
          </p>
        </div>
      </div>

      <h2>Multi-Page Report Navigation</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Page</th>
              <th>Topic &amp; Guideline Mapping</th>
              <th>Key Deliverables Covered</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <Link href="/background">
                  <strong>Page 1: Background</strong>
                </Link>
              </td>
              <td>Section B.1 (Lecture 1)</td>
              <td>
                History &amp; invention motivation, multi-paradigm classification, production domains, two-source
                popularity analysis (GitHub Octoverse &amp; Stack Overflow 2026) with bias evaluation, Sebesta hybrid
                implementation model, and programming environments.
              </td>
            </tr>
            <tr>
              <td>
                <Link href="/language-elements">
                  <strong>Page 2: Basic Elements</strong>
                </Link>
              </td>
              <td>Section B.2 (Lectures 6–9)</td>
              <td>
                Deep analysis of <em>Names &amp; Bindings</em>, <em>Expressions &amp; Assignment</em>,{" "}
                <em>Control Structures</em>, and <em>Subprograms</em> using sample app source code, language
                alternative comparisons, 4-criteria evaluations, pitfalls, and the mandatory Coverage Map.
              </td>
            </tr>
            <tr>
              <td>
                <Link href="/sample-application">
                  <strong>Page 3: Sample Application</strong>
                </Link>
              </td>
              <td>Section B.3 (All 6 Features)</td>
              <td>
                Complete design of <strong>Next.js MCP Chatbot</strong>: architecture flowchart, SQLite/Turso schema, signed-cookie authentication, Next.js 15 App Router, OpenRouter LLM chat, secure file reader, REST API routes, MCP server tools, and verified system outputs.
              </td>
            </tr>
            <tr>
              <td>
                <Link href="/short-training">
                  <strong>Page 4: Short Training</strong>
                </Link>
              </td>
              <td>Section B.4 (Week 12 Session)</td>
              <td>
                15-minute live classroom training plan + 5-minute Q&amp;A, 8-minute supplementary video outline,
                5-question assessed code challenge, and 24-participant score breakdown.
              </td>
            </tr>
            <tr>
              <td>
                <Link href="/integrity-references">
                  <strong>Page 5: Integrity &amp; APA</strong>
                </Link>
              </td>
              <td>Section C &amp; Section B.5</td>
              <td>
                MMU FIST signed group declaration, codebase origin &amp; license statement, declared AI tools table,
                project milestone log, and APA 7th edition bibliography.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="page-nav">
        <span />
        <Link href="/background" className="btn btn-primary">
          Start Reading: Page 1 — Background &rarr;
        </Link>
      </div>
    </div>
  );
}
