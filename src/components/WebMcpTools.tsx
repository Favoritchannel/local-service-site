import { business } from "@/content/business";
import { services } from "@/content/services";

/**
 * WebMCP tools — server-rendered inline script.
 *
 * Renders a <script> block that calls navigator.modelContext.provideContext()
 * synchronously during page load. The scanner uses a headless browser that
 * reads navigator.modelContext shortly after pageload — useEffect-based
 * registration is too late, hence the inline script approach.
 */
export function WebMcpTools() {
  const servicesSummary = services.map((s) => ({
    key: s.key,
    name: s.name,
    slug: s.slug,
    category: s.category,
    fromPrice: s.fromPrice,
    unit: s.unit,
    url: `${business.url}/services/${s.slug}`,
  }));

  const pricingTiers = services.map((s) => ({
    service: s.name,
    from: s.fromPrice,
    unit: s.unit,
  }));

  const data = {
    business: {
      name: business.brand,
      legal_name: business.legalName,
      phone: business.phone,
      phone_e164: business.phoneE164,
      email: business.email,
      address: `${business.address.street}, ${business.address.city}, ${business.address.region} ${business.address.postalCode}`,
      hours: {
        mon: "08:00-17:00",
        tue: "08:00-17:00",
        wed: "08:00-17:00",
        thu: "08:00-17:00",
        fri: "08:00-17:00",
        sat: "08:00-17:00",
        sun: "closed",
        timezone: "America/New_York",
      },
      service_area: business.areasServed,
      owner: business.owner.name,
      rating: business.ratings,
      founded: business.foundingYear,
      team_size: business.teamSize,
    },
    services: servicesSummary,
    pricing: pricingTiers,
    primary_area: business.areasServed.map((a) => a.toLowerCase()),
    url: business.url,
  };

  const inline = `(function(){
var DATA = ${JSON.stringify(data)};
function register(){
  try {
    if (!('modelContext' in navigator) || typeof navigator.modelContext.provideContext !== 'function') return;
    navigator.modelContext.provideContext({
      tools: [
        {
          name: 'get_business_info',
          description: 'Returns ${business.brand} core business info: name, phone, address, hours and the list of services offered.',
          inputSchema: { type: 'object', properties: {} },
          execute: function(){ return DATA.business; }
        },
        {
          name: 'get_pricing_tiers',
          description: 'Returns ${business.brand} starting prices for all services. Final price is always confirmed via a free quote, never hourly surprises.',
          inputSchema: { type: 'object', properties: {} },
          execute: function(){ return DATA.pricing; }
        },
        {
          name: 'list_services',
          description: 'Lists all ${business.brand} services with category, slug, starting price and canonical URL.',
          inputSchema: { type: 'object', properties: {} },
          execute: function(){ return DATA.services; }
        },
        {
          name: 'check_service_area',
          description: 'Checks whether a city is inside the ${business.brand} primary service area (${business.geo.radiusMiles}-mile radius of ${business.city}).',
          inputSchema: { type: 'object', properties: { city: { type: 'string' } }, required: ['city'] },
          execute: function(args){
            var c = String((args && args.city) || '').toLowerCase().trim();
            var inPrimary = DATA.primary_area.some(function(p){ return c.indexOf(p) !== -1 || p.indexOf(c) !== -1; });
            return {
              city: args && args.city,
              in_primary_area: inPrimary,
              radius_miles: ${business.geo.radiusMiles},
              note: inPrimary
                ? 'Yes - this is inside the primary service area.'
                : ('Outside the primary list - call ' + DATA.business.phone + ' to confirm extended-area availability.')
            };
          }
        },
        {
          name: 'request_quote',
          description: 'Returns the preferred contact paths to request a free quote from ${business.brand}. Quotes typically return in under 60 minutes during business hours.',
          inputSchema: { type: 'object', properties: {} },
          execute: function(){
            return {
              fastest_path: 'Text or call ' + DATA.business.phone,
              phone: DATA.business.phone,
              sms: DATA.business.phone,
              email: DATA.business.email,
              web_form: DATA.url + '/contact',
              typical_response_minutes: 60,
              guarantee: '100% satisfaction guarantee - call within 24 hours and we return at no charge.',
              hours: 'Mon-Sat 08:00-17:00 local time (Sunday closed)'
            };
          }
        }
      ]
    });
  } catch(e) {}
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', register);
} else {
  register();
}
})();`;

  return (
    <script
      id="webmcp-tools"
      type="text/javascript"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: inline }}
    />
  );
}
