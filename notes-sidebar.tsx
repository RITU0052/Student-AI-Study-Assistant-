'use client'

import { useState } from 'react'
import { useNotes, Note } from '@/lib/notes-store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Field, FieldLabel, FieldGroup } from '@/components/ui/field'
import { cn } from '@/lib/utils'
import { Plus, FileText, Search, BookOpen, Trash2 } from 'lucide-react'

const subjects = ['Mathematics', 'Biology', 'History', 'Physics', 'Chemistry', 'Literature', 'Computer Science', 'Other']

export function NotesSidebar() {
  const { notes, addNote, deleteNote, selectedNote, setSelectedNote } = useNotes()
  const [searchQuery, setSearchQuery] = useState('')
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [newNote, setNewNote] = useState({ title: '', subject: 'Other' })

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.subject.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleCreateNote = () => {
    if (!newNote.title.trim()) return
    addNote({
      title: newNote.title,
      content: '',
      subject: newNote.subject,
    })
    setNewNote({ title: '', subject: 'Other' })
    setIsCreateOpen(false)
  }

  return (
    <aside className="flex h-full w-72 flex-col border-r border-border bg-sidebar">
      <div className="flex items-center justify-between border-b border-sidebar-border p-4">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-primary" />
          <h2 className="font-semibold text-sidebar-foreground">StudyAI</h2>
        </div>
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button size="icon" variant="ghost" className="h-8 w-8">
              <Plus className="h-4 w-4" />
              <span className="sr-only">New note</span>
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Note</DialogTitle>
            </DialogHeader>
            <FieldGroup className="gap-4">
              <Field>
                <FieldLabel>Title</FieldLabel>
                <Input
                  placeholder="Enter note title..."
                  value={newNote.title}
                  onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
                />
              </Field>
              <Field>
                <FieldLabel>Subject</FieldLabel>
                <select
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  value={newNote.subject}
                  onChange={(e) => setNewNote({ ...newNote, subject: e.target.value })}
                >
                  {subjects.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
              </Field>
              <Button onClick={handleCreateNote} className="w-full">
                Create Note
              </Button>
            </FieldGroup>
          </DialogContent>
        </Dialog>
      </div>

      <div className="p-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-sidebar-accent border-sidebar-border"
          />
        </div>
      </div>

      <ScrollArea className="flex-1 px-3">
        <div className="flex flex-col gap-1 pb-4">
          {filteredNotes.length === 0 ? (
            <p className="px-2 py-8 text-center text-sm text-muted-foreground">
              No notes found
            </p>
          ) : (
            filteredNotes.map((note) => (
              <NoteItem
                key={note.id}
                note={note}
                isSelected={selectedNote?.id === note.id}
                onSelect={() => setSelectedNote(note)}
                onDelete={() => deleteNote(note.id)}
              />
            ))
          )}
        </div>
      </ScrollArea>
    </aside>
  )
}

function NoteItem({
  note,
  isSelected,
  onSelect,
  onDelete,
}: {
  note: Note
  isSelected: boolean
  onSelect: () => void
  onDelete: () => void
}) {
  return (
    <button
      onClick={onSelect}
      className={cn(
        'group flex w-full items-start gap-3 rounded-lg p-3 text-left transition-colors',
        isSelected
          ? 'bg-sidebar-accent text-sidebar-accent-foreground'
          : 'hover:bg-sidebar-accent/50 text-sidebar-foreground'
      )}
    >
      <FileText className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{note.title}</p>
        <p className="text-xs text-muted-foreground">{note.subject}</p>
      </div>
      <Button
        size="icon"
        variant="ghost"
        className="h-6 w-6 shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
        onClick={(e) => {
          e.stopPropagation()
          onDelete()
        }}
      >
        <Trash2 className="h-3 w-3 text-destructive" />
        <span className="sr-only">Delete note</span>
      </Button>
    </button>
  )
}
