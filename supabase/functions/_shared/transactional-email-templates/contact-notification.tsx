import * as React from 'npm:react@18.3.1'
import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

interface Props {
  name?: string
  organization?: string
  email?: string
  phone?: string
  projectType?: string
  timeline?: string
  message?: string
  submittedAt?: string
}

const labels: Record<string, string> = {
  municipal: 'Municipal',
  school: 'School District',
  'city-county': 'City / County',
  'state-federal': 'State / Federal',
  'public-facility': 'Public Facility',
  'land-development': 'Land Development',
  commercial: 'Commercial',
  other: 'Other',
  immediate: 'Immediate',
  '1-3-months': '1–3 months',
  '3-6-months': '3–6 months',
  '6-12-months': '6–12 months',
  '12-plus': '12+ months',
  planning: 'Planning phase',
}

const pretty = (v?: string) => (v ? labels[v] ?? v : '—')

const Row = ({ label, value }: { label: string; value?: string }) => (
  <Section style={row}>
    <Text style={rowLabel}>{label}</Text>
    <Text style={rowValue}>{value && value.length ? value : '—'}</Text>
  </Section>
)

const Email = ({
  name,
  organization,
  email,
  phone,
  projectType,
  timeline,
  message,
  submittedAt,
}: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>New project inquiry from {name || 'website visitor'}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>New Project Inquiry</Heading>
        <Text style={sub}>Submitted via blacklinedevgroup.com contact form</Text>
        <Hr style={hr} />
        <Row label="Name" value={name} />
        <Row label="Organization" value={organization} />
        <Row label="Email" value={email} />
        <Row label="Phone" value={phone} />
        <Row label="Project Type" value={pretty(projectType)} />
        <Row label="Estimated Timeline" value={pretty(timeline)} />
        <Hr style={hr} />
        <Text style={rowLabel}>Message</Text>
        <Text style={messageBox}>{message || '—'}</Text>
        {submittedAt ? (
          <>
            <Hr style={hr} />
            <Text style={meta}>Submitted: {submittedAt}</Text>
          </>
        ) : null}
        <Text style={meta}>Reply directly to this email to contact {name || 'the sender'}.</Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: Email,
  subject: (d: Props) =>
    `New project inquiry — ${d?.name || 'Website'}${d?.organization ? ` (${d.organization})` : ''}`,
  displayName: 'Contact Form Notification',
  previewData: {
    name: 'Jane Doe',
    organization: 'City of Example',
    email: 'jane@example.com',
    phone: '(555) 555-5555',
    projectType: 'municipal',
    timeline: '3-6-months',
    message: 'We are evaluating contractors for an upcoming project.',
    submittedAt: new Date().toISOString(),
  },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif', color: '#0B0B0B' }
const container = { padding: '32px 28px', maxWidth: '600px' }
const h1 = { fontSize: '22px', fontWeight: 700, margin: '0 0 4px', color: '#0B0B0B' }
const sub = { fontSize: '13px', color: '#5C5959', margin: '0 0 8px' }
const hr = { borderColor: '#E5E1E1', margin: '20px 0' }
const row = { margin: '0 0 12px' }
const rowLabel = {
  fontSize: '11px',
  letterSpacing: '0.08em',
  textTransform: 'uppercase' as const,
  color: '#5C5959',
  margin: '0 0 2px',
}
const rowValue = { fontSize: '15px', color: '#0B0B0B', margin: '0' }
const messageBox = {
  fontSize: '15px',
  color: '#0B0B0B',
  whiteSpace: 'pre-wrap' as const,
  margin: '4px 0 0',
}
const meta = { fontSize: '12px', color: '#5C5959', margin: '12px 0 0' }
