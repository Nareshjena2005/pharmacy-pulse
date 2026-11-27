export const medicines = [
  {
    id: '1',
    name: 'Paracetamol',
    category: 'Pain Relief',
    description: 'A common analgesic and antipyretic used to treat mild to moderate pain and reduce fever. Suitable for headaches, body aches, toothache, and common cold symptoms.',
    stock: 42,
    status: 'available',
    price: 15,
    expiryDate: '2027-12-31',
    image: null,
    location: 'Block A — Counter 2',
    lastUpdated: '2026-11-14',
    pickupInfo: 'Show your request ID at Counter 2 during pharmacy hours.',
  },
  {
    id: '2',
    name: 'Ibuprofen',
    category: 'Pain Relief',
    description: 'A nonsteroidal anti-inflammatory drug (NSAID) used to reduce fever and treat pain or inflammation caused by many conditions such as headache, toothache, back pain, and arthritis.',
    stock: 0,
    status: 'unavailable',
    price: 25,
    expiryDate: '2026-11-20',
    image: null,
    location: 'Block A — Counter 2',
    lastUpdated: '2026-11-13',
    pickupInfo: 'Show your request ID at Counter 2 during pharmacy hours.',
  },
  {
    id: '3',
    name: 'Vitamin C',
    category: 'Vitamins',
    description: 'An essential vitamin that acts as an antioxidant and supports immune function, skin health, and wound healing. Each tablet contains 500mg of ascorbic acid.',
    stock: 8,
    status: 'low',
    price: 30,
    expiryDate: '2027-01-15',
    image: null,
    location: 'Block A — Counter 1',
    lastUpdated: '2026-11-14',
    pickupInfo: 'Show your request ID at Counter 1 during pharmacy hours.',
  },
  {
    id: '4',
    name: 'Cetirizine',
    category: 'Allergy',
    description: 'An antihistamine used to relieve allergy symptoms such as runny nose, watery eyes, itching, and sneezing. Also used to relieve symptoms of hives and other skin reactions.',
    stock: 10,
    status: 'low',
    price: 20,
    expiryDate: '2027-01-15',
    image: null,
    location: 'Block A — Counter 3',
    lastUpdated: '2026-11-12',
    pickupInfo: 'Show your request ID at Counter 3 during pharmacy hours.',
  },
  {
    id: '5',
    name: 'ORS Sachets',
    category: 'First Aid',
    description: 'Oral Rehydration Salt sachets for the treatment of dehydration caused by diarrhea. Each sachet is dissolved in 1 litre of clean water.',
    stock: 55,
    status: 'available',
    price: 10,
    expiryDate: '2028-03-31',
    image: null,
    location: 'Block A — Counter 1',
    lastUpdated: '2026-11-14',
    pickupInfo: 'Show your request ID at Counter 1 during pharmacy hours.',
  },
  {
    id: '6',
    name: 'Cough Syrup',
    category: 'Cold & Flu',
    description: 'A multi-symptom relief syrup for cough, congestion, and sore throat. Contains dextromethorphan and guaifenesin for relief of cough and chest congestion.',
    stock: 22,
    status: 'available',
    price: 60,
    expiryDate: '2027-06-30',
    image: null,
    location: 'Block A — Counter 3',
    lastUpdated: '2026-11-11',
    pickupInfo: 'Show your request ID at Counter 3 during pharmacy hours.',
  },
  {
    id: '7',
    name: 'Antiseptic Cream',
    category: 'First Aid',
    description: 'A topical antiseptic cream for the prevention of infection in minor cuts, scrapes, and burns. Contains chlorhexidine gluconate as the active ingredient.',
    stock: 18,
    status: 'available',
    price: 45,
    expiryDate: '2028-01-01',
    image: null,
    location: 'Block A — Counter 2',
    lastUpdated: '2026-11-10',
    pickupInfo: 'Show your request ID at Counter 2 during pharmacy hours.',
  },
  {
    id: '8',
    name: 'Amoxicillin',
    category: 'Antibiotics',
    description: 'A penicillin-type antibiotic used to treat bacterial infections including ear infections, bladder infections, pneumonia, gonorrhea, and E. coli. Requires a valid prescription.',
    stock: 0,
    status: 'unavailable',
    price: 80,
    expiryDate: '2026-12-15',
    image: null,
    location: 'Block A — Counter 4 (Prescription)',
    lastUpdated: '2026-11-09',
    pickupInfo: 'Prescription required. Show at Counter 4 during pharmacy hours.',
  },
  {
    id: '9',
    name: 'Cold & Flu Tablets',
    category: 'Cold & Flu',
    description: 'Multi-symptom relief tablets for cold and flu. Contains paracetamol, phenylephrine, and chlorphenamine for headache, nasal congestion, and runny nose.',
    stock: 35,
    status: 'available',
    price: 40,
    expiryDate: '2027-08-31',
    image: null,
    location: 'Block A — Counter 3',
    lastUpdated: '2026-11-14',
    pickupInfo: 'Show your request ID at Counter 3 during pharmacy hours.',
  },
  {
    id: '10',
    name: 'Antacid Tablets',
    category: 'Digestive',
    description: 'Fast-acting antacid tablets for relief of heartburn, acid indigestion, and upset stomach. Contains calcium carbonate as the active ingredient.',
    stock: 60,
    status: 'available',
    price: 20,
    expiryDate: '2028-05-31',
    image: null,
    location: 'Block A — Counter 1',
    lastUpdated: '2026-11-14',
    pickupInfo: 'Show your request ID at Counter 1 during pharmacy hours.',
  },
  {
    id: '11',
    name: 'Multivitamin Tablets',
    category: 'Vitamins',
    description: 'A comprehensive daily multivitamin supplement containing essential vitamins and minerals to support overall health, energy, and immune function.',
    stock: 6,
    status: 'low',
    price: 120,
    expiryDate: '2027-04-30',
    image: null,
    location: 'Block A — Counter 1',
    lastUpdated: '2026-11-13',
    pickupInfo: 'Show your request ID at Counter 1 during pharmacy hours.',
  },
  {
    id: '12',
    name: 'Bandage Roll',
    category: 'First Aid',
    description: 'Sterile conforming bandage roll for wound dressing and support. Suitable for securing dressings and providing light support for sprains and strains.',
    stock: 30,
    status: 'available',
    price: 25,
    expiryDate: '2030-01-01',
    image: null,
    location: 'Block A — Counter 2',
    lastUpdated: '2026-11-08',
    pickupInfo: 'Show your request ID at Counter 2 during pharmacy hours.',
  },
]

export const categories = ['All', 'Pain Relief', 'Cold & Flu', 'Vitamins', 'Allergy', 'First Aid', 'Antibiotics', 'Digestive']

export const getMedicineById = (id) => medicines.find(m => m.id === id)

export const getMedicinesByCategory = (category) => {
  if (category === 'All') return medicines
  return medicines.filter(m => m.category === category)
}

export const searchMedicines = (query) => {
  const q = query.toLowerCase()
  return medicines.filter(m =>
    m.name.toLowerCase().includes(q) ||
    m.category.toLowerCase().includes(q) ||
    m.description.toLowerCase().includes(q)
  )
}
/*
1. Senior Pharmacist (Dr. Amit Sharma) — Stock / Inventory Management
Staff ID: PHARM001
Password: pharmacy@123
2. Pharmacy Technician (Neha Gupta) — Student Requests & Pickups
Staff ID: PHARM002
Password: lpu@staff
3. Pharmacy Manager (Rajesh Kumar) — Full Admin Access
Staff ID: ADMIN001
Password: admin@123*/ 