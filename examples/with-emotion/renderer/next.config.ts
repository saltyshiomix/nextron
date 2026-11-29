import { NextConfig } from 'next'

const rendererPort = process.env.NEXTRON_RENDERER_PORT

const config: NextConfig = {
  output: 'export',
  distDir:
    process.env.NODE_ENV === 'production'
      ? '../app'
      : rendererPort
        ? `.next-${rendererPort}`
        : '.next',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  compiler: {
    emotion: true,
  },
}

export default config
