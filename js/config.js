// My Shoes Hub - Central Configuration
const CONFIG = {
  business: {
    name: "My Shoes Hub",
    owner: "Kritesh Yadav",
    established: 2005,
    dailyCustomers: 45,
    location: "Bardoli, Gujarat, India",
    fullAddress: "Opp. Sardar Vallabhbhai Patel Statue, Station Road, Bardoli, Gujarat 394601",
    phoneDisplay: "+91 12345 67892",
    phoneNumber: "1234567892",
    whatsappNumber: "911234567892", // Country code prefix included
    email: "enquiry@myshoeshub.com",
    openingHours: "Monday - Sunday: 10:00 AM - 9:00 PM"
  },
  
  // Products definition (New and Refurbished Options available)
  products: [
    {
      id: "chelsea-boots",
      name: "Classic Suede Chelsea Boots",
      category: "Chelsea Boots",
      image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&q=80&w=600",
      description: "Premium handcrafted suede leather Chelsea boots with signature elastic side panels and durable crepe soles. Perfect for smart-casual wear.",
      priceNew: 3499,
      priceRefurbished: 1499,
      isBestSeller: true,
      features: ["Genuine Suede Leather", "Comfort Cushion Insoles", "Hand-stitched Detailing", "Slip-resistant Rubber Sole"]
    },
    {
      id: "street-sneakers",
      name: "Urban Retro White Sneakers",
      category: "Sneakers",
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=600",
      description: "Minimalist street-style sneakers constructed with premium action leather and breathable mesh lining. Excellent everyday comfort.",
      priceNew: 2499,
      priceRefurbished: 999,
      isBestSeller: false,
      features: ["Breathable Core", "Vulcanized Rubber Sole", "Arch-support Cushioning", "Easy-clean Surface"]
    },
    {
      id: "sport-runners",
      name: "Velocity Cushion Sport Shoes",
      category: "Sport Shoes",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600",
      description: "Engineered for fitness and performance. Features responsive foam midsoles and lightweight mesh for maximum breathability.",
      priceNew: 2999,
      priceRefurbished: 1299,
      isBestSeller: true,
      features: ["Ultra-lightweight", "Shock-absorption Sole", "Sweat-wicking Mesh", "High-grip Tread"]
    },
    {
      id: "moto-riding",
      name: "Apex Reinforced Riding Shoes",
      category: "Riding Shoes",
      image: "https://images.unsplash.com/photo-1509939603490-6c7d4285c6b6?auto=format&fit=crop&q=80&w=600",
      description: "Specifically designed for motorcyclists. Heavy-duty construction with reinforced ankle pads, gear-shifter guards, and night reflectors.",
      priceNew: 4999,
      priceRefurbished: 2199,
      isBestSeller: false,
      features: ["Ankle & Toe Armor", "Water-resistant Finish", "Reflective safety tabs", "Shift-pad protection overlay"]
    },
    {
      id: "formal-oxfords",
      name: "Premium Mahogany Leather Oxfords",
      category: "Formal Shoes",
      image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&q=80&w=600",
      description: "Exquisite whole-cut leather oxford formal shoes. Ideal for business meetings, weddings, and formal ceremonies. Available for rent.",
      priceNew: 3999,
      priceRefurbished: 1699,
      rentalPricePerDay: 199,
      isBestSeller: true,
      features: ["Full-grain Italian Leather", "Ortholite Orthopedic Insoles", "Gentleman's Corner Heel Cut", "High-shine Premium Polish"]
    }
  ],

  // Unique Selling Points (USPs)
  usps: [
    {
      id: "buyback",
      icon: "rotate-ccw",
      title: "Buy-Back & Refurbished Shoes",
      description: "Bring in your old shoes for a fair valuation. We professionally clean, refurbish, and resell them to make premium footwear affordable for everyone."
    },
    {
      id: "rental",
      icon: "calendar-range",
      title: "Formal Shoe Rental",
      description: "Got a wedding or interview? Don't buy a pair you will only wear once. Rent premium formal shoes starting at just ₹199 per day."
    },
    {
      id: "festive",
      icon: "sparkles",
      title: "Festive & Seasonal Discounts",
      description: "Celebrate Diwali, Navratri, and Eid with exclusive discounts. Special offers on bulk purchases for families and weddings."
    },
    {
      id: "collection",
      icon: "store",
      title: "Large Collection Under One Roof",
      description: "No more store hopping. Find Chelsea boots, riding gear, sports runners, sneakers, and formal shoes for all sizes under one roof in Bardoli."
    }
  ],

  // Rental Tiers / Rates for calculation
  rental: {
    baseRatePerDay: 199,
    securityDeposit: 500, // Refundable deposit
    minDays: 1,
    maxDays: 14,
    discountTier3Days: 0.10, // 10% discount for 3+ days
    discountTier7Days: 0.20  // 20% discount for 7+ days
  },

  // Customer Testimonials
  testimonials: [
    {
      name: "Rajesh Patel",
      role: "Daily Customer",
      location: "Bardoli, Gujarat",
      quote: "My Shoes Hub has been my family's go-to shoe shop for over 15 years. Kritesh bhai always knows exactly what size and fit we need. Highly trusted!",
      rating: 5
    },
    {
      name: "Sneha Mehta",
      role: "Wedding Guest (Rental)",
      location: "Vyara, Gujarat",
      quote: "I rented a pair of premium Oxfords for my brother's wedding for 3 days. The process was super easy, and the shoes looked brand new. Saved me 3,000 Rupees!",
      rating: 5
    },
    {
      name: "Amit Solanki",
      role: "Enthusiastic Rider",
      location: "Surat, Gujarat",
      quote: "Bought refurbished riding shoes from here last month. They were restored so well that no one could tell they were used. Excellent quality at half the price.",
      rating: 5
    },
    {
      name: "Prakash Vasava",
      role: "Sports Enthusiast",
      location: "Bardoli, Gujarat",
      quote: "Great collection and polite service. The buy-back offer is amazing; I traded my old running shoes and got a neat discount on my new sports shoes.",
      rating: 4
    }
  ]
};

// Expose CONFIG to global scope
if (typeof window !== 'undefined') {
  window.CONFIG = CONFIG;
}
