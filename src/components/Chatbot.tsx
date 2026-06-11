import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, MessageCircle, Minimize2, ChevronRight } from 'lucide-react'
import { useIsMobile } from '../hooks'
import { openWhatsApp, openEmail, fmtTime } from '../utils/whatsapp'
import { resume } from '../data/resume'

type MsgRole = 'bot' | 'user'
type MsgType = 'text' | 'options'
interface Option { id: string; icon: string; label: string; sub?: string }
interface Msg { id: string; role: MsgRole; type: MsgType; text?: string; options?: Option[]; ts: Date }
interface ChatProps { isOpen: boolean; onOpen: () => void; onClose: () => void }

const MAIN_OPTIONS: Option[] = [
  { id: 'hire',     icon: '💼', label: 'I want to hire Thanmai',   sub: 'Discuss an opportunity' },
  { id: 'contact',  icon: '👋', label: 'Just say hello',           sub: 'Quick intro' },
  { id: 'projects', icon: '📂', label: "View her projects",        sub: "See what she's built" },
  { id: 'skills',   icon: '⚡', label: 'Tech stack & skills',      sub: 'What she specialises in' },
]

const REACH: Option[] = [
  { id: 'whatsapp', icon: '💬', label: 'Chat on WhatsApp', sub: resume.phone },
  { id: 'email',    icon: '✉️', label: 'Send an Email',    sub: resume.email },
]

const SKILLS_TEXT = resume.skills.map(s => `${s.category}: ${s.items.join(', ')}`).join('\n')
const PROJECTS_TEXT = resume.projects.map(p => `${p.emoji} ${p.title}\n${p.description}`).join('\n\n')

function Dots() {
  return (
    <div style={{ display:'flex', alignItems:'flex-end', gap:8 }}>
      <div style={{ width:28,height:28,borderRadius:'50%',background:'linear-gradient(135deg,var(--teal),var(--violet))',display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',fontWeight:800,fontSize:11,flexShrink:0 }}>CT</div>
      <div className="b-bot" style={{ display:'flex',alignItems:'center',gap:5,padding:'10px 14px' }}>
        {[0,1,2].map(i => <span key={i} className="typing-dot" style={{ animationDelay:`${i*0.18}s` }} />)}
      </div>
    </div>
  )
}

function Bubble({ msg, onOpt }: { msg:Msg; onOpt:(o:Option)=>void }) {
  const isBot = msg.role === 'bot'
  if (msg.type === 'options') {
    return (
      <motion.div initial={{ opacity:0,y:10 }} animate={{ opacity:1,y:0 }} transition={{ duration:.25 }} style={{ display:'flex',flexDirection:'column',gap:7 }}>
        {msg.text && (
          <div style={{ display:'flex',alignItems:'flex-end',gap:8 }}>
            <div style={{ width:28,height:28,borderRadius:'50%',background:'linear-gradient(135deg,var(--teal),var(--violet))',display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',fontWeight:800,fontSize:11,flexShrink:0 }}>CT</div>
            <div className="b-bot">{msg.text}</div>
          </div>
        )}
        <div style={{ paddingLeft:36,display:'flex',flexDirection:'column',gap:6 }}>
          {msg.options!.map(opt => (
            <motion.button key={opt.id} onClick={()=>onOpt(opt)}
              whileHover={{ x:3 }} whileTap={{ scale:.97 }}
              style={{ width:'100%',display:'flex',alignItems:'center',gap:10,padding:'9px 12px',borderRadius:12,border:'1px solid var(--border)',background:'var(--card2)',color:'var(--text)',cursor:'pointer',textAlign:'left' }}>
              <span style={{ fontSize:16,lineHeight:1,flexShrink:0 }}>{opt.icon}</span>
              <div style={{ flex:1,minWidth:0 }}>
                <div style={{ fontSize:13,fontWeight:600,fontFamily:'Inter,sans-serif',lineHeight:1.3 }}>{opt.label}</div>
                {opt.sub && <div style={{ fontSize:11,marginTop:2,color:'var(--muted)',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap' }}>{opt.sub}</div>}
              </div>
              <ChevronRight size={12} style={{ color:'var(--teal)',flexShrink:0,opacity:.6 }} />
            </motion.button>
          ))}
        </div>
        <div style={{ fontSize:10,fontFamily:'monospace',paddingLeft:36,color:'var(--muted)' }}>{fmtTime(msg.ts)}</div>
      </motion.div>
    )
  }
  return (
    <motion.div initial={{ opacity:0,y:8,scale:.96 }} animate={{ opacity:1,y:0,scale:1 }} transition={{ duration:.23 }}
      style={{ display:'flex',flexDirection:'column',gap:3,alignItems:isBot?'flex-start':'flex-end' }}>
      <div style={{ display:'flex',alignItems:'flex-end',gap:8,flexDirection:isBot?'row':'row-reverse' }}>
        {isBot && <div style={{ width:28,height:28,borderRadius:'50%',background:'linear-gradient(135deg,var(--teal),var(--violet))',display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',fontWeight:800,fontSize:11,flexShrink:0 }}>CT</div>}
        <div className={isBot?'b-bot':'b-user'} style={{ whiteSpace:'pre-line' }}>{msg.text}</div>
      </div>
      <div style={{ fontSize:10,fontFamily:'monospace',color:'var(--muted)',paddingLeft:isBot?36:0 }}>{fmtTime(msg.ts)}</div>
    </motion.div>
  )
}

export function ChatWidget({ isOpen, onOpen, onClose }: ChatProps) {
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [typing, setTyping] = useState(false)
  const [input, setInput] = useState('')
  const [started, setStarted] = useState(false)
  const [minimized, setMinimized] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const isMobile = useIsMobile()

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior:'smooth' }) }, [msgs, typing])

  const push = useCallback((m:Omit<Msg,'id'|'ts'>) => {
    setMsgs(prev => [...prev, { ...m, id:crypto.randomUUID(), ts:new Date() }])
  }, [])

  const botSay = useCallback((m:Omit<Msg,'id'|'ts'>, delay=900) =>
    new Promise<void>(res => {
      setTyping(true)
      setTimeout(() => { setTyping(false); push(m); res() }, delay)
    }), [push])

  const boot = useCallback(async () => {
    if (started) return
    setStarted(true)
    await botSay({ role:'bot',type:'text',text:`Hey 👋 Welcome to my portfolio!` }, 600)
    await botSay({ role:'bot',type:'text',text:`I'm ${resume.name} — ${resume.title}. How can I help you today?` }, 850)
    await botSay({ role:'bot',type:'options',text:'Choose an option below:',options:MAIN_OPTIONS }, 650)
  }, [started, botSay])

  const handleOpen = () => { onOpen(); setMinimized(false); setTimeout(boot, 200) }

  const handleOpt = async (opt:Option) => {
    push({ role:'user',type:'text',text:`${opt.icon} ${opt.label}` })
    if (opt.id==='hire') {
      await botSay({ role:'bot',type:'text',text:`Awesome! 🎉 I'd love to hear about the opportunity.` })
      await botSay({ role:'bot',type:'options',text:'Pick your preferred channel:',options:REACH }, 550)
    } else if (opt.id==='contact') {
      await botSay({ role:'bot',type:'text',text:`Happy to connect! 😊` })
      await botSay({ role:'bot',type:'options',text:'Reach me via:',options:REACH }, 550)
    } else if (opt.id==='projects') {
      await botSay({ role:'bot',type:'text',text:PROJECTS_TEXT }, 1000)
      await botSay({ role:'bot',type:'options',text:'Want to connect?',options:[
        { id:'hire',icon:'💼',label:'Discuss hiring',sub:"Let's work together" },
        { id:'contact',icon:'👋',label:'Just say hi' },
      ]}, 600)
    } else if (opt.id==='skills') {
      await botSay({ role:'bot',type:'text',text:SKILLS_TEXT }, 1000)
      await botSay({ role:'bot',type:'options',text:'Want to connect?',options:REACH }, 550)
    } else if (opt.id==='whatsapp') {
      await botSay({ role:'bot',type:'text',text:`Opening WhatsApp now… See you there! 🚀` }, 500)
      setTimeout(() => openWhatsApp(isMobile, `Hi ${resume.name}, I visited your portfolio and would like to connect`), 900)
    } else if (opt.id==='email') {
      await botSay({ role:'bot',type:'text',text:`Opening your email client 📧` }, 500)
      setTimeout(() => openEmail('Hiring Opportunity', `Hi ${resume.name}, I visited your portfolio and I'm interested.`), 900)
    }
  }

  const handleSend = async (e:React.FormEvent) => {
    e.preventDefault()
    const text = input.trim(); if (!text) return
    setInput('')
    push({ role:'user',type:'text',text })
    const low = text.toLowerCase()
    if (low.match(/hire|job|work|opportunit|recruit/)) {
      await botSay({ role:'bot',type:'text',text:`Sounds exciting! I'm open to new opportunities 🎯` })
      await botSay({ role:'bot',type:'options',text:'Best way to connect:',options:REACH }, 500)
    } else if (low.match(/whatsapp/)) {
      await botSay({ role:'bot',type:'text',text:`Opening WhatsApp! 📱` }, 500)
      setTimeout(() => openWhatsApp(isMobile), 800)
    } else if (low.match(/email|mail/)) {
      await botSay({ role:'bot',type:'text',text:`Opening email client ✉️` }, 500)
      setTimeout(() => openEmail(), 700)
    } else if (low.match(/project|built/)) {
      await botSay({ role:'bot',type:'text',text:PROJECTS_TEXT }, 1000)
    } else if (low.match(/skill|tech|stack|sql|python|power.?bi/)) {
      await botSay({ role:'bot',type:'text',text:SKILLS_TEXT }, 1000)
    } else if (low.match(/hi|hello|hey/)) {
      await botSay({ role:'bot',type:'text',text:`Hey! 👋 Great to have you here.` })
      await botSay({ role:'bot',type:'options',text:'How can I help?',options:MAIN_OPTIONS }, 550)
    } else if (low.match(/location|where|city/)) {
      await botSay({ role:'bot',type:'text',text:`Based in Hyderabad, India 📍 Open to remote work globally!` })
    } else {
      await botSay({ role:'bot',type:'text',text:`Great question! The quickest way is to connect directly 😊` })
      await botSay({ role:'bot',type:'options',text:'Reach me via:',options:REACH }, 500)
    }
  }

  return (
    <div className="chat-root">
      {/* FAB */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div initial={{ scale:0,opacity:0 }} animate={{ scale:1,opacity:1 }} exit={{ scale:0,opacity:0 }}
            transition={{ type:'spring',stiffness:300,damping:22 }} style={{ display:'flex',flexDirection:'column',alignItems:'flex-end',gap:8 }}>
            {/* Tooltip */}
            <motion.div initial={{ opacity:0,x:8 }} animate={{ opacity:1,x:0 }} transition={{ delay:2.5 }}
              style={{ padding:'7px 13px',borderRadius:12,fontSize:12,fontWeight:500,whiteSpace:'nowrap',
                background:'var(--card2)',border:'1px solid var(--border)',color:'var(--text)',
                boxShadow:'0 6px 20px rgba(0,0,0,.35)',position:'relative' }}>
              💬 Chat with me
              <div style={{ position:'absolute',top:'100%',right:18,width:7,height:7,transform:'rotate(45deg) translateY(-50%)',
                background:'var(--card2)',borderRight:'1px solid var(--border)',borderBottom:'1px solid var(--border)' }} />
            </motion.div>
            {/* Pulse rings */}
            <div style={{ position:'relative',width:54,height:54 }}>
              <span style={{ position:'absolute',inset:-6,borderRadius:'50%',background:'rgba(0,229,200,.1)',animation:'glow 2s ease-in-out infinite',pointerEvents:'none' }} />
              <span style={{ position:'absolute',inset:-12,borderRadius:'50%',background:'rgba(0,229,200,.05)',animation:'glow 2s ease-in-out infinite',animationDelay:'.5s',pointerEvents:'none' }} />
              <button className="chat-fab" onClick={handleOpen}>
                <MessageCircle size={22} color="#fff" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div className="chat-window"
            initial={{ scale:.9,opacity:0,y:16 }} animate={{ scale:1,opacity:1,y:0 }}
            exit={{ scale:.9,opacity:0,y:16 }}
            transition={{ type:'spring',damping:26,stiffness:300 }}
            style={{ height: minimized ? 'auto' : undefined }}>

            {/* Header */}
            <div style={{ display:'flex',alignItems:'center',gap:10,padding:'11px 13px',flexShrink:0,
              background:'linear-gradient(135deg,rgba(0,229,200,.07),rgba(124,109,240,.07))',
              borderBottom:'1px solid var(--border)' }}>
              <div style={{ position:'relative',flexShrink:0 }}>
                <div style={{ width:34,height:34,borderRadius:'50%',background:'linear-gradient(135deg,var(--teal),var(--violet))',display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',fontWeight:800,fontSize:12 }}>CT</div>
                <span style={{ position:'absolute',bottom:-1,right:-1,width:10,height:10,borderRadius:'50%',background:'#4ade80',border:'2px solid var(--card)' }} />
              </div>
              <div style={{ flex:1,minWidth:0 }}>
                <div style={{ fontSize:13,fontWeight:600,fontFamily:'Inter',color:'var(--text)',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap' }}>{resume.name}</div>
                <div style={{ fontSize:11,color:'#4ade80',display:'flex',alignItems:'center',gap:4 }}>
                  <span style={{ width:5,height:5,borderRadius:'50%',background:'#4ade80',display:'inline-block' }} />
                  Replies instantly
                </div>
              </div>
              <div style={{ display:'flex',alignItems:'center',gap:2 }}>
                <motion.button onClick={()=>setMinimized(v=>!v)}
                  style={{ width:26,height:26,borderRadius:8,display:'flex',alignItems:'center',justifyContent:'center',background:'none',border:'none',cursor:'pointer',color:'var(--muted)' }}
                  whileTap={{ scale:.9 }}>
                  <Minimize2 size={12} />
                </motion.button>
                <motion.button onClick={onClose}
                  style={{ width:26,height:26,borderRadius:8,display:'flex',alignItems:'center',justifyContent:'center',background:'none',border:'none',cursor:'pointer',color:'var(--muted)' }}
                  whileTap={{ scale:.9 }}
                  onMouseEnter={e=>(e.currentTarget as HTMLElement).style.color='#f87171'}
                  onMouseLeave={e=>(e.currentTarget as HTMLElement).style.color='var(--muted)'}>
                  <X size={12} />
                </motion.button>
              </div>
            </div>

            {/* Messages */}
            {!minimized && (
              <>
                <div className="no-scrollbar" style={{ flex:1,overflowY:'auto',padding:13,display:'flex',flexDirection:'column',gap:13,background:'var(--bg)',minHeight:0 }}>
                  <div style={{ display:'flex',alignItems:'center',gap:8 }}>
                    <div style={{ flex:1,height:1,background:'var(--border)' }} />
                    <span style={{ fontSize:10,fontFamily:'monospace',color:'var(--muted)',padding:'0 8px' }}>Today</span>
                    <div style={{ flex:1,height:1,background:'var(--border)' }} />
                  </div>
                  {msgs.length===0 && !typing && (
                    <div style={{ textAlign:'center',padding:'24px 0' }}>
                      <div style={{ fontSize:32,marginBottom:8 }}>💬</div>
                      <div style={{ fontSize:13,color:'var(--muted)' }}>Starting conversation…</div>
                    </div>
                  )}
                  {msgs.map(m => <Bubble key={m.id} msg={m} onOpt={handleOpt} />)}
                  {typing && <motion.div initial={{ opacity:0,y:5 }} animate={{ opacity:1,y:0 }}><Dots /></motion.div>}
                  <div ref={bottomRef} />
                </div>

                {/* Input */}
                <form onSubmit={handleSend} style={{ display:'flex',alignItems:'center',gap:7,padding:'9px 11px',flexShrink:0,borderTop:'1px solid var(--border)',background:'var(--card)' }}>
                  <input ref={inputRef} value={input} onChange={e=>setInput(e.target.value)}
                    placeholder="Type a message…"
                    style={{ flex:1,fontSize:13,padding:'8px 11px',borderRadius:11,outline:'none',
                      background:'var(--card2)',border:'1px solid var(--border)',color:'var(--text)',
                      fontFamily:'Inter,sans-serif',transition:'border-color .2s',
                      /* prevent zoom on iOS */
                      WebkitTextSizeAdjust:'100%' }}
                    onFocus={e=>e.target.style.borderColor='rgba(0,229,200,.4)'}
                    onBlur={e=>e.target.style.borderColor='var(--border)'} />
                  <motion.button type="submit" disabled={!input.trim()}
                    style={{ width:34,height:34,borderRadius:10,border:'none',cursor:'pointer',
                      display:'flex',alignItems:'center',justifyContent:'center',
                      background:'linear-gradient(135deg,var(--teal),var(--violet))',
                      opacity:input.trim()?1:.35,transition:'opacity .2s',flexShrink:0 }}
                    whileHover={{ scale:1.07 }} whileTap={{ scale:.93 }}>
                    <Send size={13} color="#fff" />
                  </motion.button>
                </form>

                <div style={{ padding:'5px 12px',textAlign:'center',background:'var(--card)',borderTop:'1px solid var(--border)',flexShrink:0 }}>
                  <span style={{ fontSize:10,fontFamily:'monospace',color:'var(--muted)' }}>🔒 {resume.name} · Portfolio 2026</span>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
