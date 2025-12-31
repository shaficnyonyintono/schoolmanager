import { 
  collection, 
  doc, 
  addDoc, 
  getDocs, 
  getDoc,
  updateDoc, 
  deleteDoc,
  query,
  orderBy,
  onSnapshot
} from 'firebase/firestore'
import { 
  ref, 
  uploadBytes, 
  getDownloadURL, 
  deleteObject 
} from 'firebase/storage'
import { db, storage } from '../config/firebase'

// Students Collection Functions
export const studentsCollection = collection(db, 'students')

export const addStudent = async (studentData) => {
  try {
    const docRef = await addDoc(studentsCollection, {
      ...studentData,
      createdAt: new Date(),
      updatedAt: new Date()
    })
    return { success: true, id: docRef.id }
  } catch (error) {
    console.error('Error adding student:', error)
    return { success: false, error: error.message }
  }
}

export const getStudents = async () => {
  try {
    const querySnapshot = await getDocs(query(studentsCollection, orderBy('createdAt', 'desc')))
    const students = []
    querySnapshot.forEach((doc) => {
      students.push({ id: doc.id, ...doc.data() })
    })
    return { success: true, data: students }
  } catch (error) {
    console.error('Error fetching students:', error)
    return { success: false, error: error.message }
  }
}

export const getStudent = async (studentId) => {
  try {
    const docRef = doc(db, 'students', studentId)
    const docSnap = await getDoc(docRef)
    
    if (docSnap.exists()) {
      return { success: true, data: { id: docSnap.id, ...docSnap.data() } }
    } else {
      return { success: false, error: 'Student not found' }
    }
  } catch (error) {
    console.error('Error fetching student:', error)
    return { success: false, error: error.message }
  }
}

export const updateStudent = async (studentId, studentData) => {
  try {
    const docRef = doc(db, 'students', studentId)
    await updateDoc(docRef, {
      ...studentData,
      updatedAt: new Date()
    })
    return { success: true }
  } catch (error) {
    console.error('Error updating student:', error)
    return { success: false, error: error.message }
  }
}

export const deleteStudent = async (studentId) => {
  try {
    const docRef = doc(db, 'students', studentId)
    await deleteDoc(docRef)
    return { success: true }
  } catch (error) {
    console.error('Error deleting student:', error)
    return { success: false, error: error.message }
  }
}

// Teachers Collection Functions
export const teachersCollection = collection(db, 'teachers')

export const addTeacher = async (teacherData) => {
  try {
    const docRef = await addDoc(teachersCollection, {
      ...teacherData,
      createdAt: new Date(),
      updatedAt: new Date()
    })
    return { success: true, id: docRef.id }
  } catch (error) {
    console.error('Error adding teacher:', error)
    return { success: false, error: error.message }
  }
}

export const getTeachers = async () => {
  try {
    const querySnapshot = await getDocs(query(teachersCollection, orderBy('createdAt', 'desc')))
    const teachers = []
    querySnapshot.forEach((doc) => {
      teachers.push({ id: doc.id, ...doc.data() })
    })
    return { success: true, data: teachers }
  } catch (error) {
    console.error('Error fetching teachers:', error)
    return { success: false, error: error.message }
  }
}

export const getTeacher = async (teacherId) => {
  try {
    const docRef = doc(db, 'teachers', teacherId)
    const docSnap = await getDoc(docRef)
    
    if (docSnap.exists()) {
      return { success: true, data: { id: docSnap.id, ...docSnap.data() } }
    } else {
      return { success: false, error: 'Teacher not found' }
    }
  } catch (error) {
    console.error('Error fetching teacher:', error)
    return { success: false, error: error.message }
  }
}

export const updateTeacher = async (teacherId, teacherData) => {
  try {
    const docRef = doc(db, 'teachers', teacherId)
    await updateDoc(docRef, {
      ...teacherData,
      updatedAt: new Date()
    })
    return { success: true }
  } catch (error) {
    console.error('Error updating teacher:', error)
    return { success: false, error: error.message }
  }
}

export const deleteTeacher = async (teacherId) => {
  try {
    const docRef = doc(db, 'teachers', teacherId)
    await deleteDoc(docRef)
    return { success: true }
  } catch (error) {
    console.error('Error deleting teacher:', error)
    return { success: false, error: error.message }
  }
}

// File Upload Functions
export const uploadImage = async (file, path) => {
  try {
    const storageRef = ref(storage, `${path}/${Date.now()}_${file.name}`)
    const snapshot = await uploadBytes(storageRef, file)
    const downloadURL = await getDownloadURL(snapshot.ref)
    return { success: true, url: downloadURL, path: snapshot.ref.fullPath }
  } catch (error) {
    console.error('Error uploading image:', error)
    return { success: false, error: error.message }
  }
}

export const deleteImage = async (imagePath) => {
  try {
    const imageRef = ref(storage, imagePath)
    await deleteObject(imageRef)
    return { success: true }
  } catch (error) {
    console.error('Error deleting image:', error)
    return { success: false, error: error.message }
  }
}

// Real-time listeners
export const subscribeToStudents = (callback) => {
  const q = query(studentsCollection, orderBy('createdAt', 'desc'))
  return onSnapshot(q, (querySnapshot) => {
    const students = []
    querySnapshot.forEach((doc) => {
      students.push({ id: doc.id, ...doc.data() })
    })
    callback(students)
  })
}

export const subscribeToTeachers = (callback) => {
  const q = query(teachersCollection, orderBy('createdAt', 'desc'))
  return onSnapshot(q, (querySnapshot) => {
    const teachers = []
    querySnapshot.forEach((doc) => {
      teachers.push({ id: doc.id, ...doc.data() })
    })
    callback(teachers)
  })
}
