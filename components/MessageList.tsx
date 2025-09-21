import React, { useEffect, useRef } from "react";
import type { ChatMessage, Theme } from "../types";
import { MessageAuthor } from "../types";

const SparklesIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z"
    />
  </svg>
);

const AiAvatar: React.FC = () => (
  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-fuchsia-500 flex items-center justify-center shadow-[0_4px_14px_rgba(168,85,247,0.3)] flex-shrink-0 ring-1 ring-white/30">
    <SparklesIcon className="h-5 w-5 text-white" />
  </div>
);

const UserAvatar: React.FC = () => (
  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-sky-500 to-blue-600 flex items-center justify-center shadow-lg flex-shrink-0 ring-1 ring-white/30">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5 text-white/90"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
        clipRule="evenodd"
      />
    </svg>
  </div>
);

interface MessageListProps {
  messages: ChatMessage[];
  theme: Theme;
  isLoading: boolean;
}

const AiTypingIndicator: React.FC = () => (
  <div className="flex items-end gap-3 justify-start animate-fade-in-up">
    <AiAvatar />
    <div className="ai-bubble p-4 rounded-2xl shadow-md rounded-bl-none">
      <div className="flex items-center justify-start gap-1.5">
        <span className="typing-dot"></span>
        <span className="typing-dot"></span>
        <span className="typing-dot"></span>
      </div>
    </div>
  </div>
);

const MessageList: React.FC<MessageListProps> = React.memo(
  ({ messages, theme, isLoading }) => {
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
      scrollToBottom();
    }, [messages, isLoading]);

    return (
      <div className="flex-1 p-6 overflow-y-auto space-y-4 pt-20">
        {messages.map((msg, index) => {
          const isUser = msg.author === MessageAuthor.USER;
          const bubbleClasses = [
            "message-bubble",
            "max-w-md",
            "p-4",
            "rounded-2xl",
            isUser
              ? "user-bubble rounded-br-none"
              : "ai-bubble rounded-bl-none",
            theme === "dark" ? "shadow-md" : "",
            !isUser && theme === "dark"
              ? "backdrop-filter backdrop-blur-xl"
              : "",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <div
              key={index}
              className={`flex items-end gap-3 animate-fade-in-up ${
                isUser ? "justify-end" : "justify-start"
              }`}
            >
              {!isUser && <AiAvatar />}
              <div className={bubbleClasses}>
                <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
              </div>
              {isUser && <UserAvatar />}
            </div>
          );
        })}
        {isLoading && <AiTypingIndicator />}
        <div ref={messagesEndRef} />
      </div>
    );
  }
);

export default MessageList;
