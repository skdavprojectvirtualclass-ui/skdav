# SKDAV SmartLearn - Setup & User Guide

## Project Overview

**SKDAV SmartLearn** is a modern, full-stack educational platform built with **React**, **TypeScript**, **Firebase Realtime Database**, and **Supabase Storage**. The platform facilitates seamless virtual learning experiences with real-time collaboration, test management, materials distribution, and attendance tracking.

---

## Technology Stack

- **Frontend**: React 19 + TypeScript + Vite
- **UI Framework**: Tailwind CSS + Lucide React Icons
- **Backend**: Firebase Realtime Database
- **Storage**: Supabase (for PDF, Video, and Assignment files)
- **Charts**: Recharts
- **Routing**: React Router v7
- **State Management**: Custom React Hooks + Firebase listeners
- **Build Tool**: Vite 6

---

## Features Implemented

✅ **Authentication & Access Control**
- Role-based login (Faculty & Student)
- Secure credential validation
- Session persistence with localStorage

✅ **Faculty Management**
- Add/Remove faculty members
- Branch-specific access control
- Faculty listing with search and filters

✅ **Student Management**
- Enroll students with unique IDs
- Assignment to branches and semesters
- Registration number tracking
- Bulk operations support

✅ **Subject Management**
- Create/Edit/Delete subjects per semester
- Dynamic curriculum management
- Multi-branch subject support

✅ **Live Classes**
- Real-time participant tracking
- Video/Audio capture with filters
- Screen sharing capabilities
- Picture-in-Picture mode
- Session recording
- Active participant list with Firebase real-time updates

✅ **Materials Management**
- Upload PDFs, Videos, and Assignments
- Supabase storage integration
- Branch and semester-specific distribution
- File management (add/delete)

✅ **Test Management**
- Create custom assessments
- Multiple choice questions
- Auto-generated test IDs
- Timed assessments
- Student test submission

✅ **Marks & Analytics**
- Score tracking per student
- Performance visualization
- Historical marks review
- Statistical insights

✅ **Attendance System**
- Real-time attendance marking
- Attendance reports (CSV export)
- Historical tracking
- Analytics dashboard

---

## Default Test Credentials

### Faculty Account
- **ID**: `DEV01`
- **Password**: `A209au91`
- **Branch**: IT
- **Role**: Faculty Admin

### Student Account
- **ID**: `IT001`
- **Password**: `IT@123`
- **Branch**: IT
- **Semester**: Semester 6
- **Registration**: 2024-001

---

## Getting Started

### Prerequisites
- Node.js 16+ and npm
- Firebase project with Realtime Database enabled
- Supabase project with Storage bucket created

### Installation

1. **Navigate to project directory**
   ```bash
   cd c:\Users\SKDAV\Downloads\skdav-smartlearn
   ```

2. **Install dependencies** (already done)
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   - Server runs on `http://localhost:3000/`

4. **Build for production**
   ```bash
   npm run build
   ```

---

## Firebase & Supabase Configuration

### Firebase Realtime Database
**Configuration** (Already configured in `services/firebaseRealtimeService.ts`):
- **Project ID**: skdav-smart-learn
- **Database URL**: https://skdav-smart-learn-default-rtdb.firebaseio.com
- **API Key**: AIzaSyAyHnDTlMAu9MVinZhaSqrusmSuPxU24d8

**Database Structure**:
```
├── users/{userId}
│   ├── id, name, role, branch, semester, passwordHash
├── subjects/{semester}[]
├── attendance/{branch}/{semester}/{date}/{userId}
├── activeSessions/{sessionKey}/{userId}
├── materials/{materialId}
├── tests/{testId}
├── marks/{userId}/{testId}
└── faculty/, students/ (metadata)
```

### Supabase Storage
**Configuration** (Already configured in `services/supabaseStorageService.ts`):
- **Project URL**: https://qehapvrdwtyeejeqoerz.supabase.co
- **Anon Key**: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

**Storage Buckets**:
- `materials/` - PDFs and Videos
- `assignments/` - Student submissions

---

## Application Workflows

### Faculty Workflow

1. **Login**
   - Go to login page
   - Select "Faculty" role
   - Enter: ID=`DEV01`, Password=`A209au91`
   - Select Branch: `IT`

2. **Dashboard**
   - View class statistics
   - Download attendance reports
   - See performance metrics

3. **Manage Students**
   - Click "ENROLL STUDENT"
   - Fill form: ID, Name, Password, Branch, Semester, Reg Number
   - Click "AUTHORIZE & REGISTER"

4. **Manage Faculty**
   - Add new faculty with branch assignment
   - Revoke access for existing faculty

5. **Manage Subjects**
   - Select semester
   - Add new subjects
   - Remove subjects from curriculum

6. **Upload Materials**
   - Click "ENCRYPT & UPLOAD"
   - Choose file or paste URL
   - Select type (PDF/Video/Assignment)
   - Specify branch and semester

7. **Create Tests**
   - Define semester, subject, topic
   - Add questions with 4 options each
   - Mark correct answer
   - Set timer (default: 15 minutes)
   - Publish assessment

8. **Live Class**
   - Click "BEGIN SESSION"
   - Camera and microphone activate automatically
   - Apply video filters if needed
   - Share screen with students
   - Record session (optional)
   - View active participants real-time

### Student Workflow

1. **Login**
   - Go to login page
   - Select "Student" role
   - Enter: ID=`IT001`, Password=`IT@123`

2. **Dashboard**
   - View personal attendance history
   - Check class statistics
   - See performance trends

3. **Join Live Class**
   - Click "JOIN CLASS"
   - Camera/Mic activate
   - Apply filters
   - View faculty and peers

4. **Access Materials**
   - Browse PDFs, Videos, Assignments
   - Filter by type
   - Download or view directly

5. **Take Tests**
   - View available assessments
   - Click "COMMENCE TEST"
   - Answer questions (A, B, C, D)
   - Submit before timer expires
   - View score immediately

6. **Check Analytics**
   - View score progression chart
   - See test-wise performance
   - Track average score

---

## Project Structure

```
skdav-smartlearn/
├── pages/
│   ├── Landing.tsx              # Home page
│   ├── Login.tsx                # Authentication
│   ├── Dashboard.tsx            # User dashboard
│   ├── LiveClass.tsx            # Video conferencing
│   ├── ManageStudents.tsx       # Student management
│   ├── ManageFaculty.tsx        # Faculty management
│   ├── ManageSubjects.tsx       # Curriculum management
│   ├── Materials.tsx            # Upload & view materials
│   ├── AITestGenerator.tsx      # Test creation
│   ├── StudentTests.tsx         # Take tests
│   └── Analytics.tsx            # Performance metrics
├── components/
│   └── Layout.tsx               # Navigation & layout
├── services/
│   ├── firebaseRealtimeService.ts  # Firebase DB operations
│   ├── supabaseStorageService.ts   # File upload/download
│   └── geminiService.ts             # (Placeholder)
├── hooks/
│   └── useRealtimeData.ts       # Custom React hooks for real-time data
├── types.ts                     # TypeScript interfaces
├── App.tsx                      # Router configuration
├── index.tsx                    # React entry point
├── index.html                   # HTML template
└── vite.config.ts               # Vite configuration
```

---

## API & Functions Reference

### Firebase Realtime Service

**Authentication**
- `login(id, password, branch?)` - Authenticate user

**Users**
- `getStudents(branch?, semester?)` - Fetch students
- `addStudent(student)` - Create student
- `removeStudent(id)` - Delete student
- `getFaculties()` - Fetch faculty list
- `addFaculty(faculty)` - Create faculty
- `removeFaculty(id)` - Delete faculty

**Subjects**
- `getSubjects(semester)` - Get subjects
- `addSubject(semester, subject)` - Add subject
- `removeSubject(semester, subject)` - Remove subject

**Live Sessions**
- `joinLiveClass(userId, branch, semester)` - Join session
- `leaveLiveClass(userId, branch, semester)` - Leave session
- `getActiveParticipants(branch, semester)` - Get participants

**Materials**
- `getMaterials(branch, semester)` - Get materials
- `addMaterial(material)` - Upload material
- `uploadToSupabase(file)` - Upload to Supabase

**Tests**
- `saveTest(test)` - Create test
- `getTests(semester?)` - Get tests

**Marks & Attendance**
- `saveMarks(userId, testId, score, total)` - Record marks
- `getMarks(userId)` - Get marks
- `markAttendance(...)` - Record attendance
- `getAttendanceHistory(userId)` - Get attendance
- `getAttendanceReport(branch, semester)` - Generate report

### Supabase Storage Service

- `uploadFile(bucket, path, file)` - Upload to bucket
- `uploadPDF(path, file)` - Upload PDF
- `uploadVideo(path, file)` - Upload video
- `uploadAssignment(path, file)` - Upload assignment
- `deleteFile(bucket, path)` - Delete file
- `getPublicUrl(bucket, path)` - Get download URL
- `downloadFile(bucket, path)` - Download file

### Custom Hooks

```tsx
// Real-time listeners
useActiveParticipants(branch, semester)
useMaterials(branch, semester)
useTests(semester)

// Data fetching
useStudents(branch?, semester?)
useFaculties()
useMarks(userId)
useAttendanceHistory(userId)

// Live class
useLiveClass(userId, branch, semester)

// Mutations
useAddStudent()
useRemoveStudent()
useAddFaculty()
useRemoveFaculty()
useSaveTest()
useSaveMarks()
```

---

## Troubleshooting

### Firebase Connection Issues
- Verify network connectivity
- Check Firebase project is active
- Confirm database rules allow read/write
- Check browser console for error messages

### Supabase Upload Failures
- Verify file size limits (usually 50MB)
- Check bucket exists and is configured
- Ensure CORS is enabled
- Verify API key has storage permissions

### Video/Audio Not Working
- Grant browser camera/microphone permissions
- Check if another app is using the device
- Try a different browser
- Disable hardware acceleration as a last resort

### Layout Issues
- Clear browser cache
- Hard refresh (Ctrl+Shift+R)
- Check Tailwind CSS is loaded
- Verify fonts are loaded from googleapis

### Login Fails
- Double-check ID and password (case-sensitive)
- Ensure correct role is selected
- Faculty must select a branch
- Clear localStorage: `localStorage.clear()`

---

## Advanced Features

### Real-Time Subscriptions
The app uses Firebase onValue listeners for:
- Active live class participants
- Materials updates
- Test availability
- Attendance records

### Video Filters
Available filters for live class:
- None (default)
- Blur
- Black & White
- Sepia
- Neon Edge
- Soft Focus

### Session Recording
Faculty can record sessions:
- Click checkbox before joining
- Recording starts automatically
- Download after session ends
- Stored locally in blob format

### CSV Export
- Attendance reports exportable as CSV
- Contains: Date, Reg#, Name, Status, Duration

---

## Security Considerations

⚠️ **Important**: This is a development/demo project.

For production:
1. **Never store plain-text passwords** - Use proper hashing (bcrypt)
2. **Use Firebase Authentication** instead of custom login
3. **Enable HTTPS** and secure cookies
4. **Implement JWT or session tokens**
5. **Add rate limiting** on API calls
6. **Use environment variables** for secrets
7. **Enable Firebase security rules** for database access
8. **Implement proper CORS** policies
9. **Add input validation** and sanitization
10. **Use password reset mechanisms**

---

## Performance Tips

- Materials are lazy-loaded
- Firebase listeners auto-cleanup on unmount
- Recharts optimize rendering for large datasets
- Tailwind is minified in production build
- Consider code-splitting for large pages

---

## Development Notes

### Adding New Pages
1. Create file in `pages/` directory
2. Export component as named export
3. Add route in `App.tsx`
4. Use `useNavigate()` for routing
5. Import styles from Tailwind

### Adding Firebase Operations
1. Add function to `firebaseRealtimeService.ts`
2. Add corresponding hook to `useRealtimeData.ts`
3. Use hook in your component
4. Handle loading and error states

### Adding Supabase Operations
1. Add function to `supabaseStorageService.ts`
2. Call from your component
3. Show progress feedback to user

---

## Support & Maintenance

For issues or improvements:
1. **Check console for errors** - F12 → Console tab
2. **Verify Firebase config** in firebaseRealtimeService.ts
3. **Check Supabase permissions** in storage settings
4. **Review database rules** - May be too restrictive

---

## Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

### Deploy to Vercel
```bash
npm i -g vercel
vercel
```

### Environment Variables (.env.local)
```
VITE_FIREBASE_API_KEY=your_api_key
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

---

## License & Credits

**Built with**: React, Firebase, Supabase, Tailwind CSS, Vite
**Designed for**: SKDAV Institution
**Version**: 1.0.0
**Last Updated**: February 2026

---

## Quick Start Commands

```bash
# Install dependencies
npm install firebase @supabase/supabase-js zustand

# Development server
npm run dev

# Production build
npm run build

# Preview build locally
npm run preview

# Check for TypeScript errors
tsc --noEmit
```

---

**Happy Learning! 🚀**
