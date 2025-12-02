const pool = require('../config/db');

// @desc    Fetch all rooms
// @route   GET /api/rooms
// @access  Public
const getRooms = async (req, res) => {
    try {
        const [rooms] = await pool.execute('SELECT * FROM rooms');
        res.json(rooms);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Fetch single room
// @route   GET /api/rooms/:id
// @access  Public
const getRoomById = async (req, res) => {
    try {
        const [rooms] = await pool.execute('SELECT * FROM rooms WHERE id = ?', [req.params.id]);

        if (rooms.length > 0) {
            res.json(rooms[0]);
        } else {
            res.status(404).json({ message: 'Room not found' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Create a room
// @route   POST /api/rooms
// @access  Private/Admin
const createRoom = async (req, res) => {
    const { name, type, description, price, capacity, amenities, images } = req.body;

    try {
        const [result] = await pool.execute(
            'INSERT INTO rooms (name, type, description, price, capacity, amenities, images) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [name, type, description, price, capacity, JSON.stringify(amenities), JSON.stringify(images)]
        );

        const [newRoom] = await pool.execute('SELECT * FROM rooms WHERE id = ?', [result.insertId]);
        res.status(201).json(newRoom[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Update a room
// @route   PUT /api/rooms/:id
// @access  Private/Admin
const updateRoom = async (req, res) => {
    const { name, type, description, price, capacity, amenities, images, isAvailable } = req.body;

    try {
        const [room] = await pool.execute('SELECT * FROM rooms WHERE id = ?', [req.params.id]);

        if (room.length === 0) {
            return res.status(404).json({ message: 'Room not found' });
        }

        await pool.execute(
            'UPDATE rooms SET name = ?, type = ?, description = ?, price = ?, capacity = ?, amenities = ?, images = ?, is_available = ? WHERE id = ?',
            [
                name || room[0].name,
                type || room[0].type,
                description || room[0].description,
                price || room[0].price,
                capacity || room[0].capacity,
                amenities ? JSON.stringify(amenities) : room[0].amenities,
                images ? JSON.stringify(images) : room[0].images,
                isAvailable !== undefined ? isAvailable : room[0].is_available,
                req.params.id
            ]
        );

        const [updatedRoom] = await pool.execute('SELECT * FROM rooms WHERE id = ?', [req.params.id]);
        res.json(updatedRoom[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Delete a room
// @route   DELETE /api/rooms/:id
// @access  Private/Admin
const deleteRoom = async (req, res) => {
    try {
        const [result] = await pool.execute('DELETE FROM rooms WHERE id = ?', [req.params.id]);

        if (result.affectedRows > 0) {
            res.json({ message: 'Room removed' });
        } else {
            res.status(404).json({ message: 'Room not found' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { getRooms, getRoomById, createRoom, updateRoom, deleteRoom };
