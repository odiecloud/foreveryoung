# Forever Young Tours - Backend Migration Blueprint

**Target Stack:** React + Node.js/Express + PostgreSQL/MongoDB  
**Date:** March 2026  
**Project:** Migrate from PHP MVC to RESTful Node.js API

---

## A. PROJECT OVERVIEW

### What This Backend Does

Forever Young Tours is a **travel platform** that combines:
- **Travel booking system** - Browse, schedule, and book tours globally
- **Membership & community** - Member tiers, referrals, private trips
- **Multi-role system** - Clients, Advisors, Admins with different capabilities
- **Dynamic content** - Tours, destinations, schedules, events
- **API endpoints** - Tour schedules, booking data, calendar events

### Core Features
1. **Tour Management** - Browse featured tours, filtered by destination/category
2. **Scheduling System** - Dynamic tour schedules with slot availability
3. **Booking System** - Reserve tours (currently placeholder, Phase 2)
4. **Membership** - Free Explorer → Traveler → Ambassador → Global Ambassador tiers
5. **Advisor Program** - Travel advisors with login, training, asset library
6. **Opportunity Programs** - Trade delegations, expos, investment discovery (informational)
7. **Content Pages** - Static/dynamic pages (About, Blog, Resources, Contact)

### Tech Stack (Current)
- **Language:** PHP 7.4+
- **Framework:** None (custom procedural)
- **Database:** MySQL/MariaDB
- **Frontend:** HTML/CSS/JS (Vanilla + Font Awesome)
- **Session Management:** PHP $_SESSION (native)
- **API:** JSON endpoints for calendar/tours

---

## B. FILE-BY-FILE BREAKDOWN

### Core Application Files

#### 1. **config.php** (Root)
**Purpose:** Global configuration initialization  
**Inputs:** None  
**Outputs:** Sets up constants and global variables  
**Dependencies:** None  
**Key Code:**
```php
session_start();
define('BASE_PATH', dirname(__FILE__) . '/');
define('BASE_URL', 'http://' . $_SERVER['HTTP_HOST'] . '/foreveryoung/');
```

**Migration Path:**
```javascript
// Node.js equivalent - config.js
const config = {
  BASE_URL: process.env.BASE_URL || 'http://localhost:3000',
  PORT: process.env.PORT || 3000,
  DB_HOST: process.env.DB_HOST || 'localhost',
  DB_NAME: process.env.DB_NAME || 'fytnew',
  SESSION_SECRET: process.env.SESSION_SECRET
};
module.exports = config;
```

---

#### 2. **config/database.php**
**Purpose:** Database connection setup  
**Inputs:** Environment variables  
**Outputs:** PDO connection object (`$pdo`)  
**Dependencies:** None  

**Current Logic:**
```php
$db_host = getenv('DB_HOST') ?: 'localhost';
$db_name = getenv('DB_NAME') ?: 'fytnew';
$db_user = getenv('DB_USER') ?: 'root';
$db_pass = getenv('DB_PASS') ?: '';
$pdo = new PDO("mysql:host={$db_host};dbname={$db_name}", $db_user, $db_pass);
```

**Migration Path:**
```javascript
// Node.js equivalent - db.js (using Sequelize or TypeORM)
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    dialect: 'mysql' // or 'postgres'
  }
);

module.exports = sequelize;
```

---

#### 3. **config/environment.php**
**Purpose:** Helper functions and environment constants  
**Inputs:** None  
**Outputs:** Global helper functions  
**Dependencies:** config.php  

**Current Functions:**
```php
function getImageUrl($path) { return BASE_URL . ltrim($path, '/'); }
function getCountryUrl($country_code) { return BASE_URL . '?country=' . strtoupper($country_code); }
function getRegionUrl($region_slug) { return BASE_URL . '?continent=' . urlencode($region_slug); }
```

**Migration Path:**
```javascript
// Node.js - utils/helpers.js
const getImageUrl = (path) => `${process.env.BASE_URL}${path.startsWith('/') ? '' : '/'}${path}`;
const getCountryUrl = (countryCode) => `/api/tours?country=${countryCode.toUpperCase()}`;
const getRegionUrl = (regionSlug) => `/api/tours?region=${encodeURIComponent(regionSlug)}`;

module.exports = { getImageUrl, getCountryUrl, getRegionUrl };
```

---

#### 4. **includes/header.php**
**Purpose:** Navigation bar, top bar, and page header template  
**Inputs:** `$page_title`, `$page_description`, `$active_nav`, `$base_url`  
**Outputs:** HTML header with navbar, topbar, mobile menu  
**Dependencies:** config.php  

**Key Features:**
- Rotating topbar messages (4 messages, rotates every 4 seconds)
- Navigation with active state
- Mobile hamburger menu
- Search/international selector buttons
- Login CTA button

**Migration Path:**
```javascript
// React Component - components/Header.jsx
const Header = ({ activeNav, pageTitle }) => {
  const navItems = ['Home', 'Solutions', 'Tours', 'Travel', 'Calendar', 'Shop', 'Membership'];
  
  return (
    <header className="site-header">
      {/* Topbar */}
      <TopbarRotator />
      
      {/* Navbar */}
      <Navbar items={navItems} active={activeNav} />
      
      {/* Mobile Menu */}
      <MobileMenu items={navItems} />
    </header>
  );
};
```

---

#### 5. **includes/footer.php**
**Purpose:** Footer with company info, links, and legal text  
**Inputs:** `$base_url`  
**Outputs:** HTML footer  
**Dependencies:** None  

**Key Sections:**
- Company branding and description
- Links: About, Contact, Blog, Resources
- Programs: Custom tours, Advisor application, Membership
- Legal: Privacy, Terms, Disclaimers
- Required: "ODIECLOUD²π Ecosystem" text and "Powered By ODIEBOARD"

**Migration Path:**
```javascript
// React Component - components/Footer.jsx
const Footer = () => {
  const sections = {
    company: ['About Us', 'Contact Us', 'Blog', 'Resources'],
    programs: ['Create Tour', 'Become Advisor', 'Membership', 'Opportunities'],
    legal: ['Privacy', 'Terms', 'Disclaimers']
  };
  
  return (
    <footer className="site-footer">
      <FooterSection title="Company" links={sections.company} />
      {/* ... */}
    </footer>
  );
};
```

---

### Page Files (Content Pages)

#### 6. **index.php** (Home Page)
**Purpose:** Landing page with featured tours, destinations, stats  
**Method:** GET  
**Inputs:** Optional query parameters: `?country=RW`, `?continent=Africa`  
**Outputs:** HTML with dynamic content from database  
**Dependencies:** config.php, config/database.php, includes/header.php, includes/footer.php  

**Database Queries:**
```sql
-- Featured tours
SELECT t.*, c.name as country_name, r.name as region_name
FROM tours t 
LEFT JOIN countries c ON t.country_id = c.id 
LEFT JOIN regions r ON c.region_id = r.id 
WHERE t.status = 'active' AND t.featured = 1
LIMIT 6;

-- Featured destinations
SELECT c.*, r.name as region_name, COUNT(t.id) as tour_count
FROM countries c 
JOIN regions r ON c.region_id = r.id 
LEFT JOIN tours t ON c.id = t.country_id 
WHERE c.featured = 1 AND c.status = 'active'
LIMIT 8;

-- Statistics
SELECT COUNT(*) as total_tours FROM tours WHERE status = 'active';
SELECT COUNT(*) as total_users FROM users WHERE role IN ('client', 'advisor');
SELECT COUNT(*) as total_bookings FROM bookings;
SELECT COUNT(*) as total_countries FROM countries WHERE status = 'active';

-- Scheduled tours within 120 days
SELECT DISTINCT scheduled_date FROM tour_schedules 
WHERE scheduled_date >= CURDATE() AND status = 'active' 
LIMIT 120;
```

**Key Features:**
- Hero section with gradient, headline, CTA buttons
- Tour categories (8 types)
- Featured tours carousel
- Featured destinations grid with filters
- Tour statistics boxes
- Newsletter signup
- Dynamic calendar integration

**Migration Path:**
```javascript
// Node.js Routes - routes/pages.js
router.get('/api/home', async (req, res) => {
  const [tours, destinations, stats] = await Promise.all([
    Tour.findAll({ where: { featured: true, status: 'active' }, limit: 6 }),
    Country.findAll({ where: { featured: true }, limit: 8 }),
    getHomeStats()
  ]);
  
  res.json({ tours, destinations, stats });
});

// React Component - pages/Home.jsx
const Home = () => {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    fetch('/api/home').then(r => r.json()).then(setData);
  }, []);
  
  return (
    <div>
      <Hero {...data.stats} />
      <TourCategories />
      <FeaturedTours tours={data.tours} />
      <FeaturedDestinations destinations={data.destinations} />
    </div>
  );
};
```

---

#### 7. **tours.php**
**Purpose:** Browse all tours with filtering and category display  
**Method:** GET  
**Inputs:** Optional query: `?type=Adventure Tours`  
**Outputs:** HTML with filtered tours  
**Dependencies:** config.php, database.php, header.php, footer.php  

**Database Queries:**
```sql
SELECT r.id, r.name, COUNT(DISTINCT c.id) as country_count
FROM regions r 
LEFT JOIN countries c ON r.id = c.region_id AND c.status = 'active'
LEFT JOIN tours t ON c.id = t.country_id AND t.status = 'active'
WHERE r.status = 'active' 
GROUP BY r.id 
ORDER BY r.name;
```

**Migration Path:**
```javascript
// Node.js Routes - routes/tours.js
router.get('/api/tours', async (req, res) => {
  const { type, country, region } = req.query;
  
  const query = { status: 'active' };
  if (type) query.type = type;
  if (country) query.countryId = country;
  
  const tours = await Tour.findAll({ where: query });
  res.json(tours);
});

// React Component - pages/Tours.jsx
const Tours = () => {
  const [tours, setTours] = useState([]);
  const [type, setType] = useState('');
  
  useEffect(() => {
    fetch(`/api/tours${type ? `?type=${type}` : ''}`)
      .then(r => r.json())
      .then(setTours);
  }, [type]);
  
  return (
    <div>
      <TourTypeFilter selected={type} onChange={setType} />
      <TourGrid tours={tours} />
    </div>
  );
};
```

---

#### 8. **tour.php**
**Purpose:** Individual tour detail page  
**Method:** GET  
**Inputs:** `?slug=rwanda-signature-7-days`  
**Outputs:** HTML tour detail with booking link  
**Dependencies:** data/tours.json, header.php, footer.php  

**Data Source:**
- Reads from `data/tours.json` (static JSON file with 3 tours)
- Returns 404 if tour slug not found

**JSON Structure:**
```json
{
  "slug": "rwanda-signature-7-days",
  "title": "Rwanda in 7 Days | Premium Signature Circuit",
  "country": "Rwanda",
  "type": "Adventure Tours",
  "duration_days": 7,
  "from_price_usd": 3995,
  "rating": 4.9,
  "hero_image": "/assets/img/tours/rwanda-7.jpg",
  "booking_url": "https://booking.iforeveryoungtours.com",
  "summary": "Gorilla trekking, Nyungwe, Akagera, culture, and premium logistics."
}
```

**Migration Path:**
```javascript
// MongoDB Schema - models/Tour.js
const tourDetailSchema = new Schema({
  slug: String,
  title: String,
  country: String,
  type: String,
  duration_days: Number,
  from_price_usd: Number,
  rating: Number,
  hero_image: String,
  booking_url: String,
  summary: String
});

// Express Routes - routes/tours.js
router.get('/api/tours/:slug', async (req, res) => {
  try {
    const tour = await TourDetail.findOne({ slug: req.params.slug });
    if (!tour) return res.status(404).json({ error: 'Not found' });
    res.json(tour);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// React Component - pages/TourDetail.jsx
const TourDetail = ({ slug }) => {
  const [tour, setTour] = useState(null);
  
  useEffect(() => {
    fetch(`/api/tours/${slug}`).then(r => r.json()).then(setTour);
  }, [slug]);
  
  if (!tour) return <NotFound />;
  
  return (
    <div>
      <TourHero image={tour.hero_image} />
      <TourInfo tour={tour} />
      <BookingCTA url={tour.booking_url} />
    </div>
  );
};
```

---

#### 9. **solutions.php**
**Purpose:** Showcase 6 travel solution categories  
**Inputs:** None  
**Outputs:** HTML with solution cards and links  
**Dependencies:** header.php, footer.php  

**Solutions Offered:**
1. Signature Tours & Experiences
2. Group Travel & Private Clubs
3. Corporate Travel & Executive Logistics
4. Conferences, Expos & Delegations
5. Sports Travel & Athlete Programs
6. Cultural Exchange & Education Travel

**Each card has:** Image, title, description, CTA button

**No Database Queries** - All content is hardcoded in HTML

**Migration Path:**
```javascript
// React Component - pages/Solutions.jsx
const Solutions = () => {
  const solutions = [
    {
      id: 1,
      title: "Signature Tours & Experiences",
      description: "Curated itineraries...",
      image: "/public/images/adventure tours.jpg",
      link: "/tours"
    },
    // ... 5 more
  ];
  
  return (
    <div>
      <SolutionGrid solutions={solutions} />
    </div>
  );
};
```

---

#### 10. **calendar.php**
**Purpose:** Event/tour calendar placeholder page  
**Inputs:** None  
**Outputs:** HTML placeholder with description  
**Dependencies:** header.php, footer.php  

**Current Status:** PLACEHOLDER - No calendar implementation  
**To Implement:** Integration with tour_schedules table for date visualization

**Future Migration Path:**
```javascript
// React Component - pages/Calendar.jsx with FullCalendar
import FullCalendar from '@fullcalendar/react';

const Calendar = () => {
  const [events, setEvents] = useState([]);
  
  useEffect(() => {
    // Fetch upcoming tour schedules
    fetch('/api/tours/schedules?start_date=today')
      .then(r => r.json())
      .then(schedules => {
        // Transform to FullCalendar format
        setEvents(schedules.map(s => ({
          title: s.tour_name,
          date: s.scheduled_date,
          extendedProps: { availableSlots: s.available_slots }
        })));
      });
  }, []);
  
  return <FullCalendar events={events} />;
};
```

---

#### 11. **login.php**
**Purpose:** Member/Advisor login portal (Phase 2 placeholder)  
**Inputs:** None  
**Outputs:** HTML with CTA buttons to membership/advisor pages  
**Dependencies:** header.php, footer.php  

**Current Status:** PLACEHOLDER - No authentication logic  
**To Implement:** JWT-based login with role separation

**Future Migration Path:**
```javascript
// Express Routes - routes/auth.js
router.post('/api/auth/login', async (req, res) => {
  const { email, password, role } = req.body; // role: 'client' or 'advisor'
  
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  if (user.role !== role && role !== 'admin') {
    return res.status(403).json({ error: 'Role mismatch' });
  }
  
  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
  
  res.json({ token, user: { id: user.id, email: user.email, role: user.role } });
});

// React Component - pages/Login.jsx
const Login = () => {
  const [role, setRole] = useState('client');
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  
  const handleLogin = async (e) => {
    e.preventDefault();
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...credentials, role })
    });
    
    if (response.ok) {
      const { token } = await response.json();
      localStorage.setItem('authToken', token);
      // Redirect dashboard
    }
  };
  
  return (
    <form onSubmit={handleLogin}>
      <input type="email" onChange={e => setCredentials({...credentials, email: e.target.value})} />
      <input type="password" onChange={e => setCredentials({...credentials, password: e.target.value})} />
      <select value={role} onChange={e => setRole(e.target.value)}>
        <option>Member Login</option>
        <option>Advisor Login</option>
      </select>
      <button type="submit">Login</button>
    </form>
  );
};
```

---

#### 12. **booking.php**
**Purpose:** Booking system interface (Phase 2 placeholder)  
**Inputs:** Optional `?tour_id=X`  
**Outputs:** HTML placeholder  
**Dependencies:** header.php, footer.php  

**Current Status:** PLACEHOLDER - No booking logic  
**To Implement:** Full booking flow with tour selection, date, slots, payment

**Future Migration Path:**
```javascript
// Express Routes - routes/bookings.js
router.post('/api/bookings', authenticateUser, async (req, res) => {
  const { tour_id, schedule_id, num_passengers } = req.body;
  const user_id = req.user.id;
  
  // Check availability
  const schedule = await TourSchedule.findById(schedule_id);
  const booked = await Booking.countDocuments({ schedule_id, status: { $ne: 'cancelled' } });
  
  if (booked + num_passengers > schedule.available_slots) {
    return res.status(400).json({ error: 'Not enough slots' });
  }
  
  // Create booking with 'pending' status
  const booking = await Booking.create({
    user_id,
    tour_id,
    schedule_id,
    booking_date: new Date(),
    status: 'pending',
    num_passengers
  });
  
  // Trigger payment processing or confirmation email
  sendBookingConfirmationEmail(user_id, booking);
  
  res.json({ booking_id: booking.id, status: 'pending' });
});

router.get('/api/bookings/:id', authenticateUser, async (req, res) => {
  const booking = await Booking.findById(req.params.id);
  if (booking.user_id !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
  res.json(booking);
});

// React Component - pages/Booking.jsx
const Booking = ({ tourId }) => {
  const [tour, setTour] = useState(null);
  const [schedules, setSchedules] = useState([]);
  const [selected, setSelected] = useState({ schedule_id: null, passengers: 1 });
  const [status, setStatus] = useState('');
  
  useEffect(() => {
    Promise.all([
      fetch(`/api/tours/${tourId}`).then(r => r.json()),
      fetch(`/api/tours/${tourId}/schedules`).then(r => r.json())
    ]).then(([t, s]) => {
      setTour(t);
      setSchedules(s);
    });
  }, [tourId]);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch('/api/bookings', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      },
      body: JSON.stringify({ tour_id: tourId, ...selected })
    });
    
    if (response.ok) {
      setStatus('Booking confirmed!');
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <TourSummary tour={tour} />
      <ScheduleSelector schedules={schedules} onChange={s => setSelected({...selected, schedule_id: s})} />
      <PassengerInput value={selected.passengers} onChange={p => setSelected({...selected, passengers: p})} />
      <button type="submit">Confirm Booking</button>
      {status && <p>{status}</p>}
    </form>
  );
};
```

---

#### 13. **contact.php**
**Purpose:** Contact form and contact information page  
**Method:** GET  
**Inputs:** Contact form (currently display only)  
**Outputs:** HTML with contact form, info cards, social links  
**Dependencies:** header.php, footer.php  

**Sections:**
- Hero with contact intro
- Two-column layout: Form + Contact Info
- Contact methods: Email, Phone, Address, Social
- Form fields: Name, Email, Subject, Message, Phone

**No Backend Processing** - Form submission not implemented

**Future Migration Path:**
```javascript
// Express Routes - routes/contact.js
router.post('/api/contact', async (req, res) => {
  const { name, email, subject, message, phone } = req.body;
  
  // Validate
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  // Store in database or send email
  await ContactMessage.create({
    name, email, subject, message, phone,
    created_at: new Date()
  });
  
  // Send confirmation email
  await sendEmail({
    to: email,
    subject: 'We received your message',
    template: 'contact-confirmation',
    data: { name }
  });
  
  res.json({ success: true, message: 'Message sent successfully' });
});

// React Component - pages/Contact.jsx
const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '', phone: '' });
  const [status, setStatus] = useState('');
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        setStatus('Thank you! We\'ll be in touch soon.');
        setFormData({ name: '', email: '', subject: '', message: '', phone: '' });
      }
    } catch (err) {
      setStatus('Error sending message. Please try again.');
    }
  };
  
  return (
    <div>
      <ContactHero />
      <div className="contact-grid">
        <ContactForm formData={formData} setFormData={setFormData} onSubmit={handleSubmit} status={status} />
        <ContactInfo />
      </div>
    </div>
  );
};
```

---

#### 14. **membership.php**
**Purpose:** Membership tiers, benefits, and signup  
**Inputs:** None  
**Outputs:** HTML with 4 membership tier cards  
**Dependencies:** header.php, footer.php  

**Membership Tiers:**
1. **Explorer (Free)** - Community preview, newsletter, early announcements
2. **Traveler** - Member pricing, early access, private groups, referral rewards
3. **Ambassador** - Priority support, exclusive trips, member-only briefings
4. **Global Ambassador (Invitation)** - VIP concierge, private delegations, curated introductions

**Each tier has:**
- Image
- Title + subtitle ("Best for...")
- Features list (checkmarks)
- CTA button

**No Database Storage** - Tier selection not implemented

**Future Migration Path:**
```javascript
// Express Routes - routes/membership.js
router.get('/api/membership/tiers', async (req, res) => {
  const tiers = await MembershipTier.findAll({ order: [['level', 'ASC']] });
  res.json(tiers);
});

router.post('/api/membership/upgrade', authenticateUser, async (req, res) => {
  const { tier_id } = req.body;
  const user_id = req.user.id;
  
  const membership = await Membership.update(
    { tier_id, upgraded_at: new Date() },
    { where: { user_id } }
  );
  
  // Send confirmation email
  sendEmail({ to: req.user.email, template: 'membership-upgraded' });
  
  res.json({ membership });
});

// React Component - pages/Membership.jsx
const Membership = () => {
  const [tiers, setTiers] = useState([]);
  const [selectedTier, setSelectedTier] = useState(null);
  
  useEffect(() => {
    fetch('/api/membership/tiers')
      .then(r => r.json())
      .then(setTiers);
  }, []);
  
  const handleUpgrade = async (tier_id) => {
    const response = await fetch('/api/membership/upgrade', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      },
      body: JSON.stringify({ tier_id })
    });
    
    if (response.ok) {
      setSelectedTier(tier_id);
      // Redirect to dashboard
    }
  };
  
  return (
    <div>
      <MembershipHero />
      <TierComparison tiers={tiers} onUpgrade={handleUpgrade} />
    </div>
  );
};
```

---

#### 15. **become-an-advisor.php**
**Purpose:** Advisor recruitment and program information  
**Inputs:** None  
**Outputs:** HTML with advisor benefits and application CTA  
**Dependencies:** header.php, footer.php  

**Content:**
- What advisors do (share tours, register leads, follow standards, participate in training)
- What they receive (portal access, asset library, training, support, recognition)
- Approval requirements (identity verification, compliance, onboarding)
- CTA: "Apply Now" link and "Advisor Login" link

**No Application Logic** - Links to contact form

**Future Migration Path:**
```javascript
// Express Routes - routes/advisors.js
router.post('/api/advisors/apply', async (req, res) => {
  const { name, email, phone, experience } = req.body;
  
  // Store application
  const application = await AdvisorApplication.create({
    name, email, phone, experience,
    status: 'pending_verification',
    applied_at: new Date()
  });
  
  // Send confirmation email
  await sendEmail({
    to: email,
    template: 'advisor-application-received',
    data: { name }
  });
  
  res.json({ application_id: application.id });
});

router.get('/api/advisors/:id/portal', authenticateUser, async (req, res) => {
  // Verify advisor role
  if (req.user.role !== 'advisor') return res.status(403).json({ error: 'Forbidden' });
  
  const portal = await AdvisorPortal.findOne({ user_id: req.user.id });
  res.json(portal);
});

// React Component - pages/BecomAdvisor.jsx
const BecomeAdvisor = () => {
  const [formData, setFormData] = useState({});
  
  const handleApply = async (e) => {
    e.preventDefault();
    const response = await fetch('/api/advisors/apply', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    
    // Show success message
  };
  
  return (
    <div>
      <AdvisorHero />
      <AdvisorBenefits />
      <AdvisorApplicationForm onSubmit={handleApply} />
    </div>
  );
};
```

---

#### 16. **auth/register.php**
**Purpose:** User registration (Phase 1 placeholder)  
**Inputs:** None  
**Outputs:** HTML placeholder  
**Dependencies:** header.php, footer.php  

**Current Status:** PLACEHOLDER - No registration logic

**Future Migration Path:**
```javascript
// Express Routes - routes/auth.js
router.post('/api/auth/register', async (req, res) => {
  const { email, password, firstName, lastName, role } = req.body;
  
  // Validate
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }
  
  // Check if user exists
  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ error: 'Email already registered' });
  
  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);
  
  // Create user
  const user = await User.create({
    email,
    password: hashedPassword,
    first_name: firstName,
    last_name: lastName,
    role: role || 'client',
    status: 'active'
  });
  
  // Send verification email
  const verifyToken = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '24h' });
  await sendEmail({
    to: email,
    template: 'verify-email',
    data: { verifyUrl: `${process.env.BASE_URL}/verify?token=${verifyToken}` }
  });
  
  res.status(201).json({ user_id: user.id, message: 'Registration successful. Check your email.' });
});

// React Component - pages/Register.jsx
const Register = () => {
  const [formData, setFormData] = useState({});
  const [role, setRole] = useState('client');
  
  const handleRegister = async (e) => {
    e.preventDefault();
    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...formData, role })
    });
    
    if (response.ok) {
      // Show success, ask to verify email
    }
  };
  
  return (
    <form onSubmit={handleRegister}>
      <input placeholder="Email" onChange={e => setFormData({...formData, email: e.target.value})} />
      <input placeholder="Password" type="password" onChange={e => setFormData({...formData, password: e.target.value})} />
      <input placeholder="First Name" onChange={e => setFormData({...formData, firstName: e.target.value})} />
      <input placeholder="Last Name" onChange={e => setFormData({...formData, lastName: e.target.value})} />
      <select value={role} onChange={e => setRole(e.target.value)}>
        <option value="client">Traveler</option>
        <option value="advisor">Advisor</option>
      </select>
      <button type="submit">Register</button>
    </form>
  );
};
```

---

### API Endpoints

#### 17. **admin/get_scheduled_tours.php**
**Purpose:** JSON API to fetch tours scheduled on a specific date  
**Method:** GET  
**Inputs:** `date=YYYY-MM-DD` (GET parameter)  
**Outputs:** JSON with array of tours  
**Status Code:** 200 OK, 400 Bad Request  
**Dependencies:** config.php, config/database.php  

**Query:**
```sql
SELECT 
    ts.id as schedule_id,
    t.id as tour_id,
    t.title as tour_name,
    t.price,
    t.duration_days,
    c.name as destination,
    ts.available_slots,
    COALESCE(COUNT(b.id), 0) as booked_slots
FROM tour_schedules ts
JOIN tours t ON ts.tour_id = t.id
LEFT JOIN countries c ON t.country_id = c.id
LEFT JOIN bookings b ON ts.id = b.schedule_id AND b.status != 'cancelled'
WHERE ts.scheduled_date = ? AND ts.status = 'active' AND t.status = 'active'
GROUP BY ts.id, t.id;
```

**Response Example:**
```json
{
  "tours": [
    {
      "schedule_id": 1,
      "tour_id": 5,
      "tour_name": "Rwanda in 7 Days",
      "price": "3995.00",
      "duration_days": 7,
      "destination": "Rwanda",
      "available_slots": 20,
      "booked_slots": 15
    }
  ]
}
```

**Error Response:**
```json
{
  "tours": [],
  "error": "Exception message"
}
```

**Migration Path:**
```javascript
// Express Route - routes/api/schedules.js
router.get('/api/schedules', async (req, res) => {
  const { date } = req.query;
  
  if (!date) {
    return res.status(400).json({ tours: [] });
  }
  
  try {
    const tours = await sequelize.query(`
      SELECT 
        ts.id as schedule_id,
        t.id as tour_id,
        t.title as tour_name,
        t.price,
        t.duration_days,
        c.name as destination,
        ts.available_slots,
        COALESCE(COUNT(b.id), 0) as booked_slots
      FROM tour_schedules ts
      JOIN tours t ON ts.tour_id = t.id
      LEFT JOIN countries c ON t.country_id = c.id
      LEFT JOIN bookings b ON ts.id = b.schedule_id AND b.status != 'cancelled'
      WHERE ts.scheduled_date = :date AND ts.status = 'active' AND t.status = 'active'
      GROUP BY ts.id, t.id
    `, {
      replacements: { date },
      type: QueryTypes.SELECT
    });
    
    res.json({ tours });
  } catch (error) {
    res.status(500).json({ tours: [], error: error.message });
  }
});

// React Hook
const useScheduledTours = (date) => {
  const [tours, setTours] = useState([]);
  
  useEffect(() => {
    fetch(`/api/schedules?date=${date}`)
      .then(r => r.json())
      .then(data => setTours(data.tours));
  }, [date]);
  
  return tours;
};
```

---

### Setup Files

#### 18. **setup/init-db.php** & **setup/index.php**
**Purpose:** Database initialization and table creation  
**Method:** GET/POST  
**Inputs:** None (access via http://localhost/foreveryoung/setup/)  
**Outputs:** Success message or error  
**Dependencies:** config.php  

**Tables Created:**
1. `users` - User accounts (id, email, password, role, status)
2. `regions` - Continents/geographic regions
3. `countries` - Countries linked to regions
4. `tours` - Tour offerings linked to countries
5. `tour_schedules` - Scheduled departures with slots
6. `bookings` - Tour reservations linked to users and schedules

**Migration Path:**
```javascript
// Node.js - db/migrations/001_init.js (using Knex or TypeORM)
exports.up = async (knex) => {
  // Create users table
  await knex.schema.createTable('users', (table) => {
    table.increments('id').primary();
    table.string('email').unique().notNullable();
    table.string('password').notNullable();
    table.string('first_name');
    table.string('last_name');
    table.enum('role', ['admin', 'advisor', 'client']).defaultTo('client');
    table.enum('status', ['active', 'inactive']).defaultTo('active');
    table.timestamps();
    table.index('role');
    table.index('status');
  });
  
  // Create regions table
  await knex.schema.createTable('regions', (table) => {
    table.increments('id').primary();
    table.string('name').unique().notNullable();
    table.string('slug').unique();
    table.text('description');
    table.enum('status', ['active', 'inactive']).defaultTo('active');
    table.timestamps();
    table.index('status');
  });
  
  // ... (continue for other tables)
};

exports.down = async (knex) => {
  await knex.schema.dropTableIfExists('bookings');
  await knex.schema.dropTableIfExists('tour_schedules');
  await knex.schema.dropTableIfExists('tours');
  await knex.schema.dropTableIfExists('countries');
  await knex.schema.dropTableIfExists('regions');
  await knex.schema.dropTableIfExists('users');
};
```

---

## C. ENDPOINT MAPPING

### Current Endpoints (PHP)

| HTTP Method | Path | File | Purpose | Status |
|---|---|---|---|---|
| GET | `/foreveryoung/` | index.php | Homepage with featured tours | ✅ Active |
| GET | `/foreveryoung/tours.php` | tours.php | Tours list with filters | ✅ Active |
| GET | `/foreveryoung/tour.php?slug=X` | tour.php | Tour detail page | ✅ Active |
| GET | `/foreveryoung/solutions.php` | solutions.php | Solutions showcase | ✅ Active |
| GET | `/foreveryoung/calendar.php` | calendar.php | Event calendar | 🔧 Placeholder |
| GET | `/foreveryoung/login.php` | login.php | Login portal | 🔧 Placeholder |
| GET | `/foreveryoung/booking.php` | booking.php | Booking system | 🔧 Placeholder |
| GET | `/foreveryoung/contact.php` | contact.php | Contact form | ✅ Active (form not submitted) |
| GET | `/foreveryoung/membership.php` | membership.php | Membership tiers | ✅ Active |
| GET | `/foreveryoung/become-an-advisor.php` | become-an-advisor.php | Advisor recruitment | ✅ Active |
| GET | `/foreveryoung/auth/register.php` | auth/register.php | Registration | 🔧 Placeholder |
| GET | `/foreveryoung/travel.php` | travel.php | Travel services | ✅ Active |
| GET | `/foreveryoung/opportunities.php` | opportunities.php | Opportunity programs | ✅ Active |
| GET | `/foreveryoung/create-your-own-tour.php` | create-your-own-tour.php | Custom tour form | ✅ Active (links to contact) |
| GET | `/foreveryoung/admin/get_scheduled_tours.php?date=YYYY-MM-DD` | admin/get_scheduled_tours.php | **JSON API** - Tour schedules by date | ✅ Active |

### Recommended Node.js/Express Endpoints

```javascript
// Authentication
POST   /api/auth/register           - User registration
POST   /api/auth/login              - User login
POST   /api/auth/logout             - User logout
GET    /api/auth/verify/:token      - Email verification
POST   /api/auth/refresh-token      - Refresh JWT
POST   /api/auth/forgot-password    - Password reset request

// Tours
GET    /api/tours                   - List all tours (with filters)
GET    /api/tours/:id               - Get tour details
GET    /api/tours/:id/schedules     - Get schedules for a tour
GET    /api/tours/featured          - Get featured tours
GET    /api/tours/by-country/:id    - Tours by country

// Scheduling
GET    /api/schedules?date=YYYY-MM-DD  - Tours scheduled on a date
GET    /api/schedules/:id           - Get schedule details
POST   /api/schedules               - Create schedule (Admin)
PUT    /api/schedules/:id           - Update schedule (Admin)
DELETE /api/schedules/:id           - Delete schedule (Admin)

// Bookings
POST   /api/bookings                - Create booking
GET    /api/bookings/:id            - Get booking details
GET    /api/bookings                - List user's bookings
PUT    /api/bookings/:id            - Update booking status
DELETE /api/bookings/:id            - Cancel booking

// Membership
GET    /api/membership/tiers        - Get membership tiers
POST   /api/membership/upgrade      - Upgrade membership tier
GET    /api/membership/user         - Get user's membership

// Advisors
POST   /api/advisors/apply          - Submit advisor application
GET    /api/advisors/:id/portal     - Access advisor portal
POST   /api/advisors/:id/leads      - Register leads
GET    /api/advisors/:id/assets     - Get marketing assets

// Destinations
GET    /api/destinations            - List all destinations
GET    /api/destinations/:id        - Get destination details
GET    /api/destinations/featured   - Featured destinations
GET    /api/regions                 - List regions/continents

// Contact
POST   /api/contact                 - Submit contact form
POST   /api/inquiries               - Submit inquiry

// Users (Protected)
GET    /api/users/profile           - Get user profile
PUT    /api/users/profile           - Update profile
GET    /api/users/settings          - User settings
PUT    /api/users/settings          - Update settings
```

---

## D. DATABASE LOGIC

### Current Database Schema

**Database Name:** `fytnew`  
**Engine:** MySQL/MariaDB  
**Charset:** utf8mb4

#### Table Structures

```sql
-- USERS TABLE
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    role ENUM('admin', 'advisor', 'client') DEFAULT 'client',
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_role (role),
    INDEX idx_status (status)
);

-- REGIONS TABLE (Continents)
CREATE TABLE regions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL UNIQUE,
    slug VARCHAR(100) UNIQUE,
    description TEXT,
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_status (status)
);

-- COUNTRIES TABLE
CREATE TABLE countries (
    id INT PRIMARY KEY AUTO_INCREMENT,
    region_id INT NOT NULL,
    name VARCHAR(100) NOT NULL UNIQUE,
    country_code VARCHAR(2) UNIQUE,
    slug VARCHAR(100) UNIQUE,
    image_url VARCHAR(255),
    tourism_description TEXT,
    featured TINYINT(1) DEFAULT 0,
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (region_id) REFERENCES regions(id),
    INDEX idx_region_id (region_id),
    INDEX idx_featured (featured),
    INDEX idx_status (status),
    INDEX idx_country_code (country_code)
);

-- TOURS TABLE
CREATE TABLE tours (
    id INT PRIMARY KEY AUTO_INCREMENT,
    country_id INT,
    title VARCHAR(255) NOT NULL,
    description LONGTEXT,
    image_url VARCHAR(255),
    duration_days INT,
    price DECIMAL(10, 2),
    featured TINYINT(1) DEFAULT 0,
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (country_id) REFERENCES countries(id),
    INDEX idx_country_id (country_id),
    INDEX idx_featured (featured),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at)
);

-- TOUR_SCHEDULES TABLE
CREATE TABLE tour_schedules (
    id INT PRIMARY KEY AUTO_INCREMENT,
    tour_id INT NOT NULL,
    scheduled_date DATE NOT NULL,
    available_slots INT DEFAULT 0,
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (tour_id) REFERENCES tours(id),
    INDEX idx_tour_id (tour_id),
    INDEX idx_scheduled_date (scheduled_date),
    INDEX idx_status (status)
);

-- BOOKINGS TABLE
CREATE TABLE bookings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    tour_id INT NOT NULL,
    schedule_id INT,
    booking_date DATE NOT NULL,
    status ENUM('pending', 'confirmed', 'cancelled') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (tour_id) REFERENCES tours(id),
    FOREIGN KEY (schedule_id) REFERENCES tour_schedules(id),
    INDEX idx_user_id (user_id),
    INDEX idx_tour_id (tour_id),
    INDEX idx_scheduled_date (booking_date),
    INDEX idx_status (status)
);
```

### Key Relationships

**ER Diagram:**
```
users (1) ──→ (many) bookings
tours (1) ──→ (many) bookings
tours (1) ──→ (many) tour_schedules
tour_schedules (1) ──→ (many) bookings
regions (1) ──→ (many) countries
countries (1) ──→ (many) tours
```

### Important Queries

**1. Get featured tours with country info:**
```sql
SELECT t.*, c.name AS country_name, r.name AS region_name
FROM tours t
LEFT JOIN countries c ON t.country_id = c.id
LEFT JOIN regions r ON c.region_id = r.id
WHERE t.status = 'active' AND t.featured = 1
ORDER BY t.created_at DESC
LIMIT 6;
```

**2. Get featured destinations with tour count:**
```sql
SELECT c.*, r.name AS region_name, COUNT(t.id) AS tour_count
FROM countries c
JOIN regions r ON c.region_id = r.id
LEFT JOIN tours t ON c.id = t.country_id AND t.status = 'active'
WHERE c.status = 'active' AND c.featured = 1
GROUP BY c.id
ORDER BY tour_count DESC
LIMIT 8;
```

**3. Get tours by region with statistics:**
```sql
SELECT 
    r.id, r.name,
    COUNT(DISTINCT c.id) AS country_count,
    COUNT(DISTINCT t.id) AS tour_count
FROM regions r
LEFT JOIN countries c ON r.id = c.region_id AND c.status = 'active'
LEFT JOIN tours t ON c.id = t.country_id AND t.status = 'active'
WHERE r.status = 'active'
GROUP BY r.id, r.name
ORDER BY r.name;
```

**4. Get scheduled tours for a specific date with availability:**
```sql
SELECT 
    ts.id AS schedule_id,
    t.id AS tour_id,
    t.title AS tour_name,
    t.price,
    t.duration_days,
    c.name AS destination,
    ts.available_slots,
    COALESCE(COUNT(b.id), 0) AS booked_slots,
    (ts.available_slots - COALESCE(COUNT(b.id), 0)) AS remaining_slots
FROM tour_schedules ts
JOIN tours t ON ts.tour_id = t.id
LEFT JOIN countries c ON t.country_id = c.id
LEFT JOIN bookings b ON ts.id = b.schedule_id AND b.status != 'cancelled'
WHERE ts.scheduled_date = ? AND ts.status = 'active' AND t.status = 'active'
GROUP BY ts.id
ORDER BY ts.scheduled_date;
```

**5. Get user's bookings with tour details:**
```sql
SELECT 
    b.id, b.booking_date, b.status,
    t.title AS tour_name, t.price,
    ts.scheduled_date,
    c.name AS destination
FROM bookings b
JOIN tours t ON b.tour_id = t.id
LEFT JOIN tour_schedules ts ON b.schedule_id = ts.id
LEFT JOIN countries c ON t.country_id = c.id
WHERE b.user_id = ?
ORDER BY b.created_at DESC;
```

### Migration to Node.js (Sequelize Model Example)

```javascript
// models/Tour.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('Tour', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    countryId: {
      type: DataTypes.INTEGER,
      foreignKey: true,
      references: { model: 'Countries', key: 'id' }
    },
    title: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    description: DataTypes.TEXT,
    imageUrl: DataTypes.STRING(255),
    durationDays: DataTypes.INTEGER,
    price: DataTypes.DECIMAL(10, 2),
    featured: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    status: {
      type: DataTypes.ENUM('active', 'inactive'),
      defaultValue: 'active'
    }
  }, {
    tableName: 'tours',
    indexes: [
      { fields: ['countryId'] },
      { fields: ['featured'] },
      { fields: ['status'] },
      { fields: ['createdAt'] }
    ]
  });
};

// models/TourSchedule.js
module.exports = (sequelize) => {
  return sequelize.define('TourSchedule', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    tourId: {
      type: DataTypes.INTEGER,
      foreignKey: true
    },
    scheduledDate: DataTypes.DATE,
    availableSlots: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    status: {
      type: DataTypes.ENUM('active', 'inactive'),
      defaultValue: 'active'
    }
  }, {
    tableName: 'tour_schedules'
  });
};

// models/Booking.js
module.exports = (sequelize) => {
  return sequelize.define('Booking', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    userId: DataTypes.INTEGER,
    tourId: DataTypes.INTEGER,
    scheduleId: DataTypes.INTEGER,
    bookingDate: DataTypes.DATE,
    status: {
      type: DataTypes.ENUM('pending', 'confirmed', 'cancelled'),
      defaultValue: 'pending'
    }
  }, {
    tableName: 'bookings'
  });
};

// models/index.js
const sequelize = require('../config/database');
const User = require('./User')(sequelize);
const Region = require('./Region')(sequelize);
const Country = require('./Country')(sequelize);
const Tour = require('./Tour')(sequelize);
const TourSchedule = require('./TourSchedule')(sequelize);
const Booking = require('./Booking')(sequelize);

// Define associations
Tour.belongsTo(Country, { foreignKey: 'countryId' });
Country.hasMany(Tour, { foreignKey: 'countryId' });

Country.belongsTo(Region, { foreignKey: 'regionId' });
Region.hasMany(Country, { foreignKey: 'regionId' });

TourSchedule.belongsTo(Tour, { foreignKey: 'tourId' });
Tour.hasMany(TourSchedule, { foreignKey: 'tourId' });

Booking.belongsTo(User, { foreignKey: 'userId' });
Booking.belongsTo(Tour, { foreignKey: 'tourId' });
Booking.belongsTo(TourSchedule, { foreignKey: 'scheduleId' });

User.hasMany(Booking, { foreignKey: 'userId' });
Tour.hasMany(Booking, { foreignKey: 'tourId' });

module.exports = { sequelize, User, Region, Country, Tour, TourSchedule, Booking };
```

---

## E. AUTHENTICATION SYSTEM

### Current State

**Status:** Phase 2 (Not implemented)

The current system has placeholder pages but **no authentication logic**:
- `login.php` - Shows CTA buttons to login (not functional)
- `auth/register.php` - Shows registration placeholder (not functional)
- `become-an-advisor.php` - Advisor signup links to contact form
- `membership.php` - Membership upgrade links to contact form

### Session Management (PHP)
```php
session_start(); // Called in config.php
// No actual session validation or user login logic in current code
```

### Required Authentication System (Phase 2+)

#### 1. User Registration

**Input:**
```
POST /api/auth/register
{
  "email": "user@example.com",
  "password": "SecurePass123!",
  "firstName": "John",
  "lastName": "Doe",
  "role": "client" // or "advisor"
}
```

**Validation:**
- Email must be unique
- Password minimum 8 characters
- Email format validation
- Role must be 'client' or 'advisor'

**Output:**
```json
{
  "success": true,
  "userId": 123,
  "message": "Check email for verification link"
}
```

**Database:**
```sql
INSERT INTO users (email, password, first_name, last_name, role, status)
VALUES (?, ?, ?, ?, ?, 'active');
```

#### 2. User Login

**Input:**
```
POST /api/auth/login
{
  "email": "user@example.com",
  "password": "SecurePass123!",
  "role": "client" // optional, validates user has this role
}
```

**Validation:**
- Email exists in database
- Password matches (bcrypt comparison)
- Account active (status = 'active')
- Role matches (if provided)

**Output:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 123,
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "client"
  },
  "expiresIn": 604800 // 7 days in seconds
}
```

**Token Payload:**
```json
{
  "id": 123,
  "email": "user@example.com",
  "role": "client",
  "iat": 1711353600,
  "exp": 1711958400
}
```

#### 3. Session/Token Validation

**Current PHP:** Native `$_SESSION`  
**Recommended Node.js:** JWT (JSON Web Tokens)

**JWT Benefits:**
- Stateless (no server-side session storage needed)
- Works with REST APIs and React SPAs
- Scalable across multiple servers

#### 4. Role-Based Access Control

**Three main roles:**

| Role | Access | Features |
|---|---|---|
| **client** | Browse tours, book tours, manage membership | Browse tours, view profile, manage bookings, update membership |
| **advisor** | Share tours, register leads, access portal | Advisor portal, lead registration, asset library |
| **admin** | Manage all content | Dashboard, user management, tour management, reporting |

**Middleware Implementation:**
```javascript
// middleware/auth.js
const jwt = require('jsonwebtoken');

const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

const authorize = (roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    next();
  };
};

module.exports = { authenticate, authorize };
```

**Usage:**
```javascript
// routes/tours.js
const { authenticate, authorize } = require('../middleware/auth');

// Public route
router.get('/api/tours', (req, res) => { /* ... */ });

// Protected route (any authenticated user)
router.post('/api/bookings', authenticate, (req, res) => { /* ... */ });

// Admin-only route
router.post('/api/tours', authenticate, authorize(['admin']), (req, res) => { /* ... */ });

// Advisor-only route
router.post('/api/leads', authenticate, authorize(['advisor']), (req, res) => { /* ... */ });
```

#### 5. Password Reset Flow

**Step 1: Request Reset**
```
POST /api/auth/forgot-password
{ "email": "user@example.com" }
```

**Backend Action:**
- Find user by email
- Generate reset token (JWT with 24-hour expiry)
- Send email with reset link: `https://app.com/reset?token=...`

**Step 2: Reset Password**
```
POST /api/auth/reset-password
{
  "token": "...",
  "newPassword": "SecurePass456!"
}
```

**Backend Action:**
- Verify reset token
- Hash new password
- Update password in database
- Invalidate reset token

#### 6. Logout

**Input:**
```
POST /api/auth/logout
```

**Action:**
- Clients: Delete local storage token
- Backend: Optional - Maintain token blacklist if needed

**React Implementation:**
```javascript
// hooks/useAuth.js
import { useContext, useCallback } from 'react';
import AuthContext from '../context/AuthContext';

export const useAuth = () => {
  const { user, setUser } = useContext(AuthContext);
  
  const logout = useCallback(() => {
    localStorage.removeItem('authToken');
    setUser(null);
  }, [setUser]);
  
  return { user, logout };
};

// Context/AuthContext.jsx
import { createContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      // Verify token by calling /api/auth/verify
      fetch('/api/auth/verify', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
        .then(r => r.json())
        .then(data => setUser(data.user))
        .catch(() => localStorage.removeItem('authToken'))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);
  
  return (
    <AuthContext.Provider value={{ user, setUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
```

#### 7. Email Verification

**Flow:**
1. User registers with email
2. Server sends verification email with token
3. User clicks link with token
4. Server validates token and marks email as verified
5. User can now complete profile setup

**Implementation:**
```javascript
// routes/auth.js
router.post('/api/auth/send-verification', async (req, res) => {
  const { email } = req.body;
  
  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ error: 'User not found' });
  
  const verifyToken = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '24h' }
  );
  
  const verifyUrl = `${process.env.APP_URL}/verify-email?token=${verifyToken}`;
  
  await sendEmail({
    to: email,
    subject: 'Verify your Forever Young Tours email',
    template: 'verify-email',
    data: { verifyUrl, username: user.first_name }
  });
  
  res.json({ message: 'Verification email sent' });
});

router.post('/api/auth/verify-email', async (req, res) => {
  const { token } = req.body;
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    await User.update(
      { email_verified: true },
      { where: { id: decoded.id } }
    );
    
    res.json({ success: true, message: 'Email verified successfully' });
  } catch (error) {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
});
```

---

## F. REBUILD INSTRUCTIONS (Node.js/Express)

### Step-by-Step Migration Guide

### Phase 1: Foundation (Weeks 1-2)

#### 1. Project Setup

```bash
# Create Node.js project
npm init -y
npm install express cors dotenv sequelize mysql2 bcrypt jsonwebtoken
npm install -D nodemon

# Project structure
forever-young-tours/
├── config/
│   ├── database.js
│   └── env.js
├── models/
│   ├── User.js
│   ├── Region.js
│   ├── Country.js
│   ├── Tour.js
│   ├── TourSchedule.js
│   ├── Booking.js
│   └── index.js
├── routes/
│   ├── auth.js
│   ├── tours.js
│   ├── bookings.js
│   ├── users.js
│   └── admin.js
├── middleware/
│   ├── auth.js
│   └── errorHandler.js
├── controllers/
│   ├── tourController.js
│   ├── bookingController.js
│   └── authController.js
├── utils/
│   ├── email.js
│   ├── validators.js
│   └── helpers.js
├── .env
├── app.js
└── server.js
```

#### 2. Create Express Server

**server.js:**
```javascript
const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

**app.js:**
```javascript
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { sequelize } = require('./models');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/tours', require('./routes/tours'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/users', require('./routes/users'));
app.use('/api/admin', require('./routes/admin'));

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message });
});

// Database sync
sequelize.sync({ alter: process.env.NODE_ENV === 'development' })
  .then(() => console.log('Database synced'))
  .catch(err => console.error('Database sync failed:', err));

module.exports = app;
```

#### 3. Database Configuration

**config/database.js:**
```javascript
const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME || 'fytnew',
  process.env.DB_USER || 'root',
  process.env.DB_PASS || '',
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'mysql',
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    },
    logging: process.env.NODE_ENV === 'development' ? console.log : false
  }
);

module.exports = sequelize;
```

**\.env:**
```
NODE_ENV=development
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=fytnew
JWT_SECRET=your-super-secret-key-change-in-production
APP_URL=http://localhost:3000
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

#### 4. Create Models

**models/User.js:**
```javascript
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('User', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    email: {
      type: DataTypes.STRING(255),
      unique: true,
      allowNull: false,
      validate: { isEmail: true }
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    firstName: {
      type: DataTypes.STRING(100)
    },
    lastName: {
      type: DataTypes.STRING(100)
    },
    role: {
      type: DataTypes.ENUM('admin', 'advisor', 'client'),
      defaultValue: 'client'
    },
    status: {
      type: DataTypes.ENUM('active', 'inactive'),
      defaultValue: 'active'
    },
    emailVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    }
  }, {
    tableName: 'users',
    indexes: [
      { fields: ['role'] },
      { fields: ['status'] }
    ]
  });
};
```

**models/Tour.js:**
```javascript
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('Tour', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    countryId: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    title: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    description: DataTypes.TEXT,
    imageUrl: DataTypes.STRING(255),
    type: DataTypes.STRING(100),
    durationDays: DataTypes.INTEGER,
    price: DataTypes.DECIMAL(10, 2),
    featured: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    status: {
      type: DataTypes.ENUM('active', 'inactive'),
      defaultValue: 'active'
    }
  }, {
    tableName: 'tours',
    indexes: [
      { fields: ['countryId'] },
      { fields: ['featured'] },
      { fields: ['status'] }
    ]
  });
};
```

#### 5. Authentication Routes

**routes/auth.js:**
```javascript
const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../models');

// Register
router.post('/register', async (req, res) => {
  try {
    const { email, password, firstName, lastName, role } = req.body;
    
    // Validate
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }
    
    const exists = await User.findOne({ where: { email } });
    if (exists) return res.status(409).json({ error: 'Email already registered' });
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Create user
    const user = await User.create({
      email,
      password: hashedPassword,
      firstName,
      lastName,
      role: role || 'client'
    });
    
    res.status(201).json({
      success: true,
      userId: user.id,
      message: 'Registration successful'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password, role } = req.body;
    
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });
    
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ error: 'Invalid credentials' });
    
    if (user.status !== 'active') {
      return res.status(403).json({ error: 'Account is inactive' });
    }
    
    if (role && user.role !== role) {
      return res.status(403).json({ error: 'Role mismatch' });
    }
    
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    
    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
```

### Phase 2: Core Features (Weeks 3-4)

#### 6. Tours Routes

**routes/tours.js:**
```javascript
const express = require('express');
const router = express.Router();
const { Tour, TourSchedule, Country, Region } = require('../models');
const { Op } = require('sequelize');

// Get all tours with filters
router.get('/', async (req, res) => {
  try {
    const { country, region, type, featured } = req.query;
    
    const where = { status: 'active' };
    if (featured) where.featured = true;
    if (type) where.type = type;
    
    // Build include for country filtering
    const include = [
      {
        model: Country,
        as: 'country',
        include: [{ model: Region, as: 'region' }],
        where: region ? { '$region.slug$': region } : undefined
      }
    ];
    
    if (country) {
      include[0].where = { ...(include[0].where || {}), id: country };
    }
    
    const tours = await Tour.findAll({
      where,
      include,
      limit: 50
    });
    
    res.json(tours);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get featured tours
router.get('/featured', async (req, res) => {
  try {
    const tours = await Tour.findAll({
      where: { status: 'active', featured: true },
      include: [{ model: Country, as: 'country' }],
      limit: 6,
      order: [['createdAt', 'DESC']]
    });
    
    res.json(tours);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get tour by ID
router.get('/:id', async (req, res) => {
  try {
    const tour = await Tour.findByPk(req.params.id, {
      include: [{ model: Country, as: 'country' }]
    });
    
    if (!tour) return res.status(404).json({ error: 'Tour not found' });
    res.json(tour);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get schedules for a tour
router.get('/:id/schedules', async (req, res) => {
  try {
    const { date } = req.query;
    
    const where = { tourId: req.params.id, status: 'active' };
    if (date) where.scheduledDate = date;
    
    const schedules = await TourSchedule.findAll({
      where,
      order: [['scheduledDate', 'ASC']]
    });
    
    res.json(schedules);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
```

#### 7. Bookings Routes

**routes/bookings.js:**
```javascript
const express = require('express');
const router = express.Router();
const { Booking, Tour, TourSchedule } = require('../models');
const { authenticate } = require('../middleware/auth');

// Create booking
router.post('/', authenticate, async (req, res) => {
  try {
    const { tourId, scheduleId, numPassengers } = req.body;
    const userId = req.user.id;
    
    // Validate
    if (!tourId || !scheduleId) {
      return res.status(400).json({ error: 'Tour and schedule required' });
    }
    
    // Check availability
    const schedule = await TourSchedule.findByPk(scheduleId);
    if (!schedule) return res.status(404).json({ error: 'Schedule not found' });
    
    const booked = await Booking.count({
      where: {
        scheduleId,
        status: { [Op.ne]: 'cancelled' }
      }
    });
    
    if (booked + numPassengers > schedule.availableSlots) {
      return res.status(400).json({ error: 'Not enough slots available' });
    }
    
    // Create booking
    const booking = await Booking.create({
      userId,
      tourId,
      scheduleId,
      bookingDate: new Date(),
      status: 'pending',
      numPassengers
    });
    
    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user's bookings
router.get('/', authenticate, async (req, res) => {
  try {
    const bookings = await Booking.findAll({
      where: { userId: req.user.id },
      include: [
        { model: Tour, as: 'tour' },
        { model: TourSchedule, as: 'schedule' }
      ],
      order: [['createdAt', 'DESC']]
    });
    
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get booking by ID
router.get('/:id', authenticate, async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);
    
    if (!booking) return res.status(404).json({ error: 'Booking not found' });
    if (booking.userId !== req.user.id) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    
    res.json(booking);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Cancel booking
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);
    
    if (!booking) return res.status(404).json({ error: 'Booking not found' });
    if (booking.userId !== req.user.id) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    
    booking.status = 'cancelled';
    await booking.save();
    
    res.json({ success: true, message: 'Booking cancelled' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

const { Op } = require('sequelize');
```

### Phase 3: Admin & Advanced Features (Weeks 5-6)

#### 8. Admin Routes

**routes/admin.js:**
```javascript
const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const { Tour, TourSchedule, Country, User } = require('../models');

// Create tour (Admin only)
router.post('/tours', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const { title, description, countryId, price, durationDays, featured } = req.body;
    
    const tour = await Tour.create({
      title,
      description,
      countryId,
      price,
      durationDays,
      featured: featured || false,
      status: 'active'
    });
    
    res.status(201).json(tour);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update tour (Admin only)
router.put('/tours/:id', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const tour = await Tour.findByPk(req.params.id);
    if (!tour) return res.status(404).json({ error: 'Tour not found' });
    
    Object.assign(tour, req.body);
    await tour.save();
    
    res.json(tour);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create schedule (Admin only)
router.post('/schedules', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const { tourId, scheduledDate, availableSlots } = req.body;
    
    const schedule = await TourSchedule.create({
      tourId,
      scheduledDate,
      availableSlots,
      status: 'active'
    });
    
    res.status(201).json(schedule);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get booking statistics (Admin only)
router.get('/statistics', authenticate, authorize(['admin']), async (req, res) => {
  try {
    const stats = {
      totalUsers: await User.count(),
      totalTours: await Tour.count({ where: { status: 'active' } }),
      totalBookings: await Booking.count(),
      activeTourSchedules: await TourSchedule.count({ where: { status: 'active' } })
    };
    
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
```

#### 9. Middleware for Auth

**middleware/auth.js:**
```javascript
const jwt = require('jsonwebtoken');

const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};

const authorize = (roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    next();
  };
};

module.exports = { authenticate, authorize };
```

### Phase 4: React Frontend Integration (Weeks 7-8)

#### 10. React Setup & API Integration

**Frontend Structure:**
```
frontend/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── Navigation.jsx
│   │   └── TourCard.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Tours.jsx
│   │   ├── TourDetail.jsx
│   │   ├── Booking.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── Dashboard.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── hooks/
│   │   ├── useAuth.js
│   │   └── useFetch.js
│   ├── utils/
│   │   └── api.js
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── vite.config.js
```

**utils/api.js:**
```javascript
const API_URL = process.env.VITE_API_URL || 'http://localhost:3000/api';

const api = {
  // Auth
  auth: {
    register: (data) => fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(r => r.json()),
    
    login: (data) => fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(r => r.json()),
    
    logout: () => {
      localStorage.removeItem('authToken');
    }
  },
  
  // Tours
  tours: {
    getAll: (filters) => {
      const params = new URLSearchParams(filters);
      return fetch(`${API_URL}/tours?${params}`).then(r => r.json());
    },
    
    getById: (id) => fetch(`${API_URL}/tours/${id}`).then(r => r.json()),
    
    getSchedules: (tourId) => fetch(`${API_URL}/tours/${tourId}/schedules`)
      .then(r => r.json())
  },
  
  // Bookings
  bookings: {
    create: (data, token) => fetch(`${API_URL}/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data)
    }).then(r => r.json()),
    
    getAll: (token) => fetch(`${API_URL}/bookings`, {
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(r => r.json()),
    
    cancel: (id, token) => fetch(`${API_URL}/bookings/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(r => r.json())
  }
};

export default api;
```

**pages/Home.jsx:**
```javascript
import { useState, useEffect } from 'react';
import api from '../utils/api';
import TourCard from '../components/TourCard';

export default function Home() {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    api.tours.getAll({ featured: true })
      .then(setTours)
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);
  
  if (loading) return <div>Loading...</div>;
  
  return (
    <div>
      <section className="hero">
        <h1>Explore the World. Unlock Opportunity. Stay Forever Young.</h1>
        <p>Curated global travel experiences combined with access to business, trade, and investment opportunities.</p>
      </section>
      
      <section className="featured-tours">
        <h2>Featured Tours</h2>
        <div className="tour-grid">
          {tours.map(tour => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      </section>
    </div>
  );
}
```

---

## G. QUICK REFERENCE - CODE SNIPPETS

### Node.js List Tours Query (Equivalent to PHP)

**PHP (Current):**
```php
$stmt = $pdo->prepare("SELECT t.*, c.name as country_name, r.name as region_name
                       FROM tours t 
                       LEFT JOIN countries c ON t.country_id = c.id 
                       LEFT JOIN regions r ON c.region_id = r.id 
                       WHERE t.status = 'active' AND t.featured = 1 
                       LIMIT 6");
$stmt->execute();
$tours = $stmt->fetchAll();
```

**Node.js (Equivalent):**
```javascript
const tours = await sequelize.query(`
  SELECT t.*, c.name as country_name, r.name as region_name
  FROM tours t 
  LEFT JOIN countries c ON t.country_id = c.id 
  LEFT JOIN regions r ON c.region_id = r.id 
  WHERE t.status = 'active' AND t.featured = 1 
  LIMIT 6
`, { type: QueryTypes.SELECT });

// OR using Sequelize ORM (better):
const tours = await Tour.findAll({
  where: { status: 'active', featured: true },
  include: [
    {
      model: Country,
      as: 'country',
      include: [{ model: Region, as: 'region' }]
    }
  ],
  limit: 6,
  order: [['createdAt', 'DESC']]
});
```

### Password Hashing

**PHP:**
```php
// Registering
$hashedPassword = password_hash($password, PASSWORD_BCRYPT);
$pdo->prepare("INSERT INTO users (email, password) VALUES (?, ?)")
    ->execute([$email, $hashedPassword]);

// Logging in
$user = $pdo->prepare("SELECT password FROM users WHERE email = ?")
           ->fetch();
if (password_verify($password, $user['password'])) {
  // Password is correct
}
```

**Node.js:**
```javascript
// Registering
const hashedPassword = await bcrypt.hash(password, 10);
await User.create({ email, password: hashedPassword });

// Logging in
const user = await User.findOne({ where: { email } });
const valid = await bcrypt.compare(password, user.password);
if (valid) {
  // Password is correct
}
```

### Session Management

**PHP (Current):**
```php
session_start();
$_SESSION['user_id'] = $user['id'];
$_SESSION['user_role'] = $user['role'];

// Check session
if (!isset($_SESSION['user_id'])) {
  header('Location: /login.php');
}
```

**Node.js (JWT Recommended):**
```javascript
// Create token
const token = jwt.sign(
  { id: user.id, role: user.role },
  process.env.JWT_SECRET,
  { expiresIn: '7d' }
);

// Client stores in localStorage
localStorage.setItem('authToken', token);

// Check auth in middleware
const token = req.headers.authorization?.split(' ')[1];
const decoded = jwt.verify(token, process.env.JWT_SECRET);
```

---

## Summary

This migration blueprint provides a complete roadmap to transform the Forever Young Tours backend from PHP to Node.js/Express. The system is currently in **Phase 1** with most features being placeholders or static pages. 

**Key Points:**
- ✅ Database schema is defined and ready for Node.js ORM
- ✅ API endpoints are simple REST calls (easily comparable)
- 🔧 Authentication is Phase 2 - start with JWT implementation
- 🔧 Booking system is Phase 2 - core logic needs implementation
- 📦 All data models are prepared for Sequelize/TypeORM migration

**Recommended Path:**
1. **Week 1-2:** Database + Express server + Auth
2. **Week 3-4:** Tours + Bookings APIs
3. **Week 5-6:** Admin panel + Schedules
4. **Week 7-8:** React frontend integration

This document serves as your complete reference for rebuilding the entire backend without losing any functionality.
