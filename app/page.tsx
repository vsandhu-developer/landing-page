import { Navbar } from "./navbar";
import { Hero } from "./hero";
import { Services } from "./services";
import { Projects } from "./projects";
import { Testimonials } from "./testimonials";
import { Process } from "./process";
import { FAQ } from "./faq";
import { CTA } from "./cta";
import { ContactForm } from "./contact-form";
import { Footer } from "./footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Projects />
        <Testimonials />
        <Process />
        <section id="contact-form" className="border-b">
          <div className="mx-auto max-w-5xl px-4 py-16">
            <div className="mb-8 max-w-2xl">
              <h2 className="text-3xl font-bold md:text-4xl">Tell us about your project</h2>
              <p className="text-muted-foreground">We’ll reply with next steps, availability, and an estimate.</p>
            </div>
            <ContactForm />
          </div>
        </section>
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
