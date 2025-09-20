import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DataService, RealEstateData, PGAccommodationData } from '../../services/data.service';
import { PGDataService, PGHouse, PGBed } from '../../services/pg-data.service';
import { SeoService } from '../../services/seo.service';

export interface RoomDetails {
  id: string;
  name: string;
  type: string;
  price: number;
  description: string;
  amenities: string[];
  roomTypes?: {
    name: string;
    price: number;
    description: string;
    features: string[];
  }[];
  propertyTypes?: {
    rent: PropertyDetails[];
    sale: PropertyDetails[];
  };
  photos: string[];
  totalRooms: number;
  bookedRooms: number;
  availableRooms: number;
  maleOccupants: number;
  femaleOccupants: number;
  rules: string[];
  location: string;
  mapLocation?: string;
  contactInfo: {
    phone: string;
    phone2?: string;
    whatsapp?: string;
    email: string;
  };
}

export interface PropertyDetails {
  name: string;
  price: number;
  description: string;
  features: string[];
  photos: string[];
  location: string;
  area: string;
  furnished: string;
}

@Component({
  selector: 'app-room-details',
  templateUrl: './room-details.component.html',
  styleUrls: ['./room-details.component.css']
})
export class RoomDetailsComponent implements OnInit {
  serviceId: string = '';
  roomDetails: RoomDetails | null = null;
  selectedPhotoIndex = 0;
  activeTab: 'rent' | 'sale' = 'rent';
  realEstateData: RealEstateData | null = null;
  pgData: PGAccommodationData | null = null;
  
  // PG Data from admin panel
  pgHouse: PGHouse | null = null;
  selectedBed: PGBed | null = null;
  showPaymentOptions = false;
  
  // Image popup functionality
  showImagePopup = false;
  roomImages: string[] = [];
  selectedImageIndex = 0;
  selectedRoomName = '';

  // Mock data for different services
  private roomData: { [key: string]: RoomDetails } = {
    'pg-accommodation': {
      id: 'pg-accommodation',
      name: 'Comfort Home PG Accommodation',
      type: 'Paying Guest',
      price: 9000,
      description: 'Modern, fully furnished AC paying guest accommodation with self-cooking facilities. Located in a prime area with excellent connectivity and all modern amenities.',
      amenities: [
        'AC Rooms (All rooms)',
        'Self-cooking facilities',
        'TV in each room',
        'Refrigerator',
        'Washing machine',
        'High-speed WiFi',
        'Covered car parking',
        '24/7 security',
        'CCTV surveillance',
        'Power backup',
        'Water purifier',
        'Common kitchen area'
      ],
      roomTypes: [
        {
          name: 'Single Sharing Room',
          price: 18000,
          description: 'Private AC room with all amenities',
          features: ['AC', 'TV', 'Fridge', 'WiFi', 'Self-cooking']
        },
        {
          name: 'Two Sharing Room',
          price: 9000,
          description: 'Shared AC room for 2 people',
          features: ['AC', 'TV', 'Fridge', 'WiFi', 'Self-cooking']
        }
      ],
      photos: [
        'assets/images/pg/room1.jpg',
        'assets/images/pg/room2.jpg',
        'assets/images/pg/common-area.jpg',
        'assets/images/pg/exterior.jpg'
      ],
      totalRooms: 30,
      bookedRooms: 28,
      availableRooms: 2,
      maleOccupants: 40,
      femaleOccupants: 20,
      rules: [
        'Advance payment: One month rent',
        'Minimum stay: 3 months',
        'If vacated within 3 months, advance will not be refunded',
        'Electricity bill to be paid every 2 months',
        'No smoking inside the premises',
        'No pets allowed',
        'Visitors allowed only till 10 PM',
        'Maintain cleanliness',
        'No loud music after 11 PM'
      ],
        location: 'A9 Rams Habitat, Sholinganallur, Rajiv Gandhi Salai, Elcot Sez, Karapakkam, Chennai, Tamil Nadu 600119',
      mapLocation: 'https://maps.google.com/?q=B6+Rams+Flat+No7+Panchayat+Road+Perungudi+Chennai+600096',
      contactInfo: {
        phone: '+91 98409 89820',
        phone2: '+91 95975 93365',
        whatsapp: '+91 98409 89820',
        email: 'comfort@home.com'
      }
    },
    'real-estate': {
      id: 'real-estate',
      name: 'Comfort Home Real Estate',
      type: 'Real Estate Services',
      price: 25000,
      description: 'Complete real estate solutions including property rentals, sales, and management services.',
      amenities: [
        'Property consultation',
        'Legal assistance',
        'Property management',
        'Rental services',
        'Sales services',
        'Documentation help',
        'Property inspection',
        'Market analysis'
      ],
      propertyTypes: {
        rent: [
          {
            name: '2BHK Apartment',
            price: 25000,
            description: 'Spacious 2 bedroom apartment with modern amenities',
            features: ['2 Bedrooms', '2 Bathrooms', 'Living Room', 'Kitchen', 'Balcony', 'Parking'],
            photos: [
              'assets/images/realestate/2bhk-rent1.jpg',
              'assets/images/realestate/2bhk-rent2.jpg'
            ],
            location: 'Perungudi, Chennai',
            area: '1200 sq ft',
            furnished: 'Semi-furnished'
          },
          {
            name: '3BHK Apartment',
            price: 35000,
            description: 'Luxurious 3 bedroom apartment perfect for families',
            features: ['3 Bedrooms', '2 Bathrooms', 'Living Room', 'Kitchen', 'Balcony', 'Parking', 'Study Room'],
            photos: [
              'assets/images/realestate/3bhk-rent1.jpg',
              'assets/images/realestate/3bhk-rent2.jpg'
            ],
            location: 'Sholinganallur, Chennai',
            area: '1500 sq ft',
            furnished: 'Fully furnished'
          }
        ],
        sale: [
          {
            name: '2BHK Apartment',
            price: 4500000,
            description: 'Modern 2 bedroom apartment for sale in prime location',
            features: ['2 Bedrooms', '2 Bathrooms', 'Living Room', 'Kitchen', 'Balcony', 'Parking'],
            photos: [
              'assets/images/realestate/2bhk-sale1.jpg',
              'assets/images/realestate/2bhk-sale2.jpg'
            ],
            location: 'Perungudi, Chennai',
            area: '1200 sq ft',
            furnished: 'Semi-furnished'
          },
          {
            name: '3BHK Apartment',
            price: 6500000,
            description: 'Premium 3 bedroom apartment for sale with luxury amenities',
            features: ['3 Bedrooms', '2 Bathrooms', 'Living Room', 'Kitchen', 'Balcony', 'Parking', 'Study Room'],
            photos: [
              'assets/images/realestate/3bhk-sale1.jpg',
              'assets/images/realestate/3bhk-sale2.jpg'
            ],
            location: 'Sholinganallur, Chennai',
            area: '1500 sq ft',
            furnished: 'Fully furnished'
          }
        ]
      },
      photos: [
        'assets/images/realestate/property1.jpg',
        'assets/images/realestate/property2.jpg',
        'assets/images/realestate/property3.jpg'
      ],
      totalRooms: 0,
      bookedRooms: 0,
      availableRooms: 0,
      maleOccupants: 0,
      femaleOccupants: 0,
      rules: [
        'Professional consultation required',
        'Valid documents needed',
        'Advance booking required',
        'Terms and conditions apply'
      ],
      location: 'B6, Rams Flat, No7 Panchayat Road, Perungudi, Chennai - 600096',
      contactInfo: {
        phone: '+91 98409 89820',
        email: 'realestate@comfort.com'
      }
    },
    'land-deal': {
      id: 'land-deal',
      name: 'Comfort Home Land Deals',
      type: 'Land Investment',
      price: 2000000,
      description: 'Expert guidance for land acquisition, development projects, and investment opportunities.',
      amenities: [
        'Land consultation',
        'Legal verification',
        'Investment guidance',
        'Development planning',
        'Documentation support',
        'Market analysis',
        'Property inspection',
        'Investment strategies'
      ],
      photos: [
        'assets/images/land/plot1.jpg',
        'assets/images/land/plot2.jpg',
        'assets/images/land/plot3.jpg'
      ],
      totalRooms: 0,
      bookedRooms: 0,
      availableRooms: 0,
      maleOccupants: 0,
      femaleOccupants: 0,
      rules: [
        'Investment consultation required',
        'Legal verification mandatory',
        'Advance payment required',
        'Terms and conditions apply'
      ],
      location: 'B6, Rams Flat, No7 Panchayat Road, Perungudi, Chennai - 600096',
      contactInfo: {
        phone: '+91 98409 89820',
        email: 'land@comfort.com'
      }
    },
    'water-supply': {
      id: 'water-supply',
      name: 'Comfort Home Water Supply',
      type: 'Water Supply Service',
      price: 500,
      description: 'Pure and safe drinking water solutions for homes, offices, and commercial establishments.',
      amenities: [
        'Water purification',
        'Regular delivery',
        'Quality assurance',
        '24/7 service',
        'Bulk supply',
        'Home delivery',
        'Office supply',
        'Commercial supply'
      ],
      photos: [
        'assets/images/water/water-plant1.jpg',
        'assets/images/water/water-plant2.jpg',
        'assets/images/water/water-plant3.jpg'
      ],
      totalRooms: 0,
      bookedRooms: 0,
      availableRooms: 0,
      maleOccupants: 0,
      femaleOccupants: 0,
      rules: [
        'Advance booking required',
        'Minimum order quantity applies',
        'Delivery charges may apply',
        'Quality guarantee provided'
      ],
      location: 'B6, Rams Flat, No7 Panchayat Road, Perungudi, Chennai - 600096',
      contactInfo: {
        phone: '+91 98409 89820',
        email: 'water@comfort.com'
      }
    }
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private dataService: DataService,
    private pgDataService: PGDataService,
    private seoService: SeoService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.serviceId = params['id'];
      
      // Update SEO for this service
      this.updateSeoForService();
      
      if (this.serviceId === 'real-estate') {
        this.loadRealEstateData();
      } else if (this.serviceId === 'pg-accommodation') {
        this.loadPGData();
      } else if (this.isNumeric(this.serviceId)) {
        // This is a PG ID from admin panel
        this.loadPGHouseData(parseInt(this.serviceId));
      } else {
        this.roomDetails = this.roomData[this.serviceId] || null;
      }
    });
  }

  updateSeoForService() {
    const seoData = this.seoService.getServiceSeoData(this.serviceId);
    this.seoService.updateMetaTags(seoData);
    this.seoService.addServiceStructuredData(this.serviceId);
  }

  loadRealEstateData() {
    this.dataService.getRealEstateData().subscribe(data => {
      this.realEstateData = data;
      this.roomDetails = data.serviceInfo;
    });
  }

  loadPGData() {
    this.dataService.getPGAccommodationData().subscribe(data => {
      this.pgData = data;
      this.roomDetails = data.serviceInfo;
    });
  }

  goBack() {
    this.router.navigate(['/']);
  }

  nextPhoto() {
    if (this.roomDetails && this.roomDetails.photos.length > 0) {
      this.selectedPhotoIndex = (this.selectedPhotoIndex + 1) % this.roomDetails.photos.length;
    }
  }

  previousPhoto() {
    if (this.roomDetails && this.roomDetails.photos.length > 0) {
      this.selectedPhotoIndex = this.selectedPhotoIndex === 0 
        ? this.roomDetails.photos.length - 1 
        : this.selectedPhotoIndex - 1;
    }
  }

  selectPhoto(index: number) {
    this.selectedPhotoIndex = index;
  }

  bookNow() {
    // Navigate to booking or payment
    this.router.navigate(['/booking', this.serviceId]);
  }

  contactNow() {
    // Open contact form or call
    window.open(`tel:${this.roomDetails?.contactInfo.phone}`);
  }

  onImageError(event: any) {
    event.target.src = 'https://via.placeholder.com/800x400?text=Image+Not+Available';
  }

  onThumbnailError(event: any) {
    event.target.src = 'https://via.placeholder.com/80x80?text=Image';
  }

  getWhatsAppUrl(phone: string): string {
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    return `https://wa.me/${cleanPhone}`;
  }

  setActiveTab(tab: 'rent' | 'sale') {
    this.activeTab = tab;
  }

  isNumeric(value: string): boolean {
    return !isNaN(Number(value));
  }

  loadPGHouseData(pgId: number) {
    this.pgDataService.getAllPGHouses().subscribe(pgHouses => {
      this.pgHouse = pgHouses.find(pg => pg.id === pgId) || null;
      if (this.pgHouse) {
        this.convertPGHouseToRoomDetails();
      }
    });
  }

  convertPGHouseToRoomDetails() {
    if (!this.pgHouse) return;

    this.roomDetails = {
      id: this.pgHouse.id!.toString(),
      name: this.pgHouse.house_name,
      type: 'Paying Guest',
      price: this.getMinBedCost(),
      description: `Modern PG accommodation with ${this.pgHouse.total_rooms} rooms. ${this.pgHouse.accessories}`,
      amenities: this.pgHouse.accessories.split(', '),
      photos: this.getAllPhotos(),
      totalRooms: this.pgHouse.total_rooms,
      bookedRooms: this.pgDataService.getOccupiedBeds(this.pgHouse),
      availableRooms: this.pgDataService.getAvailableBeds(this.pgHouse),
      maleOccupants: 0,
      femaleOccupants: 0,
      rules: [
        'Advance payment: One month rent',
        'Minimum stay: 3 months',
        'If vacated within 3 months, advance will not be refunded',
        'Electricity bill to be paid every 2 months',
        'No smoking inside the premises',
        'No pets allowed',
        'Visitors allowed only till 10 PM',
        'Maintain cleanliness',
        'No loud music after 11 PM'
      ],
      location: `Floor ${this.pgHouse.floor_number}, ${this.pgHouse.flat_number}`,
      contactInfo: {
        phone: this.pgHouse.incharge_phone,
        email: 'comfort@home.com'
      }
    };
  }

  getMinBedCost(): number {
    if (!this.pgHouse) return 0;
    let minCost = Infinity;
    this.pgHouse.rooms?.forEach(room => {
      room.beds?.forEach(bed => {
        if (bed.bed_cost < minCost) {
          minCost = bed.bed_cost;
        }
      });
    });
    return minCost === Infinity ? 0 : minCost;
  }

  getAllPhotos(): string[] {
    if (!this.pgHouse) return [];
    const photos: string[] = [];
    this.pgHouse.rooms?.forEach(room => {
      if (room.photos) {
        photos.push(...room.photos);
      }
    });
    return photos.length > 0 ? photos : ['assets/images/services/pg-accommodation.jpg'];
  }

  selectBed(bed: PGBed) {
    this.selectedBed = bed;
    this.showPaymentOptions = true;
  }

  makeAdvancePayment() {
    if (this.selectedBed) {
      const advanceAmount = this.selectedBed.bed_cost;
      alert(`Advance Payment: ₹${advanceAmount}\nThis will redirect to payment gateway.`);
      // TODO: Implement actual payment integration
    }
  }

  makeFullPayment() {
    if (this.selectedBed) {
      const fullAmount = this.selectedBed.bed_cost;
      alert(`Full Payment: ₹${fullAmount}\nThis will redirect to payment gateway.`);
      // TODO: Implement actual payment integration
    }
  }

  closePaymentOptions() {
    this.showPaymentOptions = false;
    this.selectedBed = null;
  }

  openRoomImagePopup(images: string[], roomName: string) {
    this.roomImages = images;
    this.selectedRoomName = roomName;
    this.selectedImageIndex = 0;
    this.showImagePopup = true;
  }

  closeImagePopup() {
    this.showImagePopup = false;
    this.roomImages = [];
    this.selectedRoomName = '';
    this.selectedImageIndex = 0;
  }

  nextImage() {
    if (this.roomImages.length > 0) {
      this.selectedImageIndex = (this.selectedImageIndex + 1) % this.roomImages.length;
    }
  }

  previousImage() {
    if (this.roomImages.length > 0) {
      this.selectedImageIndex = this.selectedImageIndex === 0 
        ? this.roomImages.length - 1 
        : this.selectedImageIndex - 1;
    }
  }

  selectImage(index: number) {
    this.selectedImageIndex = index;
  }
}
