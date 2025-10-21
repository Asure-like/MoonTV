# WeChat Mini Program: Family Menu (TypeScript)

A starter scaffold for a WeChat Mini Program built with TypeScript. It includes:

- Base project structure (app.ts/json/wxss)
- Main package pages: Home, Dishes, Profile
- Subpackages: Social, Order
- Shared UI components: Button, Card, Image Uploader (placeholders)
- TypeScript configuration
- ESLint + Prettier scripts

Getting started:

1. Open the `packages/weapp-family-menu` folder in WeChat DevTools.
2. If prompted, select `project.config.json` as the project config.
3. Run `pnpm --filter weapp-family-menu lint` or from this folder `pnpm run lint` to lint files.
4. (Optional) Run `pnpm --filter weapp-family-menu typecheck` to run TypeScript checks.

Folder layout:

- app.ts / app.json / app.wxss: global app entry and styles
- pages: main package pages (home, dishes, profile)
- subpackages: lazy-loaded sections (social, order)
- components/ui: shared reusable UI components
- project.config.json: WeChat DevTools project settings
- tsconfig.json: TypeScript configuration
- .eslintrc.js / .prettierrc.js: linting/formatting configs specific to this package
