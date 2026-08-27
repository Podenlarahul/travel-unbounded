export const destinations = [
  { id: 1, name: 'Kerala', country: 'India', category: 'india', price: 25000, image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80', description: 'Explore the backwaters, houseboats and spice plantations.' },
  { id: 2, name: 'Himachal Pradesh', country: 'India', category: 'india', price: 30000, image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80', description: 'Mountains, snow and adventure in Manali & Shimla.' },
  { id: 3, name: 'Ladakh', country: 'India', category: 'india', price: 45000, image: 'https://images.unsplash.com/photo-1533130061792-64b345e4a833?w=800&q=80', description: 'Land of high passes, monasteries and pristine lakes.' },
  { id: 4, name: 'Andaman', country: 'India', category: 'india', price: 35000, image: 'https://images.unsplash.com/photo-1580541631950-7282082b53ce?w=800&q=80', description: 'Turquoise beaches and world-class coral reefs.' },
  { id: 5, name: 'Goa', country: 'India', category: 'india', price: 20000, image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80', description: 'Beaches, nightlife and Portuguese heritage.' },
  { id: 6, name: 'Kenya', country: 'Kenya', category: 'international', price: 75000, image: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=800&q=80', description: 'Masai Mara safari and the great wildebeest migration.' },
  { id: 7, name: 'Vietnam', country: 'Vietnam', category: 'international', price: 65000, image: 'https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80', description: 'Ha Long Bay cruise and ancient Hoi An town.' },
  { id: 8, name: 'Tanzania', country: 'Tanzania', category: 'international', price: 80000, image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80', description: 'Serengeti, Ngorongoro crater and Zanzibar.' },
  { id: 9, name: 'Iceland', country: 'Iceland', category: 'international', price: 120000, image: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?w=800&q=80', description: 'Northern lights, waterfalls and glaciers.' },
  { id: 10, name: 'Sri Lanka', country: 'Sri Lanka', category: 'international', price: 40000, image: 'https://images.unsplash.com/photo-1556745757-8d76e8cc7a45?w=800&q=80', description: 'Tea plantations, culture and pristine beaches.' },
];
export const indiaDestinations = destinations.filter(d => d.category === 'india');
export const internationalDestinations = destinations.filter(d => d.category === 'international');
