# Changelog

## [UNRELEASED]
### Fixed
- Installed @mui/material dependency.
- Missing `@emotion/react` and `@emotion/styled` dependencies. These need to be installed.

## [0.5.0] - 2025-12-03

### Added
- Implemented a new "Cockpit" layout with a sidebar and a main panel.
- Implemented the "Legal Resources" module.
- Implemented the "Transparency Mode".
- Implemented the "Risk Mapper".
- Updated the "Affidavit Generator" with new affidavit types.

### Changed
- Replaced Material-UI with Tailwind CSS.
- Updated all the components to use Tailwind CSS classes.

## [0.4.0] - 2025-12-03

### Added
- Added guidance on obtaining the long-form birth certificate.
- Added a new checklist for obtaining the long-form birth certificate.
- Updated the `AppContext` to include the new checklist.
- Updated the `StatusView` to include a new "Long-Form BC" tab.
- Updated the `InteractiveView` to reflect the new tab structure.

## [0.3.0] - 2025-12-03

### Added
- Implemented the "Hidden Identifiers" module.
- Added `FILE_NUMBER_STEPS` and `CUSIP_STEPS` checklists to `data/content.ts`.
- Added "CUSIP Retrieval Guide" and "Registration Number Guide" to `FORM_GUIDES`.
- Created a `HiddenIdentifiers` component to display the new checklists.
- Updated the `InteractiveView` to include scripted Q&A.
- Updated the `LetterGeneratorView` and `AffidavitForm` to allow the affidavit templates to reference the CUSIP and file/registration numbers.
- Updated the `PRD.txt` file to include the "Hidden Identifiers Module" section.

### Changed
- Updated the `AppContext` to include the new checklists.
- Updated the `Forms` component to include the `HiddenIdentifiers` component.

## [0.2.0] - 2025-12-03

### Added
- Fleshed out the content in `src/data/content.ts`.
- Created content for the scripts.
- Added detailed guides for the forms.
- Expanded the legal references.
- Implemented a simple interactive script for the "SSN Verification" process.
- Added a "Notepad" feature.
- Started implementing the "Discharge & Routing" module.

### Changed
- Improved the UI/UX of the application using Material-UI.
- Updated the `StatusView` to use Material-UI `Tabs`.
- Updated the `Checklist` component to use Material-UI `List`.
- Updated the `LetterGeneratorView` and its sub-components to use Material-UI components.
- Wrapped the `App` component with `AppProvider` and `NotepadProvider`.

## [0.1.0] - 2025-12-03

### Added
- Initial scaffolding of the React application.
- Created the basic folder structure.
- Implemented the `HomeView`, `StatusView`, `LetterGeneratorView`, and `InteractiveView` components.
- Set up a simple routing solution.
- Added content for the application.

### Changed
- Refactored `StatusView` and `LetterGeneratorView` into smaller components.
- Introduced React Context for state management.
- Improved styling with CSS modules.
- Added a placeholder for encryption/masking of sensitive data.