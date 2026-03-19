#!/usr/bin/env node

const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const projectName = process.argv[2];

if (!projectName) {
  console.log("Please provide a project name!");
  console.log("Example: npx create-library-manager my-first-library");
  process.exit(1);
}


const gitCheckoutCommand = `git clone --depth 1 https://github.com/dev-him/dbl-mongodb.git ${projectName}`;

try {
  execSync(gitCheckoutCommand, { stdio: 'inherit' });

  const projectPath = path.join(process.cwd(), projectName);
  process.chdir(projectPath);

  // 2. Automatically install all node_modules dependencies
  execSync('npm install', { stdio: 'inherit' });

  // 3. Delete the tracking .git folder so the user's project acts as a fresh slate
  fs.rmSync(path.join(projectPath, '.git'), { recursive: true, force: true });

  console.log("");
  console.log(" Success! Your MERN app is ready to go.");
  console.log(`Navigate to your project with: cd ${projectName}`);
  console.log(`Start the database API:        node src/server.js`);
  console.log(`Start the user interface:      npm start`);
  console.log("");
} catch (error) {
  console.error("Failed to generate boilerplate setup", error);
}
