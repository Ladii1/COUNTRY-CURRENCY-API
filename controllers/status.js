class StatusController {
    // GET /status
    static async getStatus(req, res) {
        try {
            res.json({
                message: 'Status endpoint - working!',
                total_countries: 0,
                last_refreshed_at: new Date().toISOString(),
                note: 'Database status will be implemented here.'
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = StatusController;