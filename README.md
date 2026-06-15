# Notes App

A small React + TypeScript application for managing a list of notes. Users can add notes, delete notes, and view all saved notes. Data is stored in React state only (no backend or database).

## Features

- Add a note with title and content
- Delete individual notes
- View all saved notes with timestamps
- TypeScript interfaces for note models
- Functional components with `useState`

## Requirements

- Node.js 18 or newer
- npm

## Launch instructions

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open the URL shown in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  types.ts              # Note and NewNote interfaces
  App.tsx               # Main state and handlers
  components/
    NoteForm.tsx        # Add note form
    NoteList.tsx        # Notes list container
    NoteItem.tsx        # Single note card
```
