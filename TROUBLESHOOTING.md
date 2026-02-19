# 🆘 Troubleshooting & Support Guide - SKDAV SmartLearn

**Last Updated:** Today  
**Version:** 1.0  

---

## ⚡ Quick Solutions

### Problem: "npm install" fails
```bash
# Clear cache
npm cache clean --force

# Remove node_modules and lock
rm -r node_modules package-lock.json

# Reinstall
npm install
```

### Problem: Port 5173 already in use
```bash
# Kill process on port 5173
# Windows:
netstat -ano | findstr :5173
taskkill /PID [PID] /F

# Or use different port:
npm run dev -- --port 3000
```

### Problem: "Cannot find module" error
```bash
# Problem likely: Missing @types package
npm install @types/[package-name] --save-dev

# Or reinstall all:
npm install
npm run build
```

---

## 🔐 Authentication Issues

### ❌ Login Failed: "User not found"
```
Symptoms:
- Login button doesn't respond
- Console shows: "User not found in database"
- Stuck on login page

Solutions:
1. Verify credentials:
   Faculty: DEV01 / A209au91 (with branch IT)
   Student: IT001 / IT@123
   
2. Check Firebase connection:
   Go to http://localhost:5173/#/debug-storage
   Click "RUN DIAGNOSTICS"
   Should show ✅ Connected to Supabase

3. Reset default users:
   - Go to Firebase Console
   - Delete /users path
   - Reload app (auto-initializes users)

4. Check browser console (F12):
   Look for Firebase errors
   Check network tab for failed API calls
```

### ❌ Login Failed: "Branch validation failed"
```
Symptoms:
- Faculty login shows: "Branch validation failed"
- Error in console: "Branch 'CS' not found"

Solution:
Faculty branch must exist in the branch enum:
Allowed branches: IT, CS, Mechanical, Civil, Electrical

Use: IT for testing
```

### ❌ Session expires after refresh
```
Symptoms:
- Login successful but redirects to login after page refresh
- localStorage cleared

Solution:
Check localStorage is enabled:
// In browser console:
localStorage.setItem('test', 'value')
localStorage.getItem('test')

If fails, browser blocking storage:
- Private browsing: Disable it
- Settings check: Allow local storage
```

---

## 🎥 WebRTC & Video Issues

### ❌ Camera not working
```
Symptoms:
- "Camera Permission Denied" error
- Black video screen
- "Failed to get camera stream"

Solutions:
1. Check browser permissions:
   Chrome: Address bar 🔒 > Permissions > Camera > Allow
   Firefox: Settings > Privacy > Camera > Allow
   Safari: System Preferences > Security > Camera

2. Check device:
   - Is another app using camera?
   - Close Zoom, Teams, other video apps
   - Unplug USB camera and retry built-in

3. Check browser console:
   F12 > Console tab
   Look for: DOMException: NotAllowedError
   
   Solution: Grant permission and try again

4. Try different browser:
   Chrome → Firefox → Safari
   (to identify browser-specific issue)

5. Hard restart camera:
   - Unplug USB camera
   - Or restart laptop
   - Retry login and live class
```

### ❌ Microphone not working
```
Symptoms:
- Other participant can't hear you
- Mic button shows "OFF" state
- "Permission denied for microphone"

Solutions:
1. Grant permission (same as camera steps above)

2. Check mic levels:
   Windows: Settings > Sound > Input > Microphone
   Mac: System Preferences > Sound > Input
   Linux: Audio settings

3. In app:
   Click mic icon toggle to ON (blue)
   Watch console for: "Audio track enabled"

4. Test mic:
   recordingToggle → STOP → EXPORT
   Download recording and check audio
```

### ❌ Remote video not showing
```
Symptoms:
- Faculty sees black box for student
- Student doesn't see faculty camera
- "Remote stream received" not in console

Solutions:
1. Check both users are in same session:
   Browser console should show:
   "✅ Student joined live class"
   "🔌 Initializing WebRTC"
   
2. Verify Firefox/Chrome compatibility:
   Both browsers should be Chromium-based or both Firefox
   (Edge/Chrome/Brave = ok; Chrome + Firefox = may have issues)

3. Check ICE servers:
   Console should show:
   "⚙️ ICE server: stun.l.google.com:19302"

4. Check internet connection:
   Open: https://www.speedtest.net/
   Need: ≥2 Mbps upload/download

5. Check firewall:
   WebRTC uses UDP ports
   Your firewall may block P2P connections
   Try: Disable Windows Defender Firewall temporarily
   (for testing only!)

6. Restart connection:
   Student: Leave class and rejoin
   Faculty: Stop and restart session
```

### ❌ WebRTC not initiating
```
Symptoms:
- No offer/answer in console logs
- WebRTC state remains "disconnecting"
- Never reaches "connected"

Solutions:
1. Check browser console for errors
2. Verify Firebase Realtime DB rules allow writes
3. Check internet speed (minimum 2 Mbps)
4. Try: Cloud Firewall disabled (testing only)
5. If still fails: Use backup: Let me know!
```

---

## 💾 Storage Issues

### ❌ Recording upload failing
```
Symptoms:
- "Upload to Supabase failed" message
- Recording stuck in local IndexedDB
- Supabase URL not generated

Solutions:
1. Go to: http://localhost:5173/#/debug-storage
   Click "RUN DIAGNOSTICS"
   
   Should show ✅ for:
   - Connection: Connected to Supabase
   - Buckets: materials, assignments, recordings exist

2. If buckets missing:
   Go to Supabase console
   Storage > Create new bucket
   Name: materials, assignments, recordings
   Make sure is PRIVATE (not public)

3. If still failing:
   Check API key in supabaseStorageService.ts:
   ```typescript
   const SUPABASE_ANON_KEY = 'your-anon-key-here'
   ```
   This must match Supabase project settings

4. Check network:
   DevTools > Network tab
   Record and find Supabase requests
   Check if they get 200 OK or error responses

5. Fallback works:
   Even if Supabase fails, recording saved locally
   Go to: http://localhost:5173/#/debug-storage
   See all local recordings
```

### ❌ Material upload failed
```
Symptoms:
- "Upload failed" notification
- File doesn't appear in Materials list
- Supabase returns error

Solutions:
1. Check file format:
   PDF: < 50 MB
   Video: < 500 MB
   Document: < 100 MB

2. Check Supabase buckets:
   Console > Storage > Check materials bucket exists
   Create if missing

3. Check permissions:
   Go to Supabase > Authentication
   Verify user policies allow uploads

4. Retry upload:
   Refresh page
   Try uploading same file again
   Check if works

5. Use IndexedDB fallback:
   Local storage stores files automatically
   Check: http://localhost:5173/#/debug-storage
   All uploaded files listed there
```

### ❌ Recording not appearing in downloads
```
Symptoms:
- Record session but "EXPORT MP4" button doesn't work
- Recording not in IndexedDB
- Console shows: "No recording found"

Solutions:
1. Check recording actually stopped:
   Make sure you clicked "STOP" button
   Not just left the page

2. Check IndexedDB:
   DevTools > Application > IndexedDB > recordings
   Should see recorded files

3. Check local storage:
   DevTools > Application > Local Storage > videoblob
   Verify size > 0 bytes

4. Try manual download:
   Check URL bar for download icon
   Or check Downloads folder

5. Record again:
   Start new recording
   Make 10 second video (to ensure data)
   Stop and download
```

---

## 📊 Dashboard Issues

### ❌ Dashboard shows "0" for all stats
```
Symptoms:
- Total Students: 0
- Attendance Avg: 0%
- Class Average: 0

Solutions:
1. Check if logged in as Faculty:
   Faculty can see stats
   Student dashboard may show different data

2. Verify students exist:
   Go to Manage Students
   Check if students listed there

3. Check Firebase data:
   Console should show: "✅ Fetching statistics..."
   After 2 seconds: "✅ Statistics fetched"

4. If stuck on "Loading...":
   Dashboard stats refresh every 30 seconds
   Wait 30 seconds
   If still loading → database connectivity issue
   Check debug-storage page

5. Refresh page:
   F5 to hard refresh
   Wait 30 seconds for stats update
```

### ❌ Dashboard shows "⏳ SYNCING" forever
```
Symptoms:
- Yellow pulsing indicator "⏳ SYNCING"
- Doesn't change to "✅ LIVE"

Solutions:
1. Check internet connection:
   https://www.speedtest.net/

2. Wait longer:
   Stats update every 30 seconds
   Count down and watch

3. Check Firebase:
   Go to debug-storage
   Run diagnostics
   Ensure Firebase connected

4. Restart:
   Refresh page: F5
   Re-login
   Check dashboard again

5. If still failing:
   Check browser console for errors
   Report with console logs
```

### ❌ Charts not showing data
```
Symptoms:
- Attendance chart shows empty graph
- No bars or lines visible
- "No data available" message

Solutions:
1. Check you're on Dashboard page
   Other pages may not show charts

2. Data needs attendance records:
   Have faculty record attendance for students
   Charts auto-update

3. Wait for data:
   First time, no historical data exists
   Record attendance once
   Chart updates after 30 second refresh

4. Check permissions:
   Are you Faculty?
   Students see different dashboard

5. Hard refresh:
   Ctrl+Shift+Delete (Chrome)
   Clear cache and cookies
   Reload page
```

---

## 🔧 Build & Compilation Issues

### ❌ Build fails with TypeScript errors
```
Symptoms:
- npm run build fails
- Errors about type mismatches

Solutions:
1. Check exact error message:
   Run: npm run build 2>&1 | grep error
   
2. Common TypeScript errors:
   
   ❌ "Cannot find module '@firebase/app'"
   Solution: npm install @firebase/app
   
   ❌ "Property 'xyz' does not exist on type 'User'"
   Solution: Check types.ts for correct interface
   
   ❌ "Argument of type 'string' is not assignable to parameter of type 'User'"
   Solution: Pass object not string:
   // Bad: addStudent('IT001')
   // Good: addStudent({ userId: 'IT001', ... })

3. Clean rebuild:
   rm -rf node_modules package-lock.json dist
   npm install
   npm run build

4. Check Node version:
   node --version
   Should be 16+ (18+ recommended)
   If old: Update from nodejs.org
```

### ❌ Build succeeds but app crashes
```
Symptoms:
- npm run build completes
- npm start fails
- Or Vercel deployment fails

Solutions:
1. Check browser console:
   F12 > Console tab
   Look for red errors when app loads

2. Try dev mode:
   npm run dev
   Does dev mode work?
   If yes: production-specific config issue

3. Check environment:
   npm run build
   Only works on Node 16+
   Check: node --version

4. Memory issue:
   npm run build --max-old-space-size=4096
   (allocate more RAM to build process)
```

---

## 🌐 Network & Deployment Issues

### ❌ App works locally but fails on production
```
Symptoms:
- npm run dev works
- Deployed to Vercel/Netlify fails
- "Cannot connect to Firebase"

Solutions:
1. Check environment variables:
   Vercel > Project > Settings > Environment Variables
   Add all VITE_* variables:
   - VITE_FIREBASE_API_KEY
   - VITE_SUPABASE_URL
   - VITE_SUPABASE_KEY
   (Currently hardcoded in code)

2. Check CORS:
   If deployed on yourdomain.com
   But Firebase backend different domain
   → CORS error likely
   
   Solution: Firebase should allow cross-origin requests

3. Test live URL directly:
   https://yourdomain.com
   Open DevTools > Network
   Check if API calls return 200 OK or errors

4. Check regional availability:
   Firebase available in your region?
   Supabase endpoint accessible?
```

### ❌ WebRTC fails on production but works locally
```
Symptoms:
- Works on http://localhost:5173
- Fails on https://yourdomain.com
- "P2P connection failed"

Solutions:
1. HTTPS requirement:
   WebRTC requires HTTPS on production
   Must be https://yourdomain.com NOT http://
   Vercel/Netlify provide free SSL

2. Check STUN servers:
   stun.l.google.com:19302 should work
   But firewall may block on production server

3. Add backup STUN server:
   Edit: webrtcService.ts
   Add:
   ```typescript
   iceServers: [
     { urls: 'stun:stun.l.google.com:19302' },
     { urls: 'stun:stun1.l.google.com:19302' }
   ]
   ```

4. Use TURN server:
   For added reliability
   Consider: https://www.twilio.com/webrtc/media-relay
```

---

## 📱 Browser-Specific Issues

### ❌ Works in Chrome but not Firefox
```
Symptoms:
- Chrome: Works perfectly
- Firefox: Video doesn't load or lag

Solutions:
1. Check Firefox WebRTC settings:
   Type: about:config
   Search: media.peerconnection
   Ensure enabled (true)

2. Firefox extension blocking:
   Disable uBlock Origin, privacy extensions
   Try in private window

3. Update Firefox:
   Firefox > Help > About Firefox
   Should auto-update
   If not: Download latest from mozilla.org

4. Clear Firefox cache:
   History > Recent History > Clear Everything
   Reload app
```

### ❌ Works on desktop but not mobile
```
Symptoms:
- Desktop: Camera, WebRTC work
- Mobile (iPhone/Android): Fails

Limitations:
1. iPhone Safari has limited WebRTC support
2. Android Chrome better than Safari
3. Mobile Safari doesn't support MediaRecorder

Solutions:
1. Use Android Chrome instead of Safari
2. Mobile camera access needs HTTPS
3. Microphone may require app permissions
   Settings > Apps > Browser > Microphone > Allow

4. For better mobile support:
   Consider: React Native app
   Or Progressive Web App (PWA)
```

### ❌ Safari (Mac) video not working
```
Symptoms:
- Chrome/Firefox work
- Safari: Black video or permission errors

Solutions:
1. Grant permissions:
   Safari > Preferences > Websites > Camera
   Set to "Allow"

2. Update Safari:
   Mac > System Preferences > Software Update

3. Check macOS version:
   WebRTC needs macOS 10.15+

4. Try alternative:
   Use Chrome or Firefox on Mac instead
```

---

## 🐛 Performance & Optimization Issues

### ❌ App runs slowly
```
Symptoms:
- Buttons take time to respond
- Recording and upload slow
- Dashboard updates lag

Solutions:
1. Check internet speed:
   https://www.speedtest.net/
   Need: ≥5 Mbps for smooth operation

2. Reduce browser load:
   Close other tabs
   Close other apps
   Restart browser

3. DevTools Performance Check:
   F12 > Performance tab
   Record 5 seconds
   Analyze: Look for red bars
   
4. Check CPU/Memory:
   Windows: Ctrl+Shift+Esc (Task Manager)
   Mac: Activity Monitor
   Kill unnecessary processes

5. Optimize code:
   Potential improvements in useRealtimeData.ts
   Reduce polling frequency
   Or implement aggressive caching
```

### ❌ IndexedDB storage full
```
Symptoms:
- "QuotaExceededError" when saving recording
- LocalStorage not working
- App becomes slow

Solutions:
1. Check storage used:
   F12 > Application > Storage
   See: "Indexed DB" with size

2. Clear recordings:
   Go to: http://localhost:5173/#/debug-storage
   Delete old recordings you don't need

3. Upload to Supabase:
   Old recordings should upload to cloud
   Then delete locally

4. Clear entire browser storage:
   F12 > Application > Clear site data
   Warning: Logs you out

5. Check available space:
   Typical limit: 50 MB per site
   Better to keep < 30 MB used
```

---

## 🔍 Debugging Techniques

### Enable verbose logging
```javascript
// In browser console (F12):
localStorage.setItem('DEBUG', 'true')
location.reload()

// Now all operations log to console
// Look for: ✅ SUCCESS or ❌ ERROR prefixes
```

### Monitor Firebase in real-time
```javascript
// In firebaseRealtimeService.ts, uncomment:
console.log('✅ Database operation succeeded:', result)

// Or use Firebase Console:
// 1. Go to https://console.firebase.google.com
// 2. Select project: skdav-smartlearn-8d34a
// 3. Realtime Database > Data
// 4. Watch data change in real-time
```

### Monitor WebRTC connection
```javascript
// In browser console:
// Watch for:
console.log('📤 Created SDP offer')
console.log('🔌 ICE candidate found')
console.log('✅ Peer connection established')
console.log('📹 Remote stream received')
```

### Check storage usage
```javascript
// In browser console:
// See IndexedDB storage:
navigator.storage.estimate().then(estimate => {
  console.log(`Used: ${estimate.usage} bytes`)
  console.log(`Quota: ${estimate.quota} bytes`)
})
```

### Test specific functions
```javascript
// In browser console, test Firebase:
firebaseRealtimeService.login('IT001', 'IT@123')
  .then(result => console.log('✅ Login success:', result))
  .catch(error => console.error('❌ Login failed:', error))

// Test Supabase:
supabaseStorageService.testConnection()
  .then(connected => console.log('Connected:', connected))
```

---

## 📞 Getting Help

### Collect diagnostic information
Before reporting issue, collect:
```
1. Browser: [Chrome/Firefox/Safari]
2. OS: [Windows/Mac/Linux]
3. Steps to reproduce: [exact steps]
4. Expected behavior: [what should happen]
5. Actual behavior: [what actually happened]
6. Console errors: [F12 > Console > copy errors]
7. Network errors: [F12 > Network > copy fails]
8. Screenshots: [take screenshot of issue]
```

### Check existing issues
1. GitHub Issues page
2. Project documentation
3. Stack Overflow (WebRTC issues)
4. Firebase documentation

### Create detailed bug report
**Title:** [Brief description]
**Environment:** Browser, OS, version
**Steps to Reproduce:** 1. 2. 3.
**Expected:** X
**Actual:** Y
**Console output:** [paste logs]
**Screenshots/Video:** [attach files]

---

## ✅ Verification Checklist

After troubleshooting, verify:
- [ ] App loads without errors
- [ ] Can login with test credentials
- [ ] Dashboard displays data
- [ ] Camera/mic permissions work
- [ ] WebRTC connects between users
- [ ] Recording starts and stops
- [ ] Material uploads successfully
- [ ] No console errors (F12)
- [ ] Network requests succeed (green status)
- [ ] All buttons responsive

If all checks pass: ✅ **System operational!**

---

**Still stuck? Contact support with diagnostic information above.** 🆘

