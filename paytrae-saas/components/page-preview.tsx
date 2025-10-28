interface Link {
  id: string
  title: string
  url: string
  visible: boolean
}

interface PageSettings {
  title: string
  bio: string
  backgroundColor: string
  textColor: string
  buttonStyle: "rounded" | "square" | "pill"
  buttonColor: string
  fontFamily: "sans" | "serif" | "mono"
}

const fontFamilyMap = {
  sans: "system-ui, -apple-system, sans-serif",
  serif: "Georgia, serif",
  mono: "Courier New, monospace",
}

const borderRadiusMap = {
  rounded: "8px",
  square: "0px",
  pill: "9999px",
}

export default function PagePreview({ settings, links }: { settings: PageSettings; links: Link[] }) {
  return (
    <div
      style={{
        backgroundColor: settings.backgroundColor,
        color: settings.textColor,
        fontFamily: fontFamilyMap[settings.fontFamily],
        height: "100%",
      }}
      className="flex flex-col items-center justify-center p-6 text-center"
    >
      {/* Avatar Placeholder */}
      <div style={{ backgroundColor: settings.buttonColor }} className="w-20 h-20 rounded-full mb-4 opacity-80" />

      {/* Title */}
      <h1 className="text-2xl font-bold mb-2">{settings.title}</h1>

      {/* Bio */}
      <p className="text-sm opacity-80 mb-8 max-w-xs">{settings.bio}</p>

      {/* Links */}
      <div className="w-full space-y-3 max-w-xs">
        {links.map((link) => (
          <a
            key={link.id}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              backgroundColor: settings.buttonColor,
              borderRadius: borderRadiusMap[settings.buttonStyle],
              color: settings.backgroundColor === "#ffffff" ? "#000000" : "#ffffff",
            }}
            className="block py-3 px-4 font-medium text-sm transition-opacity hover:opacity-80"
          >
            {link.title}
          </a>
        ))}
      </div>

      {/* Footer */}
      <p className="text-xs opacity-50 mt-8">Powered by paytrae</p>
    </div>
  )
}
