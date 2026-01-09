function Contact({ name, email, mobile, company }) {
  return (
    <div>
      <p>
        <b>Nmae:</b> {name}
      </p>
      <p>
        <b>Email:</b> {email}
      </p>
      <p>
        <b>Mobile:</b> {mobile}
      </p>
      <p>
        <b>Company:</b> {company}
      </p>
    </div>
  );
}

export default Contact;
