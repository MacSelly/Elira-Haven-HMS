const pool = require('../config/db');

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res) => {
    const { roomId, checkIn, checkOut, guests, totalPrice } = req.body;

    try {
        const [result] = await pool.execute(
            'INSERT INTO bookings (user_id, room_id, check_in, check_out, guests, total_price) VALUES (?, ?, ?, ?, ?, ?)',
            [req.user.id, roomId, checkIn, checkOut, guests, totalPrice]
        );

        const [booking] = await pool.execute('SELECT * FROM bookings WHERE id = ?', [result.insertId]);
        res.status(201).json(booking[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get logged in user bookings
// @route   GET /api/bookings/my
// @access  Private
const getMyBookings = async (req, res) => {
    try {
        const [bookings] = await pool.execute(
            `SELECT b.*, r.name as room_name, r.images as room_images 
             FROM bookings b 
             JOIN rooms r ON b.room_id = r.id 
             WHERE b.user_id = ?`,
            [req.user.id]
        );
        res.json(bookings);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get all bookings
// @route   GET /api/bookings
// @access  Private/Admin
const getBookings = async (req, res) => {
    try {
        const [bookings] = await pool.execute(
            `SELECT b.*, u.first_name, u.last_name, u.email, r.name as room_name 
             FROM bookings b 
             JOIN users u ON b.user_id = u.id 
             JOIN rooms r ON b.room_id = r.id`
        );
        res.json(bookings);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Update booking status
// @route   PUT /api/bookings/:id/status
// @access  Private/Admin
const updateBookingStatus = async (req, res) => {
    const { status } = req.body;

    try {
        const [booking] = await pool.execute('SELECT * FROM bookings WHERE id = ?', [req.params.id]);

        if (booking.length === 0) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        await pool.execute('UPDATE bookings SET status = ? WHERE id = ?', [status, req.params.id]);

        const [updatedBooking] = await pool.execute('SELECT * FROM bookings WHERE id = ?', [req.params.id]);
        res.json(updatedBooking[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { createBooking, getMyBookings, getBookings, updateBookingStatus };
