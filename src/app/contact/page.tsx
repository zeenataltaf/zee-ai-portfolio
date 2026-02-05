import ContactForm from "../components/ContactForm"

export default function Contact() {
  return (
    <div className="container mx-auto">
      <h1 className="text-4xl font-bold mb-6 text-green-800">Contact Me</h1>

      {/* Social Links */}
      <div className="flex gap-4 mb-6">
        <a
          href="https://wa.me/923001234567"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 text-white px-5 py-2 rounded-lg hover:bg-green-600 transition"
        >
          WhatsApp
        </a>

        <a
          href="https://facebook.com/yourprofile"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Facebook
        </a>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6">
        <p className="mb-4">
          I'd love to hear from you! Whether you have a project idea, a question, or just want to say hello, feel free
          to reach out using the form below.
        </p>
        <ContactForm />
      </div>
    </div>
  )
}
