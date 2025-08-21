#!/usr/bin/env node
const { createFile } = require("./utils.js");
const { execSync } = require("child_process");

async function createSSRProject(appDirectory, appName) {
  createFile(
    "luma.config.json",
    JSON.stringify(
      {
        source: "src",
        server: "src/server.ts",
      },
      null,
      2
    ),
    appDirectory
  );

  createFile(
    "tsconfig.json",
    JSON.stringify(
      {
        compilerOptions: {
          baseUrl: ".",
          paths: {
            "*": ["./*"],
          },
          jsx: "preserve",
          module: "ESNext",
          target: "ESNext",
          moduleResolution: "node",
          strict: true,
          esModuleInterop: true,
        },
        include: ["src/**/*"],
        exclude: ["node_modules"],
      },
      null,
      2
    ),
    appDirectory
  );

  createFile(
    "package.json",
    JSON.stringify(
      {
        name: appName,
        version: "1.0.0",
        description: "",
        main: "index.js",
        scripts: {
          dev: "luma dev",
          build: "luma build",
          start: "node .luma/server.js",
        },
        keywords: [],
        author: "",
        license: "ISC",
      },
      null,
      2
    ),
    appDirectory
  );

  execSync("npm install luma-js luma-cli luma-router", {
    cwd: appDirectory,
    stdio: "inherit",
  });

  createFile(
    "src/server.ts",
    `import { startServer } from "luma-router";
startServer();
	`,
    appDirectory
  );

  createFile(
    "src/pages/layout.tsx",
    `type LayoutProps = {
  children: JSX.Element;
};

export default function Layout({ children }: LayoutProps) {
  return (
    <html>
      <body>
        {/* div used for initial hydration only - it will be discarded on the client - Do not apply styles to this div because it won't exist after hydration  */}
        <div class={{ LumaAppRoot: true }}>{children}</div>
      </body>
    </html>
  );
}
`,
    appDirectory
  );

  createFile(
    "src/pages/App.page.tsx",
    `import type { GetServerPropsParams } from "luma-js";
export default function App() {
  return (
    <div>
      <h1>Welcome to Luma!</h1>
      <p>This is a server-side rendered application.</p>
    </div>
  );
}

export async function getServerProps(args: GetServerPropsParams) {
  return { props: {} };
}

`,
    appDirectory
  );
}

module.exports = createSSRProject;
