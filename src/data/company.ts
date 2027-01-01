import heroKunafaImg from '../assets/images/hero_kunafa_pull_1797780806426.jpg';
import cheeseBlocksImg from '../assets/images/cheese_blocks_arranged_1797780805297.jpg';
import kunafaTrayImg from '../assets/images/kunafa_plate_detail_1797780806735.jpg';
import freshMilkImg from '../assets/images/fresh_milk_dairy_1797780806243.jpg';
import farmFieldsImg from '../assets/images/farm_dura_fields_1798147422543.jpg';
import factoryInteriorImg from '../assets/images/factory_dura_interior_1798147423112.jpg';
import labTestingImg from '../assets/images/lab_testing_milk_1798148811656.jpg';
import logoImg from '../assets/images/alhala_realistic_logo_1798384981560.jpg';

export const COMPANY = {
  email: 'alhala.company.yaser@gmail.com',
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
  heroKunafa: heroKunafaImg,
  cheeseBlocks: cheeseBlocksImg,
  kunafaTray: kunafaTrayImg,
  freshMilk: freshMilkImg,
  farmFields: farmFieldsImg,
  factoryInterior: factoryInteriorImg,
  labTesting: labTestingImg,
  logo: logoImg,
} as const;

export type UseCaseId = 'kunafa' | 'wholesale' | 'kitchens';

export const SITE_URL = 'https://alhalacompany.com';

/**
 * نقاط البيع المؤكدة. اتركها فارغة حتى يؤكد مالك أسماء/عناوين حقيقية؛
 * قسم «وين بتلاقينا» يعرض صيغة توزيع عامة ما دامت القائمة فارغة.
 * Confirmed sales points only — keep empty until real names/addresses
 * are confirmed; the section shows a general distribution note meanwhile.
 */
export interface SalesPoint {
  name: string;
  city: string;
  note?: string;
}

export const SALES_POINTS: SalesPoint[] = [];
