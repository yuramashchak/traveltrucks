
"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-hot-toast";
import styles from "./BookingForm.module.css";
import { createBooking } from "@/lib/api";
import { useParams } from "next/navigation";

const BookSchema = Yup.object({
  name: Yup.string()
    .trim()
    .required("Please enter your name.")
    .matches(
      /^[A-Za-zА-Яа-яІіЇїЄєҐґ\s'-]+$/,
      "Name must contain only letters.",
    )
    .test(
      "full-name",
      "Please enter your full name.",
      (value) => !!value && value.trim().split(/\s+/).length >= 2,
    ),

  email: Yup.string()
    .trim()
    .required("Please enter your email.")
    .email("Invalid email format."),
});

export default function BookingForm() {
  const { id } = useParams<{ id: string }>();

  return (
    <Formik
      initialValues={{ name: "", email: "" }}
      validationSchema={BookSchema}
      onSubmit={async (values, { setSubmitting, resetForm }) => {
        try {
          await createBooking(id, values);
          toast.success("Booking request sent! We'll contact you shortly.");
          resetForm();
        } catch {
          toast.error("Failed to send booking request. Please try again.");
        } finally {
          setSubmitting(false);
        }
      }}
    >
      {({ isSubmitting, errors, submitCount }) => {
        const nameError = submitCount > 0 && Boolean(errors.name);
        const emailError = submitCount > 0 && Boolean(errors.email);

        return (
          <section className={styles.booking}>
            <h2 className={styles.title}>Book your campervan now</h2>

            <p className={styles.description}>
              Stay connected! We are always ready to help you.
            </p>

            <Form className={styles.form} noValidate>
              <div className={styles.fieldWrapper}>
                <div className={styles.inputWrapper}>
                  {nameError && (
                    <span className={styles.errorLabel}>Name*</span>
                  )}

                  <Field
                    name="name"
                    type="text"
                    className={`${styles.input} ${
                      nameError ? styles.inputError : ""
                    }`}
                    placeholder={nameError ? "" : "Name*"}
                  />

                  {nameError && <span className={styles.errorIcon}>!</span>}
                </div>

                {nameError && (
                  <ErrorMessage
                    name="name"
                    component="p"
                    className={styles.errorText}
                  />
                )}
              </div>

              <div className={styles.fieldWrapper}>
                <div className={styles.inputWrapper}>
                  {emailError && (
                    <span className={styles.errorLabel}>Email*</span>
                  )}

                  <Field
                    name="email"
                    type="email"
                    className={`${styles.input} ${
                      emailError ? styles.inputError : ""
                    }`}
                    placeholder={emailError ? "" : "Email*"}
                  />

                  {emailError && <span className={styles.errorIcon}>!</span>}
                </div>

                {emailError && (
                  <ErrorMessage
                    name="email"
                    component="p"
                    className={styles.errorText}
                  />
                )}
              </div>

              <button
                className={styles.button}
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending..." : "Send"}
              </button>
            </Form>
          </section>
        );
      }}
    </Formik>
  );
}
