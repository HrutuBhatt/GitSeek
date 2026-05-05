import { Command } from 'commander';
import github from '../services/github.js';
import { formatComparisonTable } from '../utils/formatter.js';
import ora from 'ora';
import chalk from 'chalk';

const battleCommand = new Command('battle')
  .description('Compare two repositories side-by-side')
  .argument('<repo1>', 'First repository (owner/repo)')
  .argument('<repo2>', 'Second repository (owner/repo)')
  .action(async (repo1, repo2) => {
    const spinner = ora(`Preparing battle: ${repo1} vs ${repo2}...`).start();

    try {
      const [owner1, name1] = repo1.split('/');
      const [owner2, name2] = repo2.split('/');

      if (!name1 || !name2) {
        throw new Error('Please provide both repos in "owner/repo" format.');
      }

      const [data1, data2] = await Promise.all([
        github.getRepoDetails(owner1, name1),
        github.getRepoDetails(owner2, name2)
      ]);

      spinner.stop();

      console.log(`\n${chalk.bold.yellow('⚔️  REPO BATTLE: ')} ${chalk.cyan(repo1)} vs ${chalk.cyan(repo2)}\n`);
      console.log(formatComparisonTable(data1, data2));
      
      const winner = data1.stargazers_count > data2.stargazers_count ? repo1 : repo2;
      console.log(`\n${chalk.bold.green('🏆 Popularity Winner:')} ${chalk.white.bold(winner)}!`);
    } catch (error) {
      spinner.fail(chalk.red(`Error: ${error.message}`));
    }
  });

export default battleCommand;
