import Link from "next/link";

export default function BackgroundPage() {
  return (
    <div>
      <div className="page-header">
        <p className="eyebrow">Topic 1 • Section B.1 (Lecture 1)</p>
        <h1>Background of TypeScript, Next.js &amp; Model Context Protocol</h1>
        <p style={{ marginBottom: 0, color: "var(--text-muted)" }}>
          Invention history, language classification, application domains, empirical popularity analysis,
          implementation model, and programming environments.
        </p>
      </div>

      <h2>1.1 History and Motivation (Why It Was Invented)</h2>
      <div className="card">
        <h3>TypeScript (Programming Language — 2012)</h3>
        <p>
          TypeScript was designed by <strong>Anders Hejlsberg</strong> at Microsoft and publicly released in
          <strong>October 2012</strong> (v0.8). JavaScript had originally been created in 1995 for brief client-side
          DOM scripting, lacking static types, module encapsulation, and compile-time interface contracts. As web
          applications scaled to hundreds of thousands of lines of code, engineering teams encountered silent runtime
          <code>TypeError</code> failures, fragile refactoring, and weak IDE autocompletion. Microsoft invented
          TypeScript as a <strong>strict syntactical superset of ECMAScript</strong> that adds optional static typing
          and class-based object-oriented constructs while compiling cleanly down to standard JavaScript.
        </p>

        <h3>Next.js (Full-Stack Web Framework — 2016)</h3>
        <p>
          Next.js was created by <strong>Guillermo Rauch</strong> at ZEIT (now Vercel) and first released in
          <strong>October 2016</strong>. Traditional React Single-Page Applications (SPAs) rendered empty HTML shells
          on the client, hurting Search Engine Optimization (SEO), delaying First Contentful Paint (FCP), and forcing
          developers to manually configure Webpack, Babel, and routing. Next.js was invented to unify
          <strong>
            file-system routing, Server-Side Rendering (SSR), Static Site Generation (SSG), React Server Components
            (RSC), and serverless API Route Handlers
          </strong>
          inside a single TypeScript-first framework.
        </p>

        <h3>Model Context Protocol / MCP TypeScript SDK (2024–2026)</h3>
        <p style={{ marginBottom: 0 }}>
          The <strong>Model Context Protocol (MCP)</strong> was introduced by <strong>Anthropic in November 2024</strong>
          as an open JSON-RPC 2.0 standard, evolving into the <strong>MCP TypeScript SDK v2</strong> (
          <code>@modelcontextprotocol/server</code> and <code>@modelcontextprotocol/client</code>) paired with
          <code>mcp-handler</code> for Next.js Route Handlers. Before MCP, connecting Large Language Models (LLMs)
          to databases, local files, and APIs required custom adapter code for every <em>N</em> models and <em>M</em>
          data sources. MCP was invented to standardize how web servers expose <strong>Tools</strong> (executable
          actions), <strong>Resources</strong> (read-only context), and <strong>Prompts</strong> to AI clients over
          HTTP/SSE or <code>stdio</code>.
        </p>
      </div>

      <h2>1.2 Language Category and Programming Paradigms</h2>
      <p>
        According to Mogensen (Ch. 10) and Lecture 1, languages fall into four categories: Imperative/Procedural, Functional, Logic, and Markup/Hybrid.
        TypeScript is categorized as a
        <strong>high-level, general-purpose, gradually and structurally statically typed programming language</strong>
        that compiles to ECMAScript. It natively supports multiple programming paradigms:
      </p>
      <ul>
        <li>
          <strong>Imperative and Procedural Programming:</strong> Supports mutable state (<code>let</code>),
          sequential control flow (<code>if</code>, <code>for</code>, <code>while</code>), and modular procedural
          decomposition — aligned with the von Neumann architecture (Lecture 1).
        </li>
        <li>
          <strong>Object-Oriented Programming (OOP):</strong> Implements ECMAScript classes augmented with
          compile-time access modifiers (<code>public</code>, <code>private</code>, <code>protected</code>),
          <code>abstract</code> classes, <code>readonly</code> properties, <code>interface</code> contracts, and
          parametric generics (<code>&lt;T&gt;</code>).
        </li>
        <li>
          <strong>Functional Programming (FP):</strong> Treats functions as first-class citizens with lexical
          closures, higher-order array combinators (<code>map</code>, <code>filter</code>, <code>reduce</code>), and
          algebraic data types via discriminated unions.
        </li>
        <li>
          <strong>Event-Driven and Asynchronous Concurrent Programming:</strong> Built atop JavaScript&apos;s
          non-blocking event loop using <code>Promise&lt;T&gt;</code>, <code>async</code>/<code>await</code>
          coroutines, and Web Streams APIs — essential for handling concurrent HTTP requests and streaming MCP responses.
        </li>
      </ul>

      <h2>1.3 Primary Application Domains and Real-World Samples</h2>
      <p>
        Per Lecture 1 (Programming Domains), each domain favors different languages. For the "Web software" domain,
        TypeScript/Next.js is a primary choice. Real-world applications:
      </p>
      <ul>
        <li>
          <strong>Full-Stack Enterprise Web &amp; SaaS Applications:</strong> Platforms requiring end-to-end type
          safety between database schemas and React UIs (e.g., <em>Notion</em>, <em>Linear</em>, <em>Cal.com</em>,
          and the <em>Vercel Dashboard</em>).
        </li>
        <li>
          <strong>AI-Native Agentic Servers &amp; MCP Tooling:</strong> Remote HTTP MCP servers exposing database
          queries, document retrieval, and workflow actions to AI assistants (e.g., <em>Next.js DevTools MCP</em>,
          <em>GitHub MCP Server</em>, and <em>Stripe Agent Toolkit</em>).
        </li>
        <li>
          <strong>Cross-Platform Desktop Applications:</strong> Desktop tools built on Electron or Tauri (e.g.,
          <em>Visual Studio Code</em> and <em>Slack Desktop</em>, both authored primarily in TypeScript).
        </li>
        <li>
          <strong>API Gateways &amp; Backend-for-Frontend (BFF) Layers:</strong> Serverless API routes aggregating
          microservices with runtime schema validation (<code>zod</code>).
        </li>
      </ul>

      <h2>1.4 Empirical Popularity Analysis (Two Independent Sources)</h2>
      <div className="grid-2">
        <div className="card">
          <h3 style={{ marginTop: 0 }}>Source 1: GitHub Octoverse (2025–2026)</h3>
          <div className="bar-row">
            <div className="bar-label">
              <span>TypeScript (#1 Active Contributors)</span>
              <span>2.64M devs (+78.1% new repos)</span>
            </div>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: "100%" }} />
            </div>
          </div>
          <div className="bar-row">
            <div className="bar-label">
              <span>Python (#2 Rank)</span>
              <span>+53.4% new repos</span>
            </div>
            <div className="bar-track">
              <div className="bar-fill secondary" style={{ width: "84%" }} />
            </div>
          </div>
          <div className="bar-row">
            <div className="bar-label">
              <span>JavaScript (#3 Rank)</span>
              <span>+14.6% new repos</span>
            </div>
            <div className="bar-track">
              <div className="bar-fill secondary" style={{ width: "70%" }} />
            </div>
          </div>
          <p style={{ fontSize: "0.9rem", marginBottom: 0 }}>
            <strong>Collection &amp; Bias:</strong> Automated telemetry across 180M+ developer accounts and 630M+
            repositories via GitHub&apos;s <em>Linguist</em> classifier. Biased toward open-source, web, and cloud-native
            ecosystems while under-representing closed-source enterprise intranets.
          </p>
        </div>

        <div className="card">
          <h3 style={{ marginTop: 0 }}>Source 2: Stack Overflow Survey (2026)</h3>
          <div className="bar-row">
            <div className="bar-label">
              <span>JavaScript (#1 Overall)</span>
              <span>62.0%</span>
            </div>
            <div className="bar-track">
              <div className="bar-fill secondary" style={{ width: "62%" }} />
            </div>
          </div>
          <div className="bar-row">
            <div className="bar-label">
              <span>Python (#4 Overall)</span>
              <span>58.0%</span>
            </div>
            <div className="bar-track">
              <div className="bar-fill secondary" style={{ width: "58%" }} />
            </div>
          </div>
          <div className="bar-row">
            <div className="bar-label">
              <span>TypeScript (#6 Overall / 48.8% Pro)</span>
              <span>43.8% (53.0% Admired)</span>
            </div>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: "48.8%" }} />
            </div>
          </div>
          <p style={{ fontSize: "0.9rem", marginBottom: 0 }}>
            <strong>Collection &amp; Bias:</strong> Annual voluntary multi-select questionnaire (<code>n = 14,099</code>
            in the 2026 technology cohort). Subject to opt-in respondent self-selection and multi-select overlap (most
            TypeScript developers check both JS and TS).
          </p>
        </div>
      </div>

      <div className="callout">
        <strong>Justified Conclusion:</strong> TypeScript is decisively mainstream and expanding rapidly. Unlike
        search-engine indices such as TIOBE (which undercount TypeScript because developers search for framework names
        like &ldquo;Next.js&rdquo; or &ldquo;React&rdquo;), both repository telemetry (GitHub #1 by active monthly
        contributors) and practitioner surveys (nearly half of all professional developers using it daily) prove that
        TypeScript is the industry standard for modern full-stack web and AI-agentic systems.
      </div>

      <h2>1.5 Implementation Method (Lecture 1)</h2>
      <p>
        Referring to the implementation methods in Lecture 1 (Compilation, Pure Interpretation, Hybrid), and Mogensen Ch. 2,
        TypeScript on Next.js employs a <strong>Two-Stage Hybrid Implementation System</strong> combining
        <strong>Ahead-of-Time (AOT) Source-to-Source Transpilation</strong> with
        <strong>Hybrid Bytecode Interpretation and Just-In-Time (JIT) Compilation</strong>:
      </p>
      <div className="diagram-box">{`[TypeScript Source (.ts / .tsx)]
       │
       ▼  Stage 1: Static Type Checking (tsc) + Rust AST Transpilation (Turbopack / SWC)
[Standard ECMAScript Bundle (.js) + Source Maps]
       │
       ▼  Stage 2: V8 Engine Execution (Node.js Server / Chromium Browser)
   ┌───┴───────────────────────────┐
   ▼                               ▼
[Ignition Interpreter]       [Maglev / TurboFan JIT]
(Generates & runs bytecode)  (Compiles hot paths to native x86/ARM64 machine code)`}</div>
      <ul>
        <li><strong>Stage 1 (Compile-time):</strong> <code>tsc</code> performs static type checking and type erasure; Turbopack/SWC (Rust) transpiles TypeScript AST to standard ECMAScript with source maps.</li>
        <li><strong>Stage 2 (Runtime):</strong> V8 executes the JavaScript via Ignition interpreter (bytecode) and Maglev/TurboFan JIT (compiles hot paths to native machine code).</li>
        <li><strong>Why Hybrid:</strong> Pure compilation (AOT) would lose JavaScript&apos;s dynamic features; pure interpretation would be too slow for production servers. Hybrid gives fast startup (interpreted) + peak throughput (JIT).</li>
        <li><strong>Preprocessor Note:</strong> TypeScript does not use a C-style preprocessor; instead, it uses build-time tools (Turbopack, esbuild, SWC) for bundling and transformation.</li>
      </ul>

      <h2>1.6 Available Programming Environments (Lecture 1)</h2>
      <p>
        Per Lecture 1, an IDE brings the tools together. The most common form is the Integrated Development Environment (IDE).
      </p>
      <ul>
        <li>
          <strong>IDEs and Editors:</strong> <em>Visual Studio Code</em> (integrates the TypeScript Language Server
          <code>tsserver</code> for real-time AST diagnostics and refactoring), <em>JetBrains WebStorm</em>, and
          <em>Cursor</em>.
        </li>
        <li>
          <strong>Execution Runtimes:</strong> <em>Node.js (v20.9+ / v22 LTS)</em> (production Next.js runtime),
          <em>Bun</em>, and <em>Deno</em>.
        </li>
        <li>
          <strong>Build, Validation &amp; Database Toolchains:</strong> <em>Turbopack / SWC</em> (Rust compilers),
          <em>npm / pnpm</em>, <em>ESLint</em>, <em>Zod</em> (runtime schema validation), and <em>@libsql/client</em> (SQLite/Turso driver).
        </li>
        <li>
          <strong>MCP Debugging Environments:</strong> <em>MCP Inspector</em> (<code>@modelcontextprotocol/inspector</code>)
          and <em>Next.js DevTools MCP</em> for inspecting JSON-RPC tool schemas and live server responses.
        </li>
      </ul>

      <div className="page-nav">
        <Link href="/" className="btn">
          &larr; Overview
        </Link>
        <Link href="/language-elements" className="btn btn-primary">
          Page 2: Basic Elements of TypeScript &rarr;
        </Link>
      </div>
    </div>
  );
}