# Supabase Storage Setup Guide 🚀

## Quick Setup (5 minutes)

### Step 1: Access Supabase Dashboard
1. Go to [https://app.supabase.com](https://app.supabase.com)
2. Login with your credentials
3. Select the project: **skdav-smart-learn**

### Step 2: Create Storage Buckets
1. Navigate to **Storage** → **Buckets**
2. Click **"Create a new bucket"**

#### Bucket 1: Materials
- **Name**: `materials`
- **Privacy**: `Public` (important!)
- Click **Create bucket**

#### Bucket 2: Assignments  
- **Name**: `assignments`
- **Privacy**: `Public` (important!)
- Click **Create bucket**

### Step 3: Enable Public Access
For each bucket (materials and assignments):
1. Click on the bucket name
2. Go to **Settings** (gear icon)
3. Under "Policy" section, enable public access
4. Make sure the policy allows:
   - ✓ SELECT (for reading)
   - ✓ INSERT (for uploading)
   - ✓ UPDATE (for updating)
   - ✓ DELETE (for deleting)

### Step 4: Verify Configuration
- Copy and paste the following in browser console:

```javascript
import { supabaseVerification } from './services/supabaseVerification';

// Test connection
const result = await supabaseVerification.testConnection();
console.log(result);

// List buckets
const buckets = await supabaseVerification.listBuckets();
console.log('Buckets:', buckets);
```

## Troubleshooting

### Issue: "Upload failed: bucket not found"
**Solution**: Create the missing bucket (see Step 2 above)

### Issue: "404 Not Found" error
**Solution**: Make sure bucket privacy is set to **PUBLIC**

### Issue: "401 Unauthorized" error
**Solution**: 
- Verify your Supabase anon key is correct in `services/supabaseStorageService.ts`
- Check that your project ID matches: `qehapvrdwtyeejeqoerz`

### Issue: "Unable to generate public URL"
**Solution**:
1. Make sure bucket is PUBLIC
2. Check bucket policies allow SELECT operations
3. Try uploading to bucket directly via Supabase dashboard

## Current Configuration

**Project**: skdav-smart-learn  
**URL**: https://qehapvrdwtyeejeqoerz.supabase.co  
**Required Buckets**:
- ✓ materials (for PDFs and Videos)
- ✓ assignments (for assignments)

## File Organization in Buckets

Files are automatically organized by branch and semester:

```
materials/
├── IT/
│   ├── Semester 1/
│   │   ├── 1234567890-lecture.pdf
│   │   └── 1234567891-tutorial.mp4
│   └── Semester 2/
│       └── 1234567892-resources.pdf
└── ETC/
    └── Semester 1/
        └── 1234567893-notes.pdf

assignments/
├── IT/
│   ├── Semester 1/
│   │   └── 1234567894-assignment.pdf
│   └── Semester 2/
│       └── 1234567895-task.pdf
└── ETC/
    └── Semester 1/
        └── 1234567896-project.pdf
```

## File Upload Limits
- Maximum file size: 50 MB
- Supported formats:
  - **PDF**: .pdf
  - **Video**: .mp4, .mov, .avi
  - **Assignment**: .pdf, .doc, .docx, .zip

## Testing Upload
1. Login as Faculty (ID: DEV01, Pass: A209au91)
2. Go to **Materials** page
3. Click **ENCRYPT & UPLOAD**
4. Select file type (PDF, Video, or Assignment)
5. Choose file from disk
6. Click **INITIALIZE UPLOAD**

## Debugging in Browser Console

```javascript
// Check bucket status
const {data, error} = await supabase.storage
  .from('materials')
  .list();

console.log('Materials bucket contents:', data);
console.log('Error:', error);

// Test upload with small file
const testFile = new File(['test'], 'test.txt', { type: 'text/plain' });
const {data: uploadData, error: uploadError} = await supabase.storage
  .from('materials')
  .upload('test/test.txt', testFile);

console.log('Upload result:', {data: uploadData, error: uploadError});
```

## Need Help?

If uploads still aren't working after following these steps:

1. **Check console errors** - Browser console (F12) will show detailed error messages
2. **Verify bucket creation** - Go to Supabase dashboard and confirm buckets exist
3. **Test connection** - Materials.tsx automatically tests connection when upload modal opens (shows error if buckets missing)
4. **Check file size** - Ensure file is under 50 MB
5. **Verify authentication** - Make sure you're logged in as Faculty

## Additional Resources

- [Supabase Storage Docs](https://supabase.com/docs/guides/storage)
- [Supabase JavaScript Client](https://github.com/supabase/supabase-js)
- Project Dashboard: https://app.supabase.com/project/qehapvrdwtyeejeqoerz
