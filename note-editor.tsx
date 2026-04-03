'use client'

import { useState, useEffect } from 'react'
import { useNotes } from '@/lib/notes-store'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { FileText } from 'lucide-react'

export function NoteEditor() {
  const { selectedNote, updateNote } = useNotes()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  useEffect(() => {
    if (selectedNote) {
      setTitle(selectedNote.title)
      setContent(selectedNote.content)
    }
  }, [selectedNote])

  const handleTitleChange = (value: string) => {
    setTitle(value)
    if (selectedNote) {
      updateNote(selectedNote.id, { title: value })
    }
  }

  const handleContentChange = (value: string) => {
    setContent(value)
    if (selectedNote) {
      updateNote(selectedNote.id, { content: value })
    }
  }

  if (!selectedNote) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
        <div className="rounded-full bg-muted p-4">
          <FileText className="h-8 w-8 text-muted-foreground" />
        </div>
        <div>
          <h3 className="text-lg font-medium text-foreground">No Note Selected</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Select a note from the sidebar or create a new one to get started
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col p-6">
      <div className="mb-4 flex items-center gap-3">
        <span className="rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
          {selectedNote.subject}
        </span>
        <span className="text-xs text-muted-foreground">
          Last updated: {selectedNote.updatedAt.toLocaleDateString()}
        </span>
      </div>
      <Input
        value={title}
        onChange={(e) => handleTitleChange(e.target.value)}
        className="mb-4 border-none bg-transparent text-2xl font-bold placeholder:text-muted-foreground focus-visible:ring-0 p-0 h-auto"
        placeholder="Note title..."
      />
      <Textarea
        value={content}
        onChange={(e) => handleContentChange(e.target.value)}
        className="flex-1 resize-none border-none bg-transparent text-sm leading-relaxed placeholder:text-muted-foreground focus-visible:ring-0 p-0"
        placeholder="Start writing your notes... (Markdown supported)"
      />
    </div>
  )
}
