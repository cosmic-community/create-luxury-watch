// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface CosmicMedia {
  url: string;
  imgix_url: string;
}

// Collections
export interface Collection extends CosmicObject {
  type: 'collections';
  metadata: {
    name?: string;
    description?: string;
    hero_image?: CosmicMedia;
  };
}

// Watches
export interface Watch extends CosmicObject {
  type: 'watches';
  metadata: {
    name?: string;
    reference_number?: string;
    price?: number;
    description?: string;
    movement?: string;
    case_material?: string;
    case_size?: string;
    featured_image?: CosmicMedia;
    gallery?: CosmicMedia[];
    collection?: Collection;
    in_stock?: boolean;
  };
}

// Reviews
export interface Review extends CosmicObject {
  type: 'reviews';
  metadata: {
    reviewer_name?: string;
    rating?: number;
    headline?: string;
    review?: string;
    watch?: Watch;
    verified_owner?: boolean;
  };
}

// Generic Cosmic API response shape
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}