'use client'

import { useState, useCallback, ReactNode } from 'react'
import { NotesContext, Note } from '@/lib/notes-store'

const sampleNotes: Note[] = [
  {
    id: '1',
    title: 'Introduction to Calculus',
    content: '# Calculus Basics\n\n## Limits\nThe foundation of calculus. A limit describes the value that a function approaches as the input approaches some value.\n\n## Derivatives\nThe derivative measures how a function changes as its input changes.\n\n### Key formulas:\n- Power rule: d/dx(x^n) = nx^(n-1)\n- Chain rule: d/dx[f(g(x))] = f\'(g(x)) · g\'(x)',
    subject: 'Mathematics',
    createdAt: new Date('2026-03-15'),
    updatedAt: new Date('2026-03-20'),
  },
  {
    id: '2',
    title: 'Cell Biology Notes',
    content: '# Cell Structure\n\n## Organelles\n- **Nucleus**: Contains DNA, controls cell activities\n- **Mitochondria**: Powerhouse of the cell, produces ATP\n- **Ribosomes**: Protein synthesis\n- **Endoplasmic Reticulum**: Transport system\n\n## Cell Membrane\nPhospholipid bilayer that controls what enters/exits the cell.',
    subject: 'Biology',
    createdAt: new Date('2026-03-10'),
    updatedAt: new Date('2026-03-18'),
  },
  {
    id: '3',
    title: 'World War II Timeline',
    content: '# WWII Key Events\n\n- **1939**: Germany invades Poland, war begins\n- **1941**: Pearl Harbor attack, US enters war\n- **1944**: D-Day invasion of Normandy\n- **1945**: Victory in Europe (May), Victory over Japan (August)\n\n## Major Turning Points\n1. Battle of Stalingrad\n2. Battle of Midway\n3. D-Day Landings',
    subject: 'History',
    createdAt: new Date('2026-03-05'),
    updatedAt: new Date('2026-03-12'),
  },
]

export function NotesProvider({ children }: { children: ReactNode }) {
  const [notes, setNotes] = useState<Note[]>(sampleNotes)
  const [selectedNote, setSelectedNote] = useState<Note | null>(null)

  const addNote = useCallback((note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newNote: Note = {
      ...note,
      id: crypto.randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    setNotes((prev) => [newNote, ...prev])
    setSelectedNote(newNote)
  }, [])

  const updateNote = useCallback((id: string, updates: Partial<Omit<Note, 'id' | 'createdAt' | 'updatedAt'>>) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id
          ? { ...note, ...updates, updatedAt: new Date() }
          : note
      )
    )
    setSelectedNote((prev) =>
      prev?.id === id ? { ...prev, ...updates, updatedAt: new Date() } : prev
    )
  }, [])

  const deleteNote = useCallback((id: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== id))
    setSelectedNote((prev) => (prev?.id === id ? null : prev))
  }, [])

  return (
    <NotesContext.Provider
      value={{
        notes,
        addNote,
        updateNote,
        deleteNote,
        selectedNote,
        setSelectedNote,
      }}
    >
      {children}
    </NotesContext.Provider>
  )
}
