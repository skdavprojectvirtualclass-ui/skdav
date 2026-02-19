# Upload Feature Architecture & Flow

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     SKDAV SMARTLEARN                             │
│                   Upload Feature System                          │
└─────────────────────────────────────────────────────────────────┘

┌──────────────────────┐
│   React Frontend     │
├──────────────────────┤
│ Materials.tsx        │  ← User uploads file
│ - Upload form        │
│ - File input         │
│ - Progress tracking  │
└──────────────────────┘
         ↓
┌──────────────────────┐
│  Verification Layer  │
├──────────────────────┤
│ supabaseVerification │  ← Check buckets exist
│ .testConnection()    │
│ .listBuckets()       │
└──────────────────────┘
         ↓ (if OK)
┌──────────────────────┐
│  Storage Upload      │
├──────────────────────┤
│ supabaseStorageService
│ .uploadFile()        │  ← Upload to Supabase
│ .uploadPDF()         │
│ .uploadVideo()       │
└──────────────────────┘
         ↓ (if OK)
┌──────────────────────┐
│  Database Persist    │
├──────────────────────┤
│ firebaseRealtimeService
│ .addMaterial()       │  ← Save metadata
└──────────────────────┘
         ↓
┌──────────────────────┐
│  Success Response    │
├──────────────────────┤
│ - File URL           │
│ - Material saved     │
│ - UI updated         │
└──────────────────────┘
```

## Upload Flow Diagram

```
START
  │
  ├─ User clicks "ENCRYPT & UPLOAD"
  │
  ├─ Modal opens
  │  ├─ Auto-check: supabaseVerification.testConnection()
  │  │  ├─ If error: Show setup warning
  │  │  └─ If OK: Continue
  │  │
  │  ├─ User selects file
  │  │  └─ File saved in state (handleFileChange)
  │  │
  │  └─ User clicks "INITIALIZE UPLOAD"
  │
  ├─ handleUpload() called
  │  │
  │  ├─ Validate file size (< 50MB)
  │  │  └─ If too large: Error
  │  │
  │  ├─ Build upload path: {branch}/{semester}/{timestamp}-{filename}
  │  │
  │  ├─ Call supabaseStorageService.upload*()
  │  │  │
  │  │  ├─ supabase.storage
  │  │  │  .from(bucket)
  │  │  │  .upload(path, file)
  │  │  │
  │  │  ├─ If error: Throw error
  │  │  │
  │  │  └─ Get public URL
  │  │
  │  ├─ Create Material object
  │  │  └─ {id, title, type, url, branch, semester}
  │  │
  │  ├─ Save to Firebase
  │  │  └─ firebaseRealtimeService.addMaterial(material)
  │  │
  │  ├─ If error at any step:
  │  │  ├─ Log error details
  │  │  ├─ Show user error message
  │  │  └─ Abort upload
  │  │
  │  └─ Close modal
  │
  ├─ Material appears in list
  │
END
```

## Data Flow

```
User Input (File)
     │
     ↓
React State Management
  ├─ selectedFile
  ├─ newMaterial
  ├─ uploading
  └─ uploadError
     │
     ↓
Supabase Storage
  ├─ Bucket: materials (PDFs, Videos)
  ├─ Bucket: assignments (Assignments)
  └─ File: {branch}/{semester}/{timestamp}-{filename}
     │
     ↓
Firebase Realtime DB
  ├─ materials/
  │  └─ {materialId}/
  │     ├─ title: string
  │     ├─ type: 'PDF' | 'Video' | 'Assignment'
  │     ├─ url: string (public Supabase URL)
  │     ├─ branch: string
  │     └─ semester: string
     │
     ↓
UI Display
  └─ Material card with:
     ├─ Title
     ├─ Type badge
     ├─ Download/Stream link
     └─ Branch/Semester info
```

## Error Handling Flow

```
Upload Attempt
     │
     ├─ File Validation
     │  ├─ Size check
     │  └─ Required fields check
     │     │
     │     └─ Error → setUploadError() → Display to user
     │
     ├─ Supabase Upload
     │  ├─ Check bucket exists
     │  ├─ Check bucket is public
     │  ├─ Upload file
     │  ├─ Generate public URL
     │     │
     │     └─ Error → Log details → setUploadError() → Display
     │
     ├─ Firebase Persist
     │  ├─ Create Material object
     │  ├─ Save to database
     │     │
     │     └─ Error → Revert URL → setUploadError() → Display
     │
     └─ Success → Close modal → Refresh list
```

## Debugging Architecture

```
┌────────────────────────────────────────────┐
│     Supabase Debugger Page                 │
│   (/debug-storage)                         │
├────────────────────────────────────────────┤
│                                             │
│  ┌─ Diagnostics Section                   │
│  │  ├─ RUN DIAGNOSTICS button             │
│  │  └─ Results display                    │
│  │     ├─ Connection status               │
│  │     ├─ Buckets found                   │
│  │     └─ Required buckets check          │
│  │                                         │
│  ├─ Test Upload Section                   │
│  │  ├─ File selector                      │
│  │  └─ Auto-test & cleanup                │
│  │                                         │
│  └─ Logs Section                          │
│     ├─ Real-time log output               │
│     ├─ Color-coded messages               │
│     └─ Scrollable history                 │
│                                             │
└────────────────────────────────────────────┘
       ↓
supabaseVerification Service
  ├─ testConnection()
  ├─ listBuckets()
  └─ bucketExists()
       ↓
supabaseStorageService
  └─ uploadFile() [test only]
```

## Console Logging Hierarchy

```
UPLOAD SESSION LOG STRUCTURE:

📤 ─────────────────────────────────
   Upload Stage 1: Initialization
   ├─ 📤 Upload started
   └─ Details: {selectedFile, type, branch, semester}

📦 ─────────────────────────────────
   Upload Stage 2: File Selection
   ├─ 📦 File selected
   ├─ 🔗 Upload path: {path}
   └─ Details: {name, size, type}

🚀 ─────────────────────────────────
   Upload Stage 3: Supabase Upload
   ├─ 📄/🎥/📋 Uploading to Supabase
   ├─ [Supabase] Upload logs
   ├─ [Supabase] URL generated
   └─ ✅ Supabase upload successful

💾 ─────────────────────────────────
   Upload Stage 4: Firebase Persist
   ├─ 💾 Saving material to Firebase
   └─ ✅ Material saved successfully

─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─
OR if error:

❌ ─────────────────────────────────
   Error Caught
   ├─ 🚨 Error message
   ├─ Error location
   ├─ Error details
   └─ Partial logs show where failed
```

## State Management

```
Materials.tsx State Variables:

const [uploading, setUploading]      // Upload in progress
const [uploadError, setUploadError]  // Error message
const [selectedFile, setSelectedFile]  // Selected file
const [newMaterial, setNewMaterial]    // Form data
const [showUpload, setShowUpload]    // Modal visibility

Flow:
User Action → State Update → Component Re-render → UI Update
                    ↓
         → Service Call → Async Response
                    ↓
         → State Update → Component Re-render
```

## Integration Points

```
Materials.tsx
├─ Imports
│  ├─ firebaseRealtimeService
│  ├─ supabaseStorageService
│  ├─ supabaseVerification ← NEW
│  └─ useMaterials hook
│
├─ Functions
│  ├─ handleUpload()
│  │  ├─ Calls supabaseVerification.testConnection() ← NEW
│  │  ├─ Calls supabaseStorageService.upload*()
│  │  └─ Calls firebaseRealtimeService.addMaterial()
│  │
│  └─ handleFileChange()
│
└─ Effects
   └─ useEffect on showUpload ← NEW
      └─ Calls supabaseVerification.testConnection()

SupabaseDebugger.tsx
├─ Functions
│  ├─ runDiagnostics()
│  │  └─ Calls supabaseVerification.*()
│  │
│  ├─ handleTestUpload()
│  │  ├─ Calls supabaseStorageService.uploadFile()
│  │  └─ Calls supabaseStorageService.deleteFile()
│  │
│  └─ addLog()
│
└─ UI Components
   ├─ Diagnostics section
   ├─ Test Upload section
   └─ Logs section
```

## API Contract

### supabaseVerification Service

```typescript
testConnection(): Promise<{
  connected: boolean;
  error: string | null;
  buckets: string[];
  instructions: string | null;
}>

listBuckets(): Promise<{
  success: boolean;
  buckets: Array<{name: string; public: boolean}>;
  error: string | null;
}>

bucketExists(bucketName: string): Promise<boolean>
```

### supabaseStorageService Service

```typescript
uploadFile(
  bucket: string,
  path: string,
  file: File
): Promise<string>  // Returns public URL

uploadPDF(path: string, file: File): Promise<string>
uploadVideo(path: string, file: File): Promise<string>
uploadAssignment(path: string, file: File): Promise<string>
deleteFile(bucket: string, path: string): Promise<void>
getPublicUrl(bucket: string, path: string): string
```

## Deployment Checklist

```
Pre-Deployment:
  □ Supabase buckets created
  □ Buckets set to PUBLIC
  □ File size limits set
  □ Error messages clear
  □ Console logs disabled (opt)
  □ All guides created
  □ Debugger accessible
  □ Test upload works

Post-Deployment:
  □ Verify bucket access
  □ Test upload end-to-end
  □ Monitor error logs
  □ Check storage usage
  □ Verify URL generation
  □ Test file expiry (if any)
  □ Monitor user reports
```

---

This architecture provides:
✅ Clear separation of concerns
✅ Error handling at each layer
✅ Debugging transparency
✅ Easy extensibility
✅ User-friendly error messages
