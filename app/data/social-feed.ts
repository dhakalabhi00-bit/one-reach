export interface SocialPost {
  id: number;
  username: string;
  avatar?: string;
  description: string;
  category: "Grocery" | "Health" | "Community" | "Hospital" | "Shopping" | "Other";
  points: number;
  date: string;
  images?: string[];
}

export const socialPosts: SocialPost[] = [
  {
    id: 1,
    username: "Alice",
    avatar: "/avatars/alice.png",
    description: "Today I went to the local grocery store and helped a differently-abled person pick out all the items on their shopping list. I carried the heavier items for them, helped them check prices, and even made sure they got the freshest produce. They were so thankful, and it really made me feel like I was making a tangible difference in someone's daily life.",
    category: "Grocery",
    points: 50,
    date: "2025-09-05",
    images: ["/posts/grocery1.jpg"],
  },
  {
    id: 2,
    username: "Bob",
    avatar: "/avatars/bob.png",
    description: "Accompanied a differently-abled individual to a hospital checkup. Helped with transport, guided them through the reception, and stayed with them during the waiting time. Made sure all their questions were answered and that they felt comfortable and safe throughout the visit.",
    category: "Health",
    points: 70,
    date: "2025-09-04",
    images: ["/posts/hospital1.jpg"],
  },
  {
    id: 3,
    username: "Charlie",
    avatar: "/avatars/charlie.png",
    description: "Organized a small community cleanup event, making sure differently-abled participants could join in easily. I coordinated volunteers, arranged accessible equipment, and even personally assisted some participants. Seeing everyone come together to help each other and the environment was incredibly fulfilling.",
    category: "Community",
    points: 40,
    date: "2025-09-03",
    images: ["/posts/community1.jpg", "/posts/community2.jpg"],
  },
  {
    id: 4,
    username: "Diana",
    avatar: "/avatars/diana.png",
    description: "Delivered groceries for elderly and differently-abled people in the neighborhood who were unable to leave their homes. Carefully checked all items, ensured proper handling, and even offered a friendly chat to brighten their day. The smiles on their faces made the effort completely worth it.",
    category: "Grocery",
    points: 60,
    date: "2025-09-02",
  },
  {
    id: 5,
    username: "Ethan",
    avatar: "/avatars/ethan.png",
    description: "Assisted in hospital care for a differently-abled child. Guided them through various procedures, explained things to the parents, and helped maintain a calm environment. Seeing the child feel more comfortable and the parents relieved was extremely rewarding.",
    category: "Health",
    points: 80,
    date: "2025-09-01",
    images: ["/posts/hospital2.jpg"],
  },
  {
    id: 6,
    username: "Fiona",
    avatar: "/avatars/fiona.png",
    description: "Helped organize a shopping trip for differently-abled neighbors, including arranging transport, assisting with selecting items, and ensuring everything was delivered safely. It was a fun experience, and I could see how small acts can make a huge difference in someone's day.",
    category: "Shopping",
    points: 45,
    date: "2025-08-30",
  },
  {
    id: 7,
    username: "George",
    avatar: "/avatars/george.png",
    description: "Supported a local community event by providing logistics and helping differently-abled attendees participate fully. Coordinated volunteers, assisted attendees with accessibility, and ensured that everyone felt included. It was amazing to see the impact a little guidance and support can have on the community.",
    category: "Community",
    points: 55,
    date: "2025-08-29",
    images: ["/posts/community3.jpg"],
  },
  {
    id: 8,
    username: "Hannah",
    avatar: "/avatars/hannah.png",
    description: "Helped a differently-abled person navigate the city safely, including getting on public transport, crossing streets, and reaching their destination. It was a long day, but seeing them arrive safely and smile at the end made it truly worthwhile.",
    category: "Other",
    points: 35,
    date: "2025-08-28",
  },
  // Add more posts here, each with long detailed descriptions
];
