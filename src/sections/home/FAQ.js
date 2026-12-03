import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/sections/home/FAQ.css";

const FAQ = () => {
  const [clickedIndex, setClickedIndex] = useState(null);
  const [activeSection, setActiveSection] = useState(null);
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleFaq = (index) => {
    if (expandedIndex === index) {
      setExpandedIndex(null);
    } else {
      setExpandedIndex(index);
    }
  };

  const faqelement = [
    { id: 1, name: "Shipping & Delivery" },
    { id: 2, name: "Orders" },
    { id: 3, name: "Payments" },
    { id: 4, name: "Returns & Exchanges" },
    { id: 5, name: "Product & Support" },
  ];

  const faqd1 = [
    {
      question1: "How long does delivery take?",
      answer: (
        <>
          <p>
            Delivery timelines depend on your location. Orders within major
            cities are usually processed faster, while deliveries outside those
            areas may take a little longer.
          </p>
          <p>
            We always aim to get your order to you as quickly and smoothly as
            possible across Nigeria.
          </p>
          <ul className="faqul">
            <li>Lagos orders may arrive faster depending on dispatch time.</li>
            <li>Nationwide delivery is available across Nigeria.</li>
            <li>Timelines may vary during peak periods or public holidays.</li>
          </ul>
        </>
      ),
    },
    {
      question2: "Do you deliver nationwide?",
      answer: (
        <>
          <p>
            <strong>Yes, we deliver across Nigeria.</strong>
          </p>
          <p>
            No matter where you are located, we work to make our products
            accessible to you through reliable delivery partners.
          </p>
        </>
      ),
    },
    {
      question3: "How can I track my order?",
      answer: (
        <>
          <p>
            Once your order has been processed, tracking details will be made
            available so you can stay updated on its status.
          </p>
          <p className="tracking-p">
            <Link to="/track-order">Track Order</Link>
          </p>
        </>
      ),
    },
    {
      question4: "How much does delivery cost?",
      answer: (
        <>
          <p>
            Delivery fees may vary based on your location and the size of your
            order.
          </p>
          <p>
            The final delivery cost will always be shown clearly before you
            complete checkout.
          </p>
        </>
      ),
    },
  ];

  const faqd2 = [
    {
      question1: "How do I place an order?",
      answer: (
        <>
          <p>
            Placing an order is simple. Browse your favorite items, add them to
            your cart, and proceed to checkout to complete your purchase.
          </p>
        </>
      ),
    },
    {
      question2: "Can I change or cancel my order?",
      answer: (
        <>
          <p>
            Yes, but only before your order has been processed. If you need to
            make any changes, please reach out as soon as possible.
          </p>
          <p className="tracking-p">
            <Link to="/contact-us">Contact Us</Link>
          </p>
        </>
      ),
    },
    {
      question3: "How do I know my order was successful?",
      answer: (
        <>
          <p>
            After a successful checkout, your order details will be confirmed so
            you know your purchase went through correctly.
          </p>
        </>
      ),
    },
    {
      question4: "Can I order without creating an account?",
      answer: (
        <>
          <p>
            Depending on your checkout setup, you may be able to place an order
            as a guest. If not, creating an account only takes a few moments.
          </p>
        </>
      ),
    },
  ];

  const faqd3 = [
    {
      question1: "What payment methods do you accept?",
      answer: (
        <>
          <p>
            We offer secure payment options, and the available payment methods
            will be displayed at checkout.
          </p>
        </>
      ),
    },
    {
      question2: "Is payment on your website secure?",
      answer: (
        <>
          <p>
            <strong>Yes, your payment is protected.</strong>
          </p>
          <p>
            We use secure payment processes to help keep every transaction safe
            and reliable.
          </p>
        </>
      ),
    },
    {
      question3: "When will I be charged?",
      answer: (
        <>
          <p>
            Payment is processed at checkout. Once your transaction is completed
            successfully, your payment will be confirmed immediately.
          </p>
        </>
      ),
    },
    {
      question4: "What should I do if my payment fails?",
      answer: (
        <>
          <p>
            If your payment does not go through, please try again carefully or
            use another payment option if available.
          </p>
          <p>
            If the issue continues, reach out to our support team for help.
          </p>
        </>
      ),
    },
  ];

  const faqd4 = [
    {
      question1: "Can I return an item?",
      answer: (
        <>
          <p>
            Returns depend on the item and its condition. We recommend reviewing
            our return policy carefully before making a request.
          </p>
        </>
      ),
    },
    {
      question2: "What if I receive a damaged or wrong item?",
      answer: (
        <>
          <p>
            Please reach out immediately. If there is any issue with your order,
            contact us as soon as possible so we can review the situation and
            help resolve it quickly.
          </p>
        </>
      ),
    },
    {
      question3: "Do you offer exchanges?",
      answer: (
        <>
          <p>
            Exchanges may be available depending on product availability and the
            nature of the issue.
          </p>
        </>
      ),
    },
    {
      question4: "How do I request help with a return?",
      answer: (
        <>
          <p className="tracking-p">
            <Link to="/contact-us">Contact Us</Link>
          </p>
        </>
      ),
    },
  ];

  const faqd5 = [
    {
      question1: "Are your products authentic?",
      answer: (
        <>
          <p>
            <strong>Yes, authenticity matters to us.</strong>
          </p>
          <p>
            We are committed to offering carefully selected products that meet
            our quality standards.
          </p>
        </>
      ),
    },
    {
      question2: "How do I contact support?",
      answer: (
        <>
          <p>
            For order help, product questions, or general support, please reach
            out through our contact page.
          </p>
          <p className="tracking-p">
            <Link to="/contact-us">Go to Contact Page</Link>
          </p>
        </>
      ),
    },
    {
      question3: "Can you help me choose the right items?",
      answer: (
        <>
          <p>
            Yes. If you need help picking pieces that suit your taste, style, or
            needs, our team can assist you.
          </p>
        </>
      ),
    },
    {
      question4: "Do you update your collections often?",
      answer: (
        <>
          <p>
            Yes, we refresh our selection regularly so you can always discover
            something new and stylish.
          </p>
        </>
      ),
    },
  ];

  return (
    <div className="faq-container" id="faq">
      <div className="faq-header">
        <h2>Frequently Asked Questions</h2>
        <p>Find answers to common questions about our products, orders, and more.</p>
      </div>
      <div className="faq-title">
        {faqelement.map((faq, index) => (
          <div
            className={`title ${clickedIndex === index ? "clicked" : ""}`}
            key={index}
           onClick={() => {
  if (activeSection === faq.id) {
    setActiveSection(null);
    setClickedIndex(null);
    setExpandedIndex(null);
  } else {
    setActiveSection(faq.id);
    setClickedIndex(index);
    setExpandedIndex(null);
  }
}}
          >
            <p className="titleh3">{faq.name}</p>
          </div>
        ))}
      </div>

      <div className="faq-wrap">
        {activeSection === 1 && (
          <div className="faq">
            {faqd1.map((faq, index) => (
              <div className="faqd1" key={index}>
                <div
                  className={`fadq1h3 ${expandedIndex === index ? "expanded" : ""}`}
                  onClick={() => toggleFaq(index)}
                >
                  <p>
                    {faq.question1 ||
                      faq.question2 ||
                      faq.question3 ||
                      faq.question4}
                  </p>
                  <span className="arrow">
                    {expandedIndex === index ? "▲" : "▼"}
                  </span>
                </div>
                <div
                  className={`faqd1p ${expandedIndex === index ? "expanded" : ""}`}
                >
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeSection === 2 && (
          <div className="faq">
            {faqd2.map((faq, index) => (
              <div className="faqd2" key={index}>
                <div
                  className={`faqd2h3 ${expandedIndex === index ? "expanded" : ""}`}
                  onClick={() => toggleFaq(index)}
                >
                  <p>
                    {faq.question1 ||
                      faq.question2 ||
                      faq.question3 ||
                      faq.question4}
                  </p>
                  <span className="arrow">
                    {expandedIndex === index ? "▲" : "▼"}
                  </span>
                </div>
                <div
                  className={`faqd2p ${expandedIndex === index ? "expanded" : ""}`}
                >
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeSection === 3 && (
          <div className="faq">
            {faqd3.map((faq, index) => (
              <div className="faqd3" key={index}>
                <div
                  className={`faqd3h3 ${expandedIndex === index ? "expanded" : ""}`}
                  onClick={() => toggleFaq(index)}
                >
                  <p>
                    {faq.question1 ||
                      faq.question2 ||
                      faq.question3 ||
                      faq.question4}
                  </p>
                  <span className="arrow">
                    {expandedIndex === index ? "▲" : "▼"}
                  </span>
                </div>
                <div
                  className={`faqd3p ${expandedIndex === index ? "expanded" : ""}`}
                >
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeSection === 4 && (
          <div className="faq">
            {faqd4.map((faq, index) => (
              <div className="faqd4" key={index}>
                <div
                  className={`faqd4h3 ${expandedIndex === index ? "expanded" : ""}`}
                  onClick={() => toggleFaq(index)}
                >
                  <p>
                    {faq.question1 ||
                      faq.question2 ||
                      faq.question3 ||
                      faq.question4}
                  </p>
                  <span className="arrow">
                    {expandedIndex === index ? "▲" : "▼"}
                  </span>
                </div>
                <div
                  className={`faqd4p ${expandedIndex === index ? "expanded" : ""}`}
                >
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeSection === 5 && (
          <div className="faq">
            {faqd5.map((faq, index) => (
              <div className="faqd5" key={index}>
                <div
                  className={`faqd5h3 ${expandedIndex === index ? "expanded" : ""}`}
                  onClick={() => toggleFaq(index)}
                >
                  <p>
                    {faq.question1 ||
                      faq.question2 ||
                      faq.question3 ||
                      faq.question4}
                  </p>
                  <span className="arrow">
                    {expandedIndex === index ? "▲" : "▼"}
                  </span>
                </div>
                <div
                  className={`faqd5p ${expandedIndex === index ? "expanded" : ""}`}
                >
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FAQ;
