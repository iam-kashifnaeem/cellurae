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

interface DownloadItem {
  title: string
  url: string
}

interface Props {
  clientName?: string
  productTitle?: string
  downloadUrl?: string
  expiresInHours?: number
  downloads?: DownloadItem[]
  isBundle?: boolean
}

const DigitalProductDeliveryEmail = ({
  clientName,
  productTitle,
  downloadUrl,
  expiresInHours,
  downloads,
  isBundle,
}: Props) => {
  const items: DownloadItem[] =
    Array.isArray(downloads) && downloads.length > 0
      ? downloads
      : downloadUrl
        ? [{ title: productTitle ?? 'Your guide', url: downloadUrl }]
        : []

  const multi = isBundle || items.length > 1

  return (
    <Html lang="en" dir="ltr">
      <Head />
      <Preview>Your {productTitle ?? 'CelluRae'} {multi ? 'bundle' : 'guide'} is ready</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={{ textAlign: 'center', margin: '0 0 8px' }}>
            <Img src={LOGO_URL} alt={SITE_NAME} width="180" style={logo} />
          </Section>
          <Heading style={brand}>Precision Health. Elevated Living.</Heading>
          <Heading style={h1}>
            {clientName ? `Thank you, ${clientName}` : 'Thank you for your purchase'}
          </Heading>
          <Text style={text}>
            {multi
              ? `Your ${productTitle ?? 'bundle'} is ready. ${items.length} guides are waiting for you below.`
              : `Your guide${productTitle ? `, ${productTitle},` : ''} is ready to download.`}
          </Text>
          {multi ? (
            <Section style={{ margin: '28px 0' }}>
              {items.map((item, i) => (
                <Section key={i} style={{ textAlign: 'center', margin: '0 0 14px' }}>
                  <Text style={{ ...text, margin: '0 0 8px', fontWeight: 600 }}>{item.title}</Text>
                  <Button href={item.url} style={button}>Download</Button>
                </Section>
              ))}
            </Section>
          ) : (
            <Section style={{ textAlign: 'center', margin: '32px 0' }}>
              <Button href={items[0]?.url} style={button}>
                Download Your Guide
              </Button>
            </Section>
          )}
          {expiresInHours && (
            <Text style={muted}>
              {multi ? 'These download links are' : 'This download link is'} valid for {expiresInHours} hours. Save the file{multi ? 's' : ''} to your device once {multi ? 'they open' : 'it opens'}.
            </Text>
          )}
          <Text style={disclaimer}>
            {SITE_NAME} provides wellness education, lifestyle guidance, and digital
            resources. This product is not medical advice and is not intended to
            diagnose, treat, cure, or prevent any disease. Please consult a licensed
            healthcare provider for medical concerns or before starting any new
            wellness protocol.
          </Text>
          <Text style={footer}>— The {SITE_NAME} Team</Text>
        </Container>
      </Body>
    </Html>
  )
}

export const template = {
  component: DigitalProductDeliveryEmail,
  subject: (data: Record<string, any>) =>
    `Your ${data?.productTitle ?? `${SITE_NAME} guide`} is ready`,
  displayName: 'Digital product delivery',
  previewData: {
    clientName: 'Jane',
    productTitle: '30-Day Metabolic Reset',
    downloadUrl: 'https://example.com/download',
    expiresInHours: 72,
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
  textAlign: 'center' as const,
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
  textAlign: 'center' as const,
}
const disclaimer = {
  fontSize: '11px',
  color: '#777',
  lineHeight: '1.55',
  margin: '28px 0 0',
  fontStyle: 'italic' as const,
}
const footer = {
  fontSize: '12px',
  color: '#999999',
  margin: '32px 0 0',
  textAlign: 'center' as const,
}
