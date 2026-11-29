import { Faq, type FaqItem } from "@/components/faq";

const QUESTIONS: FaqItem[] = [
  {
    id: "app",
    question: "Do my customers need to install an app?",
    answer:
      "No. Your shop gets its own mobile page, and customers join in seconds by scanning a QR code at the counter without downloading anything. They see their rewards, progress and offers in the browser, and can add a pass to Apple Wallet or Google Wallet if they want it on their phone.",
  },
  {
    id: "till",
    question: "Does it work with the till I already use?",
    answer:
      "DealJo is built to plug into the point-of-sale system you already use, so every visit flows in on its own. Shopify POS is the first connection being built, followed by Lightspeed Retail, then Clover or Square. If you use another system, you can start with QR check-in at the counter. The till connection is part of the Grow and Pro plans.",
  },
  {
    id: "loyalty-card",
    question: "How is this different from a loyalty card?",
    answer:
      "A loyalty card waits for the customer to come back and counts points while it waits. DealJo reads every visit from the till, notices when a regular's rhythm breaks, and reaches out at the right moment in your shop's name. Points and stamps can still be switched on as one reason to return among others, and you see how many customers came back and what they spent.",
  },
  {
    id: "cost",
    question: "What does it cost?",
    answer:
      "Free covers the customer page, the Wallet pass, basic rewards and one location.\nGrow is $89 a month. It adds the till connection, the automations that bring customers back and 500 text messages a month.\nPro is $249 a month. It adds the automations that fill quiet hours and grow the basket, referrals, the weekly owner brief, 2,000 text messages and up to three locations.\nThere is one flat price and no contracts. Groups with four or more locations are quoted separately.",
  },
  {
    id: "sms",
    question: "What happens when I use up my SMS allowance?",
    answer:
      "By default your text messages stop when the allowance is used up, so nothing extra is sent. If you want more, extra messages are bought openly in advance rather than billed to you afterwards. You will not get a surprise bill.",
  },
  {
    id: "data",
    question: "Who sees my customer data?",
    answer:
      "Your business owns its customer data, and DealJo processes it on your behalf to run the automations. It is never sold. A formal privacy review is part of the work before launch.",
  },
];

export function Questions() {
  return (
    <section className="py-16 lg:py-24" id="questions">
      <Faq
        description="DealJo is not launched yet, so these are plain answers on how it is being built. If yours is not here, ask and we will answer it directly."
        items={QUESTIONS}
        title="Questions owners ask"
      />
    </section>
  );
}
