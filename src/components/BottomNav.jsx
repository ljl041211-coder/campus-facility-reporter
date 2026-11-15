// Simple line icons drawn as SVG paths (24 x 24 grid).
const TABS = [
  {
    id: 'map',
    label: 'Map',
    iconPath:
      'M9 4.500L3.500 6.500v13L9 17.500l6 2 5.500-2v-13L15 6.500l-6-2zM9 4.500v13M15 6.500v13',
  },
  {
    id: 'new',
    label: 'New report',
    iconPath: 'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17zM12 8v8M8 12h8',
  },
  {
    id: 'list',
    label: 'My reports',
    iconPath: 'M9 6.500h11M9 12h11M9 17.500h11M4.500 6.500h.01M4.500 12h.01M4.500 17.500h.01',
  },
]

export default function BottomNav({ activeTab, onChange }) {
  return (
    <nav className="bottom-nav" aria-label="Main">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          className="bottom-nav__tab"
          aria-current={activeTab === tab.id ? 'page' : undefined}
          onClick={() => onChange(tab.id)}
        >
          <svg
            className="bottom-nav__icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d={tab.iconPath} />
          </svg>
          {tab.label}
        </button>
      ))}
    </nav>
  )
}
