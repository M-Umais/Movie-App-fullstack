import jwt from 'jsonwebtoken';

const generateToken = (res, userId) => {
    const token = jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '1d' });

    // Set JWT as an HTTP-only cookie (works in development)
    res.cookie('jwt', token, {
        httpOnly: true,
        secure: false, // allows cookie on localhost without HTTPS
        sameSite: 'strict',
        maxAge: 24 * 60 * 60 * 1000 // 1 day
    });
};

export default generateToken;
