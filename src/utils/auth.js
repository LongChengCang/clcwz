const ADMIN_KEY = 'personal_site_admin'
const ADMIN_PASSWORD = 'admin123'

export function login(password) {
  if (password === ADMIN_PASSWORD) {
    sessionStorage.setItem(ADMIN_KEY, 'true')
    return true
  }
  return false
}

export function logout() {
  sessionStorage.removeItem(ADMIN_KEY)
}

export function isLoggedIn() {
  return sessionStorage.getItem(ADMIN_KEY) === 'true'
}

export function requireAuth(to) {
  if (!isLoggedIn()) {
    return { pathname: '/admin', state: { from: to } }
  }
  return null
}
