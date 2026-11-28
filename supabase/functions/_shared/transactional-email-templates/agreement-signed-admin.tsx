import * as React from 'npm:react@18.3.1'
import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Img,
  Preview,
  Section,
  Text,
} from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

const SITE_NAME = 'CelluRae'
const ADMIN_EMAIL = 'support@cellurae.com'
const LOGO_URL =
  'https://ecpgksoutzuyjmyfnmdg.supabase.co/storage/v1/object/public/email-assets/cellurae-logo.png'

interface Props {
  clientName?: string
  clientEmail?: string
  pdfUrl?: string
  programDuration?: string
  signedAt?: string
}

const AgreementSignedAdminEmail = ({
  clientName,
  clientEmail,
  pdfUrl,
  programDuration,
  signedAt,
}: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>New signed agreement: {clientName || 'client'}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Section style={{ textAlign: 'center', margin: '0 0 8px' }}>
          <Img src={LOGO_URL} alt={SITE_NAME} width="160" style={logo} />
        </Section>
        <Heading style={brand}>{SITE_NAME} — Admin</Heading>
        <Heading style={h1}>New signed agreement</Heading>
        <Section style={detailsBox}>
          <Text style={detailLine}>
            <strong>Client:</strong> {clientName || '—'}
          </Text>
          <Text style={detailLine}>
            <strong>Email:</strong> {clientEmail || '—'}
          </Text>
          {programDuration && (
            <Text style={detailLine}>
              <strong>Program:</strong> {programDuration}
            </Text>
          )}
          {signedAt && (
            <Text style={detailLine}>
              <strong>Signed at:</strong> {signedAt}
            </Text>
          )}
        </Section>
        {pdfUrl && (
          <Section style={{ textAlign: 'center', margin: '24px 0' }}>
            <Button href={pdfUrl} style={button}>
              Download Signed PDF
            </Button>
          </Section>
        )}
        <Text style={muted}>
          The signed copy has also been emailed to the client and stored in the
          admin dashboard.
        </Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: AgreementSignedAdminEmail,
  subject: (data: Record<string, any>) =>
    `New signed agreement: ${data.clientName || 'client'}`,
  to: ADMIN_EMAIL,
  displayName: 'Agreement signed (admin notification)',
  previewData: {
    clientName: 'Jane Doe',
    clientEmail: 'jane@example.com',
    pdfUrl: 'https://example.com/signed-agreement.pdf',
    programDuration: '12 weeks',
    signedAt: '2026-04-26 18:00 UTC',
  },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Georgia, serif' }
const container = { padding: '32px 28px', maxWidth: '560px', margin: '0 auto' }
const logo = {
  display: 'block',
  margin: '0 auto 12px',
  maxWidth: '160px',
  height: 'auto',
}
const brand = {
  fontSize: '14px',
  letterSpacing: '0.3em',
  color: '#C8A46B',
  textTransform: 'uppercase' as const,
  margin: '0 0 20px',
  textAlign: 'center' as const,
}
const h1 = {
  fontSize: '22px',
  fontWeight: '600' as const,
  color: '#0B0B0D',
  margin: '0 0 20px',
  textAlign: 'center' as const,
}
const detailsBox = {
  background: '#FAF7F1',
  border: '1px solid #E8DFCB',
  borderRadius: '6px',
  padding: '16px 20px',
  margin: '20px 0',
}
const detailLine = {
  fontSize: '14px',
  color: '#1A1A1F',
  margin: '6px 0',
  lineHeight: '1.5',
}
const button = {
  backgroundColor: '#C8A46B',
  color: '#0B0B0D',
  padding: '12px 24px',
  borderRadius: '4px',
  fontSize: '13px',
  fontWeight: '600' as const,
  letterSpacing: '0.05em',
  textDecoration: 'none',
  textTransform: 'uppercase' as const,
}
const muted = {
  fontSize: '12px',
  color: '#55575d',
  lineHeight: '1.5',
  margin: '20px 0 0',
}
