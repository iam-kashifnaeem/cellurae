import * as React from 'npm:react@18.3.1'
import { Body, Container, Head, Heading, Html, Link, Preview, Text } from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

interface Props { name?: string; recordId?: string }
const InquiryAcknowledgment = ({ name, recordId }: Props) => (
  <Html lang="en" dir="ltr"><Head /><Preview>Your inquiry has been received by CELLURAE HEALTH.</Preview>
    <Body style={main}><Container style={container}>
      <Heading style={heading}>CELLURAE HEALTH</Heading>
      <Heading as="h2" style={heading}>Your inquiry has been received</Heading>
      <Text style={text}>Hello {name ?? 'there'},</Text>
      <Text style={text}>Thank you for contacting CELLURAE HEALTH. Your inquiry has been saved for our team's review.</Text>
      {recordId && <Text style={text}>Your reference: {recordId}</Text>}
      <Text style={text}>This acknowledgment confirms receipt only. It does not confirm an appointment, reserve a time, or guarantee service availability.</Text>
      <Text style={text}>For questions about your inquiry, contact <Link href="mailto:support@cellurae.com" style={link}>support@cellurae.com</Link>. Please do not send medical histories, test results, government identification numbers or confidential documents by email.</Text>
      <Text style={text}>The CELLURAE HEALTH team</Text>
    </Container></Body>
  </Html>
)
export const template = { component: InquiryAcknowledgment, subject: 'Your CELLURAE HEALTH inquiry has been received', displayName: 'Inquiry receipt acknowledgment', previewData: { name: 'Test Visitor', recordId: 'Preview only' } } satisfies TemplateEntry
const main = { backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif' }
const container = { maxWidth: '560px', padding: '32px 28px', margin: '0 auto' }
const heading = { color: '#432252', fontFamily: 'Georgia, serif' }
const text = { color: '#25242B', fontSize: '16px', lineHeight: '1.6' }
const link = { color: '#713B91' }