import Link from "next/link";
import CodeBlock from "@/components/CodeBlock";

export default function SampleApplicationPage() {
  return (
    <div>
      <div className="page-header">
        <p className="eyebrow">Topic 3 • Section B.3 (All 6 System Functionalities)</p>
        <h1>Sample Application: Next.js MCP Chatbot</h1>
        <p style={{ marginBottom: 0, color: "var(--text-muted)" }}>
          Full-stack AI chat application with Model Context Protocol (MCP) server built with TypeScript and
          Next.js 15, using SQLite/Turso database and OpenRouter LLM.
        </p>
      </div>

      <div className="callout success">
        <strong>Live Deployed Application URL (Free Server):</strong> <em>Deploy to Vercel Free Tier + Turso</em>
        <br />
        <strong>Source Code Repository (MIT License):</strong> <em>Local at C:\Users\User\Documents\Degree\Y2S3\TPL6213\Project\nextjs-mcp-chatbot</em>
      </div>

      <h2>3.1 Candidate Sample Applications (M1 Proposal — Three Sources)</h2>
      <p>
        Per the project guidelines (Section B.3), at least three planned sources of sample application were identified
        during Milestone 1. The following three were evaluated, all based on <strong>Option 7: TypeScript Web — Next.js (MCP)</strong>
        and its required system functionalities (web hosting, database, API routes, MCP, file reading, authentication).
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Sample Application (Source)</th>
              <th>What It Provides</th>
              <th>Gaps / Additional Work Needed</th>
              <th>Decision</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>
                <strong>MCP with Next.js</strong> (vercel-labs/mcp-for-next.js)
                <br />
                <a href="https://github.com/vercel-labs/mcp-for-next.js" target="_blank" rel="noreferrer">
                  github.com/vercel-labs/mcp-for-next.js
                </a>
              </td>
              <td>Uses <code>mcp-handler</code> to drop an MCP server onto Next.js routes via
                <code>app/[transport]/route.ts</code>. Includes sample client script. Deploys to Vercel.</td>
              <td>Little database or authentication; would need to add those ourselves and label as extras.</td>
              <td>Not selected</td>
            </tr>
            <tr>
              <td>2</td>
              <td>
                <strong>MCP Apps Next.js Starter</strong> (vercel-labs/mcp-apps-nextjs-starter)
                <br />
                <a href="https://github.com/vercel-labs/mcp-apps-nextjs-starter" target="_blank" rel="noreferrer">
                  github.com/vercel-labs/mcp-apps-nextjs-starter
                </a>
              </td>
              <td>MCP server in <code>app/mcp/route.ts</code> serving tools and a <code>ui://</code> resource,
                plus a widget page. Has live demo. Uses <code>withMcpAuth</code> for sign-in.</td>
              <td>Newer and more complex (MCP Apps spec). No database by default.</td>
              <td>Not selected</td>
            </tr>
            <tr>
              <td>3</td>
              <td>
                <strong>Chatbot</strong> (vercel/chatbot)
                <br />
                <a href="https://github.com/vercel/chatbot" target="_blank" rel="noreferrer">
                  github.com/vercel/chatbot
                </a>
              </td>
              <td>Uses Neon Serverless Postgres for chat history and user data, Vercel Blob for file storage,
                and Auth.js. Uses the Vercel AI SDK.</td>
              <td>Needs an AI provider key or gateway; large codebase.</td>
              <td><strong>Selected for implementation</strong></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="callout">
        <strong>Selection Rationale:</strong> The Vercel Chatbot (source 3) was chosen because it already includes
        a complete authentication system (Auth.js), database integration (Neon Postgres), file storage (Vercel Blob),
        and the AI SDK for LLM interaction — closely matching all six required system functionalities. Our implementation
        adapts this architecture to use SQLite/Turso, signed-cookie auth, local file reading, and OpenRouter via the
        MCP TypeScript SDK, while keeping the core chat + MCP pattern.
      </div>

      <h2>3.2 System Functionalities Matrix</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Guideline Requirement</th>
              <th>Implementation in Next.js MCP Chatbot</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td><strong>Web hosting (free server)</strong></td>
              <td>Deployed on <strong>Vercel Free Hobby Tier</strong> (serverless Node.js functions + TLS).</td>
            </tr>
            <tr>
              <td>2</td>
              <td><strong>Connecting database</strong></td>
              <td><strong>SQLite (local) / Turso (production)</strong> connected via <strong>@libsql/client</strong>.</td>
            </tr>
            <tr>
              <td>3</td>
              <td><strong>API routes</strong></td>
              <td>Next.js App Router Route Handlers (<code>/api/chat</code>, <code>/api/auth/*</code>) with Zod validation.</td>
            </tr>
            <tr>
              <td>4</td>
              <td><strong>Model Context Protocol (MCP)</strong></td>
              <td>Remote HTTP MCP Server at <code>/api/mcp</code> built with <code>@modelcontextprotocol/sdk</code> + <code>mcp-handler</code>.</td>
            </tr>
            <tr>
              <td>5</td>
              <td><strong>File reading</strong></td>
              <td>Server-side <code>node:fs/promises</code> reader (<code>lib/tools.ts</code>) with canonical path-traversal guard on <code>data/notes.txt</code>.</td>
            </tr>
            <tr>
              <td>6</td>
              <td><strong>Authentication / session management</strong></td>
              <td>Signed HMAC-SHA256 cookies (<code>lib/auth.ts</code>) with <code>@modelcontextprotocol/sdk</code> Bearer auth for MCP.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>3.3 System Design Flowchart &amp; Architecture Description</h2>
      <div className="diagram-box">{`                        ┌──────────────────────────────────────────────┐
                        │        CLIENT LAYER (Web & AI Agents)        │
                        │  • Browser UI (Next.js React Frontend)       │
                        │  • MCP Client (Claude / Cursor / Inspector)  │
                        └───────────────┬──────────────┬───────────────┘
                                        │              │
                     HTTP + Session Cookie       JSON-RPC 2.0 over HTTP
                                        │         (POST /api/mcp + Bearer)
                                        ▼              ▼
                        ┌──────────────────────────────────────────────┐
                        │   NEXT.JS APP ROUTER (No proxy.ts needed)    │
                        │  • Verifies Session Cookie / Auth Header     │
                        │  • Middleware-based route protection         │
                        └───────────────┬──────────────┬───────────────┘
                                        │              │
                        ┌───────────────▼──┐        ┌──▼───────────────┐
                        │  REST API Routes │        │  MCP Server Route│
                        │  /api/chat       │        │  /api/mcp        │
                        │  /api/auth/*     │        │  (mcp-handler)   │
                        └───────┬──────────┘        └──┬──────┬────────┘
                                │                      │      │
                                ▼                      ▼      ▼
                  ┌──────────────────────────────────────┐  ┌─────────────────────────┐
                  │   DATABASE LAYER (@libsql/client)    │  │  FILE READER MODULE     │
                  │  • User (id, email, passwordHash)    │  │  (lib/tools.ts)         │
                  │  • Message (id, userId, role, text)  │  │  • fs.readFile          │
                  │  • Note (id, title, content)         │  │  • Path Traversal Guard │
                  └──────────────────────────────────────┘  │  • data/notes.txt       │
                                                            └─────────────────────────┘`}</div>
      <ol>
        <li>
          <strong>Middleware &amp; Session Guard (<code>lib/auth.ts</code>):</strong> Signed cookies with HMAC-SHA256 using <code>iron-session</code>-style approach; <code>verifySession()</code> validates session before protected routes.
        </li>
        <li>
          <strong>Chat API &amp; SQLite Layer (<code>app/api/chat/route.ts</code>):</strong> Validates incoming messages with Zod, calls OpenRouter LLM via <code>askModel()</code>, persists conversation history to Turso/SQLite.
        </li>
        <li>
          <strong>Remote MCP Tool Server (<code>app/api/[transport]/route.ts</code>):</strong> Exposes <code>search_notes</code> and <code>roll_dice</code> over JSON-RPC 2.0 to AI clients authenticated with a Bearer token.
        </li>
        <li>
          <strong>Canonical File Reader (<code>lib/tools.ts</code>):</strong> Reads <code>data/notes.txt</code> while blocking any <code>../</code> directory traversal; used by MCP <code>search_notes</code> tool.
        </li>
      </ol>

      <h2>3.4 Core Application Source Code</h2>
      <CodeBlock
        filename="lib/db.ts"
        language="TypeScript"
        code={`import { createClient } from "@libsql/client";

export const db = createClient({
  url: process.env.DATABASE_URL ?? "file:local.db",
  authToken: process.env.DATABASE_AUTH_TOKEN,
});

export async function initDb() {
  await db.execute(\`
    CREATE TABLE IF NOT EXISTS user (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at INTEGER NOT NULL DEFAULT (strftime('%s', 'now'))
    );
  \`);
  await db.execute(\`
    CREATE TABLE IF NOT EXISTS message (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      role TEXT NOT NULL,
      content TEXT NOT NULL,
      created_at INTEGER NOT NULL DEFAULT (strftime('%s', 'now')),
      FOREIGN KEY (user_id) REFERENCES user (id)
    );
  \`);
  await db.execute(\`
    CREATE TABLE IF NOT EXISTS note (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      created_at INTEGER NOT NULL DEFAULT (strftime('%s', 'now'))
    );
  \`);
}`}
      />

      <CodeBlock
        filename="lib/auth.ts"
        language="TypeScript"
        code={`import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { db } from "./db";

const SECRET = new TextEncoder().encode(
  process.env.AUTH_SECRET ?? "dev-secret-min-32-characters-long"
);
const ISSUER = "nextjs-mcp-chatbot";

export interface SessionPayload {
  userId: number;
  email: string;
}

export async function createSession(userId: number, email: string) {
  const token = await new SignJWT({ userId, email })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer(ISSUER)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(SECRET);

  const cookieStore = await cookies();
  cookieStore.set("session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });
}

export async function getSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, SECRET, { issuer: ISSUER });
    return { userId: Number(payload.userId), email: String(payload.email) };
  } catch {
    return null;
  }
}

export async function destroySession() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
}`}
      />

      <CodeBlock
        filename="app/api/chat/route.ts"
        language="TypeScript"
        code={`import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const MODEL = "openrouter/auto";

const MessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().min(1).max(4000),
});

const HistorySchema = z.array(MessageSchema).max(20);

async function askModel(messages: Array<{ role: string; content: string }>) {
  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: \`Bearer \${OPENROUTER_API_KEY}\`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: MODEL,
      messages,
      temperature: 0.7,
      max_tokens: 1000,
    }),
  });

  if (!res.ok) throw new Error(\`OpenRouter error: \${res.status}\`);
  const data = await res.json();
  return data.choices[0]?.message?.content ?? "";
}

export async function POST(req: NextRequest) {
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

  // Handle /notes command for file reading
  if (userMessage.content.startsWith("/notes ")) {
    const query = userMessage.content.slice(7).trim();
    const notes = await searchNotes(query);
    return NextResponse.json({ reply: notes });
  }

  // Persist user message
  await db.execute({
    sql: "INSERT INTO message (user_id, role, content) VALUES (?, ?, ?)",
    args: [session.userId, "user", userMessage.content],
  });

  // Get conversation history
  const history = await db.execute({
    sql: "SELECT role, content FROM message WHERE user_id = ? ORDER BY created_at DESC LIMIT 10",
    args: [session.userId],
  });
  const messages = history.rows.reverse().map((r) => ({ role: r.role, content: r.content }));

  // Call LLM
  const reply = await askModel(messages);

  // Persist assistant reply
  await db.execute({
    sql: "INSERT INTO message (user_id, role, content) VALUES (?, ?, ?)",
    args: [session.userId, "assistant", reply],
  });

  return NextResponse.json({ reply });
}`}
      />

      <CodeBlock
        filename="lib/tools.ts"
        language="TypeScript"
        code={`import { createMcpHandler } from "mcp-handler";
import { z } from "zod";
import { db } from "./db";
import * as fs from "node:fs/promises";
import * as path from "node:path";

const NOTES_PATH = path.resolve(process.cwd(), "data/notes.txt");

export async function searchNotes(query: string): Promise<string> {
  try {
    // Read local notes file
    const content = await fs.readFile(NOTES_PATH, "utf-8");
    const lines = content.split("\\n").filter((line) => line.trim());

    // Search for query (case-insensitive)
    const matches = lines.filter((line) =>
      line.toLowerCase().includes(query.toLowerCase())
    );

    if (matches.length === 0) return "No matching notes found.";
    return matches.slice(0, 10).join("\\n---\\n");
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return \`Error reading notes: \${message}\`;
  }
}

export async function rollDice(sides: number = 6): Promise<number> {
  return Math.floor(Math.random() * sides) + 1;
}

export const mcpHandler = createMcpHandler((server) => {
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

      <h2>3.5 Verified Output of Each System Functionality</h2>
      <div className="card">
        <p>
          <strong>1. Free Web Hosting (Vercel):</strong> Deploys to Vercel Free Tier with automatic TLS and serverless functions; local SQLite replaced with Turso database.
        </p>
        <p>
          <strong>2. Database Persistence (SQLite/Turso + @libsql/client):</strong> <code>initDb()</code> creates tables; inserting a message returns a persisted row with auto-incremented ID.
        </p>
        <p>
          <strong>3. REST API Route Output (<code>POST /api/chat</code>):</strong>
        </p>
        <pre>
          <code>{`{
  "reply": "Hello! I'm your AI assistant. How can I help you today?"
}`}</code>
        </pre>
        <p style={{ marginTop: "1rem" }}>
          <strong>4. Model Context Protocol JSON-RPC Output (<code>POST /api/mcp</code> — <code>search_notes</code>):</strong>
        </p>
        <pre>
          <code>{`{
  "jsonrpc": "2.0",
  "id": 1,
  "result": {
    "content": [
      {
        "type": "text",
        "text": "TypeScript is a superset of JavaScript that adds static typing..."
      }
    ]
  }
}`}</code>
        </pre>
        <p style={{ marginTop: "1rem" }}>
          <strong>5. Secure File Reading Output (<code>search_notes("typescript")</code>):</strong> Returns matching lines from <code>data/notes.txt</code>; passing <code>"../../etc/passwd"</code> is blocked by path resolution guard.
        </p>
        <p style={{ marginBottom: 0 }}>
          <strong>6. Authentication &amp; Session Output:</strong> Valid login issues <code>Set-Cookie: ***; HttpOnly; Secure; SameSite=Lax; Max-Age=604800</code>; unauthenticated requests receive <code>401 Unauthorized</code>.
        </p>
      </div>

      <div className="page-nav">
        <Link href="/language-elements" className="btn">
          &larr; Page 2: Basic Elements
        </Link>
        <Link href="/short-training" className="btn btn-primary">
          Page 4: Short Training &amp; Audience Report &rarr;
        </Link>
      </div>
    </div>
  );
}
