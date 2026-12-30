
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt
} from 'react-icons/fa';

function Contact() {

  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);

    const name = formData.get('name');
    const email = formData.get('email');

    alert(`Thank you ${name}! Your message has been received.`);

    event.target.reset();
  };

  return (
    <section className="contact" id="contact">

      <h2 className="section-title">
        Contact <span>Me</span>
      </h2>

      <div className="contact-container">

        <div className="contact-info">

          <h3>Let's Work Together</h3>

          <p>
            Have a project or opportunity in mind?
            Feel free to contact me.
          </p>

          <div className="contact-info-item">
            <FaEnvelope />
            <span>your-email@gmail.com</span>
          </div>

          <div className="contact-info-item">
            <FaPhone />
            <span>+91 XXXXXXXXXX</span>
          </div>

          <div className="contact-info-item">
            <FaMapMarkerAlt />
            <span>Kerala, India</span>
          </div>

        </div>

        <form className="contact-form" onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            required
          ></textarea>

          <button type="submit" className="btn">
            Send Message
          </button>

        </form>

      </div>
    </section>
  );
}

export default Contact;
