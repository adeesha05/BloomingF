# Blooming - Professional Florist Website

A complete React-based e-commerce website for a professional florist business with all essential pages and features.

## Features

- **Homepage**: Hero section, value propositions, shop by occasion, featured products, and testimonials
- **Shop/Collections**: Product catalog with filtering by price, flower type, color, and occasion
- **Product Detail**: Image gallery, size selector, delivery check, and upsell products
- **Cart**: Shopping cart with delivery date picker and gift message
- **Checkout**: Multi-step checkout process (Contact → Delivery → Shipping → Payment → Billing)
- **About Us**: Company story, sourcing information, and team members
- **Contact & FAQ**: Contact form, map, and accordion FAQ section

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
Blooming/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Header.css
│   │   ├── Footer.js
│   │   └── Footer.css
│   ├── pages/
│   │   ├── Homepage.js
│   │   ├── Homepage.css
│   │   ├── Shop.js
│   │   ├── Shop.css
│   │   ├── ProductDetail.js
│   │   ├── ProductDetail.css
│   │   ├── Cart.js
│   │   ├── Cart.css
│   │   ├── Checkout.js
│   │   ├── Checkout.css
│   │   ├── About.js
│   │   ├── About.css
│   │   ├── Contact.js
│   │   └── Contact.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── Images/
│   └── (your image files)
├── package.json
└── README.md
```

## Design Style

The website uses a modern, earthy flora aesthetic with:
- **Color Palette**: Dark green primary (#2d5016), terracotta secondary (#c97d60), cream accents (#f4e4c1)
- **Typography**: Serif fonts (Georgia) for headings, sans-serif (Helvetica) for body text
- **Layout**: Clean, spacious design with plenty of white space

## Customization

- Update images in the `Images/` folder
- Modify colors in `src/index.css` CSS variables
- Update product data in respective page components
- Customize content in each page component

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## Technologies Used

- React 18.2.0
- React Router DOM 6.8.0
- CSS3 (Custom styling with CSS variables)

## Notes

- All images should be placed in the `public/Images/` directory
- The logo should be at `public/Images/logo.webp`
- Update the Google Maps embed URL in `Contact.js` with your actual business location

