import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { faqs } from '@/sections/faqData';

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative w-full py-16 lg:py-20 professional-bg overflow-hidden z-[80]">
      <div className="w-full px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 bg-electric/10 text-electric rounded-md text-sm font-medium mb-4">
              FAQ
            </span>
            <h2 className="display-heading text-display-lg text-foreground mb-4">
              COMMON QUESTIONS
            </h2>
            <p className="text-lg text-text-secondary">
              What attorneys ask us before retaining an expert.
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="border-t border-border mb-14">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border-b border-border"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between py-5 text-left hover:text-electric transition-colors"
                >
                  <span className="font-medium text-foreground pr-4 text-lg">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`text-electric flex-shrink-0 transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? 'max-h-48' : 'max-h-0'
                  }`}
                >
                  <p className="pb-5 pr-10 text-slate-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="border-t border-border pt-10">
                        <h3 className="font-display font-medium text-xl text-foreground mb-2">
              Still have questions?
            </h3>
            <p className="text-text-secondary mb-6">
              Our team is here to help. Reach out and we'll respond within one business day.
            </p>
            <Button
              onClick={scrollToContact}
              className="bg-electric hover:bg-electric/90 text-white font-medium px-8 py-6 rounded-md transition-all inline-flex items-center gap-2"
            >
              Contact Us
              <ArrowRight size={20} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
