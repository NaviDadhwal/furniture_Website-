# Canonical Request Bodies

Use these sample JSON payloads when building the Postman collection.

---

## Auth

### POST /api/v1/auth/login
```json
{
  "email": "admin@spiritualhomesolutions.com",
  "password": "AdminSecurePassword123!"
}
```

---

## Leads — Public

### POST /api/v1/leads/calculate
```json
{
  "name": "Rahul Sharma",
  "phone": "9876543210",
  "email": "rahul@example.com",
  "city": "Mumbai",
  "propertyType": "3 BHK",
  "luxuryTier": "Luxury",
  "selectedAreas": ["Kitchen", "Master Bedroom", "Living Room"],
  "preferredContactTime": "Morning (9am - 12pm)"
}
```

Valid `propertyType` values: `1 BHK | 2 BHK | 3 BHK | 4+ BHK | Villa | Commercial / Office | Custom`
Valid `luxuryTier` values: `Essentials | Luxury | Ultra Luxury`

### POST /api/v1/leads/consultation
```json
{
  "name": "Priya Mehta",
  "phone": "9123456789",
  "email": "priya@example.com",
  "city": "Pune",
  "propertyType": "2 BHK",
  "luxuryTier": "Essentials",
  "preferredDate": "2026-09-05",
  "preferredTimeSlot": "Afternoon (2pm - 5pm)",
  "notes": "Looking for modular kitchen and wardrobe solutions."
}
```

### POST /api/v1/leads/studio-visit
```json
{
  "name": "Amit Joshi",
  "phone": "9988776655",
  "email": "amit@example.com",
  "city": "Bangalore",
  "studioLocation": "Koramangala Studio",
  "preferredDate": "2026-09-10",
  "preferredTimeSlot": "Morning (10am - 1pm)",
  "notes": "Interested in wardrobe and vanity display."
}
```

---

## Leads — Admin

### PATCH /api/v1/leads/{{leadId}}
```json
{
  "status": "Contacted",
  "notes": "Called the customer, scheduled follow-up for next week."
}
```

Valid `status` values: `New | Contacted | In Consultation | Converted | Closed`

---

## Projects — Admin

### POST /api/v1/projects
```json
{
  "title": "Modern 3BHK Full Home — Banjara Hills",
  "city": "Hyderabad",
  "bhkType": "3 BHK",
  "budgetRange": "₹15L - ₹25L",
  "category": "full-home",
  "beforeImageUrl": "https://images.unsplash.com/photo-1556909114-44e3e70034e2?w=800",
  "afterImageUrl": "https://images.unsplash.com/photo-1615873968403-89e068629265?w=800",
  "galleryImages": [
    "https://images.unsplash.com/photo-1556909114-44e3e70034e2?w=400",
    "https://images.unsplash.com/photo-1615873968403-89e068629265?w=400"
  ],
  "clientName": "Ravi & Sunita Kapoor",
  "testimonialText": "The team transformed our entire home beautifully. Every corner is perfectly crafted!",
  "rating": 5,
  "featured": true
}
```

Valid `category` values: `modular-kitchen | wardrobes | space-savers | office-school | vanity-bathrooms | doors-windows-living | full-home`

### PATCH /api/v1/projects/{{projectId}}
```json
{
  "featured": true,
  "rating": 5,
  "testimonialText": "Absolutely love the new look. Best investment we made!"
}
```
