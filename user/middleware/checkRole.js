
const checkRole = (...allowedRoles) => {
    return (req, res, next) => {

        // Check whether user is authenticated
        if (!req.user) {
            return res.status(401).json({
                message: "Please login first"
            });
        }

        // Check user role
        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                message: "You are not allowed to access this page"
            });
        }

        next();
    };
};

export default checkRole;
