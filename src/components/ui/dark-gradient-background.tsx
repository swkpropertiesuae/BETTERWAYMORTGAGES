import type React from "react"

interface GradientBackgroundProps {
  children?: React.ReactNode
  className?: string
}

// From 21st.dev "dark-gradient-background". Texture served locally (/textures/noise.png):
// the site CSP does not allow images from cdn.21st.dev.
export function GradientBackground({ children, className = "" }: GradientBackgroundProps) {
  return (
    <div className={`relative min-h-screen w-full overflow-hidden ${className}`}>
      {/* Main gradient background */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-cyan-400"
        style={{
          background: "radial-gradient(900px 460px at 80% 0%, rgba(215,177,88,0.10), transparent 60%), radial-gradient(900px 520px at 10% 100%, rgba(14,105,84,0.32), transparent 62%), linear-gradient(180deg, #070e1a 0%, #0a1626 60%, #0b1d24 100%)",
        }}
      />

      <div
        className="absolute inset-0 opacity-5 bg-repeat"
        style={{
          backgroundImage: 'url("/textures/noise.png")',
          backgroundSize: "149.76px",
        }}
      />

      {/* Geometric grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Diagonal lines overlay for additional texture */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(45deg, rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(-45deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  )
}
