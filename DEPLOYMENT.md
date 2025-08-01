# 🚀 Deploy to Render.com

This guide will help you deploy your Short Link Monitor application to Render.com.

## 📋 Prerequisites

1. **GitHub Account** - Your code needs to be in a GitHub repository
2. **Render.com Account** - Sign up at [render.com](https://render.com)
3. **Git Repository** - Your project should be pushed to GitHub

## 🔧 Step-by-Step Deployment

### Step 1: Prepare Your Repository

1. **Initialize Git** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit for Render deployment"
   ```

2. **Create GitHub Repository**:
   - Go to [GitHub.com](https://github.com)
   - Create a new repository
   - Push your code:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```

### Step 2: Deploy on Render.com

#### Option A: Using render.yaml (Recommended)

1. **Connect to GitHub**:
   - Go to [Render Dashboard](https://dashboard.render.com)
   - Click "New +" → "Blueprint"
   - Connect your GitHub account
   - Select your repository

2. **Automatic Deployment**:
   - Render will automatically detect the `render.yaml` file
   - Click "Apply" to deploy
   - Your app will be deployed automatically

#### Option B: Manual Setup

1. **Create New Web Service**:
   - Go to [Render Dashboard](https://dashboard.render.com)
   - Click "New +" → "Web Service"
   - Connect your GitHub repository

2. **Configure Service**:
   - **Name**: `short-link-monitor`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Choose your preferred plan (Free tier available)

3. **Environment Variables**:
   - `NODE_ENV`: `production`
   - `PORT`: `10000` (Render will override this)

4. **Deploy**:
   - Click "Create Web Service"
   - Wait for deployment to complete

## 🌐 After Deployment

### Get Your Live URL

Once deployed, Render will provide you with a URL like:
```
https://your-app-name.onrender.com
```

### Update Frontend URLs

The frontend will automatically use the correct domain, but you can verify by checking the generated short URLs.

## 🔍 Important Notes

### Database Persistence

- **SQLite Database**: The database file (`shortlinks.db`) will be created automatically
- **Data Persistence**: Data persists between deployments
- **Backup**: Consider backing up your database regularly

### Environment Variables

Your app uses these environment variables:
- `PORT`: Automatically set by Render
- `NODE_ENV`: Set to `production`

### Custom Domain (Optional)

1. **Add Custom Domain**:
   - Go to your service settings
   - Click "Custom Domains"
   - Add your domain
   - Update DNS records as instructed

## 🛠️ Troubleshooting

### Common Issues

1. **Build Fails**:
   - Check that all dependencies are in `package.json`
   - Verify Node.js version compatibility

2. **App Won't Start**:
   - Check logs in Render dashboard
   - Verify `startCommand` is correct

3. **Database Issues**:
   - Ensure SQLite is properly configured
   - Check file permissions

### View Logs

1. Go to your service in Render dashboard
2. Click "Logs" tab
3. Check for any error messages

## 📊 Monitoring

### Health Checks

- Render automatically checks your app at the root path (`/`)
- Ensure your app responds to GET requests at `/`

### Performance

- Monitor response times in Render dashboard
- Check resource usage
- Consider upgrading plan if needed

## 🔄 Continuous Deployment

### Automatic Deploys

- Every push to `main` branch triggers automatic deployment
- You can disable this in service settings

### Manual Deploys

- Go to your service dashboard
- Click "Manual Deploy" → "Deploy latest commit"

## 🎉 Success!

Your Short Link Monitor is now live on Render.com! 

### Test Your Deployment

1. **Create a short link** using your live URL
2. **Test the redirect** functionality
3. **Check analytics** to ensure tracking works
4. **Verify duplicate filtering** is working

### Share Your App

Your app is now accessible at:
```
https://your-app-name.onrender.com
```

## 🔧 Advanced Configuration

### Custom Build Commands

If you need custom build steps, modify `render.yaml`:
```yaml
buildCommand: npm install && npm run build
```

### Environment-Specific Settings

Add more environment variables as needed:
```yaml
envVars:
  - key: CUSTOM_VAR
    value: your_value
```

---

**🥇 Your Short Link Monitor is now deployed and ready to use!** 