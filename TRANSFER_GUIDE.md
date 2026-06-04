# SHACSES SYSTEM - PC TRANSFER QUICK GUIDE

**Status:** ✅ System verified ready for transfer  
**Date:** May 20, 2026

---

## 🚀 TRANSFER IN 5 STEPS

### Step 1: Create Backup (Current PC)
```powershell
# Copy everything to USB/External Drive
Copy-Item -Path "c:\Users\redjh\Desktop\SHACSES LATEST" `
  -Destination "E:\SHACSES-BACKUP" -Recurse
```

### Step 2: Install Node.js on New PC
- Download from: https://nodejs.org (LTS version recommended)
- Install with default settings
- Verify: Open PowerShell and type `node --version`

### Step 3: Copy Project to New PC
```powershell
# Option A: From USB
Copy-Item -Path "E:\SHACSES-BACKUP" -Destination "C:\SHACSES LATEST" -Recurse

# Option B: From network share
Copy-Item -Path "\\OriginalPC\Share\SHACSES LATEST" -Destination "C:\SHACSES LATEST" -Recurse
```

### Step 4: Install Dependencies
```powershell
# Navigate to folder
cd "C:\SHACSES LATEST"

# Install all npm packages
npm install
```

### Step 5: Start Server
```powershell
# Start the system
npm start

# Expected output:
# Enrollment database server running at http://localhost:3000
```

---

## 🌐 ACCESS THE SYSTEM

**URL:** http://localhost:3000  
**Default Login:**
- Username: `admin`
- Password: `admin123`

---

## 📋 WHAT GETS TRANSFERRED

✅ 13 HTML frontend pages  
✅ CSS styling  
✅ All JavaScript functionality  
✅ All enrollment records (enrollments.json)  
✅ All admin accounts (admin-accounts.json)  
✅ Node.js backend server  
✅ All npm dependencies  
✅ Logo and video assets  
✅ All documentation  

---

## ⚠️ IMPORTANT NOTES

1. **Port 3000 must be free** on the new PC
   - If occupied, edit `server.js` line 6: `const PORT = 3000;` → change to 3001, etc.

2. **Preserve folder structure** - Don't organize files differently

3. **Keep node_modules folder** - Contains all dependencies

4. **Data is file-based** - No database server needed (enrollments.json is the "database")

5. **Admin accounts are in admin-accounts.json** - Keep it in the root folder

---

## 🔍 VERIFY TRANSFER SUCCESS

After completing Step 5, check:

```powershell
# Test server endpoint
Invoke-WebRequest -Uri "http://localhost:3000" -UseBasicParsing

# Should return HTML (200 status)
```

Then:
1. Open http://localhost:3000 in browser
2. Login with admin / admin123
3. Verify you can see student records
4. Try adding a new enrollment to test database

---

## 📁 FILE CHECKLIST FOR TRANSFER

Before transferring, verify these files are included:

### Critical Files (MUST HAVE)
- ✅ server.js
- ✅ package.json
- ✅ enrollments.json
- ✅ admin-accounts.json
- ✅ node_modules/ (entire directory)

### HTML Pages (ALL 13)
- ✅ Home.html
- ✅ admin-dashboard.html
- ✅ admin-login.html
- ✅ final.html
- ✅ (and 8 others listed in verification report)

### Assets
- ✅ style.css
- ✅ sha_logo.png
- ✅ WELCOME BACK, BATCH 2026!.mp4

---

## 🆘 IF SOMETHING GOES WRONG

| Problem | Solution |
|---------|----------|
| "npm not found" | Reinstall Node.js |
| "Port already in use" | Edit server.js and change PORT variable |
| "Module not found" | Run `npm install` again |
| "Cannot connect to server" | Verify server started without errors |
| "Blank page" | Check browser console for errors (F12) |

---

## 💾 BACKUP STRATEGY

After successful transfer:

```powershell
# Create monthly backup
$date = Get-Date -Format "yyyy-MM-dd"
Copy-Item -Path "C:\SHACSES LATEST\enrollments.json" `
  -Destination "C:\SHACSES LATEST\Backups\enrollments_$date.json"
```

---

## ✅ POST-TRANSFER CHECKLIST

- [ ] Server starts without errors
- [ ] Browser can access http://localhost:3000
- [ ] Admin login works
- [ ] Can view student records
- [ ] Can create new enrollment
- [ ] Database persists data
- [ ] Logo displays correctly
- [ ] All pages load properly

---

## 📞 QUICK SUPPORT

**Server won't start?**
```powershell
# Check for errors
npm start

# Check if port is in use
netstat -ano | findstr :3000

# If in use, edit server.js and change PORT
```

**Data missing after transfer?**
- Verify enrollments.json was copied
- Server will auto-create it if missing (with empty data)

**Accounts missing after transfer?**
- Verify admin-accounts.json was copied
- Default account (admin/admin123) will still work

---

## 🎯 REMEMBER

- The system is **file-based** (no separate database server)
- **Port 3000** is where everything runs
- **Node.js must be installed** on the new PC
- **All files must be copied** including node_modules
- **System starts in seconds** with `npm start`

You're all set for transfer! 🚀

---

**Created:** May 20, 2026  
**System Status:** ✅ Ready for Transfer
