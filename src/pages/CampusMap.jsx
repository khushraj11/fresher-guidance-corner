import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import TopBar from '../components/TopBar'

// Comprehensive Directory of LPU key locations with coordinates & details
const LPU_LOCATIONS = [
  {
    id: 'gate-1',
    name: 'Main Gate 1 (NH-1 / GT Road)',
    category: 'Gates & Entry',
    coords: { lat: 31.2555, lng: 75.7052 },
    desc: 'Main highway entry gate, auto/bus drop-off, security check, visitor pass counter.',
    tips: 'Best entry for Blocks 30-38, UniMall, and Central Library.'
  },
  {
    id: 'gate-2',
    name: 'Gate 2 (Law Gate)',
    category: 'Gates & Entry',
    coords: { lat: 31.2582, lng: 75.7011 },
    desc: 'Bustling student market hub right outside: food joints, stationery, PG accommodations.',
    tips: 'Walking exit for students heading to popular off-campus food spots.'
  },
  {
    id: 'block-34',
    name: 'Block 34 (School of Computer Science & Engg)',
    category: 'Academic Blocks',
    coords: { lat: 31.2536, lng: 75.7038 },
    desc: 'Core CSE/IT departments, advanced computing laboratories, server rooms.',
    tips: 'Very busy around 9 AM and 4 PM. High-speed labs on 3rd & 4th floors.'
  },
  {
    id: 'block-32',
    name: 'Block 32 & 33 (Engineering & Polytechnic)',
    category: 'Academic Blocks',
    coords: { lat: 31.2541, lng: 75.7045 },
    desc: 'Mechanical, Civil, and Electronics labs, robotics arena, and lecture halls.',
    tips: 'Has indoor workshop sheds on the ground level.'
  },
  {
    id: 'block-38',
    name: 'Block 38 (Mittal School of Business)',
    category: 'Academic Blocks',
    coords: { lat: 31.2520, lng: 75.7032 },
    desc: 'Business school, MBA & BBA lecture theatres, executive seminar halls, finance lab.',
    tips: 'Features a large open central atrium and dedicated cafeteria.'
  },
  {
    id: 'unimall',
    name: 'UniMall (Shopping, Food & Services)',
    category: 'Student Life & Food',
    coords: { lat: 31.2547, lng: 75.7062 },
    desc: 'Multi-level student complex with Dominos, Subway, grocery stores, clothing, books & barber.',
    tips: 'Ground floor has ATMs and courier services. Top floor has student food court.'
  },
  {
    id: 'central-library',
    name: 'Central Library (Block 36)',
    category: 'Study & Library',
    coords: { lat: 31.2530, lng: 75.7042 },
    desc: '4-storey air-conditioned library with 1.5M+ books, quiet study zones, e-resource kiosks.',
    tips: 'Open until late during mid-term and end-term exams. Carry student ID card.'
  },
  {
    id: 'shanti-devi-mittal',
    name: 'Shanti Devi Mittal Auditorium',
    category: 'Events & Culture',
    coords: { lat: 31.2562, lng: 75.7048 },
    desc: 'Grand auditorium hosting university convocations, celebrity events, and One World fest.',
    tips: 'Main entrance facing the central boulevard.'
  },
  {
    id: 'unihospital',
    name: 'UniHospital & Medical Centre',
    category: 'Emergency & Health',
    coords: { lat: 31.2570, lng: 75.7075 },
    desc: '24x7 residential emergency hospital, resident doctors, pharmacy, and ambulance service.',
    tips: 'Emergency line available 24/7. First aid & basic medicine free with student ID.'
  },
  {
    id: 'bh-boys-hostels',
    name: 'BH Hostels (BH-1 to BH-8)',
    category: 'Hostels',
    coords: { lat: 31.2510, lng: 75.7080 },
    desc: 'Boys residential complexes with mess facilities, laundry service, tuck shops, gyms.',
    tips: 'Biometric curfew timings are strictly enforced at entrance gates.'
  },
  {
    id: 'gh-girls-hostels',
    name: 'GH Hostels (GH-1 to GH-6)',
    category: 'Hostels',
    coords: { lat: 31.2575, lng: 75.7025 },
    desc: 'Dedicated girls residential sector with internal gardens, badminton courts, secure access.',
    tips: 'Dedicated evening convenience store inside the complex.'
  },
  {
    id: 'indoor-stadium',
    name: 'Baldev Raj Mittal Indoor Sports Stadium',
    category: 'Sports & Fitness',
    coords: { lat: 31.2525, lng: 75.7070 },
    desc: 'Olympic-sized swimming pool, badminton courts, basketball courts, shooting range.',
    tips: 'Sports membership or university ID registration required for court bookings.'
  }
]

export default function CampusMap() {
  const navigate = useNavigate()
  const [mapType, setMapType] = useState('aerial') // 'aerial' (satellite) or 'standard'
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedLoc, setSelectedLoc] = useState(LPU_LOCATIONS[0])
  const [searchQuery, setSearchQuery] = useState('')

  const categories = ['All', ...new Set(LPU_LOCATIONS.map(l => l.category))]

  const filteredLocations = LPU_LOCATIONS.filter(loc => {
    const matchCat = selectedCategory === 'All' || loc.category === selectedCategory
    const matchQuery = loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       loc.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       loc.category.toLowerCase().includes(searchQuery.toLowerCase())
    return matchCat && matchQuery
  })

  // Dynamic Google Map embed URL based on current selected location coordinates & view mode
  const embedMapUrl = `https://maps.google.com/maps?q=${selectedLoc.coords.lat},${selectedLoc.coords.lng}&t=${mapType === 'aerial' ? 'k' : 'm'}&z=17&ie=UTF8&iwloc=&output=embed`

  return (
    <div className="app-shell">
      <TopBar showBack title="LPU Campus Map & Navigation" />
      <main className="page page-wide">
        {/* Navigation header banner */}
        <div className="card mb-2" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', color: 'white', border: 'none' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div>
              <h1 style={{ fontSize: '1.3rem', fontWeight: 700, margin: 0, color: '#5eead4' }}>
                🗺️ LPU Interactive Campus Map
              </h1>
              <p style={{ margin: '0.25rem 0 0', color: '#94a3b8', fontSize: '0.88rem' }}>
                Explore 600+ acres with live Satellite / Aerial imagery, pinpoint academic blocks, hostels & services.
              </p>
            </div>
            {/* View Mode Switcher */}
            <div style={{ display: 'flex', background: 'rgba(255,255,255,0.1)', padding: '3px', borderRadius: '8px' }}>
              <button
                className={`btn btn-sm ${mapType === 'aerial' ? 'btn-primary' : ''}`}
                style={{
                  background: mapType === 'aerial' ? 'var(--teal)' : 'transparent',
                  color: 'white',
                  border: 'none',
                  fontSize: '0.8rem',
                  padding: '0.35rem 0.8rem'
                }}
                onClick={() => setMapType('aerial')}
              >
                🛰️ Aerial / Satellite
              </button>
              <button
                className={`btn btn-sm ${mapType === 'standard' ? 'btn-primary' : ''}`}
                style={{
                  background: mapType === 'standard' ? 'var(--teal)' : 'transparent',
                  color: 'white',
                  border: 'none',
                  fontSize: '0.8rem',
                  padding: '0.35rem 0.8rem'
                }}
                onClick={() => setMapType('standard')}
              >
                🗺️ Standard Map
              </button>
            </div>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="card mb-2" style={{ padding: '0.75rem 1rem' }}>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ flex: '1 1 240px', position: 'relative' }}>
              <input
                type="text"
                placeholder="Search Block, Hostel, UniMall, Library..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                style={{ margin: 0, paddingLeft: '2rem' }}
              />
              <span style={{ position: 'absolute', left: '0.65rem', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }}>
                🔍
              </span>
            </div>
            {/* Category pills */}
            <div style={{ display: 'flex', gap: '0.4rem', overflowX: 'auto', paddingBottom: '2px', maxWidth: '100%' }}>
              {categories.map(cat => (
                <button
                  key={cat}
                  className={`btn btn-sm ${selectedCategory === cat ? 'btn-navy' : 'btn-secondary'}`}
                  style={{ whiteSpace: 'nowrap', fontSize: '0.78rem', padding: '0.35rem 0.7rem' }}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Map & Directory Split View */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1rem', alignItems: 'start' }}>
          
          {/* Left Column: Embed Map Viewer */}
          <div className="card" style={{ padding: '0.5rem', overflow: 'hidden' }}>
            <div style={{ position: 'relative', width: '100%', height: '420px', borderRadius: '8px', overflow: 'hidden', background: '#0f172a' }}>
              <iframe
                title="LPU Campus Map"
                src={embedMapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
              />
              {/* Overlay Chip */}
              <div style={{
                position: 'absolute',
                bottom: 12,
                left: 12,
                background: 'rgba(15, 23, 42, 0.88)',
                color: 'white',
                padding: '0.5rem 0.85rem',
                borderRadius: '8px',
                backdropFilter: 'blur(4px)',
                fontSize: '0.8rem',
                border: '1px solid rgba(255,255,255,0.15)',
                maxWidth: '90%'
              }}>
                <div style={{ fontWeight: 600, color: '#5eead4' }}>📍 {selectedLoc.name}</div>
                <div style={{ color: '#cbd5e1', fontSize: '0.75rem' }}>Coords: {selectedLoc.coords.lat}, {selectedLoc.coords.lng}</div>
              </div>
            </div>

            {/* Selected Location Card */}
            <div style={{ padding: '0.75rem', marginTop: '0.5rem', background: 'var(--surface2)', borderRadius: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                <h3 style={{ margin: 0, fontSize: '1rem', color: 'var(--navy)' }}>
                  {selectedLoc.name}
                </h3>
                <span className="badge badge-blue">{selectedLoc.category}</span>
              </div>
              <p style={{ margin: '0.4rem 0', fontSize: '0.88rem', color: 'var(--text)' }}>
                {selectedLoc.desc}
              </p>
              <div style={{ background: '#e0f2fe', padding: '0.4rem 0.6rem', borderRadius: '6px', fontSize: '0.8rem', color: '#0369a1', marginTop: '0.4rem' }}>
                💡 <strong>Fresher Tip:</strong> {selectedLoc.tips}
              </div>
              <div style={{ marginTop: '0.75rem', display: 'flex', gap: '0.5rem' }}>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${selectedLoc.coords.lat},${selectedLoc.coords.lng}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary btn-sm"
                  style={{ textDecoration: 'none' }}
                >
                  🧭 Get Walking Directions
                </a>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => navigate('/ask')}
                >
                  ❓ Ask About This Place
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Campus Landmarks List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', maxHeight: '560px', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Key Landmarks ({filteredLocations.length})
              </h2>
              <span style={{ fontSize: '0.78rem', color: 'var(--teal)', fontWeight: 600 }}>Click to pin on map</span>
            </div>

            {filteredLocations.map(loc => {
              const isSelected = selectedLoc.id === loc.id
              return (
                <div
                  key={loc.id}
                  className="card"
                  onClick={() => setSelectedLoc(loc)}
                  style={{
                    cursor: 'pointer',
                    padding: '0.75rem 0.9rem',
                    border: isSelected ? '2px solid var(--teal)' : '1px solid var(--border)',
                    background: isSelected ? '#f0fdf4' : 'var(--surface)',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <div style={{ fontWeight: 600, fontSize: '0.92rem', color: isSelected ? 'var(--teal-dark)' : 'var(--navy)' }}>
                      📍 {loc.name}
                    </div>
                    <span className="badge badge-grey" style={{ fontSize: '0.7rem' }}>{loc.category}</span>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    {loc.desc.slice(0, 85)}...
                  </div>
                </div>
              )
            })}

            {filteredLocations.length === 0 && (
              <div className="empty-state">
                <div className="empty-icon">🔍</div>
                <p>No campus location matched your search.</p>
                <button className="btn btn-secondary btn-sm mt-1" onClick={() => { setSearchQuery(''); setSelectedCategory('All') }}>
                  Reset Filters
                </button>
              </div>
            )}
          </div>

        </div>

        {/* Back and Ask CTA */}
        <hr className="divider" />
        <div className="gap-sm" style={{ justifyContent: 'center' }}>
          <Link to="/study" className="btn btn-primary btn-sm">📚 Open Study Hub & PYQ Practice</Link>
          <Link to="/home" className="btn btn-secondary btn-sm">← Back to Guidance</Link>
        </div>
      </main>
    </div>
  )
}
