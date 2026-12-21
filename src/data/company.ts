export const COMPANY = {
  email: 'alhala.company@yahoo.com',
  primaryPhone: {
    display: '0599-783225',
    tel: '+970599783225',
    whatsapp: '970599783225',
  },
  secondaryPhone: {
    display: '0599-930506',
    tel: '+970599930506',
  },
} as const;

export const IMAGES = {
  heroKunafa: '/src/assets/images/hero_kunafa_pull_1797780806426.jpg',
  cheeseBlocks: '/src/assets/images/cheese_blocks_arranged_1797780805297.jpg',
  kunafaTray: '/src/assets/images/kunafa_plate_detail_1797780806735.jpg',
  freshMilk: '/src/assets/images/fresh_milk_dairy_1797780806243.jpg',
} as const;

export type UseCaseId = 'kunafa' | 'wholesale' | 'kitchens';
