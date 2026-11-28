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
  signUrl?: string
  programDuration?: string
  programStartDate?: string
}

const AgreementReadyEmail = ({
  clientName,
  signUrl,
  programDuration,
  programStartDate,
}: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>Your {SITE_NAME} wellness agreement is ready to sign</Preview>
    <Body style={main}>
      <Container style={container}>
        <Section style={{ textAlign: 'center', margin: '0 0 8px' }}>
          <Img
            src={LOGO_URL}
            alt={SITE_NAME}
            width="180"
            style={logo}
          />
        </Section>
        <Heading style={brand}>Precision Health. Elevated Living.</Heading>
        <Heading style={h1}>
          {clientName ? `Welcome, ${clientName}` : 'Your agreement is ready'}
        </Heading>
        <Text style={text}>
          Thank you for choosing {SITE_NAME}. Your wellness coaching agreement
          is ready to review and sign.
        </Text>
        {(programDuration || programStartDate) && (
          <Section style={detailsBox}>
            {programDuration && (
              <Text style={detailLine}>
                <strong>Program:</strong> {programDuration}
              </Text>
            )}
            {programStartDate && (
              <Text style={detailLine}>
                <strong>Start date:</strong> {programStartDate}
              </Text>
            )}
          </Section>
        )}
        <Section style={{ textAlign: 'center', margin: '32px 0' }}>
          <Button href={signUrl} style={button}>
            Review &amp; Sign Agreement
          </Button>
        </Section>
        <Text style={muted}>
          Once signed, you'll receive a copy of the agreement by email along
          with next steps for your wellness journey.
        </Text>
        <Text style={footer}>— The {SITE_NAME} Team</Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: AgreementReadyEmail,
  subject: `Your ${SITE_NAME} wellness agreement is ready to sign`,
  displayName: 'Agreement ready to sign',
  previewData: {
    clientName: 'Jane',
    signUrl: 'https://www.cellurae.com/sign-agreement/example-token',
    programDuration: '12 weeks',
    programStartDate: '2026-05-01',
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
  margin: '4px 0',
  lineHeight: '1.5',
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
const muted = {
  fontSize: '13px',
  color: '#55575d',
  lineHeight: '1.5',
  margin: '20px 0 0',
}
const footer = {
  fontSize: '12px',
  color: '#999999',
  margin: '32px 0 0',
  textAlign: 'center' as const,
}
