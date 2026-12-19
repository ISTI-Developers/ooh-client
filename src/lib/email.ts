import type { Site } from "./schema/site.schema"
import type { Company } from "./types/company"
import type { User } from "./types/user"
import { capitalize } from "./utils"

export function generateMailTo(site: Site, company?: Company, user?: User) {
  if (!site || !company || !user) return

  const subject = `Request for Quotation - ${site.site_code}`

  const body = `Dear Sir/Madam,

Good day!

We would like to request a quotation for the following billboard site:

Site Code: ${site.site_code}
Site Address: ${site.address}
Board Facing: ${site.board_facing}

Kindly provide the rental rate, availability, applicable terms, and other relevant details for our evaluation.

We look forward to receiving your quotation.

Thank you.

Best regards,
${capitalize(`${user.first_name} ${user.last_name}`)}`
  return `mailto:${company?.email_address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
