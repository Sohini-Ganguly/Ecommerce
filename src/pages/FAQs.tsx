import { useState } from 'react';
import { PlusIcon, MinusIcon } from 'lucide-react';

const faqData = [
  {
    question: "How do I track my order?",
    answer: "Once your order ships, you will receive an email with a tracking link to monitor its delivery status.",
  },
  {
    question: "Do your jackets come with a Zipout lining?",
    answer: "Yes, several of our jackets feature a removable zipout lining for added versatility and comfort.",
  },
  {
    question: "Where are you located?",
    answer: "We are headquartered in New York City, with distribution centers across the U.S.",
  },
  {
    question: "Are there any import duties if I'm ordering from another country?",
    answer: "Import duties depend on your country's regulations and are the responsibility of the buyer.",
  },
  {
    question: "Is your web site secured?",
    answer: "Yes, our website uses SSL encryption to ensure secure transactions and data protection.",
  },
  {
    question: "Is any information that you gather from me available to others?",
    answer: "We do not sell or share your information with third parties. Please see our privacy policy for details.",
  },
  {
    question: "How can I pay for my order?",
    answer: "We accept major credit cards, PayPal, and select digital wallets like Apple Pay and Google Pay.",
  },
  {
    question: "What is your minimum order?",
    answer: "There is no minimum order. You can buy just one item if you'd like.",
  },
  {
    question: "Do you offer volume discounts?",
    answer: "Yes, we offer bulk purchase discounts. Contact support for more information.",
  },
  {
    question: "What about the quality of your jackets?",
    answer: "Our jackets are made from high-grade materials and undergo strict quality control checks.",
  },
  {
    question: "What are the smallest and biggest size jackets that you offer?",
    answer: "Our sizes typically range from XS to 3XL, depending on the style.",
  },
  {
    question: "How do I know what size to order?",
    answer: "Refer to our detailed size chart available on each product page.",
  },
  {
    question: "Once my order is placed, how long will it take to ship?",
    answer: "Orders are typically processed in 1-2 business days and shipped based on your selected method.",
  },
  {
    question: "Do you offer returns and exchanges?",
    answer: "Yes, we offer a 30-day return and exchange policy. Items must be in original condition.",
  },
  {
    question: "Do you have stores where I can purchase my jacket?",
    answer: "Currently, we are an online-only store, but we occasionally host pop-up events.",
  },
  {
    question: "There is a problem with your web site. Who do I contact?",
    answer: "Please contact our support team at support@example.com and we’ll resolve it promptly.",
  },
];

const FAQs = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">Frequently Asked Questions</h1>
      <div className="space-y-4">
        {faqData.map((faq, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-lg bg-white shadow-sm transition-all duration-300"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="flex items-center justify-between w-full p-5 text-left hover:bg-gray-50 focus:outline-none"
            >
              <span className="text-lg font-medium text-gray-900">{faq.question}</span>
              {openIndex === index ? (
                <MinusIcon className="w-5 h-5 text-blue-600" />
              ) : (
                <PlusIcon className="w-5 h-5 text-gray-400" />
              )}
            </button>
            <div
              className={`px-5 pt-0 text-gray-600 text-sm transition-all duration-300 ease-in-out ${
                openIndex === index ? 'block pb-5' : 'hidden'
              }`}
            >
              {faq.answer}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQs;
