import ContactIntro from "../sections/contact/ContactIntro";
import DirectContact from "../sections/contact/DirectContact";
import ContactForm from "../sections/contact/ContactForm";
import "../styles/pages/Contact.css";

export default function Contact() {
  return (
    <main className="contact">
      <ContactIntro />
      <section className="contact-layout">
        <DirectContact />
        <ContactForm />
      </section>
    </main>
  );
}
