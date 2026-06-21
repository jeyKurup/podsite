export type Episode = {
  id: string;
  slug: string;
  title: string;
  description: string;
  shortDescription: string;
  episodeNumber: number;
  publishedAt: string;
  durationMinutes: number;
};

export const EPISODES: Episode[] = [
  {
    id: "1",
    slug: "the-pilot",
    episodeNumber: 1,
    title: "The Pilot",
    shortDescription: "Our first episode introducing the podcast and what to expect.",
    description: "Welcome to our podcast! In this inaugural episode, we introduce ourselves and the topics we'll be exploring throughout the series. We discuss the inspiration behind this project and what listeners can expect from future episodes.",
    publishedAt: "2024-01-15",
    durationMinutes: 45,
  },
  {
    id: "2",
    slug: "episode-2-getting-started",
    episodeNumber: 2,
    title: "Episode 2: Getting Started",
    shortDescription: "Tips and tricks for beginners to get the most out of the first week.",
    description: "In this episode, we provide practical advice for newcomers. We cover the essential tools you'll need, common pitfalls to avoid, and best practices that will save you time and frustration.",
    publishedAt: "2024-01-22",
    durationMinutes: 38,
  },
  {
    id: "3",
    slug: "episode-3-deep-dive",
    episodeNumber: 3,
    title: "Episode 3: Deep Dive",
    shortDescription: "An in-depth exploration of advanced techniques and methodologies.",
    description: "We go beyond the basics and explore advanced techniques used by industry experts. Learn how to optimize your workflow and unlock new possibilities.",
    publishedAt: "2024-01-29",
    durationMinutes: 52,
  },
  {
    id: "4",
    slug: "episode-4-expert-interview",
    episodeNumber: 4,
    title: "Episode 4: Expert Interview",
    shortDescription: "Interview with a leading expert in the field sharing their insights.",
    description: "This episode features an exclusive interview with a renowned expert who shares their journey, challenges they've overcome, and valuable lessons learned over decades of experience.",
    publishedAt: "2024-02-05",
    durationMinutes: 64,
  },
  {
    id: "5",
    slug: "episode-5-common-mistakes",
    episodeNumber: 5,
    title: "Episode 5: Common Mistakes",
    shortDescription: "Avoid these pitfalls that most beginners encounter.",
    description: "Learn from the mistakes others have made. We discuss the top 10 most common errors, why they happen, and how you can avoid them to accelerate your progress.",
    publishedAt: "2024-02-12",
    durationMinutes: 41,
  },
  {
    id: "6",
    slug: "episode-6-tools-and-resources",
    episodeNumber: 6,
    title: "Episode 6: Tools and Resources",
    shortDescription: "A comprehensive guide to the best tools available today.",
    description: "We review and compare the top tools in the industry. From free options to premium solutions, we help you choose the right tools for your specific needs and budget.",
    publishedAt: "2024-02-19",
    durationMinutes: 48,
  },
  {
    id: "7",
    slug: "episode-7-case-study",
    episodeNumber: 7,
    title: "Episode 7: Case Study",
    shortDescription: "A real-world success story and how it was achieved.",
    description: "We break down a real case study showing how someone went from zero to success. Discover the strategies, mindset, and actions that led to their remarkable results.",
    publishedAt: "2024-02-26",
    durationMinutes: 55,
  },
  {
    id: "8",
    slug: "episode-8-productivity-hacks",
    episodeNumber: 8,
    title: "Episode 8: Productivity Hacks",
    shortDescription: "Time-saving strategies to boost your efficiency.",
    description: "Discover scientifically-backed productivity techniques that will help you accomplish more in less time. From time blocking to automation, we cover methods used by top performers.",
    publishedAt: "2024-03-04",
    durationMinutes: 39,
  },
  {
    id: "9",
    slug: "episode-9-community-spotlight",
    episodeNumber: 9,
    title: "Episode 9: Community Spotlight",
    shortDescription: "Featuring stories from members of our growing community.",
    description: "We celebrate the achievements of community members who have made remarkable progress. Hear their stories of transformation and the impact our podcast has had on their lives.",
    publishedAt: "2024-03-11",
    durationMinutes: 46,
  },
  {
    id: "10",
    slug: "episode-10-future-trends",
    episodeNumber: 10,
    title: "Episode 10: Future Trends",
    shortDescription: "What's next? Predictions and emerging trends in the industry.",
    description: "We look ahead and discuss the future direction of the field. What innovations are on the horizon? What should you be preparing for? Join us as we explore what's coming next.",
    publishedAt: "2024-03-18",
    durationMinutes: 51,
  },
  {
    id: "11",
    slug: "episode-11-resilience",
    episodeNumber: 11,
    title: "Episode 11: Building Resilience",
    shortDescription: "How to stay motivated when facing setbacks.",
    description: "Everyone faces challenges and setbacks. In this episode, we discuss strategies for building mental resilience and maintaining motivation even during difficult times.",
    publishedAt: "2024-03-25",
    durationMinutes: 43,
  },
  {
    id: "12",
    slug: "episode-12-team-dynamics",
    episodeNumber: 12,
    title: "Episode 12: Team Dynamics",
    shortDescription: "Building and managing effective teams.",
    description: "If you're working with others, you need to understand team dynamics. We cover communication, conflict resolution, and strategies for building high-performing teams.",
    publishedAt: "2024-04-01",
    durationMinutes: 49,
  },
  {
    id: "13",
    slug: "episode-13-scaling-up",
    episodeNumber: 13,
    title: "Episode 13: Scaling Up",
    shortDescription: "Growing from solo to managing teams and operations.",
    description: "As you succeed, you'll face new challenges of scaling. We discuss how to delegate, hire, and manage growth without losing quality or your sanity.",
    publishedAt: "2024-04-08",
    durationMinutes: 57,
  },
  {
    id: "14",
    slug: "episode-14-financial-planning",
    episodeNumber: 14,
    title: "Episode 14: Financial Planning",
    shortDescription: "Smart financial strategies for long-term success.",
    description: "Money matters. We cover budgeting, investment basics, tax planning, and financial strategies that will help you build lasting wealth.",
    publishedAt: "2024-04-15",
    durationMinutes: 44,
  },
  {
    id: "15",
    slug: "episode-15-health-and-balance",
    episodeNumber: 15,
    title: "Episode 15: Health and Balance",
    shortDescription: "Maintaining physical and mental health while pursuing success.",
    description: "Success means nothing if your health suffers. We discuss the importance of work-life balance, exercise, nutrition, and mental health practices.",
    publishedAt: "2024-04-22",
    durationMinutes: 42,
  },
  {
    id: "16",
    slug: "episode-16-networking",
    episodeNumber: 16,
    title: "Episode 16: Networking",
    shortDescription: "Building valuable professional relationships.",
    description: "Your network is your net worth. Learn how to build genuine relationships, leverage your network, and create opportunities through effective networking.",
    publishedAt: "2024-04-29",
    durationMinutes: 47,
  },
  {
    id: "17",
    slug: "episode-17-innovation-mindset",
    episodeNumber: 17,
    title: "Episode 17: Innovation Mindset",
    shortDescription: "How to think creatively and solve problems differently.",
    description: "Innovation drives progress. We explore creative thinking techniques, brainstorming methods, and how to foster an innovative mindset in yourself and your teams.",
    publishedAt: "2024-05-06",
    durationMinutes: 50,
  },
  {
    id: "18",
    slug: "episode-18-customer-focus",
    episodeNumber: 18,
    title: "Episode 18: Customer Focus",
    shortDescription: "Understanding and delighting your customers.",
    description: "Success is built on satisfied customers. We discuss customer research, feedback collection, and strategies for creating exceptional customer experiences.",
    publishedAt: "2024-05-13",
    durationMinutes: 45,
  },
  {
    id: "19",
    slug: "episode-19-measuring-success",
    episodeNumber: 19,
    title: "Episode 19: Measuring Success",
    shortDescription: "Metrics, KPIs, and how to track what matters.",
    description: "You can't improve what you don't measure. Learn how to identify key metrics, set meaningful goals, and track progress toward your objectives.",
    publishedAt: "2024-05-20",
    durationMinutes: 48,
  },
  {
    id: "20",
    slug: "episode-20-next-chapter",
    episodeNumber: 20,
    title: "Episode 20: The Next Chapter",
    shortDescription: "Reflecting on progress and planning for what's ahead.",
    description: "We've come a long way! In this milestone episode, we reflect on everything we've learned, celebrate our community's achievements, and share what's coming next for the podcast.",
    publishedAt: "2024-05-27",
    durationMinutes: 56,
  },
];

export const FEATURED_EPISODE_SLUG = "the-pilot";

export function getEpisodeBySlug(slug: string): Episode | undefined {
  return EPISODES.find((e) => e.slug === slug);
}

export function getFeaturedEpisode(): Episode {
  const ep = getEpisodeBySlug(FEATURED_EPISODE_SLUG);
  if (!ep) throw new Error("Featured episode not found");
  return ep;
}

export function getEpisodeSlugs(): string[] {
  return EPISODES.map((e) => e.slug);
}
