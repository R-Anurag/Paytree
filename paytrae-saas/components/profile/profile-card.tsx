import type { UserProfile } from "@/lib/types/profile"
import { getInitials } from "@/lib/utils/profile"
import { Card } from "@/components/ui/card"
import { Mail, MapPin, LinkIcon } from "lucide-react"

interface ProfileCardProps {
  profile: UserProfile
  showEmail?: boolean
  showLocation?: boolean
  showWebsite?: boolean
}

export function ProfileCard({ profile, showEmail = true, showLocation = true, showWebsite = true }: ProfileCardProps) {
  return (
    <Card className="bg-slate-800/50 border-slate-700 p-6">
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="flex-shrink-0">
          {profile.profileImage ? (
            <img
              src={profile.profileImage || "/placeholder.svg"}
              alt={profile.displayName}
              className="w-16 h-16 rounded-full object-cover border-2 border-cyan-500/20"
            />
          ) : (
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-white font-semibold">
              {getInitials(profile.displayName)}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-white">{profile.displayName}</h3>
          <p className="text-sm text-slate-400 mb-3">@{profile.username}</p>

          {profile.bio && <p className="text-sm text-slate-300 mb-3">{profile.bio}</p>}

          <div className="space-y-2">
            {showEmail && (
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Mail className="w-4 h-4" />
                <span>{profile.email}</span>
              </div>
            )}
            {showLocation && profile.location && (
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <MapPin className="w-4 h-4" />
                <span>{profile.location}</span>
              </div>
            )}
            {showWebsite && profile.website && (
              <div className="flex items-center gap-2 text-sm">
                <LinkIcon className="w-4 h-4 text-slate-400" />
                <a
                  href={profile.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:text-cyan-300"
                >
                  {profile.website}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  )
}
