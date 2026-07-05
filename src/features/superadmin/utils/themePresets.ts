import { SchoolTheme } from '../types/superAdmin.types';

const categories: SchoolTheme['category'][] = [
  'Classic', 'Modern', 'Premium', 'Indian', 'Minimal', 'Vibrant', 'Soft', 'Professional'
];

export const themePresets: SchoolTheme[] = Array.from({ length: 100 }).map((_, index) => {
  const category = categories[index % categories.length];
  
  // Generating some color palettes based on category
  const hue = (index * 137.5) % 360;
  
  return {
    id: `theme-${index + 1}`,
    name: `${category} Theme ${Math.floor(index / categories.length) + 1}`,
    category,
    primary: `hsl(${hue}, 70%, 45%)`,
    secondary: `hsl(${(hue + 30) % 360}, 50%, 40%)`,
    accent: `hsl(${(hue + 180) % 360}, 80%, 60%)`,
    background: index % 2 === 0 ? '#faf9f6' : '#fdfcfb', // Warm cream background
    surface: '#ffffff',
    text: '#0f172a',
    gradientFrom: `hsl(${hue}, 80%, 90%)`,
    gradientTo: `hsl(${(hue + 30) % 360}, 80%, 95%)`,
  };
});
