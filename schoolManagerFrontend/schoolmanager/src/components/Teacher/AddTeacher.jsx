import React, { useState, useRef, useCallback } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { addTeacher, uploadImage } from '../../services/firebaseService'
import { 
  faCamera, 
  faUser, 
  faUpload, 
  faTrash, 
  faSave,
  faCalendar,
  faPhone,
  faEnvelope,
  faMapMarkerAlt,
  faIdCard,
  faBriefcase,
  faTimes,
  faBook,
  faAward
} from '@fortawesome/free-solid-svg-icons'

const AddTeacher = () => {
  // Form state
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    employeeId: '',
    department: '',
    subject: '',
    qualification: '',
    experience: '',
    joiningDate: '',
    salary: '',
    address: '',
    emergencyContact: '',
    emergencyPhone: '',
    bloodGroup: '',
    medicalConditions: ''
  })

  // Image and camera state
  const [profileImage, setProfileImage] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [showCamera, setShowCamera] = useState(false)
  const [cameraStream, setCameraStream] = useState(null)
  const [isCapturing, setIsCapturing] = useState(false)
  const [cameraReady, setCameraReady] = useState(false)
  
  // Form validation
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)

  // Refs
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const fileInputRef = useRef(null)

  // Start camera
  const startCamera = useCallback(async () => {
    try {
      console.log('Requesting camera access...')
      setCameraReady(false)
      
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: 'user'
        } 
      })
      
      console.log('Camera stream obtained:', stream)
      setCameraStream(stream)
      setShowCamera(true)
      
      // Use a slight delay to ensure the video element is ready
      setTimeout(() => {
        if (videoRef.current) {
          const video = videoRef.current
          video.srcObject = stream
          
          video.onloadedmetadata = () => {
            console.log('Video metadata loaded')
            video.play().catch(console.error)
          }
          
          video.oncanplay = () => {
            console.log('Video can start playing')
            video.play().catch(console.error)
          }
          
          video.onplaying = () => {
            console.log('Video is now playing')
            setCameraReady(true)
          }
          
          // Force play after a short delay
          setTimeout(() => {
            if (video.paused) {
              console.log('Forcing video play...')
              video.play().catch(console.error)
            }
          }, 500)
          
          // Fallback: set camera ready after timeout if events don't fire
          setTimeout(() => {
            if (!video.paused && video.readyState >= 2) {
              console.log('Camera ready via fallback check')
              setCameraReady(true)
            }
          }, 1500)
        }
      }, 100)
      
    } catch (error) {
      console.error('Error accessing camera:', error)
      setCameraReady(false)
      let errorMessage = 'Unable to access camera. '
      
      if (error.name === 'NotAllowedError') {
        errorMessage += 'Please allow camera permissions and try again.'
      } else if (error.name === 'NotFoundError') {
        errorMessage += 'No camera device found.'
      } else if (error.name === 'NotReadableError') {
        errorMessage += 'Camera is already in use by another application.'
      } else {
        errorMessage += 'Please check your camera and try again.'
      }
      
      alert(errorMessage)
      setShowCamera(false)
    }
  }, [])

  // Stop camera
  const stopCamera = useCallback(() => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop())
      setCameraStream(null)
    }
    setShowCamera(false)
    setCameraReady(false)
  }, [cameraStream])

  // Capture photo from camera
  const capturePhoto = useCallback(() => {
    if (!videoRef.current || !canvasRef.current || !cameraReady) {
      alert('Camera not ready. Please wait a moment and try again.')
      return
    }

    if (videoRef.current.videoWidth === 0 || videoRef.current.videoHeight === 0) {
      alert('Camera is not ready yet. Please wait a moment and try again.')
      return
    }

    setIsCapturing(true)
    
    const canvas = canvasRef.current
    const video = videoRef.current
    const context = canvas.getContext('2d')

    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    
    context.save()
    context.scale(-1, 1)
    context.drawImage(video, -canvas.width, 0, canvas.width, canvas.height)
    context.restore()
    
    canvas.toBlob((blob) => {
      if (!blob) {
        alert('Failed to capture image. Please try again.')
        setIsCapturing(false)
        return
      }
      
      const file = new File([blob], 'teacher-photo.jpg', { type: 'image/jpeg' })
      setProfileImage(file)
      
      const reader = new FileReader()
      reader.onload = (e) => {
        setImagePreview(e.target.result)
        setIsCapturing(false)
        stopCamera()
      }
      reader.onerror = () => {
        alert('Failed to process captured image. Please try again.')
        setIsCapturing(false)
      }
      reader.readAsDataURL(file)
    }, 'image/jpeg', 0.85)
  }, [cameraReady, stopCamera])

  // Handle file upload
  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file')
        return
      }
      
      if (file.size > 5 * 1024 * 1024) {
        alert('Image size should be less than 5MB')
        return
      }

      setProfileImage(file)
      
      const reader = new FileReader()
      reader.onload = (e) => {
        setImagePreview(e.target.result)
      }
      reader.readAsDataURL(file)
    }
  }

  // Remove image
  const removeImage = () => {
    setProfileImage(null)
    setImagePreview(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  // Validate form
  const validateForm = () => {
    const newErrors = {}

    const requiredFields = [
      'firstName', 'lastName', 'email', 'phone', 'dateOfBirth', 
      'gender', 'department', 'subject', 'qualification', 'joiningDate', 'address'
    ]

    requiredFields.forEach(field => {
      if (!formData[field] || !formData[field].toString().trim()) {
        const fieldName = field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())
        newErrors[field] = `${fieldName} is required`
      }
    })

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (formData.email && !emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    const phoneRegex = /^[+]?[1-9][\d]{0,15}$/
    if (formData.phone && !phoneRegex.test(formData.phone.replace(/[\s\-()]/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number'
    }

    if (formData.dateOfBirth) {
      const today = new Date()
      const birthDate = new Date(formData.dateOfBirth)
      
      console.log('🔍 NEW VALIDATION RUNNING - Birth date:', formData.dateOfBirth, 'Today:', today.toISOString().split('T')[0])
      
      // Check if birth date is in the future
      if (birthDate > today) {
        console.log('❌ Birth date is in the future')
        newErrors.dateOfBirth = 'Date of birth cannot be in the future'
      } else {
        // Calculate age more accurately
        let age = today.getFullYear() - birthDate.getFullYear()
        const monthDiff = today.getMonth() - birthDate.getMonth()
        
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
          age--
        }
        
        if (age < 21) {
          newErrors.dateOfBirth = `Teacher must be at least 21 years old (currently ${age} years old)`
        } else if (age > 70) {
          newErrors.dateOfBirth = `Teacher must be at most 70 years old (currently ${age} years old)`
        }
      }
    }

    setErrors(newErrors)
    
    // Debug logging
    if (Object.keys(newErrors).length > 0) {
      console.log('Validation failed with errors:', newErrors)
      console.log('Form data:', formData)
      console.log('Required fields:', ['firstName', 'lastName', 'email', 'phone', 'dateOfBirth', 'gender', 'department', 'subject', 'qualification', 'joiningDate', 'address'])
    }
    
    return Object.keys(newErrors).length === 0
  }

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      console.log('Form validation failed. Errors:', errors)
      console.log('Current form data:', formData)
      alert('Please fix the errors in the form. Check the console for details.')
      return
    }

    setIsLoading(true)

    try {
      let imageUrl = null
      let imagePath = null
      
      // Upload profile image if exists
      if (profileImage) {
        try {
          const imageResult = await uploadImage(profileImage, 'teachers')
          if (imageResult.success) {
            imageUrl = imageResult.url
            imagePath = imageResult.path
          } else {
            console.warn('Image upload failed:', imageResult.error)
            alert('Warning: Profile image could not be uploaded, but teacher data will be saved.')
          }
        } catch (imageError) {
          console.warn('Image upload error:', imageError)
          alert('Warning: Profile image could not be uploaded, but teacher data will be saved.')
        }
      }

      // Prepare teacher data
      const teacherData = {
        ...formData,
        profileImageUrl: imageUrl,
        profileImagePath: imagePath,
        status: 'Active' // Default status for new teachers
      }

      // Add teacher to Firebase
      const result = await addTeacher(teacherData)
      
      if (result.success) {
        alert('Teacher added successfully!')
        
        // Reset form
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          dateOfBirth: '',
          gender: '',
          employeeId: '',
          department: '',
          subject: '',
          qualification: '',
          experience: '',
          joiningDate: '',
          salary: '',
          address: '',
          emergencyContact: '',
          emergencyPhone: '',
          bloodGroup: '',
          medicalConditions: ''
        })
        setProfileImage(null)
        setImagePreview(null)
      } else {
        throw new Error(result.error)
      }
      
    } catch (error) {
      console.error('Error submitting form:', error)
      alert(`Error adding teacher: ${error.message}`)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="ml-60 min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Add New Teacher</h1>
          <p className="text-gray-600">Fill in the teacher information and capture or upload a profile photo</p>
        </div>

        {/* Error Summary */}
        {Object.keys(errors).length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex items-center mb-2">
              <FontAwesomeIcon icon={faTimes} className="w-5 h-5 text-red-600 mr-2" />
              <h3 className="text-red-800 font-semibold">Please fix the following errors:</h3>
            </div>
            <ul className="list-disc list-inside text-red-700 text-sm space-y-1">
              {Object.entries(errors).map(([field, error]) => (
                <li key={field}>{error}</li>
              ))}
            </ul>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Profile Image Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <FontAwesomeIcon icon={faUser} className="w-5 h-5 mr-2 text-cyan-600" />
              Profile Photo
            </h2>
            
            <div className="flex flex-col md:flex-row gap-6">
              {/* Image Preview */}
              <div className="flex-shrink-0">
                <div className="w-48 h-48 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center overflow-hidden bg-gray-50">
                  {imagePreview ? (
                    <img 
                      src={imagePreview} 
                      alt="Teacher Preview" 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-center text-gray-500">
                      <FontAwesomeIcon icon={faUser} className="w-16 h-16 mb-2" />
                      <p className="text-sm">No photo selected</p>
                    </div>
                  )}
                </div>
                
                {imagePreview && (
                  <button
                    type="button"
                    onClick={removeImage}
                    className="mt-2 w-full py-2 px-4 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors duration-200 flex items-center justify-center"
                  >
                    <FontAwesomeIcon icon={faTrash} className="w-4 h-4 mr-2" />
                    Remove Photo
                  </button>
                )}
              </div>

              {/* Camera/Upload Controls */}
              <div className="flex-1">
                {!showCamera ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={startCamera}
                        className="flex items-center justify-center py-3 px-4 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors duration-200"
                      >
                        <FontAwesomeIcon icon={faCamera} className="w-5 h-5 mr-2" />
                        Take Photo
                      </button>

                      <label className="flex items-center justify-center py-3 px-4 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200 cursor-pointer">
                        <FontAwesomeIcon icon={faUpload} className="w-5 h-5 mr-2" />
                        Upload Photo
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                    
                    <div className="text-sm text-gray-500 space-y-1">
                      <p><strong>Photo Requirements:</strong></p>
                      <p>• Supported formats: JPG, PNG, GIF</p>
                      <p>• Maximum size: 5MB</p>
                      <p>• Recommended: 400x400 pixels</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="relative">
                      <video
                        ref={videoRef}
                        className="w-full max-w-md h-64 bg-gray-900 rounded-lg object-cover"
                        autoPlay
                        muted
                        playsInline
                        style={{ transform: 'scaleX(-1)' }}
                      />
                      
                      {showCamera && !cameraReady && (
                        <div className="absolute inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center rounded-lg">
                          <div className="text-center text-white">
                            <div className="animate-pulse mb-2">
                              <FontAwesomeIcon icon={faCamera} className="w-8 h-8" />
                            </div>
                            <p className="text-sm">Initializing camera...</p>
                          </div>
                        </div>
                      )}
                      
                      {isCapturing && (
                        <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center rounded-lg">
                          <div className="text-center">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-600 mx-auto mb-2"></div>
                            <p className="text-sm text-gray-600">Capturing photo...</p>
                          </div>
                        </div>
                      )}
                      
                      {showCamera && cameraReady && (
                        <div className="absolute inset-2 border-2 border-cyan-400 rounded-lg pointer-events-none opacity-30"></div>
                      )}
                    </div>

                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={capturePhoto}
                        disabled={isCapturing || !cameraReady}
                        className="flex-1 py-2 px-4 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <FontAwesomeIcon icon={faCamera} className="w-4 h-4 mr-2" />
                        {isCapturing ? 'Capturing...' : cameraReady ? 'Capture' : 'Camera not ready'}
                      </button>
                      
                      <button
                        type="button"
                        onClick={stopCamera}
                        className="py-2 px-4 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors duration-200"
                      >
                        <FontAwesomeIcon icon={faTimes} className="w-4 h-4 mr-2" />
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <canvas ref={canvasRef} className="hidden" />

          {/* Personal Information */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <FontAwesomeIcon icon={faIdCard} className="w-5 h-5 mr-2 text-cyan-600" />
              Personal Information
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  First Name *
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent ${
                    errors.firstName ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter first name"
                />
                {errors.firstName && (
                  <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Last Name *
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent ${
                    errors.lastName ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter last name"
                />
                {errors.lastName && (
                  <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address *
                </label>
                <div className="relative">
                  <FontAwesomeIcon icon={faEnvelope} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent ${
                      errors.email ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="teacher@example.com"
                  />
                </div>
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number *
                </label>
                <div className="relative">
                  <FontAwesomeIcon icon={faPhone} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent ${
                      errors.phone ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="+1 234 567 8900"
                  />
                </div>
                {errors.phone && (
                  <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date of Birth *
                </label>
                <div className="relative">
                  <FontAwesomeIcon icon={faCalendar} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                    className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent ${
                      errors.dateOfBirth ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                </div>
                {errors.dateOfBirth && (
                  <p className="text-red-500 text-xs mt-1">{errors.dateOfBirth}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Gender *
                </label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent ${
                    errors.gender ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
                {errors.gender && (
                  <p className="text-red-500 text-xs mt-1">{errors.gender}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Employee ID
                </label>
                <input
                  type="text"
                  name="employeeId"
                  value={formData.employeeId}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  placeholder="Auto-generated if left empty"
                />
              </div>
            </div>
          </div>

          {/* Professional Information */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <FontAwesomeIcon icon={faBriefcase} className="w-5 h-5 mr-2 text-cyan-600" />
              Professional Information
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Department *
                </label>
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent ${
                    errors.department ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select department</option>
                  <option value="science">Science</option>
                  <option value="mathematics">Mathematics</option>
                  <option value="english">English</option>
                  <option value="social-studies">Social Studies</option>
                  <option value="arts">Arts</option>
                  <option value="physical-education">Physical Education</option>
                  <option value="computer-science">Computer Science</option>
                  <option value="languages">Languages</option>
                </select>
                {errors.department && (
                  <p className="text-red-500 text-xs mt-1">{errors.department}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Subject *
                </label>
                <div className="relative">
                  <FontAwesomeIcon icon={faBook} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent ${
                      errors.subject ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="e.g., Physics, Chemistry"
                  />
                </div>
                {errors.subject && (
                  <p className="text-red-500 text-xs mt-1">{errors.subject}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Qualification *
                </label>
                <div className="relative">
                  <FontAwesomeIcon icon={faAward} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    name="qualification"
                    value={formData.qualification}
                    onChange={handleInputChange}
                    className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent ${
                      errors.qualification ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="e.g., M.Sc., B.Ed."
                  />
                </div>
                {errors.qualification && (
                  <p className="text-red-500 text-xs mt-1">{errors.qualification}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Years of Experience
                </label>
                <input
                  type="number"
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  placeholder="Years"
                  min="0"
                  max="50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Joining Date *
                </label>
                <div className="relative">
                  <FontAwesomeIcon icon={faCalendar} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="date"
                    name="joiningDate"
                    value={formData.joiningDate}
                    onChange={handleInputChange}
                    className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent ${
                      errors.joiningDate ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                </div>
                {errors.joiningDate && (
                  <p className="text-red-500 text-xs mt-1">{errors.joiningDate}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Salary (Optional)
                </label>
                <input
                  type="number"
                  name="salary"
                  value={formData.salary}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  placeholder="Annual salary"
                />
              </div>
            </div>
          </div>

          {/* Address & Emergency Contact */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <FontAwesomeIcon icon={faMapMarkerAlt} className="w-5 h-5 mr-2 text-cyan-600" />
              Address & Emergency Information
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Home Address *
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  rows="3"
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent ${
                    errors.address ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter complete home address"
                />
                {errors.address && (
                  <p className="text-red-500 text-xs mt-1">{errors.address}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Emergency Contact Name
                  </label>
                  <input
                    type="text"
                    name="emergencyContact"
                    value={formData.emergencyContact}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                    placeholder="Emergency contact person"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Emergency Phone Number
                  </label>
                  <div className="relative">
                    <FontAwesomeIcon icon={faPhone} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="tel"
                      name="emergencyPhone"
                      value={formData.emergencyPhone}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                      placeholder="+1 234 567 8900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Blood Group
                  </label>
                  <select
                    name="bloodGroup"
                    value={formData.bloodGroup}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  >
                    <option value="">Select blood group</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Medical Conditions
                  </label>
                  <input
                    type="text"
                    name="medicalConditions"
                    value={formData.medicalConditions}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                    placeholder="Any medical conditions or allergies"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              className="py-2 px-6 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200"
            >
              Cancel
            </button>
            
            <button
              type="submit"
              disabled={isLoading}
              className="py-2 px-6 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            >
              <FontAwesomeIcon icon={faSave} className="w-4 h-4 mr-2" />
              {isLoading ? 'Adding Teacher...' : 'Add Teacher'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddTeacher
