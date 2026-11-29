export const contactLimits = { name: 120, email: 254, message: 4000 } as const;

export const contactEmailPattern = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/;
