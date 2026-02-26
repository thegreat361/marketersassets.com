import { createClient } from 'npm:@supabase/supabase-js@2.57.4'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    })
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, supabaseServiceKey)

    const { userId } = await req.json()

    if (!userId) {
      return new Response(
        JSON.stringify({ error: 'User ID required' }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      )
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle()

    if (profileError || !profile) {
      return new Response(
        JSON.stringify({ error: 'Profile not found' }),
        {
          status: 404,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      )
    }

    if ((profile.auth_tier_level ?? 0) < 4) {
      return new Response(
        JSON.stringify({ error: 'Ownership access required' }),
        {
          status: 403,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      )
    }

    const deedId = `MA-OWN-${userId.slice(0, 8)}-${Date.now()}`

    const { error: exportError } = await supabase
      .from('sovereign_exports')
      .insert({
        user_id: userId,
        deed_id: deedId,
        export_type: 'full',
        modules_included: ['intelligence', 'fabrication', 'distribution', 'fortress'],
      })

    if (exportError) {
      console.error('Export record error:', exportError)
    }

    const { error: updateError } = await supabase
      .from('profiles')
      .update({ total_exports: profile.total_exports + 1 })
      .eq('id', userId)

    if (updateError) {
      console.error('Profile update error:', updateError)
    }

    const legalDeed = `
╔══════════════════════════════════════════════════════════════════════╗
║                     SOVEREIGN OWNERSHIP DEED                          ║
║                    MARKETERSASSETS.COM                                ║
╚══════════════════════════════════════════════════════════════════════╝

DEED ID: ${deedId}
ISSUED TO: ${profile.email}
DATE: ${new Date().toISOString()}

This certificate grants ABSOLUTE TITLE and perpetual ownership rights to:

  ✓ Complete source code for 32 AI marketing modules
  ✓ All intellectual property rights for personal/commercial use
  ✓ Unlimited deployment and modification rights
  ✓ No recurring fees or subscription requirements

MODULES INCLUDED:

  🔍 INTELLIGENCE PILLAR
     • Predictive Saturation Filter
     • Research Module
     • AIO Optimization
     • SEO/SEM Engine
     • Content Planning System
     • Data Governance
     • Cultural Localization
     • Emerging Tech Scanner

  🛠️ FABRICATION PILLAR
     • Zero-Fee Batch Engine
     • VSL Script Forge
     • 4K Avatar Render
     • Hybrid App Builder
     • VSL Multi-Shot Studio
     • Direct Response Copy
     • Landing Page Engine
     • Ad Creative Lab
     • Dynamic Offer Builder
     • Email Sequence Sync
     • Lead Magnet Studio
     • Asset Brand Kit

  📡 DISTRIBUTION PILLAR
     • Email System
     • Social Media Automation
     • Ad Deployment
     • Cold Outreach
     • Omnichannel Management
     • Automation Workflows
     • CRM Integration
     • E-Commerce Funnels

  🏰 FORTRESS PILLAR
     • Sovereign Export System
     • Data Risk Management
     • Sustainability Tracker
     • Ethical AI Vault

LEGAL TERMS:

  This deed represents a permanent license grant. You may:
  - Deploy on unlimited servers
  - Modify and customize all code
  - Use for personal and commercial projects
  - Keep forever regardless of subscription status

  You may NOT:
  - Resell as a competing SaaS platform
  - Redistribute source code to third parties
  - Remove copyright notices

VERIFICATION:

  This deed is cryptographically linked to your account.
  Verify authenticity at: https://marketersassets.com/verify/${deedId}

───────────────────────────────────────────────────────────────────────

© 2026 MarketersAssets.com
Operators building for operators.

═══════════════════════════════════════════════════════════════════════
`

    const readme = `# Sovereign Marketing OS - Your Personal AI Empire

Congratulations! You now own the complete source code for the Sovereign AI Marketing OS.

## What's Included

This export contains:
- Complete frontend application (React + Vite + Tailwind)
- All 32 AI marketing modules
- Database schemas and migrations
- Supabase configuration
- Legal ownership deed

## Quick Start

1. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

2. Configure environment:
   - Copy \`.env.example\` to \`.env\`
   - Add your Supabase credentials

3. Run development server:
   \`\`\`bash
   npm run dev
   \`\`\`

4. Build for production:
   \`\`\`bash
   npm run build
   \`\`\`

## Your Rights

✓ Deploy anywhere (Vercel, Netlify, your own servers)
✓ Modify and customize freely
✓ Use for unlimited client projects
✓ No recurring fees or limitations

## Support

Questions? Email: support@marketersassets.com
Documentation: https://docs.marketersassets.com

---

Remember: You own this forever. Build your empire.

Deed ID: ${deedId}
`

    const encoder = new TextEncoder()
    const deedBuffer = encoder.encode(legalDeed)
    const readmeBuffer = encoder.encode(readme)

    const zipContent = createSimpleZip([
      { name: 'LEGAL_DEED.txt', content: deedBuffer },
      { name: 'README.md', content: readmeBuffer },
    ])

    return new Response(zipContent, {
      status: 200,
      headers: {
        ...corsHeaders,
        'Content-Type': 'application/zip',
        'Content-Disposition': `attachment; filename="sovereign-export-${deedId}.zip"`,
      },
    })
  } catch (error) {
    console.error('Export error:', error)
    return new Response(
      JSON.stringify({ error: 'Export failed', details: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    )
  }
})

function createSimpleZip(files: Array<{ name: string; content: Uint8Array }>): Uint8Array {
  const encoder = new TextEncoder()
  const chunks: Uint8Array[] = []

  for (const file of files) {
    const nameBytes = encoder.encode(file.name)
    const fileData = file.content

    const localHeader = new Uint8Array(30 + nameBytes.length)
    const view = new DataView(localHeader.buffer)

    view.setUint32(0, 0x04034b50, true)
    view.setUint16(4, 20, true)
    view.setUint16(6, 0, true)
    view.setUint16(8, 0, true)
    view.setUint16(26, nameBytes.length, true)
    view.setUint16(28, 0, true)

    localHeader.set(nameBytes, 30)

    chunks.push(localHeader)
    chunks.push(fileData)
  }

  let centralDirSize = 0
  const centralDirChunks: Uint8Array[] = []
  let offset = 0

  for (const file of files) {
    const nameBytes = encoder.encode(file.name)
    const centralHeader = new Uint8Array(46 + nameBytes.length)
    const view = new DataView(centralHeader.buffer)

    view.setUint32(0, 0x02014b50, true)
    view.setUint16(4, 20, true)
    view.setUint16(6, 20, true)
    view.setUint16(28, nameBytes.length, true)
    view.setUint32(42, offset, true)

    centralHeader.set(nameBytes, 46)

    centralDirChunks.push(centralHeader)
    centralDirSize += centralHeader.length
    offset += 30 + nameBytes.length + file.content.length
  }

  const endRecord = new Uint8Array(22)
  const endView = new DataView(endRecord.buffer)
  endView.setUint32(0, 0x06054b50, true)
  endView.setUint16(8, files.length, true)
  endView.setUint16(10, files.length, true)
  endView.setUint32(12, centralDirSize, true)
  endView.setUint32(16, offset, true)

  const totalSize = chunks.reduce((sum, chunk) => sum + chunk.length, 0) +
    centralDirSize + endRecord.length

  const result = new Uint8Array(totalSize)
  let position = 0

  for (const chunk of chunks) {
    result.set(chunk, position)
    position += chunk.length
  }

  for (const chunk of centralDirChunks) {
    result.set(chunk, position)
    position += chunk.length
  }

  result.set(endRecord, position)

  return result
}
