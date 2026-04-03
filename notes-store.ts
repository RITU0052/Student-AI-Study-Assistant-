'use client'

import { createContext, useContext } from 'react'

export interface Note {
  id: string
  title: string
  content: string
  subject: string
  createdAt: Date
  updatedAt: Date
}

export interface NotesContextType {
  notes: Note[]
  addNote: (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => void
  updateNote: (id: string, note: Partial<Omit<Note, 'id' | 'createdAt' | 'updatedAt'>>) => void
  deleteNote: (id: string) => void
  selectedNote: Note | null
  setSelectedNote: (note: Note | null) => void
}

export const NotesContext = createContext<NotesContextType | null>(null)

export function useNotes() {
  const context = useContext(NotesContext)
  if (!context) {
    throw new Error('useNotes must be used within a NotesProvider')
  }
  return context
}
