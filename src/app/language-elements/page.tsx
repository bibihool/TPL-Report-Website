import Link from "next/link";
import CodeBlock from "@/components/CodeBlock";

export default function LanguageElementsPage() {
  return (
    <div>
      <div className="page-header">
        <p className="eyebrow">Topic 2 • Section B.2 (Lectures 6–9)</p>
        <h1>Basic Elements of TypeScript (With Sample App Source Code)</h1>
        <p style={{ marginBottom: 0, color: "var(--text-muted)" }}>
          Detailed analysis of Names &amp; Bindings, Expressions &amp; Assignment, Control Structures, and Subprograms
          extracted from Next.js MCP Chatbot, including alternatives, 4-criteria evaluation, pitfalls, and Coverage Map.
        </p>
      </div>

      <h2>2.1 Names and Bindings (Lecture 6)</h2>
      <p>
        Per Lecture 6 (Mogensen Ch. 5), a variable has six attributes: Name, Address, Value, Type, Lifetime, and Scope.
        Binding is the association between an entity and an attribute; binding time is when that association takes place
        (Language design → Compile time → Link time → Load time → Run time). Static binding occurs before run time and
        stays unchanged; dynamic binding occurs during execution and can change.
      </p>
      <CodeBlock
        filename="lib/auth.ts (Lines 1–35)"
        code={`import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const SECRET = new TextEncoder().encode(
  process.env.AUTH_SECRET ?? "dev-secret-min-32-characters-long"
);
const ISSUER = "nextjs-mcp-chatbot"; // Module scope, static lifetime, immutable binding

export interface SessionPayload {
  userId: number;
  email: string;
}

export async function getSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value;
  if (!token) return null;

  let attemptCount = 0; // Block/function scope, stack-dynamic lifetime, mutable binding
  attemptCount += 1;
  try {
    const { payload } = await jwtVerify(token, SECRET, { issuer: ISSUER });
    return {
      userId: Number(payload.userId ?? 0),
      email: String(payload.email ?? ""),
    };
  } catch {
    return null;
  }
}`}
      />
      <ul>
        <li>
          <strong>Scope:</strong> <code>ISSUER</code> and <code>SECRET</code> have <strong>module scope</strong>,
          whereas <code>attemptCount</code> and <code>payload</code> have <strong>block scope</strong> ({'{' + ' … ' + '}'}).
        </li>
        <li>
          <strong>Lifetime:</strong> <code>SECRET</code> has <strong>static/module lifetime</strong> (allocated once when
          the module loads), <code>attemptCount</code> has <strong>stack-dynamic lifetime</strong>, and the returned
          <code>SessionPayload</code> object has <strong>heap-dynamic lifetime</strong> managed by V8&apos;s garbage collector.
        </li>
        <li>
          <strong>Binding Time:</strong> Type bindings (<code>token: string</code>) occur <strong>statically at compile
          time</strong> via <code>tsc</code>; value and heap address bindings for <code>payload</code> occur
          <strong>dynamically at runtime</strong>.
        </li>
        <li>
          <strong>Static vs Dynamic Binding (Lecture 6):</strong> <code>const</code> bindings are static (immutable
          reference); <code>let</code> bindings are dynamic (mutable reference). TypeScript&apos;s structural type system
          means type compatibility is checked statically, but the actual object shape binding happens at runtime.
        </li>
      </ul>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Construct</th>
              <th>Scope &amp; Mutability</th>
              <th>When to Use</th>
              <th>Short Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>const</code></td>
              <td>Block-scoped; immutable binding</td>
              <td>Default (~90% of variables) for constants, config, imports, and object references.</td>
              <td><code>const maxBytes: number = 1_048_576;</code></td>
            </tr>
            <tr>
              <td><code>let</code></td>
              <td>Block-scoped; mutable binding</td>
              <td>Loop counters, accumulators, or state variables that genuinely change.</td>
              <td><code>let retryCount = 0; retryCount++;</code></td>
            </tr>
            <tr>
              <td><code>var</code></td>
              <td>Function-scoped; hoisted</td>
              <td>Avoid in modern TypeScript; retained only for legacy ES5 compatibility.</td>
              <td><code>var legacyFlag = true;</code></td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        <strong>4-Criteria Evaluation:</strong> <em>Readability</em> is high because <code>const</code> vs.
        <code>let</code> and explicit <code>interface</code> declarations document mutability and shape.
        <em>Writability</em> benefits from local type inference. <em>Reliability</em> is very high due to compile-time
        type checking and block scoping. <em>Cost</em> is zero at runtime because all type annotations are erased during
        transpilation.
      </p>

      <div className="callout danger">
        <strong>Pitfall — <code>const</code> Object Reference Mutability &amp; <code>var</code> Hoisting:</strong>
        <pre style={{ marginTop: "0.5rem" }}>
          <code>{`const session = { userId: "u101", role: "STUDENT" };
session.role = "LECTURER"; // Succeeds! 'const' freezes the pointer, NOT heap properties.

for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 10); // Prints 3, 3, 3 (single hoisted function binding)
}`}
</code>
        </pre>
        <p style={{ margin: "0.5rem 0 0" }}>
          <strong>Why it fails:</strong> <code>const</code> prevents reassigning the variable reference, not mutating
          fields on the heap object (use <code>Readonly&lt;T&gt;</code> for compile-time immutability). Similarly,
          <code>var</code> shares one binding across all loop iterations; replacing <code>var</code> with
          <code>let</code> creates a fresh per-iteration binding (<code>0, 1, 2</code>).
        </p>
      </div>

      <h2>2.2 Expressions and Assignment (Lecture 7)</h2>
      <p>
        Per Lecture 7 (Mogensen Ch. 6–7), every language must answer six design questions for expressions:
        Precedence, Associativity, Operand Evaluation Order, Side Effects, Operator Overloading, and Type Mixing.
        TypeScript follows C-based precedence (highest: <code>()</code>, unary <code>+/-</code>, multiplicative
        <code>*/%</code>, additive <code>+/-</code>, relational, equality, Boolean <code>&&</code>, Boolean <code>||</code>,
        lowest: conditional <code>?:</code>, assignment).
      </p>
      <CodeBlock
        filename="app/api/chat/route.ts (Lines 15–35)"
        code={`export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const result = HistorySchema.safeParse(body.messages);
  if (!result.success) {
    return NextResponse.json({ error: "Invalid messages" }, { status: 400 });
  }

  const userMessage = result.data[result.data.length - 1];
  if (userMessage.role !== "user") {
    return NextResponse.json({ error: "Last message must be from user" }, { status: 400 });
  }

  // Non-trivial expression: nullish coalescing + short-circuit + string slice
  const query = userMessage.content.startsWith("/notes ")
    ? userMessage.content.slice(7).trim()
    : null;`}
      />
      <p>
        <strong>Precedence, Associativity &amp; Type Conversion:</strong> Nullish coalescing (<code>??</code>)
        supplies a fallback only on <code>null</code>/<code>undefined</code> (unlike <code>||</code> which triggers on
        any falsy value). Strict inequality (<code>!==</code>) and relational operators (<code>&gt;</code>, <code>&lt;=</code>)
        bind tighter than short-circuit logical AND (<code>&amp;&amp;</code>). Parentheses in <code>(page - 1) * limit</code>
        override multiplication precedence. Destructuring assignment ({'const { searchParams } = new URL(...)'}) performs atomic object destructuring.
      </p>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Alternative Pair</th>
              <th>Behavioral Difference</th>
              <th>When to Use Each</th>
              <th>Short Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>===</code> vs. <code>==</code></td>
              <td><code>===</code> checks value &amp; type; <code>==</code> coerces types.</td>
              <td>Always use <code>===</code> / <code>!==</code> for deterministic equality.</td>
              <td>{'if (role === "LECTURER") { … }'}</td>
            </tr>
            <tr>
              <td><code>??</code> vs. <code>||</code></td>
              <td><code>??</code> triggers only on <code>null</code>/<code>undefined</code>; <code>||</code> triggers on any falsy value (<code>0</code>, <code>""</code>).</td>
              <td>Use <code>??</code> when <code>0</code> or <code>false</code> is valid; use <code>||</code> for empty strings.</td>
              <td><code>const port = envPort ?? 0;</code></td>
            </tr>
            <tr>
              <td>Type Guard vs. <code>as</code></td>
              <td><code>typeof</code>/<code>instanceof</code> verify at runtime; <code>as</code> only silences the compiler.</td>
              <td>Use runtime guards on external HTTP inputs; use <code>as</code> only when externally proven.</td>
              <td><code>if (typeof x === "string") x.trim();</code></td>
            </tr>
            <tr>
              <td>Conditional <code>? :</code> vs. <code>if/else</code></td>
              <td>Conditional is an expression (yields value); <code>if/else</code> is a statement.</td>
              <td>Use <code>? :</code> for inline value selection; <code>if/else</code> for side effects.</td>
              <td><code>const label = count === 0 ? "none" : count;</code></td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        <strong>4-Criteria Evaluation:</strong> <em>Readability</em> is strong with explicit parentheses and
        <code>??</code>. <em>Writability</em> is high thanks to destructuring and optional chaining (<code>?.</code>).
        <em>Reliability</em> is protected at compile time against invalid arithmetic, though unsafe <code>as</code>
        casts can bypass checks. <em>Cost</em> is minimal in V8.
      </p>

      <div className="callout danger">
        <strong>Pitfall — Logical OR (<code>||</code>) Falsy Coercion &amp; <code>+</code> Concatenation:</strong>
        <pre style={{ marginTop: "0.5rem" }}>
          <code>{`const requestedSkip = 0;
const skip = requestedSkip || 20; // BUG: 0 is falsy -> evaluates to 20 instead of 0!

const userLimit: any = "10";
const total = userLimit + 5;      // BUG: Evaluates to "105" (string), NOT 15 (number)!`}
</code>
        </pre>
        <p style={{ margin: "0.5rem 0 0" }}>
          <strong>Why it fails:</strong> <code>||</code> treats numeric <code>0</code> as falsy (use
          <code>requestedSkip ?? 20</code>), while binary <code>+</code> performs string concatenation whenever either
          operand is a string. TypeScript&apos;s structural typing with <code>any</code> disables compile-time protection.
        </p>
      </div>

      <h2>2.3 Control Structures (Lecture 8)</h2>
      <p>
        Per Lecture 8 (Mogensen Ch. 6), control structures are of two kinds: Selection (two-way <code>if/else</code>,
        multiple-way <code>switch/match</code>) and Iteration (counter-controlled, logically-controlled, user-located
        with <code>break/continue</code>, data-structure-based <code>for...of</code>, or recursion). Modern languages
        enforce one entry and clear exits (no jumping into loop bodies).
      </p>
      <CodeBlock
        filename="lib/tools.ts (Lines 1–45)"
        code={`export async function searchNotes(query: string): Promise<string> {
  try {
    // 1. Read local notes file
    const content = await fs.readFile(NOTES_PATH, "utf-8");
    const lines = content.split("\\n").filter((line) => line.trim());

    // 2. Selection: filter matching lines
    const matches = lines.filter((line) =>
      line.toLowerCase().includes(query.toLowerCase())
    );

    if (matches.length === 0) return "No matching notes found.";
    return matches.slice(0, 10).join("\\n---\\n");
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return \`Error reading notes: \${message}\`;
  }
}`}
      />

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Alternatives in TypeScript</th>
              <th>When to Use Each</th>
              <th>Short Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Selection</td>
              <td><code>if / else</code> vs. <code>switch</code> with <code>never</code> exhaustiveness check</td>
              <td>Use <code>if/else</code> for boolean ranges; use <code>switch</code> for fixed literal unions (discriminated unions).</td>
              <td>{'switch (ext) { case ".md": … }'}</td>
            </tr>
            <tr>
              <td>Iteration</td>
              <td><code>for...of</code> vs. <code>map/filter</code> vs. <code>while</code></td>
              <td>Use <code>for...of</code> for sequential <code>await</code>; use <code>map/filter</code> for pure transforms.</td>
              <td><code>for (const f of files) await read(f);</code></td>
            </tr>
            <tr>
              <td>Error Handling</td>
              <td><code>try / catch</code> vs. Discriminated <code>Result&lt;T, E&gt;</code></td>
              <td>Use <code>try/catch</code> at I/O boundaries; use <code>Result</code> unions for expected domain errors.</td>
              <td>{'type Result<T> = { ok: true; data: T } | { ok: false };'}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        <strong>4-Criteria Evaluation:</strong> <em>Readability</em> and <em>Writability</em> are high because
        <code>async/await</code> allows sequential I/O inside <code>for...of</code> and <code>try/catch</code> without
        callback nesting. <em>Reliability</em> is strengthened by <code>error: unknown</code> catch typing.
        <em>Cost</em> is negligible unless an exception is thrown (which captures a V8 stack trace).
      </p>

      <div className="callout danger">
        <strong>Pitfall — Using <code>async</code> Callbacks Inside <code>Array.prototype.forEach</code>:</strong>
        <pre style={{ marginTop: "0.5rem" }}>
          <code>{`async function loadAllDocsBroken(filenames: string[]): Promise<string[]> {
  const contents: string[] = [];
  filenames.forEach(async (file) => {
    contents.push(await fs.readFile(file, "utf-8"));
  });
  return contents; // BUG: Always returns [] before any file read finishes!
}`}
</code>
        </pre>
        <p style={{ margin: "0.5rem 0 0" }}>
          <strong>Why it fails:</strong> <code>forEach</code> ignores returned Promises and never awaits them. Use
          <code>for (const file of filenames)</code> or <code>await Promise.all(filenames.map(...))</code> instead.
          This is a direct consequence of the control structure semantics: <code>forEach</code> does not respect
          async/await, unlike <code>for...of</code> which does.
        </p>
      </div>

      <h2>2.4 Subprograms (Lecture 9)</h2>
      <p>
        Per Lecture 9 (Mogensen Ch. 5), a subprogram call has three rules: single entry point, caller waits (suspended),
        control returns to caller. Parameter passing modes: <strong>In mode</strong> (actual → formal), <strong>Out
        mode</strong> (actual ← formal), <strong>Inout mode</strong> (actual ⇄ formal). Implementation models: By value,
        By result, By value-result, By reference (pass-by-sharing), By name. TypeScript/JavaScript use
        <strong>Call-by-Sharing</strong> (pass-by-value of object references): primitives are passed by value, objects
        are passed by sharing (the reference is copied).
      </p>
      <CodeBlock
        filename="lib/tools.ts (Lines 50–85)"
        code={`export const mcpHandler = createMcpHandler((server) => {
  server.registerTool(
    "search_notes",
    {
      title: "Search Local Notes",
      description: "Search the local notes.txt file for relevant content.",
      inputSchema: z.object({
        query: z.string().min(1).describe("Search query for notes"),
      }),
    },
    async ({ query }) => {
      const result = await searchNotes(query);
      return { content: [{ type: "text", text: result }] };
    }
  );

  server.registerTool(
    "roll_dice",
    {
      title: "Roll Dice",
      description: "Roll a dice with specified number of sides.",
      inputSchema: z.object({
        sides: z.number().int().min(2).max(100).optional().default(6),
      }),
    },
    async ({ sides }) => {
      const result = await rollDice(sides);
      return { content: [{ type: "text", text: \`Rolled \${result} (d\${sides})\` }] };
    }
  );
});`}
      />
      <p>
        <strong>Parameter Passing &amp; Subprogram Semantics:</strong> TypeScript uses <strong>Call-by-Value</strong>
        for primitives (<code>sides: number = 6</code>) and <strong>Call-by-Sharing</strong> (pass-by-value of object
        references) for objects (<code>query: string</code> in Zod schema). Higher-order arrow callbacks inside
        <code>server.registerTool(...)</code> capture lexical closures cleanly. The <code>optional().default(6)</code>
        demonstrates default parameter handling (Lecture 9).
      </p>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Subprogram Variant</th>
              <th>Characteristics</th>
              <th>When to Use Each</th>
              <th>Short Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Function Declaration</td>
              <td>Hoisted; dynamic <code>this</code>; named in stack traces.</td>
              <td>Top-level exported service functions and API helpers.</td>
              <td><code>export async function getUser(id: string) {}</code></td>
            </tr>
            <tr>
              <td>Arrow Function</td>
              <td>Not hoisted; lexical <code>this</code> binding; concise syntax.</td>
              <td>Callbacks, MCP tool handlers, array combinators.</td>
              <td>{'items.map((x) => x.title)'}</td>
            </tr>
            <tr>
              <td>Generic Function <code>&lt;T&gt;</code></td>
              <td>Parametric polymorphism preserving input-to-output types.</td>
              <td>Reusable API envelopes, cache helpers, and wrappers.</td>
              <td>{'function ok<T>(data: T) { return { ok: true, data }; }'}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        <strong>4-Criteria Evaluation:</strong> <em>Readability</em> and <em>Reliability</em> are very high due to
        explicit parameter/return types and default values. <em>Writability</em> is ergonomic with arrow functions
        and destructured parameter objects. <em>Cost</em> is low because V8 TurboFan inlines hot functions.
      </p>

      <div className="callout danger">
        <strong>Pitfall — Unintended Caller Mutation via Pass-by-Sharing &amp; Lost <code>this</code>:</strong>
        <pre style={{ marginTop: "0.5rem" }}>
          <code>{`function normalizeQuery(filter: { courseCode: string; tags: string[] }) {
  filter.tags.push("verified"); // Mutates the caller's original array on the heap!
}`}
</code>
        </pre>
        <p style={{ margin: "0.5rem 0 0" }}>
          <strong>Why it fails:</strong> Because object references are passed by sharing, mutating
          <code>filter.tags</code> alters the caller&apos;s array. Annotating parameters with
          <code>Readonly&lt;...&gt;</code> and <code>readonly string[]</code> catches accidental mutations at compile
          time.
        </p>
      </div>

      <h2>2.5 Mandatory Coverage Map Table (Section B.2)</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Element</th>
              <th>What the Sample Code Shows</th>
              <th>Where in the Source (File, Function &amp; Lines)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Names and Bindings</strong></td>
              <td>
                Module-scoped <code>const</code> (<code>ISSUER</code>, <code>SECRET</code>) with static
                lifetime; block-scoped <code>let</code> (<code>attemptCount</code>) with stack-dynamic lifetime;
                compile-time static type binding vs. runtime dynamic value binding.
              </td>
              <td><code>lib/auth.ts</code> — <code>getSession()</code> (Lines 1–35)</td>
            </tr>
            <tr>
              <td><strong>Expressions and Assignment</strong></td>
              <td>
                Non-trivial expression combining nullish coalescing (<code>??</code>),
                short-circuit <code>&amp;&amp;</code>, string methods <code>startsWith()</code>/<code>slice()</code>,
                ternary <code>?:</code>, and optional chaining.
              </td>
              <td><code>app/api/chat/route.ts</code> — <code>POST()</code> (Lines 15–35)</td>
            </tr>
            <tr>
              <td><strong>Control Structures</strong></td>
              <td>
                Selection (<code>if</code> guard + <code>filter()</code> predicate), iteration (
                <code>Array.prototype.filter</code> with inline arrow function), and typed
                <code>try / catch (error: unknown)</code> block.
              </td>
              <td><code>lib/tools.ts</code> — <code>searchNotes()</code> (Lines 1–45)</td>
            </tr>
            <tr>
              <td><strong>Subprograms</strong></td>
              <td>
                MCP tool handlers as arrow functions with Zod schema parameters, primitive default
                parameter (<code>sides = 6</code>), object pass-by-sharing (<code>query</code>), and
                <code>Promise&lt;string&gt;</code> return inside <code>createMcpHandler</code> callback.
              </td>
              <td><code>lib/tools.ts</code> — <code>mcpHandler</code> (Lines 50–85)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="page-nav">
        <Link href="/background" className="btn">
          &larr; Page 1: Background
        </Link>
        <Link href="/sample-application" className="btn btn-primary">
          Page 3: Sample Application (Next.js MCP Chatbot) &rarr;
        </Link>
      </div>
    </div>
  );
}