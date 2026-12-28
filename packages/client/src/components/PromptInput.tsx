import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import { ArrowUpIcon, PlusIcon } from "lucide-react";
import { useRef } from "react";
import { useForm } from "react-hook-form";

interface FormData {
  prompt: string;
}

function PromptInput({ onSubmit }: { onSubmit: (prompt: string) => void }) {
  const formRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { register, handleSubmit, reset, formState } = useForm<FormData>();

  const onFormSubmit = async ({ prompt }: FormData) => {
    reset();
    onSubmit(prompt);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSubmit(onFormSubmit)();
    }
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit(onFormSubmit)} className="mt-4">
      <InputGroup>
        <InputGroupTextarea
          {...register("prompt", {
            required: true,
            validate: (value) => value.trim().length > 0,
          })}
          onKeyDown={onKeyDown}
          placeholder="Ask the AI anything..."
          className="p-3"
          maxLength={1000}
        />
        <InputGroupAddon align="block-end">
          <InputGroupButton
            size="icon-sm"
            variant="outline"
            className="rounded-full"
            aria-label="Attach files"
            onClick={() => inputRef.current?.click()}
          >
            <PlusIcon />
          </InputGroupButton>
          <InputGroupButton
            type="submit"
            size="icon-sm"
            variant="default"
            className="ml-auto rounded-full"
            disabled={!formState.isValid}
            aria-label="Send"
          >
            <ArrowUpIcon />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </form>
  );
}

export default PromptInput;
