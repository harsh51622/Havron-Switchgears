import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMessageSquare, FiX, FiSend, FiMinimize2, FiSmile, FiAward, FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { products } from '../../data/mockData'
import { useToast } from '../../context/ToastContext'

const SUGGESTIONS = [
  "Do you have a product catalogue?",
  "Recommend a product to lower power bills",
  "Are your MCBs certified?",
  "What is the warranty on products?",
  "How can I request a custom panel?"
]

const EMOJIS = ["👍", "⚡", "🔥", "🙌", "😊", "💡", "🔌", "🇮🇳"]

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Hello! Welcome to Havron Switchgears. I am your digital assistant. How can I help you power your project today?",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ])
  const [inputText, setInputText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [showEmoji, setShowEmoji] = useState(false)
  const chatEndRef = useRef(null)
  const { showToast } = useToast()

  // Auto-scroll to bottom of messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const addMessage = (sender, text, recommendation = null) => {
    const newMessage = {
      id: Date.now(),
      sender,
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      recommendation
    }
    setMessages(prev => [...prev, newMessage])
  }

  const handleSend = (text) => {
    if (!text.trim()) return
    addMessage('user', text)
    setInputText('')
    setIsTyping(true)
    setShowEmoji(false)

    // Simulate AI response
    setTimeout(() => {
      setIsTyping(false)
      const query = text.toLowerCase()
      let replyText = ""
      let recommendation = null

      if (query.includes('catalogue') || query.includes('catalog') || query.includes('brochure') || query.includes('download')) {
        replyText = "You can download our complete corporate product catalogue instantly using the button in the footer, or direct from our products page. Let me know if you need specific product datasheets!"
      } else if (query.includes('power factor') || query.includes('bill') || query.includes('capacitor') || query.includes('reactive') || query.includes('lower')) {
        replyText = "For power factor correction and reducing reactive power surcharges, I highly recommend our Havron Ultra Capacitor banks. They are self-healing and CPRI tested."
        // Attach recommendation object
        recommendation = products.find(p => p.id === 'p3')
      } else if (query.includes('mcb') || query.includes('certified') || query.includes('cpri') || query.includes('standards') || query.includes('test')) {
        replyText = "Yes, all Havron MCBs are fully tested at CPRI and ERDA. They comply with IS/IEC 60898-1 standards and feature 10kA short circuit breaking capacity."
        recommendation = products.find(p => p.id === 'p1')
      } else if (query.includes('warranty') || query.includes('guarantee')) {
        replyText = "All residential and commercial products (MCBs, RCCBs, DBs) come with an industry-standard 24-month replacement warranty from the invoice date."
      } else if (query.includes('custom') || query.includes('panel') || query.includes('switchgear') || query.includes('sld')) {
        replyText = "We manufacture custom LT/HT distribution panels, APFC panels, and motor control centres based on your custom Single Line Diagram. Please visit our Contact Us page to submit your files."
        recommendation = products.find(p => p.id === 'p5')
      } else if (query.includes('hello') || query.includes('hi') || query.includes('hey')) {
        replyText = "Hi there! I am ready to answer queries about our breakers, capacitors, distribution boards, and manufacturing parameters. What are you looking to build?"
      } else {
        replyText = "Thank you for asking. Our technical engineering division can answer this inquiry in detail. You can drop us a line at info@havron.com, or fill the form on our Contact page."
      }

      addMessage('bot', replyText, recommendation)
    }, 1200)
  }

  const handleSuggestionClick = (suggestion) => {
    handleSend(suggestion)
  }

  const addEmoji = (emoji) => {
    setInputText(prev => prev + emoji)
    setShowEmoji(false)
  }

  return (
    <>
      {/* Floating Toggle Button */}
      <motion.button
        type="button"
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#ec3b1d] text-white shadow-2xl hover:bg-[#c92f14] transition-colors ${isOpen ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <FiMessageSquare className="h-6 w-6" />
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-orange-500 text-[9px] items-center justify-center font-bold text-white">1</span>
        </span>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.85 }}
            className="fixed bottom-6 right-6 z-50 flex h-[560px] w-full max-w-sm flex-col overflow-hidden rounded-[2.5rem] bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 shadow-2xl"
          >
            {/* Chat Header */}
            <div className="flex items-center justify-between bg-gradient-to-r from-slate-900 via-[#18233c] to-slate-950 px-6 py-5 text-white">
              <div className="flex items-center gap-3">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-500/10 border border-orange-500/30 text-orange-500">
                  <FiAward className="h-5 w-5" />
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 border-2 border-slate-900"></span>
                </div>
                <div>
                  <h3 className="font-semibold text-sm tracking-wide">Havron Assistant</h3>
                  <span className="text-[10px] text-slate-400 font-medium uppercase tracking-widest">AI Agent Online</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="rounded-xl p-1.5 text-slate-400 hover:bg-white/10 hover:text-white transition"
                  title="Minimize"
                >
                  <FiMinimize2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="rounded-xl p-1.5 text-slate-400 hover:bg-white/10 hover:text-white transition"
                  title="Close"
                >
                  <FiX className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950 p-6 space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`max-w-[85%] rounded-[1.5rem] px-4 py-3.5 text-sm shadow-sm ${msg.sender === 'user' ? 'bg-[#ec3b1d] text-white rounded-tr-none' : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200/50 dark:border-slate-800 rounded-tl-none'}`}>
                    <p className="leading-relaxed whitespace-pre-line">{msg.text}</p>

                    {/* Recommendation Card */}
                    {msg.recommendation && (
                      <div className="mt-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 flex flex-col gap-3 shadow-inner">
                        <div className="flex items-center gap-3">
                          <img
                            src={msg.recommendation.image}
                            alt={msg.recommendation.title}
                            className="h-14 w-14 rounded-xl object-contain bg-white p-1 border dark:border-slate-800"
                          />
                          <div className="min-w-0">
                            <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">{msg.recommendation.title}</h4>
                            <span className="text-[10px] uppercase font-semibold text-[#ec3b1d] tracking-wider">{msg.recommendation.category}</span>
                          </div>
                        </div>
                        <div className="flex gap-2 justify-end">
                          <Link
                            to={`/product/${msg.recommendation.id}`}
                            onClick={() => setIsOpen(false)}
                            className="flex items-center gap-1 rounded-full bg-slate-200 dark:bg-slate-800 px-3 py-1.5 text-[10px] font-bold text-slate-700 dark:text-slate-300 hover:bg-[#ec3b1d] hover:text-white transition-colors"
                          >
                            Details <FiArrowRight className="h-3 w-3" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => {
                              showToast(`Inquiry sent for ${msg.recommendation.title}!`, 'success')
                            }}
                            className="rounded-full bg-[#ec3b1d] px-3 py-1.5 text-[10px] font-bold text-white hover:bg-[#c92f14] transition-colors"
                          >
                            Inquire Now
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                  <span className="mt-1 text-[9px] text-slate-400 px-1">{msg.time}</span>
                </div>
              ))}

              {/* Bot Typing Indicator */}
              {isTyping && (
                <div className="flex flex-col items-start">
                  <div className="rounded-[1.5rem] bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 px-4 py-3 rounded-tl-none flex items-center gap-1.5">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: '0ms' }}></span>
                    <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: '150ms' }}></span>
                    <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Suggestions panel */}
            {messages.length === 1 && !isTyping && (
              <div className="bg-slate-50 dark:bg-slate-950 px-6 py-2 border-t border-slate-100 dark:border-slate-900/40">
                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2">Suggested Questions</p>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => handleSuggestionClick(s)}
                      className="rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-1.5 text-xs text-slate-600 dark:text-slate-300 hover:border-[#ec3b1d] hover:text-[#ec3b1d] transition-all text-left"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Text input area */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSend(inputText)
              }}
              className="relative border-t border-slate-200/60 dark:border-slate-800 px-4 py-4 flex items-center gap-2 bg-white dark:bg-slate-900"
            >
              {/* Emoji Trigger */}
              <button
                type="button"
                onClick={() => setShowEmoji(prev => !prev)}
                className="rounded-full p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-200 transition"
              >
                <FiSmile className="h-5 w-5" />
              </button>

              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 rounded-full border border-slate-200 dark:border-slate-800 px-4 py-2.5 text-sm outline-none bg-slate-50 dark:bg-slate-950 focus:border-[#ec3b1d] focus:bg-white dark:focus:bg-slate-900 text-slate-800 dark:text-slate-200"
              />

              <button
                type="submit"
                disabled={!inputText.trim()}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ec3b1d] text-white hover:bg-[#c92f14] transition-colors disabled:opacity-40"
              >
                <FiSend className="h-4 w-4" />
              </button>

              {/* Emoji Picker Box */}
              {showEmoji && (
                <div className="absolute bottom-16 left-4 z-50 rounded-2xl glass p-2 shadow-xl border border-slate-200/50 dark:border-slate-800 flex gap-2">
                  {EMOJIS.map(e => (
                    <button
                      key={e}
                      type="button"
                      onClick={() => addEmoji(e)}
                      className="text-lg hover:scale-125 transition"
                    >
                      {e}
                    </button>
                  ))}
                </div>
              )}
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
