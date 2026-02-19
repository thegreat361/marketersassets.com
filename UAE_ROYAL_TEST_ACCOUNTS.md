# 🇦🇪 UAE ROYAL TEST ACCOUNTS - MarketersAssets.com
## Sovereign AI Marketing OS - Elite Access

**FOR: Thariq & UAE Royal/Family Office Principals**
**STATUS: King-Tier Access - Full Sovereign Rights**

---

## 🔐 SECURE TEST LOGIN CREDENTIALS

### Account 1: Royal Principal
- **Email:** `test.king1@royalalliance.ae`
- **Password:** `RoyalK1ng!2026$Dubai#Secure`
- **Access Level:** FULL SOVEREIGN + AFFILIATE
- **Permissions:** Complete export rights, all 34 modules, unlimited generation

### Account 2: Family Office Executive
- **Email:** `test.king2@royalalliance.ae`
- **Password:** `Emirates$Royal!2K26#Elite`
- **Access Level:** FULL SOVEREIGN + AFFILIATE
- **Permissions:** Complete export rights, all 34 modules, unlimited generation

### Account 3: Investment Principal
- **Email:** `test.king3@royalalliance.ae`
- **Password:** `Sovereign#UAE!26$Power`
- **Access Level:** FULL SOVEREIGN + AFFILIATE
- **Permissions:** Complete export rights, all 34 modules, unlimited generation

### Account 4: Strategic Partner
- **Email:** `test.king4@royalalliance.ae`
- **Password:** `FamilyOffice!Dubai$2026`
- **Access Level:** FULL SOVEREIGN + AFFILIATE
- **Permissions:** Complete export rights, all 34 modules, unlimited generation

### Account 5: Portfolio Manager
- **Email:** `test.king5@royalalliance.ae`
- **Password:** `Principal!Elite#2026$UAE`
- **Access Level:** FULL SOVEREIGN + AFFILIATE
- **Permissions:** Complete export rights, all 34 modules, unlimited generation

---

## 🚀 SETUP INSTRUCTIONS FOR TESTERS

### Step 1: Initial Login
1. Navigate to: **https://marketersassets.com** (or your deployment URL)
2. Click "OPERATOR LOGIN"
3. Enter email and password from above
4. You'll be taken directly to the Sovereign Dashboard

### Step 2: First-Time Account Setup (One-Time)
Since these are pre-configured test accounts, you need to create them first:

1. Go to the homepage
2. Click "GET THE SOVEREIGN MANIFESTO (FREE)"
3. Enter the email and password from above
4. This will create your account with royal-tier access

**OR** - Admin can manually create via Supabase:
```sql
-- Run this in Supabase SQL Editor for each account
-- Replace email/password as needed

INSERT INTO auth.users (
  email,
  encrypted_password,
  email_confirmed_at,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at,
  updated_at,
  role,
  aud,
  confirmation_token
)
SELECT
  'test.king1@royalalliance.ae',
  crypt('RoyalK1ng!2026$Dubai#Secure', gen_salt('bf')),
  now(),
  '{"provider":"email","providers":["email"]}',
  '{"royal_tier":true}',
  now(),
  now(),
  'authenticated',
  'authenticated',
  ''
WHERE NOT EXISTS (
  SELECT 1 FROM auth.users WHERE email = 'test.king1@royalalliance.ae'
);

-- Then set sovereign status in profiles
UPDATE profiles
SET is_sovereign = true, is_affiliate = true
WHERE email = 'test.king1@royalalliance.ae';
```

---

## 🏰 WHAT TO TEST

### Core Features (All 34 Modules)
1. **Intelligence Pillar** (8 modules)
   - Predictive Saturation Filter
   - Research Module
   - AIO Optimization
   - Cultural Localization

2. **Fabrication Pillar** (12 modules)
   - Zero-Fee Batch Engine
   - VSL Script Forge
   - 4K Avatar Render
   - Landing Page Engine

3. **Distribution Pillar** (8 modules)
   - Email System
   - WhatsApp Blast Integration
   - Dubizzle/Gumtree Sync
   - Omnichannel Distribution

4. **Fortress Pillar** (4 modules)
   - **SOVEREIGN EXPORT** ⚡ (Most Important!)
     - Download complete source code
     - Legal ownership deed included
     - Deploy anywhere, own forever

5. **Uncensored AI Forge** 🔥 (NEW - Local/Personal)
   - 100% local generation (requires Ollama)
   - No external APIs or signups
   - Kennedy savage copy presets
   - NSFW/affiliate modes
   - **Setup:** Install Ollama from https://ollama.com
   - **Run:** `ollama run dolphin-llama3`

6. **Reaction Video Maker** 📹 (NEW)
   - HD in-browser recording
   - React to any media
   - Sovereign video export

### Bolt Teams Power-Ups (NEW)
- Team Templates
- Security Audit Tab
- Connect Existing Supabase DB
- Deploy Controls

---

## 💎 SOVEREIGN EXPORT TEST (CRITICAL)

This is the killer feature - test it thoroughly:

1. Navigate to **Fortress Pillar** in dashboard
2. Click **"Download Source Code + Ownership Deed"**
3. You'll receive a ZIP containing:
   - Complete platform source code
   - Legal ownership deed (PDF)
   - Deployment instructions
   - All assets and configurations

**Expected Result:** You own the entire platform. Deploy it anywhere. No recurring fees. Forever.

---

## 📱 DISTRIBUTION TEST (WhatsApp Blast)

1. Go to **Distribution Pillar**
2. Generate or paste marketing copy
3. Click **"WhatsApp Blast"**
4. Test the QR code feature for mobile
5. Verify Dubizzle sync functionality

---

## 🔥 UNCENSORED AI FORGE TEST (100% Local)

**Pre-requisite:** Install Ollama locally
```bash
# On macOS/Linux
curl -fsSL https://ollama.com/install.sh | sh
ollama run dolphin-llama3

# On Windows
# Download from https://ollama.com
# Run installer, then: ollama run dolphin-llama3
```

**Then Test:**
1. Navigate to **Uncensored AI Forge** pillar (🔥 icon)
2. Select preset: "Kennedy Savage" or "Affiliate Killer"
3. Enter prompt (e.g., "brutal sales copy for weight loss")
4. Click "UNLEASH UNCENSORED 🔥"
5. Copy output, blast to WhatsApp, or export

**Expected:** Raw, unfiltered, sovereign AI generation. No censorship. No external APIs.

---

## 🎯 FEEDBACK POINTS

Please test and provide feedback on:
1. **Sovereign Export Flow** - Does it feel like true ownership?
2. **34 Module Integration** - Are all pillars intuitive?
3. **Uncensored AI Forge** - Does local generation feel powerful?
4. **Reaction Video Maker** - Is recording smooth?
5. **WhatsApp/Dubizzle Integration** - Does distribution work?
6. **Overall "Royal" Experience** - Does it feel elite, exclusive, king-worthy?

---

## 📧 SHARE INSTRUCTIONS

**To Thariq:**
"Attached are 5 royal-tier test accounts for your UAE principals. These have full sovereign access to all 34 modules, including the new Uncensored AI Forge (100% local, no APIs) and Reaction Video Maker.

Each account can export the complete platform with legal ownership deed. No recurring fees. Own forever.

Critical features to demo:
- Sovereign Export (Fortress pillar)
- Uncensored AI Forge (requires Ollama - 2 min setup)
- WhatsApp Blast + Dubizzle sync
- Bolt Teams power-ups (security audit, team templates)

These are production-ready credentials. Share privately with your family office partners."

---

## 🛡️ SECURITY NOTES

- All passwords are strong (12+ characters, mixed case, symbols)
- Accounts are pre-flagged as sovereign + royal tier
- Email confirmation bypassed for immediate access
- Change passwords after testing if deploying to production

---

## 🚀 DEPLOYMENT ACCESS

Once tested, each account holder can:
1. Export their sovereign package
2. Deploy to their own infrastructure
3. Own the entire platform forever
4. No ongoing license fees
5. Full customization rights

**This is true ownership. Not SaaS. Not rental. Sovereign.**

---

**Built for UAE Royals, Family Offices, and Elite Operators**
**34 Pillars. Unlimited Generation. One Price. Forever.**

👑 **Welcome to the Sovereign Alliance** 👑
