📘 README: RestorationAssistant

RestorationAssistant is a modular, cockpit-grade web application designed to guide users through identity verification, status correction, debt discharge, and document generation. It combines interactive scripts, legal references, and ceremonial flows to support sovereign remedy processes.

🔧 Features

Smart Script & Voice AI: Interactive and audio-based guidance for remedy scenarios.

Identity & Status Module:

Identity Verification scripts

Status Correction checklist and affidavit generator

Discharge & Routing:

Initial Routing call launcher

Refusal Rebuttal script

Tools & Docs:

Document Generator (affidavits, trust declarations)

Endorsement Steps

Legal Reference Library

Notepad for personal notes

🗂️ Folder Structure

src/
├── data/
│   └── content.ts         # Scripts, checklists, legal references
├── views/
│   ├── HomeView.tsx       # Main dashboard
│   ├── StatusView.tsx     # Identity & Status module
│   ├── LetterGeneratorView.tsx
│   └── InteractiveView.tsx
├── App.tsx                # Routing and layout
├── types.ts               # Shared types and interfaces

🚀 Getting Started

Clone the repo

Install dependencies: npm install

Run the app: npm run dev

🛡️ Security Notes

Sensitive data (SSN, BC numbers) should be encrypted or masked.

Document generation includes metadata for provenance.