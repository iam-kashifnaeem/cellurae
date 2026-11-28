import * as React from 'npm:react@18.3.1'
import { Body, Button, Container, Head, Heading, Html, Preview, Text } from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

interface Props { name?: string; email?: string; phone?: string; category?: string; submittedAt?: string; sourcePath?: string; recordId?: string }
const InquiryOwner = ({ name, email, phone, category, submittedAt, sourcePath, recordId }: Props) => (
  <Html lang="en" dir="ltr"><Head /><Preview>A new CELLURAE HEALTH inquiry is saved for review.</Preview>
    <Body style={main}><Container style={container}>
      <Heading style={heading}>CELLURAE HEALTH</Heading>
      <Heading as="h2" style={heading}>New inquiry received</Heading>
      <Text style={text}>Submitted: {submittedAt ?? 'See the saved record'}</Text>
      <Text style={text}>Category: {category ?? 'General inquiry'}</Text>
      <Text style={text}>Name: {name ?? 'See the saved record'}</Text>
      <Text style={text}>Email: {email ?? 'See the saved record'}</Text>
      <Text style={text}>Phone: {phone ?? 'See the saved record'}</Text>
      <Text style={text}>Originating page: {sourcePath ?? '/'}</Text>
      <Text style={text}>Reference: {recordId ?? 'See the saved record'}</Text>
      <Text style={text}>The customer submitted an inquiry. Message contents and documents are omitted from email; review the saved record after signing in.</Text>
      <Button href="https://www.cellurae.com/admin" style={button}>Review saved inquiries</Button>
    </Container></Body>
  </Html>
)
export const template = { component: InquiryOwner, subject: 'New CELLURAE HEALTH inquiry received', to: 'support@cellurae.com', displayName: 'Inquiry owner notification', previewData: { name: 'Test Visitor', email: 'visitor@example.com', phone: '5550101234', category: 'General inquiry', sourcePath: '/contact', submittedAt: 'November 4, 2026', recordId: 'Preview only' } } satisfies TemplateEntry
const main = { backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif' }
const container = { maxWidth: '560px', padding: '32px 28px', margin: '0 auto' }
const heading = { color: '#432252', fontFamily: 'Georgia, serif' }
const text = { color: '#25242B', fontSize: '16px', lineHeight: '1.6' }
const button = { backgroundColor: '#713B91', color: '#ffffff', padding: '14px 22px', borderRadius: '6px', textDecoration: 'none' }