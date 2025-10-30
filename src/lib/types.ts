/**
 * Firestore Schema
 * 
 * /products/{productId}
 *   - id: string
 *   - name: string
 *   - description: string
 *   - price: number
 *   - images: array of { url: string, hint: string }
 *   - category: 'men' | 'women' | 'kids'
 *   - tags: array of strings
 *   - stock: number
 *   - sizes: array of strings
 *   - colors: array of strings
 *   - fabric: string
 *   - rating: number
 *   - createdAt: timestamp
 * 
 * /users/{userId}
 *   - email: string
 *   - displayName: string
 *   - photoURL: string
 *   - role: 'admin' | 'customer'
 * 
 * /orders/{orderId}
 *   - userId: string
 *   - items: array of CartItem
 *   - total: number
 *   - status: 'pending' | 'shipped' | 'delivered' | 'cancelled'
 *   - shippingAddress: object
 *   - createdAt: timestamp
 * 
 * /contacts/{contactId}
 *  - name: string
 *  - email: string
 *  - message: string
 *  - createdAt: timestamp
 */

export interface Review {
  id: string;
  author: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: { url: string; hint: string }[];
  category: 'men' | 'women' | 'kids' | 'featured';
  subcategory?: string;
  tags: string[];
  stock: number;
  sizes: string[];
  colors: string[];
  fabric: string;
  rating: number;
  reviews?: Review[];
}

export interface CartItem {
  id: string; // combination of productId, size, and color
  product: Product;
  quantity: number;
  size: string;
  color: string;
}
