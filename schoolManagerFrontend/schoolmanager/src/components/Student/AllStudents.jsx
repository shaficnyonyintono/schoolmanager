import React, { useMemo, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { getStudents, subscribeToStudents } from '../../services/firebaseService'
import {
  faSearch,
  faUserPlus,
  faFilter,
  faCircle,
  faArrowRotateRight,
  faTimes,
  faUser,
  faEnvelope,
  faPhone,
  faCalendar,
  faMapMarkerAlt,
  faIdCard,
  faGraduationCap,
  faUsers
} from '@fortawesome/free-solid-svg-icons'
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement } from 'chart.js'
import { Pie, Line } from 'react-chartjs-2'

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement)

const STUDENTS = [
  {
    id: 'STU-3011',
    firstName: 'Aria',
    lastName: 'Patel',
    class: 'Senior 4',
    stream: 'Science',
    email: 'aria.patel@example.com',
    phone: '+256 555-0101',
    guardian: 'Nisha Patel',
    guardianPhone: '+1 555-0201',
    guardianEmail: 'nisha.patel@email.com',
    dateOfBirth: '2009-03-15',
    gender: 'female',
    address: '123 Maple Street, Springfield, IL 62701',
    emergencyContact: 'Raj Patel',
    emergencyPhone: '+1 555-0301',
    bloodGroup: 'A+',
    medicalConditions: 'None',
    status: 'active',
    attendance: 97,
    profileImage: null
  },
  {
    id: 'STU-3012',
    firstName: 'SHAFIC',
    lastName: 'NYONYINTONO',
    class: 'Senior 6',
    stream: 'sciences',
    email: 'shaficnyonyintono@example.com',
    phone: '+256 700000001',
    guardian: 'Ali Nyonyintono',
    guardianPhone: '+256 700000002',
    guardianEmail: 'ali@email.com',
    dateOfBirth: '2002-09-09',
    gender: 'male',
    address: 'example address, kampala, uganda',
    emergencyContact: 'ali nyonyintono',
    emergencyPhone: '+256 700000002',
    bloodGroup: 'O+',
    medicalConditions: 'None',
    status: 'active',
    attendance: 94,
    profileImage: null
  },
  {
    id: 'STU-3013',
    firstName: 'Sophia',
    lastName: 'Garcia',
    class: 'Senior 5',
    stream: 'Business',
    email: 'sophia.garcia@example.com',
    phone: '+256 555-0103',
    guardian: 'Ana Garcia',
    guardianPhone: '+1 555-0203',
    guardianEmail: 'ana.garcia@email.com',
    dateOfBirth: '2008-12-10',
    gender: 'female',
    address: '789 Pine Road, Springfield, IL 62703',
    emergencyContact: 'Carlos Garcia',
    emergencyPhone: '+1 555-0303',
    bloodGroup: 'B+',
    medicalConditions: 'Asthma',
    status: 'pending',
    attendance: 82,
    profileImage: null
  },
  {
    id: 'STU-3014',
    firstName: 'Ethan',
    lastName: 'Khan',
    class: 'Senior 3',
    stream: 'General',
    email: 'ethan.khan@example.com',
    phone: '+256 555-0104',
    guardian: 'Imran Khan',
    guardianPhone: '+1 555-0204',
    guardianEmail: 'imran.khan@email.com',
    dateOfBirth: '2010-05-18',
    gender: 'male',
    address: '321 Cedar Lane, Springfield, IL 62704',
    emergencyContact: 'Fatima Khan',
    emergencyPhone: '+1 555-0304',
    bloodGroup: 'AB+',
    medicalConditions: 'None',
    status: 'inactive',
    attendance: 68,
    profileImage: null
  },
  {
    id: 'STU-3015',
    firstName: 'Mia',
    lastName: 'Johnson',
    class: 'Senior 2',
    stream: 'Arts',
    email: 'mia.johnson@example.com',
    phone: '+256 555-0105',
    guardian: 'Christina Johnson',
    guardianPhone: '+1 555-0205',
    guardianEmail: 'christina.johnson@email.com',
    dateOfBirth: '2011-01-25',
    gender: 'female',
    address: '654 Elm Street, Springfield, IL 62705',
    emergencyContact: 'Michael Johnson',
    emergencyPhone: '+1 555-0305',
    bloodGroup: 'O-',
    medicalConditions: 'Food allergies (nuts)',
    status: 'active',
    attendance: 99,
    profileImage: null
  },
  {
    id: 'STU-3016',
    firstName: 'Noah',
    lastName: 'Silva',
    class: 'Senior 1',
    stream: 'Science',
    email: 'noah.silva@example.com',
    phone: '+256 555-0106',
    guardian: 'Arturo Silva',
    guardianPhone: '+1 555-0206',
    guardianEmail: 'arturo.silva@email.com',
    dateOfBirth: '2009-11-03',
    gender: 'male',
    address: '987 Birch Boulevard, Springfield, IL 62706',
    emergencyContact: 'Maria Silva',
    emergencyPhone: '+1 555-0306',
    bloodGroup: 'A-',
    medicalConditions: 'None',
    status: 'active',
    attendance: 92,
    profileImage: null
  }
]

const statusConfig = {
  active: {
    label: 'Active',
    badge: 'bg-emerald-100 text-emerald-700',
    dot: 'text-emerald-500'
  },
  pending: {
    label: 'Pending',
    badge: 'bg-amber-100 text-amber-700',
    dot: 'text-amber-500'
  },
  inactive: {
    label: 'Inactive',
    badge: 'bg-rose-100 text-rose-600',
    dot: 'text-rose-500'
  }
}

const AllStudents = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [classFilter, setClassFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch students from Firebase
  useEffect(() => {
    const fetchStudents = async () => {
      setLoading(true)
      try {
        const result = await getStudents()
        if (result.success) {
          setStudents(result.data)
        } else {
          setError(result.error)
          // Fallback to mock data if Firebase fails
          setStudents(STUDENTS)
        }
      } catch (err) {
        setError(err.message)
        // Fallback to mock data if Firebase fails
        setStudents(STUDENTS)
      } finally {
        setLoading(false)
      }
    }

    fetchStudents()

    // Set up real-time listener
    const unsubscribe = subscribeToStudents((updatedStudents) => {
      setStudents(updatedStudents)
    })

    return () => unsubscribe()
  }, [])

  const classOptions = useMemo(() => {
    const uniqueClasses = new Set(students.map(student => student.class))
    return ['all', ...Array.from(uniqueClasses)]
  }, [students])

  const filteredStudents = useMemo(() => {
    return students.filter(student => {
      const matchesSearch =
        `${student.firstName} ${student.lastName}`
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        student.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.email.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesClass =
        classFilter === 'all' || student.class === classFilter

      const matchesStatus =
        statusFilter === 'all' || student.status === statusFilter

      return matchesSearch && matchesClass && matchesStatus
    })
  }, [searchTerm, classFilter, statusFilter, students])

  const summary = useMemo(() => {
    const total = students.length
    
    // Count students per class
    const classDistribution = students.reduce((acc, student) => {
      acc[student.class] = (acc[student.class] || 0) + 1
      return acc
    }, {})

    // Sample trend data for student population over years
    const populationTrend = [
      { year: '2020', students: 480 },
      { year: '2021', students: 520 },
      { year: '2022', students: 580 },
      { year: '2023', students: 620 },
      { year: '2024', students: 650 },
      { year: '2025', students: total }
    ]

    return {
      total,
      classDistribution,
      populationTrend
    }
  }, [students])

  // Chart data for pie chart
  const chartData = useMemo(() => {
    const classes = Object.keys(summary.classDistribution).sort()
    const counts = classes.map(classLevel => summary.classDistribution[classLevel])
    
    // Shorten labels for single line display
    const shortLabels = classes.map(classLevel => classLevel.replace('Senior ', 'S'))
    
    return {
      labels: shortLabels,
      datasets: [
        {
          label: 'Students',
          data: counts,
          backgroundColor: [
            'rgba(6, 182, 212, 0.8)',    // cyan
            'rgba(59, 130, 246, 0.8)',   // blue
            'rgba(139, 92, 246, 0.8)',   // purple
            'rgba(236, 72, 153, 0.8)',   // pink
            'rgba(249, 115, 22, 0.8)',   // orange
            'rgba(16, 185, 129, 0.8)',   // emerald
          ],
          borderColor: [
            'rgba(6, 182, 212, 1)',
            'rgba(59, 130, 246, 1)',
            'rgba(139, 92, 246, 1)',
            'rgba(236, 72, 153, 1)',
            'rgba(249, 115, 22, 1)',
            'rgba(16, 185, 129, 1)',
          ],
          borderWidth: 2,
        },
      ],
    }
  }, [summary.classDistribution])

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    aspectRatio: 1.5,
    layout: {
      padding: {
        bottom: 0
      }
    },
    plugins: {
      legend: {
        display: true,
        position: 'bottom',
        align: 'center',
        fullSize: false,
        labels: {
          padding: 3,
          font: {
            size: 8,
            family: 'system-ui, -apple-system, sans-serif'
          },
          usePointStyle: true,
          pointStyle: 'circle',
          boxWidth: 5,
          boxHeight: 5
        },
        maxHeight: 15
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const label = context.label || ''
            const value = context.parsed || 0
            const total = context.dataset.data.reduce((a, b) => a + b, 0)
            const percentage = ((value / total) * 100).toFixed(1)
            return `${label}: ${value} students (${percentage}%)`
          }
        }
      }
    }
  }

  // Line chart data for population trend
  const trendChartData = useMemo(() => {
    return {
      labels: summary.populationTrend.map(item => item.year),
      datasets: [
        {
          label: 'Student Population',
          data: summary.populationTrend.map(item => item.students),
          borderColor: 'rgba(6, 182, 212, 1)',
          backgroundColor: 'rgba(6, 182, 212, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: 'rgba(6, 182, 212, 1)',
          pointBorderColor: '#ffffff',
          pointBorderWidth: 2,
          pointRadius: 5,
          pointHoverRadius: 7,
        }
      ]
    }
  }, [summary.populationTrend])

  const trendChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#ffffff',
        bodyColor: '#ffffff',
        borderColor: 'rgba(6, 182, 212, 1)',
        borderWidth: 1,
        callbacks: {
          label: function(context) {
            return `Students: ${context.parsed.y}`
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        },
        ticks: {
          font: {
            size: 10,
            family: 'system-ui, -apple-system, sans-serif'
          },
          color: '#6B7280'
        }
      },
      y: {
        beginAtZero: false,
        min: 400,
        grid: {
          color: 'rgba(229, 231, 235, 0.5)',
          drawBorder: false
        },
        ticks: {
          font: {
            size: 10,
            family: 'system-ui, -apple-system, sans-serif'
          },
          color: '#6B7280',
          callback: function(value) {
            return value
          }
        }
      }
    },
    interaction: {
      intersect: false,
      mode: 'index'
    }
  }

  const resetFilters = () => {
    setSearchTerm('')
    setClassFilter('all')
    setStatusFilter('all')
  }

  // Loading state
  if (loading) {
    return (
      <div className="ml-60 min-h-screen bg-gray-50 p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-cyan-600 border-t-transparent mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Loading Students...</h2>
          <p className="text-gray-600">Please wait while we fetch the student data</p>
        </div>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="ml-60 min-h-screen bg-gray-50 p-6 flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="bg-red-100 rounded-full p-4 mx-auto mb-4 w-16 h-16 flex items-center justify-center">
            <FontAwesomeIcon icon={faTimes} className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Error Loading Students</h2>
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
    <div className="ml-60 min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <header className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-wider text-gray-500">Students</p>
          <h1 className="text-3xl font-bold text-gray-900">All Students</h1>
          <p className="text-gray-600">
            Monitor enrollment, track attendance, and manage student journeys.
          </p>
        </div>
        <Link
          to="/students/add"
          className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-600/30 transition hover:bg-cyan-500"
        >
          <FontAwesomeIcon icon={faUserPlus} className="h-4 w-4" />
          Add Student
        </Link>
      </header>

      {/* Summary Metrics - Fixed at top */}
      <section className="mb-5 grid gap-3 md:grid-cols-3">
        {/* Total Students Card */}
        <article className="rounded-xl border bg-white p-3 shadow-sm border-cyan-100">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1">
            <span>Total Students</span>
            <FontAwesomeIcon icon={faUsers} className="h-3 w-3 text-cyan-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{summary.total}</p>
          {/*<p className="mt-1 text-xs text-gray-600 flex items-center">
            <FontAwesomeIcon icon={faArrowUp} className="h-2 w-2 mr-1 text-green-500" />
            +8.4% vs last term
          </p>*/}
        </article>

        {/* Students by Class Chart */}
        <article className="rounded-xl border bg-white p-3 shadow-sm border-gray-200">
          <div className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
            Students by Class
          </div>
          <div className="flex items-center justify-center" style={{ height: '144px' }}>
            <Pie data={chartData} options={chartOptions} />
          </div>
        </article>

        {/* Population Trend Chart */}
        <article className="rounded-xl border bg-white p-3 shadow-sm border-gray-200">
          <div className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
            Population Trend
          </div>
          <div className="flex items-center justify-center" style={{ height: '144px' }}>
            <Line data={trendChartData} options={trendChartOptions} />
          </div>
        </article>
      </section>

      {/* Main Content Area - Flex container */}
      <div className="flex gap-6 h-[calc(100vh-20rem)]">
        {/* Left Side - Student List (shrinks when student selected) */}
        <div className={`transition-all duration-300 ${selectedStudent ? 'w-1/2' : 'w-full'}`}>
          <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm flex flex-col h-full">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between flex-shrink-0">
          <div className="flex flex-1 flex-wrap gap-3">
            <label className="flex flex-1 items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-4 py-2 text-sm text-gray-600 focus-within:border-cyan-300 focus-within:bg-white focus-within:ring-2 focus-within:ring-cyan-100">
              <FontAwesomeIcon icon={faSearch} className="h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, ID, or email"
                className="w-full bg-transparent text-gray-900 outline-none placeholder:text-gray-400"
                value={searchTerm}
                onChange={event => setSearchTerm(event.target.value)}
              />
            </label>

            <select
              className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-100"
              value={classFilter}
              onChange={event => setClassFilter(event.target.value)}
            >
              {classOptions.map(option => (
                <option key={option} value={option}>
                  {option === 'all' ? 'All classes' : option}
                </option>
              ))}
            </select>

            <select
              className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-100"
              value={statusFilter}
              onChange={event => setStatusFilter(event.target.value)}
            >
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 transition hover:border-gray-300 hover:text-gray-800"
            >
              <FontAwesomeIcon icon={faArrowRotateRight} className="h-4 w-4" />
              Reset
            </button>
            <span className="inline-flex items-center gap-2 rounded-xl bg-gray-50 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
              <FontAwesomeIcon icon={faFilter} className="h-3 w-3" />
              {filteredStudents.length} results
            </span>
          </div>
        </div>

        <div className="overflow-y-auto flex-1">
          <div className="overflow-hidden rounded-2xl border border-gray-100">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-100">
              <thead className="bg-gray-50 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-6 py-4">Student</th>
                  <th className="px-6 py-4">ID</th>
                  <th className="px-6 py-4">Class</th>
                  <th className="px-6 py-4">Guardian</th>
                  <th className="px-6 py-4">Contact</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                {filteredStudents.map(student => (
                  <tr 
                    key={student.id} 
                    className="bg-white hover:bg-gray-50 cursor-pointer"
                    onClick={() => setSelectedStudent(student)}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-100 to-indigo-100 text-base font-semibold text-cyan-700">
                          {student.firstName[0]}
                          {student.lastName[0]}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">
                            {student.firstName} {student.lastName}
                          </p>
                          <p className="text-xs text-gray-500">{student.stream}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-semibold text-gray-900">{student.id}</td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-900">{student.class}</p>
                      <p className="text-xs text-gray-500">Cohort 2024</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-900">{student.guardian}</p>
                      <p className="text-xs text-gray-500">Primary guardian</p>
                    </td>
                    <td className="px-6 py-4">
                      <p>{student.phone}</p>
                      <p className="text-xs text-gray-500">{student.email}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${statusConfig[student.status].badge}`}
                      >
                        <FontAwesomeIcon
                          icon={faCircle}
                          className={`h-2 w-2 ${statusConfig[student.status].dot}`}
                        />
                        {statusConfig[student.status].label}
                      </span>
                    </td>
                  </tr>
                ))}
                {filteredStudents.length === 0 && (
                  <tr>
                    <td className="px-6 py-10 text-center text-sm text-gray-500" colSpan={6}>
                      No students found. Adjust your filters or try another search query.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
        </div>
      </section>
        </div>

        {/* Student Details Panel - Right Side */}
        {selectedStudent && (
          <div className="w-1/2 bg-white rounded-xl shadow-sm border border-gray-200 h-full overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-xl">
              <h2 className="text-xl font-bold text-gray-900">Student Details</h2>
              <button
                onClick={() => setSelectedStudent(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <FontAwesomeIcon icon={faTimes} className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Profile Section */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <FontAwesomeIcon icon={faUser} className="w-5 h-5 mr-2 text-cyan-600" />
                  Profile Photo
                </h3>
                
                <div className="flex flex-col gap-4">
                  {/* Image Preview */}
                  <div className="flex justify-center">
                    <div className="w-32 h-32 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center overflow-hidden bg-gray-50">
                      {selectedStudent.profileImage ? (
                        <img 
                          src={selectedStudent.profileImage} 
                          alt={`${selectedStudent.firstName} ${selectedStudent.lastName}`}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="text-center text-gray-500">
                          <div className="w-16 h-16 bg-gradient-to-br from-cyan-100 to-indigo-100 rounded-full flex items-center justify-center text-lg font-bold text-cyan-700 mx-auto mb-1">
                            {selectedStudent.firstName[0]}{selectedStudent.lastName[0]}
                          </div>
                          <p className="text-xs">No photo</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Student Quick Info */}
                  <div className="grid grid-cols-1 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                      <p className="text-lg font-semibold text-gray-900">
                        {selectedStudent.firstName} {selectedStudent.lastName}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Student ID</label>
                      <p className="font-semibold text-gray-900">{selectedStudent.id}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Class & Stream</label>
                      <p className="font-semibold text-gray-900">
                        {selectedStudent.class} - {selectedStudent.stream}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${statusConfig[selectedStudent.status].badge}`}
                      >
                        <FontAwesomeIcon
                          icon={faCircle}
                          className={`h-2 w-2 ${statusConfig[selectedStudent.status].dot}`}
                        />
                        {statusConfig[selectedStudent.status].label}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Personal Information */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <FontAwesomeIcon icon={faIdCard} className="w-5 h-5 mr-2 text-cyan-600" />
                  Personal Information
                </h3>
                
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <div className="flex items-center">
                      <FontAwesomeIcon icon={faEnvelope} className="w-4 h-4 mr-2 text-gray-400" />
                      <p className="text-gray-900">{selectedStudent.email}</p>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <div className="flex items-center">
                      <FontAwesomeIcon icon={faPhone} className="w-4 h-4 mr-2 text-gray-400" />
                      <p className="text-gray-900">{selectedStudent.phone}</p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                    <div className="flex items-center">
                      <FontAwesomeIcon icon={faCalendar} className="w-4 h-4 mr-2 text-gray-400" />
                      <p className="text-gray-900">{new Date(selectedStudent.dateOfBirth).toLocaleDateString()}</p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                    <p className="text-gray-900 capitalize">{selectedStudent.gender}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Home Address</label>
                    <div className="flex items-start">
                      <FontAwesomeIcon icon={faMapMarkerAlt} className="w-4 h-4 mr-2 text-gray-400 mt-1" />
                      <p className="text-gray-900">{selectedStudent.address}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Guardian Information */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <FontAwesomeIcon icon={faUsers} className="w-5 h-5 mr-2 text-cyan-600" />
                  Guardian Information
                </h3>
                
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Guardian Name</label>
                    <p className="text-gray-900 font-semibold">{selectedStudent.guardian}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Guardian Phone</label>
                    <div className="flex items-center">
                      <FontAwesomeIcon icon={faPhone} className="w-4 h-4 mr-2 text-gray-400" />
                      <p className="text-gray-900">{selectedStudent.guardianPhone}</p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Guardian Email</label>
                    <div className="flex items-center">
                      <FontAwesomeIcon icon={faEnvelope} className="w-4 h-4 mr-2 text-gray-400" />
                      <p className="text-gray-900">{selectedStudent.guardianEmail}</p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Emergency Contact</label>
                    <p className="text-gray-900">{selectedStudent.emergencyContact}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Emergency Phone</label>
                    <div className="flex items-center">
                      <FontAwesomeIcon icon={faPhone} className="w-4 h-4 mr-2 text-gray-400" />
                      <p className="text-gray-900">{selectedStudent.emergencyPhone}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Medical & Academic Information */}
              <div className="space-y-4">
                {/* Medical Info */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    {/*<FontAwesomeIcon icon={faHeart} className="w-5 h-5 mr-2 text-red-500" />*/}
                    Medical Information
                  </h3>
                  
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Blood Group</label>
                      <p className="text-gray-900 font-semibold">{selectedStudent.bloodGroup}</p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Medical Conditions</label>
                      <p className="text-gray-900">{selectedStudent.medicalConditions}</p>
                    </div>
                  </div>
                </div>

                {/* Academic Info */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <FontAwesomeIcon icon={faGraduationCap} className="w-5 h-5 mr-2 text-cyan-600" />
                    Academic Performance
                  </h3>
                  
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Current Attendance</label>
                      <div className="flex items-center">
                        <div className="flex-1 bg-gray-200 rounded-full h-2 mr-3">
                          <div 
                            className="bg-green-500 h-2 rounded-full" 
                            style={{width: `${selectedStudent.attendance}%`}}
                          ></div>
                        </div>
                        <span className="text-gray-900 font-semibold">{selectedStudent.attendance}%</span>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Academic Stream</label>
                      <p className="text-gray-900 font-semibold">{selectedStudent.stream}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AllStudents

