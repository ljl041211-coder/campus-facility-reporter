import accessibilityIcon from '../assets/icons/accessibility.svg'
import furnitureIcon from '../assets/icons/furniture.svg'
import lightingIcon from '../assets/icons/lighting.svg'
import otherIcon from '../assets/icons/other.svg'
import pavementIcon from '../assets/icons/pavement.svg'
import safetyIcon from '../assets/icons/safety.svg'
import wasteIcon from '../assets/icons/waste.svg'

// `icon` is the address of an original SVG drawing in src/assets/icons.
export const CATEGORIES = [
  { id: 'lighting', label: 'Broken street light', icon: lightingIcon },
  { id: 'pavement', label: 'Damaged pavement', icon: pavementIcon },
  { id: 'waste', label: 'Overflowing bin', icon: wasteIcon },
  { id: 'furniture', label: 'Damaged seating or facility', icon: furnitureIcon },
  { id: 'safety', label: 'Road safety hazard', icon: safetyIcon },
  { id: 'accessibility', label: 'Blocked accessible ramp', icon: accessibilityIcon },
]

/** A report is either waiting for repair or has been fixed. */
export const STATUS = {
  OPEN: 'open',
  RESOLVED: 'resolved',
}

export const STATUS_LABELS = {
  [STATUS.OPEN]: 'Needs repair',
  [STATUS.RESOLVED]: 'Resolved',
}

/** Looks up a category by id. Falls back to a generic one for unknown ids. */
export function getCategory(id) {
  return (
    CATEGORIES.find((category) => category.id === id) ?? {
      id: 'other',
      label: 'Other problem',
      icon: otherIcon,
    }
  )
}
