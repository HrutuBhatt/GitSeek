#!/usr/bin/env node

import { Command } from 'commander';
import dotenv from 'dotenv';
import searchCommand from './commands/search.js';
import issueCommand from './commands/issue.js';
import trendingCommand from './commands/trending.js';
import userCommand from './commands/user.js';
import explainCommand from './commands/explain.js';
import battleCommand from './commands/battle.js';

// Load environment variables from .env file
dotenv.config();

const program = new Command();

program
  .name('ghx')
  .description('GitHub Explorer CLI - Find repositories, analyze projects, and more')
  .version('1.0.0');

// Register commands
program.addCommand(searchCommand);
program.addCommand(issueCommand);
program.addCommand(trendingCommand);
program.addCommand(userCommand);
program.addCommand(explainCommand);
program.addCommand(battleCommand);

// Default help message if no command is provided
if (!process.argv.slice(2).length) {
  program.outputHelp();
}

program.parse(process.argv);
