function errorHandler(err, req, res, next) {
    console.error('Error:', err);

    // Database validation errors
    if (err.code === 'ER_NO_REFERENCED_ROW' || err.code === 'ER_DUP_ENTRY') {
        return res.status(400).json({
            error: 'Validation failed',
            details: err.message
        });
    }

    // Database connection errors
    if (err.code === 'ECONNREFUSED' || err.code === 'ER_ACCESS_DENIED_ERROR') {
        return res.status(500).json({
            error: 'Database connection failed',
            details: 'Please check your database configuration'
        });
    }

    // Default error
    res.status(500).json({
        error: 'Internal server error',
        details: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
}

module.exports = errorHandler;