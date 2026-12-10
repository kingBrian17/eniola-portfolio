import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FolderGit2,
  MessageCircle,
  MessageSquare,
  Send,
  X,
} from "lucide-react";
import { PROFILE } from "../data/portfolioData.js";

export default function FloatingQuickDock({ onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);

  const actions = [
    {
      id: "dock-projects",
      label: "Selected Works",
      icon: FolderGit2,
      onClick: (e) => {
        setIsOpen(false);
        onNavigate(e, "#projects");
      },
    },
    {
      id: "dock-inquiry",
      label: "Send Inquiry",
      icon: Send,
      onClick: (e) => {
        setIsOpen(false);
        onNavigate(e, "#contact");
      },
    },
    {
      id: "dock-whatsapp",
      label: "WhatsApp Chat",
      icon: MessageCircle,
      href: PROFILE.whatsappHref,
    },
  ];

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5 sm:bottom-7 sm:right-8">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.92 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              transition: {
                type: "spring",
                stiffness: 380,
                damping: 26,
                staggerChildren: 0.05,
              },
            }}
            exit={{
              opacity: 0,
              y: 12,
              scale: 0.92,
              transition: { duration: 0.18, ease: "easeIn" },
            }}
            className="flex flex-col gap-2 rounded-2xl border border-glass-border bg-charcoal p-2 shadow-2xl backdrop-blur-xl"
          >
            {actions.map((action) => {
              const Icon = action.icon;

              if (action.href) {
                return (
                  <motion.a
                    key={action.id}
                    href={action.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsOpen(false)}
                    whileHover={{ x: -2 }}
                    whileTap={{ scale: 0.94 }}
                    className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-ink-light transition-colors hover:bg-white/10"
                  >
                    <motion.span
                      whileTap={{ rotate: -15, scale: 1.2 }}
                      className="flex items-center justify-center"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-[var(--color-badge-icon)]" />
                    </motion.span>
                    <span className="whitespace-nowrap pr-1 text-[11px] font-medium tracking-wide">
                      {action.label}
                    </span>
                  </motion.a>
                );
              }

              return (
                <motion.button
                  key={action.id}
                  type="button"
                  onClick={action.onClick}
                  whileHover={{ x: -2 }}
                  whileTap={{ scale: 0.94 }}
                  className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-ink-light transition-colors hover:bg-white/10"
                >
                  <motion.span
                    whileTap={{ rotate: -15, scale: 1.2 }}
                    className="flex items-center justify-center"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[var(--color-badge-icon)]" />
                  </motion.span>
                  <span className="whitespace-nowrap pr-1 text-[11px] font-medium tracking-wide">
                    {action.label}
                  </span>
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.92 }}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close quick actions" : "Open quick actions"}
        className="flex h-12 w-12 items-center justify-center rounded-2xl border border-glass-border bg-charcoal text-[var(--color-badge-icon)] shadow-lg transition-colors duration-200 hover:bg-charcoal-soft"
      >
        <AnimatePresence mode="wait" initial={false}>
          {isOpen ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <X className="h-5 w-5 text-[var(--color-badge-icon)]" />
            </motion.span>
          ) : (
            <motion.span
              key="message"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <MessageSquare className="h-5 w-5" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
