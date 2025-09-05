// data/faq.ts
export interface FAQItem {
  question: string;
  answer: string;
}

export const faqs: FAQItem[] = [
  {
    question: "How do I create a request?",
    answer: "Go to 'My Requests' and click 'Create Request'. Fill out the details about the help you need.",
  },
  {
    question: "How do I find volunteers?",
    answer: "Use the 'Find Volunteers' section to browse volunteers near you based on skills and location.",
  },
  {
    question: "Can I shop through this app?",
    answer: "Yes! The 'Shopping' section allows you to browse items provided by the community and volunteers.",
  },
  {
    question: "How do I find hospitals or health support?",
    answer: "Check the 'Hospital' section to find hospitals, health centers, or medical volunteers nearby.",
  },
  {
    question: "What is 'Help Near Me'?",
    answer: "This feature shows requests and volunteers near your current location using our map-based system.",
  },
  {
    question: "How can I post opportunities?",
    answer: "In the 'Opportunities' section, you can list jobs or tasks for differently-abled people or volunteers.",
  },
  {
    question: "What is Community Impact?",
    answer: "Community Impact is our social feed where users share their contributions and help scores.",
  },
  {
    question: "How do I chat with AI?",
    answer: "Use the 'Chat with AI' feature to get suggestions, guidance, or help from our AI assistant.",
  },
];
