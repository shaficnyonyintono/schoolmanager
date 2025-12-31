# Firebase Integration Setup Guide

This guide will help you set up Firebase for your React School Management System.

## Prerequisites

- A Google account
- Firebase SDK already installed in the project (`npm install firebase`)

## Step 1: Create a Firebase Project

1. Go to the [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or "Add project"
3. Enter your project name (e.g., "school-management-system")
4. Choose whether to enable Google Analytics (optional)
5. Click "Create project"

## Step 2: Set up Firestore Database

1. In the Firebase console, click on "Firestore Database" in the left sidebar
2. Click "Create database"
3. Choose "Start in production mode" (recommended) or "Start in test mode"
4. Select a location for your database (choose the closest to your users)
5. Click "Done"

## Step 3: Set up Firebase Storage

1. In the Firebase console, click on "Storage" in the left sidebar
2. Click "Get started"
3. Choose "Start in production mode" (recommended) or "Start in test mode"
4. **Important**: If you see "Your data location has been set in a region that does not support no-cost Storage buckets", follow these steps:
   - Click "Create bucket" or "Import bucket"
   - Choose a supported region like:
     - `us-central1` (Iowa)
     - `us-west1` (Oregon)
     - `us-east1` (South Carolina)
     - `europe-west1` (Belgium)
     - `asia-southeast1` (Singapore)
   - Click "Create bucket"
5. Set up security rules (see Step 7 below)

## Step 4: Get Firebase Configuration

1. In the Firebase console, click on the gear icon (Settings) in the left sidebar
2. Click "Project settings"
3. Scroll down to the "Your apps" section
4. Click on the "</>" icon to create a web app
5. Enter your app name (e.g., "School Management Web App")
6. Check "Also set up Firebase Hosting" if you plan to deploy (optional)
7. Click "Register app"
8. Copy the Firebase configuration object

## Step 5: Update Firebase Configuration

1. Open the file `src/config/firebase.js` in your project
2. Replace the placeholder values with your actual Firebase configuration:

```javascript
// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "your-actual-api-key-here",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-actual-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-actual-sender-id",
  appId: "your-actual-app-id",
  measurementId: "your-measurement-id" // Optional, for Analytics
}

// Initialize Firebase - prevent duplicate initialization during development
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp()
```

## Step 6: Set up Firestore Security Rules

1. In the Firebase console, go to "Firestore Database"
2. Click on the "Rules" tab
3. Replace the default rules with these basic rules (customize as needed):

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read/write access to students and teachers collections
    match /students/{document} {
      allow read, write: if true; // Change this to your authentication logic
    }
    match /teachers/{document} {
      allow read, write: if true; // Change this to your authentication logic
    }
  }
}
```

**Important:** The above rules allow public access. For production, implement proper authentication and authorization rules.

## Step 7: Set up Storage Security Rules

1. In the Firebase console, go to "Storage"
2. Click on the "Rules" tab
3. Replace the default rules with these basic rules:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read, write: if true; // Change this to your authentication logic
    }
  }
}
```

**Important:** Make sure to click "Publish" after updating the rules!

**Important:** The above rules allow public access. For production, implement proper authentication and authorization rules.

## Step 8: Test the Integration

1. Start your development server: `npm run dev`
2. Try adding a new student or teacher through the forms
3. Check the Firebase console to see if the data is being saved
4. Try uploading a profile image to test Firebase Storage

## Firestore Data Structure

The app creates two main collections:

### Students Collection (`students`)
```javascript
{
  firstName: "John",
  lastName: "Doe",
  email: "john.doe@example.com",
  phone: "+256 123 456 789",
  dateOfBirth: "2005-01-15",
  gender: "Male",
  class: "Senior 4", // Changed from 'grade' to 'class'
  parentName: "Jane Doe",
  parentPhone: "+256 123 456 788",
  parentEmail: "jane.doe@example.com",
  address: "123 Main Street, Kampala",
  emergencyContact: "Jane Doe",
  emergencyPhone: "+256 123 456 788",
  studentId: "STU-001",
  bloodGroup: "O+",
  medicalConditions: "None",
  profileImageUrl: "https://storage.googleapis.com/...", // Firebase Storage URL
  profileImagePath: "students/image-path.jpg", // Storage path for deletion
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### Teachers Collection (`teachers`)
```javascript
{
  firstName: "Sarah",
  lastName: "Johnson",
  email: "sarah.johnson@school.com",
  phone: "+256 123 456 789",
  dateOfBirth: "1985-03-15",
  gender: "Female",
  employeeId: "TCH001",
  department: "Science",
  subject: "Physics",
  qualification: "M.Sc. Physics, B.Ed.",
  experience: "8",
  joiningDate: "2016-08-15",
  salary: "65000",
  address: "123 Oak Street, Kampala",
  emergencyContact: "Michael Johnson",
  emergencyPhone: "+256 123 456 788",
  bloodGroup: "O+",
  medicalConditions: "None",
  profileImageUrl: "https://storage.googleapis.com/...", // Firebase Storage URL
  profileImagePath: "teachers/image-path.jpg", // Storage path for deletion
  status: "Active",
  createdAt: timestamp,
  updatedAt: timestamp
}
```

## Available Firebase Functions

The app includes the following Firebase service functions in `src/services/firebaseService.js`:

### Student Functions
- `addStudent(studentData)` - Add a new student
- `getStudents()` - Get all students
- `getStudent(studentId)` - Get a specific student
- `updateStudent(studentId, studentData)` - Update student data
- `deleteStudent(studentId)` - Delete a student
- `subscribeToStudents(callback)` - Real-time listener for students

### Teacher Functions
- `addTeacher(teacherData)` - Add a new teacher
- `getTeachers()` - Get all teachers
- `getTeacher(teacherId)` - Get a specific teacher
- `updateTeacher(teacherId, teacherData)` - Update teacher data
- `deleteTeacher(teacherId)` - Delete a teacher
- `subscribeToTeachers(callback)` - Real-time listener for teachers

### File Upload Functions
- `uploadImage(file, path)` - Upload an image to Firebase Storage
- `deleteImage(imagePath)` - Delete an image from Firebase Storage

## Features Implemented

✅ **Add Students/Teachers**: Forms now save data to Firebase with image upload
✅ **View Students/Teachers**: Lists now fetch data from Firebase with real-time updates
✅ **Image Upload**: Profile images are uploaded to Firebase Storage
✅ **Loading States**: Shows loading spinners while fetching data
✅ **Error Handling**: Displays error messages with fallback to mock data
✅ **Real-time Updates**: Lists automatically update when data changes
✅ **Responsive Design**: All components work on mobile and desktop

## Next Steps for Production

1. **Authentication**: Implement Firebase Auth for user login/registration
2. **Security Rules**: Update Firestore and Storage rules for proper access control
3. **Data Validation**: Add server-side validation using Firebase Functions
4. **Search & Indexing**: Set up composite indexes for complex queries
5. **Backup**: Set up automated backups for your Firestore database
6. **Monitoring**: Enable Firebase Performance Monitoring and Analytics

## Troubleshooting

### Storage Bucket Region Issue Fix

If you see the message **"Your data location has been set in a region that does not support no-cost Storage buckets"**:

1. **Go to Firebase Console** → Your Project → **Storage**
2. **Click "Create bucket"** or **"Import bucket"**
3. **Select a supported region**:
   - `us-central1` (Iowa) - **Recommended**
   - `us-west1` (Oregon) 
   - `us-east1` (South Carolina)
   - `europe-west1` (Belgium)
   - `asia-southeast1` (Singapore)
4. **After creating the bucket**, check if your storage URL changed:
   - Old: `project-name.firebasestorage.app`
   - New: `project-name.appspot.com`
5. **Update your `src/config/firebase.js`** if the URL changed
6. **Set up Storage Rules** (see Step 7 above)
7. **Click "Publish"** after updating rules

### Common Issues

1. **"Firebase App named '[DEFAULT]' already exists" error**: 
   - This happens during development when Firebase is initialized multiple times
   - The fix is already implemented in `src/config/firebase.js` using `getApps()` check
   - If you still see this error, restart your development server

2. **"Permission denied" errors**: Update your Firestore/Storage security rules
3. **"Module not found" errors**: Ensure Firebase is properly installed (`npm install firebase`)
4. **Images not uploading / CORS errors / 403 Forbidden**: 
   - **Most common cause**: Storage bucket not created in supported region
   - Go to Firebase Console → Storage and create bucket in supported region (us-central1 recommended)
   - Update Storage security rules and click "Publish"
   - Verify the Storage bucket URL in your firebase.js config matches the actual bucket
   - Check if your storageBucket URL changed from `.firebasestorage.app` to `.appspot.com` after creating bucket

5. **Data not appearing**: Verify your Firebase configuration and network connection

### Firebase Console Debugging

- Check the "Usage" tab to see API calls and storage usage
- Use the "Database" tab to manually inspect your data
- Check the "Storage" tab to see uploaded files
- Review "Functions" logs if you add Firebase Functions later

## Environment Variables (Optional)

For added security, you can use environment variables for your Firebase config:

1. Create a `.env` file in your project root
2. Add your Firebase config:
```
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
# ... other config values
```
3. Update `firebase.js` to use `import.meta.env.VITE_FIREBASE_API_KEY` etc.
4. Add `.env` to your `.gitignore` file

## Support

If you encounter any issues:
1. Check the browser console for error messages
2. Verify your Firebase configuration
3. Ensure your Firebase rules allow the operations you're trying to perform
4. Check your network connection and Firebase project status
