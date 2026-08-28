import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  Send,
  Bot,
  User,
  Sparkles,
  ExternalLink,
  RotateCcw,
  Code2,
  Briefcase,
  GraduationCap,
  Mail,
} from 'lucide-react';
import { person, social } from '../data/config';
import { skillCategories } from '../data/skills';
import { projects } from '../data/projects';

const INITIAL_MESSAGE = {
  id: 'init-1',
  sender: 'bot',
  text: "Hi! I'm Ankit's digital assistant. Ask me about my projects, skills, education, certificates, or how to contact me.",
  time: 'Just now',
};

const QUICK_ACTIONS = [
  { label: 'View Projects', query: 'What projects has Ankit built?', icon: Briefcase },
  { label: 'My Skills', query: "What are Ankit's skills?", icon: Code2 },
  { label: 'Education', query: "What is Ankit's education?", icon: GraduationCap },
  { label: 'Contact Me', query: 'How can I contact Ankit?', icon: Mail },
];

function getAssistantResponse(rawInput) {
  const query = rawInput.toLowerCase().trim();

  // Normalize string for simple matching
  const has = (...terms) => terms.some((term) => query.includes(term.toLowerCase()));

  // 1. Who is Ankit / About
  if (
    has('who is ankit', 'who is ankit singh', 'about ankit', 'tell me about ankit', 'who are you', 'introduce', 'background', 'bio', 'who is he')
  ) {
    return {
      text: `${person.name} is a ${person.title} and ${person.subtitle} (2023–2027) at ${person.university}.\n\nHe specializes in building modern, scalable web applications with React.js, Node.js, Express.js, MongoDB, and JavaScript.`,
      links: [
        { label: 'Read Full About Page', to: '/about' },
        { label: 'View Resume', to: '/resume' },
      ],
    };
  }

  // 2. What does Ankit do / Role
  if (
    has('what does ankit do', 'what do you do', 'what is ankit doing', 'what is his role', 'what does he do', 'profession', 'specialty')
  ) {
    return {
      text: `${person.name} is a ${person.title}. He focuses on developing full-stack web applications using the MERN stack (MongoDB, Express.js, React.js, Node.js), writing clean code, designing intuitive interfaces, and solving real-world challenges through software.`,
      links: [
        { label: 'View Projects', to: '/projects' },
        { label: 'View Experience', to: '/experience' },
      ],
    };
  }

  // 3. React specific question
  if (has('know react', 'experience with react', 'react.js', 'react js', 'react developer', 'react')) {
    return {
      text: `Yes! React.js is one of Ankit's primary frontend technologies. He uses modern React (hooks, component architecture, state management, routing) to build responsive web applications like the AI Workforce Management System and the MERN E-Commerce platform.`,
      links: [{ label: 'See React Projects', to: '/projects' }],
    };
  }

  // 4. Node.js specific question
  if (has('know node', 'node.js', 'nodejs', 'express', 'express.js', 'backend knowledge', 'know backend')) {
    return {
      text: `Yes! Ankit has strong backend development skills in Node.js and Express.js. He designs RESTful APIs, implements user authentication, handles database connectivity with MongoDB and MySQL, and structures modular server-side logic.`,
      links: [{ label: 'View Skills', to: '/skills' }],
    };
  }

  // 5. JavaScript / Programming questions
  if (has('know javascript', 'javascript', 'js knowledge')) {
    return {
      text: `Yes! JavaScript is at the core of Ankit's stack. He utilizes ES6+ syntax, asynchronous programming (Promises, async/await), DOM manipulation, and modern tooling for both client and server applications.`,
      links: [{ label: 'View Skills', to: '/skills' }],
    };
  }

  if (has('know mongodb', 'mongodb', 'mongoose', 'nosql', 'database')) {
    return {
      text: `Yes! MongoDB is Ankit's primary NoSQL database. He models application data using Mongoose, writes efficient queries, and connects it seamlessly with Node.js backends.`,
      links: [{ label: 'View Skills', to: '/skills' }],
    };
  }

  if (has('know python', 'python')) {
    return {
      text: `Yes! Ankit has strong problem solving experience with Python, including AI/ML coursework and web technologies.`,
      links: [{ label: 'View Certificates', to: '/certificates' }],
    };
  }

  if (has('know power bi', 'power bi', 'powerbi', 'dax', 'data analytics')) {
    return {
      text: `Yes! Ankit has hands-on skills in Power BI, DAX measures, and data analysis. He created an interactive Power BI Sales Dashboard visualizing KPIs and revenue trends.`,
      links: [{ label: 'View Power BI Project', to: '/projects' }],
    };
  }

  // 6. Skills (General)
  if (
    has('skills', 'what are ankit\'s skills', 'what are his skills', 'my skills', 'tech stack', 'technologies', 'tools', 'languages', 'what can he do')
  ) {
    const list = skillCategories
      .map((cat) => `• ${cat.label}: ${cat.skills.map((s) => s.name).join(', ')}`)
      .join('\n');

    return {
      text: `Here is a summary of Ankit's technical skills:\n\n${list}`,
      links: [{ label: 'View Interactive Skills Page', to: '/skills' }],
    };
  }

  // 7. Projects
  if (
    has('projects', 'what projects', 'built', 'portfolio projects', 'work', 'apps', 'view projects', 'what has ankit built', 'show projects')
  ) {
    const projectList = projects
      .map((p, i) => `${i + 1}. ${p.title} (${p.category})\n   Tech: ${p.technologies.slice(0, 4).join(', ')}`)
      .join('\n\n');

    return {
      text: `Ankit has built ${projects.length} featured projects:\n\n${projectList}`,
      links: [{ label: 'Explore All Projects', to: '/projects' }],
    };
  }

  // 8. Education
  if (
    has('education', 'what is ankit\'s education', 'academic', 'degree', 'college', 'university', 'study', 'geeta university', 'b.tech', 'btech', 'schooling')
  ) {
    return {
      text: `Ankit is pursuing a Bachelor of Technology (B.Tech) in Computer Science & Engineering (2023–2027) at ${person.university}.\n\nKey academic subjects include Data Structures & Algorithms, Operating Systems, Database Management Systems, Computer Networks, and Web Technologies.`,
      links: [{ label: 'View Education Details', to: '/education' }],
    };
  }

  // 9. Certificates
  if (
    has('certificate', 'certificates', 'certification', 'certifications', 'what certificates', 'courses', 'credentials', 'cisco', 'nptel', 'internshala', 'excellence technology')
  ) {
    return {
      text: `Ankit holds verified credentials across Full Stack Web Development, AI, IoT, and Design Thinking:\n\n• AI Internship Completion Letter — Excellence Technology\n• Web Development with AI Training — Internshala Trainings\n• Web Development Training — Internshala & NSDC / Skill India\n• Introduction to IoT (Elite 81%) — NPTEL / Swayam\n• Philosophy & Critical Thinking (Elite 66%) — NPTEL / Swayam\n• Design Thinking - A Primer — NPTEL / Swayam\n• Tech Fest Yugantran 2.0 — Geeta University`,
      links: [{ label: 'View All Certificates', to: '/certificates' }],
    };
  }

  // 10. Contact / Reach out
  if (
    has('contact', 'contact me', 'how can i contact', 'how can i reach', 'how to contact', 'reach', 'email', 'phone', 'hire', 'message', 'get in touch', 'linkedin', 'github', 'talk', 'connect')
  ) {
    return {
      text: `You can contact ${person.name} through any of the following channels:\n\n• Email: ${social.email}\n• GitHub: ${social.github}\n• LinkedIn: ${social.linkedin}\n\nHe is currently ${person.availability.toLowerCase()}. You can also send a direct message using the form on the Contact page.`,
      links: [
        { label: 'Email Ankit', href: `mailto:${social.email}` },
        { label: 'GitHub Profile', href: social.github },
        { label: 'LinkedIn Profile', href: social.linkedin },
        { label: 'Go to Contact Page', to: '/contact' },
      ],
    };
  }

  // 11. Resume
  if (has('resume', 'cv', 'download resume', 'curriculum vitae')) {
    return {
      text: `You can view and check Ankit's professional resume details directly on the Resume page.`,
      links: [{ label: 'View Resume Page', to: '/resume' }],
    };
  }

  // 12. Greetings
  if (has('hi', 'hello', 'hey', 'greetings', 'good morning', 'good afternoon', 'good evening')) {
    return {
      text: `Hello! I'm here to help you learn more about Ankit Singh. You can ask about his projects, technical skills, education, certifications, or how to get in touch.`,
      links: [],
    };
  }

  // 13. Gratitude
  if (has('thanks', 'thank you', 'appreciate it', 'awesome', 'great', 'cool')) {
    return {
      text: `You're welcome! Let me know if there is anything else you would like to know about Ankit's portfolio.`,
      links: [],
    };
  }

  // Fallback for unavailable info
  return {
    text: "I don't have that information yet. Please contact Ankit directly.",
    links: [{ label: 'Contact Ankit', to: '/contact' }],
  };
}

export default function Assistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const messageIdRef = useRef(1);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      // Auto-focus input on open for desktop
      const timer = setTimeout(() => {
        if (window.innerWidth >= 640) {
          inputRef.current?.focus();
        }
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [isOpen, messages]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleSendMessage = (textToSend) => {
    const query = typeof textToSend === 'string' ? textToSend : input;
    if (!query.trim() || isTyping) return;

    const userMsgId = ++messageIdRef.current;
    const currentTime = new Intl.DateTimeFormat([], { hour: '2-digit', minute: '2-digit' }).format(new Date());

    const userMessage = {
      id: `user-${userMsgId}`,
      sender: 'user',
      text: query.trim(),
      time: currentTime,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate natural brief response delay
    setTimeout(() => {
      const response = getAssistantResponse(query);
      const botMsgId = ++messageIdRef.current;
      const botMessage = {
        id: `bot-${botMsgId}`,
        sender: 'bot',
        text: response.text,
        links: response.links,
        time: new Intl.DateTimeFormat([], { hour: '2-digit', minute: '2-digit' }).format(new Date()),
      };

      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 400);
  };

  const handleResetChat = () => {
    setMessages([
      {
        ...INITIAL_MESSAGE,
        id: `init-${Date.now()}`,
      },
    ]);
  };

  return (
    <aside aria-label="Portfolio AI Assistant" className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
      {/* ── Floating Toggle Button ── */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-3 px-4 py-3 sm:px-5 sm:py-3.5 bg-gradient-to-r from-brand-blue via-brand-cyan to-brand-blue bg-[length:200%_auto] hover:bg-right rounded-full text-white font-medium shadow-[0_8px_30px_rgba(59,130,246,0.35)] hover:shadow-[0_12px_40px_rgba(6,182,212,0.45)] transition-all duration-300 transform hover:-translate-y-1 active:scale-95 focus-visible:outline-brand-blue"
          aria-expanded="false"
          aria-haspopup="dialog"
          aria-label="Open Ankit's Assistant"
          id="assistant-toggle-button"
        >
          <div className="relative">
            <span className="w-8 h-8 rounded-full bg-navy-950/40 flex items-center justify-center border border-white/20">
              <Bot size={18} className="text-white group-hover:scale-110 transition-transform duration-200" aria-hidden="true" />
            </span>
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-navy-900 animate-pulse" aria-hidden="true" />
          </div>

          <div className="flex flex-col text-left">
            <span className="text-xs font-bold tracking-tight text-white leading-tight">Ankit&apos;s Assistant</span>
            <span className="text-[10px] text-brand-cyan-light/90 font-mono leading-tight">Ask anything</span>
          </div>

          <Sparkles size={14} className="text-brand-cyan-light animate-pulse ml-0.5" aria-hidden="true" />
        </button>
      )}

      {/* ── Assistant Panel Window ── */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="assistant-title"
          className="w-[calc(100vw-2rem)] sm:w-[390px] h-[560px] max-h-[calc(100vh-5rem)] flex flex-col bg-navy-900/95 backdrop-blur-xl border border-white/[0.12] rounded-2xl shadow-[0_16px_50px_rgba(0,0,0,0.65)] overflow-hidden animate-fade-in transition-all duration-300"
        >
          {/* Header */}
          <header className="px-4 py-3.5 bg-gradient-to-r from-navy-800/90 to-navy-900/90 border-b border-white/[0.08] flex items-center justify-between gap-2 flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-blue to-brand-cyan flex items-center justify-center shadow-[0_0_12px_rgba(59,130,246,0.4)]">
                  <Bot size={19} className="text-white" aria-hidden="true" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-navy-900" aria-hidden="true" />
              </div>

              <div>
                <h2 id="assistant-title" className="text-white font-bold text-sm leading-tight flex items-center gap-1.5">
                  Ankit&apos;s Assistant
                </h2>
                <p className="text-[10px] font-mono font-semibold text-emerald-400 tracking-wider flex items-center gap-1 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
                  ONLINE // READY TO HELP
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleResetChat}
                title="Restart conversation"
                aria-label="Restart conversation"
                className="p-1.5 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors focus-visible:outline-brand-blue"
              >
                <RotateCcw size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close Assistant panel"
                className="p-1.5 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors focus-visible:outline-brand-blue"
              >
                <X size={17} aria-hidden="true" />
              </button>
            </div>
          </header>

          {/* Quick suggestions header bar */}
          <div className="px-3 py-2 bg-white/[0.02] border-b border-white/[0.05] overflow-x-auto no-scrollbar flex items-center gap-1.5 flex-shrink-0">
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 flex-shrink-0 pl-1">
              Quick:
            </span>
            {QUICK_ACTIONS.map(({ label, query, icon: Icon }) => (
              <button
                key={label}
                type="button"
                onClick={() => handleSendMessage(query)}
                className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/5 hover:bg-brand-blue/15 border border-white/10 hover:border-brand-blue/30 text-slate-300 hover:text-brand-blue-light text-xs font-medium whitespace-nowrap transition-colors"
              >
                <Icon size={11} className="text-brand-cyan" aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>

          {/* Messages Container */}
          <div
            className="flex-1 overflow-y-auto p-4 space-y-4 text-sm"
            role="log"
            aria-live="polite"
            tabIndex={0}
            aria-label="Conversation with assistant"
          >
            {messages.map((msg) => {
              const isBot = msg.sender === 'bot';
              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2.5 ${isBot ? 'justify-start' : 'justify-end'}`}
                >
                  {isBot && (
                    <div className="w-6 h-6 rounded-lg bg-brand-blue/20 border border-brand-blue/30 flex items-center justify-center flex-shrink-0 mt-1">
                      <Bot size={13} className="text-brand-blue-light" aria-hidden="true" />
                    </div>
                  )}

                  <div className={`max-w-[82%] flex flex-col ${isBot ? 'items-start' : 'items-end'}`}>
                    <div
                      className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                        isBot
                          ? 'bg-navy-800/90 border border-white/[0.08] text-slate-200 rounded-tl-sm shadow-[0_4px_16px_rgba(0,0,0,0.2)]'
                          : 'bg-brand-blue text-white rounded-tr-sm shadow-[0_4px_16px_rgba(59,130,246,0.25)]'
                      }`}
                    >
                      {msg.text}

                      {/* Attached Navigation Links if available */}
                      {isBot && msg.links && msg.links.length > 0 && (
                        <div className="mt-3 pt-2.5 border-t border-white/10 flex flex-wrap gap-1.5">
                          {msg.links.map((link) =>
                            link.href ? (
                              <a
                                key={link.label}
                                href={link.href}
                                target={link.href.startsWith('mailto:') ? '_self' : '_blank'}
                                rel={link.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-brand-blue/15 hover:bg-brand-blue/25 border border-brand-blue/30 text-brand-blue-light text-[11px] font-medium transition-colors"
                              >
                                <ExternalLink size={10} aria-hidden="true" />
                                {link.label}
                              </a>
                            ) : (
                              <Link
                                key={link.to}
                                to={link.to}
                                onClick={() => {
                                  if (window.innerWidth < 640) setIsOpen(false);
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-brand-blue/15 hover:bg-brand-blue/25 border border-brand-blue/30 text-brand-blue-light text-[11px] font-medium transition-colors"
                              >
                                <ExternalLink size={10} aria-hidden="true" />
                                {link.label}
                              </Link>
                            )
                          )}
                        </div>
                      )}
                    </div>

                    <span className="text-[10px] text-slate-500 font-mono mt-1 px-1">
                      {msg.time}
                    </span>
                  </div>

                  {!isBot && (
                    <div className="w-6 h-6 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center flex-shrink-0 mt-1">
                      <User size={13} className="text-slate-300" aria-hidden="true" />
                    </div>
                  )}
                </div>
              );
            })}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-start gap-2.5">
                <div className="w-6 h-6 rounded-lg bg-brand-blue/20 border border-brand-blue/30 flex items-center justify-center flex-shrink-0 mt-1">
                  <Bot size={13} className="text-brand-blue-light" aria-hidden="true" />
                </div>
                <div className="bg-navy-800/90 border border-white/[0.08] p-3 rounded-2xl rounded-tl-sm flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-bounce [animation-delay:150ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-purple-light animate-bounce [animation-delay:300ms]" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(input);
            }}
            className="p-3 bg-navy-950/60 border-t border-white/[0.08] flex items-center gap-2 flex-shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills, education..."
              className="flex-1 px-3.5 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-brand-blue/50 transition-colors"
              aria-label="Type your question for the assistant"
              maxLength={200}
            />

            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="p-2.5 bg-brand-blue hover:bg-brand-blue-dark text-white rounded-xl disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 focus-visible:outline-brand-blue flex-shrink-0"
              aria-label="Send message"
            >
              <Send size={15} aria-hidden="true" />
            </button>
          </form>
        </div>
      )}
    </aside>
  );
}
