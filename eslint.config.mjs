import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTypescript from 'eslint-config-next/typescript'

export default [
  ...nextVitals,
  ...nextTypescript,
  { ignores: ['.next/**', 'node_modules/**', 'deploy-citadelle/**', 'chapelle-digitale/**'] },
  { rules: { 'react/no-unescaped-entities': 'off' } },
]
