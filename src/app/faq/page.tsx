import type { Metadata } from "next";
import { FAQS } from "@/lib/faqs";
import styles from "./faq.module.css";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about Podcast Hub",
};

export default function FAQPage() {
  return (
    <>
      <h1 style={{ marginTop: "2rem", marginBottom: "1rem" }}>Frequently Asked Questions</h1>
      <p style={{ marginBottom: "2rem", color: "var(--color-secondary)", maxWidth: "800px" }}>
        Find answers to common questions about Podcast Hub, how to listen, submit topics, and more.
      </p>

      <div className={styles.faqContainer}>
        {FAQS.map((faq) => (
          <div key={faq.id} className={styles.faqItem}>
            <h3 className={styles.faqQuestion}>{faq.question}</h3>
            <p className={styles.faqAnswer}>{faq.answer}</p>
          </div>
        ))}
      </div>
    </>
  );
}
