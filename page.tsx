'use client'

import { useState } from 'react'
import { NotesProvider } from '@/components/notes-provider'
import { NotesSidebar } from '@/components/notes-sidebar'
import { NoteEditor } from '@/components/note-editor'
import { ChatInterface } from '@/components/chat-interface'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { MessageSquare, FileText, Menu, BookOpen } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function StudyAssistantPage() {
  const [activeTab, setActiveTab] = useState<'chat' | 'notes'>('chat')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <NotesProvider>
      <div className="flex h-screen bg-background">
        {/* Desktop Sidebar */}
        <div className="hidden md:block">
          <NotesSidebar />
        </div>

        {/* Mobile Sidebar */}
        <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
          <SheetContent side="left" className="w-72 p-0">
            <NotesSidebar />
          </SheetContent>
        </Sheet>

        {/* Main Content */}
        <main className="flex flex-1 flex-col overflow-hidden">
          {/* Mobile Header */}
          <header className="flex items-center justify-between border-b border-border px-4 py-3 md:hidden">
            <div className="flex items-center gap-3">
              <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-9 w-9">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle sidebar</span>
                  </Button>
                </SheetTrigger>
              </Sheet>
              <div className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                <span className="font-semibold text-foreground">StudyAI</span>
              </div>
            </div>
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'chat' | 'notes')}>
              <TabsList className="h-9">
                <TabsTrigger value="chat" className="h-7 px-3">
                  <MessageSquare className="mr-1.5 h-3.5 w-3.5" />
                  Chat
                </TabsTrigger>
                <TabsTrigger value="notes" className="h-7 px-3">
                  <FileText className="mr-1.5 h-3.5 w-3.5" />
                  Notes
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </header>

          {/* Desktop Layout */}
          <div className="hidden flex-1 md:grid md:grid-cols-2">
            <div className="border-r border-border">
              <NoteEditor />
            </div>
            <div>
              <ChatInterface />
            </div>
          </div>

          {/* Mobile Layout */}
          <div className="flex-1 md:hidden">
            <div className={cn(activeTab === 'notes' ? 'flex h-full' : 'hidden')}>
              <NoteEditor />
            </div>
            <div className={cn(activeTab === 'chat' ? 'flex h-full' : 'hidden')}>
              <div className="w-full">
                <ChatInterface />
              </div>
            </div>
          </div>
        </main>
      </div>
    </NotesProvider>
  )
}
