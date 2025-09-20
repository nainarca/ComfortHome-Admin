# Hostinger Deployment Guide - Comfort Home Website

## 🚀 Two Solutions for Hostinger

I've provided **TWO solutions** - try them in order:

### **Solution 1: Hash Routing (Recommended for Hostinger)**
This uses `#` in URLs and works on ALL hosting providers.

### **Solution 2: Path Routing with .htaccess**
This uses clean URLs but requires server configuration.

---

## ✅ Solution 1: Hash Routing (Easiest)

### **What Changed:**
- URLs now use `#` symbol
- Example: `yourdomain.com/#/terms-conditions`
- Works on ALL hosting providers without configuration

### **Deployment Steps:**
1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Upload to Hostinger:**
   - Go to Hostinger hPanel → File Manager
   - Delete everything in `public_html` folder
   - Upload ALL contents from `dist/business-website` folder to `public_html`

3. **Test your website:**
   - Homepage: `https://yourdomain.com/`
   - Terms: `https://yourdomain.com/#/terms-conditions`
   - PG Details: `https://yourdomain.com/#/room-details/pg-accommodation`
   - Real Estate: `https://yourdomain.com/#/room-details/real-estate`
   - Land Deal: `https://yourdomain.com/#/room-details/land-deal`
   - Water Supply: `https://yourdomain.com/#/room-details/water-supply`

### **Advantages:**
- ✅ Works immediately on Hostinger
- ✅ No server configuration needed
- ✅ 100% reliable

### **Disadvantages:**
- URLs have `#` symbol
- Less SEO-friendly (but still works)

---

## ✅ Solution 2: Clean URLs with .htaccess

If you prefer clean URLs without `#`, try this:

### **Step 1: Revert to Path Routing**
Change this line in `src/app/app-routing.module.ts`:
```typescript
// Change this:
imports: [RouterModule.forRoot(routes, { useHash: true })]

// Back to this:
imports: [RouterModule.forRoot(routes)]
```

### **Step 2: Build and Deploy**
```bash
npm run build
```

### **Step 3: Upload with .htaccess**
- Upload ALL contents from `dist/business-website` to `public_html`
- Make sure `.htaccess` file is included

### **Step 4: Test Clean URLs**
- Terms: `https://yourdomain.com/terms-conditions`
- PG Details: `https://yourdomain.com/room-details/pg-accommodation`

### **If .htaccess doesn't work:**
Contact Hostinger support and ask them to:
1. Enable URL rewriting
2. Enable .htaccess file support
3. Configure Apache for Single Page Applications

---

## 🔧 Troubleshooting

### **Problem: Still getting 404 errors**
**Solution:** Use Solution 1 (Hash Routing) - it always works

### **Problem: Images not loading**
**Solution:** Check that `assets` folder is uploaded correctly

### **Problem: Payment popup not working**
**Solution:** Make sure all JavaScript files are uploaded

### **Problem: Terms page shows blank**
**Solution:** Check browser console for errors (F12 → Console tab)

---

## 📁 File Structure After Upload

Your `public_html` should look like this:
```
public_html/
├── index.html
├── .htaccess (for Solution 2)
├── main.[hash].js
├── polyfills.[hash].js
├── styles.[hash].css
├── runtime.[hash].js
└── assets/
    ├── images/
    │   ├── homepage/
    │   ├── services/
    │   ├── pg/
    │   ├── realestate/
    │   ├── land/
    │   ├── water/
    │   └── about/
    └── data/
        ├── real-estate.json
        └── pg-accommodation.json
```

---

## 🎯 Quick Test Checklist

After deployment, test these URLs:

### **Hash Routing (Solution 1):**
- [ ] `https://yourdomain.com/`
- [ ] `https://yourdomain.com/#/terms-conditions`
- [ ] `https://yourdomain.com/#/room-details/pg-accommodation`
- [ ] `https://yourdomain.com/#/room-details/real-estate`
- [ ] `https://yourdomain.com/#/room-details/land-deal`
- [ ] `https://yourdomain.com/#/room-details/water-supply`

### **Clean URLs (Solution 2):**
- [ ] `https://yourdomain.com/`
- [ ] `https://yourdomain.com/terms-conditions`
- [ ] `https://yourdomain.com/room-details/pg-accommodation`
- [ ] `https://yourdomain.com/room-details/real-estate`
- [ ] `https://yourdomain.com/room-details/land-deal`
- [ ] `https://yourdomain.com/room-details/water-supply`

---

## 💡 Recommendation

**Start with Solution 1 (Hash Routing)** because:
1. It works immediately on Hostinger
2. No server configuration needed
3. 100% reliable
4. You can always switch to clean URLs later

The `#` in URLs doesn't affect functionality - your website will work perfectly!

---

## 📞 Need Help?

If you're still having issues:
1. Check the browser console for errors (F12)
2. Verify all files are uploaded correctly
3. Try Solution 1 (Hash Routing) first
4. Contact Hostinger support if needed

**Your website will work perfectly with either solution!** 🚀
