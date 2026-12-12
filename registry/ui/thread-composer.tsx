"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Button } from "@/registry/ui/button"

type ThreadComposerProps = {
  value: string
  onValueChange: (value: string) => void
  onSend: (value: string) => void
  busy?: boolean
  label?: string
  placeholder?: string
  maxLength?: number
  tools?: React.ReactNode
  attachments?: React.ReactNode
  className?: string
  inputRef?: React.Ref<HTMLTextAreaElement>
}

/** The host owns the draft, including when to clear it after a successful send. */
function ThreadComposer({
  value, onValueChange, onSend, busy = false, label = "Message",
  placeholder = "Write a message…", maxLength, tools, attachments, className, inputRef,
}: ThreadComposerProps) {
  const canSend = Boolean(value.trim()) && !busy
  return (
    <form
      data-slot="thread-composer"
      aria-busy={busy}
      className={cn("w-full rounded-xl border border-border bg-card text-card-foreground shadow-(--shadow-raised) focus-within:border-ring/65", className)}
      onSubmit={(event) => {
        event.preventDefault()
        if (canSend) onSend(value.trim())
      }}
    >
      {attachments && <div className="px-3 pt-2">{attachments}</div>}
      <textarea
        ref={inputRef}
        aria-label={label}
        rows={2}
        maxLength={maxLength}
        value={value}
        readOnly={busy}
        placeholder={placeholder}
        onChange={(event) => onValueChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing && event.keyCode !== 229) {
            event.preventDefault()
            if (canSend) event.currentTarget.form?.requestSubmit()
          }
        }}
        className="block max-h-40 min-h-14 w-full resize-none bg-transparent px-3.5 pt-3 text-sm leading-6 text-foreground outline-none [field-sizing:content] placeholder:text-muted-foreground"
      />
      <div data-slot="thread-composer-toolbar" className="flex min-h-10 items-center gap-1.5 px-2 pb-2">
        {tools}
        <Button type="submit" size="icon-sm" aria-label="Send" title="Send" disabled={!canSend} className="ms-auto size-7 rounded-full">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 19V5m-6 6 6-6 6 6" />
          </svg>
        </Button>
      </div>
    </form>
  )
}

export { ThreadComposer, type ThreadComposerProps }
