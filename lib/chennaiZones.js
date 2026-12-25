/*
 * The Chennai localities grouped by part of the city, for the pillar pages'
 * area directory. Display grouping only: URLs, sitemap and the published list
 * still come from CHENNAI_LOCALITIES in lib/data.js.
 *
 * Anything published but missing here is still rendered, under "More areas",
 * so adding a locality can never silently drop its link.
 */
const CHENNAI_ZONES = [
    { name: 'Ambattur and West', localities: ['Ayanambakkam', 'Kil Ayanambakkam', 'Mel Ayanambakkam', 'Ambattur', 'Padi', 'Mogappair', 'Avadi', 'Vanagaram', 'Maduravoyal', 'Poonamallee'] },
    { name: 'Porur and nearby', localities: ['Porur', 'Valasaravakkam', 'Virugambakkam', 'Saligramam', 'Ramapuram', 'Manapakkam', 'Mugalivakkam', 'Gerugambakkam', 'Kattupakkam', 'Mangadu', 'Kundrathur'] },
    { name: 'Central Chennai', localities: ['Anna Nagar', 'Shenoy Nagar', 'Aminjikarai', 'Arumbakkam', 'Koyambedu', 'Vadapalani', 'Kodambakkam', 'Ashok Nagar', 'West Mambalam', 'T Nagar', 'Nungambakkam', 'Chetpet', 'Choolai', 'Purasaiwakkam', 'Alwarpet', 'Mylapore', 'Mandaveli', 'RA Puram'] },
    { name: 'Guindy and South', localities: ['Guindy', 'Ekkatuthangal', 'Saidapet', 'Alandur', 'Nanganallur', 'Palavanthangal', 'Velachery', 'Madipakkam', 'Keelkattalai', 'Kovilambakkam', 'Nanmangalam', 'Medavakkam'] },
    { name: 'Tambaram and GST Road', localities: ['Tambaram', 'Chrompet', 'Pallavaram', 'Pammal', 'Anakaputhur', 'Thiruneermalai', 'Thirumudivakkam', 'Kadaperi', 'Selaiyur', 'Sembakkam', 'Gowrivakkam', 'Mudichur', 'Peerkankaranai', 'Perungalathur', 'Vandalur', 'Urapakkam', 'Guduvanchery'] },
    { name: 'OMR and ECR', localities: ['OMR', 'Tidel Park', 'Perungudi', 'Thoraipakkam', 'Karapakkam', 'Sholinganallur', 'Navalur', 'Siruseri', 'Kelambakkam', 'Adyar', 'Thiruvanmiyur', 'Kottivakkam', 'Palavakkam', 'Neelankarai', 'Injambakkam', 'Akkarai'] },
    { name: 'North Chennai', localities: ['Perambur', 'Kolathur', 'Vyasarpadi', 'Madhavaram', 'Puzhal', 'Red Hills', 'Manali', 'Tondiarpet', 'Royapuram', 'Sowcarpet', 'Parrys', 'Thiruvottiyur', 'Ennore'] },
]

export function groupByZone(areas) {
    const left = new Set(areas)
    const zones = CHENNAI_ZONES
        .map((zone) => ({ ...zone, localities: zone.localities.filter((l) => left.delete(l)) }))
        .filter((zone) => zone.localities.length)
    return left.size ? [...zones, { name: 'More areas', localities: [...left] }] : zones
}
