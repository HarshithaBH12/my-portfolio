import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

function Contact() {
  return (
    <section id="contact" className="contact" data-aos="fade-up">
      <h2>Get In Touch</h2>

      <p>
        Open to Software Engineering, Data Analytics,
        Artificial Intelligence, Graduate Trainee and
        Associate opportunities.
      </p>

      <div className="contact-info" data-aos="zoom-in">

        <a
          href="mailto:harshithab3h@gmail.com"
          target="_blank"
          rel="noreferrer"
        >
          <MdEmail />
          Email
        </a>

        <a
          href="https://www.linkedin.com/in/harshitha-bh-57b013313/"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedinIn />
          LinkedIn
        </a>

        <a
          href="https://github.com/HarshithaBH12"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub />
          GitHub
        </a>
<div className="footer-brand">
  HARSHITHA BH
</div>
      </div>
    </section>
  );
}

export default Contact;