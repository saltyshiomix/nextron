const rendererPort = process.env.NEXTRON_RENDERER_PORT

/** @type {import('next').NextConfig} */
export default {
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
}
