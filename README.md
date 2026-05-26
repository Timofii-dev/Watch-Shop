# Watch Shop

React + TypeScript + Vite storefront prepared for GitHub Pages.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

The build output is created in `dist`.

## GitHub Pages Deployment

This repository includes `.github/workflows/deploy.yml`.

1. Push the project to GitHub.
2. Open repository settings.
3. Go to `Pages`.
4. Set `Source` to `GitHub Actions`.
5. Push to the `main` branch or run the workflow manually from the `Actions` tab.

The Vite config uses `base: './'`, so the site works under a GitHub Pages project path such as `/Watch-Shop/` without hardcoding the repository name.

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
