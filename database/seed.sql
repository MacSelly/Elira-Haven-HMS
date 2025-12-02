USE elira_haven;

-- Insert Admin User (Password: admin123) - Hash needs to be generated in real app, using a placeholder for now or we can use a script to seed with hashed password
-- For this seed file, we will assume the application handles seeding or we manually insert a known hash.
-- $2b$10$YourHashedPasswordHere

INSERT INTO rooms (name, type, description, price, capacity, amenities, images, is_available) VALUES 
('Deluxe Ocean View', 'Deluxe', 'A beautiful room with a stunning view of the ocean.', 250.00, 2, '["WiFi", "TV", "Mini Bar", "Ocean View"]', '["https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80"]', TRUE),
('Executive Suite', 'Suite', 'Spacious suite with separate living area and premium amenities.', 450.00, 4, '["WiFi", "TV", "Mini Bar", "Living Area", "Jacuzzi"]', '["https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80"]', TRUE),
('Standard Double', 'Standard', 'Comfortable room for two with all basic necessities.', 150.00, 2, '["WiFi", "TV", "Coffee Maker"]', '["https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80"]', TRUE);
