// Reusable company logo icons as SVG components
// Consistent styling: 32x32px, clean geometric designs, brand-appropriate colors

const companyLogos = {
  digitalHarbor: `
    <svg viewBox="0 0 32 32" width="32" height="32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="4" fill="#0EA5E9"/>
      <path d="M8 16C8 11.5817 11.5817 8 16 8C20.4183 8 24 11.5817 24 16C24 20.4183 20.4183 24 16 24C11.5817 24 8 20.4183 8 16Z" fill="white"/>
      <path d="M12 16C12 13.7909 13.7909 12 16 12C18.2091 12 20 13.7909 20 16C20 18.2091 18.2091 20 16 20C13.7909 20 12 18.2091 12 16Z" fill="#0EA5E9"/>
      <circle cx="16" cy="16" r="2" fill="white"/>
    </svg>
  `,

  cisco: `
    <svg viewBox="0 0 32 32" width="32" height="32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="4" fill="#049FD9"/>
      <path d="M6 16C6 10.4772 10.4772 6 16 6C21.5228 6 26 10.4772 26 16C26 21.5228 21.5228 26 16 26C10.4772 26 6 21.5228 6 16Z" fill="white"/>
      <path d="M10 16C10 13.2386 12.2386 11 15 11H17C19.7614 11 22 13.2386 22 16C22 18.7614 19.7614 21 17 21H15C12.2386 21 10 18.7614 10 16Z" fill="#049FD9"/>
      <rect x="13" y="14" width="6" height="4" rx="1" fill="white"/>
    </svg>
  `,

  nexstar: `
    <svg viewBox="0 0 32 32" width="32" height="32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="4" fill="#DC2626"/>
      <path d="M8 10L16 22L24 10H8Z" fill="white"/>
      <path d="M12 14L16 20L20 14H12Z" fill="#DC2626"/>
    </svg>
  `,

  impremedia: `
    <svg viewBox="0 0 32 32" width="32" height="32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="4" fill="#7C3AED"/>
      <rect x="6" y="8" width="8" height="16" rx="1" fill="white"/>
      <rect x="12" y="8" width="8" height="16" rx="1" fill="white"/>
      <rect x="18" y="8" width="8" height="16" rx="1" fill="white"/>
    </svg>
  `,

  multiview: `
    <svg viewBox="0 0 32 32" width="32" height="32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="4" fill="#059669"/>
      <rect x="4" y="4" width="10" height="10" rx="2" fill="white"/>
      <rect x="18" y="4" width="10" height="10" rx="2" fill="white"/>
      <rect x="4" y="18" width="10" height="10" rx="2" fill="white"/>
      <rect x="18" y="18" width="10" height="10" rx="2" fill="white"/>
    </svg>
  `
};

// Helper function to get logo by company name (case-insensitive)
export function getCompanyLogo(companyName) {
  const nameMap = {
    'digital harbor': 'digitalHarbor',
    'cisco': 'cisco',
    'nexstar': 'nexstar',
    'impremedia': 'impremedia',
    'multiview': 'multiview'
  };
  
  const key = nameMap[companyName.toLowerCase()];
  return key ? companyLogos[key] : null;
}
