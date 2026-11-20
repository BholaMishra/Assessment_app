import { isSupportedSectionType, validateLayoutConfig } from '../utils/configValidation';
import normalConfig from '../data/config.json';
describe('Layout config',()=>{
  it('accepts the bundled normal-day config',()=>expect(validateLayoutConfig(normalConfig.normal)).toBe(true));
  it('skips unknown section types safely',()=>expect(isSupportedSectionType('unknown_admin_section')).toBe(false));
  it('supports all required home section types',()=>{
    ['hero_banner','category_chips','quick_actions','service_grid','doctor_carousel','offer_strip'].forEach(type=>expect(isSupportedSectionType(type)).toBe(true));
  });
});
