/** Indian mobile numbers: 10 digits starting with 6–9. */
export const isValidIndianMobile = (v: string) => /^[6-9]\d{9}$/.test(v);
