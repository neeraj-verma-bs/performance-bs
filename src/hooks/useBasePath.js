import { useLocation } from 'react-router'

/**
 * Derives the version prefix from the current URL.
 * /v1/employee/123/review → "/v1"
 * /v2/team → "/v2"
 * /admin/objectives → ""
 */
export function useBasePath() {
  const { pathname } = useLocation()
  const match = pathname.match(/^\/(v\d+)/)
  return match ? `/${match[1]}` : ''
}
