# Forever Young Tours launch delivery plan

**Proposed public launch readiness date:** 30 April 2027  
**Proposed controlled pilot:** 15 March through 16 April 2027  
**Africa Week launch window:** 3–4 June 2027  
**Working baseline:** 15 December 2026

These dates are planning targets. FYT leadership should confirm supplier readiness, operational capacity and acceptance ownership before treating them as commitments.

## Verified baseline

The redesigned Cloudflare preview rendered the Book Travel footer and accepted an Adventure booking request, returning reference `6708518e-bd81-4952-b3c3-9e22477c0071`. A request receipt does not confirm a reservation. The homepage branding correction subsequently passed GitHub build run 49532593056. The public site was restored to Cloudflare deployment `165f6b1d` after the previous production attempt. Reconfirm the active release in Cloudflare before the next promotion.

- Review PR: https://github.com/odiecloud/foreveryoung/pull/7
- Working preview: https://fyt-booking-verified.forveryoungtours.pages.dev/
- Latest verified build at baseline: https://github.com/odiecloud/foreveryoung/actions/runs/49532593056

## Launch product and benchmark families

Launch with FYT-controlled tours and group travel. Use Rwanda in 7 Days as the first candidate for a complete bookable journey, subject to confirmed dates, capacity, price, permits and terms. Preserve all twelve Book Travel categories as discovery and inquiry entrances. Only products with verified offers and functioning fulfillment receive a reservation or checkout action.

| Benchmark family | What FYT should borrow | Launch treatment |
| --- | --- | --- |
| Booking.com, Expedia, Trip.com, Agoda, Hotels.com and the other general OTAs | Search by destination, date and party size, show total price and cancellation terms, allow customers to retrieve and manage reservations | Match the workflow for FYT-managed tours. Add a stays integration after supply and servicing are approved |
| Viator, GetYourGuide, Tripadvisor, Klook, TourRadar, Bókun and other experience platforms | Itinerary, date availability, inclusions, exclusions, pickup, accessibility, traveler requirements, vouchers and cancellation | Highest priority for tours and experiences. Evaluate one partner only after FYT proves its own flow |
| Google Flights, Skyscanner, KAYAK and other flight search tools | Readable comparisons, baggage and fare rules, clear handoff to the seller | Future partner or clearly labeled referral. Do not promise live fares or ticketing at launch |
| Airbnb, Vrbo, Hostelworld, hotel brands and lodging metasearch | Room and occupancy details, amenities, maps, final price and booking terms | Partner-dependent. No duplicate lodging marketplace scope in the launch release |
| Trainline, Rome2Rio, redBus, cruises, car rental and ground mobility | Clear transport legs, pickup and handoff, provider, booking terms | Include FYT-managed transfers within tours. Add specialist transport products by partner availability |
| Direct airline websites | Supplier-confirmed ticket status, disruption handling, fare changes and servicing | Defer independent airline ticketing |
| Wanderlog, Mindtrip, Maps, Perk and corporate travel tools | A usable itinerary, trip management and group support | Include a basic confirmed itinerary and group inquiry. Defer AI and full travel management |

Benchmark task completion, pricing clarity, fulfillment and support. Use the Nextcloud references for navigation hierarchy, spacing and readable footer groups. Use distinct FYT branding and public travel content. Keep the personal InteleTravel advisor site, its branding and booking links separate from FYT. Any internal ODIEBOARD attribution belongs in internal operations unless leadership separately approves its placement on the public brand.

## Delivery and release schedule

| Target | Deliverable | Evidence |
| --- | --- | --- |
| 18 December 2026 | Assign decision owners, inventory all routes and integrations, record live/preview state, supplier dependencies and known defects | One approved register with owner, due date, severity and proof per item |
| 15 January 2027 | Release the tested travel-only navigation and inquiry baseline, independently of payment scope | Same release candidate verified in preview, home and footer render, sitemap works, synthetic request stored against an isolated database, production smoke check and documented rollback |
| 12 February 2027 | Publish launch inventory with verified prices, departures, capacity, inclusions, eligibility and cancellation terms | FYT Operations approves product data and can close a departure or mark it sold out |
| 12 March 2027 | Complete reservation, payment and servicing for one FYT-operated tour | Payment sandbox success and failure, pending/confirmed status, supplier or operations confirmation, voucher, cancellation, refund and reconciliation |
| 15 March–16 April 2027 | Run a controlled pilot with FYT Operations and representative travelers | Every pilot request traces through a receipt or exception to an owner and outcome |
| 30 April 2027 | Production acceptance for the verified launch scope | Signed technical, operational, finance and business release decision. No unresolved blocking defects |
| May 2027 | Stabilization, staff rehearsal, and launch readiness review | Support duties assigned, incident rehearsal, reconciliation and refund checks, verified website links and communications |

## Booking acceptance

| Scenario | Required observable result |
| --- | --- |
| Search and offer | Destination, dates and party size produce eligible results or a useful empty state. An offer shows currency, taxes, fees, capacity and cancellation terms before checkout |
| Availability changes | Server rechecks price and capacity before charging. Expired quotes and sold-out departures produce a clear recovery path |
| Submit and retry | Repeat submits, timeouts and repeated provider events cannot create duplicate charges or confirmed reservations |
| Payment and booking outcomes | Hosted checkout or an approved provider handles payment details. A failed charge, failed fulfillment and uncertain provider response lead to explicit recoverable states |
| Confirm and service | Only confirmed fulfillment produces a confirmed itinerary or voucher. The traveler can retrieve a booking securely and reach support |
| Cancel and refund | Authorized cancellations show applicable terms. Refund status and settlement can be reconciled against payment and fulfillment references |
| Operations | Staff can review their queue, maintain inventory, resolve exceptions and audit state changes without public access to traveler data |
| Mobile and accessibility | Keyboard and mobile users can complete search, booking and support tasks. Failure states explain what happened and how to continue |

Keep public status wording explicit: **Request Trip**, **Check Availability**, and **Booking Confirmed** describe different states. A quote or receipt alone never changes the reservation status.

## Proposed owners and weekly evidence

- **Olive Uwanyirigira, FYT Operations:** Own inventory accuracy, fulfillment, support, business acceptance and pilot cases.
- **Jean Aime Barihuje, Engineering:** Own release pipeline, checkout and booking implementation, defects, environment separation, monitoring and rollback.
- **Mylon Oderson Wason, Executive sponsor:** Approve launch scope, supplier and merchant arrangements, and the production go/no-go decision.
- **Finance owner to be named:** Confirm settlement, refund handling, reconciliation and exception treatment.

Each Friday, demonstrate a customer journey from the actual preview, then show the backing booking or payment evidence with synthetic data. Report owner, due date, pass/fail, the evidence link, and the current blocker. Escalate blocking defects the day they are found. A completed ticket requires a working demonstration or reproducible test and acceptance by the responsible owner. Keep the release candidate commit, build result, preview deployment, test evidence, and active production deployment in the same release record.

## Supplier qualification

Before implementing any third-party checkout, confirm contract and API access, inventory rights, seller and merchant responsibilities, permitted currencies and markets, who handles changes and refunds, and what happens if a payment succeeds while confirmation fails. Booking.com and Expedia document distinct price/availability and order confirmation steps. Viator access varies by partnership tier. These are benchmark references and supplier candidates.

- https://developers.booking.com/demand/docs/orders-api/order-preview-create
- https://developers.expediagroup.com/rapid/lodging/booking/about-booking-api
- https://docs.viator.com/partner-api/technical/
- https://developers.cloudflare.com/pages/configuration/preview-deployments/
