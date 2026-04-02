# EmailJS Setup Guide

## Steps to Configure EmailJS for Your Portfolio

### 1. Create EmailJS Account
- Go to [EmailJS Dashboard](https://dashboard.emailjs.com/)
- Sign up for a free account

### 2. Create an Email Service
- Click "Add Service" (or go to Services)
- Choose your email provider (Gmail, Outlook, etc.)
- Follow the setup wizard to connect your email
- Copy the **Service ID** (looks like: `service_xxxxx`)

### 3. Create an Email Template
- Go to "Email Templates"
- Click "Create New Template"
- Use these template variables in your design:
  - `{{from_name}}` - Sender's name
  - `{{from_email}}` - Sender's email
  - `{{message}}` - The message content
  - `{{to_email}}` - Your email (where messages go)

**Example Template HTML:**
```html
<p><strong>Name:</strong> {{from_name}}</p>
<p><strong>Email:</strong> {{from_email}}</p>
<p><strong>Message:</strong></p>
<p>{{message}}</p>
```

- Save and copy the **Template ID** (looks like: `template_xxxxx`)

### 4. Get Your Public API Key
- Go to "Account" → "API Keys"
- Copy your **Public Key** (NOT the private key!)

### 5. Update `.env` File
Open `.env` file in your project root and fill in:

```
VITE_EMAILJS_SERVICE_ID=your_service_id_here
VITE_EMAILJS_TEMPLATE_ID=your_template_id_here
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
```

### 6. Update `src/data/portfolio.js`
Make sure `personalInfo.email` is set to your email address where you want to receive messages.

### 7. Test the Form
- Restart your dev server if needed
- Fill out the contact form
- Submit and check your email!

## Free Tier Limits
- **200 emails per month** (free plan)
- Unlimited emails after reaching limit (paid upgrade)
- Great for portfolio websites

## Troubleshooting

**Issue: "Missing required parameters"**
- Check that all three environment variables are set in `.env`
- Restart dev server after updating `.env`

**Issue: "Template not found"**
- Verify Template ID matches exactly
- Check Email Service is properly configured

**Issue: Email not received**
- Check spam folder
- Verify email service is properly connected in EmailJS dashboard
- Test template in EmailJS dashboard first
