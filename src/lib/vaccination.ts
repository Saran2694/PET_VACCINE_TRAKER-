export interface VaccineInfo {
  name: string;
  description: string;
  intervalDays: number;
}

export const vaccineDatabase: Record<string, VaccineInfo[]> = {
  Dog: [
    { name: "Rabies", description: "Protects against rabies virus, a fatal disease", intervalDays: 365 },
    { name: "Distemper", description: "Prevents canine distemper virus", intervalDays: 30 },
    { name: "Parvovirus", description: "Guards against parvovirus infection", intervalDays: 90 },
    { name: "Hepatitis", description: "Prevents infectious canine hepatitis", intervalDays: 180 },
    { name: "Leptospirosis", description: "Protects against bacterial infection", intervalDays: 365 }
  ],
  Cat: [
    { name: "Rabies", description: "Protects against rabies virus, a fatal disease", intervalDays: 365 },
    { name: "Feline Leukemia", description: "Prevents feline leukemia virus", intervalDays: 180 },
    { name: "Distemper", description: "Guards against feline distemper", intervalDays: 90 },
    { name: "Calicivirus", description: "Prevents feline calicivirus", intervalDays: 365 }
  ],
  Bird: [
    { name: "Polyomavirus", description: "Protects against avian polyomavirus", intervalDays: 365 },
    { name: "Pacheco's Disease", description: "Prevents herpesvirus infection", intervalDays: 180 }
  ],
  Rabbit: [
    { name: "Myxomatosis", description: "Prevents myxomatosis virus", intervalDays: 365 },
    { name: "Viral Hemorrhagic Disease", description: "Guards against rabbit hemorrhagic disease", intervalDays: 365 }
  ],
  Fish: [
    { name: "Spring Viremia", description: "Prevents spring viremia of carp", intervalDays: 180 }
  ],
  Turtle: [
    { name: "Herpesvirus", description: "Prevents chelonian herpesvirus", intervalDays: 365 }
  ],
  Hamster: [
    { name: "General Health Check", description: "Regular health screening", intervalDays: 90 }
  ],
  Horse: [
    { name: "Rabies", description: "Protects against rabies virus", intervalDays: 365 },
    { name: "Tetanus", description: "Prevents tetanus infection", intervalDays: 365 },
    { name: "Equine Influenza", description: "Guards against flu virus", intervalDays: 180 },
    { name: "West Nile Virus", description: "Protects against West Nile virus", intervalDays: 365 }
  ]
};

export const calculateNextDate = (vaccineName: string, dateTaken: string, petType: string): string => {
  const vaccines = vaccineDatabase[petType] || [];
  const vaccine = vaccines.find(v => v.name === vaccineName);
  const days = vaccine?.intervalDays || 365;
  
  const nextDate = new Date(dateTaken);
  nextDate.setDate(nextDate.getDate() + days);
  return nextDate.toISOString().split('T')[0];
};

export const getVaccineStatus = (nextDate: string): 'completed' | 'upcoming' | 'overdue' => {
  const today = new Date();
  const next = new Date(nextDate);
  const daysUntil = Math.ceil((next.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  
  if (daysUntil < 0) return 'overdue';
  if (daysUntil <= 7) return 'upcoming';
  return 'completed';
};

export const getDaysUntil = (nextDate: string): number => {
  const today = new Date();
  const next = new Date(nextDate);
  return Math.ceil((next.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
};
