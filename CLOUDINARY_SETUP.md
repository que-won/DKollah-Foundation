# 🖼️ Cloudinary Image Hosting Setup

Complete guide to integrate Cloudinary for image uploads and hosting in the DKollah Foundation website.

---

## 📋 Prerequisites

- Cloudinary account (free tier: [cloudinary.com](https://cloudinary.com))
- Project already set up with Node.js and Vue 3

---

## 🚀 Step 1: Create Cloudinary Account & Get Credentials

1. **Sign up** at [cloudinary.com](https://cloudinary.com) (free tier available)
2. Go to **Dashboard** and copy:
   - **Cloud Name** (e.g., `dxxxxx`)
   - **API Key** (starts with numbers)
   - **API Secret** (keep this private!)

---

## 📝 Step 2: Configure Environment Variables

### Frontend (.env.local)
```bash
# Cloudinary Configuration
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_upload_preset
```

### Backend (.env.local or Netlify Dashboard)
```bash
# Cloudinary Backend Configuration
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

---

## 🔑 Step 3: Create Upload Preset

This allows frontend uploads without exposing API keys:

1. Go to Cloudinary Dashboard → **Settings** → **Upload**
2. Click **Add upload preset**
3. Set:
   - **Name**: `dkollah-foundation` (or your choice)
   - **Mode**: Unsigned
   - **Folder**: `dkollah-foundation` (optional)
   - **Resource type**: Image
4. Save and copy the preset name

---

## 💻 Step 4: Use in Frontend

### Import ImageUpload Component
```vue
<template>
  <div class="space-y-4">
    <h2 class="text-2xl font-bold">Upload Image</h2>
    <ImageUpload 
      @upload-complete="handleUploadComplete"
      @error="handleError"
    />
  </div>
</template>

<script setup>
import ImageUpload from '@/components/ui/ImageUpload.vue'

const handleUploadComplete = (imageData) => {
  console.log('Image uploaded:', imageData)
  // Use imageData.url to save in your database
}

const handleError = (error) => {
  console.error('Upload failed:', error)
}
</script>
```

### Use Cloudinary Service Directly
```javascript
import { uploadImage, getThumbnailUrl, getOptimizedUrl } from '@/services/cloudinary'

// Upload image
const result = await uploadImage(file, 'folder-name')
console.log('URL:', result.url)
console.log('Public ID:', result.publicId)

// Get optimized URL
const optimized = getOptimizedUrl(result.publicId, {
  width: 800,
  height: 600,
  quality: 'auto'
})

// Get thumbnail
const thumb = getThumbnailUrl(result.publicId)
```

---

## 🔐 Backend Image Operations

### Delete Image
```javascript
// From frontend, call your backend endpoint
const response = await axios.post('/api/cloudinary/delete', {
  publicId: 'dkollah-foundation/image-id'
})
```

### Get Image Metadata
```javascript
const response = await axios.get('/api/cloudinary/metadata', {
  params: { publicId: 'dkollah-foundation/image-id' }
})
```

---

## 📁 File Structure

```
src/
├── services/
│   └── cloudinary.js          # Frontend upload & optimization functions
├── components/ui/
│   └── ImageUpload.vue        # Drag-drop upload component

netlify/functions/
├── cloudinary.js              # Backend image operations endpoint
└── utils/
    └── cloudinary.js          # Server-side Cloudinary utilities
```

---

## 🎨 Image Component Features

- ✅ Drag & drop upload
- ✅ Click to select file
- ✅ File validation (size, type)
- ✅ Progress bar
- ✅ Preview image
- ✅ Error handling
- ✅ Responsive design

---

## 🔗 Integration Examples

### In News Component
```vue
<template>
  <div class="news-item">
    <img :src="getThumbnailUrl(imagePublicId)" :alt="title" />
    <h3>{{ title }}</h3>
    <p>{{ content }}</p>
  </div>
</template>

<script setup>
import { getThumbnailUrl } from '@/services/cloudinary'

const imagePublicId = 'dkollah-foundation/news-image-123'
</script>
```

### In Contact Form with Image
```vue
<template>
  <form @submit.prevent="handleSubmit">
    <ImageUpload @upload-complete="onImageUpload" />
    <input type="text" placeholder="Your name" />
    <button type="submit">Submit</button>
  </form>
</template>

<script setup>
const uploadedImage = ref(null)

const onImageUpload = (imageData) => {
  uploadedImage.value = {
    url: imageData.url,
    publicId: imageData.publicId
  }
}

const handleSubmit = async () => {
  const formData = {
    name: 'John Doe',
    email: 'john@example.com',
    imageUrl: uploadedImage.value?.url,
    imagePublicId: uploadedImage.value?.publicId
  }
  // Submit form data
}
</script>
```

---

## 🛡️ Security Best Practices

1. **Frontend**: Use unsigned upload preset (no keys exposed)
2. **Backend**: Use API secret only for sensitive operations (deletion)
3. **Environment Variables**: Keep API secret in `.env.local` (not committed)
4. **Upload Preset**: Set folder restrictions in Cloudinary dashboard
5. **File Validation**: Validate file type and size on frontend AND backend

---

## 📊 Pricing

- **Free Tier**: 25 GB storage, 25 GB bandwidth/month
- **Paid Tiers**: Start at $99/month

Includes:
- Automatic image optimization
- CDN delivery
- Transformation API
- Unlimited transformations

---

## 🐛 Troubleshooting

### "Cloudinary configuration missing"
✅ Check `.env.local` has `VITE_CLOUDINARY_CLOUD_NAME` and `VITE_CLOUDINARY_UPLOAD_PRESET`

### "Upload failed"
✅ Verify upload preset exists and is "Unsigned"
✅ Check file size < 10MB (or configured limit)
✅ Check CORS settings in Cloudinary

### "Cannot delete image"
✅ Backend `.env.local` needs `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET`
✅ Verify public ID is correct

---

## 📚 Resources

- [Cloudinary Docs](https://cloudinary.com/documentation)
- [Upload API](https://cloudinary.com/documentation/image_upload_api_reference)
- [Transformations](https://cloudinary.com/documentation/image_transformation_reference)
- [Vue Integration](https://cloudinary.com/documentation/cloudinary_sdk_for_javascript)

---

**Need help?** Check the console for error messages or review environment variables setup.
