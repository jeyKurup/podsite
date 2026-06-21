export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const FAQS: FaqItem[] = [
  {
    id: "1",
    question: "How often do new episodes release?",
    answer: "We release new episodes every Monday at 9:00 AM EST. Subscribe to our podcast feed to get notified when new episodes are available.",
  },
  {
    id: "2",
    question: "Where can I listen to the podcast?",
    answer: "Our podcast is available on all major platforms including Apple Podcasts, Spotify, Google Podcasts, and through our website. You can also find links to all platforms on our episodes page.",
  },
  {
    id: "3",
    question: "Can I get a transcript of episodes?",
    answer: "Yes! Transcripts for all episodes are available on the individual episode pages. This helps with accessibility and allows you to quickly find specific information.",
  },
  {
    id: "4",
    question: "How can I suggest a topic for an episode?",
    answer: "We love hearing from our listeners! You can submit topic suggestions through the contact form on our about page or reach out to us on social media.",
  },
  {
    id: "5",
    question: "Can I use podcast content for my own purposes?",
    answer: "All content is copyrighted and protected. You're welcome to share episodes with others and reference content as long as you provide proper attribution. For commercial use, please contact us directly.",
  },
  {
    id: "6",
    question: "Do you offer premium or member-only content?",
    answer: "All of our podcast episodes are completely free and available to everyone. We believe in making quality content accessible to all listeners.",
  },
  {
    id: "7",
    question: "How can I support the podcast?",
    answer: "The best way to support us is to share episodes with friends, leave reviews on podcast platforms, and engage with our community. We also accept donations from listeners who want to contribute.",
  },
];
