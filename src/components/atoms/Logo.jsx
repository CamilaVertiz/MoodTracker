import logoSvg from '/logo.svg'

export default function Logo({ size = 'md' }) {
  return (
    <div className={`logo logo--${size}`}>
      <img src={logoSvg} alt="Mood Tracker" />
    </div>
  )
}
