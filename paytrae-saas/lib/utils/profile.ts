export function getProfileUrl(username: string, customDomain?: string): string {
  if (customDomain) {
    return `https://${customDomain}`
  }
  return `https://paytrae.com/links/${username}`
}

export function validateUsername(username: string): { valid: boolean; error?: string } {
  if (!username || username.length < 3) {
    return { valid: false, error: "Username must be at least 3 characters" }
  }
  if (username.length > 30) {
    return { valid: false, error: "Username must be less than 30 characters" }
  }
  if (!/^[a-zA-Z0-9_-]+$/.test(username)) {
    return { valid: false, error: "Username can only contain letters, numbers, underscores, and hyphens" }
  }
  return { valid: true }
}

export function validateEmail(email: string): { valid: boolean; error?: string } {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return { valid: false, error: "Please enter a valid email address" }
  }
  return { valid: true }
}

export function validateWebsite(website: string): { valid: boolean; error?: string } {
  if (!website) return { valid: true }
  try {
    new URL(website)
    return { valid: true }
  } catch {
    return { valid: false, error: "Please enter a valid URL" }
  }
}

export function getInitials(displayName: string): string {
  return displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

export function formatProfileDate(date: Date): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}
