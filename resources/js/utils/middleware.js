import RedirectIfAuthenticated from './redirectIfAuthenticated.js'
import UserHasPermissions from './UserHasPermissions'

export default function middleware(router) {
    // RedirectIfAuthenticated(router)
    UserHasPermissions(router)
}
