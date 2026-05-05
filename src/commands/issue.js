import { Command } from 'commander';
import github from '../services/github.js';
import { formatIssueTable } from '../utils/formatter.js';
import ora from 'ora';
import chalk from 'chalk';

const issueCommand = new Command('issues')
  .description('Search for GitHub issues with advanced filtering')
  .argument('[query]', 'Search query string')
  .option('-l, --label <label>', 'Filter by label (e.g. "good first issue")')
  .option('-s, --state <state>', 'Filter by state (open, closed, all)', 'open')
  .option('-r, --repo <repo>', 'Filter by repository (e.g. facebook/react)')
  .option('-o, --org <org>', 'Filter by organization (e.g. vercel)')
  .option('--lang <language>', 'Filter by programming language')
  .option('-n, --number <count>', 'Number of issues to fetch', 10)
  .action(async (query, options) => {
    const spinner = ora('Searching issues...').start();
    try {
      const issues = await github.searchIssues({
        query,
        label: options.label,
        state: options.state,
        repo: options.repo,
        org: options.org,
        language: options.lang,
        perPage: options.number
      });

      spinner.stop();

      if (issues.length === 0) {
        console.log(chalk.yellow('\nNo issues found matching your criteria.'));
        return;
      }

      console.log('\n' + formatIssueTable(issues));
      console.log(chalk.dim(`\nFound ${issues.length} issues.`));
    } catch (error) {
      spinner.fail(chalk.red(`Error: ${error.message}`));
    }
  });

export default issueCommand;
