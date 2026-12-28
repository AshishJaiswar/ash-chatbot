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

function ChatMessage({ messages }: { messages: AIMessage[] }) {
  return (
    <MessageScrollerProvider autoScroll>
      <MessageScroller>
        <MessageScrollerViewport>
          <MessageScrollerContent>
            {messages.map(({ content, role }, index) => (
              <MessageScrollerItem key={index} scrollAnchor>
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
                      <p>{content}</p>
                      <MessageFooter>
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          aria-label="Copy"
                        >
                          <CopyIcon />
                        </Button>
                      </MessageFooter>
                    </MessageContent>
                  </Message>
                )}
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
      </MessageScroller>
    </MessageScrollerProvider>
  );
}

export default ChatMessage;
