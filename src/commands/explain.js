import { Command } from 'commander';
import github from '../services/github.js';
import ai from '../services/ai.js';
import ora from 'ora';
import chalk from 'chalk';

const explainCommand = new Command('explain')
  .description('Use AI to explain what a repository does')
  .argument('<repo>', 'Full name of the repository (e.g., facebook/react)')
  .action(async (repo) => {
    const parts = repo.split('/');
    if (parts.length !== 2) {
      console.log(chalk.red('Error: Please provide repo in "owner/name" format (e.g., facebook/react)'));
      return;
    }

    const [owner, name] = parts;
    const spinner = ora(`Fetching details for ${repo}...`).start();

    try {
      const repoData = await github.getRepoDetails(owner, name);
      
      spinner.text = 'Analyzing project with AI...';
      const explanation = await ai.explainRepo(repoData);
      
      spinner.stop();
      
      console.log(`\n${chalk.bold.white.bgMagenta(` EXPLAINING: ${repo} `)}\n`);
      console.log(explanation);
      console.log(chalk.dim(`\nAI analysis based on README and project metadata.`));
    } catch (error) {
      spinner.fail(chalk.red(`Error: ${error.message}`));
    }
  });

export default explainCommand;
