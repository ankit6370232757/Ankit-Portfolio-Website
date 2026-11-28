import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import { FiGithub, FiLinkedin, FiSend } from "react-icons/fi";
import "react-toastify/dist/ReactToastify.css";

const Contact = () => {
  const form = useRef(null);
  const [isSending, setIsSending] = useState(false);

  const sendEmail = async (event) => {
    event.preventDefault();
    if (!form.current || isSending) return;

    setIsSending(true);

    try {
      await emailjs.sendForm(
        "service_mzzwj9i",
        "template_8878qzl",
        form.current,
        "MOKIlEst_HC4JCzZO"
      );
      form.current.reset();
      toast.success("Message sent successfully!", { theme: "dark" });
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("Message could not be sent. Please try again.", { theme: "dark" });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="content-section">
      <div className="site-container">
        <header className="section-heading">
          <p className="section-kicker">Have a project in mind?</p>
          <h2 className="section-title">Let’s connect</h2>
          <p className="section-description">
            I’m open to conversations about full-stack development, interesting projects, and new opportunities.
          </p>
        </header>

        <div className="contact-layout">
          <aside className="contact-copy glass-panel">
            <h3>Say hello.</h3>
            <p>
              Share a little about what you’re working on and I’ll get back to you.
              You can also find me on GitHub or LinkedIn.
            </p>
            <a
              className="contact-link"
              href="https://github.com/ankit6370232757"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiGithub aria-hidden="true" />
              github.com/ankit6370232757
            </a>
            <a
              className="contact-link"
              href="https://www.linkedin.com/in/ankit-kumar-rath-609020339/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiLinkedin aria-hidden="true" />
              Connect on LinkedIn
            </a>
          </aside>

          <form
            className="contact-form glass-panel"
            ref={form}
            onSubmit={sendEmail}
          >
            <label>
              Your name
              <input name="user_name" type="text" placeholder="How should I address you?" required />
            </label>
            <label>
              Email address
              <input name="user_email" type="email" placeholder="you@example.com" required />
            </label>
            <label>
              Subject
              <input name="subject" type="text" placeholder="What would you like to discuss?" required />
            </label>
            <label>
              Message
              <textarea name="message" rows="4" placeholder="Tell me a little about your project..." required />
            </label>
            <button className="button-primary" type="submit" disabled={isSending}>
              <FiSend aria-hidden="true" />
              {isSending ? "Sending…" : "Send message"}
            </button>
          </form>
        </div>
      </div>

      <ToastContainer className="toast-container" position="bottom-right" />
    </section>
  );
};

export default Contact;
