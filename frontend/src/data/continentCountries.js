export const CONTINENT_COUNTRIES = {
  africa: ['Rwanda', 'Kenya', 'Tanzania', 'Ghana', 'South Africa', 'Morocco', 'Uganda', 'Nigeria', 'Egypt'],
  asia: ['Japan', 'Thailand', 'India', 'Vietnam', 'UAE', 'Indonesia'],
  oceania: ['Australia', 'New Zealand', 'Fiji', 'French Polynesia'],
  caribbean: ['Jamaica', 'Barbados', 'The Bahamas', 'Trinidad & Tobago', 'Cuba', 'St. Lucia'],
  'central-america': ['Costa Rica', 'Panama', 'Guatemala', 'Belize', 'Nicaragua', 'Honduras'],
  europe: ['France', 'Italy', 'Spain', 'Greece', 'Portugal', 'Switzerland'],
  'middle-east': ['UAE', 'Jordan', 'Oman', 'Saudi Arabia'],
  'north-america': ['United States', 'Canada', 'Mexico'],
  'south-america': ['Brazil', 'Peru', 'Argentina', 'Colombia', 'Chile'],
}

export const ALL_CONTINENT_COUNTRIES = Object.entries(CONTINENT_COUNTRIES).flatMap(([continent, countries]) =>
  countries.map(name => ({ name, continent }))
)
