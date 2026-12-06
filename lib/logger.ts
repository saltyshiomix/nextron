import chalk from 'chalk'

export const info = (text: string) => {
  console.log(chalk.cyan(`[nextron] ${text}`))
}

export const warn = (text: string) => {
  console.log(`${chalk.cyan('[nextron]')} ${chalk.yellow(text)}`)
}

export const error = (message: string) => {
  console.log(`${chalk.cyan('[nextron]')} ${chalk.red(message)}`)
}
