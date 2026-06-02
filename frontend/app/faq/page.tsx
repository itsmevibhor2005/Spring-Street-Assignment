"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "What is Spring Street?",
    answer:
      "Spring Street is a wealth management firm building an end-to-end global investing platform for resident Indians. We combine deep expertise and quantitative research with thoughtful product design to build trusted, intuitive investing experiences.",
  },
  {
    question: "Who can invest with Spring Street?",
    answer:
      "Spring Street is available to all resident Indians who are looking to invest in global markets. You need to be at least 18 years old and have a valid PAN card and bank account in India.",
  },
  {
    question: "What is the minimum investment amount?",
    answer:
      "Our minimum investment amount varies by product, starting from as low as ₹5,000 for some of our conservative products. Most of our products have a minimum investment of ₹10,000.",
  },
  {
    question: "Are my investments safe with Spring Street?",
    answer:
      "Yes, your investments are secure. We use bank-grade security measures to protect your data and investments. Our platform is regulated, and we work with trusted custodian partners to safeguard your assets.",
  },
  {
    question: "How do I get started?",
    answer:
      "Getting started is easy! Simply sign up on our platform, complete your KYC, browse our products, and start investing. Our team is available 24/7 to help you with any questions you might have.",
  },
  {
    question: "What fees do you charge?",
    answer:
      "We charge an expense ratio that varies by product, typically between 0.8% to 1.5%. There are no hidden fees, and all our charges are transparent and clearly disclosed before you invest.",
  },
  {
    question: "Can I withdraw my money anytime?",
    answer:
      "Yes, you can withdraw your investments at any time. Withdrawal requests are typically processed within 3-5 business days, depending on the product you've invested in.",
  },
  {
    question: "Do you provide tax reports?",
    answer:
      "Yes, we provide comprehensive tax reports that make it easy for you to file your taxes. Our reports include all the necessary details about your investments, gains, and losses.",
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const containerVariants: Variants = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <div className="py-12">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Frequently Asked Questions
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about Spring Street and our
            investment platform.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-4"
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-card border border-border rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className="text-lg font-semibold">{faq.question}</span>

                {openIndex === index ? (
                  <ChevronUp className="w-6 h-6 text-primary flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-6 h-6 text-muted-foreground flex-shrink-0" />
                )}
              </button>

              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    initial={{
                      height: 0,
                      opacity: 0,
                    }}
                    animate={{
                      height: "auto",
                      opacity: 1,
                    }}
                    exit={{
                      height: 0,
                      opacity: 0,
                    }}
                    transition={{
                      duration: 0.3,
                    }}
                  >
                    <div className="px-6 pb-6 text-muted-foreground">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-br from-primary/20 to-primary/5 border border-border rounded-3xl p-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Still have questions?
            </h2>

            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
              We're here to help! Reach out to our team and we'll get back to
              you as soon as possible.
            </p>

            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-primary to-indigo-500 hover:from-primary-hover hover:to-indigo-600 text-white px-8 py-4 rounded-full font-medium text-lg shadow-lg shadow-primary/20"
              >
                Contact Us
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
