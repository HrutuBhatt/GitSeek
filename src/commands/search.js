import { Command } from 'commander';
import github from '../services/github.js';
import ai from '../services/ai.js';
import { formatRepoTable, formatIssueTable, formatUserProfile } from '../utils/formatter.js';
import ora from 'ora';
import chalk from 'chalk';
import inquirer from 'inquirer';

const searchCommand = new Command('search')
  .description('Search for GitHub repositories')
  .argument('[query]', 'Search query string')
  .option('-l, --language <lang>', 'Filter by language')
  .option('-s, --stars <count>', 'Filter by stars (minimum)', 0)
  .option('-i, --interactive', 'Enter interactive mode after search')
  .action(async (query, options) => {
    const spinner = ora('Searching GitHub...').start();
    try {
      const repos = await github.searchRepositories({
        query,
        language: options.language,
        stars: options.stars,
      });

      spinner.stop();

      if (repos.length === 0) {
        console.log(chalk.yellow('\nNo repositories found matching your criteria.'));
        return;
      }

      console.log('\n' + formatRepoTable(repos));
      console.log(chalk.dim(`\nFound ${repos.length} repositories.`));

      if (options.interactive) {
        await enterInteractiveMode(repos);
      }
    } catch (error) {
      spinner.fail(chalk.red(`Error: ${error.message}`));
    }
  });

/**
 * Interactive menu logic
 */
async function enterInteractiveMode(repos) {
  const { selectedRepoName } = await inquirer.prompt([
    {
      type: 'list',
      name: 'selectedRepoName',
      message: 'Select a repository to explore:',
      choices: repos.map(r => r.full_name)
    }
  ]);

  const selectedRepo = repos.find(r => r.full_name === selectedRepoName);

  const { action } = await inquirer.prompt([
    {
      type: 'list',
      name: 'action',
      message: `What would you like to do with ${selectedRepoName}?`,
      choices: [
        { name: '🤖 Explain with AI', value: 'explain' },
        { name: '🐞 View Issues', value: 'issues' },
        { name: '👤 View Author Profile', value: 'user' },
        { name: '❌ Exit', value: 'exit' }
      ]
    }
  ]);

  switch (action) {
    case 'explain':
      const aiSpinner = ora('Analyzing with AI...').start();
      try {
        const fullDetails = await github.getRepoDetails(selectedRepo.owner.login, selectedRepo.name);
        const explanation = await ai.explainRepo(fullDetails);
        aiSpinner.stop();
        console.log(`\n${chalk.bold.white.bgMagenta(` AI EXPLANATION `)}\n`);
        console.log(explanation);
      } catch (e) {
        aiSpinner.fail(chalk.red(e.message));
      }
      break;

    case 'issues':
      const issueSpinner = ora('Fetching issues...').start();
      try {
        const issues = await github.searchIssues({ repo: selectedRepoName });
        issueSpinner.stop();
        console.log('\n' + formatIssueTable(issues));
      } catch (e) {
        issueSpinner.fail(chalk.red(e.message));
      }
      break;

    case 'user':
      const userSpinner = ora('Fetching user profile...').start();
      try {
        const user = await github.getUserProfile(selectedRepo.owner.login);
        userSpinner.stop();
        console.log(formatUserProfile(user));
      } catch (e) {
        userSpinner.fail(chalk.red(e.message));
      }
      break;

    default:
      process.exit(0);
  }
}

export default searchCommand;
