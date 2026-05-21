import React, { createContext, useContext, useState, useEffect } from 'react';

const TravelContext = createContext();

export const useTravel = () => {
  const context = useContext(TravelContext);
  if (!context) {
    throw new Error('useTravel must be used within a TravelProvider');
  }
  return context;
};

// Initial beautiful mock memories for scrapbook grid
const initialMemories = [
  {
    id: 'm1',
    destination: 'Tokyo, Japan',
    title: 'Neon Nights & Hidden Alleyways',
    date: '2026-04-12',
    notes: 'Explored the micro-bars of Golden Gai. Rain started falling, reflecting neon lights on the wet pavement. Simply magical.',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=800&q=80',
    caption: 'AI Summary: Futuristic neon hues bouncing off quiet rain-slicked Tokyo alleys—a perfect cyberpunk evening.',
    story: 'The scent of yakitori smoke and rain mixed together in Shinjuku Golden Gai. As our footsteps echoed in the tiny passageway, the AI suggested a 3-table bar serving plum wine. Time felt suspended, a perfect blend of high-tech neon glow and ancient warmth.',
    mood: 'adventurous'
  },
  {
    id: 'm2',
    destination: 'Santorini, Greece',
    title: 'Cobalt Horizons & Caldera Winds',
    date: '2025-09-08',
    notes: 'Watched the sunset from a high ledge in Oia. The wind was warm and the sea looked endless.',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80',
    caption: 'AI Summary: A breathtaking sweep of blue dome churches balancing on the edge of volcanic cliffs.',
    story: 'Wandering the steep staircases of Oia, the sun dipped below the Aegean sea, painting the white plaster walls in glowing amber and rose. AURA recommended a cliffside tavern tucked away from the main crowd where we enjoyed olive oil cakes and watched sailboats slowly fade into twilight.',
    mood: 'relaxed'
  },
  {
    id: 'm3',
    destination: 'Reykjavik, Iceland',
    title: 'Aurora Dancing Over Mossy Basalt',
    date: '2026-02-19',
    notes: 'Chased the lights in freezing temperatures. Finally, the sky cracked open with glowing green ribbons.',
    image: 'https://images.unsplash.com/photo-1504893524553-ac55fce698be?auto=format&fit=crop&w=800&q=80',
    caption: 'AI Summary: Luminescent solar particles collide in emerald ribbons above frozen lava fields.',
    story: 'We stood in absolute silence as the green flames danced across the celestial vault. The wind was biting, but the sheer cosmic scale of the auroral bands made us forget the sub-zero air. Our custom travel insights predicted peak solar activity at 11:45 PM—and it was precise to the minute.',
    mood: 'stressed' // stress relief
  }
];

export const TravelProvider = ({ children }) => {
  const [trips, setTrips] = useState([]);
  const [activeTrip, setActiveTrip] = useState(null);
  const [memories, setMemories] = useState(initialMemories);
  const [activeTab, setActiveTab] = useState('portal'); // 'portal', 'dashboard', 'itinerary', 'recommendations', 'memories', 'expenses', 'insights'
  const [mood, setMood] = useState('relaxed'); // 'relaxed', 'adventurous', 'stressed', 'romantic'
  
  // Custom chatbot state
  const [chatHistory, setChatHistory] = useState([
    {
      sender: 'aura',
      text: 'Greetings. I am AURA (Autonomous Recommendations Assistant), your quantum-mapped travel intelligence. I can optimize itineraries, forecast crowd spikes, or structure memory grids. What segment of your voyage shall we customize?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  // Generate complete custom mock trip details based on user input
  const createNewTrip = (formData) => {
    const dest = formData.destination || 'Paris, France';
    const days = parseInt(formData.days) || 3;
    const budget = formData.budget || 'Premium';
    const interests = formData.interests || ['Adventure', 'Food'];
    const style = formData.style || 'Cinematic / Exploratory';

    // Mock itinerary details depending on days
    const itinerary = [];
    const activities = [
      {
        time: '08:30 AM',
        title: 'Holographic Route Optimization & Breakfast',
        description: 'Enjoy hand-pour coffee and warm pastries at a highly rated local cafe recommended by AURA for low crowds.',
        cost: budget === 'Budget' ? 450 : budget === 'Moderate' ? 1200 : 2500,
        type: 'Food',
        location: 'Aether Cafe',
        crowd: '20% Capacity',
        bestTime: '08:00 AM - 09:30 AM'
      },
      {
        time: '11:00 AM',
        title: 'Iconic Landmark Expedition',
        description: 'Venture to the primary cultural center. Interactive architectural nodes activated via mobile guide.',
        cost: budget === 'Budget' ? 0 : budget === 'Moderate' ? 1500 : 4000,
        type: 'Sightseeing',
        location: 'Central Monolith / Art Sector',
        crowd: '65% Capacity',
        bestTime: '10:00 AM - 12:00 PM'
      },
      {
        time: '03:00 PM',
        title: 'Hidden Gem - Off the Path Exploration',
        description: 'A quiet, mood-tailored location recommended for absolute tranquility and dynamic photo spots.',
        cost: budget === 'Budget' ? 200 : budget === 'Moderate' ? 800 : 2000,
        type: 'Hidden Gem',
        location: 'Whispering Sanctum',
        crowd: '15% Capacity',
        bestTime: '02:00 PM - 04:00 PM'
      },
      {
        time: '07:30 PM',
        title: 'Cinematic Sunset Dinner',
        description: 'Gourmet menu designed around local seasonal ingredients. High altitude view of the urban lights.',
        cost: budget === 'Budget' ? 1200 : budget === 'Moderate' ? 3500 : 9000,
        type: 'Food',
        location: 'Horizon Gastronomy',
        crowd: '80% Capacity',
        bestTime: '07:00 PM - 09:00 PM'
      }
    ];

    for (let i = 1; i <= days; i++) {
      const dayActivities = activities.map((act, index) => {
        // Shift values slightly per day to make them unique
        let currentTitle = act.title;
        let currentLoc = act.location;
        let currentDesc = act.description;

        if (i === 2) {
          if (index === 0) { currentTitle = 'Cyberpunk Alleyways & Macha Bars'; currentLoc = 'Neo Tea Room'; }
          if (index === 1) { currentTitle = 'Quantum Art & Tech Gallery'; currentLoc = 'Omni-Museum'; currentDesc = 'Explore stunning digital canvas landscapes and interactive installations.'; }
          if (index === 2) { currentTitle = 'Sunset Coastal Lookout'; currentLoc = 'Echoing Cliffs'; }
          if (index === 3) { currentTitle = 'Underground Neon Gastropub'; currentLoc = 'The Grid Diner'; }
        } else if (i >= 3) {
          if (index === 0) { currentTitle = 'Skyline Garden Yoga & Juice'; currentLoc = 'Zenith Terraces'; }
          if (index === 1) { currentTitle = 'Traditional Market & Tech Bazaars'; currentLoc = 'Retro-District'; currentDesc = 'Wander vintage stalls alongside high-tech robotic displays.'; }
          if (index === 2) { currentTitle = 'Botanical Biosphere Walk'; currentLoc = 'Glass Flora Dome'; }
          if (index === 3) { currentTitle = 'Farewell Atmospheric Feast'; currentLoc = 'Cosmic Lounge'; }
        }

        return {
          ...act,
          title: currentTitle,
          location: currentLoc,
          description: currentDesc,
          cost: Math.floor(act.cost * (0.9 + Math.random() * 0.3)) // slight variance
        };
      });

      itinerary.push({
        day: i,
        theme: i === 1 ? 'High-Tech Immersion' : i === 2 ? 'Cultural Chrono-Sync' : 'Celestial Farewells',
        activities: dayActivities
      });
    }

    // Set up standard expenses for this trip based on budget
    const initialExpenses = [
      { id: 'e1', category: 'Hotel & Lodging', description: 'Quantum Capsule & Sky Suites', amount: budget === 'Budget' ? days * 1500 : budget === 'Moderate' ? days * 4500 : days * 12000, date: 'Day 1', icon: 'Hotel' },
      { id: 'e2', category: 'Food & Dining', description: 'Cinematic dinners and smart coffee bars', amount: budget === 'Budget' ? days * 1000 : budget === 'Moderate' ? days * 3000 : days * 8000, date: 'Day 1', icon: 'Utensils' },
      { id: 'e3', category: 'Transport', description: 'Bullet transit & autonomous shuttle pods', amount: budget === 'Budget' ? days * 400 : budget === 'Moderate' ? days * 1200 : days * 3500, date: 'Day 1', icon: 'Compass' },
      { id: 'e4', category: 'Shopping', description: 'Tech gadgets and high-fashion collectibles', amount: budget === 'Budget' ? 1000 : budget === 'Moderate' ? 5000 : 15000, date: 'Day 2', icon: 'ShoppingBag' }
    ];

    const totalExpenseBudget = budget === 'Budget' ? days * 4000 : budget === 'Moderate' ? days * 10000 : days * 28000;

    const newTripObj = {
      id: 'trip_' + Date.now(),
      destination: dest,
      days,
      budgetTier: budget,
      budgetLimit: totalExpenseBudget,
      interests,
      style,
      itinerary,
      expenses: initialExpenses,
      weather: {
        temp: '24°C',
        status: 'Clear Sky / Synced',
        wind: '12 km/h',
        humidity: '42%'
      },
      insights: {
        safety: 'Optimized (Status: Green)',
        crowdDensity: 'Moderate (Peak expected at 12:00 PM)',
        visitingTimes: 'Best: 08:00 AM - 10:30 AM & 06:00 PM - 08:30 PM',
        alerts: [
          'Strong geomagnetic storm predicted tonight—excellent conditions for aurora/sky views.',
          'Autonomous metro transit lines 3 & 4 undergoing cyber-calibration between 02:00 AM and 04:00 AM.'
        ]
      }
    };

    setTrips(prev => [newTripObj, ...prev]);
    setActiveTrip(newTripObj);
    setActiveTab('dashboard');
  };

  // Add customized expenses in context
  const addExpense = (newExpense) => {
    if (!activeTrip) return;
    const updatedExpenses = [...activeTrip.expenses, {
      id: 'e_' + Date.now(),
      category: newExpense.category,
      description: newExpense.description,
      amount: parseFloat(newExpense.amount),
      date: newExpense.date || 'Day 1',
      icon: newExpense.category === 'Food & Dining' ? 'Utensils' :
            newExpense.category === 'Transport' ? 'Compass' :
            newExpense.category === 'Shopping' ? 'ShoppingBag' : 'Hotel'
    }];

    const updatedTrip = { ...activeTrip, expenses: updatedExpenses };
    setActiveTrip(updatedTrip);
    setTrips(prev => prev.map(t => t.id === activeTrip.id ? updatedTrip : t));
  };

  // Add travel memories
  const addMemory = (newMemory) => {
    const simulatedStory = `Our voyage through ${newMemory.destination || 'unmapped coordinate'} led us to the most magical spot: ${newMemory.title}. Under a neon-tinged twilight, the sheer stillness of the place felt surreal. ${newMemory.notes}. AURA highlighted this as a cornerstone moment in our personal travel graph.`;
    const simulatedCaption = `AI Summary: ${newMemory.title} — A radiant tapestry of travel milestones captured at the nexus of memory and adventure.`;

    const memoryObj = {
      id: 'mem_' + Date.now(),
      destination: newMemory.destination || activeTrip?.destination || 'Uncharted Realms',
      title: newMemory.title || 'Celestial Moments',
      date: newMemory.date || new Date().toISOString().split('T')[0],
      notes: newMemory.notes || 'No notes added.',
      image: newMemory.image || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80',
      caption: newMemory.caption || simulatedCaption,
      story: newMemory.story || simulatedStory,
      mood: mood
    };

    setMemories(prev => [memoryObj, ...prev]);
  };

  // Simulated streaming AURA chat responses
  const askAura = (userText) => {
    if (!userText.trim()) return;

    const userMessage = {
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatHistory(prev => [...prev, userMessage]);
    setIsTyping(true);

    // AI Responses mappings for hackathon demo
    setTimeout(() => {
      let responseText = '';
      const lowercase = userText.toLowerCase();

      if (lowercase.includes('itinerary') || lowercase.includes('plan')) {
        responseText = `Analyzing destination spatial dynamics... Standard routing optimized. I recommend mapping a 3-day traversal focusing on local sub-cultures: \n\n✦ **Morning**: Synchronize with Zen gardens or skyline cafes when crowd density indexes are below 15%.\n✦ **Afternoon**: Venture to cultural galleries or tech hubs with active architectural projection guides.\n✦ **Evening**: Tap into atmospheric dinners at high-altitude glass skylounges. \n\nWould you like me to deploy a tailored itinerary straight into your Itinerary tab?`;
      } else if (lowercase.includes('budget') || lowercase.includes('cheap') || lowercase.includes('expense')) {
        const remaining = activeTrip ? (activeTrip.budgetLimit - activeTrip.expenses.reduce((acc, curr) => acc + curr.amount, 0)) : 14000;
        responseText = `Executing financial quantum sweep... Current financial trajectory is healthy. You have approximately **${remaining.toLocaleString()} INR** of unallocated travel funds.\n\n*AURA Smart Prediction*: High likelihood of food/dining budget spikes in the evening. I suggest substituting luxury shuttles with high-speed autonomous public transit lines—saving approximately 15% of daily overheads.`;
      } else if (lowercase.includes('weather') || lowercase.includes('rain') || lowercase.includes('temperature')) {
        responseText = `Syncing live weather satellites... The current sector climate is ${activeTrip?.weather?.temp || '22°C'} and **${activeTrip?.weather?.status || 'Clear Atmosphere'}**.\n\n*Solar Flare Warning*: Strong electromagnetic winds are expected at high altitudes. Highly recommended to set up sky cameras for shimmering cosmic lights. Bring light windbreakers for coastal treks.`;
      } else if (lowercase.includes('food') || lowercase.includes('eat') || lowercase.includes('cafe')) {
        responseText = `Locating sensory gastronomy points... Hand-picked matches tailored to your current **${mood}** mood:\n\n1. **Aether Gastronomy Cafe** (Rating: 4.9) — Organic bio-grown coffees and matcha croissants. Low crowd density right now.\n2. **The Grid Underpass Lounge** (Rating: 4.8) — High-tech culinary bar featuring molecular cocktails and synesthesic dining. Perfect for dynamic evening stories.\n\nShould I ping active navigation paths to your smart terminal?`;
      } else {
        responseText = `AURA intelligence synchronized. The parameters you provided coordinate beautifully with our mapped database. To enhance this travel vector, I recommend adjusting your core Mood filter to **Adventurous**—which unlocks several high-altitude trekking coordinates and neon-lit night excursions. Let me know which sub-routing you wish to modify next!`;
      }

      setChatHistory(prev => [...prev, {
        sender: 'aura',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <TravelContext.Provider value={{
      trips,
      activeTrip,
      setActiveTrip,
      memories,
      addMemory,
      expenses: activeTrip?.expenses || [],
      addExpense,
      activeTab,
      setActiveTab,
      mood,
      setMood,
      chatHistory,
      askAura,
      isTyping,
      createNewTrip
    }}>
      {children}
    </TravelContext.Provider>
  );
};
