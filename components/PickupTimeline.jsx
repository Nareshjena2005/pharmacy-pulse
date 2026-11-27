'use client'

const steps = [
  { key: 'pending',   label: 'Request Submitted',      icon: '📋', desc: 'Your restock request has been submitted' },
  { key: 'approved',  label: 'Approved',                icon: '✅', desc: 'Pharmacy staff approved your request' },
  { key: 'restocked', label: 'Medicine Restocked',       icon: '📦', desc: 'Medicine has been restocked at the pharmacy' },
  { key: 'ready',     label: 'Ready for Pickup',         icon: '🎉', desc: 'Your medicine is ready — come collect it' },
  { key: 'collected', label: 'Collected',                icon: '🏥', desc: 'Medicine successfully collected' },
]

const statusOrder = ['pending', 'approved', 'restocked', 'ready', 'collected']

export default function PickupTimeline({ currentStatus }) {
  const currentIndex = statusOrder.indexOf(currentStatus)

  return (
    <div className="relative">
      {steps.map((step, index) => {
        const isCompleted = index < currentIndex
        const isCurrent = index === currentIndex
        const isPending = index > currentIndex

        return (
          <div key={step.key} className="flex gap-4 mb-0 relative">
            {/* Connector line */}
            {index < steps.length - 1 && (
              <div className="absolute left-5 top-10 w-0.5 h-full -translate-x-1/2" style={{ height: 'calc(100% - 10px)' }}>
                <div className={`w-full h-full ${
                  isCompleted ? 'bg-orange-500' : 'bg-gray-200'
                } transition-all duration-500`} />
              </div>
            )}

            {/* Circle */}
            <div className="relative z-10 flex-shrink-0">
              <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                isCompleted
                  ? 'bg-orange-500 border-orange-500 shadow-orange'
                  : isCurrent
                  ? 'bg-white border-orange-500 shadow-orange'
                  : 'bg-white border-gray-200'
              }`}>
                {isCompleted ? (
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <span className={`text-sm ${isCurrent ? 'text-orange-500' : 'text-gray-300'}`}>
                    {index + 1}
                  </span>
                )}
              </div>
              {isCurrent && (
                <div className="absolute inset-0 rounded-full border-2 border-orange-300 animate-ping opacity-40" />
              )}
            </div>

            {/* Content */}
            <div className={`pb-8 flex-1 ${index === steps.length - 1 ? 'pb-0' : ''}`}>
              <div className={`flex items-center gap-2 font-semibold ${
                isCompleted || isCurrent ? 'text-gray-900' : 'text-gray-400'
              }`}>
                <span>{step.icon}</span>
                <span>{step.label}</span>
                {isCurrent && (
                  <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full font-semibold">Current</span>
                )}
              </div>
              <div className={`text-sm mt-1 ${
                isCompleted || isCurrent ? 'text-gray-500' : 'text-gray-300'
              }`}>
                {step.desc}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
