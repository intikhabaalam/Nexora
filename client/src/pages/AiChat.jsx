// AiChat.jsx

import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Send,
  Loader2,
  Sparkles,
  User,
  Bot,
} from 'lucide-react'

import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

import {
  sendChatMessage,
  addUserMessage,
} from '../features/chat/chatSlice'

export default function AiChat() {
  const [input, setInput] = useState('')
  const bottomRef = useRef(null)

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { user } = useSelector((state) => state.auth)
  const { messages, isLoading } = useSelector(
    (state) => state.chat
  )

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({
      behavior: 'smooth',
    })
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
    <div className="min-h-screen bg-gradient-to-br from-[#050816] via-[#0B1120] to-black px-4 pt-24 pb-10 text-white">
      
      {/* Glow */}
      <div className="pointer-events-none absolute left-0 top-0 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-[350px] w-[350px] rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative mx-auto flex h-[calc(100vh-130px)] max-w-5xl flex-col overflow-hidden rounded-[32px] border border-cyan-400/20 bg-[#0B1120]/80 shadow-[0_0_60px_rgba(34,211,238,0.12)] backdrop-blur-2xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800/80 bg-[#0F172A]/70 px-6 py-5 md:px-8">
          
          <div className="flex items-center gap-4">
            
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 text-[#050816] shadow-lg shadow-cyan-500/20">
              <Sparkles className="h-7 w-7" />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-wide text-white">
                Nexora AI
              </h1>

              <div className="mt-1 flex items-center gap-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />

                <span className="text-[11px] uppercase tracking-[0.25em] text-zinc-500">
                  Online Assistant
                </span>
              </div>
            </div>
          </div>

          <div className="hidden text-right text-xs text-zinc-500 md:block">
            Powered by Gemini AI
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 space-y-6 overflow-y-auto p-5 md:p-8">

          {messages.map((msg) => (
            <motion.div
              key={msg._id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex gap-4 ${
                msg.role === 'user'
                  ? 'flex-row-reverse'
                  : 'flex-row'
              }`}
            >

              {/* Avatar */}
              <div
                className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl shadow-lg ${
                  msg.role === 'user'
                    ? 'bg-gradient-to-br from-cyan-400 to-blue-500 text-[#050816]'
                    : 'border border-zinc-700 bg-[#111827] text-cyan-300'
                }`}
              >
                {msg.role === 'user' ? (
                  <User className="h-5 w-5" />
                ) : (
                  <Bot className="h-5 w-5" />
                )}
              </div>

              {/* Message */}
              <div
                className={`max-w-[85%] rounded-3xl px-5 py-4 text-sm leading-relaxed md:text-[15px] shadow-lg ${
                  msg.role === 'user'
                    ? 'rounded-tr-none bg-gradient-to-r from-cyan-400 to-blue-500 font-medium text-[#050816]'
                    : 'rounded-tl-none border border-zinc-800 bg-[#111827]/90 text-zinc-200'
                }`}
              >

                {msg.role === 'user' ? (
                  msg.text
                ) : (
                  <div className="space-y-4">

                    <p>
                      {typeof msg.text === 'object'
                        ? msg.text.text
                        : msg.text}
                    </p>

                    {/* Events */}
                    {msg.text?.events?.length > 0 && (
                      <div className="grid gap-3">

                        {msg.text.events.map((event, idx) => (
                          <motion.div
                            whileHover={{ scale: 1.02 }}
                            key={idx}
                            onClick={() =>
                              event.id &&
                              navigate(`/events/${event.id}`)
                            }
                            className="cursor-pointer rounded-2xl border border-zinc-700 bg-gradient-to-br from-[#0B1120] to-[#111827] p-4 transition-all hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-500/10"
                          >

                            <h3 className="mb-3 text-base font-bold text-cyan-300">
                              {event.title}
                            </h3>

                            <div className="grid grid-cols-1 gap-2 text-xs text-zinc-400 sm:grid-cols-2">
                              
                              <div>
                                📅 {event.date}
                              </div>

                              <div>
                                📍 {event.location}
                              </div>

                              <div className="font-semibold text-white">
                                💰 {event.price}
                              </div>

                            </div>

                          </motion.div>
                        ))}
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
              className="flex gap-4"
            >

              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-700 bg-[#111827] text-cyan-300">
                <Bot className="h-5 w-5" />
              </div>

              <div className="rounded-3xl rounded-tl-none border border-zinc-800 bg-[#111827] px-5 py-4">
                <Loader2 className="h-5 w-5 animate-spin text-cyan-300" />
              </div>
            </motion.div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="border-t border-zinc-800 bg-[#0F172A]/70 p-5 md:p-6">

          {!user && (
            <div className="mb-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4 text-center">
              <p className="text-sm text-zinc-400">
                Please{' '}
                <a
                  href="/login"
                  className="font-semibold text-cyan-300 hover:underline"
                >
                  login
                </a>{' '}
                to start chatting with AI.
              </p>
            </div>
          )}

          <div className="flex items-center gap-3">

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={!user || isLoading}
              placeholder={
                user
                  ? 'Ask about events, locations or bookings...'
                  : 'Please login to continue...'
              }
              className="flex-1 rounded-2xl border border-zinc-700 bg-[#111827]/90 px-6 py-4 text-white outline-none transition-all placeholder:text-zinc-500 focus:border-cyan-400/50 focus:shadow-[0_0_20px_rgba(34,211,238,0.15)]"
            />

            <button
              onClick={handleSend}
              disabled={
                !user || isLoading || !input.trim()
              }
              className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 text-[#050816] shadow-lg shadow-cyan-500/20 transition-all hover:scale-105 active:scale-95 disabled:opacity-40"
            >
              <Send className="h-6 w-6" />
            </button>
          </div>

          <p className="mt-4 text-center text-[10px] uppercase tracking-[0.25em] text-zinc-600">
            Nexora AI can make mistakes. Verify important info.
          </p>
        </div>
      </div>
    </div>
  )
}