import React, {
  useLayoutEffect,
  useEffect,
  useRef,
  useState,
} from 'react';

import {
  FiMessageCircle,
  FiX,
  FiSend,
  FiArrowRight,
  FiRefreshCw,
  FiBookOpen,
  FiChevronRight,
  FiPhone,
  FiMail,
  FiExternalLink,
  FiSearch,
  FiArrowLeft,
} from 'react-icons/fi';

import {
  faqs,
  categories,
  popular,
  getReply,
} from './chatKnowledge';

import './chatAssistant.css';

export { getAnswer } from './chatKnowledge';

const REPLY_DELAY = 2000;

const WELCOME =
  'Welcome to AXIUM. Have a question about construction, remodeling, or planning your project? Ask a question or browse our frequently asked questions.';

export default function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState([]);
  const [browse, setBrowse] = useState(false);
  const [category, setCategory] = useState('All topics');
  const [filter, setFilter] = useState('');

  const dialog = useRef(null);
  const launcher = useRef(null);
  const history = useRef(null);
  const releaseScroll = useRef(null);
  const replyTimer = useRef(null);

  const isTyping = messages.some(
    message => message.reply === null
  );

  // CLEAN UP PENDING RESPONSE

  useEffect(() => {
    return () => window.clearTimeout(replyTimer.current);
  }, []);

  // MODAL AND BACKGROUND SCROLL PROTECTION

  useLayoutEffect(() => {
    if (!open) return;

    const modal = dialog.current;
    const y = window.scrollY;
    const x = window.scrollX;
    const body = document.body;
    const root = document.documentElement;

    const previousBody = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      width: body.style.width,
      overflow: body.style.overflow,
    };

    const previousRoot = root.style.overflow;
    const previousBehavior = root.style.scrollBehavior;

    body.style.position = 'fixed';
    body.style.top = '-' + y + 'px';
    body.style.left = '-' + x + 'px';
    body.style.width = '100%';
    body.style.overflow = 'hidden';
    root.style.overflow = 'hidden';

    let released = false;

    const unlock = () => {
      if (released) return;

      released = true;

      Object.assign(body.style, previousBody);

      root.style.overflow = previousRoot;
      root.style.scrollBehavior = 'auto';

      window.scrollTo(x, y);

      root.style.scrollBehavior = previousBehavior;
    };

    releaseScroll.current = unlock;

    if (!modal.open) {
      modal.showModal();
    }

    return () => {
      if (modal.open) {
        modal.close();
      }

      unlock();
      releaseScroll.current = null;
    };
  }, [open]);

  // AUTOMATIC CONVERSATION SCROLLING

  useEffect(() => {
    if (open && !browse && history.current) {
      history.current.scrollTop = messages.length
        ? history.current.scrollHeight
        : 0;
    }
  }, [open, messages, browse]);

  // CLOSE ASSISTANT

  function close() {
    if (dialog.current?.open) {
      dialog.current.close();
    }

    releaseScroll.current?.();
    setOpen(false);

    launcher.current?.focus({
      preventScroll: true,
    });
  }

  // SEND QUESTION AND DISPLAY TYPING INDICATOR

  function ask(value) {
    const question = value.trim();

    if (!question || replyTimer.current !== null) {
      return;
    }

    const reply = getReply(question);

    // Show customer's question immediately

    setMessages(previous => [
      ...previous,
      {
        question,
        reply: null,
      },
    ]);

    // Display three animated dots before answering

    replyTimer.current = window.setTimeout(() => {
      replyTimer.current = null;

      setMessages(previous =>
        previous.map(message =>
          message.reply === null
            ? { ...message, reply }
            : message
        )
      );
    }, REPLY_DELAY);

    setDraft('');
    setBrowse(false);
    setFilter('');
  }

  // RESET CONVERSATION

  function reset() {
    window.clearTimeout(replyTimer.current);
    replyTimer.current = null;

    setMessages([]);
    setDraft('');
    setBrowse(false);
    setCategory('All topics');
    setFilter('');
  }

  // CONTACT NAVIGATION

  function goToContact(event) {
    event.preventDefault();

    close();

    requestAnimationFrame(() => {
      const target =
        document.getElementById('contact-form') ||
        document.getElementById('contact');

      if (!target) return;

      const hash = '#' + target.id;

      if (window.location.hash !== hash) {
        window.location.hash = hash;
      } else {
        target.scrollIntoView({
          block: 'start',
        });
      }
    });
  }

  // FILTER FAQ QUESTIONS

  const visibleFaqs = faqs.filter(item =>
    (
      category === 'All topics' ||
      item.category === category
    ) &&
    item.question
      .toLowerCase()
      .includes(filter.toLowerCase().trim())
  );

  return (
    <aside
      className="axium-chat"
      aria-label="AXIUM virtual assistant"
    >

      {/* ASSISTANT LAUNCHER */}

      <button
        ref={launcher}
        className="axium-chat-launcher"
        type="button"
        aria-label="Open AXIUM assistant"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <FiMessageCircle aria-hidden="true" />
      </button>

      {/* ASSISTANT PANEL */}

      <dialog
        ref={dialog}
        className="axium-chat-panel"
        aria-labelledby="axium-chat-title"
        onCancel={event => {
          event.preventDefault();
          close();
        }}
        onClick={event => {
          if (event.target === event.currentTarget) {
            close();
          }
        }}
      >

        {open && (
          <div className="axium-chat-shell">

            {/* ASSISTANT HEADER */}

            <header className="axium-chat-head">
              <div className="axium-chat-brand">

                <div
                  className="axium-chat-avatar"
                  aria-hidden="true"
                >
                  <FiMessageCircle />
                </div>

                <div>
                  <h2 id="axium-chat-title">
                    AXIUM Assistant
                  </h2>

                  <p>
                    Construction & project guidance
                  </p>
                </div>
              </div>

              <div className="axium-chat-head-actions">

                <button
                  type="button"
                  title="New chat"
                  aria-label="New chat"
                  onClick={reset}
                >
                  <FiRefreshCw />
                </button>

                <button
                  type="button"
                  aria-label="Close chat"
                  onClick={close}
                >
                  <FiX />
                </button>

              </div>
            </header>

            {/* CONVERSATION AND FAQ TABS */}

            <div
              className="axium-chat-tabs"
              aria-label="Assistant views"
            >
              <button
                type="button"
                className={!browse ? 'active' : ''}
                aria-pressed={!browse}
                onClick={() => setBrowse(false)}
              >
                <FiMessageCircle />
                Conversation
              </button>

              <button
                type="button"
                className={browse ? 'active' : ''}
                aria-pressed={browse}
                onClick={() => setBrowse(true)}
              >
                <FiBookOpen />
                Browse FAQs
              </button>
            </div>

            {browse ? (

              /* FAQ BROWSER */

              <div className="axium-chat-history axium-chat-browser">

                <div className="axium-chat-search">
                  <FiSearch aria-hidden="true" />

                  <input
                    aria-label="Search frequent questions"
                    placeholder="Search questions..."
                    value={filter}
                    onChange={e => setFilter(e.target.value)}
                  />
                </div>

                <div className="axium-chat-categories">
                  {['All topics', ...categories].map(name => (
                    <button
                      key={name}
                      type="button"
                      aria-pressed={category === name}
                      className={
                        category === name ? 'active' : ''
                      }
                      onClick={() => setCategory(name)}
                    >
                      {name}
                    </button>
                  ))}
                </div>

                <p className="axium-chat-count">
                  {visibleFaqs.length} questions
                </p>

                <div className="axium-chat-faq-list">
                  {visibleFaqs.map(item => (
                    <button
                      key={item.question}
                      type="button"
                      disabled={isTyping}
                      onClick={() => ask(item.question)}
                    >
                      <span>{item.question}</span>
                      <FiChevronRight aria-hidden="true" />
                    </button>
                  ))}

                  {!visibleFaqs.length && (
                    <p className="axium-chat-empty">
                      No matching questions. Try another word
                      or ask in the chat.
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  className="axium-chat-return"
                  onClick={() => setBrowse(false)}
                >
                  <FiArrowLeft />
                  Back to conversation
                </button>

              </div>

            ) : (

              /* CONVERSATION HISTORY */

              <div
                className="axium-chat-history"
                ref={history}
                role="log"
                aria-live="polite"
              >

                <div className="axium-chat-message">
                  <span className="axium-chat-message-label">
                    AXIUM
                  </span>

                  <p className="axium-chat-reply">
                    {WELCOME}
                  </p>
                </div>

                {!messages.length && (
                  <div className="axium-chat-start">

                    <p>Popular questions</p>

                    <div className="axium-chat-faq-list">
                      {popular.map(question => (
                        <button
                          key={question}
                          type="button"
                          disabled={isTyping}
                          onClick={() => ask(question)}
                        >
                          <span>{question}</span>
                          <FiChevronRight aria-hidden="true" />
                        </button>
                      ))}
                    </div>

                    <button
                      className="axium-chat-browse"
                      type="button"
                      onClick={() => setBrowse(true)}
                    >
                      <FiBookOpen />
                      Explore all {faqs.length} FAQs
                      <FiArrowRight />
                    </button>

                  </div>
                )}

                {messages.map(({ question, reply }, index) => (

                  <React.Fragment key={index}>

                    {/* CUSTOMER MESSAGE */}

                    <div className="axium-chat-message axium-chat-message-user">

                      <span className="axium-chat-message-label">
                        You
                      </span>

                      <p className="axium-chat-user">
                        {question}
                      </p>

                    </div>

                    {/* AXIUM RESPONSE */}

                    <div className="axium-chat-message">

                      <span className="axium-chat-message-label">
                        AXIUM
                      </span>

                      {reply === null ? (

                        /* ANIMATED THREE-DOT INDICATOR */

                        <div
                          className="axium-chat-reply axium-chat-typing"
                          role="status"
                          aria-label="Preparing response"
                        >
                          <span aria-hidden="true" />
                          <span aria-hidden="true" />
                          <span aria-hidden="true" />
                        </div>

                      ) : (

                        /* COMPLETED ANSWER */

                        <div className="axium-chat-reply">

                          <p>{reply.answer}</p>

                          {reply.source && (
                            <a
                              className="axium-chat-source"
                              href={reply.source[1]}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {reply.source[0]}

                              <FiExternalLink aria-hidden="true" />
                            </a>
                          )}

                          {reply.contact && (
                            <a
                              className="axium-chat-inline-cta"
                              href="#contact"
                              onClick={goToContact}
                            >
                              Contact AXIUM
                              <FiArrowRight />
                            </a>
                          )}

                        </div>

                      )}

                    </div>

                  </React.Fragment>

                ))}

              </div>

            )}

            {/* MESSAGE INPUT AND CONTACT BUTTONS */}

            <div className="axium-chat-bottom">

              <form
                className="axium-chat-form"
                onSubmit={event => {
                  event.preventDefault();
                  ask(draft);
                }}
              >

                <input
                  aria-label="Your question"
                  placeholder="Ask a construction question..."
                  value={draft}
                  maxLength={400}
                  onChange={event =>
                    setDraft(event.target.value)
                  }
                />

                <button
                  type="submit"
                  disabled={!draft.trim() || isTyping}
                  aria-label="Send question"
                >
                  <FiSend />
                </button>

              </form>

              <p className="axium-chat-disclaimer">
                Automated FAQ assistant. General information only; not a site assessment, estimate, or professional advice.
              </p>

              <div className="axium-chat-contact-row">

                <a
                  href="tel:+18182387558"
                  aria-label="Call AXIUM"
                  title="Call AXIUM"
                >
                  <FiPhone />
                </a>

                <a
                  href="mailto:axiumgc@gmail.com"
                  aria-label="Email AXIUM"
                  title="Email AXIUM"
                >
                  <FiMail />
                </a>

                <a
                  className="axium-chat-contact"
                  href="#contact"
                  onClick={goToContact}
                >
                  Request a Quote
                  <FiArrowRight />
                </a>

              </div>
            </div>

          </div>
        )}

      </dialog>
    </aside>
  );
}