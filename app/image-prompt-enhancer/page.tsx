import type { Metadata } from "next";
import Link from "next/link";
import PromptEnhancer from "@/components/PromptEnhancer";
import RecognitionBadge from "@/components/RecognitionBadge";
import Footer from "@/components/Footer";
import { breadcrumbSchema } from "@/lib/schema";

const BASE_URL = "https://www.promhance.com";
const PATH = "/image-prompt-enhancer";
const URL = `${BASE_URL}${PATH}`;
const TITLE = "Free AI Image Prompt Enhancer — Better Image Prompts";
const DESCRIPTION =
  "Turn a short idea into a detailed image prompt for ChatGPT, Gemini, FLUX or Stable Diffusion. Adds lighting, composition and style. Free, no account needed.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "image prompt enhancer",
    "ai image prompt enhancer",
    "image prompt improver",
    "enhance prompt for image generation",
    "flux prompt enhancer",
    "stable diffusion prompt enhancer",
    "gemini image prompt",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    type: "website",
    images: [{ url: "/og", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og"] },
};

const PARTS = [
  { part: "Subject", question: "Who or what is it, and what is it doing?", example: "an elderly watchmaker examining a tiny gear" },
  { part: "Setting", question: "Where and when?", example: "in a cluttered workshop on a rainy evening" },
  { part: "Composition", question: "How is it framed?", example: "close-up from slightly above, shallow depth of field" },
  { part: "Light", question: "Where does the light come from?", example: "one warm desk lamp from the left, cool window light behind" },
  { part: "Style", question: "Photo, painting, 3D or something else?", example: "realistic documentary photograph" },
  { part: "Limits", question: "What shape, text or exclusions matter?", example: "4:5 portrait, no text" },
];

const TOOLS = [
  {
    name: "ChatGPT images",
    body: "State what the image is for, then describe the scene, subject, details and constraints. If you need words in the image, put them in quotes and say where they go. You can list things to leave out, such as watermarks or extra text.",
    example:
      "A square product photo for a coffee brand's online shop. A matte green coffee bag stands on a pale oak table, with a few beans scattered in front. Soft morning light from the left and a plain cream background. The bag reads \"Northline\" once, in white capitals. No other text or watermark.",
    source: { label: "OpenAI's image prompting guide", href: "https://developers.openai.com/api/docs/guides/image-prompting" },
  },
  {
    name: "Gemini (Nano Banana)",
    body: "Describe the scene in full sentences. Google says a descriptive paragraph almost always gives a better, more coherent image than a list of keywords.",
    example:
      "Create a photo of a red fox pausing at the edge of a snowy pine forest at dawn. It looks back over its shoulder toward the camera, with its breath visible in the cold air. Low sun behind the trees gives its fur a thin golden outline. Shot at eye level with a softly blurred background.",
    source: {
      label: "Google's Gemini image prompting guide",
      href: "https://developers.googleblog.com/en/how-to-prompt-gemini-2-5-flash-image-generation-for-the-best-results/",
    },
  },
  {
    name: "FLUX",
    body: "Write plain sentences and describe what should be there. FLUX 3 Image has no negative prompt field, so \"an empty promenade\" works better than \"no crowds\".",
    example:
      "An empty seaside promenade just after rain, seen from the middle of the path. Wet paving stones reflect a row of lit street lamps that lead toward a distant lighthouse. Deep blue evening sky with a thin orange line at the horizon. Realistic wide-angle photograph.",
    source: { label: "Black Forest Labs' prompting guide", href: "https://docs.bfl.ai/guides/prompting_unified_technical" },
  },
  {
    name: "Stable Diffusion",
    body: "Put what you want in the main prompt and what you don't want in the separate negative prompt box, if your app has one. Don't write \"no blur\" in the main prompt.",
    example:
      "Prompt: a cozy reading nook with a green velvet armchair, tall bookshelves, afternoon light through a round window, detailed interior photograph\n\nNegative prompt: blurry, low quality, distorted, people, text",
    source: {
      label: "Hugging Face's guide to negative prompts",
      href: "https://huggingface.co/docs/diffusers/main/en/using-diffusers/conditional_image_generation",
    },
  },
];

const PHOTO_PROMPT = `Improve the quality of the attached photo. Change only sharpness, noise, exposure and white balance.

Keep the person's face, expression, skin texture, hair, clothing, pose and the background exactly as they are. Do not smooth skin, change the framing or add anything new.

The result should look like the same photo taken with a better camera.`;

const FAQS = [
  {
    q: "What is an image prompt enhancer?",
    a: "An image prompt enhancer rewrites a short idea into a fuller description that an AI image generator can follow. It adds visual details you left out, such as setting, composition, light and style. It improves the text you give the generator and does not create or edit the image itself.",
  },
  {
    q: "Which image generators does it work with?",
    a: "The result is plain text, so you can paste it into ChatGPT, Gemini, FLUX, Stable Diffusion, Midjourney and most other text-to-image tools. If you mainly use Midjourney, try our Midjourney Prompt Generator page.",
  },
  {
    q: "Can I use it with Perchance?",
    a: "Yes. Improve your prompt here, copy the result and paste it into the description box of the Perchance image generator you use. Perchance generators are made by different people, so length limits and results vary. Promhance is not affiliated with Perchance.",
  },
  {
    q: "Can it improve the quality of a photo I already have?",
    a: "No. Promhance works on text and does not accept photo uploads. To clean up a photo, use an AI tool that can edit images and give it a prompt like the photo quality prompt on this page.",
  },
  {
    q: "Is a longer image prompt always better?",
    a: "No. Add details that change what you see and leave out the rest. If two details conflict, such as harsh midday sun and soft moody light, the result becomes less predictable. When an image is close, change one thing at a time.",
  },
  {
    q: "Is the image prompt enhancer free?",
    a: "Yes. It is free with no account or credit card required. Monthly usage limits apply.",
  },
];

const RELATED = [
  { href: "/ai-prompt-generator", label: "AI Prompt Generator" },
  { href: "/midjourney-prompt-generator", label: "Midjourney Prompt Generator" },
  { href: "/viral-prompts", label: "Viral AI Prompts" },
  { href: "/prompt-improver", label: "AI Prompt Improver" },
  { href: "/", label: "Prompt Enhancer" },
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Promhance Image Prompt Enhancer",
    applicationCategory: "DesignApplication",
    operatingSystem: "Any",
    description: DESCRIPTION,
    url: URL,
    publisher: { "@id": `${BASE_URL}/#organization` },
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Image Prompt Enhancer", path: PATH },
  ]),
];

const H2 = "text-2xl sm:text-3xl font-bold text-white mb-4 tracking-tight text-center";
const BODY = "text-base text-[#a1a1a1] leading-relaxed";
const INTRO = `${BODY} max-w-xl mx-auto text-center mb-8`;
const CARD = "rounded-2xl bg-[#111111] border border-[#2a2a2a]";
const LINK = "text-blue-400 hover:text-blue-300 underline underline-offset-4";

export default function ImagePromptEnhancerPage() {
  return (
    <main className="relative min-h-screen flex flex-col items-center overflow-hidden bg-[#0a0a0a] text-[#f5f5f5] selection:bg-white/20 pt-24">
      <div className="relative z-10 w-full flex flex-col items-center flex-grow mb-12">
        <div className="w-full max-w-[1400px] mx-auto px-6 sm:px-10">
          <div className="mb-6 sm:mb-10 text-center space-y-4 pt-12 sm:pt-16">
            <h1 className="animate-fade-in-up text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
              AI Image Prompt Enhancer
            </h1>
            <p className="animate-fade-in-up max-w-xl mx-auto text-base sm:text-lg text-[#a1a1a1] leading-relaxed">
              Describe the picture you have in mind. Promhance adds the light, framing and style an image generator
              needs.
            </p>
            <div className="animate-fade-in-up pt-2" style={{ animationDelay: "210ms" }}>
              <RecognitionBadge />
            </div>
          </div>
          <div className="animate-fade-in-up pb-4">
            <PromptEnhancer defaultMode="Image Generation" />
          </div>
        </div>

        <article className="w-full max-w-5xl mx-auto px-6 sm:px-10 py-16 sm:py-20 border-t border-[#1a1a1a] space-y-16 sm:space-y-24">
          <section>
            <h2 className={H2}>What makes a good image prompt?</h2>
            <p className={INTRO}>
              A good image prompt answers the questions a photographer or illustrator would ask before starting.
              Anything you leave out, the generator decides for you.
            </p>
            <div className={`${CARD} overflow-x-auto`}>
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#2a2a2a] text-white">
                    <th scope="col" className="p-4 font-semibold">Part</th>
                    <th scope="col" className="p-4 font-semibold">Question to answer</th>
                    <th scope="col" className="p-4 font-semibold">Example</th>
                  </tr>
                </thead>
                <tbody>
                  {PARTS.map((p) => (
                    <tr key={p.part} className="border-b border-[#1a1a1a] last:border-0 align-top text-[#a1a1a1]">
                      <th scope="row" className="p-4 font-medium text-[#f5f5f5]">{p.part}</th>
                      <td className="p-4 leading-relaxed">{p.question}</td>
                      <td className="p-4 leading-relaxed">{p.example}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className={H2}>Image prompts for ChatGPT, Gemini, FLUX and Stable Diffusion</h2>
            <p className={INTRO}>
              The same idea needs slightly different wording in each tool, especially for things you don&apos;t want in
              the picture.
            </p>
            <div className="grid gap-5 md:grid-cols-2 sm:gap-6">
              {TOOLS.map((tool) => (
                <div key={tool.name} className={`${CARD} p-5 sm:p-6`}>
                  <h3 className="text-lg font-semibold text-white mb-2">{tool.name}</h3>
                  <p className={BODY}>{tool.body}</p>
                  <div className="border-t border-[#2a2a2a] mt-4 pt-4">
                    <p className="text-sm font-semibold text-blue-400 mb-1">Example prompt</p>
                    <p className="text-sm text-[#d4d4d4] leading-relaxed whitespace-pre-line">{tool.example}</p>
                  </div>
                  <p className="text-sm text-[#a1a1a1] mt-4">
                    Source:{" "}
                    <a href={tool.source.href} target="_blank" rel="noreferrer" className={LINK}>
                      {tool.source.label}
                    </a>
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className={H2}>Change the look without starting over</h2>
            <p className={`${BODY} max-w-xl mx-auto`}>
              After the first result, use the quick actions to make the prompt more detailed, simpler, cinematic or
              photorealistic. Each change is saved as a new version, so you can go back to an earlier one.
            </p>
          </section>

          <section>
            <h2 className={H2}>Prompt to enhance photo quality</h2>
            <p className={INTRO}>
              If you want to clean up a photo you already have, upload it to an AI tool that can edit images, such as
              ChatGPT or Gemini, and use this prompt. Listing what must stay the same matters most.
            </p>
            <pre className={`${CARD} max-w-3xl mx-auto p-5 text-sm text-[#d4d4d4] leading-relaxed whitespace-pre-wrap font-mono`}>{PHOTO_PROMPT}</pre>
            <p className={`${BODY} max-w-xl mx-auto text-center mt-6`}>
              Compare faces and small details with the original afterwards. AI editing redraws parts of the image and
              can invent detail that was never there.
            </p>
          </section>

          <section>
            <h2 className={`${H2} mb-6`}>Frequently asked questions</h2>
            <div className="space-y-3 max-w-3xl mx-auto">
              {FAQS.map((faq) => (
                <div key={faq.q} className={`${CARD} p-6`}>
                  <h3 className="text-base sm:text-lg font-semibold text-white mb-2 leading-snug">{faq.q}</h3>
                  <p className={`${BODY} max-w-2xl`}>{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          <nav aria-label="Related tools" className="flex flex-wrap justify-center gap-3">
            {RELATED.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="text-sm px-4 py-2 rounded-xl bg-[#111111] border border-[#2a2a2a] text-[#d4d4d4] hover:border-blue-500/40 transition-colors"
              >
                {r.label}
              </Link>
            ))}
          </nav>
        </article>
      </div>

      {SCHEMAS.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <Footer />
    </main>
  );
}
