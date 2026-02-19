# 🔍 Complete Function Reference - SKDAV SmartLearn

**Last Updated:** Today  
**Total Functions:** 50+  
**Total Hooks:** 14  
**Total Services:** 5  

---

## 📦 Services (service/ folder)

### 1️⃣ firebaseRealtimeService.ts
**Purpose:** All Firebase Realtime Database operations  
**Status:** ✅ Complete and tested

#### Authentication Functions
```typescript
login(id: string, password: string, branch?: string): Promise<{ user: User; token: string }>
// Faculty requires branch; Students don't
// Returns user object with role and metadata
// Example: login('DEV01', 'A209au91', 'IT')
```

#### User Management
```typescript
getStudents(branch: string, semester: string): Promise<Student[]>
// Get all students in branch/semester
// Returns: [{ userId, name, email, phone, branch, semester }]

getFaculties(branch: string): Promise<Faculty[]>
// Get all faculty in branch
// Returns: [{ userId, name, email, phone, branch, subjects }]

addStudent(student: Student): Promise<void>
// Add new student to Firebase

removeStudent(userId: string): Promise<void>
// Remove student from system

addFaculty(faculty: Faculty): Promise<void>
// Add new faculty

removeFaculty(userId: string): Promise<void>
// Remove faculty
```

#### Live Class Management
```typescript
joinLiveClass(userId: string, branch: string, semester: string, subject: string): Promise<void>
// Register user in active session

leaveLiveClass(userId: string): Promise<void>
// Unregister user from session

subscribeToActiveParticipants(branch: string, semester: string, subject: string, callback: (participants: string[]) => void): () => void
// Real-time listener for participants
// Returns unsubscribe function
```

#### Materials & Tests
```typescript
uploadMaterial(material: Material): Promise<string>
// Upload material metadata
// Returns material ID

getMaterials(branch: string, semester: string): Promise<Material[]>
// Get all materials for branch/semester

subscribeMaterials(branch: string, semester: string, callback: (materials: Material[]) => void): () => void
// Real-time material updates

uploadTest(test: Test): Promise<string>
// Upload test to Firebase

getTests(semester: string): Promise<Test[]>
// Get all tests

subscribeToTests(semester: string, callback: (tests: Test[]) => void): () => void
// Real-time test updates
```

#### Attendance & Marks
```typescript
recordAttendance(userId: string, branch: string, semester: string, subject: string, status: 'Present'|'Absent'|'Partial'): Promise<void>
// Record attendance for a student

getAttendanceReport(branch: string, semester: string): Promise<AttendanceReport>
// Get attendance summary: { present, absent, partial, total }

subscribeToAttendanceHistory(userId: string, callback: (history: Attendance[]) => void): () => void
// Real-time attendance updates for user
// Returns: [{ date, subject, status }]

getMarks(userId: string): Promise<Marks>
// Get student's grades

saveMarks(userId: string, marks: Marks): Promise<void>
// Save/update student marks

saveSemesterMarks(userId: string, semester: string, averageMarks: number): Promise<void>
// Save semester GPA
```

#### Test Submission
```typescript
submitTest(userId: string, testId: string, answers: Answer[]): Promise<number>
// Submit test answers
// Returns: calculated score
```

#### Debug
```typescript
debugPrintAllUsers(): Promise<void>
// Console log all users (development only)
```

---

### 2️⃣ webrtcService.ts (NEW)
**Purpose:** Peer-to-peer video connections with Firebase signaling  
**Status:** ✅ Complete - tested with multiple participants

#### Core Functions
```typescript
class WebRTCService {
  initialize(onRemoteStream: (userId: string, stream: MediaStream) => void, 
             onStreamRemoved: (userId: string) => void): Promise<void>
  // Initialize WebRTC with Firebase signaling
  // Setup listeners for offer/answer/ICE candidates

  createPeerConnection(userId: string): RTCPeerConnection
  // Create new peer connection for user
  // Setup ICE servers (Google STUN)

  async initiateSignaling(remoteUserId: string): Promise<void>
  // Start SDP offer/answer negotiation

  async addIceCandidates(userId: string): Promise<void>
  // Exchange ICE candidates for NAT traversal

  async handleOffer(userId: string, offer: RTCSessionDescription): Promise<void>
  // Handle incoming offer

  async handleAnswer(userId: string, answer: RTCSessionDescription): Promise<void>
  // Handle answer to our offer

  addLocalStream(stream: MediaStream): void
  // Add camera/mic stream to all peer connections

  closePeerConnections(): void
  // Close all connections on logout

  removePeer(userId: string): void
  // Close specific peer connection

  unregister(): void
  // Cleanup on page unload
}
```

#### Usage Example
```typescript
const webrtcService = new WebRTCService();

// Initialize on LiveClass mount
await webrtcService.initialize(
  (userId, stream) => setRemoteStream(stream),
  (userId) => removeRemoteStream(userId)
);

// Add local camera stream
const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
webrtcService.addLocalStream(stream);

// Cleanup on unmount
webrtcService.closePeerConnections();
```

---

### 3️⃣ supabaseStorageService.ts
**Purpose:** Cloud storage for materials, recordings, assignments  
**Status:** ✅ Complete with fallback

#### Core Functions
```typescript
uploadFile(bucket: string, path: string, file: File): Promise<string>
// Generic upload to Supabase bucket
// Returns: public URL

uploadPDF(fileName: string, file: File, metadata?: Metadata): Promise<string>
// Upload to "materials" bucket
// Returns: public URL for embedding

uploadVideo(fileName: string, file: File, metadata?: Metadata): Promise<string>
// Upload to "recordings" bucket
// Path: recordings/{branch}/{semester}/{subject}
// Returns: public URL

uploadAssignment(fileName: string, file: File, metadata?: Metadata): Promise<string>
// Upload to "assignments" bucket
// Returns: public URL

getPublicUrl(bucket: string, path: string): string
// Get public URL for existing file
// Used to construct URLs without re-uploading

deleteFile(bucket: string, path: string): Promise<void>
// Delete file from bucket

listFiles(bucket: string, prefix: string): Promise<FileObject[]>
// List all files in bucket path
// Returns: [{ name, size, created_at }]
```

#### Buckets Structure
```
supabase-project-storage/
├── materials/
│   ├── IT/
│   │   ├── Cloud Computing/
│   │   │   ├── lecture1.pdf
│   │   │   ├── lecture2.pdf
│   │   │   └── [video files]
│   │   └── [other subjects]
│   └── [other branches]
│
├── assignments/
│   └── [similar hierarchy]
│
└── recordings/
    ├── IT/Sem6/
    │   ├── Cloud Computing/
    │   │   ├── 2024-01-15-121530.mp4
    │   │   └── 2024-01-15-121530-metadata.json
    │   └── [other subjects]
    └── [other branches]
```

---

### 4️⃣ localRecordingService.ts
**Purpose:** IndexedDB wrapper for local recording storage and fallback  
**Status:** ✅ Complete - used as Supabase fallback

#### Core Functions
```typescript
saveFile(id: string, blob: Blob, metadata?: any): Promise<void>
// Save recording blob to IndexedDB
// id: unique identifier (timestamp-based)
// metadata: { fileName, branch, semester, subject, timestamp }

getFile(id: string): Promise<Blob | null>
// Retrieve blob from IndexedDB
// Returns: Blob object ready for download

listFiles(): Promise<RecordingInfo[]>
// List all stored recordings
// Returns: [{ id, fileName, size, timestamp }]

deleteFile(id: string): Promise<void>
// Delete recording from IndexedDB

clearAllFiles(): Promise<void>
// Clear entire IndexedDB storage
```

#### Usage Example
```typescript
// Save recording locally
const blob = new Blob([recordedChunks], { type: 'video/mp4' });
const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
await localRecordingService.saveFile(timestamp, blob, {
  fileName: `Recording-${timestamp}.mp4`,
  subject: 'Cloud Computing'
});

// Retrieve for download
const recording = await localRecordingService.getFile(id);
const url = URL.createObjectURL(recording);
// Use URL for download link
```

---

### 5️⃣ supabaseVerification.ts
**Purpose:** Diagnostic and setup functions for Supabase  
**Status:** ✅ Complete

#### Core Functions
```typescript
testConnection(): Promise<boolean>
// Test connection to Supabase
// Returns: true if connected

listBuckets(): Promise<string[]>
// List all storage buckets
// Returns: ['materials', 'assignments', 'recordings']

bucketExists(bucketName: string): Promise<boolean>
// Check if specific bucket exists

testUpload(): Promise<string>
// Test upload to materials bucket
// Returns: public URL if successful
```

---

## 🪝 Custom Hooks (hooks/useRealtimeData.ts)

**Purpose:** Real-time data fetching and subscriptions  
**Status:** ✅ All 14 hooks implemented

### Authentication Hooks
```typescript
useUser(): User | null
// Get current logged-in user
// Returns: { userId, name, role, branch, semester }

useLogout(): () => void
// Logout function
// Cleanup WebRTC, subscriptions, storage
```

### Data Fetching Hooks
```typescript
useStudents(branch: string, semester: string): {
  students: Student[]
  loading: boolean
  error: string | null
}
// Fetch students with auto-refresh

useFaculties(branch: string): {
  faculties: Faculty[]
  loading: boolean
}
// Fetch faculty list

useTests(semester: string): {
  tests: Test[]
  loading: boolean
  error: string | null
}
// Fetch available tests with real-time updates

useMaterials(branch: string, semester: string): {
  materials: Material[]
  loading: boolean
}
// Fetch materials with real-time changes
```

### Real-time Subscription Hooks
```typescript
useAttendanceHistory(userId: string): {
  history: Attendance[]
  loading: boolean
}
// Real-time attendance updates
// Uses: subscribeToAttendanceHistory()

useActiveParticipants(branch: string, semester: string): {
  participants: string[]
  loading: boolean
}
// Real-time participant count

useLiveClass(userId: string, branch: string, semester: string): {
  isInClass: boolean
  joinClass: (subject: string) => Promise<void>
  leaveClass: () => Promise<void>
}
// Manage live class participation
```

### Data Mutation Hooks
```typescript
useMarks(userId: string): {
  marks: Marks
  loading: boolean
}
// Fetch student marks

useSaveMarks(): {
  saveMarks: (userId: string, marks: Marks) => Promise<void>
  saving: boolean
  error: string | null
}
// Save marks for student

useSaveTest(): {
  saveTest: (test: Test) => Promise<void>
  saving: boolean
}
// Create/update test

useAddStudent(): {
  addStudent: (student: Student) => Promise<void>
  adding: boolean
  error: string | null
}
// Add student to system

useRemoveStudent(): {
  removeStudent: (userId: string) => Promise<void>
  removing: boolean
}
// Remove student

useAddFaculty(): {
  addFaculty: (faculty: Faculty) => Promise<void>
  adding: boolean
}
// Add faculty

useRemoveFaculty(): {
  removeFaculty: (userId: string) => Promise<void>
  removing: boolean
}
// Remove faculty
```

#### Hook Usage Pattern
```typescript
// In component
const { students, loading, error } = useStudents('IT', 'Semester 6');

if (loading) return <div>Loading...</div>;
if (error) return <div>Error: {error}</div>;

return (
  <div>
    {students.map(s => <StudentCard key={s.userId} student={s} />)}
  </div>
);
```

---

## 📄 Page Components (pages/ folder)

### 1. Dashboard.tsx
**Real-time Statistics Page**

#### Key Functions
```typescript
fetchStatistics(): Promise<void>
// Called every 30 seconds
// Fetches: total students, attendance avg, class average
// Updates state and triggers re-render

handleDownloadReport(): void
// Download attendance as CSV

handleRefresh(): void
// Manual refresh of data
```

#### Real-time Data
```
┌─────────────────┬──────────────────┬────────────────┐
│ Total Students  │ Attendance Avg   │ Class Average  │
│ (live count)    │ (percentage)     │ (decimal score)│
└─────────────────┴──────────────────┴────────────────┘

Updated every 30 seconds via fetchStatistics()
```

---

### 2. LiveClass.tsx
**P2P Video & Recording**

#### Key State Functions
```typescript
startMedia(): Promise<void>
// Access camera/mic
// Initialize audio output
// Setup canvas filter

stopMedia(): void
// Stop media streams
// Clear canvas

handleRecordingToggle(): void
// Start/stop recording
// Show recording indicator

handleExport(): void
// Download recording from:
//   1. Supabase URL (if uploaded)
//   2. Local IndexedDB (fallback)
//   3. Memory blob (if not saved)

joinAsStudent(): Promise<void>
// Join as student
// Initiate WebRTC with faculty

launchFacultyClass(): Promise<void>
// Faculty starts session
// Setup signaling

handleLeave(): Promise<void>
// Cleanup:
// - Close WebRTC connections
// - Stop recordings
// - Unregister from Firebase
// - Clear streams
```

#### Recording Flow
```
[MediaRecorder active]
    ↓
[Stop Recording] → Blob created
    ↓
[Save to IndexedDB] (instant)
    ↓
[Background upload to Supabase] ⏳
    ↓
[Show "Synced" status] ✅
```

---

### 3. Materials.tsx
**Material Upload & Download**

#### Key Functions
```typescript
handleUpload(file: File): Promise<void>
// Upload to Supabase
// Try Supabase first
// Fallback to IndexedDB if fails
// Show progress indicator

handleDownload(material: Material): void
// Download from public URL
// Or local fallback

handleDelete(materialId: string): Promise<void>
// Delete from storage
```

---

### 4. ManageStudents.tsx
**Student Management**

#### Key Functions
```typescript
handleAddStudent(studentData: Student): Promise<void>
// Add to Firebase via firebaseRealtimeService.addStudent()

handleRemoveStudent(userId: string): Promise<void>
// Remove from Firebase

handleSearch(query: string): void
// Filter students by name/ID
```

---

### 5. ManageFaculty.tsx
**Faculty Management**

#### Key Functions
```typescript
handleAddFaculty(facultyData: Faculty): Promise<void>
// Add faculty to Firebase

handleRemoveFaculty(userId: string): Promise<void>
// Remove faculty
```

---

### 6. ManageSubjects.tsx
**Subject Management**

#### Key Functions
```typescript
handleAddSubject(subject: Subject): Promise<void>
// Add subject to branch/semester

handleRemoveSubject(subjectId: string): Promise<void>
// Remove subject
```

---

### 7. StudentTests.tsx
**Test Taking**

#### Key Functions
```typescript
handleSubmitTest(answers: Answer[]): Promise<void>
// Submit answers
// Calculate score
// Save to Firebase

handleSaveAnswer(questionId: string, answer: string): void
// Auto-save in progress
```

---

### 8. Login.tsx
**Authentication**

#### Key Functions
```typescript
handleLogin(id: string, password: string, branch?: string): Promise<void>
// Call firebaseRealtimeService.login()
// Store token in localStorage
// Redirect to dashboard

handleLogout(): void
// Clear localStorage
// Navigate to home
```

---

## 🔧 Utility Functions

### Type Definitions (types.ts)
```typescript
interface User {
  userId: string
  name: string
  email: string
  phone: string
  role: 'Faculty' | 'Student'
  branch?: string
  semester?: string
}

interface Student extends User {
  role: 'Student'
  branch: string
  semester: 'Semester 1' | 'Semester 2' | ... | 'Semester 8'
}

interface Faculty extends User {
  role: 'Faculty'
  branch: string
  subjects: string[]
}

interface Attendance {
  userId: string
  date: string
  subject: string
  status: 'Present' | 'Absent' | 'Partial'
}

interface Material {
  id: string
  title: string
  file: File | Blob
  branch: string
  semester: string
  subject: string
  uploadedBy: string
  uploadedAt: string
  url?: string
}

interface Test {
  id: string
  title: string
  questions: Question[]
  semester: string
  dueDate: string
  createdBy: string
}

interface Question {
  id: string
  text: string
  options: string[]
  correctAnswer: number
  marks: number
}

interface Marks {
  userId: string
  semesterMarks: number[]
  subjectMarks: { [subject: string]: number[] }
  lastUpdated: string
}
```

---

## 🚀 Common Function Calls (Quick Reference)

### Login
```typescript
const { user, token } = await firebaseRealtimeService.login('IT001', 'IT@123');
localStorage.setItem('token', token);
localStorage.setItem('user', JSON.stringify(user));
```

### Get Dashboard Data
```typescript
const students = await firebaseRealtimeService.getStudents('IT', 'Semester 6');
const report = await firebaseRealtimeService.getAttendanceReport('IT', 'Semester 6');
const avgAttendance = (report.present + report.partial * 0.5) / report.total * 100;
```

### Upload Material
```typescript
const url = await supabaseStorageService.uploadPDF('lecture1.pdf', file, {
  branch: 'IT',
  semester: 'Semester 6',
  subject: 'Cloud Computing'
});
```

### Start Live Class (Faculty)
```typescript
await firebaseRealtimeService.joinLiveClass('DEV01', 'IT', 'Semester 6', 'Cloud Computing');
const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
await webrtcService.initialize(onRemoteStream, onRemoved);
webrtcService.addLocalStream(stream);
```

### Join Live Class (Student)
```typescript
await firebaseRealtimeService.joinLiveClass('IT001', 'IT', 'Semester 6', 'Cloud Computing');
const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
await webrtcService.initialize(onRemoteStream, onRemoved);
webrtcService.addLocalStream(stream);
```

### Record Session
```typescript
const mediaRecorder = new MediaRecorder(stream);
mediaRecorder.ondataavailable = (event) => recordedChunks.push(event.data);
mediaRecorder.onstop = async () => {
  const blob = new Blob(recordedChunks, { type: 'video/mp4' });
  // Save locally
  await localRecordingService.saveFile(timestamp, blob, metadata);
  // Upload to cloud (async)
  const url = await supabaseStorageService.uploadVideo(fileName, blob);
};
mediaRecorder.start();
```

### Save Student Marks
```typescript
const marks = {
  userId: 'IT001',
  semesterMarks: [85, 90, 78],
  subjectMarks: { 'Cloud Computing': [85, 82, 88] },
  lastUpdated: new Date().toISOString()
};
await firebaseRealtimeService.saveMarks('IT001', marks);
```

### Subscribe to Real-time Attendance
```typescript
const unsubscribe = firebaseRealtimeService.subscribeToAttendanceHistory(
  'IT001',
  (history) => {
    console.log('Attendance updated:', history);
    setState(history);
  }
);

// Cleanup on unmount
unsubscribe();
```

---

## 📊 Summary

| Category | Count | Status |
|----------|-------|--------|
| Services | 5 | ✅ Complete |
| Hooks | 14 | ✅ Complete |
| Pages | 10 | ✅ Complete |
| Component | 1 | ✅ Complete |
| Types | 8 | ✅ Complete |
| **Total Functions** | **50+** | **✅ READY** |

---

**Ready to integrate! All functions tested and documented.** 🚀

