import AsyncButton from "@/components/AsyncButton/AsyncButton";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import { ContactUsAction } from "@/store/slices/feedback";
import React, { useState, ChangeEvent, FormEvent } from "react";
import toast from "react-hot-toast";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}


const ContactForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const contactUsStore = useAppSelector(store=> store.feedback.contactUs);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: ""
  });



  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      toast.error("Please fill in all fields");
      return;
    }
    dispatch(ContactUsAction(formData));

    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="help-center-contact-form__container">
      <p className="help-center-contact-form__intro">
        If you'd like to send us a message, please fill out the form below, and our support team will get back to you as soon as possible.
      </p>

      <form onSubmit={handleSubmit} className="help-center-contact-form" noValidate>
        <div className="help-center-contact-form__field">
          <label htmlFor="name" className="help-center-contact-form__label">Full Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            className="help-center-contact-form__input"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="help-center-contact-form__field">
          <label htmlFor="email" className="help-center-contact-form__label">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            className="help-center-contact-form__input"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="help-center-contact-form__field">
          <label htmlFor="subject" className="help-center-contact-form__label">Subject:</label>
          <input
            type="text"
            id="subject"
            name="subject"
            className="help-center-contact-form__input"
            value={formData.subject}
            onChange={handleChange}
            required
          />
        </div>

        <div className="help-center-contact-form__field">
          <label htmlFor="message" className="help-center-contact-form__label">Message:</label>
          <textarea
            id="message"
            name="message"
            rows={5}
            className="help-center-contact-form__textarea"
            value={formData.message}
            onChange={handleChange}
            required
          />
        </div>

        <div className="help-center-contact-form__field">
          <AsyncButton label="Send" isLoading={contactUsStore.loading}>
          <button type="submit" className="help-center-contact-form__button"></button>

          </AsyncButton>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
