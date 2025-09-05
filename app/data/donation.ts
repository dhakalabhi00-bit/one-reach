export interface DonationOrg {
  id: number;
  name: string;
  description: string;
  website: string;
  category: string;
  image?: string;
}

export const donationOrgs: DonationOrg[] = [
  {
    id: 1,
    name: "Helping Hands Nepal",
    description:
      "Supporting differently-abled people with daily necessities, education, and accessibility resources.",
    website: "https://helpinghandsnepal.org",
    category: "Community",
    image: "https://i.pravatar.cc/150?img=1",
  },
  {
    id: 2,
    name: "Ability Nepal Foundation",
    description:
      "Empowering differently-abled individuals through skill development, training, and job opportunities.",
    website: "https://abilitynepal.org",
    category: "Education",
    image: "https://i.pravatar.cc/150?img=2",
  },
  {
    id: 3,
    name: "Care & Support Network",
    description:
      "Providing healthcare, rehabilitation, and support services for differently-abled people across Nepal.",
    website: "https://careandsupport.org",
    category: "Health",
    image: "https://i.pravatar.cc/150?img=3",
  },
  {
    id: 4,
    name: "Inclusive Nepal",
    description:
      "Creating safe and inclusive community spaces for differently-abled individuals and families.",
    website: "https://inclusivenepal.org",
    category: "Community",
    image: "https://i.pravatar.cc/150?img=4",
  },
  {
    id: 5,
    name: "Vision for All",
    description:
      "Dedicated to improving the lives of visually impaired individuals through education and technology.",
    website: "https://visionforall.org",
    category: "Health",
    image: "https://i.pravatar.cc/150?img=5",
  },
  {
    id: 6,
    name: "Wheels of Hope",
    description:
      "Providing wheelchairs, mobility aids, and support for differently-abled children and adults.",
    website: "https://wheelsofhope.org",
    category: "Mobility",
    image: "https://i.pravatar.cc/150?img=6",
  },
  {
    id: 7,
    name: "Equal Access Initiative",
    description:
      "Focusing on digital literacy and online accessibility for differently-abled people in Nepal.",
    website: "https://equalaccess.org",
    category: "Technology",
    image: "https://i.pravatar.cc/150?img=7",
  },
  {
    id: 8,
    name: "Bright Futures",
    description:
      "Helping differently-abled youth gain scholarships, mentorship, and future career opportunities.",
    website: "https://brightfutures.org",
    category: "Education",
    image: "https://i.pravatar.cc/150?img=8",
  },
];
