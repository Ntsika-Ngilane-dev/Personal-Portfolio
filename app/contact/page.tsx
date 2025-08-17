import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <section className="py-16 max-w-2xl">
      <h1 className="text-3xl font-semibold">Let’s build something great</h1>
      <p className="text-white/70 mt-2">Tell me about the role or project. I usually reply within a day.</p>
      <div className="mt-8 card">
        <ContactForm />
      </div>
      <div className="mt-6 text-sm text-white/60">
        Prefer email? <a className="link" href="mailto:hello@workngilane@gmail.com">hello@ntsika.dev</a>
      </div>
    </section>
  );
}
