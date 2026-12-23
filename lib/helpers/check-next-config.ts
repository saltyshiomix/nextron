import path from 'path'
import { getNextConfig } from './get-next-config'
import { getNextronConfig } from './get-nextron-config'
import * as logger from '../logger'

const cwd = process.cwd()

export const checkNextConfig = async (): Promise<void> => {
  const { output, distDir } = await getNextConfig()

  if (output !== 'export') {
    logger.error(
      'We must export static files so as Electron can handle them. Please set `next.config.js#output` to `export`.'
    )
    process.exit(1)
  }

  if (process.env.NODE_ENV === 'production') {
    const { rendererSrcDir } = await getNextronConfig()
    const rendererDir = path.join(cwd, rendererSrcDir || 'renderer')
    const appDir = path.join(cwd, 'app')

    // Next.js joins `distDir` to the renderer directory
    if (path.resolve(path.join(rendererDir, distDir || '.next')) !== appDir) {
      const expected = path.relative(rendererDir, appDir).replaceAll('\\', '/')
      logger.error(
        `Nextron exports the build results to \`app\` directory, so please set \`distDir\` to \`${expected}\` in the \`next.config.js\`.`
      )
      process.exit(1)
    }
  }
}
