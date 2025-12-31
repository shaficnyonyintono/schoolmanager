import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faTachometerAlt, 
  faChalkboardUser, 
  faUserGraduate, 
  faSackDollar, 
  faGraduationCap,
  faBullhorn
} from '@fortawesome/free-solid-svg-icons'

const Navbar = () => {
  const [activeItem, setActiveItem] = useState('Dashboard')
  const [isTeachersOpen, setIsTeachersOpen] = useState(false)
  const [isStudentsOpen, setIsStudentsOpen] = useState(false)
  const [isEventsOpen, setIsEventsOpen] = useState(false)

  const menuItems = [
    {
      name: 'Dashboard',
      icon: faTachometerAlt,
      href: '/dashboard',
      subItems: []
    },
    {
      name: 'Teachers',
      icon: faChalkboardUser,
      href: '/teachers',
      subItems: [
        { name: 'All Teachers', href: '/teachers' },
        { name: 'Add Teacher', href: '/teachers/add' },
        { name: 'Teacher Details', href: '/teachers/details' }
      ]
    },
    {
      name: 'Students',
      icon: faUserGraduate,
      href: '/students',
      subItems: [
        { name: 'All Students', href: '/students' },
        { name: 'Add Student', href: '/students/add' },
        { name: 'Student Details', href: '/students/details' }
      ]
    },
    {
      name: 'Billing',
      icon: faSackDollar,
      href: '/billing',
      subItems: []
    },
    /*{
      name: 'Calendar',
      icon: faCalendarAlt,
      href: '/calendar',
      subItems: []
    },*/
    {
      name: 'StudentsPerformance',
      icon: faTachometerAlt,
      href: '/performance',
      subItems: []
    },
     {
      name: 'Events',
      icon: faBullhorn,
      href: '/events',
      subItems: [
        { name: 'Add New Event', href: '/events/add' },
        { name: 'Upcoming Events', href: '/events/upcoming' },
        { name: 'Past Events', href: '/events/past' }
      ]
    }
  ]

  const handleItemClick = (itemName) => {
    setActiveItem(itemName)
    if (itemName === 'Teachers') {
      setIsTeachersOpen(!isTeachersOpen)
    } else if (itemName === 'Students') {
      setIsStudentsOpen(!isStudentsOpen)
    } else if (itemName === 'Events') {
      setIsEventsOpen(!isEventsOpen)
    }
  }

  return (
    <div className="h-screen w-64 bg-gradient-to-b from-cyan-600 to-cyan-700 text-white shadow-xl fixed left-0 top-0 overflow-y-auto">
      {/* Logo Section */}
      <div className="p-6 border-b border-cyan-500">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
            <FontAwesomeIcon icon={faGraduationCap} className="text-cyan-700 text-xl" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Dancing Script, cursive' }}>School Manager</h1>
            <p className="text-cyan-200 text-sm">School Virtual Manager</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="mt-8">
        <ul className="space-y-2 px-4">
          {menuItems.map((item) => (
            <li key={item.name}>
              {item.subItems.length > 0 ? (
                <button
                  onClick={() => handleItemClick(item.name)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 group ${
                    activeItem === item.name
                      ? 'bg-cyan-500 shadow-lg'
                      : 'hover:bg-cyan-600/50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <FontAwesomeIcon icon={item.icon} className="text-lg w-5 h-5" />
                    <span className="font-medium text-white">{item.name}</span>
                  </div>
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${
                      (item.name === 'Teachers' && isTeachersOpen) ||
                      (item.name === 'Students' && isStudentsOpen) ||
                      (item.name === 'Events' && isEventsOpen)
                        ? 'rotate-180'
                        : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              ) : (
                <Link
                  to={item.href}
                  onClick={() => setActiveItem(item.name)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 group ${
                    activeItem === item.name
                      ? 'bg-cyan-500 shadow-lg'
                      : 'hover:bg-cyan-600/50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <FontAwesomeIcon icon={item.icon} className="text-lg w-5 h-5" />
                    <span className="font-medium text-white">{item.name}</span>
                  </div>
                </Link>
              )}

              {/* Sub Items */}
              {item.subItems.length > 0 && (
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    (item.name === 'Teachers' && isTeachersOpen) ||
                    (item.name === 'Students' && isStudentsOpen) ||
                    (item.name === 'Events' && isEventsOpen)
                      ? 'max-h-40 opacity-100'
                      : 'max-h-0 opacity-0'
                  }`}
                >
                  <ul className="mt-2 ml-8 space-y-1">
                    {item.subItems.map((subItem) => (
                      <li key={subItem.name}>
                        <Link
                          to={subItem.href}
                          className="block px-4 py-2 text-cyan-200 hover:text-white hover:bg-cyan-500/30 rounded-md transition-colors duration-200"
                        >
                          {subItem.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
