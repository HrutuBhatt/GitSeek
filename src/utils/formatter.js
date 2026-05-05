import Table from 'cli-table3';
import chalk from 'chalk';

/**
 * Format a list of repositories into a table
 */
export const formatRepoTable = (repos) => {
  const table = new Table({
    head: [
      chalk.cyan('Name'),
      chalk.cyan('Language'),
      chalk.cyan('Stars'),
      chalk.cyan('Description')
    ],
    colWidths: [30, 15, 10, 50],
    wordWrap: true
  });

  repos.forEach(repo => {
    table.push([
      chalk.white.bold(repo.full_name),
      repo.language || 'N/A',
      chalk.yellow(repo.stargazers_count.toLocaleString()),
      repo.description || 'No description'
    ]);
  });

  return table.toString();
};

/**
 * Format a list of issues into a table
 */
export const formatIssueTable = (issues) => {
  const table = new Table({
    head: [
      chalk.cyan('ID'),
      chalk.cyan('Title'),
      chalk.cyan('Labels'),
      chalk.cyan('Repository')
    ],
    colWidths: [10, 50, 25, 20],
    wordWrap: true
  });

  issues.forEach(issue => {
    const labels = issue.labels.map(l => l.name).join(', ');
    const repoName = issue.repository_url.split('/').slice(-2).join('/');
    
    table.push([
      `#${issue.number}`,
      chalk.white.bold(issue.title),
      chalk.dim(labels || 'none'),
      chalk.green(repoName)
    ]);
  });

  return table.toString();
};

/**
 * Format user profile and top repos
 */
export const formatUserProfile = (user) => {
  let output = `\n${chalk.bold.white.bgBlue(` USER PROFILE: ${user.login} `)}\n`;
  
  if (user.name) output += `${chalk.bold(user.name)}\n`;
  if (user.bio) output += `${chalk.italic(user.bio)}\n`;
  
  output += `\n${chalk.cyan('📊 Stats:')}`;
  output += `\n  Repos:     ${chalk.yellow(user.public_repos)}`;
  output += `\n  Followers: ${chalk.yellow(user.followers)}`;
  output += `\n  Following: ${chalk.yellow(user.following)}`;
  
  if (user.location) output += `\n  Location:  ${chalk.dim(user.location)}`;
  if (user.blog) output += `\n  Website:   ${chalk.blue(user.blog)}`;

  output += `\n\n${chalk.cyan('🚀 Top Repositories:')}\n`;
  
  user.top_repos.forEach(repo => {
    output += `  ${chalk.bold.white(repo.name)} ${chalk.dim(`(${repo.language || 'N/A'})`)}\n`;
    output += `  ${chalk.yellow('★')} ${repo.stargazers_count}  ${chalk.dim(repo.description || '')}\n\n`;
  });

  return output;
};

/**
 * Format comparison between two repositories
 */
export const formatComparisonTable = (repo1, repo2) => {
  const table = new Table({
    head: ['', chalk.bold.cyan(repo1.full_name), chalk.bold.cyan(repo2.full_name)],
    colWidths: [20, 40, 40],
    wordWrap: true
  });

  const compare = (val1, val2, format = (v) => v) => {
    if (typeof val1 === 'number' && typeof val2 === 'number') {
      if (val1 > val2) return [chalk.green.bold(format(val1)), format(val2)];
      if (val2 > val1) return [format(val1), chalk.green.bold(format(val2))];
    }
    return [format(val1), format(val2)];
  };

  const [s1, s2] = compare(repo1.stargazers_count, repo2.stargazers_count, (v) => v.toLocaleString());
  const [f1, f2] = compare(repo1.forks_count, repo2.forks_count, (v) => v.toLocaleString());
  const [i1, i2] = compare(repo1.open_issues_count, repo2.open_issues_count);

  table.push(
    ['Description', repo1.description || 'N/A', repo2.description || 'N/A'],
    ['Language', repo1.language || 'N/A', repo2.language || 'N/A'],
    ['Stars ★', s1, s2],
    ['Forks 🍴', f1, f2],
    ['Open Issues 🐞', i1, i2],
    ['Created At', new Date(repo1.created_at).toLocaleDateString(), new Date(repo2.created_at).toLocaleDateString()],
    ['Last Updated', new Date(repo1.updated_at).toLocaleDateString(), new Date(repo2.updated_at).toLocaleDateString()]
  );

  return table.toString();
};
