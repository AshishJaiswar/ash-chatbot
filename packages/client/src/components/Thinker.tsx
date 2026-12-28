import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace";
import { CircleCheckIcon } from "lucide-react";

function Thinker() {
  return (
    <Trace>
      <TraceCollapsible>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <CircleCheckIcon />
            </TraceIcon>
            <TraceTitle>Thinking...</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
      </TraceCollapsible>
    </Trace>
  );
}

export default Thinker;
