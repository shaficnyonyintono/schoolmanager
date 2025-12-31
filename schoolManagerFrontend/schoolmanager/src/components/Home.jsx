import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faUserGraduate, 
  faChalkboardUser, 
  faBell,
  faCalendar,
  faUsers,
  faUser
} from '@fortawesome/free-solid-svg-icons'


const Home = () => {
  const quickActions = [
    {
      title: 'Add Student',
      description: 'Register new student',
      icon: faUserGraduate,
      color: 'cyan'
    },
    {
      title: 'Add Teacher',
      description: 'Register new teacher',
      icon: faChalkboardUser,
      color: 'green'
    },
    {
      title: 'Schedule Class',
      description: 'Create new schedule',
      icon: faCalendar,
      color: 'purple'
    },
    {
      title: 'View Reports',
      description: 'Analytics & insights',
      icon: faUsers,
      color: 'yellow'
    }
  ]

  const recentActivities = [
    {
      title: 'New student registration',
      description: 'John Doe joined Grade 10A',
      time: '2 hours ago',
      color: 'green'
    },
    {
      title: 'Class schedule updated',
      description: 'Mathematics class moved to Room 205',
      time: '4 hours ago',
      color: 'blue'
    },
    {
      title: 'Payment received',
      description: 'Tuition fee payment from Sarah Wilson',
      time: '6 hours ago',
      color: 'yellow'
    },
    {
      title: 'Teacher evaluation completed',
      description: 'Ms. Johnson\'s performance review submitted',
      time: '1 day ago',
      color: 'purple'
    }
  ]

  return (
    <div className="ml-64 min-h-screen bg-gray-50">
      {/* Header Section */}
      <header className="bg-white shadow-sm border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome back, Admin
            </h1>
            <p className="text-gray-600 mt-2">
              Here's what's happening at your school today
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <button className="relative p-3 text-gray-500 hover:text-cyan-600 hover:bg-gray-100 rounded-full transition-all duration-200">
              <FontAwesomeIcon icon={faBell} className="w-6 h-6" />
              <span className="absolute top-1 right-1 w-3 h-3 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center space-x-3 bg-gradient-to-r from-cyan-50 to-blue-50 px-4 py-2 rounded-full hover:from-cyan-100 hover:to-blue-100 transition-all duration-200 cursor-pointer">
              <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center">
                <FontAwesomeIcon icon={faUser} className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">Admin User</p>
                <p className="text-xs text-gray-500">Administrator</p>
              </div>
              <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-8">
        {/* Metrics Summary */}
        

        {/* Quick Actions & Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-xl font-semibold text-gray-900">Quick Actions</h3>
              <p className="text-gray-600 text-sm mt-1">Frequently used actions</p>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 gap-4">
                {quickActions.map((action, index) => (
                  <button 
                    key={index}
                    className={`flex items-center p-4 bg-gradient-to-r ${
                      action.color === 'cyan' ? 'from-cyan-50 to-blue-50 hover:from-cyan-100 hover:to-blue-100' :
                      action.color === 'green' ? 'from-green-50 to-emerald-50 hover:from-green-100 hover:to-emerald-100' :
                      action.color === 'purple' ? 'from-purple-50 to-violet-50 hover:from-purple-100 hover:to-violet-100' :
                      'from-yellow-50 to-orange-50 hover:from-yellow-100 hover:to-orange-100'
                    } rounded-xl transition-all duration-200 group`}
                  >
                    <FontAwesomeIcon 
                      icon={action.icon} 
                      className={`w-6 h-6 mr-3 ${
                        action.color === 'cyan' ? 'text-cyan-600' :
                        action.color === 'green' ? 'text-green-600' :
                        action.color === 'purple' ? 'text-purple-600' :
                        'text-yellow-600'
                      }`} 
                    />
                    <div className="text-left">
                      <p className={`font-semibold text-gray-900 ${
                        action.color === 'cyan' ? 'group-hover:text-cyan-700' :
                        action.color === 'green' ? 'group-hover:text-green-700' :
                        action.color === 'purple' ? 'group-hover:text-purple-700' :
                        'group-hover:text-yellow-700'
                      }`}>
                        {action.title}
                      </p>
                      <p className="text-xs text-gray-600">{action.description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-xl font-semibold text-gray-900">Recent Activity</h3>
              <p className="text-gray-600 text-sm mt-1">Latest updates and notifications</p>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className={`w-2 h-2 rounded-full mt-2 ${
                      activity.color === 'green' ? 'bg-green-500' :
                      activity.color === 'blue' ? 'bg-blue-500' :
                      activity.color === 'yellow' ? 'bg-yellow-500' :
                      'bg-purple-500'
                    }`}></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                      <p className="text-xs text-gray-600">{activity.description}</p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Home