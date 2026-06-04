# SHACSES Online Deployment Guide (MongoDB + Railway)

## Status: Ready to Deploy ✅

Your system is now configured for MongoDB + Railway deployment. All code changes have been made. Follow these steps in order.

---

## STEP 1: MongoDB Atlas Setup (5 minutes)

### 1.1 Create MongoDB Atlas Account
1. Go to: https://www.mongodb.com/cloud/atlas
2. Click **"Register"** (top right)
3. Sign up with email, name, and password
4. Verify your email
5. Log in

### 1.2 Create Your First Cluster
1. Click **"Create"** button
2. Choose **M0 Sandbox** (Free tier) ✅
3. Choose region: **US-East** (recommended for speed)
4. Click **"Create Cluster"** (wait 2-3 minutes for creation)

### 1.3 Create Database User
1. Go to **"Security"** → **"Database Access"**
2. Click **"Add New Database User"**
3. **Username**: `shacses_admin` (or any username)
4. **Password**: Create a strong password (save this!)
5. Click **"Add User"**

### 1.4 Get Connection String
1. Go to **"Deployment"** → **"Clusters"**
2. Click **"Connect"** on your cluster
3. Choose **"Drivers"**
4. Select **Node.js** as driver
5. **Copy the connection string** (looks like):
   ```
   mongodb+srv://shacses_admin:PASSWORD@cluster.mongodb.net/?retryWrites=true&w=majority
   ```
6. **Replace `PASSWORD` with your actual password**
7. **Add `/shacses` at the end before the `?`**
   ```
   mongodb+srv://shacses_admin:PASSWORD@cluster.mongodb.net/shacses?retryWrites=true&w=majority
   ```

### 1.5 Setup Network Access
1. Go to **"Security"** → **"Network Access"**
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (temporary for development)
4. Click **"Confirm"**

**✅ MongoDB is now ready!**

---

## STEP 2: Test Locally with MongoDB (Optional but Recommended)

### 2.1 Update Your .env File
Edit `.env` in your SHACSES folder:
```
MONGODB_URI=mongodb+srv://shacses_admin:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/shacses?retryWrites=true&w=majority
NODE_ENV=development
PORT=3000
```

**Replace**:
- `shacses_admin` → your username
- `YOUR_PASSWORD` → your password
- `YOUR_CLUSTER` → your cluster name (e.g., `cluster0`)

### 2.2 Start the Server Locally
```bash
cd "c:\Users\redjh\Desktop\SHACSES LATEST"
npm start
```

You should see:
```
✓ Enrollment database server running on port 3000
✓ URL: http://localhost:3000
✓ Database: MongoDB Atlas (Online)
✓ API ready for enrollment submissions
```

### 2.3 Test the System
1. Open: http://localhost:3000
2. Click **"Enroll Now"** (on home page)
3. Fill out and submit a test enrollment
4. Go to **"Admin Dashboard"** 
5. Login with: `admin` / `admin123`
6. Verify the enrollment appears in the dashboard ✅

**Stop the server**: Press `Ctrl + C` in terminal

---

## STEP 3: Railway Deployment (10 minutes)

### 3.1 Prepare Your Code
1. Make sure `.env` is in `.gitignore` (it already is ✅)
2. Verify `server.js` starts with `require('dotenv').config();` ✅
3. All files are ready to push!

### 3.2 Create Railway Account
1. Go to: https://railway.app
2. Click **"Start for free"** or **"Sign up"**
3. Sign up with GitHub (recommended) or email
4. Verify your email

### 3.3 Create Railway Project
1. In Railway dashboard, click **"New Project"**
2. Choose **"Deploy from GitHub"** 
3. Select your SHACSES repository (or upload files manually)
   - **If you don't have a GitHub repo**: Click **"Deploy from Git URL"** and provide a repo URL, OR **"Deploy from Raw GitHub URL"** and paste your code

### 3.4 Configure Environment Variables
1. In your Railway project, click **"Variables"**
2. Add these variables:
   ```
   MONGODB_URI=mongodb+srv://shacses_admin:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/shacses?retryWrites=true&w=majority
   NODE_ENV=production
   ```
3. Click **"Save"**

### 3.5 Deploy
1. Railway will automatically deploy your code
2. Once deployed, you'll get a URL like: `https://shacses-production-xxxx.railway.app`
3. Click the URL to test your live site! ✅

---

## STEP 4: Verify Production Site

### 4.1 Test All Features
1. **Open your Railway URL**
2. Click **"Enroll Now"** and submit a test enrollment
3. Refresh the page - verify enrollment persists
4. Go to **"Admin Dashboard"**
5. Login with: `admin` / `admin123`
6. Verify:
   - Enrollments appear ✅
   - Charts display ✅
   - Filter works ✅
   - Export to CSV works ✅
   - Delete works ✅

### 4.2 Share Your Live Site
Your site is now live at the Railway URL! You can:
- Share the URL with students
- Update DNS/domain if you have one
- Monitor analytics in admin dashboard

---

## STEP 5: Ongoing Maintenance

### 5.1 Monitor Your Site
- Railway dashboard shows logs and resource usage
- MongoDB Atlas shows storage usage and connection stats

### 5.2 Backup Your Data (MongoDB)
1. In MongoDB Atlas, go to **"Deployment"** → **"Backup"**
2. Click **"Backup now"** to create snapshots
3. Set automatic backups to daily

### 5.3 Scale When Needed
- **MongoDB**: Free tier supports up to 512MB storage (enough for 10,000+ students)
- **Railway**: Free tier includes 5GB bandwidth/month
- Upgrade plans when usage grows

---

## Important Security Notes ⚠️

1. **Never commit `.env` to GitHub** (protected by `.gitignore` ✅)
2. **Never share your MongoDB password** publicly
3. **Whitelist IP addresses** in MongoDB for production
4. **Use strong passwords** for both MongoDB and admin accounts
5. **Enable HTTPS** on Railway (automatic ✅)

---

## Troubleshooting

### Site shows error on Railway
1. Check Railway logs (click project → view logs)
2. Verify `MONGODB_URI` is correct in Railway variables
3. Verify MongoDB firewall allows Railway IP (set to "Allow from anywhere" temporarily)
4. Restart the Railway deployment

### Enrollments not appearing
1. Verify MongoDB connection string is correct
2. Check that database user password doesn't contain special characters (if it does, URL encode it)
3. Verify network access is enabled in MongoDB

### Admin login fails
1. Credentials are stored in `admin-accounts.json` (file-based, not MongoDB yet)
2. Default login: `admin` / `admin123`
3. Check browser console for errors (F12)

---

## Next Steps

Once your site is live:
1. ✅ Share Railway URL with students
2. ✅ Monitor enrollments in admin dashboard
3. ✅ Backup data regularly in MongoDB
4. ✅ Monitor Railway usage

**Questions?** Check logs in Railway/MongoDB dashboards or review this guide.

**Your system is production-ready!** 🎉
