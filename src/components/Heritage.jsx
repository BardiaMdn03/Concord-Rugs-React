export default function Heritage() {
  return (
    <section className="section-heritage" id="heritage">
      <div>
        <p className="section-label">Our Heritage</p>
        <h2>Centuries of craft, brought to your home</h2>
        <p>Each rug in our collection carries the memory of the hands that made it — weavers working within traditions passed down through generations in Persia and Anatolia, where the art of knotting pile into pattern predates recorded history.</p>
        <p>At Concord Rugs, we source directly from master artisans and established looms across Iran and Turkey. Every piece is authenticated, hand-inspected, and chosen for the integrity of its dyes, the density of its pile, and the vitality of its design.</p>
        <p>We've been serving Canadian homes and collectors since our founding, building relationships on honest expertise rather than showroom pressure.</p>
      </div>
      <div className="heritage-visual">
        <div className="heritage-frame">
          <svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
            <rect width="300" height="400" fill="#1A1040"/>
            <rect x="10" y="10" width="280" height="380" fill="none" stroke="#C4973A" strokeWidth="3"/>
            <rect x="18" y="18" width="264" height="364" fill="none" stroke="#7C1D2E" strokeWidth="1.5"/>
            <rect x="24" y="24" width="252" height="352" fill="none" stroke="#C4973A" strokeWidth="0.5" opacity="0.5"/>
            <ellipse cx="150" cy="200" rx="65" ry="85" fill="none" stroke="#C4973A" strokeWidth="2"/>
            <ellipse cx="150" cy="200" rx="50" ry="65" fill="#2A1040" stroke="#7C1D2E" strokeWidth="1.5"/>
            {[0,45,90,135,180,225,270,315].map(deg => (
              <ellipse key={deg} cx="150" cy="140" rx="9" ry="20" fill="#C4973A" opacity="0.7" transform={`rotate(${deg} 150 200)`}/>
            ))}
            <circle cx="150" cy="200" r="22" fill="#7C1D2E"/>
            <circle cx="150" cy="200" r="12" fill="#C4973A"/>
            <circle cx="150" cy="200" r="5" fill="#F6EDD8"/>
            <polygon points="50,80 65,60 80,80 65,100" fill="#7C1D2E" opacity="0.7"/>
            <polygon points="220,80 235,60 250,80 235,100" fill="#7C1D2E" opacity="0.7"/>
            <polygon points="50,320 65,300 80,320 65,340" fill="#7C1D2E" opacity="0.7"/>
            <polygon points="220,320 235,300 250,320 235,340" fill="#7C1D2E" opacity="0.7"/>
            <path d="M 30 60 Q 50 50 70 60 Q 90 70 110 60 Q 130 50 150 60 Q 170 70 190 60 Q 210 50 230 60 Q 250 70 270 60" fill="none" stroke="#C4973A" strokeWidth="1" opacity="0.5"/>
            <path d="M 30 340 Q 50 350 70 340 Q 90 330 110 340 Q 130 350 150 340 Q 170 330 190 340 Q 210 350 230 340 Q 250 330 270 340" fill="none" stroke="#C4973A" strokeWidth="1" opacity="0.5"/>
          </svg>
        </div>
      </div>
    </section>
  );
}
