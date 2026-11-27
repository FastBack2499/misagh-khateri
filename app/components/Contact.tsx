"use client";

import { useState, type FormEventHandler } from "react";
import toast, { Toaster } from "react-hot-toast";
import Button from "./Button";

const formEndpoint = "https://api.web3forms.com/submit";
const fieldClass =
  "w-full rounded-md bg-white/5 px-4 py-3 text-white transition-colors duration-300 placeholder:text-gray-400 hover:bg-white/10 focus:bg-white/10 disabled:opacity-50";

export default function Contact() {
  const [loading, setLoading] = useState(false);

  const onSubmit: FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();
    if (loading) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    setLoading(true);

    try {
      const response = await fetch(formEndpoint, { method: "POST", body: formData });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error("Contact submission failed");

      form.reset();
      toast.success("Your Message has been send successfully.");
    } catch {
      toast.error("There's something goes wrong, try to send your message again!!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-heading" className="flex w-full flex-col items-center bg-primary pt-16 pb-21 md:pb-16">
      <div data-reveal className="px-7 text-center">
        <h2 id="contact-heading" className="py-4 text-2xl font-bold text-white">Contact me</h2>
        <p className="pb-6 font-semibold text-gray-400">Cultivating Connections: Reach Out and Contact with Me</p>
      </div>

      <div data-reveal className="w-full max-w-3xl px-6 py-5 md:w-1/2 lg:px-0">
        <form action={formEndpoint} method="post" onSubmit={onSubmit} aria-busy={loading} className="flex w-full flex-col items-center gap-6">
          <input type="hidden" name="access_key" value="16b92ae9-a1d8-45f2-ad6f-7d698e8fee6f" />

          <label htmlFor="contact-name" className="sr-only">Name</label>
          <input id="contact-name" type="text" name="name" autoComplete="name" required placeholder="Name" disabled={loading} className={fieldClass} />

          <label htmlFor="contact-email" className="sr-only">Email</label>
          <input id="contact-email" type="email" name="email" autoComplete="email" required placeholder="Email" disabled={loading} className={fieldClass} />

          <label htmlFor="contact-message" className="sr-only">Your Message</label>
          <textarea id="contact-message" name="message" required rows={5} placeholder="Your Message..." disabled={loading} className={fieldClass} />

          <Button type="submit" disabled={loading} classname="min-h-10 px-6 text-gray-400 disabled:pointer-events-none disabled:opacity-50">
            Send
          </Button>
        </form>
      </div>

      <Toaster position="top-center" toastOptions={{ style: { backgroundColor: "rgb(23 23 23 / 0.95)", color: "white" } }} />
    </section>
  );
}
