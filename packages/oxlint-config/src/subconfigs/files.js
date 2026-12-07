export const configFiles = ['**/*.config.{c,m,}{js,ts}', '**/.*rc.{c,m,}{js,ts}']

export const commonjsFiles = ['**/*.c{js,ts}']

export const tsFiles = ['**/*.{c,m,}ts{x,}']

export const dtsFiles = ['**/*.d.{c,m,}ts']

export const moduleFiles = ['**/*.m{js,ts}']

export const specFiles = ['**/*.spec.{js,ts}{x,}']

export const mockFiles = ['**/*.mock.{js,ts}{x,}']

export const testFiles = [...specFiles, ...mockFiles]

export const storiesFiles = ['**/*.stories.{js,ts}{x,}', '.storybook/**/*']

export const jsxFiles = ['**/*.{js,ts}x']

export const hooksFiles = ['**/hooks.{js,ts}', '**/hooks/**/*.{js,ts}{x,}']

export const reactFiles = [...jsxFiles, ...hooksFiles]

export function not(files) {
  return files.map(file => `!${file}`)
}
