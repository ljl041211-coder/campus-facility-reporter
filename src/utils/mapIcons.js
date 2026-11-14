import L from 'leaflet'
import { getCategory, STATUS } from '../constants/categories.js'

const PIN_SIZE = [44, 50]
const PIN_ANCHOR = [22, 47] // the tip of the pin, which sits on the exact position
const POPUP_ANCHOR = [0, -44] // the popup opens just above the pin

// One icon per category and status is enough, so they are created once and reused.
const iconCache = new Map()

/**
 * Marker for a report: the category's cartoon icon inside a pin.
 * Open reports bounce and send out a ring (CSS animation in App.css);
 * resolved reports are grey, still, and carry a tick.
 *
 * Leaflet places the outer element with its own CSS transform, so the
 * animation is applied to the inner .map-pin__body, never to the outer element.
 */
export function getReportIcon(categoryId, status) {
  const key = `${categoryId}-${status}`

  if (!iconCache.has(key)) {
    const category = getCategory(categoryId)
    const tick = status === STATUS.RESOLVED ? '<span class="map-pin__tick">✓</span>' : ''

    iconCache.set(
      key,
      L.divIcon({
        className: `map-pin map-pin--${status}`,
        html: `
          <span class="map-pin__ring"></span>
          <span class="map-pin__body">
            <span class="map-pin__shape"></span>
            <img class="map-pin__icon" src="${category.icon}" alt="" />
            ${tick}
          </span>`,
        iconSize: PIN_SIZE,
        iconAnchor: PIN_ANCHOR,
        popupAnchor: POPUP_ANCHOR,
      }),
    )
  }

  return iconCache.get(key)
}

/** Plain marker used in the report form, where the user drags it to the right place. */
export const positionIcon = L.divIcon({
  className: 'map-pin map-pin--position',
  html: `
    <span class="map-pin__body">
      <span class="map-pin__shape"></span>
      <span class="map-pin__dot"></span>
    </span>`,
  iconSize: PIN_SIZE,
  iconAnchor: PIN_ANCHOR,
})
