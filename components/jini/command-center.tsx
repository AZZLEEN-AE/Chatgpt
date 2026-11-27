'use client'

import { useMemo, useState, type FormEvent, type KeyboardEvent } from 'react'
import {
  Activity,
  ArrowDown,
  ArrowUp,
  Bell,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Circle,
  Command,
  FileCode2,
  FolderKanban,
  Gauge,
  Layers3,
  Menu,
  MessageSquare,
  MoreHorizontal,
  Plus,
  Search,
  Send,
  Settings2,
  ShieldCheck,
  Sparkles,
  SquarePen,
  X,
} from 'lucide-react'

type Message = { id: string; role: 'user'; content: string; time: string }
type Conversation = { id: string; title: string; messages: Message[]; updatedAt: string }
type SectionId = 'chat' | 'activity' | 'tasks' | 'approvals' | 'memory' | 'workspace'

const navigation: { id: SectionId; label: string; icon: typeof MessageSquare }[] = [
  { id: 'chat', label: 'Chat', icon: MessageSquare },
  { id: 'activity', label: 'Activity', icon: Activity },
  { id: 'tasks', label: 'Tasks', icon: Circle },
  { id: 'approvals', label: 'Approvals', icon: ShieldCheck },
  { id: 'memory', label: 'Memory', icon: BookOpen },
  { id: 'workspace', label: 'Workspace', icon: FolderKanban },
]

const setupTasks = [
  'Connect an AI model',
  'Create your first project',
  'Choose what JINI can remember',
]

function BrandMark({ small = false }: { small?: boolean }) {
  return (
    <span className={`brand-mark${small ? ' brand-mark-small' : ''}`} aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
    </span>
  )
}

function SectionTitle({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="section-title">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="section-description">{description}</p>
    </div>
  )
}

function ConversationSidebar({
  activeSection,
  conversations,
  activeConversationId,
  onNavigate,
  onNewConversation,
  onSelectConversation,
  open,
  onClose,
}: {
  activeSection: SectionId
  conversations: Conversation[]
  activeConversationId: string | null
  onNavigate: (section: SectionId) => void
  onNewConversation: () => void
  onSelectConversation: (id: string) => void
  open: boolean
  onClose: () => void
}) {
  return (
    <>
      {open && <button className="mobile-scrim" onClick={onClose} aria-label="Close navigation" />}
      <aside className={`sidebar${open ? ' sidebar-open' : ''}`} aria-label="Main navigation">
        <div className="sidebar-brand">
          <BrandMark />
          <span className="brand-name">jini<span className="brand-period">.</span></span>
          <button className="icon-button sidebar-collapse" aria-label="Close navigation" onClick={onClose}>
            <X />
          </button>
        </div>

        <button className="new-chat-button" onClick={onNewConversation}>
          <SquarePen />
          <span>New conversation</span>
          <kbd>⌘ K</kbd>
        </button>

        <button className="search-button" onClick={() => document.getElementById('jini-composer')?.focus()}>
          <Search />
          <span>Search</span>
          <kbd>⌘ /</kbd>
        </button>

        <div className="nav-group">
          <p className="nav-label">Your workspace</p>
          {navigation.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={`nav-item${activeSection === id ? ' nav-item-active' : ''}`}
              onClick={() => {
                onNavigate(id)
                onClose()
              }}
              aria-current={activeSection === id ? 'page' : undefined}
            >
              <Icon />
              <span>{label}</span>
              {id === 'approvals' && <span className="nav-count">0</span>}
            </button>
          ))}
        </div>

        <div className="conversation-list">
          <div className="list-heading">
            <p className="nav-label">Recent conversations</p>
            <button className="tiny-icon-button" aria-label="Start a new conversation" onClick={onNewConversation}>
              <Plus />
            </button>
          </div>
          {conversations.length ? (
            <div className="conversation-items">
              {conversations.map((conversation) => (
                <button
                  key={conversation.id}
                  className={`conversation-item${activeConversationId === conversation.id ? ' conversation-active' : ''}`}
                  onClick={() => {
                    onSelectConversation(conversation.id)
                    onNavigate('chat')
                    onClose()
                  }}
                >
                  <MessageSquare />
                  <span>{conversation.title}</span>
                </button>
              ))}
            </div>
          ) : (
            <p className="sidebar-empty">Your conversations will appear here.</p>
          )}
        </div>

        <div className="sidebar-footer">
          <button className="profile-button" onClick={() => onNavigate('workspace')}>
            <span className="profile-avatar">J</span>
            <span className="profile-copy"><strong>JINI workspace</strong><small>Personal workspace</small></span>
            <MoreHorizontal />
          </button>
          <div className="connection-footnote"><span /> AI model not connected</div>
        </div>
      </aside>
    </>
  )
}

function MasterAgentCard() {
  return (
    <section className="master-card" aria-labelledby="master-agent-title">
      <div className="master-card-top">
        <span className="master-orb"><BrandMark small /></span>
        <span className="status-pill"><span /> Idle</span>
      </div>
      <div>
        <p className="eyebrow">Your command centre</p>
        <h2 id="master-agent-title">Master Agent</h2>
        <p className="master-description">Your central AI workspace, ready to connect.</p>
      </div>
      <div className="master-card-bottom">
        <span><Gauge /> Model</span>
        <strong>Not connected</strong>
      </div>
    </section>
  )
}

function WorkspacePanel({
  activeSection,
  onNavigate,
  open,
  onClose,
}: {
  activeSection: SectionId
  onNavigate: (section: SectionId) => void
  open: boolean
  onClose: () => void
}) {
  return (
    <aside className={`workspace-panel${open ? ' workspace-panel-open' : ''}`} aria-label="Workspace overview">
      <div className="panel-heading">
        <div><p className="eyebrow">JINI workspace</p><h2>Overview</h2></div>
        <button className="icon-button panel-close" onClick={onClose} aria-label="Close workspace panel"><X /></button>
      </div>
      <MasterAgentCard />

      <section className="panel-section">
        <div className="panel-section-heading"><h3>Activity</h3><span className="muted-count">0</span></div>
        <button className="quiet-link" onClick={() => onNavigate('activity')}>View activity <ArrowUp /></button>
        <div className="empty-mini"><span className="empty-mini-icon"><Activity /></span><p>No agent activity yet</p><small>Activity will appear when connected tools are used.</small></div>
      </section>

      <section className="panel-section tasks-preview">
        <div className="panel-section-heading"><h3>Tasks</h3><button className="tiny-icon-button" aria-label="View tasks" onClick={() => onNavigate('tasks')}><ChevronRight /></button></div>
        <div className="task-progress"><span>Getting started</span><span>0 of 3</span></div>
        <div className="progress-track"><span /></div>
        <button className="quiet-link" onClick={() => onNavigate('tasks')}>Open task list <ArrowUp /></button>
      </section>

      <button className={`approval-card${activeSection === 'approvals' ? ' approval-card-active' : ''}`} onClick={() => onNavigate('approvals')}>
        <span className="approval-icon"><Bell /></span>
        <span className="approval-copy"><strong>Approvals</strong><small>Nothing needs your attention</small></span>
        <span className="approval-count">0</span>
      </button>

      <div className="panel-bottom-note"><ShieldCheck /><span>Actions will always ask before they run.</span></div>
    </aside>
  )
}

function ChatView({
  conversation,
  onSend,
}: {
  conversation: Conversation | null
  onSend: (text: string) => void
}) {
  const [draft, setDraft] = useState('')
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    onSend(text)
    setDraft('')
  }
  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      if (event.nativeEvent.isComposing || event.keyCode === 229) return
      event.preventDefault()
      event.currentTarget.form?.requestSubmit()
    }
  }

  return (
    <div className="chat-view">
      <div className="chat-topbar">
        <div className="chat-breadcrumb"><span>Workspace</span><ChevronRight /><strong>{conversation?.title ?? 'New conversation'}</strong></div>
        <button className="icon-button chat-options" aria-label="Conversation options"><MoreHorizontal /></button>
      </div>
      <div className={`chat-content${conversation?.messages.length ? ' chat-content-active' : ''}`}>
        {conversation?.messages.length ? (
          <div className="message-thread" aria-live="polite">
            <div className="thread-date">Today</div>
            {conversation.messages.map((message) => (
              <article className="message-row" key={message.id}>
                <span className="message-avatar">You</span>
                <div className="message-body"><div className="message-meta"><strong>You</strong><time>{message.time}</time></div><p>{message.content}</p><span className="not-sent-note">Saved in this session · Not sent to an AI model</span></div>
              </article>
            ))}
          </div>
        ) : (
          <div className="welcome-block">
            <span className="welcome-symbol"><BrandMark /></span>
            <p className="eyebrow">A calmer way to work with AI</p>
            <h1>Good to have you here<span>.</span></h1>
            <p className="welcome-copy">One thoughtful workspace for ideas, projects, and the work you want to move forward.</p>
            <div className="connection-notice"><span className="notice-dot" /><div><strong>Your Master Agent is idle</strong><p>Connect an AI model to start a conversation. Nothing will be sent until then.</p></div></div>
            <div className="prompt-suggestions" aria-label="Suggested prompts">
              <button onClick={() => setDraft('Help me plan a new project')}><span><Layers3 /></span><span><strong>Plan a project</strong><small>Break a big idea into clear steps</small></span><ChevronRight /></button>
              <button onClick={() => setDraft('Help me think through an idea')}><span><Sparkles /></span><span><strong>Explore an idea</strong><small>Make space for a fresh perspective</small></span><ChevronRight /></button>
            </div>
          </div>
        )}
      </div>
      <div className="composer-area">
        <form className="composer" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="jini-composer">Message JINI</label>
          <textarea
            id="jini-composer"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Write a message…"
            rows={2}
          />
          <div className="composer-toolbar">
            <div className="composer-context"><span className="composer-orb"><BrandMark small /></span><span>Master Agent</span><ChevronDown /><span className="composer-divider" /><span className="composer-mode">Session only</span></div>
            <div className="composer-actions"><span className="enter-hint">↵ to send</span><button className="send-button" type="submit" disabled={!draft.trim()} aria-label="Add message to this session"><Send /></button></div>
          </div>
        </form>
        <p className="composer-disclaimer">Messages stay in this browser session. An AI model is not connected.</p>
      </div>
    </div>
  )
}

function ActivityView() {
  return <div className="section-view"><SectionTitle eyebrow="Your workspace / Activity" title="Activity" description="A clear record of what your agents and connected tools do." /><div className="feature-empty"><span className="feature-empty-icon"><Activity /></span><h2>No activity yet</h2><p>When you connect an AI model or tools, their real activity will be recorded here. Nothing has run in this workspace.</p><span className="local-state-tag"><span /> Waiting for a connection</span></div></div>
}

function TasksView({ completed, onToggle }: { completed: boolean[]; onToggle: (index: number) => void }) {
  const doneCount = completed.filter(Boolean).length
  return <div className="section-view"><SectionTitle eyebrow="Your workspace / Tasks" title="A good place to begin." description="A small checklist for setting up JINI. Checkboxes update only in this open browser session." /><div className="setup-card"><div className="setup-card-heading"><div><span className="eyebrow">Getting started</span><h2>Your workspace setup</h2></div><span className="setup-count">{doneCount} / {setupTasks.length}</span></div><div className="task-list">{setupTasks.map((task, index) => <button className={`setup-task${completed[index] ? ' setup-task-done' : ''}`} key={task} onClick={() => onToggle(index)} aria-pressed={completed[index]}><span className="task-checkbox">{completed[index] && <Check />}</span><span>{task}</span><ChevronRight /></button>)}</div><p className="local-state-tag"><span /> Checklist is local to this session</p></div></div>
}

function ApprovalsView() {
  return <div className="section-view"><SectionTitle eyebrow="Your workspace / Approvals" title="You’re in control." description="Review actions before an agent takes them. JINI should always ask first." /><div className="feature-empty approval-empty"><span className="feature-empty-icon"><ShieldCheck /></span><h2>No pending approvals</h2><p>There are no connected agents or tools requesting permission. Requests will show here when integrations are configured.</p><span className="local-state-tag"><span /> Nothing is waiting</span></div></div>
}

function MemoryView() {
  return <div className="section-view"><SectionTitle eyebrow="Your workspace / Memory" title="Memory, on your terms." description="A future home for the context you choose to keep across conversations." /><div className="memory-grid"><article className="memory-card"><span className="feature-empty-icon"><BookOpen /></span><h2>No saved memories</h2><p>Persistent memory is not connected. Nothing from this session is being retained.</p></article><article className="memory-card memory-card-muted"><span className="eyebrow">Designed for intention</span><h3>You decide what stays.</h3><p>When persistent memory is connected, you’ll be able to review and manage saved context here.</p><span className="local-state-tag"><span /> Not connected</span></article></div></div>
}

function WorkspaceView() {
  return <div className="section-view"><SectionTitle eyebrow="Your workspace / Projects" title="Your work, together." description="Bring projects into a workspace built to support how you think and make." /><div className="feature-empty"><span className="feature-empty-icon"><FolderKanban /></span><h2>No projects yet</h2><p>Create or connect a project when you’re ready. Project files and development tools are not connected yet.</p><span className="local-state-tag"><span /> Workspace is ready to set up</span></div></div>
}

function MobileSectionHeader({ title, onMenu, onPanel }: { title: string; onMenu: () => void; onPanel: () => void }) {
  return <header className="mobile-header"><button className="icon-button" onClick={onMenu} aria-label="Open navigation"><Menu /></button><div className="mobile-brand"><BrandMark small /><span>jini<span className="brand-period">.</span></span></div><button className="icon-button" onClick={onPanel} aria-label="Open workspace overview"><Layers3 /></button><span className="sr-only">{title}</span></header>
}

export function JiniCommandCenter() {
  const [activeSection, setActiveSection] = useState<SectionId>('chat')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [panelOpen, setPanelOpen] = useState(false)
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null)
  const [completedTasks, setCompletedTasks] = useState<boolean[]>([false, false, false])

  const activeConversation = useMemo(
    () => conversations.find((conversation) => conversation.id === activeConversationId) ?? null,
    [conversations, activeConversationId],
  )

  const startConversation = () => {
    const id = crypto.randomUUID()
    const conversation: Conversation = { id, title: 'New conversation', messages: [], updatedAt: 'Now' }
    setConversations((current) => [conversation, ...current])
    setActiveConversationId(id)
    setActiveSection('chat')
    setSidebarOpen(false)
  }

  const addMessage = (content: string) => {
    let id = activeConversationId
    if (!id) {
      id = crypto.randomUUID()
      setActiveConversationId(id)
    }
    const message: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      time: new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(new Date()),
    }
    setConversations((current) => {
      const existing = current.find((conversation) => conversation.id === id)
      if (existing) {
        return current.map((conversation) => conversation.id === id
          ? { ...conversation, title: conversation.messages.length ? conversation.title : content.slice(0, 34), messages: [...conversation.messages, message], updatedAt: 'Now' }
          : conversation)
      }
      return [{ id: id!, title: content.slice(0, 34), messages: [message], updatedAt: 'Now' }, ...current]
    })
  }

  const renderSection = () => {
    switch (activeSection) {
      case 'activity': return <ActivityView />
      case 'tasks': return <TasksView completed={completedTasks} onToggle={(index) => setCompletedTasks((current) => current.map((value, i) => i === index ? !value : value))} />
      case 'approvals': return <ApprovalsView />
      case 'memory': return <MemoryView />
      case 'workspace': return <WorkspaceView />
      default: return <ChatView conversation={activeConversation} onSend={addMessage} />
    }
  }

  const currentTitle = navigation.find((item) => item.id === activeSection)?.label ?? 'Chat'

  return (
    <main className="command-center">
      <ConversationSidebar
        activeSection={activeSection}
        conversations={conversations}
        activeConversationId={activeConversationId}
        onNavigate={setActiveSection}
        onNewConversation={startConversation}
        onSelectConversation={setActiveConversationId}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <section className="main-column" aria-label={currentTitle}>
        <MobileSectionHeader title={currentTitle} onMenu={() => setSidebarOpen(true)} onPanel={() => setPanelOpen(true)} />
        <div className="desktop-topbar">
          <div className="topbar-status"><span className="live-dot" /> Private workspace <span className="topbar-divider" /> <span>Session only</span></div>
          <button className={`panel-toggle${panelOpen ? ' panel-toggle-active' : ''}`} onClick={() => setPanelOpen((current) => !current)} aria-expanded={panelOpen}><Layers3 /><span>Workspace</span>{panelOpen ? <ChevronRight /> : <ChevronLeft />}</button>
        </div>
        <div className="main-content">{renderSection()}</div>
      </section>
      <WorkspacePanel activeSection={activeSection} onNavigate={setActiveSection} open={panelOpen} onClose={() => setPanelOpen(false)} />
      <button className="floating-workspace" onClick={() => setPanelOpen(true)} aria-label="Open workspace overview"><Layers3 /></button>
    </main>
  )
}
