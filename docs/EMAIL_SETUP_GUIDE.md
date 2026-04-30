# Email Setup Guide

Choose one of three email integration options for the contact form.

## Quick Comparison

| Feature | Formspree | EmailJS | Resend |
|---------|-----------|---------|--------|
| Setup Difficulty | ⭐ Easy | ⭐⭐ Medium | ⭐⭐⭐ Advanced |
| Free Tier | 50/month | 200/month | 100/day |
| No Backend Required | ✅ | ✅ | ❌ (needs API) |
| Custom Domain | Paid | Paid | ✅ Free |
| Recommended For | Beginners | Intermediate | Developers |

---

## Option 1: Formspree (Recommended)

### Setup Steps

1. **Create Account**
   - Go to [formspree.io](https://formspree.io)
   - Sign up with email

2. **Create Form**
   - Click "New Form"
   - Name it "Thumbcraft Contact"
   - Copy the form ID (e.g., `xvgpkdwq`)

3. **Configure Environment**
   ```bash
   # .env.local
   VITE_FORMSPREE_ID=xvgpkdwq
   ```

4. **Update Contact Form**
   In `src/components/forms/ContactForm.tsx`, replace the simulated submit with:
   ```typescript
   const response = await fetch(`https://formspree.io/f/${import.meta.env.VITE_FORMSPREE_ID}`, {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify(formData)
   });
   ```

5. **Test**
   - Submit the form
   - Check your email
   - Check Formspree dashboard

---

## Option 2: EmailJS

### Setup Steps

1. **Create Account**
   - Go to [emailjs.com](https://www.emailjs.com)
   - Sign up for free

2. **Add Email Service**
   - Go to "Email Services"
   - Click "Add New Service"
   - Connect your Gmail/Outlook
   - Note the Service ID

3. **Create Template**
   - Go to "Email Templates"
   - Create new template
   - Use variables: `{{from_name}}`, `{{from_email}}`, `{{channel}}`, `{{niche}}`, `{{message}}`
   - Note the Template ID

4. **Get Public Key**
   - Go to "Account" → "API Keys"
   - Copy your Public Key

5. **Configure Environment**
   ```bash
   # .env.local
   VITE_EMAILJS_SERVICE_ID=service_xxx
   VITE_EMAILJS_TEMPLATE_ID=template_xxx
   VITE_EMAILJS_PUBLIC_KEY=xxx
   ```

6. **Install Package**
   ```bash
   npm install @emailjs/browser
   ```

7. **Update Contact Form**
   ```typescript
   import emailjs from '@emailjs/browser';
   
   await emailjs.send(
     import.meta.env.VITE_EMAILJS_SERVICE_ID,
     import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
     formData,
     import.meta.env.VITE_EMAILJS_PUBLIC_KEY
   );
   ```

---

## Option 3: Resend API

### Setup Steps

1. **Create Account**
   - Go to [resend.com](https://resend.com)
   - Sign up

2. **Get API Key**
   - Go to "API Keys"
   - Create new key
   - Copy the key (starts with `re_`)

3. **Verify Domain** (for production)
   - Add your domain
   - Add DNS records
   - Wait for verification

4. **Configure Environment**
   ```bash
   # .env.local
   VITE_RESEND_API_KEY=re_xxx
   VITE_RESEND_FROM_EMAIL=hello@yourdomain.com
   VITE_RESEND_TO_EMAIL=your@email.com
   ```

5. **Create API Route**
   Since Resend needs a backend, create a serverless function or API endpoint.

---

## Testing

### Local Testing
1. Start dev server: `npm run dev`
2. Fill out contact form
3. Submit
4. Check email inbox
5. Check spam folder if not received

### Production Testing
1. Deploy to Vercel
2. Set environment variables in Vercel dashboard
3. Test form submission
4. Verify email delivery

## Troubleshooting

### Emails Not Received
1. Check spam folder
2. Verify API key/ID is correct
3. Check browser console for errors
4. Verify environment variables are loaded

### Form Submission Errors
1. Check network tab for failed requests
2. Verify CORS settings
3. Check API rate limits
4. Ensure all required fields are filled

## Security Notes

- Never commit API keys to Git
- Use environment variables
- Keep `.env.local` in `.gitignore`
- Rotate keys periodically
