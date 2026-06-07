export default function Contact() {
  return (
    <section id="contact" className="contact">

      <h2>CONTACT</h2>

      <p>
        Open to Java Full Stack opportunities.
      </p>

      <form>

        <input
          type="text"
          placeholder="Name"
        />

        <input
          type="email"
          placeholder="Email"
        />

        <textarea
          rows="6"
          placeholder="Message"
        />

        <button>
          SUBMIT
        </button>

      </form>

    </section>
  );
}