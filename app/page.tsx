"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const suggestions = [
  "Help me create a calmer morning",
  "Suggest a gentle bedtime routine",
  "What is Ayurveda, and what is the evidence?",
];

const features = [
  {
    icon: "☀",
    title: "Find your daily rhythm",
    description:
      "Build gentle routines around your schedule—not someone else’s ideal day.",
  },
  {
    icon: "❋",
    title: "Make room for nourishment",
    description:
      "Explore balanced food habits without rigid rules or extreme restrictions.",
  },
  {
    icon: "☾",
    title: "Create space to unwind",
    description:
      "Discover approachable ways to support rest, mindfulness, and reflection.",
  },
];

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Welcome to Aurveda 🌿 I can help you explore gentle daily routines and Ayurveda-inspired wellness. What would you like to focus on: sleep, food habits, mindfulness, or your daily rhythm?",
    },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const chatBox = useRef<HTMLDivElement>(null);
  const sending = useRef(false);

  useEffect(() => {
    const box = chatBox
          .current;

    if (box) {
      box.scrollTop = box.scrollHeight;
    }
  }, [messages, busy]);

  async function sendMessage(text: string) {
    const content = text.trim();
    if (!content || sending.current) return;

    sending.current = true;
    setBusy(true);
    setError("");
    setInput("");

    const updated: Message[] = [
      ...messages,
      { role: "user", content },
    ];

    setMessages(updated);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updated.slice(-20),
        }),
      });

      const data = await response.json();

      if (!response.ok || typeof data.reply !== "string") {
        throw new Error(data.error || "Something went wrong.");
      }

      setMessages([
        ...updated,
        { role: "assistant", content: data.reply },
      ]);
    } catch (err) {
      setMessages(updated.slice(0, -1));
      setInput(content);
      setError(
        err instanceof Error ? err.message : "Please try again.",
      );
    } finally {
      sending.current = false;
      setBusy(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(input);
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#" aria-label="Aurveda home">
          <span className="brand-mark" aria-hidden="true">✳</span>
          aurveda<span className="brand-suffix">.ai</span>
        </a>

        <nav aria-label="Main navigation">
          <a className="desktop-link" href="#approach">Our approach</a>
          <a className="button button-small" href="#chat">
            Find your balance ↗
          </a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">
            ROOTED IN TRADITION · GUIDED BY CARE
          </span>

          <h1>
            A little more
            <br />
            balance.
            <br />
            <em>A little more you.</em>
          </h1>

          <p className="hero-description">
            Explore Ayurveda-inspired routines for everyday life.
            Thoughtful guidance for slower mornings, mindful meals,
            and softer evenings.
          </p>

          <div className="hero-actions">
            <a className="button" href="#chat">
              Meet your wellness companion <span>↗</span>
            </a>
            <a className="text-link" href="#approach">
              Explore our approach ↓
            </a>
          </div>

          <p className="hero-note">
            No perfect routines. Just a place to begin.
          </p>
        </div>

        <div className="hero-art">
          <div className="art-orbit orbit-one" aria-hidden="true" />
          <div className="art-orbit orbit-two" aria-hidden="true" />
          <div className="sun-disc" aria-hidden="true" />

          <div className="botanical" aria-hidden="true">
            <div className="stem" />
            <div className="leaf leaf-one" />
            <div className="leaf leaf-two" />
            <div className="leaf leaf-three" />
            <div className="leaf leaf-four" />
          </div>

          <div className="floating-note note-top">
            <span aria-hidden="true">☀</span>
            Small rituals.
            <br />
            A gentler rhythm.
          </div>

          <div className="floating-note note-bottom">
            <span className="status-dot" aria-hidden="true" />
            Your moment to pause.
          </div>

          <span className="art-caption">
            GROW AT YOUR OWN PACE
          </span>
        </div>
      </section>

      <div className="values-strip" aria-label="Our values">
        <span>Inspired by Ayurveda</span>
        <span aria-hidden="true">✳</span>
        <span>Clear about evidence</span>
        <span aria-hidden="true">✳</span>
        <span>Made for everyday life</span>
      </div>

      <section id="approach" className="section approach">
        <div className="section-heading">
          <span className="eyebrow">WELLNESS, WITHOUT THE OVERWHELM</span>
          <h2>Start small. Make space.</h2>
          <p>
            You don’t need to change everything.
            Begin with one habit that fits your life.
          </p>
        </div>

        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <span className="feature-icon" aria-hidden="true">
                {feature.icon}
              </span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="chat" className="section chat-section">
        <div className="chat-intro">
          <span className="eyebrow">YOUR NEXT SMALL STEP</span>
          <h2>
            A conversation.
            <br />
            A fresh beginning.
          </h2>
          <p>
            Ask a question, explore a habit, or put together a simple
            routine. Your AI companion is here to help you get started.
          </p>

          <div className="care-note">
            <strong>Wellness education, not medical care.</strong>
            <p>
              Ayurveda includes traditional ideas that may not be
              supported by clinical evidence. Aurveda can make mistakes
              and does not diagnose or treat conditions. For symptoms,
              medication questions, or supplements, speak with a
              qualified clinician or pharmacist.
            </p>
          </div>
        </div>

        <div className="chat-panel">
          
          <div className="chat-header">
            <div className="chat-avatar" aria-hidden="true">✳</div>
            <div>
              <h3>Aurveda companion</h3>
              <p>AI-powered wellness education</p>
            </div>
            <button
              type="button"
              className="reset-button"
              disabled={busy}
              onClick={() => {
                setMessages([
                  {
                    role: "assistant",
                    content:
                      "Let’s start fresh. What everyday habit would you like to explore?",
                  },
                ]);
                setInput("");
                setError("");
              }}
            >
              New chat
            </button>
          </div>

          <div
            className="chat-messages"
            ref={chatBox}
            role="log"
            aria-label="Conversation with Aurveda"
            aria-live="polite"
            aria-relevant="additions"
            aria-busy={busy}
          >
            {messages.map((message, index) => (
              <div
                className={`message message-${message.role}`}
                key={index}
              >
                <span className="message-label">
                  {message.role === "user" ? "You" : "Aurveda"}
                </span>
                <p>{message.content}</p>
              </div>
            ))}

            {busy && (
              <p className="thinking" role="status">
                Putting together a thoughtful response…
              </p>
            )}
          </div>

          {messages.length === 1 && (
            <div className="suggestions" aria-label="Suggested questions">
              {suggestions.map((suggestion) => (
                <button
                  type="button"
                  key={suggestion}
                  disabled={busy}
                  onClick={() => void sendMessage(suggestion)}
                >
                  {suggestion} ↗
                </button>
              ))}
            </div>
          )}

          {error && (
            <p className="chat-error" role="alert">
              {error}
            </p>
          )}

          <form className="chat-form" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="chat-input">
              Your wellness question
            </label>
            <input
              id="chat-input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="What would you like to explore?"
              maxLength={4000}
              disabled={busy}
              autoComplete="off"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              aria-label="Send message"
            >
              ↑
            </button>
          </form>

          <p className="privacy-note">
            Avoid sharing sensitive personal details. Messages are sent
            to our AI provider to generate replies. This demo does not
            save chats to a database.
          </p>
        </div>
      </section>

      <section className="closing-note">
        <span aria-hidden="true">✳</span>
        <h2>Wellbeing isn’t a destination.</h2>
        <p>It’s the small ways you care for yourself along the way.</p>
        <a className="text-link" href="#chat">
          Take your first small step ↗
        </a>
      </section>

      <footer className="site-footer">
        <a className="brand" href="#">
          aurveda<span className="brand-suffix">.ai</span>
        </a>
        <p>Ancient inspiration. Everyday intention.</p>
        <span>© 2026 Aurveda.ai</span>

      </footer>
    </main>
  );
}
