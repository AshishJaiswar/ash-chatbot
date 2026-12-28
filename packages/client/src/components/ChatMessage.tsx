import { CopyIcon } from "lucide-react";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import {
  Message,
  MessageContent,
  MessageFooter,
} from "@/components/ui/message";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller";
import type { Message as AIMessage } from "@/App";
import ReactMarkdown from "react-markdown";
import TypingIndicator from "./TypingIndicator";

function ChatMessage({
  messages,
  isThinking,
  error,
}: {
  messages: AIMessage[];
  isThinking: boolean;
  error: string;
}) {
  return (
    <MessageScrollerProvider autoScroll>
      <MessageScroller>
        <MessageScrollerViewport>
          <MessageScrollerContent>
            {messages.map(({ content, role }, index) => (
              <MessageScrollerItem key={index} className="px-4">
                {role === "user" && (
                  <Message align="end">
                    <MessageContent>
                      <Bubble align="end" variant="muted">
                        <BubbleContent>{content}</BubbleContent>
                      </Bubble>
                    </MessageContent>
                  </Message>
                )}
                {role === "bot" && (
                  <Message>
                    <MessageContent className="gap-2">
                      <ReactMarkdown>{content}</ReactMarkdown>
                      <MessageFooter className="p-0">
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          aria-label="Copy"
                          className="cursor-pointer"
                          onClick={() =>
                            content && navigator.clipboard.writeText(content)
                          }
                        >
                          <CopyIcon />
                        </Button>
                      </MessageFooter>
                    </MessageContent>
                  </Message>
                )}
              </MessageScrollerItem>
            ))}
            {isThinking && <TypingIndicator />}
            {error && <p className="text-red-700">{error}</p>}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
      </MessageScroller>
    </MessageScrollerProvider>
  );
}

export default ChatMessage;
