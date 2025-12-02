const pool = require('../config/db');

// @desc    Process MoMo Payment
// @route   POST /api/payments/momo
// @access  Private
const processMomoPayment = async (req, res) => {
    const { bookingId, phoneNumber, amount } = req.body;

    if (!bookingId || !phoneNumber || !amount) {
        return res.status(400).json({ message: 'Missing payment details' });
    }

    try {
        // 1. Verify booking exists and belongs to user
        const [booking] = await pool.execute('SELECT * FROM bookings WHERE id = ? AND user_id = ?', [bookingId, req.user.id]);

        if (booking.length === 0) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        // 2. Simulate Payment Processing (Delay)
        // In a real app, we would call the MoMo API here
        await new Promise(resolve => setTimeout(resolve, 2000));

        // 3. Update Booking Status to Confirmed
        await pool.execute('UPDATE bookings SET status = ?, payment_intent_id = ? WHERE id = ?', ['confirmed', `MOMO_${Date.now()}_${phoneNumber}`, bookingId]);

        res.json({
            success: true,
            message: 'Payment successful',
            transactionId: `MOMO_${Date.now()}`
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Payment processing failed' });
    }
};

module.exports = { processMomoPayment };
