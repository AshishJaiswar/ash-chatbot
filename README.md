# ash-chatbot

To install dependencies:

```bash
bun install
```

To run:

```bash
bun run dev
```

It will start both client and server.

To type check:

```bash
bun check
```

Run `bun lint` to find problems in the code and `bun fmt` to format it.

This project was created using `bun init` in bun v1.5.0. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.

AI model: [Gemini 3.5 Flash Lite](https://aistudio.google.com/docs?utm_source=google&utm_medium=cpc&utm_campaign=Cloud-SS-DR-AIS-FY26-global-gsem-1713578&utm_content=text-ad&utm_term=KW_gemini%20api&gad_source=1&gad_campaignid=23417416052&_gl=1*19qk4fr*_up*MQ..*_gs*MQ..&gclid=Cj0KCQiAi8PZBhDKARIsAMAwa61qU6Ia2i87rt8zjcZNMHqbe9HGrFvarH77seK0mbkXv7_XfWeR5z8aAsviEALw_wcB&gbraid=0AAAAACn9t66LUHIrqIUQJ92slg2C9-8HG)

## Tech stack

- TypeScript, React, bun, Tailwind CSS, shadcn/ui

## Project Architecture

- `packages/server` - Express app containing backend API's calling the Gemini AI model via API.
- `packages/client` - React app containing the UI components for chatbox.

## Chatbot features

- Maintain conversation history
- Input validation
- Error Handling
- Loader
- Copy to clipboard

## App Screenshot

![Ash Chat](image.png)
