
export interface UserStats {
  startDate: string | null;
  lastCheckInDate: string | null;
  dailyCigarettes: number;
  pricePerPack: number;
  cigarettesPerPack: number;
}

export interface MotivationalMessage {
  text: string;
  author: string;
}
