// data/hospital.ts
export interface Hospital {
  id: string;
  name: string;
  location: string;
  type: "General" | "Specialty" | "Clinic";
  capacity: number;
  availability: "Open" | "Closed" | "Limited";
}

export const hospitals: Hospital[] = [
  { id: "1", name: "Kathmandu General Hospital", location: "Kathmandu", type: "General", capacity: 200, availability: "Open" },
  { id: "2", name: "Lalitpur Specialty Clinic", location: "Lalitpur", type: "Specialty", capacity: 50, availability: "Limited" },
  { id: "3", name: "Bhaktapur Community Hospital", location: "Bhaktapur", type: "General", capacity: 120, availability: "Open" },
  { id: "4", name: "Pokhara Health Center", location: "Pokhara", type: "Clinic", capacity: 30, availability: "Closed" },
  { id: "5", name: "Green Valley Hospital", location: "Kathmandu", type: "Specialty", capacity: 80, availability: "Open" },
  { id: "6", name: "Sunrise Medical Clinic", location: "Lalitpur", type: "Clinic", capacity: 25, availability: "Limited" },
  { id: "7", name: "Himalaya Hospital", location: "Pokhara", type: "General", capacity: 150, availability: "Open" },
  { id: "8", name: "Everest Specialty Hospital", location: "Bhaktapur", type: "Specialty", capacity: 60, availability: "Closed" },
];
