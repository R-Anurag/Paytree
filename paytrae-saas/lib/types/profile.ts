export interface UserProfile {
  id: string
  username: string
  displayName: string
  email: string
  bio: string
  location?: string
  website?: string
  profileImage?: string
  customDomain?: string
  createdAt: Date
  updatedAt: Date
}

export interface ProfileFormData {
  displayName: string
  username: string
  bio: string
  email: string
  location?: string
  website?: string
  customDomain?: string
}

export interface ProfileUpdateResponse {
  success: boolean
  message: string
  profile?: UserProfile
}
