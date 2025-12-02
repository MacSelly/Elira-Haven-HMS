const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');
require('dotenv').config();

const roomsData = [
    {
        name: 'Royal Penthouse Suite',
        type: 'Penthouse',
        description: 'The ultimate luxury experience. Spanning the entire top floor, this suite offers 360-degree views, a private pool, personal butler service, and a grand piano.',
        price: 1200.00,
        capacity: 6,
        amenities: ["Private Pool", "Butler Service", "Grand Piano", "360 Views", "Jacuzzi", "Full Kitchen", "Cinema Room", "WiFi"],
        images: ["https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80"]
    },
    {
        name: 'Oceanfront Villa',
        type: 'Villa',
        description: 'Steps away from the beach, this private villa features a secluded garden, outdoor shower, and direct access to the ocean.',
        price: 850.00,
        capacity: 4,
        amenities: ["Ocean View", "Private Garden", "Outdoor Shower", "King Bed", "WiFi", "Mini Bar", "Room Service"],
        images: ["https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=800&q=80"]
    },
    {
        name: 'Garden Executive Room',
        type: 'Executive',
        description: 'A serene retreat overlooking our lush botanical gardens. Perfect for business travelers needing a quiet workspace.',
        price: 350.00,
        capacity: 2,
        amenities: ["Garden View", "Work Desk", "High-Speed WiFi", "Coffee Machine", "Smart TV", "Rain Shower"],
        images: ["https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=800&q=80"]
    },
    {
        name: 'Family Connecting Suite',
        type: 'Suite',
        description: 'Two connecting rooms designed for families. Includes a kids\' play area and child-safe amenities.',
        price: 550.00,
        capacity: 5,
        amenities: ["Connecting Rooms", "Kids Play Area", "2 Bathrooms", "WiFi", "TV", "Mini Fridge"],
        images: ["https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80"]
    },
    {
        name: 'Couples Honeymoon Suite',
        type: 'Suite',
        description: 'Romantic suite with a heart-shaped tub, rose petal service on arrival, and a private balcony for sunset dinners.',
        price: 600.00,
        capacity: 2,
        amenities: ["Jacuzzi", "Private Balcony", "Champagne Service", "King Bed", "Ocean View", "WiFi"],
        images: ["https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80"]
    },
    {
        name: 'Standard Twin Room',
        type: 'Standard',
        description: 'Cozy and functional room with two twin beds, ideal for friends traveling together.',
        price: 180.00,
        capacity: 2,
        amenities: ["2 Twin Beds", "WiFi", "TV", "Desk", "Shower"],
        images: ["https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=800&q=80"]
    },
    {
        name: 'Deluxe King Room',
        type: 'Deluxe',
        description: 'Spacious room with a king-sized bed and a modern seating area. Includes complimentary breakfast.',
        price: 280.00,
        capacity: 2,
        amenities: ["King Bed", "Breakfast Included", "Seating Area", "WiFi", "TV", "Mini Bar"],
        images: ["https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80"]
    },
    {
        name: 'Skyline Studio',
        type: 'Studio',
        description: 'Modern studio apartment style room with a kitchenette and views of the city skyline.',
        price: 320.00,
        capacity: 2,
        amenities: ["City View", "Kitchenette", "WiFi", "Smart TV", "Washer/Dryer"],
        images: ["https://images.unsplash.com/photo-1505693416388-b0346efee539?auto=format&fit=crop&w=800&q=80"]
    }
];

async function seedData() {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: process.env.DB_NAME || 'elira_haven'
        });

        console.log('Connected to database.');

        // 1. Seed Admin User
        const adminEmail = 'admin@elirahaven.com';
        const [users] = await connection.execute('SELECT * FROM users WHERE email = ?', [adminEmail]);

        if (users.length === 0) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash('admin123', salt);

            await connection.execute(
                'INSERT INTO users (first_name, last_name, email, password, phone, role) VALUES (?, ?, ?, ?, ?, ?)',
                ['Admin', 'User', adminEmail, hashedPassword, '0000000000', 'admin']
            );
            console.log('Admin user created: admin@elirahaven.com / admin123');
        } else {
            console.log('Admin user already exists.');
        }

        // 2. Seed Rooms
        console.log('Seeding rooms...');
        for (const room of roomsData) {
            // Check if room with same name exists to avoid duplicates
            const [existing] = await connection.execute('SELECT id FROM rooms WHERE name = ?', [room.name]);

            if (existing.length === 0) {
                await connection.execute(
                    'INSERT INTO rooms (name, type, description, price, capacity, amenities, images, is_available) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
                    [
                        room.name,
                        room.type,
                        room.description,
                        room.price,
                        room.capacity,
                        JSON.stringify(room.amenities),
                        JSON.stringify(room.images),
                        true
                    ]
                );
                console.log(`Added room: ${room.name}`);
            } else {
                console.log(`Skipped existing room: ${room.name}`);
            }
        }

        console.log('Data seeding completed successfully.');
        await connection.end();

    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
}

seedData();
