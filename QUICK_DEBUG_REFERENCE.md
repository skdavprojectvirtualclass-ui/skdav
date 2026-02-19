# Quick Reference - Upload Debugging Checklist

## 🚀 Quick Test (Do This First)

```
□ npm run dev
□ Open: http://localhost:3000/#/debug-storage
□ Click: "RUN DIAGNOSTICS"
□ Check: Are both buckets listed? ✓ materials, ✓ assignments
□ If missing: Create buckets in Supabase dashboard
□ Re-run diagnostics to confirm
□ Test upload with small file
□ Check result in logs
```

## 🔴 Common Errors & Fixes

| Error | Cause | Fix |
|-------|-------|-----|
| "bucket not found" | Buckets not created | Create materials & assignments buckets |
| "401 Unauthorized" | Not PUBLIC | Set buckets to PUBLIC access |
| "Failed to generate URL" | URL generation failed | Check bucket is PUBLIC |
| Blank list of buckets | Connection failed | Check internet, Supabase credentials |
| Upload silent fail | Unknown | Check browser console (F12) |

## 📋 Setup Checklist (First Time)

```
□ 1. Go to https://app.supabase.com/projects
□ 2. Select: skdav-smart-learn
□ 3. Go to: Storage → Buckets
□ 4. Create bucket: "materials" (PUBLIC)
□ 5. Create bucket: "assignments" (PUBLIC)
□ 6. Test via debugger: http://localhost:3000/#/debug-storage
□ 7. Use Materials page: Materials → ENCRYPT & UPLOAD
```

## 🧪 Debug Workflow

### If Upload Not Working:

1. **Check Debugger**
   - Open: http://localhost:3000/#/debug-storage
   - Run: Diagnostics
   - See: Error/status in logs

2. **Check Browser Console**
   - Open: F12 (or right-click → Inspect)
   - Tab: Console
   - Look for: 📤 📦 ✅ or ❌ messages

3. **Check Supabase Dashboard**
   - Go: https://app.supabase.com/projects
   - Select: skdav-smart-learn
   - Go: Storage → Buckets
   - Verify: materials and assignments exist
   - Verify: Both are PUBLIC

4. **Test Upload in Debugger**
   - Open: http://localhost:3000/#/debug-storage
   - Section: Test Upload
   - Select: Small file (< 5MB)
   - Check: Success/failure in logs

5. **If Still Failing**
   - Read: [UPLOAD_FIX_GUIDE.md](UPLOAD_FIX_GUIDE.md)
   - Read: [SUPABASE_SETUP.md](SUPABASE_SETUP.md)
   - Check: Console logs for exact error

## 📱 Browser Console Commands

```javascript
// Quick bucket check
import { supabaseVerification } from './services/supabaseVerification';
await supabaseVerification.testConnection().then(r => console.log(r));

// List buckets
supabaseVerification.listBuckets().then(r => console.log(r));

// Check specific bucket
supabaseVerification.bucketExists('materials').then(r => console.log(r));
```

## 🎯 Expected Console Logs (Successful Upload)

```
📤 Upload started: {selectedFile, type, branch, semester}
📦 File selected: {name, size, type}
🔗 Upload path: IT/Semester 1/1234567890-file.pdf
📄 Uploading PDF to Supabase...
[Supabase] Starting upload...
✅ Supabase upload successful: https://...
💾 Saving material to Firebase: {title}
✅ Material saved to Firebase successfully
```

## 🎯 Expected Console Logs (Failed Upload)

```
📤 Upload started...
📦 File selected...
🔗 Upload path...
📄 Uploading PDF...
[Supabase] Upload error - bucket not found
❌ Supabase upload failed: bucket not found
🚨 Upload error caught: Supabase upload failed...
```

## 🔗 Useful Links

| Task | Link |
|------|------|
| Debugger | http://localhost:3000/#/debug-storage |
| Supabase | https://app.supabase.com/projects |
| Setup Guide | [SUPABASE_SETUP.md](SUPABASE_SETUP.md) |
| Troubleshoot | [UPLOAD_FIX_GUIDE.md](UPLOAD_FIX_GUIDE.md) |
| Full Summary | [UPLOAD_ENHANCEMENT_SUMMARY.md](UPLOAD_ENHANCEMENT_SUMMARY.md) |

## 🎮 Test Credentials

```
Faculty:
  ID: DEV01
  Pass: A209au91
  
Student:
  ID: IT001
  Pass: IT@123
```

## ⏱️ Expected Times

- ✓ Debugger diagnostics: < 5 seconds
- ✓ Create Supabase buckets: 2-3 minutes
- ✓ Test upload: 5-10 seconds
- ✓ Full setup: 5-10 minutes

## ✅ Success Criteria

- [ ] Debugger shows "Connected: true"
- [ ] Debugger shows both buckets exist
- [ ] Test upload in debugger succeeds
- [ ] Material upload works in Materials page
- [ ] File URL is accessible
- [ ] No errors in browser console

---

**Still stuck?** Check the detailed guides:
- [UPLOAD_FIX_GUIDE.md](UPLOAD_FIX_GUIDE.md) - Full troubleshooting
- [SUPABASE_SETUP.md](SUPABASE_SETUP.md) - Setup instructions
