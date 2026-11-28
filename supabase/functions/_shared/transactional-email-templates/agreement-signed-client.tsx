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
const LOGO_URL =
  'https://ecpgksoutzuyjmyfnmdg.supabase.co/storage/v1/object/public/email-assets/cellurae-logo.png'

interface Props {
  clientName?: string
  pdfUrl?: string
}

const AgreementSignedClientEmail = ({ clientName, pdfUrl }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>Your {SITE_NAME} agreement is signed — welcome aboard</Preview>
    <Body style={main}>
      <Container style={container}>
        <Section style={{ textAlign: 'center', margin: '0 0 8px' }}>
          <Img src={LOGO_URL} alt={SITE_NAME} width="180" style={logo} />
        </Section>
        <Heading style={brand}>Precision Health. Elevated Living.</Heading>
        <Heading style={h1}>
          {clientName ? `Welcome, ${clientName}!` : 'Welcome aboard!'}
        </Heading>
        <Text style={text}>
          Your wellness coaching agreement has been signed. We're thrilled to
          start this journey with you.
        </Text>
        {pdfUrl && (
          <Section style={{ textAlign: 'center', margin: '28px 0' }}>
            <Button href={pdfUrl} style={button}>
              Download Signed Agreement
            </Button>
          </Section>
        )}
        <Text style={text}>
          A member of our team will reach out shortly with your onboarding
          details and next steps.
        </Text>
        <Text style={footer}>With gratitude,<br />The {SITE_NAME} Team</Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: AgreementSignedClientEmail,
  subject: `Your ${SITE_NAME} agreement is signed`,
  displayName: 'Agreement signed (client copy)',
  previewData: {
    clientName: 'Jane',
    pdfUrl: 'https://example.com/signed-agreement.pdf',
  },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Georgia, serif' }
const container = { padding: '32px 28px', maxWidth: '560px', margin: '0 auto' }
const logo = {
  display: 'block',
  margin: '0 auto 12px',
  maxWidth: '180px',
  height: 'auto',
}
const brand = {
  fontSize: '14px',
  letterSpacing: '0.3em',
  color: '#C8A46B',
  textTransform: 'uppercase' as const,
  margin: '0 0 24px',
  textAlign: 'center' as const,
}
const h1 = {
  fontSize: '24px',
  fontWeight: '600' as const,
  color: '#0B0B0D',
  margin: '0 0 20px',
  textAlign: 'center' as const,
}
const text = {
  fontSize: '15px',
  color: '#1A1A1F',
  lineHeight: '1.6',
  margin: '0 0 18px',
}
const button = {
  backgroundColor: '#C8A46B',
  color: '#0B0B0D',
  padding: '14px 28px',
  borderRadius: '4px',
  fontSize: '14px',
  fontWeight: '600' as const,
  letterSpacing: '0.05em',
  textDecoration: 'none',
  textTransform: 'uppercase' as const,
}
const footer = {
  fontSize: '13px',
  color: '#55575d',
  margin: '32px 0 0',
  textAlign: 'center' as const,
  lineHeight: '1.6',
}
