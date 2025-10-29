// Type definitions for Cosmic CMS objects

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

// Page object type
export interface Page extends CosmicObject {
  type: 'pages';
  metadata: {
    page_title?: string;
    hero_headline?: string;
    hero_description?: string;
    content?: string;
    featured_image?: {
      url: string;
      imgix_url: string;
    };
    seo_title?: string;
    seo_description?: string;
  };
}

// Client object type
export interface Client extends CosmicObject {
  type: 'clients';
  metadata: {
    client_name?: string;
    company_name?: string;
    email?: string;
    phone?: string;
    active_services?: string[];
    portal_access?: boolean;
    client_logo?: {
      url: string;
      imgix_url: string;
    };
    notes?: string;
  };
}

// Service type literals
export type ServiceType = 'cm' | 'web' | 'pos';
export type ReportStatus = 'draft' | 'review' | 'delivered';

// Client Report object type
export interface ClientReport extends CosmicObject {
  type: 'client-reports';
  metadata: {
    report_title?: string;
    client?: Client;
    service_type?: ServiceType;
    report_month?: string;
    report_pdf?: {
      url: string;
      imgix_url: string;
    };
    summary?: string;
    status?: ReportStatus;
    attachments?: Array<{
      url: string;
      imgix_url: string;
    }>;
  };
}

// API response types
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
}

// Service info type
export interface ServiceInfo {
  id: ServiceType;
  name: string;
  icon: string;
  description: string;
  features: string[];
}