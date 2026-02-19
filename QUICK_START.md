# ⚡ Quick Start Guide - SKDAV SmartLearn

## 🎯 Prerequisites

✅ Node.js 16+ installed  
✅ npm installed  
✅ Modern browser (Chrome, Firefox, Safari, Edge)  

## 🚀 Getting Started (30 seconds)

### 1. Install Dependencies
```bash
cd skdav-smartlearn
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

**Output:** `VITE v6.2.0 ready in XXX ms → Local: http://localhost:5173/`

### 3. Open Browser
```
http://localhost:5173
```

---

## 👥 Login Credentials

### 👨‍🏫 Faculty Account
```
Portal: Faculty Portal (from landing page)
User ID: DEV01
Password: A209au91
Branch: IT (required)
```

### 👨‍🎓 Student Account
```
Portal: Student Portal (from landing page)
User ID: IT001
Password: IT@123
(No branch selection required)
```

---

## 📱 First Time User Flows

### As Faculty (DEV01)

1. **Login**
   - Click "Faculty Portal"
   - Enter: `DEV01` / `A209au91` / `IT`
   - ✅ Redirected to Dashboard

2. **Explore Dashboard**
   - See real-time stats:
     - Total Students
     - Attendance Average
     - Class Average
   - View attendance chart
   - Download attendance report (CSV)

3. **Start Live Class**
   - Click "Live Class"
   - Select: Semester 6, Cloud Computing (or other subject)
   - Click "LAUNCH CLASSROOM"
   - Camera and mic activate
   - Recording button appears (REC)

4. **Upload Materials**
   - Click "Materials"
   - Upload PDF/Video/Assignment
   - Automatically synced to Supabase

5. **Manage Students**
   - Click "Manage Students"
   - View IT Semester 6 students
   - Add new student or remove existing

### As Student (IT001)

1. **Login**
   - Click "Student Portal"
   - Enter: `IT001` / `IT@123`
   - ✅ Redirected to Dashboard

2. **View Dashboard**
   - See personal attendance
   - View class analytics
   - Check marks/scores

3. **Join Live Class**
   - Click "Live Class"
   - Click "JOIN CLASSROOM"
   - View faculty's camera feed
   - Mic and camera work bidirectionally (WebRTC)

4. **View Materials**
   - Click "Materials"
   - Download uploaded resources

5. **Take Tests**
   - Click "Student Tests"
   - Select test and answer questions
   - Submit for grading

---

## 🔧 Common Tasks

### Check Service Status
```
Navigate to: http://localhost:5173/#/debug-storage

Then click "RUN DIAGNOSTICS"
✅ Should see green checkmarks for:
   - Connection: Connected to Supabase
   - Materials bucket: EXISTS
   - Assignments bucket: EXISTS
```

### View Realtime Data
Open **Browser Console** (F12) and watch logs:
```
✅ Total students: 1
✅ Attendance avg: 92
✅ Class average: 84.5
🔌 WebRTC Initializing...
📥 Remote stream received
```

### Clear Local Data
```javascript
// In browser console:
localStorage.clear()
sessionStorage.clear()
location.reload()
```

---

## 📊 Available Pages

| Route | Role | Purpose |
|-------|------|---------|
| `/` | Any | Landing page |
| `/login?role=Faculty` | Any | Faculty login |
| `/login?role=Student` | Any | Student login |
| `/dashboard` | Faculty/Student | Main dashboard |
| `/live-class` | Faculty/Student | Live classroom |
| `/materials` | Faculty/Student | Upload/view materials |
| `/student-tests` | Student | Take tests |
| `/manage-students` | Faculty | Manage student list |
| `/manage-faculty` | Faculty | Manage faculty |
| `/manage-subjects` | Faculty | Add/remove subjects |
| `/debug-storage` | Any | Supabase diagnostics |

---

## 🎥 Recording Workflow

### Starting a Recording
```
1. Faculty starts live class
2. Click "REC" button
3. Recording starts (red button animates)
4. Camera feed recorded
```

### Saving & Uploading
```
1. Faculty clicks "STOP"
2. Two things happen:
   a. Saves to local IndexedDB (instant)
   b. Uploads to Supabase in background ⏳
3. Upload status shown at top:
   ⏳ "Uploading to cloud storage..."
   ✅ "Recording synced to Supabase Cloud Storage"
```

### Downloading Recording
```
1. After STOP, "EXPORT MP4" button appears
2. If cloud upload complete:
   - Shows "DOWNLOAD CLOUD" (green)
   - Downloads from Supabase
3. If local only:
   - Shows "EXPORT MP4" (emerald)
   - Downloads from IndexedDB
```

---

## 🌐 WebRTC (Peer-to-Peer Video)

### How It Works
```
1. Faculty starts live class
2. Student joins
3. Firebase signals peer discovery
4. Both negotiate P2P connection
5. Video streams exchange directly (not through server)
6. "Remote stream received" appears in console
7. Faculty sees student's video in sidebar
```

### Troubleshooting WebRTC

**If student doesn't see faculty:**
- Check browser console for errors
- Allow camera/mic permissions
- Check internet connection
- Refresh page

**If recording is blank:**
- Ensure camera is on (blue camera icon)
- Try different filter
- Refresh and rejoin

---

## 🛠️ Development Tasks

### Build for Production
```bash
npm run build
```
Output: `dist/` folder ready for deployment

### Preview Production Build
```bash
npm run preview
```

### Check for Errors
```bash
npm run build 2>&1 | grep error
```

---

## 📋 Data Sources

All real-time data comes from:

| Data | Source | Location |
|------|--------|----------|
| Users | Firebase | `REALTIME_DATABASE/users` |
| Attendance | Firebase | `REALTIME_DATABASE/attendance` |
| Materials | Supabase | `storage.materials/` |
| Recordings | Supabase + IndexedDB | `storage.recordings/` + `IndexedDB` |
| Tests | Firebase | `REALTIME_DATABASE/tests` |
| Marks | Firebase | `REALTIME_DATABASE/marks` |
| Live Sessions | Firebase | `REALTIME_DATABASE/activeSessions` |
| WebRTC Signals | Firebase | `REALTIME_DATABASE/webrtc` |

---

## 🔍 Debugging Tips

### Enable Verbose Logging
```javascript
// In browser console:
localStorage.setItem('DEBUG', 'true')
location.reload()
```

### Monitor Firebase Calls
```javascript
// Browser console shows:
✅ [Supabase] Starting upload
📤 Created and set local offer
🔌 Initializing WebRTC
📹 Remote stream received
✅ Recording saved locally
```

### Check Memory/Storage
```javascript
// Browser console:
console.log('IndexedDB storing recordings...')
// Materials > right-click > Inspect > Application > IndexedDB > recordings
```

---

## ⚡ Pro Tips

1. **Multi-browser testing:**
   ```bash
   # Faculty on one browser, Student on another
   # Open http://localhost:5173 in two windows
   # Login as different roles
   # Test WebRTC between tabs
   ```

2. **Offline testing:**
   - Download materials first
   - Go offline (DevTools > Network > Offline)
   - Recording still works (saves locally)
   - When online, auto-syncs to Supabase

3. **Performance monitoring:**
   ```
   DevTools → Performance tab
   Record session
   Replay and analyze
   ```

---

## 🆘 Troubleshooting

### "Connection failed"
```
✓ Check Firebase config in firebaseRealtimeService.ts
✓ Verify internet connection
✓ Check Firebase console for database permissions
```

### "Camera not working"
```
✓ Check browser permissions (Settings > Privacy)
✓ Ensure no other app is using camera
✓ Try different camera in dropdown
✓ Refresh page and retry
```

### "Upload failed"
```
✓ Go to /debug-storage page
✓ Click "RUN DIAGNOSTICS"
✓ Check if buckets exist in Supabase
✓ Verify bucket names: "materials", "assignments", "recordings"
```

### "WebRTC not connecting"
```
✓ Both users should see each other in participant list
✓ Check browser console for "Remote stream received"
✓ Verify both on same branch/semester
✓ Check internet (STUN servers need connectivity)
```

---

## 📞 Support

Check logs for detailed errors:
- **Browser Console** (F12): Real-time logs
- **Network Tab** (F12): API calls
- **Application** Tab (F12): Storage, IndexedDB

---

## ✅ You're Ready!

Everything is configured and ready to use. Just run:

```bash
npm run dev
```

Then open: **http://localhost:5173**

Happy teaching and learning! 🎓
