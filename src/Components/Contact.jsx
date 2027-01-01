import React, { useState } from "react";
import { useInView } from "react-intersection-observer";
import {
  FiMail,
  FiMapPin,
  FiSend,
  FiCheckCircle,
  FiAlertCircle,
  FiPhone,
  FiBriefcase,
} from "react-icons/fi";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const Contact = () => {
  const { t } = useTranslation();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [serverError, setServerError] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error for the field being edited
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setServerError("");
  };

  // Client-side validation
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = t("contact.errors.nameRequired");
    } else if (formData.name.trim().length < 3) {
      newErrors.name = t("contact.errors.nameLength");
    }

    if (!formData.email.trim()) {
      newErrors.email = t("contact.errors.emailRequired");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = t("contact.errors.emailInvalid");
    }

    if (!formData.subject.trim()) {
      newErrors.subject = t("contact.errors.subjectRequired");
    } else if (formData.subject.trim().length < 3) {
      newErrors.subject = t("contact.errors.subjectLength");
    }

    if (!formData.message.trim()) {
      newErrors.message = t("contact.errors.messageRequired");
    } else if (formData.message.trim().length < 10) {
      newErrors.message = t("contact.errors.messageLength");
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    setServerError("");

    if (!validateForm()) {
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch(
        `https://portfolio-backend-zeta-lemon.vercel.app/api/contact`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...formData,
            website: "",
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        if (data.errors) {
          const backendErrors = {};

          data.errors.forEach((error) => {
            const fieldKey = `contact.errors.${error.field}Required`;
            backendErrors[error.field] = t(fieldKey, {
              defaultValue: t("contact.errors.sendFailed"),
            });
          });

          setErrors(backendErrors);
          setStatus("idle");
          return;
        }

        throw new Error(t("contact.errors.sendFailed"));
      }

      setStatus("success");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

      setErrors({});
    } catch (error) {
      setStatus("error");
      setServerError(
        error.message || t("contact.errors.generic"),
      );
    }
  };

  const contactInfo = [
    {
      icon: <FiMail />,
      title: t("contact.info.email"),
      value: "malikhassanhu55@gmail.com",
      link: "mailto:malikhassanhu55@gmail.com",
    },
    {
      icon: <FiPhone />,
      title: t("contact.info.phone"),
      value: "+92 319 5586305",
      link: "tel:+923195586305",
    },
    {
      icon: <FiMapPin />,
      title: t("contact.info.location"),
      value: t("contact.info.locationValue"),
      link: null,
    },
    {
      icon: <FiBriefcase />,
      title: t("contact.info.availability"),
      value: t("contact.info.availabilityValue"),
      link: null,
    },
  ];

  const socialLinks = [
    {
      icon: <FaGithub />,
      name: "GitHub",
      url: "https://github.com/NomanHassan4518",
    },
    {
      icon: <FaLinkedinIn />,
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/noman-hassan-36a983270/",
    },
  ];

  // Reusable field error message
  const FieldError = ({ error }) =>
    error ? (
      <p role="alert" className="mt-1.5 text-xs text-red-500">
        {error}
      </p>
    ) : null;

  // Input styling based on validation state
  const getFieldClass = (field) =>
    `w-full rounded-lg border ${
      errors[field]
        ? "border-red-500 focus:border-red-500 focus:ring-red-500/10"
        : "border-gray-200 focus:border-primary focus:ring-primary/10"
    } bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:ring-2 dark:bg-[#222222] dark:text-white dark:placeholder:text-gray-500 dark:border-white/10`;

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-secondary-light px-5 py-20 text-gray-900 transition-colors duration-300 dark:bg-[#141414] dark:text-white sm:px-10 lg:px-16 xl:px-24 lg:py-28"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-primary/10 blur-[100px]" />

      <div className="pointer-events-none absolute -left-40 bottom-20 h-96 w-96 rounded-full bg-primary/10 blur-[100px]" />

      <div className="relative">
        {/* Section Heading */}
        <div
          className={`mb-16 text-center transition-all duration-700 ${
            inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <h2 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            {t("contact.title")}{" "}
            <span className="text-primary-dark dark:text-primary-light">
              {t("contact.titleHighlight")}
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-400 sm:text-base">
            {t("contact.description")}
          </p>
        </div>

        {/* Contact Content */}
        <div
          ref={ref}
          className="grid grid-cols-1 items-stretch lg:grid-cols-[0.85fr_1.15fr]"
        >
          {/* Left Side */}
          <div
            className={`flex flex-col justify-between rounded-l-lg border border-gray-200/80 bg-white p-7 shadow-sm transition-all duration-700 dark:border-white/10 dark:bg-[#171717] sm:p-9 ${
              inView ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"
            }`}
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-[2px] text-primary-dark dark:text-primary-light">
                {t("contact.information")}
              </span>

              <h3 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
                {t("contact.heading")}
              </h3>

              <p className="mt-5 text-sm leading-7 text-gray-600 dark:text-gray-400">
                {t("contact.intro")}
              </p>

              <div className="mt-9 space-y-5">
                {contactInfo.map((item) => (
                  <div key={item.title} className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-xl text-primary-dark dark:text-primary-light">
                      {item.icon}
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                        {item.title}
                      </p>

                      {item.link ? (
                        <a
                          href={item.link}
                          dir={item.title === t("contact.info.phone") ? "ltr" : "auto"}
                          className="mt-1 block break-all text-sm font-semibold text-gray-800 transition-colors hover:text-primary-dark dark:text-gray-200 dark:hover:text-primary-light"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="mt-1 text-sm font-semibold text-gray-800 dark:text-gray-200">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 border-t border-gray-200 pt-7 dark:border-white/10">
              <p className="mb-5 text-xs font-bold uppercase tracking-[2px] text-gray-500 dark:text-gray-400">
                {t("contact.connect")}
              </p>

              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary hover:bg-gray-50 text-lg text-white hover:text-gray-600 transition-all duration-300 hover:-translate-y-1 hover:border-primary dark:hover:bg-[#222222] dark:text-white dark:bg-primary dark:hover:text-gray-300"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div
            className={`rounded-r-lg border border-gray-200/80 bg-white p-7 shadow-sm transition-all duration-700 dark:border-white/10 dark:bg-[#171717] sm:p-9 ${
              inView ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
            }`}
            style={{ transitionDelay: "150ms" }}
          >
            <div className="mb-8">
              <h3 className="text-2xl font-extrabold">{t("contact.form.title")}</h3>

              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                {t("contact.form.description")}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300"
                  >
                    {t("contact.form.name")} <span className="text-primary">*</span>
                  </label>

                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder={t("contact.form.namePlaceholder")}
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={getFieldClass("name")}
                  />

                  <div id="name-error">
                    <FieldError error={errors.name} />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300"
                  >
                    {t("contact.form.email")} <span className="text-primary">*</span>
                  </label>

                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder={t("contact.form.emailPlaceholder")}
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={getFieldClass("email")}
                  />

                  <div id="email-error">
                    <FieldError error={errors.email} />
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300"
                >
                  {t("contact.form.subject")} <span className="text-primary">*</span>
                </label>

                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder={t("contact.form.subjectPlaceholder")}
                  value={formData.subject}
                  onChange={handleChange}
                  aria-invalid={!!errors.subject}
                  aria-describedby={
                    errors.subject ? "subject-error" : undefined
                  }
                  className={getFieldClass("subject")}
                />

                <div id="subject-error">
                  <FieldError error={errors.subject} />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300"
                >
                  {t("contact.form.message")} <span className="text-primary">*</span>
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  placeholder={t("contact.form.messagePlaceholder")}
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={!!errors.message}
                  aria-describedby={
                    errors.message ? "message-error" : undefined
                  }
                  className={`${getFieldClass("message")} resize-none`}
                />

                <div id="message-error">
                  <FieldError error={errors.message} />
                </div>
              </div>

              {/* Status Messages */}
              {status === "success" && (
                <div
                  role="status"
                  className="flex items-center gap-2 rounded-lg border border-green-500/20 bg-green-500/10 p-3 text-sm text-green-600 dark:text-green-400"
                >
                  <FiCheckCircle size={18} />
                  {t("contact.success")}
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-600 dark:text-red-400"
                >
                  <FiAlertCircle size={18} />
                  {serverError}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === "loading"}
                className="group inline-flex w-full items-center justify-center gap-3 rounded-lg bg-primary-dark px-6 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-primary/10 transition-all duration-300 hover:gap-5 hover:bg-primary disabled:cursor-not-allowed disabled:opacity-60 dark:bg-primary dark:text-gray-950 dark:hover:bg-primary-light"
              >
                {status === "loading" ? t("contact.form.loading") : t("contact.form.send")}

                {status === "loading" ? (
                  <svg
                    className="h-5 w-5 animate-spin text-white dark:text-gray-950"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8H4z"
                    ></path>
                  </svg>
                ) : (
                  <FiSend className="transition-transform duration-300 group-hover:translate-x-1" />
                )}
              </button>

              <p className="text-center text-xs text-gray-500 dark:text-gray-500">
                {t("contact.form.privacy")}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
