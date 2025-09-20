# Comfort Home Website - Deployment Guide

## 🚀 Quick Deployment Solutions

### **Problem:** Terms and Conditions page not working after deployment
**Root Cause:** Angular uses client-side routing. When users visit `/terms-conditions` directly, the server doesn't know about this route and returns 404.

### **Solution:** Configure server to handle client-side routing

## 📁 Files Created for Different Hosting Platforms

### 1. **Apache Servers** (Most shared hosting)
- **File:** `src/.htaccess`
- **Purpose:** Redirects all routes to `index.html`
- **Usage:** Upload this file to your web server root

### 2. **Netlify**
- **File:** `src/_redirects`
- **Purpose:** Netlify-specific redirect rules
- **Usage:** Deploy normally, Netlify will use this file automatically

### 3. **Vercel**
- **File:** `src/vercel.json`
- **Purpose:** Vercel-specific configuration
- **Usage:** Deploy normally, Vercel will use this file automatically

### 4. **Nginx Servers**
- **Configuration:** Add to your nginx.conf
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

## 🔧 Deployment Steps

### **Step 1: Build the Project**
```bash
npm run build
```

### **Step 2: Deploy the `dist` folder**
- Upload the entire `dist/business-website` folder contents to your web server
- Make sure to include the `.htaccess` file (for Apache)

### **Step 3: Test the Routes**
- Visit: `https://yourdomain.com/terms-conditions`
- Visit: `https://yourdomain.com/room-details/pg-accommodation`
- All routes should work properly

## 🌐 Platform-Specific Instructions

### **Netlify Deployment:**
1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist/business-website`
4. Deploy - the `_redirects` file will be automatically used

### **Vercel Deployment:**
1. Connect your GitHub repository to Vercel
2. Set build command: `npm run build`
3. Set output directory: `dist/business-website`
4. Deploy - the `vercel.json` file will be automatically used

### **Shared Hosting (cPanel, etc.):**
1. Build the project: `npm run build`
2. Upload all files from `dist/business-website` to your public_html folder
3. Make sure `.htaccess` file is uploaded
4. Test the routes

### **VPS/Dedicated Server:**
1. Install Node.js and npm
2. Clone your repository
3. Run `npm install`
4. Run `npm run build`
5. Configure your web server (Apache/Nginx) with the redirect rules
6. Point document root to `dist/business-website`

## ✅ Verification Checklist

After deployment, verify these URLs work:
- [ ] `https://yourdomain.com/` (Homepage)
- [ ] `https://yourdomain.com/terms-conditions` (Terms & Conditions)
- [ ] `https://yourdomain.com/room-details/pg-accommodation` (PG Details)
- [ ] `https://yourdomain.com/room-details/real-estate` (Real Estate Details)
- [ ] `https://yourdomain.com/room-details/land-deal` (Land Deal Details)
- [ ] `https://yourdomain.com/room-details/water-supply` (Water Supply Details)

## 🐛 Troubleshooting

### **If Terms & Conditions still doesn't work:**

1. **Check server configuration:**
   - Ensure redirect rules are properly configured
   - Verify `.htaccess` file is uploaded (for Apache)

2. **Check browser console:**
   - Open Developer Tools (F12)
   - Look for 404 errors in Network tab
   - Check for JavaScript errors in Console tab

3. **Test locally:**
   - Run `npm start` and test `http://localhost:4200/terms-conditions`
   - If it works locally, the issue is server configuration

4. **Alternative solution:**
   - Use hash routing instead of path routing
   - Change routes to use `#` (e.g., `#/terms-conditions`)

## 📞 Support

If you're still having issues after following this guide, please check:
1. Your hosting provider's documentation for SPA (Single Page Application) support
2. Whether your hosting plan supports `.htaccess` files
3. If there are any server-side restrictions on routing

---

**Note:** This guide covers the most common deployment scenarios. The key is ensuring your server redirects all routes to `index.html` so Angular can handle the routing client-side.
