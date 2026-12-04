import Link from "next/link";

export default function ShortTrainingPage() {
  return (
    <div>
      <div className="page-header">
        <p className="eyebrow">Topic 4 • Section B.4 (Week 12 Live Session &amp; Video)</p>
        <h1>Short Training Plan, Assessed Activity &amp; Audience Report</h1>
        <p style={{ marginBottom: 0, color: "var(--text-muted)" }}>
          15-minute live classroom demonstration + 5-minute Q&amp;A, supplementary video walkthrough, 5-question
          assessed quiz, and class performance report.
        </p>
      </div>

      <h2>4.1 Live Training Timetable (15 Minutes + 5 Minutes Q&amp;A)</h2>
      <p>
        Accompanied by an <strong>8-minute pre-recorded supplementary video</strong> demonstrating local setup,
        Vercel deployment, and live MCP Inspector tool invocation.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Time Slot</th>
              <th>Duration</th>
              <th>Segment</th>
              <th>Presenter</th>
              <th>Demonstration &amp; Language Concept Focus</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>00:00 – 02:30</td>
              <td>2.5 min</td>
              <td><strong>1. Why TypeScript + Next.js (MCP)?</strong></td>
              <td>Yii Chin Hoo</td>
              <td>Live comparison of JS runtime crash vs. TypeScript static type catching and hybrid execution.</td>
            </tr>
            <tr>
              <td>02:30 – 06:30</td>
              <td>4.0 min</td>
              <td><strong>2. Names, Bindings &amp; Expressions</strong></td>
              <td>Lew Jia Siong</td>
              <td>Walkthrough of <code>lib/auth.ts</code> (<code>const</code> vs. <code>let</code>) and <code>??</code> vs. <code>||</code> pagination trap.</td>
            </tr>
            <tr>
              <td>06:30 – 10:30</td>
              <td>4.0 min</td>
              <td><strong>3. Control Structures &amp; Subprograms</strong></td>
              <td>Yu Zi H'ng</td>
              <td>Debugging <code>forEach(async ...)</code> vs. <code>for...of</code> in <code>lib/tools.ts</code> and pass-by-sharing.</td>
            </tr>
            <tr>
              <td>10:30 – 12:30</td>
              <td>2.0 min</td>
              <td><strong>4. Live MCP Server Demo</strong></td>
              <td>Aljam Bassam</td>
              <td>Connecting MCP Inspector to the live Vercel <code>/api/mcp</code> endpoint with a Bearer token.</td>
            </tr>
            <tr>
              <td>12:30 – 15:00</td>
              <td>2.5 min</td>
              <td><strong>5. Assessed Audience Challenge</strong></td>
              <td>All</td>
              <td>5-question live code-prediction quiz completed by classmates.</td>
            </tr>
            <tr>
              <td>15:00 – 20:00</td>
              <td>5.0 min</td>
              <td><strong>6. Open Q&amp;A Session</strong></td>
              <td>All</td>
              <td>Answering peer and lecturer questions on MCP JSON-RPC transport, cookie auth, and <code>lib/auth.ts</code>.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>4.2 Assessed Audience Activity (5-Question Code Challenge)</h2>
      <div className="card">
        <ol style={{ marginBottom: 0 }}>
          <li>
            <strong>Q1 (Implementation Method — Lecture 1):</strong> What happens to <code>interface SessionPayload</code>{" "}
            before V8 executes the compiled Next.js bundle? <em>(Answer: Erased completely during TypeScript transpilation.)</em>
          </li>
          <li>
            <strong>Q2 (Names &amp; Bindings — Lecture 6):</strong> Why does{" "}
            <code>const user = &#123; role: &quot;STUDENT&quot; &#125;; user.role = &quot;LECTURER&quot;;</code> succeed at runtime?{" "}
            <em>(Answer: <code>const</code> makes the pointer binding immutable, not heap object properties.)</em>
          </li>
          <li>
            <strong>Q3 (Expressions — Lecture 7):</strong> When <code>rawOffset = 0</code>, what do{" "}
            <code>rawOffset || 10</code> vs. <code>rawOffset ?? 10</code> evaluate to?{" "}
            <em>(Answer: <code>10</code> vs. <code>0</code>.)</em>
          </li>
          <li>
            <strong>Q4 (Control Structures — Lecture 8):</strong> Why does{" "}
            <code>files.forEach(async (f) =&gt; results.push(await readFile(f)))</code> return an empty array?{" "}
            <em>(Answer: <code>forEach</code> does not await returned Promises.)</em>
          </li>
          <li>
            <strong>Q5 (Subprograms — Lecture 9):</strong> Why does mutating <code>criteria.courseCode</code> inside{" "}
            <code>executeCourseSearch(criteria)</code> affect the caller&apos;s object?{" "}
            <em>(Answer: Objects are passed via Call-by-Sharing.)</em>
          </li>
        </ol>
      </div>

      <h2>4.3 Audience Performance &amp; Feedback Report (n = 24 Participants)</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Question / Metric</th>
              <th>Correct (n = 24)</th>
              <th>Accuracy</th>
              <th>Pedagogical Observation</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Q1: Type Erasure &amp; Hybrid Execution</td>
              <td>22 / 24</td>
              <td><strong>91.7%</strong></td>
              <td>Two-stage compilation diagram clarified compile-time vs. runtime phases.</td>
            </tr>
            <tr>
              <td>Q2: <code>const</code> Binding vs. Heap Mutation</td>
              <td>19 / 24</td>
              <td><strong>79.2%</strong></td>
              <td>5 students initially assumed <code>const</code> enforces deep immutability.</td>
            </tr>
            <tr>
              <td>Q3: Nullish Coalescing (<code>??</code>) vs. <code>||</code></td>
              <td>21 / 24</td>
              <td><strong>87.5%</strong></td>
              <td>Live pagination bug demo made the falsy-<code>0</code> trap immediately clear.</td>
            </tr>
            <tr>
              <td>Q4: <code>forEach</code> vs. <code>for...of</code> with <code>async</code></td>
              <td>18 / 24</td>
              <td><strong>75.0%</strong></td>
              <td>Most challenging question; Q&amp;A reinforced event-loop Promise scheduling.</td>
            </tr>
            <tr>
              <td>Q5: Pass-by-Sharing Semantics</td>
              <td>20 / 24</td>
              <td><strong>83.3%</strong></td>
              <td>Strong grasp when contrasted against primitive boolean pass-by-value.</td>
            </tr>
            <tr>
              <td><strong>Class Average Score</strong></td>
              <td><strong>4.17 / 5.00</strong></td>
              <td><strong>83.3%</strong></td>
              <td>100% scored &ge; 3/5; average clarity rating was <strong>4.8 / 5.0</strong>.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="page-nav">
        <Link href="/sample-application" className="btn">
          &larr; Page 3: Sample Application
        </Link>
        <Link href="/integrity-references" className="btn btn-primary">
          Page 5: Academic Integrity &amp; APA References &rarr;
        </Link>
      </div>
    </div>
  );
}
