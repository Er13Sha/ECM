export default {
    getUserPermissions(user) {
        if (user && user.permission) {
            return user.permission.map(el => el.name);
        }
        return [];
    }
};
