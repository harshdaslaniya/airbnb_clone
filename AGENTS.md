# Airbnb Listing Clone — Development Rules

## Objective

Build a pixel-accurate and behaviorally accurate clone of the provided Airbnb listing reference.

Reference URL:

https://airbnb-clone-umber-two.vercel.app

The reference implementation is the single source of truth.

## Primary Requirements

The implementation must match the reference in:

1. Layout
2. Spacing
3. Typography
4. Colors
5. Borders
6. Border radius
7. Shadows
8. Icons
9. Images/assets
10. Responsive behavior
11. Hover states
12. Focus states
13. Click interactions
14. Modals/popovers
15. Scrolling behavior
16. Keyboard accessibility

## Development Principles

* Do not redesign the page.
* Do not "improve" the UI unless explicitly requested.
* Do not invent UI that does not exist in the reference.
* Prefer reproducing the reference over applying generic Airbnb design conventions.
* Measure visual differences rather than relying on assumptions.
* Reuse components where behavior or structure is repeated.
* Avoid unnecessary abstraction.
* Keep components small and understandable.
* Do not introduce a UI library unless required.
* Do not replace icons with emoji.
* Use semantic HTML where appropriate.
* Maintain keyboard accessibility.

## Visual Accuracy

When implementing a component:

1. Inspect the corresponding reference section.
2. Identify dimensions, spacing, typography, colors and states.
3. Implement it.
4. Compare the implementation against the reference.
5. Fix the largest visual differences first.

Do not consider a component complete simply because it looks approximately correct.

## Responsive Design

The page must be tested at:

* Desktop
* Tablet
* Mobile

Do not assume that desktop CSS can simply scale down.

Inspect the reference at different viewport widths and reproduce its actual responsive behavior.

## Interaction Requirements

Every interactive element in the reference must behave similarly in the clone.

Examples:

* Buttons
* Navigation controls
* Image gallery
* Date selection
* Guest selection
* Reservation controls
* Modals
* Dropdowns
* Close buttons
* Back/forward controls

Interactive elements must also support keyboard navigation where appropriate.

## Accessibility

Use:

* Semantic HTML
* Accessible button elements
* Proper labels
* Keyboard navigation
* Visible focus states
* Appropriate ARIA attributes where necessary
* Correct dialog/modal semantics

Do not use clickable `<div>` elements when a semantic element exists.

## State Management

Do not introduce Redux or another global state library unless the application actually requires it.

Prefer:

* React state
* Context only when shared state genuinely requires it
* Component-local state for isolated interactions

## Data

Keep listing information separate from presentation components.

Example:

src/data/listing.js

Components should consume data rather than hardcoding repeated listing information throughout the UI.

## Code Quality

Use:

* Clear component names
* Consistent naming
* Small focused components
* No duplicated complex logic
* No unnecessary dependencies
* No dead code
* No console errors

## AI Development Rules

Before modifying code:

1. Inspect the existing project.
2. Understand the current architecture.
3. Identify the relevant component.
4. Make the smallest change required.
5. Verify the result.

Do not rewrite unrelated files.

Do not create placeholder implementations when the reference behavior is known.

## Validation

After implementing a section, compare it against the reference.

Check:

* Position
* Width
* Height
* Margins
* Padding
* Font size
* Font weight
* Line height
* Color
* Border
* Radius
* Shadow
* Icon size
* Image cropping
* Responsive behavior

Fix visual mismatches before moving to the next major section.

## Completion Criteria

The task is complete only when:

* The page visually matches the reference closely.
* All major interactions work.
* Responsive layouts match.
* Keyboard navigation works.
* There are no obvious console/runtime errors.
* Major visual differences have been manually verified.
