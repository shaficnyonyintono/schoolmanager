import React, { useState, useMemo, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { getTeachers, subscribeToTeachers } from '../../services/firebaseService'
import { 
  faSearch, 
  faFilter, 
  faUser,
  faEnvelope,
  faPhone,
  faCalendar,
  faIdCard,
  faBriefcase,
  faBook,
  faAward,
  faUserTie,
  faChalkboardTeacher,
  faTimes,
  faUsers,
  faBuilding,
  faSort,
  faSortUp,
  faSortDown,
  faEye,
  faEdit,
  faTrash,
  faDownload,
  faPlus,
  faClock,
  faGraduationCap,
  faDollarSign,
  faMapMarkerAlt,
  faFilterCircleXmark,
  faEllipsisV,
  faCheckCircle,
  faExclamationTriangle
} from '@fortawesome/free-solid-svg-icons'

// Sample teacher data (fallback)
const MOCK_TEACHERS = [
  {
    id: 1,
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@school.com',
    phone: '+1 234 567 8901',
    dateOfBirth: '1985-03-15',
    gender: 'Female',
    employeeId: 'TCH001',
    department: 'Science',
    subject: 'Physics',
    qualification: 'M.Sc. Physics, B.Ed.',
    experience: '8',
    joiningDate: '2016-08-15',
    salary: '65000',
    address: '123 Oak Street, Springfield, IL 62701',
    emergencyContact: 'Michael Johnson',
    emergencyPhone: '+1 234 567 8902',
    bloodGroup: 'O+',
    medicalConditions: 'None',
    profileImage: null,
    status: 'Active'
  },
  {
    id: 2,
    firstName: 'David',
    lastName: 'Martinez',
    email: 'david.martinez@school.com',
    phone: '+1 234 567 8903',
    dateOfBirth: '1982-07-22',
    gender: 'Male',
    employeeId: 'TCH002',
    department: 'Mathematics',
    subject: 'Calculus & Algebra',
    qualification: 'M.Sc. Mathematics',
    experience: '12',
    joiningDate: '2012-09-01',
    salary: '72000',
    address: '456 Maple Avenue, Springfield, IL 62702',
    emergencyContact: 'Maria Martinez',
    emergencyPhone: '+1 234 567 8904',
    bloodGroup: 'A+',
    medicalConditions: 'None',
    profileImage: null,
    status: 'Active'
  },
  {
    id: 3,
    firstName: 'Emily',
    lastName: 'Chen',
    email: 'emily.chen@school.com',
    phone: '+1 234 567 8905',
    dateOfBirth: '1990-11-08',
    gender: 'Female',
    employeeId: 'TCH003',
    department: 'English',
    subject: 'English Literature',
    qualification: 'M.A. English, B.Ed.',
    experience: '5',
    joiningDate: '2019-01-15',
    salary: '58000',
    address: '789 Pine Road, Springfield, IL 62703',
    emergencyContact: 'James Chen',
    emergencyPhone: '+1 234 567 8906',
    bloodGroup: 'B+',
    medicalConditions: 'None',
    profileImage: null,
    status: 'Active'
  },
  {
    id: 4,
    firstName: 'Robert',
    lastName: 'Williams',
    email: 'robert.williams@school.com',
    phone: '+1 234 567 8907',
    dateOfBirth: '1978-05-30',
    gender: 'Male',
    employeeId: 'TCH004',
    department: 'Social Studies',
    subject: 'History & Geography',
    qualification: 'M.A. History, B.Ed.',
    experience: '15',
    joiningDate: '2009-08-20',
    salary: '75000',
    address: '321 Elm Street, Springfield, IL 62704',
    emergencyContact: 'Linda Williams',
    emergencyPhone: '+1 234 567 8908',
    bloodGroup: 'AB+',
    medicalConditions: 'Hypertension',
    profileImage: null,
    status: 'Active'
  },
  {
    id: 5,
    firstName: 'Jessica',
    lastName: 'Taylor',
    email: 'jessica.taylor@school.com',
    phone: '+1 234 567 8909',
    dateOfBirth: '1988-09-12',
    gender: 'Female',
    employeeId: 'TCH005',
    department: 'Computer Science',
    subject: 'Programming & Web Development',
    qualification: 'M.Tech. Computer Science',
    experience: '7',
    joiningDate: '2017-07-01',
    salary: '68000',
    address: '654 Cedar Lane, Springfield, IL 62705',
    emergencyContact: 'Mark Taylor',
    emergencyPhone: '+1 234 567 8910',
    bloodGroup: 'O-',
    medicalConditions: 'None',
    profileImage: null,
    status: 'Active'
  },
  {
    id: 6,
    firstName: 'Michael',
    lastName: 'Brown',
    email: 'michael.brown@school.com',
    phone: '+1 234 567 8911',
    dateOfBirth: '1984-12-25',
    gender: 'Male',
    employeeId: 'TCH006',
    department: 'Arts',
    subject: 'Fine Arts & Drawing',
    qualification: 'M.F.A., B.Ed.',
    experience: '10',
    joiningDate: '2014-06-15',
    salary: '62000',
    address: '987 Birch Avenue, Springfield, IL 62706',
    emergencyContact: 'Sarah Brown',
    emergencyPhone: '+1 234 567 8912',
    bloodGroup: 'A-',
    medicalConditions: 'None',
    profileImage: null,
    status: 'On Leave'
  }
]

const AllTeachers = () => {
  const navigate = useNavigate()
  
  // Firebase state management
  const [teachers, setTeachers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch teachers from Firebase
  useEffect(() => {
    const fetchTeachers = async () => {
      setLoading(true)
      try {
        const result = await getTeachers()
        if (result.success) {
          setTeachers(result.data)
        } else {
          setError(result.error)
          // Fallback to mock data if Firebase fails
          setTeachers(MOCK_TEACHERS)
        }
      } catch (err) {
        setError(err.message)
        // Fallback to mock data if Firebase fails
        setTeachers(MOCK_TEACHERS)
      } finally {
        setLoading(false)
      }
    }

    fetchTeachers()

    // Set up real-time listener
    const unsubscribe = subscribeToTeachers((updatedTeachers) => {
      setTeachers(updatedTeachers)
    })

    return () => unsubscribe()
  }, [])

  // Filter and search state
  const [searchTerm, setSearchTerm] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [experienceFilter, setExperienceFilter] = useState('all')
  const [selectedTeacher, setSelectedTeacher] = useState(null)
  
  // UI state
  const [sortBy, setSortBy] = useState('name')
  const [sortOrder, setSortOrder] = useState('asc')
  const [showFilters, setShowFilters] = useState(false)
  const [isLoading] = useState(false)

  // Calculate summary metrics
  const metrics = useMemo(() => {
    const activeTeachers = teachers.filter(t => t.status === 'Active').length
    const onLeave = teachers.filter(t => t.status === 'On Leave').length
    const departments = [...new Set(teachers.map(t => t.department))].length
    const avgExperience = Math.round(
      teachers.reduce((sum, t) => sum + parseInt(t.experience || 0), 0) / teachers.length
    )

    return {
      total: teachers.length,
      active: activeTeachers,
      onLeave: onLeave,
      departments: departments,
      avgExperience: avgExperience
    }
  }, [teachers])

  // Filter and search teachers
  const filteredAndSortedTeachers = useMemo(() => {
    let filtered = teachers.filter(teacher => {
      const matchesSearch = searchTerm === '' || 
        teacher.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.department.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesDepartment = departmentFilter === 'all' || teacher.department === departmentFilter
      const matchesStatus = statusFilter === 'all' || teacher.status === statusFilter
      
      const matchesExperience = experienceFilter === 'all' || 
        (experienceFilter === '0-5' && parseInt(teacher.experience) <= 5) ||
        (experienceFilter === '6-10' && parseInt(teacher.experience) >= 6 && parseInt(teacher.experience) <= 10) ||
        (experienceFilter === '11-15' && parseInt(teacher.experience) >= 11 && parseInt(teacher.experience) <= 15) ||
        (experienceFilter === '15+' && parseInt(teacher.experience) > 15)

      return matchesSearch && matchesDepartment && matchesStatus && matchesExperience
    })

    // Sort the filtered results
    filtered.sort((a, b) => {
      let aValue, bValue
      
      switch (sortBy) {
        case 'name':
          aValue = `${a.firstName} ${a.lastName}`.toLowerCase()
          bValue = `${b.firstName} ${b.lastName}`.toLowerCase()
          break
        case 'department':
          aValue = a.department.toLowerCase()
          bValue = b.department.toLowerCase()
          break
        case 'experience':
          aValue = parseInt(a.experience)
          bValue = parseInt(b.experience)
          break
        case 'joiningDate':
          aValue = new Date(a.joiningDate)
          bValue = new Date(b.joiningDate)
          break
        case 'salary':
          aValue = parseInt(a.salary)
          bValue = parseInt(b.salary)
          break
        default:
          aValue = a.firstName.toLowerCase()
          bValue = b.firstName.toLowerCase()
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : aValue < bValue ? -1 : 0
      } else {
        return aValue < bValue ? 1 : aValue > bValue ? -1 : 0
      }
    })

    return filtered
  }, [teachers, searchTerm, departmentFilter, statusFilter, experienceFilter, sortBy, sortOrder])

  // Get unique departments
  const departments = useMemo(() => {
    return [...new Set(teachers.map(t => t.department))].sort()
  }, [teachers])

  // Calculate age
  const calculateAge = (dateOfBirth) => {
    const today = new Date()
    const birthDate = new Date(dateOfBirth)
    let age = today.getFullYear() - birthDate.getFullYear()
    const monthDiff = today.getMonth() - birthDate.getMonth()
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--
    }
    return age
  }

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  }

  // Loading state
  if (loading) {
    return (
      <div className="ml-60 min-h-screen bg-gray-50 p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-cyan-600 border-t-transparent mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Loading Teachers...</h2>
          <p className="text-gray-600">Please wait while we fetch the teacher data</p>
        </div>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="ml-60 min-h-screen bg-gray-50 p-4 lg:p-6 flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="bg-red-100 rounded-full p-4 mx-auto mb-4 w-16 h-16 flex items-center justify-center">
            <FontAwesomeIcon icon={faTimes} className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Error Loading Teachers</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="ml-60 min-h-screen bg-gray-50 p-4 lg:p-6 flex flex-col">
      <div className="w-full max-w-none mx-auto flex-1 flex flex-col" style={{ width: '95%' }}>
        {/* Enhanced Header */}
        <div className="mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
            <div>
              <h1 className="text-xl font-bold text-gray-900 mb-1 flex items-center">
                <FontAwesomeIcon icon={faChalkboardTeacher} className="w-5 h-5 mr-2 text-cyan-600" />
                All Teachers
              </h1>
              <p className="text-gray-600 text-sm">Comprehensive teacher management and analytics dashboard</p>
            </div>
            
            <div className="flex items-center gap-3 mt-4 lg:mt-0">
              {/* Action Buttons */}
              <button 
                onClick={() => navigate('/add-teacher')}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200 flex items-center"
              >
                <FontAwesomeIcon icon={faPlus} className="w-4 h-4 mr-2" />
                Add Teacher
              </button>
              
              <button className="px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors duration-200 flex items-center">
                <FontAwesomeIcon icon={faDownload} className="w-4 h-4 mr-2" />
                Export
              </button>
            </div>
          </div>
        </div>

        {/* Enhanced Summary Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-5">
          <div className="bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-lg shadow-sm p-3 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-cyan-100 text-xs font-medium mb-0.5">Total Teachers</p>
                <p className="text-xl font-bold">{metrics.total}</p>
                <p className="text-cyan-100 text-xs mt-0.5">All registered staff</p>
              </div>
              <div className="bg-white bg-opacity-20 rounded-full p-1.5">
                <FontAwesomeIcon icon={faUsers} className="w-4 h-4" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-cyan-600 to-cyan-700 rounded-lg shadow-sm p-3 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-cyan-100 text-xs font-medium mb-0.5">Active Teachers</p>
                <p className="text-xl font-bold">{metrics.active}</p>
                <p className="text-cyan-100 text-xs mt-0.5">Currently working</p>
              </div>
              <div className="bg-white bg-opacity-20 rounded-full p-1.5">
                <FontAwesomeIcon icon={faCheckCircle} className="w-4 h-4" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-cyan-400 to-cyan-500 rounded-lg shadow-sm p-3 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-cyan-100 text-xs font-medium mb-0.5">On Leave</p>
                <p className="text-xl font-bold">{metrics.onLeave}</p>
                <p className="text-cyan-100 text-xs mt-0.5">Temporary absence</p>
              </div>
              <div className="bg-white bg-opacity-20 rounded-full p-1.5">
                <FontAwesomeIcon icon={faClock} className="w-4 h-4" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-cyan-600 to-cyan-700 rounded-lg shadow-sm p-3 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-cyan-100 text-xs font-medium mb-0.5">Departments</p>
                <p className="text-xl font-bold">{metrics.departments}</p>
                <p className="text-cyan-100 text-xs mt-0.5">Academic divisions</p>
              </div>
              <div className="bg-white bg-opacity-20 rounded-full p-1.5">
                <FontAwesomeIcon icon={faBuilding} className="w-4 h-4" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-cyan-700 to-cyan-800 rounded-lg shadow-sm p-3 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-cyan-100 text-xs font-medium mb-0.5">Avg Experience</p>
                <p className="text-xl font-bold">{metrics.avgExperience} yrs</p>
                <p className="text-cyan-100 text-xs mt-0.5">Team expertise</p>
              </div>
              <div className="bg-white bg-opacity-20 rounded-full p-1.5">
                <FontAwesomeIcon icon={faGraduationCap} className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>

        {/* Advanced Search and Filter Bar */}
        <div className="bg-white rounded-lg shadow-md border border-gray-200 mb-6">
          {/* Search Row */}
          <div className="p-4 border-b border-gray-200">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
              {/* Advanced Search */}
              <div className="lg:col-span-5 relative">
                <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search by name, ID, email, subject, or department..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-sm"
                />
              </div>

              {/* Sort By */}
              <div className="lg:col-span-2">
                <label className="block text-xs font-medium text-gray-700 mb-1">Sort by</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full py-1.5 px-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-sm"
                >
                  <option value="name">Name</option>
                  <option value="department">Department</option>
                  <option value="experience">Experience</option>
                  <option value="joiningDate">Joining Date</option>
                  <option value="salary">Salary</option>
                </select>
              </div>

              {/* Sort Order */}
              <div className="lg:col-span-2">
                <label className="block text-xs font-medium text-gray-700 mb-1">Order</label>
                <div className="flex bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() => setSortOrder('asc')}
                    className={`flex-1 py-1 px-2 rounded text-sm font-medium transition-colors ${
                      sortOrder === 'asc' ? 'bg-white text-cyan-600 shadow-sm' : 'text-gray-600'
                    }`}
                  >
                    <FontAwesomeIcon icon={faSortUp} className="w-3 h-3 mr-1" />
                    Asc
                  </button>
                  <button
                    onClick={() => setSortOrder('desc')}
                    className={`flex-1 py-1 px-2 rounded text-sm font-medium transition-colors ${
                      sortOrder === 'desc' ? 'bg-white text-cyan-600 shadow-sm' : 'text-gray-600'
                    }`}
                  >
                    <FontAwesomeIcon icon={faSortDown} className="w-3 h-3 mr-1" />
                    Desc
                  </button>
                </div>
              </div>

              {/* Filter Toggle */}
              <div className="lg:col-span-2">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`w-full py-2 px-4 rounded-lg border transition-colors ${
                    showFilters || departmentFilter !== 'all' || statusFilter !== 'all' || experienceFilter !== 'all'
                      ? 'bg-cyan-600 text-white border-cyan-600' 
                      : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <FontAwesomeIcon icon={faFilter} className="w-4 h-4 mr-2" />
                  Filters
                  {(departmentFilter !== 'all' || statusFilter !== 'all' || experienceFilter !== 'all') && (
                    <span className="ml-2 bg-white bg-opacity-20 rounded-full px-2 py-0.5 text-xs">
                      {[departmentFilter !== 'all', statusFilter !== 'all', experienceFilter !== 'all'].filter(Boolean).length}
                    </span>
                  )}
                </button>
              </div>

              {/* Quick Actions */}
              <div className="lg:col-span-1">
                <button className="w-full py-2 px-3 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                  <FontAwesomeIcon icon={faEllipsisV} className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Advanced Filters (Collapsible) */}
          {showFilters && (
            <div className="p-6 bg-gray-50 border-b border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {/* Department Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                  <select
                    value={departmentFilter}
                    onChange={(e) => setDepartmentFilter(e.target.value)}
                    className="w-full py-2 px-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  >
                    <option value="all">All Departments</option>
                    {departments.map(dept => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>

                {/* Status Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full py-2 px-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  >
                    <option value="all">All Status</option>
                    <option value="Active">Active</option>
                    <option value="On Leave">On Leave</option>
                  </select>
                </div>

                {/* Experience Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Experience</label>
                  <select
                    value={experienceFilter}
                    onChange={(e) => setExperienceFilter(e.target.value)}
                    className="w-full py-2 px-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  >
                    <option value="all">All Experience</option>
                    <option value="0-5">0-5 years</option>
                    <option value="6-10">6-10 years</option>
                    <option value="11-15">11-15 years</option>
                    <option value="15+">15+ years</option>
                  </select>
                </div>

                {/* Clear Filters */}
                <div className="flex items-end">
                  <button
                    onClick={() => {
                      setDepartmentFilter('all')
                      setStatusFilter('all')
                      setExperienceFilter('all')
                      setSearchTerm('')
                    }}
                    className="w-full py-2 px-4 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    <FontAwesomeIcon icon={faFilterCircleXmark} className="w-4 h-4 mr-2" />
                    Clear All
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Results Info */}
          <div className="px-6 py-3 bg-gray-50 text-sm text-gray-600 flex justify-between items-center">
            <span>
              Showing <span className="font-semibold text-gray-900">{filteredAndSortedTeachers.length}</span> of <span className="font-semibold text-gray-900">{teachers.length}</span> teachers
            </span>
            {isLoading && (
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-cyan-600 border-t-transparent mr-2"></div>
                <span>Loading...</span>
              </div>
            )}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex gap-6 h-full">
          {/* Teachers Display - Scrollable */}
          <div className="flex-1 flex flex-col">
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden flex-1 flex flex-col">
              <div className="overflow-y-auto flex-1" style={{ minHeight: 0 }}>
                {filteredAndSortedTeachers.length === 0 ? (
                  <div className="p-8 text-center text-gray-500">
                    <FontAwesomeIcon icon={faChalkboardTeacher} className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No teachers found</h3>
                    <p className="text-gray-600 mb-4 text-sm">Try adjusting your search criteria or filters</p>
                    <button 
                      onClick={() => {
                        setSearchTerm('')
                        setDepartmentFilter('all')
                        setStatusFilter('all')
                        setExperienceFilter('all')
                      }}
                      className="px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors"
                    >
                      Clear Filters
                    </button>
                  </div>
                ) : (
                  <div className="divide-y divide-gray-200">
                    {filteredAndSortedTeachers.map((teacher) => (
                      <div
                        key={teacher.id}
                        onClick={() => setSelectedTeacher(teacher)}
                        className={`p-4 cursor-pointer transition-all duration-200 ${
                          selectedTeacher?.id === teacher.id 
                            ? 'bg-gradient-to-r from-cyan-50 to-cyan-100 border-l-4 border-cyan-600' 
                            : 'hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-6 flex-1">
                            {/* Profile Image/Icon */}
                            <div className="flex-shrink-0">
                              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center text-white font-bold text-sm shadow-lg">
                                {teacher.firstName.charAt(0)}{teacher.lastName.charAt(0)}
                              </div>
                            </div>

                            {/* Teacher Info */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-3 mb-1.5">
                                <h3 className="text-base font-bold text-gray-900">
                                  {teacher.firstName} {teacher.lastName}
                                </h3>
                                <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                                  teacher.status === 'Active' 
                                    ? 'bg-green-100 text-green-700' 
                                    : 'bg-orange-100 text-orange-700'
                                }`}>
                                  <FontAwesomeIcon icon={teacher.status === 'Active' ? faCheckCircle : faExclamationTriangle} className="w-3 h-3 mr-1" />
                                  {teacher.status}
                                </span>
                              </div>
                              
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                                <div className="flex items-center text-gray-600">
                                  <FontAwesomeIcon icon={faIdCard} className="w-4 h-4 mr-2 text-cyan-500" />
                                  <span className="font-medium">{teacher.employeeId}</span>
                                  <span className="mx-2">•</span>
                                  <span>{teacher.department}</span>
                                </div>
                                <div className="flex items-center text-gray-600">
                                  <FontAwesomeIcon icon={faBook} className="w-4 h-4 mr-2 text-cyan-500" />
                                  <span className="truncate">{teacher.subject}</span>
                                </div>
                                <div className="flex items-center text-gray-600">
                                  <FontAwesomeIcon icon={faEnvelope} className="w-4 h-4 mr-2 text-cyan-600" />
                                  <span className="truncate">{teacher.email}</span>
                                </div>
                              </div>
                            </div>

                            {/* Stats & Actions */}
                            <div className="flex items-center space-x-6">
                              <div className="text-center">
                                <p className="text-xs text-gray-500 mb-0.5">Experience</p>
                                <p className="text-sm font-bold text-cyan-600">{teacher.experience}</p>
                                <p className="text-xs text-gray-500">years</p>
                              </div>
                              
                              <div className="text-center">
                                <p className="text-xs text-gray-500 mb-0.5">Salary</p>
                                <p className="text-sm font-bold text-cyan-600">${parseInt(teacher.salary).toLocaleString()}</p>
                                <p className="text-xs text-gray-500">annual</p>
                              </div>

                              <div className="flex space-x-2">
                                <button 
                                  className="p-2 text-cyan-600 hover:bg-cyan-100 rounded-lg transition-colors"
                                  title="View Details"
                                >
                                  <FontAwesomeIcon icon={faEye} className="w-4 h-4" />
                                </button>
                                <button 
                                  className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                                  title="Edit Teacher"
                                >
                                  <FontAwesomeIcon icon={faEdit} className="w-4 h-4" />
                                </button>
                                <button 
                                  className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                                  title="Remove Teacher"
                                >
                                  <FontAwesomeIcon icon={faTrash} className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Enhanced Teacher Details Panel */}
          {selectedTeacher && (
            <div className="w-96 flex-shrink-0 self-start">
              <div className="bg-white rounded-xl shadow-xl border border-gray-200 sticky top-4 overflow-hidden flex flex-col" style={{ maxHeight: 'calc(100vh - 2rem)' }}>
                {/* Enhanced Header */}
                <div className="relative bg-gradient-to-br from-cyan-600 via-cyan-700 to-cyan-800 p-4">
                  <div className="absolute inset-0 bg-black bg-opacity-10"></div>
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-bold text-white flex items-center">
                        <FontAwesomeIcon icon={faChalkboardTeacher} className="w-4 h-4 mr-2" />
                        Teacher Profile
                      </h3>
                      <button
                        onClick={() => setSelectedTeacher(null)}
                        className="text-white hover:text-gray-200 transition-colors p-2 hover:bg-white hover:bg-opacity-10 rounded-full"
                      >
                        <FontAwesomeIcon icon={faTimes} className="w-5 h-5" />
                      </button>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-cyan-600 font-bold text-lg shadow-lg">
                          {selectedTeacher.firstName.charAt(0)}{selectedTeacher.lastName.charAt(0)}
                        </div>
                        <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white flex items-center justify-center ${
                          selectedTeacher.status === 'Active' ? 'bg-cyan-500' : 'bg-cyan-400'
                        }`}>
                          <FontAwesomeIcon 
                            icon={selectedTeacher.status === 'Active' ? faCheckCircle : faExclamationTriangle} 
                            className="w-2.5 h-2.5 text-white" 
                          />
                        </div>
                      </div>
                      <div className="text-white flex-1">
                        <h4 className="font-bold text-lg mb-0.5">
                          {selectedTeacher.firstName} {selectedTeacher.lastName}
                        </h4>
                        <p className="text-cyan-100 text-xs font-medium mb-0.5">{selectedTeacher.employeeId}</p>
                        <p className="text-cyan-200 text-xs">{selectedTeacher.department} • {selectedTeacher.subject}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Enhanced Details - Scrollable */}
                <div className="overflow-y-auto flex-1" style={{ minHeight: 0 }}>
                  <div className="p-4 space-y-4">
                    {/* Personal Information */}
                    <div>
                      <h4 className="text-xs font-semibold text-gray-900 mb-2 flex items-center">
                        <FontAwesomeIcon icon={faUser} className="w-3 h-3 mr-1.5 text-cyan-600" />
                        Personal Information
                      </h4>
                      <div className="space-y-1.5 text-xs">
                        <div className="flex justify-between">
                          <span className="text-gray-500">Gender:</span>
                          <span className="text-gray-900 font-medium">{selectedTeacher.gender}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Age:</span>
                          <span className="text-gray-900 font-medium">
                            {calculateAge(selectedTeacher.dateOfBirth)} years
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">DOB:</span>
                          <span className="text-gray-900 font-medium">
                            {formatDate(selectedTeacher.dateOfBirth)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Blood Group:</span>
                          <span className="text-gray-900 font-medium">{selectedTeacher.bloodGroup}</span>
                        </div>
                      </div>
                    </div>

                    <hr className="border-gray-200" />

                    {/* Professional Information */}
                    <div>
                      <h4 className="text-xs font-semibold text-gray-900 mb-2 flex items-center">
                        <FontAwesomeIcon icon={faBriefcase} className="w-3 h-3 mr-1.5 text-cyan-600" />
                        Professional Information
                      </h4>
                      <div className="space-y-1.5 text-xs">
                        <div className="flex justify-between">
                          <span className="text-gray-500">Department:</span>
                          <span className="text-gray-900 font-medium">{selectedTeacher.department}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Subject:</span>
                          <span className="text-gray-900 font-medium">{selectedTeacher.subject}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Qualification:</span>
                          <span className="text-gray-900 font-medium text-right">{selectedTeacher.qualification}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Experience:</span>
                          <span className="text-gray-900 font-medium">{selectedTeacher.experience} years</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Joining Date:</span>
                          <span className="text-gray-900 font-medium">
                            {formatDate(selectedTeacher.joiningDate)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Salary:</span>
                          <span className="text-gray-900 font-medium">
                            ${parseInt(selectedTeacher.salary).toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Status:</span>
                          <span className={`font-medium ${
                            selectedTeacher.status === 'Active' ? 'text-green-600' : 'text-orange-600'
                          }`}>
                            {selectedTeacher.status}
                          </span>
                        </div>
                      </div>
                    </div>

                    <hr className="border-gray-200" />

                    {/* Contact Information */}
                    <div>
                      <h4 className="text-xs font-semibold text-gray-900 mb-2 flex items-center">
                        <FontAwesomeIcon icon={faPhone} className="w-3 h-3 mr-1.5 text-cyan-600" />
                        Contact Information
                      </h4>
                      <div className="space-y-1.5 text-xs">
                        <div>
                          <p className="text-gray-500 mb-1">Email:</p>
                          <p className="text-gray-900 font-medium break-words">{selectedTeacher.email}</p>
                        </div>
                        <div>
                          <p className="text-gray-500 mb-1">Phone:</p>
                          <p className="text-gray-900 font-medium">{selectedTeacher.phone}</p>
                        </div>
                        <div>
                          <p className="text-gray-500 mb-1">Address:</p>
                          <p className="text-gray-900 font-medium">{selectedTeacher.address}</p>
                        </div>
                      </div>
                    </div>

                    <hr className="border-gray-200" />

                    {/* Emergency Contact */}
                    <div>
                      <h4 className="text-xs font-semibold text-gray-900 mb-2 flex items-center">
                        <FontAwesomeIcon icon={faPhone} className="w-3 h-3 mr-1.5 text-cyan-600" />
                        Emergency Contact
                      </h4>
                      <div className="space-y-1.5 text-xs">
                        <div className="flex justify-between">
                          <span className="text-gray-500">Contact Name:</span>
                          <span className="text-gray-900 font-medium">{selectedTeacher.emergencyContact}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Contact Phone:</span>
                          <span className="text-gray-900 font-medium">{selectedTeacher.emergencyPhone}</span>
                        </div>
                      </div>
                    </div>

                    {selectedTeacher.medicalConditions && selectedTeacher.medicalConditions !== 'None' && (
                      <>
                        <hr className="border-gray-200" />
                        <div>
                          <h4 className="text-xs font-semibold text-gray-900 mb-1">Medical Conditions</h4>
                          <p className="text-xs text-cyan-600 font-medium">{selectedTeacher.medicalConditions}</p>
                        </div>
                      </>
                    )}

                    {/* Enhanced Action Buttons */}
                    <div className="pt-4 border-t border-gray-200 space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <button className="py-2 px-3 bg-cyan-600 text-white rounded-md hover:bg-cyan-700 transition-colors duration-200 flex items-center justify-center text-xs font-medium">
                          <FontAwesomeIcon icon={faEdit} className="w-3 h-3 mr-1" />
                          Edit
                        </button>
                        <button className="py-2 px-3 bg-cyan-700 text-white rounded-md hover:bg-cyan-800 transition-colors duration-200 flex items-center justify-center text-xs font-medium">
                          <FontAwesomeIcon icon={faEye} className="w-3 h-3 mr-1" />
                          View
                        </button>
                      </div>
                      
                      <button className="w-full py-2 px-3 bg-cyan-600 text-white rounded-md hover:bg-cyan-700 transition-colors duration-200 flex items-center justify-center text-xs font-medium">
                        <FontAwesomeIcon icon={faDownload} className="w-3 h-3 mr-1" />
                        Download Profile
                      </button>
                      
                      <button className="w-full py-2 px-3 bg-cyan-50 text-cyan-600 rounded-md hover:bg-cyan-100 transition-colors duration-200 flex items-center justify-center text-xs font-medium border border-cyan-200">
                        <FontAwesomeIcon icon={faTrash} className="w-3 h-3 mr-1" />
                        Remove Teacher
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AllTeachers
