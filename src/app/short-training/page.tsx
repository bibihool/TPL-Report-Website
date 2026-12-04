import Link from "next/link";

export default function ShortTrainingPage() {
  return (
    <div>
      <div className="page-header">
        <p className="eyebrow">TO-DO • Remaining Tasks Before Final Submission</p>
        <h1>Project Completion Checklist</h1>
        <p style={{ marginBottom: 0, color: "var(--text-muted)" }}>
          All items must be completed by <strong>14 Jan 2027, 10:00 AM</strong>.
        </p>
      </div>

      <div className="callout danger">
        <strong>Deadline:</strong> 14 January 2027, 10:00 AM — Softcopy PDF, live URLs, signed declaration.
      </div>

      <h2>Milestones</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Week</th>
              <th>Milestone</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Week 3</td>
              <td>M1 Proposal &amp; Website Skeleton: Group list, TypeScript + Next.js (MCP) selection, two-source popularity evidence, multi-page Next.js structure.</td>
              <td style={{ color: "green" }}>✓ Done</td>
            </tr>
            <tr>
              <td>Week 4</td>
              <td>Background Research (Topic 1): History, paradigms, GitHub Octoverse &amp; Stack Overflow 2026 analysis, Sebesta implementation model.</td>
              <td style={{ color: "green" }}>✓ Done</td>
            </tr>
            <tr>
              <td>Week 6</td>
              <td>M2 Sample Application Checkpoint: Next.js MCP Chatbot running with SQLite/Turso, signed-cookie auth, file reader, MCP route, system flowchart.</td>
              <td style={{ color: "black" }}>☐ Pending</td>
            </tr>
            <tr>
              <td>Week 7</td>
              <td>Language Elements Analysis (Topic 2): Names &amp; Bindings, Expressions &amp; Assignment, Control Structures, Subprograms with source code, alternatives, 4-criteria evaluation, pitfalls, coverage map.</td>
              <td style={{ color: "black" }}>☐ Pending</td>
            </tr>
            <tr>
              <td>Week 8–9</td>
              <td>Sample Application Documentation (Topic 3): Functionalities matrix, architecture flowchart, core source code (db.ts, auth.ts, chat/route.ts, tools.ts), verified outputs.</td>
              <td style={{ color: "black" }}>☐ Pending</td>
            </tr>
            <tr>
              <td>Week 10</td>
              <td>Website Design, black &amp; white, IBM Plex Sans + Space Grotesk, responsive, print-ready.</td>
              <td style={{ color: "black" }}>☐ Pending</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>📋 Remaining Tasks (To-Do)</h2>

      <h3>1. Sample Application Deployment</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Task</th>
              <th>Details</th>
              <th>Owner</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Create Turso database</td>
              <td>Sign up at <a href="https://turso.tech" target="_blank" rel="noreferrer">turso.tech</a>, create database, get DATABASE_URL and DATABASE_AUTH_TOKEN.</td>
              <td>Member 2</td>
              <td>☐ Pending</td>
            </tr>
            <tr>
              <td>Add environment variables to Vercel</td>
              <td>OPENROUTER_API_KEY, AUTH_SECRET, DATABASE_URL, DATABASE_AUTH_TOKEN in Vercel project settings.</td>
              <td>Member 1</td>
              <td>☐ Pending</td>
            </tr>
            <tr>
              <td>Deploy to Vercel</td>
              <td>Push <code>nextjs-mcp-chatbot</code> repo to GitHub, import in Vercel, verify build passes.</td>
              <td>Member 1</td>
              <td>☐ Pending</td>
            </tr>
            <tr>
              <td>Verify live MCP endpoint</td>
              <td>Test {'https://<app>.vercel.app/api/mcp'} with MCP Inspector (Streamable HTTP + Bearer token).</td>
              <td>Member 4</td>
              <td>☐ Pending</td>
            </tr>
            <tr>
              <td>Test all 6 functionalities live</td>
              <td>Chat, DB persistence, API routes, MCP tools, file reading, auth — all working on production URL.</td>
              <td>All</td>
              <td>☐ Pending</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>2. Training Video Recording</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Task</th>
              <th>Details</th>
              <th>Owner</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Record 8-minute supplementary video</td>
              <td>Local setup, Vercel deployment, live MCP Inspector tool invocation. Max 8 minutes.</td>
              <td>Member 4</td>
              <td>☐ Pending</td>
            </tr>
            <tr>
              <td>Upload video</td>
              <td>Upload to Google Drive/YouTube (unlisted), add link to report.</td>
              <td>Member 4</td>
              <td>☐ Pending</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>3. Live Training Preparation (Week 12)</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Task</th>
              <th>Details</th>
              <th>Owner</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Rehearse 15-minute demo + 5-min Q&amp;A</td>
              <td>Run through timetable segments: Why TS+Next.js, Names/Bindings/Expressions, Control/Subprograms, Live MCP demo, Assessed quiz.</td>
              <td>All</td>
              <td>☐ Pending</td>
            </tr>
            <tr>
              <td>Prepare quiz handouts</td>
              <td>Print 24 copies of 5-question code-prediction quiz.</td>
              <td>Member 3</td>
              <td>☐ Pending</td>
            </tr>
            <tr>
              <td>Score tracking sheet</td>
              <td>Prepare spreadsheet for recording classmate scores during live session.</td>
              <td>Member 2</td>
              <td>☐ Pending</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>4. PDF Compilation &amp; Final Report</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Task</th>
              <th>Details</th>
              <th>Owner</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Generate PDF from <code>/print</code> page</td>
              <td>Open {'https://<report>.vercel.app/print'}, Ctrl+P → Save as PDF. Verify all 5 pages render correctly.</td>
              <td>Member 1</td>
              <td>☐ Pending</td>
            </tr>
            <tr>
              <td>Verify APA references</td>
              <td>Check all 8 references in Integrity page for correct APA 7th formatting, working URLs.</td>
              <td>Member 2</td>
              <td>☐ Pending</td>
            </tr>
            <tr>
              <td>Final proofread</td>
              <td>Check for typos, broken links, missing images, consistent terminology across all pages.</td>
              <td>All</td>
              <td>☐ Pending</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>5. Academic Integrity &amp; Submission</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Task</th>
              <th>Details</th>
              <th>Owner</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Sign declaration</td>
              <td>All 4 members sign the Group Declaration (printed or digital).</td>
              <td>All</td>
              <td>☐ Pending</td>
            </tr>
            <tr>
              <td>Verify AI tools disclosure</td>
              <td>Confirm Gemini and GitHub Copilot usage table is accurate and complete.</td>
              <td>All</td>
              <td>☐ Pending</td>
            </tr>
            <tr>
              <td>Submit by 10:00 AM, 14 Jan 2027</td>
              <td>Upload PDF to LMS, include live report URL, sample app URL, MCP endpoint URL, and signed declaration.</td>
              <td>Member 1</td>
              <td>☐ Pending</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="page-nav">
        <Link href="/sample-application" className="btn">
          &larr; Page 3: Sample Application
        </Link>
        <Link href="/integrity-references" className="btn btn-primary">
          Academic Integrity &amp; References &rarr;
        </Link>
      </div>
    </div>
  );
}