import { Command } from 'commander';
import github from '../services/github.js';
import { formatRepoTable } from '../utils/formatter.js';
import ora from 'ora';
import chalk from 'chalk';

const trendingCommand = new Command('trending')
  .description('Show trending repositories from the last 7 days')
  .option('-l, --language <language>', 'Filter by language')
  .option('-d, --days <number>', 'Number of days to look back', 7)
  .action(async (options) => {
    const spinner = ora(`Fetching trending repositories...`).start();
    try {
      const repos = await github.getTrendingRepositories({
        language: options.language,
        days: parseInt(options.days),
      });

      spinner.stop();

      if (repos.length === 0) {
        console.log(chalk.yellow('\nNo trending repositories found.'));
        return;
      }

      console.log(chalk.bold.magenta(`\n🔥 Trending ${options.language || ''} repositories from the last ${options.days} days:`));
      console.log('\n' + formatRepoTable(repos));
    } catch (error) {
      spinner.fail(chalk.red(`Error: ${error.message}`));
    }
  });

export default trendingCommand;
