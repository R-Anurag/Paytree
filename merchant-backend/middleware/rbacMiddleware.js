export const authorize = (requiredRoles = [], requiredPermissions = []) => {
  return (req, res, next) => {
    // Assuming user information (including role and permissions) is available in req.user
    // This would typically be populated by a previous authentication middleware (e.g., verifyToken)
    if (!req.user) {
      return res.status(401).json({ message: "Authentication required." });
    }

    const userRole = req.user.role;
    const userPermissions = req.user.permissions || [];

    // Check if user has any of the required roles
    if (requiredRoles.length > 0 && !requiredRoles.includes(userRole)) {
      return res.status(403).json({ message: "Forbidden: Insufficient role." });
    }

    // Check if user has all required permissions
    if (requiredPermissions.length > 0) {
      const hasAllPermissions = requiredPermissions.every(permission =>
        userPermissions.includes(permission)
      );
      if (!hasAllPermissions) {
        return res.status(403).json({ message: "Forbidden: Insufficient permissions." });
      }
    }

    next();
  };
};
