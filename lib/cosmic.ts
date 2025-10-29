import { createBucketClient } from '@cosmicjs/sdk'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

// Helper function for error handling
function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

// Fetch all pages
export async function getPages() {
  try {
    const response = await cosmic.objects
      .find({ type: 'pages' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch pages');
  }
}

// Fetch single page by slug
export async function getPageBySlug(slug: string) {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'pages', slug })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    return response.object;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch page');
  }
}

// Fetch all clients
export async function getClients() {
  try {
    const response = await cosmic.objects
      .find({ type: 'clients' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch clients');
  }
}

// Fetch clients with portal access
export async function getClientsWithPortalAccess() {
  try {
    const response = await cosmic.objects
      .find({ 
        type: 'clients',
        'metadata.portal_access': true
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch clients with portal access');
  }
}

// Fetch client by slug
export async function getClientBySlug(slug: string) {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'clients', slug })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    return response.object;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch client');
  }
}

// Fetch client reports
export async function getClientReports(clientId?: string) {
  try {
    const query: Record<string, any> = { type: 'client-reports' };
    
    if (clientId) {
      query['metadata.client'] = clientId;
    }
    
    const response = await cosmic.objects
      .find(query)
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    // Manual sorting by report_month (newest first)
    return response.objects.sort((a: any, b: any) => {
      const dateA = new Date(a.metadata?.report_month || '').getTime();
      const dateB = new Date(b.metadata?.report_month || '').getTime();
      return dateB - dateA;
    });
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch client reports');
  }
}