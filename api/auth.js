module.exports = async (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    if (req.method === 'POST') {
        const { username, password, token } = req.body;
        // Simple auth logic
        if (username === 'admin' && password === 'admin123' && token === 'VishalRavan') {
            res.status(200).json({ success: true, token: 'demo-token', batches: ['all'] });
        } else {
            res.status(401).json({ success: false, message: 'Invalid credentials' });
        }
    }
};