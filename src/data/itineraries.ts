export interface Activity {
  id: string;
  time: string;
  title: string;
  description: string;
  duration: string;
  type: 'food' | 'sightseeing' | 'transport' | 'accommodation' | 'experience';
  cost: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  theme: string;
  activities: Activity[];
}

export interface Itinerary {
  destinationId: string;
  totalDays: number;
  estimatedBudget: string;
  bestSeason: string;
  days: ItineraryDay[];
}

export const ITINERARIES: Record<string, Itinerary> = {
  '1': {
    destinationId: '1',
    totalDays: 5,
    estimatedBudget: '$1,200 – $1,800',
    bestSeason: 'March – May, Oct – Nov',
    days: [
      {
        day: 1,
        title: 'Arrival & Gion',
        theme: 'Getting lost in the old city',
        activities: [
          { id: 'a1', time: '14:00', title: 'Check into Ryokan', description: 'Traditional inn near Gion', duration: '1 hr', type: 'accommodation', cost: '~$120/night' },
          { id: 'a2', time: '16:00', title: 'Gion District Walk', description: 'Spot geiko and maiko on Hanamikoji Street', duration: '2 hrs', type: 'sightseeing', cost: 'Free' },
          { id: 'a3', time: '19:00', title: 'Kaiseki Dinner', description: 'Multi-course traditional Japanese cuisine', duration: '2 hrs', type: 'food', cost: '~$60pp' },
        ],
      },
      {
        day: 2,
        title: 'Temples & Bamboo',
        theme: 'Ancient Kyoto at its finest',
        activities: [
          { id: 'a4', time: '07:00', title: 'Fushimi Inari at Dawn', description: 'Beat the crowds through 10,000 torii gates', duration: '3 hrs', type: 'sightseeing', cost: 'Free' },
          { id: 'a5', time: '11:00', title: 'Arashiyama Bamboo Grove', description: 'Iconic bamboo path in morning light', duration: '2 hrs', type: 'sightseeing', cost: 'Free' },
          { id: 'a6', time: '14:00', title: 'Tenryu-ji Garden', description: 'UNESCO zen garden with koi ponds', duration: '1.5 hrs', type: 'sightseeing', cost: '~$8' },
          { id: 'a7', time: '18:00', title: 'Ramen at Ichiran', description: 'Solo booth ramen experience', duration: '45 min', type: 'food', cost: '~$12' },
        ],
      },
      {
        day: 3,
        title: 'Nishiki & Nijo',
        theme: 'Culture, markets, and castles',
        activities: [
          { id: 'a8', time: '09:00', title: 'Nishiki Market', description: "Kyoto's kitchen — 400 year old covered market", duration: '1.5 hrs', type: 'food', cost: '~$15' },
          { id: 'a9', time: '11:30', title: 'Nijo Castle', description: 'Shogun palace with nightingale floors', duration: '2 hrs', type: 'sightseeing', cost: '~$6' },
          { id: 'a10', time: '15:00', title: 'Tea Ceremony', description: 'Authentic matcha ceremony in a tatami room', duration: '1 hr', type: 'experience', cost: '~$30' },
          { id: 'a11', time: '19:00', title: 'Pontocho Alley Dinner', description: 'Narrow lantern-lit dining street', duration: '2 hrs', type: 'food', cost: '~$40pp' },
        ],
      },
    ],
  },
  '2': {
    destinationId: '2',
    totalDays: 5,
    estimatedBudget: '$2,000 – $3,500',
    bestSeason: 'April – June, Sept – Oct',
    days: [
      {
        day: 1,
        title: 'Oia & the Sunset',
        theme: 'The most famous view on earth',
        activities: [
          { id: 'b1', time: '15:00', title: 'Arrive & Settle', description: 'Cave hotel with caldera view', duration: '1 hr', type: 'accommodation', cost: '~$280/night' },
          { id: 'b2', time: '17:00', title: 'Oia Village Stroll', description: 'Blue-domed churches and whitewashed alleys', duration: '2 hrs', type: 'sightseeing', cost: 'Free' },
          { id: 'b3', time: '19:30', title: 'Sunset at Oia Castle', description: 'Iconic Santorini sunset with the crowd', duration: '1 hr', type: 'experience', cost: 'Free' },
          { id: 'b4', time: '21:00', title: 'Seafood Dinner', description: 'Grilled octopus above the caldera', duration: '2 hrs', type: 'food', cost: '~$55pp' },
        ],
      },
      {
        day: 2,
        title: 'Volcanic Adventure',
        theme: 'Explore the caldera up close',
        activities: [
          { id: 'b5', time: '09:00', title: 'Caldera Boat Tour', description: 'Visit hot springs and volcanic island', duration: '5 hrs', type: 'experience', cost: '~$45pp' },
          { id: 'b6', time: '15:00', title: 'Red Beach', description: 'Dramatic volcanic red cliffs and black sand', duration: '2 hrs', type: 'sightseeing', cost: 'Free' },
          { id: 'b7', time: '19:00', title: 'Wine Tasting', description: "Assyrtiko from Santorini's volcanic soil", duration: '2 hrs', type: 'experience', cost: '~$35pp' },
        ],
      },
    ],
  },
  '3': {
    destinationId: '3',
    totalDays: 8,
    estimatedBudget: '$2,500 – $4,000',
    bestSeason: 'Nov – Mar (Southern Hemisphere summer)',
    days: [
      {
        day: 1,
        title: 'Into the Wilderness',
        theme: 'First steps in Patagonia',
        activities: [
          { id: 'c1', time: '08:00', title: 'Fly into Puerto Natales', description: 'Gateway to Torres del Paine', duration: '3 hrs', type: 'transport', cost: '~$200' },
          { id: 'c2', time: '13:00', title: 'Park Briefing & Gear Check', description: 'Prep for multi-day trek', duration: '2 hrs', type: 'experience', cost: 'Included' },
          { id: 'c3', time: '17:00', title: 'Lago Grey Viewpoint', description: 'First view of the glacier', duration: '2 hrs', type: 'sightseeing', cost: 'Free' },
        ],
      },
    ],
  },
};

export const getItinerary = (destinationId: string): Itinerary | null =>
  ITINERARIES[destinationId] ?? null;