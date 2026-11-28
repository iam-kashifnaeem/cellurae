/// <reference types="npm:@types/react@18.3.1" />
import * as React from 'npm:react@18.3.1'

export interface TemplateEntry {
  component: React.ComponentType<any>
  subject: string | ((data: Record<string, any>) => string)
  to?: string
  displayName?: string
  previewData?: Record<string, any>
}

import { template as agreementReady } from './agreement-ready.tsx'
import { template as agreementSignedClient } from './agreement-signed-client.tsx'
import { template as agreementSignedAdmin } from './agreement-signed-admin.tsx'
import { template as digitalProductDelivery } from './digital-product-delivery.tsx'
import { template as inquiryOwner } from './inquiry-owner.tsx'
import { template as inquiryAcknowledgment } from './inquiry-acknowledgment.tsx'

export const TEMPLATES: Record<string, TemplateEntry> = {
  'inquiry-owner': inquiryOwner,
  'inquiry-acknowledgment': inquiryAcknowledgment,
  'agreement-ready': agreementReady,
  'agreement-signed-client': agreementSignedClient,
  'agreement-signed-admin': agreementSignedAdmin,
  'digital-product-delivery': digitalProductDelivery,
}
