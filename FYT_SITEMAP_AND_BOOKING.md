# Forever Young Tours website

The public site serves travel customers under the Forever Young Tours name. The personal InteleTravel advisor site has its own identity and contact address.

## Public sitemap

The HTML sitemap is available at `/sitemap`. Its XML counterpart is `/sitemap.xml`.

### Start here

| Page | Path |
| --- | --- |
| Home | `/` |
| About | `/about` |
| Contact | `/contact` |
| Blog | `/blog` |
| Calendar | `/calendar` |

### Book and plan

| Page | Path |
| --- | --- |
| Book Travel | `/book-travel` |
| Adventure | `/book-travel/adventure` |
| Agro-Tours | `/book-travel/agro-tours` |
| City Breaks | `/book-travel/city-breaks` |
| Conferences | `/book-travel/conferences` |
| Cruises | `/book-travel/cruises` |
| Cultural Exchanges | `/book-travel/cultural-exchanges` |
| Expos | `/book-travel/expos` |
| Heritage Tours | `/book-travel/heritage-tours` |
| Motor Coach Tours | `/book-travel/motor-coach-tours` |
| Rail Tours | `/book-travel/rail-tours` |
| Sports Tours | `/book-travel/sports-tours` |
| Design a Tour | `/book-travel/design-a-tour` |
| Booking Help | `/booking-help` |
| Accessible Travel | `/accessible-travel` |

### Tours and travel

| Page | Path |
| --- | --- |
| All Tours | `/tours/all` |
| Signature Circuits | `/tours/signature-circuits` |
| By Country | `/tours/by-country` |
| By Category | `/tours/by-category` |
| Group Travel | `/tours/group-travel` |
| Custom Tours | `/tours/custom-tours` |
| Corporate and Event Travel | `/tours/corporate-mice` |
| Travel Services | `/tours/travel-services` |
| Travel | `/travel` |
| Create Your Own Tour | `/create-your-own-tour` |

### Destinations

| Page | Path |
| --- | --- |
| Africa | `/discover/africa` |
| Caribbean | `/discover/caribbean` |
| Europe | `/discover/europe` |
| Asia | `/discover/asia` |
| Middle East | `/discover/middle-east` |
| North America | `/discover/north-america` |
| South America | `/discover/south-america` |
| Central America | `/discover/central-america` |
| Oceania | `/discover/oceania` |

### Experiences and events

| Page | Path |
| --- | --- |
| Experiences | `/experiences` |
| Adventure | `/experiences/adventure` |
| Agro | `/experiences/agro` |
| Culture | `/experiences/culture` |
| City Breaks | `/experiences/city-breaks` |
| Conferences | `/experiences/conferences` |
| Expos | `/experiences/expos` |
| Cruises | `/experiences/cruises` |
| Rail | `/experiences/rail` |
| Motorcoach | `/experiences/motorcoach` |
| Corporate | `/experiences/corporate` |
| Custom | `/experiences/custom` |
| Events | `/events` |
| Conferences | `/events/conferences` |
| Expos | `/events/expos` |
| Festivals | `/events/festivals` |
| Trade Shows | `/events/trade-shows` |
| Cultural Events | `/events/cultural-events` |
| Sporting Events | `/events/sporting-events` |

### Traveler resources

| Page | Path |
| --- | --- |
| Resources | `/resources` |
| Travel Guides | `/resources/travel-guides` |
| Visa Requirements | `/resources/visa-requirements` |
| Health Safety | `/resources/health-safety` |
| Packing Lists | `/resources/packing-lists` |
| Frequently Asked Questions | `/resources/faqs` |
| Affiliate Toolkit | `/resources/affiliate-toolkit` |

### Policies and site information

| Page | Path |
| --- | --- |
| Privacy | `/privacy` |
| Terms | `/terms` |
| Disclaimers | `/disclaimers` |
| Sitemap | `/sitemap` |

Tour details use `/tour/:tourId` and are linked from the tour catalog. Destination subdomains run their own navigation and are discovered from the destination catalog. Sign-in, customer dashboard and administrative pages are operational routes outside the public sitemap.

## Booking workflow

1. A traveler selects a category or opens a named tour’s request form.
2. The form collects contact details, destination, optional departure date and trip length, party size, and preferences.
3. The Pages Function validates the request and stores it in the private D1 database. It returns a receipt reference after storage succeeds. Repeated submission of the same request returns the same reference.
4. FYT staff with Cloudflare access review new requests in D1 and contact the traveler with availability, a quote, inclusions and payment terms. Staff can update the request status to quoted, confirmed or closed after the respective action.
5. Supplier inventory, live pricing, payment and automated customer email are outside the current booking workflow. Travelers receive their reference on the form.

## Cloudflare Pages release

- Build from `frontend` with `npm ci` and `npm run build`. The build output is `frontend/dist`.
- Configure a D1 binding named `BOOKING_REQUESTS` in the Pages project. Apply `frontend/db/booking-requests.sql` to the bound database. Use separate databases for preview and production.
- Deploy with Pages Functions support from the `frontend` project root. A static-only asset upload omits the request API.
- Verify the landing page, all category and footer links, the HTML and XML sitemaps, and a synthetic request in preview. Verify rejection of invalid input, duplicate receipt handling and absence of public reads before collecting customer data.
- Assign FYT staff responsibility for checking new requests and sending quotes. Confirm retention and deletion practices before accepting live travel requests.
