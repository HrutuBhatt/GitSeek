import { Command } from 'commander';
import github from '../services/github.js';
import { formatUserProfile } from '../utils/formatter.js';
import ora from 'ora';
import chalk from 'chalk';

const userCommand = new Command('user')
  .description('Show GitHub user profile and stats')
  .argument('<username>', 'GitHub username')
  .action(async (username) => {
    const spinner = ora(`Fetching profile for ${username}...`).start();
    try {
      const user = await github.getUserProfile(username);
      spinner.stop();
      console.log(formatUserProfile(user));
    } catch (error) {
      spinner.fail(chalk.red(`Error: ${error.message}`));
    }
  });

export default userCommand;
