# Google Sheets Integration Setup Guide

## Step 1: Create Your Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it "Contact Form Submissions" or similar
4. Add these headers in the first row:
   - A1: `Timestamp`
   - B1: `Name`
   - C1: `Business`
   - D1: `Phone`
   - E1: `Message`

## Step 2: Set Up Google Apps Script

1. In your Google Sheet, click **Extensions > Apps Script**
2. Delete the default code and paste the code from `google-apps-script.js`
3. Click **Save** (💾 icon)
4. Name your project (e.g., "Contact Form Handler")

## Step 3: Deploy the Script

1. Click **Deploy > New Deployment**
2. Click the gear icon ⚙️ next to "Select type"
3. Choose **Web app**
4. Fill in the details:
   - **Description**: Contact form handler
   - **Execute as**: Me (your email)
   - **Who has access**: Anyone
5. Click **Deploy**
6. **Important**: Copy the Web app URL that appears - you'll need this!

## Step 4: Update Your Website

1. Open `/src/components/CTA/CTA.jsx`
2. Find this line:
   ```javascript
   const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';
   ```
3. Replace `'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE'` with your actual Web app URL from step 3

## Step 5: Test Your Form

1. Fill out your contact form on the website
2. Submit it
3. Check your Google Sheet - you should see a new row with the form data!

## Troubleshooting

- **Form not submitting**: Make sure you replaced the URL correctly
- **Data not appearing**: Check that your Google Apps Script is deployed correctly
- **Permission errors**: Make sure the script is set to "Execute as: Me" and "Who has access: Anyone"

## Security Note

This setup allows anyone to submit to your form, but the Google Apps Script URL is hard to guess and only accepts the specific data format we've defined. For a beginner freelancer, this is a simple and secure solution.

## What Gets Stored

Each form submission will create a new row in your Google Sheet with:
- Timestamp (when submitted)
- Name
- Business Name
- Phone Number
- Message

You can then easily track all your potential clients and respond to them!