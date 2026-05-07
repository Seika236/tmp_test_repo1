export const PropertyType = [
  'apartment_in_new_building',
  'apartment_in_secondary_building',
  'house',
  'house_with_land_plot',
  'land_plot',
  'other'
] as const;

export type PropertyType = (typeof PropertyType)[number];
