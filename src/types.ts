export interface ProductSpec {
  [key: string]: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  unit: string;
  rating: number;
  reviewsCount: number;
  origin: string;
  features: string[];
  specs: ProductSpec;
  image: string;
  pairingSuggestions: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  iconName: string; // Use Lucide icons
}

export interface CartItem {
  product: Product;
  quantity: number;
  purchaseType: 'retail' | 'wholesale';
  customPackaging?: string;
}

export interface InquiryForm {
  name: string;
  email: string;
  companyName?: string;
  phone: string;
  message: string;
  urgency: 'routine' | 'urgent' | 'immediate';
}
