<?php
require_once 'config.php';
$page_title = "Explore Our Tours | Forever Young Tours";
$page_description = "Discover curated travel experiences across continents. Adventure tours, cultural exchanges, cruises, city breaks, and premium group journeys.";
$active_nav = "tours";
require __DIR__ . "/includes/header.php";
require_once 'config/database.php';
require_once 'config/environment.php';

$continents = [];
try {
    $stmt = $pdo->prepare("SELECT r.id, r.name, COUNT(DISTINCT c.id) as country_count, COUNT(t.id) as tour_count 
                          FROM regions r 
                          LEFT JOIN countries c ON r.id = c.region_id AND c.status = 'active'
                          LEFT JOIN tours t ON c.id = t.country_id AND t.status = 'active'
                          WHERE r.status = 'active' 
                          GROUP BY r.id, r.name 
                          ORDER BY r.name");
    $stmt->execute();
    $continents = $stmt->fetchAll();
} catch (Throwable $e) {
    $continents = [];
}

$featured_tours = [];
try {
    $stmt = $pdo->prepare("SELECT t.*, c.name as country_name, r.name as region_name 
                          FROM tours t 
                          LEFT JOIN countries c ON t.country_id = c.id 
                          LEFT JOIN regions r ON c.region_id = r.id 
                          WHERE t.status = 'active' AND t.featured = 1 
                          ORDER BY t.created_at DESC 
                          LIMIT 6");
    $stmt->execute();
    $featured_tours = $stmt->fetchAll();
} catch (Throwable $e) {
    $featured_tours = [];
}
?>

<style>
.tours-hero {
    background: linear-gradient(135deg, rgba(14, 165, 233, 0.9), rgba(6, 182, 212, 0.85)), url('public/images/adventure tours 1.jpg');
    background-size: cover;
    background-position: center;
    padding: 100px 24px;
    text-align: center;
    color: var(--white);
    margin-bottom: 60px;
}

.tours-hero h1 {
    font-size: 3.5rem;
    font-weight: 900;
    margin-bottom: 20px;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

.tours-hero p {
    font-size: 1.3rem;
    max-width: 800px;
    margin: 0 auto 40px;
    line-height: 1.8;
    text-shadow: 0 1px 5px rgba(0, 0, 0, 0.2);
}

.tour-types-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
    margin-top: 40px;
}

.tour-type-card {
    background: linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240, 249, 255, 0.9) 100%);
    padding: 32px 24px;
    border-radius: 16px;
    text-align: center;
    border: 2px solid rgba(14, 165, 233, 0.15);
    box-shadow: 0 4px 16px rgba(14, 165, 233, 0.1);
    transition: all 0.3s ease;
}

.tour-type-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 32px rgba(14, 165, 233, 0.2);
    border-color: rgba(14, 165, 233, 0.3);
}

.tour-type-icon {
    font-size: 3rem;
    margin-bottom: 16px;
    color: var(--primary-blue);
}

.tour-type-card h4 {
    font-size: 1.1rem;
    color: var(--text-primary);
    margin-bottom: 8px;
    font-weight: 700;
}

.tour-type-card p {
    font-size: 0.9rem;
    color: var(--text-secondary);
    line-height: 1.6;
}

@media (max-width: 1024px) {
    .tour-types-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 768px) {
    .tours-hero h1 {
        font-size: 2rem;
    }
    
    .tours-hero p {
        font-size: 1rem;
    }
    
    .tour-types-grid {
        grid-template-columns: 1fr;
    }
}
</style>

<div class="tours-hero">
    <h1>Discover Your Next Adventure</h1>
    <p>Explore curated travel experiences across continents. From cultural exchanges to adventure tours, cruises to city breaks—find your perfect journey.</p>
    <div class="btn-row" style="justify-content:center;">
        <a href="#destinations" class="btn primary"><i class="fas fa-globe-africa"></i> Browse Destinations</a>
        <a href="<?= $base_url ?>create-your-own-tour.php" class="btn secondary"><i class="fas fa-plus-circle"></i> Create Custom Tour</a>
    </div>
</div>

<section class="container section" id="destinations">
    <div class="section-head">
        <h2>Explore by Continent</h2>
        <p>Choose your destination and discover unforgettable experiences across the globe.</p>
    </div>

    <div class="grid cards-3">
        <?php if (!empty($continents)): ?>
            <?php 
            $continent_images = [
                'Africa' => 'public/images/adventure tours.jpg',
                'Asia' => 'public/images/Cultural Exchanges.jpg',
                'Europe' => 'public/images/City Break.jpg',
                'North America' => 'public/images/Motorcoach Tours.jpg',
                'South America' => 'public/images/Rail Tours.jpg',
                'Caribbean' => 'public/images/Cruises.jpg',
                'Oceania' => 'public/images/adventure tours 1.jpg'
            ];
            ?>
            <?php foreach ($continents as $continent): ?>
                <a href="<?= $base_url ?>?continent=<?= urlencode(strtolower(str_replace(' ', '-', $continent['name']))) ?>" class="card" style="text-decoration: none;">
                    <div style="width: 100%; height: 200px; background: var(--hero-gradient); border-radius: 12px; overflow: hidden; margin-bottom: 16px;">
                        <img src="<?= $base_url ?><?= $continent_images[$continent['name']] ?? 'public/images/adventure tours.jpg' ?>" alt="<?= htmlspecialchars($continent['name']) ?>" style="width: 100%; height: 100%; object-fit: cover;">
                    </div>
                    <h3 style="color: var(--primary-blue); margin-bottom: 12px;"><?= htmlspecialchars($continent['name']) ?></h3>
                    <p style="margin-bottom: 16px;">Explore diverse cultures and landscapes</p>
                    <div style="display: flex; gap: 24px; justify-content: center;">
                        <div style="text-align: center;">
                            <strong style="font-size: 1.5rem; color: var(--primary-blue); display: block;"><?= (int)$continent['country_count'] ?></strong>
                            <span style="font-size: 0.85rem; color: var(--text-light);">Countries</span>
                        </div>
                        <div style="text-align: center;">
                            <strong style="font-size: 1.5rem; color: var(--primary-blue); display: block;"><?= (int)$continent['tour_count'] ?></strong>
                            <span style="font-size: 0.85rem; color: var(--text-light);">Tours</span>
                        </div>
                    </div>
                </a>
            <?php endforeach; ?>
        <?php else: ?>
            <div class="card">
                <h3>Destinations Coming Soon</h3>
                <p>We're adding new destinations. Check back soon!</p>
            </div>
        <?php endif; ?>
    </div>
</section>

<section class="container section">
    <div class="section-head">
        <h2>Tour Types & Experiences</h2>
        <p>Choose the travel style that matches your interests and preferences.</p>
    </div>

    <div class="tour-types-grid">
        <div class="tour-type-card">
            <div class="tour-type-icon"><i class="fas fa-mountain"></i></div>
            <h4>Adventure Tours</h4>
            <p>Trekking, safari, and bold outdoor experiences</p>
        </div>
        <div class="tour-type-card">
            <div class="tour-type-icon"><i class="fas fa-theater-masks"></i></div>
            <h4>Cultural Tours</h4>
            <p>Heritage sites, local traditions, and authentic experiences</p>
        </div>
        <div class="tour-type-card">
            <div class="tour-type-icon"><i class="fas fa-ship"></i></div>
            <h4>Cruises</h4>
            <p>Luxury ocean voyages and curated port experiences</p>
        </div>
        <div class="tour-type-card">
            <div class="tour-type-icon"><i class="fas fa-city"></i></div>
            <h4>City Breaks</h4>
            <p>Urban exploration, dining, and nightlife</p>
        </div>
        <div class="tour-type-card">
            <div class="tour-type-icon"><i class="fas fa-seedling"></i></div>
            <h4>Agro Tours</h4>
            <p>Farm visits, sustainability, and local production</p>
        </div>
        <div class="tour-type-card">
            <div class="tour-type-icon"><i class="fas fa-bus"></i></div>
            <h4>Motorcoach Tours</h4>
            <p>Comfortable group journeys with scenic routes</p>
        </div>
        <div class="tour-type-card">
            <div class="tour-type-icon"><i class="fas fa-train"></i></div>
            <h4>Rail Tours</h4>
            <p>Elegant train travel through stunning landscapes</p>
        </div>
        <div class="tour-type-card">
            <div class="tour-type-icon"><i class="fas fa-briefcase"></i></div>
            <h4>Conferences</h4>
            <p>Business travel, networking, and professional events</p>
        </div>
    </div>
</section>

<?php if (!empty($featured_tours)): ?>
<section class="container section">
    <div class="section-head">
        <h2>Featured Tours</h2>
        <p>Handpicked experiences from our most popular destinations.</p>
    </div>

    <div class="grid cards-3">
        <?php foreach ($featured_tours as $tour): ?>
            <article class="tour-card">
                <div class="tour-img">
                    <?php $tour_image = !empty($tour['image_url']) ? $tour['image_url'] : $base_url . 'public/images/adventure tours.jpg'; ?>
                    <img src="<?= htmlspecialchars($tour_image) ?>" alt="<?= htmlspecialchars($tour['title']) ?>">
                </div>
                <div class="tour-body">
                    <h3><?= htmlspecialchars($tour['title']) ?></h3>
                    <p class="muted"><i class="fas fa-map-marker-alt"></i> <?= htmlspecialchars($tour['country_name'] ?? 'Destination') ?> • <?= htmlspecialchars($tour['region_name'] ?? '') ?></p>
                    <p><?= htmlspecialchars(mb_strimwidth(strip_tags($tour['description'] ?? ''), 0, 120, '...')) ?></p>
                    <div style="text-align: center; margin-top: 16px;">
                        <a href="<?= $base_url ?>booking.php?tour_id=<?= urlencode($tour['id']) ?>" class="btn primary">Book This Tour</a>
                    </div>
                </div>
            </article>
        <?php endforeach; ?>
    </div>
</section>
<?php endif; ?>

<section class="container">
    <div class="card highlight" style="text-align: center; padding: 3rem 2rem;">
        <h2 style="margin-bottom: 1rem;">Why Travel With Forever Young Tours?</h2>
        <p style="font-size: 1.1rem; margin-bottom: 2rem; max-width: 800px; margin-left: auto; margin-right: auto;">We curate premium travel experiences with attention to comfort, quality, and meaningful connections. Our expert advisors design journeys that go beyond typical tourism—creating memories that last forever.</p>
        <div class="btn-row" style="justify-content: center;">
            <a href="<?= $base_url ?>membership.php" class="btn primary"><i class="fas fa-crown"></i> Join Our Community</a>
            <a href="<?= $base_url ?>about.php" class="btn secondary"><i class="fas fa-info-circle"></i> Learn More</a>
        </div>
    </div>
</section>

<section class="container section">
    <div class="section-head">
        <h2>Ready to Start Your Journey?</h2>
        <p>Browse our destinations, create a custom tour, or speak with a travel advisor.</p>
    </div>
    <div class="btn-row" style="justify-content: center;">
        <a href="<?= $base_url ?>create-your-own-tour.php" class="btn primary"><i class="fas fa-route"></i> Create Custom Tour</a>
        <a href="<?= $base_url ?>contact.php" class="btn secondary"><i class="fas fa-headset"></i> Contact an Advisor</a>
        <a href="<?= $base_url ?>membership.php" class="btn secondary"><i class="fas fa-star"></i> Membership Benefits</a>
    </div>
</section>

<?php require __DIR__ . "/includes/footer.php"; ?>
