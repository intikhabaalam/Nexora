import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MessageCircle,
  X,
  Send,
  Loader2,
  Sparkles,
} from 'lucide-react'

import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

import {
  sendChatMessage,
  addUserMessage,
} from '../features/chat/chatSlice'

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')

  const bottomRef = useRef(null)

  const navigate = useNavigate()
  const dispatch = useDispatch()

  const { user } = useSelector((state) => state.auth)
  const { messages, isLoading } = useSelector(
    (state) => state.chat
  )

  const scrollToBottom = () => {
    setTimeout(() => {
      bottomRef.current?.scrollIntoView({
        behavior: 'smooth',
      })
    }, 100)
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isLoading])

  const handleSend = () => {
    const text = input.trim()

    if (!text || isLoading) return

    dispatch(addUserMessage(text))

    setInput('')

    dispatch(sendChatMessage(text))
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="fixed bottom-20 right-4 z-50 md:bottom-8 md:right-8">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 20,
              scale: 0.95,
            }}
            transition={{
              duration: 0.25,
            }}
            className="mb-4 flex h-[520px] w-[340px] flex-col overflow-hidden rounded-[30px] border border-cyan-400/20 bg-[#07111F]/95 shadow-[0_0_40px_rgba(34,211,238,0.12)] backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                  <Sparkles className="h-5 w-5" />
                </div>

                <div>
                  <h4 className="text-sm font-bold text-white">
                    Nexora AI
                  </h4>

                  <div className="mt-1 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />

                    <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      Online
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setOpen(false)}
                className="rounded-xl p-2 text-zinc-500 transition-all hover:bg-zinc-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-4 overflow-y-auto p-4">
              {messages.map((msg) => (
                <motion.div
                  key={msg._id}
                  initial={{
                    opacity: 0,
                    y: 10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  className={`flex ${
                    msg.role === 'user'
                      ? 'justify-end'
                      : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-3xl px-4 py-3 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'rounded-br-md bg-cyan-400 font-medium text-[#07111F]'
                        : 'rounded-bl-md border border-zinc-800 bg-[#111827] text-zinc-200'
                    }`}
                  >
                    {msg.role === 'user' ? (
                      msg.text
                    ) : (
                      <div className="space-y-3">
                        <p>
                          {typeof msg.text === 'object'
                            ? msg.text.text
                            : msg.text}
                        </p>

                        {msg.text?.events?.length > 0 && (
                          <div className="space-y-2">
                            {msg.text.events.map(
                              (event, idx) => (
                                <div
                                  key={idx}
                                  onClick={() =>
                                    event.id &&
                                    navigate(
                                      `/events/${event.id}`
                                    )
                                  }
                                  className="cursor-pointer rounded-2xl border border-zinc-700 bg-[#0B1120] p-3 transition-all hover:border-cyan-400/40 hover:bg-cyan-400/5"
                                >
                                  <h5 className="mb-2 text-xs font-bold text-cyan-300">
                                    {event.title}
                                  </h5>

                                  <div className="space-y-1 text-[10px] text-zinc-400">
                                    <p>
                                      📅 {event.date}
                                    </p>

                                    <p>
                                      📍 {event.location}
                                    </p>

                                    <p className="font-bold text-white">
                                      💰 {event.price}
                                    </p>
                                  </div>
                                </div>
                              )
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Loading */}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="rounded-3xl rounded-bl-md border border-zinc-800 bg-[#111827] px-4 py-3">
                    <Loader2 className="h-4 w-4 animate-spin text-cyan-300" />
                  </div>
                </motion.div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="border-t border-zinc-800 bg-[#0B1120]/90 p-4">
              {!user && (
                <div className="mb-3 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-3 text-center">
                  <p className="text-xs text-zinc-400">
                    Login to start chatting
                  </p>
                </div>
              )}

              <div className="flex items-center gap-2 rounded-2xl border border-zinc-700 bg-[#111827] px-4 py-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) =>
                    setInput(e.target.value)
                  }
                  onKeyDown={handleKeyDown}
                  disabled={!user || isLoading}
                  placeholder={
                    user
                      ? 'Ask Nexora AI...'
                      : 'Login to continue...'
                  }
                  className="flex-1 bg-transparent py-2 text-sm text-white outline-none placeholder:text-zinc-500 disabled:opacity-50"
                />

                <button
                  onClick={handleSend}
                  disabled={
                    !user ||
                    isLoading ||
                    !input.trim()
                  }
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400 text-[#07111F] transition-all hover:scale-105 active:scale-95 disabled:opacity-40"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-3 text-center text-[9px] uppercase tracking-[0.2em] text-zinc-600">
                AI can make mistakes
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-400 text-[#07111F] shadow-[0_0_30px_rgba(34,211,238,0.35)]"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div
              key="close"
              initial={{
                rotate: -90,
                opacity: 0,
              }}
              animate={{
                rotate: 0,
                opacity: 1,
              }}
              exit={{
                rotate: 90,
                opacity: 0,
              }}
            >
              <X className="h-6 w-6" />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{
                rotate: 90,
                opacity: 0,
              }}
              animate={{
                rotate: 0,
                opacity: 1,
              }}
              exit={{
                rotate: -90,
                opacity: 0,
              }}
            >
              <MessageCircle className="h-6 w-6" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  )
}