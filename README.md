# Comfort Home Website

A professional business website built with Angular, Tailwind CSS, and Angular Material UI. This website offers services for paying guest accommodation, real estate rentals and sales, land deals, and drinking water supply.

## Features

- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Modern UI**: Clean and professional design with Angular Material components
- **Service Sections**: 
  - Paying Guest Accommodation
  - Real Estate Services
  - Land Deals
  - Drinking Water Supply
- **Online Payments**: Support for PhonePe, UPI, and card payments
- **Contact Form**: Interactive contact form for inquiries
- **Trust & Quality**: Emphasis on reliability and customer satisfaction

## Technologies Used

- Angular 17
- Tailwind CSS 3.3
- Angular Material 17
- TypeScript 5.2
- RxJS 7.8

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm (v8 or higher)

### Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:
   ```bash
   npm install
   ```

### Development Server

Run the development server:
```bash
npm start
```

Navigate to `http://localhost:4200/` to view the website.

### Build for Production

Build the project for production:
```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── homepage/
│   │   ├── header/
│   │   └── footer/
│   ├── app.module.ts
│   ├── app-routing.module.ts
│   └── app.component.ts
├── assets/
├── styles.css
└── index.html
```

## Key Sections

1. **Hero Section**: Welcome message and call-to-action
2. **Services**: Detailed information about all business services
3. **Trust & Quality**: Why choose us section
4. **Online Payments**: Payment methods and instructions
5. **Contact**: Contact information and inquiry form

## Customization

- Colors can be customized in `tailwind.config.js`
- Components can be modified in the respective component files
- Styles can be updated in `src/styles.css`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is licensed under the ISC License.
