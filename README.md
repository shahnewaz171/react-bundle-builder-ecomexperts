# Security System Bundle Builder

A responsive four-step bundle builder with a live security-system summary. 

## Run locally

Requires Node.js and pnpm.

```sh
pnpm install
pnpm run dev
```

`pnpm run dev` runs the configured `predev` lint and TypeScript checks first.

Other useful commands:

```sh
pnpm run build
pnpm run preview
pnpm run lint
```

## Behavior and decisions

- The first step opens on load. The remaining steps show the preselected plan, sensors, and protection items from the design and do not add extra controls.
- Each accordion step can be opened or collapsed, and the “Next” button moves to the following step. The camera count reflects distinct camera products selected.
- Product cards and initial selections come from `src/data/security-system-bundle.json`. Each variant tracks its quantity separately, while the review panel shows every variant with a positive quantity.
- Card and review-panel quantity controls stay in sync. Selected cards get a highlighted border, and the required sensor keeps a disabled quantity control.
- The review panel updates totals and savings as quantities change.
- “Save my system for later” stores the bundle in the `bundle-builder-configuration` local-storage key and restores it after a reload.

## Tradeoffs

- I kept shared selection state in `BundleBuilderContext` instead of adding a state library, since this is a single-page prototype.
- The catalog uses local JSON rather than a backend, which keeps setup simple but is not designed for managing a changing production catalog.
- On smaller screens, the review panel moves below the accordion so the controls remain usable instead of squeezing the desktop side-by-side layout.

## Project layout

```text
public/
└── assets/
    ├── images/            # Product, variant, and guarantee images
    └── svg/               # Interface and plan icons
src/
├── components/
│   ├── context/         # Shared bundle state
│   ├── review-panel/    # Live summary and totals
│   ├── step-accordions/ # Accordion and product controls
│   ├── core/            # Toast/notification provider
│   └── ui/              # Reusable buttons and images
├── data/                # Initial bundle JSON
├── helpers/             # State preparation, persistence, and price calculations
├── utils/               # Tailwind class merging and saved-state validation
├── App.tsx
└── main.tsx
```
