# Document Upload Fix - Troubleshooting Guide

## Summary of Changes

I've enhanced the document upload feature with comprehensive debugging and error handling. Here's what was done:

### 1. **Enhanced Error Logging in Materials.tsx**
   - Added detailed console logs at each upload step (file selection, upload start, Firebase save)
   - Added file size validation (50MB limit)
   - Better error messages with context
   - Clear error display to user

### 2. **Improved Supabase Service**
   - Added detailed logging in uploadFile() method
   - Better error messages from Supabase API
   - Proper error propagation with context

### 3. **New Supabase Verification Service**
   - Created `services/supabaseVerification.ts`
   - Tests connection to Supabase
   - Lists available buckets
   - Checks for required buckets (materials, assignments)
   - Provides setup instructions

### 4. **Auto-Check on Upload Modal Open**
   - Materials.tsx now automatically tests Supabase connection when upload modal opens
   - Shows error message if buckets are missing
   - Helps diagnose setup issues immediately

### 5. **New Supabase Debugger Page**
   - Created `pages/SupabaseDebugger.tsx` 
   - Accessible at `/debug-storage` (no login required)
   - Run full diagnostics
   - Test upload with any file
   - View detailed logs
   - Setup instructions

## Troubleshooting Steps

### Step 1: Access the Debugger
1. Open your browser: http://localhost:3000/#/debug-storage
2. Click "RUN DIAGNOSTICS"
3. Check the logs for any errors

### Step 2: Check Bucket Status
The debugger will report:
- ✅ Connected to Supabase
- ✅ Buckets available (materials, assignments)
- ❌ If any buckets are missing

### Step 3: Create Missing Buckets
If buckets are missing:
1. Go to https://app.supabase.com/projects
2. Select "skdav-smart-learn" project
3. Navigate to Storage → Buckets
4. Create `materials` bucket (set to PUBLIC)
5. Create `assignments` bucket (set to PUBLIC)

### Step 4: Test Upload
1. Still in debugger, scroll to "Test Upload" section
2. Select any small file (< 5MB)
3. File will be uploaded, then automatically deleted
4. Success message means upload functionality works

### Step 5: Test in Materials Page
1. Login as Faculty: DEV01 / A209au91
2. Go to Materials page
3. Click "ENCRYPT & UPLOAD"
4. Select a file and upload
5. Should work now!

## Common Issues & Solutions

### Issue: "bucket not found"
**Cause**: Buckets haven't been created in Supabase  
**Fix**: 
1. Go to Supabase dashboard
2. Create `materials` and `assignments` buckets
3. Set both to PUBLIC access

### Issue: "401 Unauthorized / 403 Forbidden"
**Cause**: Bucket permissions not set correctly  
**Fix**:
1. Open bucket in Supabase
2. Go to bucket Settings
3. Enable public access for SELECT + INSERT
4. Save changes

### Issue: "File uploaded but URL is broken"
**Cause**: Bucket not set to PUBLIC  
**Fix**:
1. Open bucket Settings
2. Toggle "PUBLIC" to ON
3. Save

### Issue: "Upload appears to work but no file appears"
**Cause**: Could be 404 error on retrieving public URL  
**Debug**:
1. Check browser console (F12) for errors
2. Run full diagnostics via debugger
3. Look for "Failed to generate public URL" error

### Issue: "Network Error" or timeout
**Cause**: Internet connection or large file  
**Fix**:
1. Check your internet connection
2. Try with a smaller file (< 10MB)
3. Check file isn't corrupted

## Console Logs to Look For

When uploading, open browser console (F12) and look for these logs:

```
📤 Upload started: {selectedFile, type, branch, semester}
📦 File selected: {name, size, type}
🔗 Upload path: IT/Semester 1/1234567890-file.pdf
📄 Uploading PDF to Supabase...
✅ Supabase upload successful: https://...
💾 Saving material to Firebase: {title}
✅ Material saved to Firebase successfully
```

If any step shows ❌, note the error message - it will help diagnose the issue.

## What Changed in Code

### Materials.tsx
- Added import for `supabaseVerification`
- Added useEffect to check buckets when upload modal opens
- Enhanced handleUpload() with 10+ console.log statements
- Added file size validation
- Better error messages

### supabaseStorageService.ts
- Enhanced uploadFile() method
- Added console logging at each step
- Better error messages with bucket context

### New Files Created
- `services/supabaseVerification.ts` - Bucket checking utility
- `pages/SupabaseDebugger.tsx` - Debugging interface
- `App.tsx` - Added /debug-storage route

### Updated Files
- `App.tsx` - Added SupabaseDebugger import and route

## Testing Checklist

- [ ] Debugger shows "Connected to Supabase"
- [ ] Debugger shows both buckets exist
- [ ] Test upload in debugger succeeds
- [ ] Login as Faculty works (DEV01 / A209au91)
- [ ] Materials page loads
- [ ] "ENCRYPT & UPLOAD" button visible
- [ ] Upload modal can be opened
- [ ] File can be selected
- [ ] Upload starts when clicking "INITIALIZE UPLOAD"
- [ ] No errors in browser console
- [ ] Material appears in list after upload
- [ ] Material URL is accessible

## Still Having Issues?

1. **Run Diagnostics**: Go to `/debug-storage` and run full diagnostics
2. **Check Console**: Browser F12 → Console tab, look for error messages
3. **Verify Credentials**: Make sure using DEV01/A209au91 for Faculty
4. **Check Buckets**: Verify buckets exist in Supabase dashboard
5. **Test Manually**: Try uploading directly via Supabase dashboard
6. **Check Network**: Make sure internet connection is working
7. **Check File**: Make sure file isn't corrupted and under 50MB

## Next Steps

After fixing upload:
1. Test other features (Dashboard, Live Class, Manage Students, etc.)
2. Monitor console for any other errors
3. Test with different file types (PDF, Video, Assignment)
4. Test with different branches and semesters
5. Verify all CRUD operations work properly

## Support Commands

For quick testing in browser console:

```javascript
// Import verification service
import { supabaseVerification } from './services/supabaseVerification';

// Test connection
const result = await supabaseVerification.testConnection();
console.log(result);

// List all buckets
const buckets = await supabaseVerification.listBuckets();
console.log(buckets);

// Check specific bucket
const exists = await supabaseVerification.bucketExists('materials');
console.log('Materials bucket exists:', exists);
```
