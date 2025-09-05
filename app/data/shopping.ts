// data/shopping.ts
export interface ShoppingItem {
  id: string;
  name: string;
  category: string;
  location: string;
  price: number;
  availability: "In Stock" | "Out of Stock";
}

export const shoppingItems: ShoppingItem[] = [
  { id: "1", name: "Rice 5kg", category: "Food", location: "Kathmandu", price: 25, availability: "In Stock" },
  { id: "2", name: "Cooking Oil 1L", category: "Food", location: "Lalitpur", price: 10, availability: "In Stock" },
  { id: "3", name: "Bread Pack", category: "Food", location: "Pokhara", price: 3, availability: "Out of Stock" },
  { id: "4", name: "Milk 2L", category: "Dairy", location: "Bhaktapur", price: 5, availability: "In Stock" },
  { id: "5", name: "Eggs 12 pcs", category: "Dairy", location: "Kathmandu", price: 4, availability: "In Stock" },
  { id: "6", name: "Tomatoes 1kg", category: "Vegetables", location: "Lalitpur", price: 2, availability: "In Stock" },
  { id: "7", name: "Potatoes 2kg", category: "Vegetables", location: "Pokhara", price: 3, availability: "Out of Stock" },
  { id: "8", name: "Shampoo 500ml", category: "Personal Care", location: "Bhaktapur", price: 6, availability: "In Stock" },
  { id: "9", name: "Soap Pack", category: "Personal Care", location: "Kathmandu", price: 2, availability: "In Stock" },
  { id: "10", name: "Detergent 1kg", category: "Cleaning", location: "Lalitpur", price: 5, availability: "In Stock" },
];
