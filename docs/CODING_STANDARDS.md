# Coding standards

These conventions guide future changes. See [architecture](ARCHITECTURE.md) for the existing implementation and [development](DEVELOPMENT.md) for checks.

## TypeScript and React

- Keep strict typing. Narrow unknown inputs and use explicit types at component and module boundaries. Avoid blanket type or lint suppressions.
- Use PascalCase components, camelCase variables and descriptive names. Keep framework file conventions. Prefer named exports for reusable components and default exports for route entries.
- Colocate route-specific UI and data. Extract shared modules when consumers need them. Use relative imports for neighbors and the configured alias for distant modules.
- Default to Server Components. Put browser APIs, event-driven state and rendering behind the smallest practical client boundary. Prefer native controls when they cover the interaction.

## Interface

- Use Tailwind for layout and common styling. Keep shared tokens, responsive effects and complex selectors in CSS. Follow existing two-space indentation, double quotes and semicolons in TypeScript.
- Use semantic headings, landmarks, labels and real destinations. Preserve keyboard access, focus indicators, readable contrast and reduced-motion behavior. Give meaningful visuals accessible descriptions and hide decorative icons from assistive technology.
- Describe concept features accurately. Keep the current preview usable until an approved replacement is ready.

## Future scene work

- Use stable seat IDs for selection, information and camera views. Avoid copying the same selection into multiple stores.
- Clean up controls, listeners and owned graphics resources on unmount. Profile repeated seats and frame updates before optimizing.
- Extend the Node seat tests when mapping or selection changes. Cover camera targets as they are added and verify the complete viewing journey in a browser.

Keep reviews focused on the requested behavior. Update the guide that owns a changed fact and link to it elsewhere.
