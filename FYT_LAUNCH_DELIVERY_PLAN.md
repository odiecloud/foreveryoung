# Forever Young Tours launch delivery plan

**Production operational deadline:** 31 January 2027  
**Three-month proof of concept:** 1 February through 30 April 2027  
**Africa Week launch window:** 3–4 June 2027  
**Working baseline:** 15 December 2026

January 31 and the three-month proof-of-concept period are executive requirements. Interim dates are delivery targets. Supplier access, merchant approval and operational coverage are prerequisites for the agreed first bookable product.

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
| 18 December 2026 | Confirm the launch tour, approval owners, Cloudflare deployment access and payment/supplier dependencies | Release register, decision owners and credentials provisioned through approved account controls |
| 8 January 2027 | Verify the storefront, inquiry flow, production publishing path and launch inventory | Browser smoke passes, preview saves a synthetic request, FYT Operations signs off on departures and terms |
| 15 January 2027 | Exercise booking, hosted payment and fulfillment in a test environment | Success, decline, expired price, duplicate retries and failed fulfillment have recorded outcomes |
| 22 January 2027 | Rehearse support, booking retrieval, cancellation, refund and settlement reconciliation | Demonstrated customer and operations flows with named exception owners |
| 29 January 2027 | Target production cutover | Verified preview, release approval, production smoke, and named rollback owner |
| 31 January 2027 | Fully operational deadline for the approved launch scope | Buyer can discover, book and receive a confirmed itinerary for a supported product, and FYT can service it |
| 1 February–30 April 2027 | Three calendar months of proof of concept | Monthly review of valid demand, confirmed bookings, successful fulfillment, payment and refund exceptions, customer support time, and net contribution |
| May 2027 | Stabilize proven services and rehearse Africa Week | Approved performance evidence, event readiness and open exceptions assigned |
| 3–4 June 2027 | Africa Week launch | Public demonstration backed by completed proof-of-concept results |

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

## Codex delivery and AI operations

Codex owns the technical delivery workflow in this repository: source changes, automated tests, preview, release execution, post-release verification and incident fixes when authorized access is available. FYT Operations owns inventory accuracy, supplier commitments, traveler fulfillment and support decisions. FYT Finance owns settlement, disputes and refunds. The launch scope requires an approved hosted payment provider, confirmed supplier capacity and a staffed support route.

| Agent function | Automated responsibility | Escalation |
| --- | --- | --- |
| Build and QA | Build each PR, exercise homepage/footer and booking entry points, and report failure evidence before packaging | Block a failing release and assign a technical owner |
| Release | Verify the exact Cloudflare preview, confirm environment isolation, record commit and deployment IDs, and run production smoke checks | Stop on failed validation, and use the approved incident process for restoring production |
| Site monitoring | Check public availability and critical routes and track errors and booking API health | Notify the named FYT incident owner. Synthetic submissions stay in the preview environment |
| Booking operations | Track new and aging requests and report failed or uncertain fulfillment | Escalate customer exceptions and supplier decisions to FYT Operations |
| Finance monitoring | Flag payments, orders and refunds that do not reconcile | Finance authorizes money movement and resolves disputes |

Initial automation runs in GitHub Actions. Production monitoring and operational agents require a durable execution environment, scoped service identities, an approved alert destination and named on-call coverage. This plan does not imply those agents have been deployed.

## Supplier qualification

Before implementing any third-party checkout, confirm contract and API access, inventory rights, seller and merchant responsibilities, permitted currencies and markets, who handles changes and refunds, and what happens if a payment succeeds while confirmation fails. Booking.com and Expedia document distinct price/availability and order confirmation steps. Viator access varies by partnership tier. These are benchmark references and supplier candidates.

- https://developers.booking.com/demand/docs/orders-api/order-preview-create
- https://developers.expediagroup.com/rapid/lodging/booking/about-booking-api
- https://docs.viator.com/partner-api/technical/
- https://developers.cloudflare.com/pages/configuration/preview-deployments/
