# Contributing to ARGUS

Thanks for your interest in improving ARGUS. This project is a frontend-only
cybersecurity intelligence demo, and contributions that keep it clean,
accessible, and honest about its simulated nature are especially welcome.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Before you open a pull request

- Run the checks and make sure they pass:
  - `npm run typecheck`
  - `npm run build`
- Keep changes focused. One logical change per pull request.
- Match the existing code style: TypeScript, functional components, the shared
  UI primitives in `src/components/ui`, and the Tailwind design tokens.
- Do not introduce new dependencies without a clear, justified reason.
- Do not present simulated data as real intelligence.

## Code guidelines

- Prefer editing existing components over creating parallel ones.
- Reuse the shared primitives (`Panel`, `Badge`, `Button`, `Modal`, `Input`,
  `Select`, `Tooltip`, `Toast`) instead of re-implementing them.
- Keep accessibility in mind: label icon-only buttons, keep focus states
  visible, and use semantic elements where possible.
- Use the existing color tokens (`accent`, `critical`, `warning`, `success`,
  `iris`) rather than hard-coded hex values in new UI.

## Reporting bugs

Open an issue describing what you expected, what happened, and the steps to
reproduce. For security issues, follow `SECURITY.md` instead of a public issue.

## License

By contributing, you agree that your contributions are licensed under the MIT
License.