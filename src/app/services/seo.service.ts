import { Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Injectable({
  providedIn: 'root'
})
export class SeoService {

  constructor(
    private meta: Meta,
    private title: Title
  ) { }

  updateTitle(title: string) {
    this.title.setTitle(title);
  }

  updateMetaTags(metaData: {
    title?: string;
    description?: string;
    keywords?: string;
    image?: string;
    url?: string;
    type?: string;
  }) {
    // Update title
    if (metaData.title) {
      this.title.setTitle(metaData.title);
    }

    // Update basic meta tags
    if (metaData.description) {
      this.meta.updateTag({ name: 'description', content: metaData.description });
      this.meta.updateTag({ property: 'og:description', content: metaData.description });
      this.meta.updateTag({ name: 'twitter:description', content: metaData.description });
    }

    if (metaData.keywords) {
      this.meta.updateTag({ name: 'keywords', content: metaData.keywords });
    }

    if (metaData.image) {
      this.meta.updateTag({ property: 'og:image', content: metaData.image });
      this.meta.updateTag({ name: 'twitter:image', content: metaData.image });
    }

    if (metaData.url) {
      this.meta.updateTag({ property: 'og:url', content: metaData.url });
      this.meta.updateTag({ rel: 'canonical', href: metaData.url });
    }

    if (metaData.type) {
      this.meta.updateTag({ property: 'og:type', content: metaData.type });
    }
  }

  // Service-specific SEO data
  getServiceSeoData(serviceId: string) {
    const baseUrl = 'https://comforthome.services';
    
    switch (serviceId) {
      case 'pg-accommodation':
        return {
          title: 'PG Accommodation Chennai - AC Rooms with WiFi | Comfort Home',
          description: 'Premium PG accommodation in Chennai with AC rooms, WiFi, TV, fridge, washing machine. Starting ₹9,000/month. Contact A.C. Gopal +91 98409 89820',
          keywords: 'PG accommodation Chennai, paying guest Chennai, AC rooms Chennai, furnished rooms Chennai, WiFi PG Chennai, OMR PG accommodation',
          image: `${baseUrl}/assets/images/pg/room1.jpg`,
          url: `${baseUrl}/#/room-details/pg-accommodation`,
          type: 'service'
        };

      case 'real-estate':
        return {
          title: 'Real Estate Chennai - 2BHK 3BHK Apartments for Rent & Sale | Comfort Home',
          description: 'Premium 2BHK and 3BHK apartments for rent and sale in Chennai. Trusted real estate services with 20+ years experience. Contact A.C. Gopal',
          keywords: 'real estate Chennai, 2BHK apartment Chennai, 3BHK apartment Chennai, property rental Chennai, property sale Chennai, apartment rent Chennai',
          image: `${baseUrl}/assets/images/realestate/property1.jpg`,
          url: `${baseUrl}/#/room-details/real-estate`,
          type: 'service'
        };

      case 'land-deal':
        return {
          title: 'Land Investment Chennai - Property Development & Investment | Comfort Home',
          description: 'Expert land investment and property development services in Chennai. Get guidance for land acquisition, development projects. Contact A.C. Gopal',
          keywords: 'land investment Chennai, property development Chennai, land deals Chennai, plot investment Chennai, real estate investment Chennai',
          image: `${baseUrl}/assets/images/land/plot1.jpg`,
          url: `${baseUrl}/#/room-details/land-deal`,
          type: 'service'
        };

      case 'water-supply':
        return {
          title: 'Water Supply Chennai - Pure Drinking Water Delivery | Comfort Home',
          description: 'Pure and safe drinking water delivery service for homes and offices in Chennai. 20L water cans, water plants. Contact A.C. Gopal +91 98409 89820',
          keywords: 'water supply Chennai, drinking water Chennai, water delivery Chennai, 20L water can Chennai, water plant Chennai, pure water Chennai',
          image: `${baseUrl}/assets/images/water/water-plant1.jpg`,
          url: `${baseUrl}/#/room-details/water-supply`,
          type: 'service'
        };

      default:
        return {
          title: 'Comfort Home Chennai - PG Accommodation, Real Estate & Water Supply Services',
          description: 'Trusted PG accommodation, real estate rentals & sales, land deals, and drinking water supply services in Chennai. 20+ years experience with A.C. Gopal',
          keywords: 'Comfort Home Chennai, PG accommodation Chennai, real estate Chennai, water supply Chennai, A.C. Gopal',
          image: `${baseUrl}/assets/images/homepage/hero-bg.jpg`,
          url: baseUrl,
          type: 'website'
        };
    }
  }

  // Add structured data for specific services
  addServiceStructuredData(serviceId: string) {
    const baseUrl = 'https://comforthome.services';
    
    let structuredData: any = {
      "@context": "https://schema.org",
      "@type": "Service",
      "provider": {
        "@type": "LocalBusiness",
        "name": "Comfort Home Chennai",
        "url": baseUrl,
        "telephone": "+91-98409-89820"
      },
      "areaServed": "Chennai, Tamil Nadu"
    };

    switch (serviceId) {
      case 'pg-accommodation':
        structuredData.name = "PG Accommodation Chennai";
        structuredData.description = "Premium paying guest accommodation in Chennai with AC rooms, WiFi, and all modern amenities";
        structuredData.serviceType = "Accommodation";
        structuredData.offers = {
          "@type": "Offer",
          "price": "9000",
          "priceCurrency": "INR",
          "description": "Starting from ₹9,000 per month for shared rooms"
        };
        break;

      case 'real-estate':
        structuredData.name = "Real Estate Services Chennai";
        structuredData.description = "Property rental and sales services in Chennai including 2BHK and 3BHK apartments";
        structuredData.serviceType = "Real Estate";
        structuredData.offers = {
          "@type": "Offer",
          "priceRange": "₹15,000 - ₹65,00,000",
          "priceCurrency": "INR",
          "description": "2BHK and 3BHK apartments for rent and sale"
        };
        break;

      case 'land-deal':
        structuredData.name = "Land Investment Services Chennai";
        structuredData.description = "Expert guidance for land acquisition and development projects in Chennai";
        structuredData.serviceType = "Investment Consultation";
        structuredData.offers = {
          "@type": "Offer",
          "priceRange": "₹5,00,000 - ₹2,00,00,000",
          "priceCurrency": "INR",
          "description": "Land investment and development consultation"
        };
        break;

      case 'water-supply':
        structuredData.name = "Water Supply Service Chennai";
        structuredData.description = "Pure and safe drinking water delivery service for homes and offices";
        structuredData.serviceType = "Water Supply";
        structuredData.offers = {
          "@type": "Offer",
          "price": "50",
          "priceCurrency": "INR",
          "description": "20L water can delivery service"
        };
        break;
    }

    // Remove existing service structured data
    const existingScript = document.querySelector('script[data-service-schema]');
    if (existingScript) {
      existingScript.remove();
    }

    // Add new structured data
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-service-schema', 'true');
    script.textContent = JSON.stringify(structuredData);
    document.head.appendChild(script);
  }
}
