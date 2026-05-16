export const allowTo = (...roles) => {
    return (req, res, next) => {
        // normalize both sides to lowercase for comparison
        const userRole = req.user?.role?.toLowerCase();
        const allowedRoles = roles.map(r => r.toLowerCase());

        if (!allowedRoles.includes(userRole)) {
            return res.status(403).json({
                message: "Forbidden: You do not have permission to perform this action"
            });
        }

        next();
    };
};