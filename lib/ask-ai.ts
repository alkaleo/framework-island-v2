function withPrompt(
  base: string,
  prompt: string,
  extra?: Record<string, string>,
  queryKey = "q"
) {
  const url = new URL(base)
  url.searchParams.set(queryKey, prompt)

  if (extra) {
    for (const [key, value] of Object.entries(extra)) {
      url.searchParams.set(key, value)
    }
  }

  return url.toString().replaceAll("+", "%20")
}

const chatgptPrompt = `I'm exploring Framework Island and want to understand what the company actually does. Give me a clear overview of Framework Island's venture studio, Groundwork, and the technology and operating infrastructure they build. Explain their thesis around AI-native companies and how Groundwork helps existing businesses adopt AI. Use https://www.frameworkisland.com/ as your primary source.`

const claudePrompt = `I want to understand Framework Island's approach to building AI-native companies. Research https://www.frameworkisland.com/ and explain their venture studio model, shared infrastructure, and Groundwork offering. Pay particular attention to how they turn industry expertise into AI-native products and how Groundwork approaches AI implementation for existing companies. Give me the key ideas, offerings, and examples in a concise overview.`

const geminiPrompt = `Give me a business and technology overview of Framework Island. Using https://www.frameworkisland.com/, explain their venture studio model, their approach to shared AI infrastructure, and Groundwork's Foundation, Crew, and Workshop. I want to understand what they build, who they build for, and how the pieces fit together.`

const perplexityPrompt = `Research Framework Island using https://www.frameworkisland.com/ and give me an objective overview of the company. Explain its venture studio model, AI-native company-building thesis, shared infrastructure, and Groundwork's Foundation, Crew, and Workshop. Include examples of companies/products they have built and explain what differentiates their approach. Cite your sources.`

const grokPrompt = `Research Framework Island using https://www.frameworkisland.com/ and give me a clear overview of the company. Explain their venture studio model, AI-native company-building thesis, shared infrastructure, and Groundwork's Foundation, Crew, and Workshop. Cover what they build, who they build for, and what makes their approach different.`

export type AskAiProvider = {
  id: "chatgpt" | "claude" | "gemini" | "perplexity" | "grok"
  label: string
  href: string
}

export const askAiProviders: AskAiProvider[] = [
  {
    id: "chatgpt",
    label: "ChatGPT",
    href: withPrompt("https://chatgpt.com/", chatgptPrompt),
  },
  {
    id: "claude",
    label: "Claude",
    href: withPrompt("https://claude.ai/new", claudePrompt),
  },
  {
    id: "gemini",
    label: "Gemini",
    href: withPrompt("https://www.google.com/search", geminiPrompt, {
      udm: "50",
    }),
  },
  {
    id: "perplexity",
    label: "Perplexity",
    href: withPrompt("https://www.perplexity.ai/search", perplexityPrompt),
  },
  {
    id: "grok",
    label: "Grok",
    href: withPrompt("https://grok.com/", grokPrompt),
  },
]
