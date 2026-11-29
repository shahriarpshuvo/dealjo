export type RewardType = "free-item" | "discount" | "referral";

export type Reward = {
  id: string;
  name: string;
  type: RewardType;
  value: string;
  audience: string;
  redeemed: number;
  on: boolean;
};

export const rewardTypes: { value: RewardType; label: string }[] = [
  { value: "free-item", label: "Free item" },
  { value: "discount", label: "Discount" },
  { value: "referral", label: "Referral" },
];

export const stampCard = {
  stampsNeeded: 9,
  activeCards: 340,
  redeemedThisMonth: 40,
};

export const rewards: Reward[] = [
  { id: "birthday", name: "Birthday drink", type: "free-item", value: "Any handcrafted drink", audience: "Regulars with a birthday this week", redeemed: 10, on: true },
  { id: "second-visit", name: "Second visit 20% off", type: "discount", value: "20% off the order", audience: "First-time guests, within 14 days", redeemed: 20, on: true },
  { id: "friend", name: "Bring a friend", type: "referral", value: "Free drip coffee for both", audience: "Regulars who bring someone new", redeemed: 10, on: true },
  { id: "rainy", name: "Rainy day treat", type: "discount", value: "$1 off any latte", audience: "Everyone, on days with rain forecast", redeemed: 10, on: false },
  { id: "pastry", name: "Free pastry after 5 visits", type: "free-item", value: "One pastry from the case", audience: "Guests on their fifth visit this month", redeemed: 20, on: true },
];
