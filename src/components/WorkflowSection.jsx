import useScrollReveal from '../hooks/useScrollReveal'
import teacherLogin from '../images/teacher-login.png';
import teacherDashboard from '../images/teacher-dashboard.png';
import teacherCourseManagement from '../images/teacher-CourseManagement.png';
import teacherFaceIDAttendance from '../images/teacher-FaceidAttendance.png';
import teacherVoiceIDRollCall from '../images/teacher-VoiceidRollcall.png';
import teacherActionableRecords from '../images/teacher-ActionableRecords.png';
import studentQRJoin from '../images/student-QRJoin.png';
import studentBiometricRegistration from '../images/student-BiometricRegistration.png';
import studeentDashboard from '../images/student-Dashboard.png';

const flowSteps = [
  {
    badge: 'Step 01',
    title: 'Secure Login',
    description: 'Start your session with our encrypted authentication portal. Your data is end-to-end encrypted and synced across all your devices.',
    image: teacherLogin,
  },
  {
    badge: 'Step 02',
    title: 'Interactive Dashboard',
    description: 'Manage all your subjects, attendance logs, and student rosters from a single, beautiful unified dashboard.',
    image: teacherDashboard,
  },
  {
    badge: 'Step 03',
    title: 'Course Management',
    description: 'Creating a new subject is effortless. Just name it, and Markify generates everything you need to start tracking attendance.',
    image: teacherCourseManagement,
  },
  {
    badge: 'Step 04',
    title: 'FaceID Attendance',
    description: 'Use high-speed computer vision to scan the entire room. Our AI identifies every student from a single class photo in milliseconds.',
    image: teacherFaceIDAttendance,
  },
  {
    badge: 'Step 05',
    title: 'Voice ID Roll Call',
    description: 'Switch to voice mode for a futuristic experience. Students speak sequentially, and our AI matches their unique voice signatures.',
    image: teacherVoiceIDRollCall,
  },
  {
    badge: 'Step 06',
    title: 'Actionable Records',
    description: 'Review and manage historical logs. View confidence scores, download CSV reports, and track long-term attendance trends.',
    image: teacherActionableRecords,
  },
]

const studentSteps = [
  {
    badge: 'Phase 01',
    title: 'Instant Enrollment',
    description: 'Students join courses in seconds using unique QR codes or course links. No tedious sign-up forms or long processes.',
    image: studentQRJoin,
  },
  {
    badge: 'Phase 02',
    title: 'Biometric Registration',
    description: 'One-time setup to register FaceID and VoiceID. Our AI securely stores biometric templates for all future class sessions.',
    image: studentBiometricRegistration,
  },
  {
    badge: 'Phase 03',
    title: 'Personal Dashboard',
    description: 'A clean, unified view for students to track attendance percentage across all subjects and get real-time updates.',
    image: studeentDashboard,
  },
]

const FlowStep = ({ step, index, total }) => {
  const ref = useScrollReveal({})
  const isEven = index % 2 === 0

  return (
    <div ref={ref} className="relative group">
      <div className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 lg:gap-16`}>
        {/* Content */}
        <div className="flex-1 w-full">
          <span className="text-[11px] font-mono font-bold text-mint uppercase tracking-[0.15em] mb-4 block">
            {step.badge}
          </span>
          <h3 className="font-heading text-2xl lg:text-4xl font-bold text-white mb-4 leading-tight">
            {step.title}
          </h3>
          <p className="text-neutral-500 text-base leading-relaxed max-w-md">
            {step.description}
          </p>
        </div>

        {/* Image */}
        <div className="flex-[1.3] w-full relative">
          <div className="rounded-2xl overflow-hidden border border-night-border bg-night-elevated group-hover:border-mint/15 transition-colors duration-500">
            <img
              src={step.image}
              alt={step.title}
              loading="lazy"
              className="img-zoom w-full h-52 sm:h-64 lg:h-72 object-cover"
            />
          </div>
          {/* Floating step number */}
          <div className="absolute -top-4 -right-4 w-12 h-12 rounded-xl bg-night-elevated border border-night-border flex items-center justify-center shadow-lg">
            <span className="font-mono text-sm font-bold text-mint">{String(index + 1).padStart(2, '0')}</span>
          </div>
        </div>
      </div>

      {/* Connector */}
      {index < total - 1 && (
        <div className="hidden lg:flex justify-center py-12">
          <div className="w-px h-16 bg-gradient-to-b from-mint/30 to-transparent" />
        </div>
      )}
    </div>
  )
}

const WorkflowSection = () => {
  const teacherRef = useScrollReveal({})
  const studentRef = useScrollReveal({})

  return (
    <>
      {/* Teacher Journey */}
      <section id="journey" className="relative bg-night py-28 md:py-36">
        <div className="absolute inset-0 dot-pattern opacity-50" />
        <div className="max-w-5xl mx-auto px-5 md:px-8 relative">
          <div ref={teacherRef} className="text-center mb-20">
            <span className="text-xs font-semibold text-mint uppercase tracking-[0.2em] mb-4 block">Workflow</span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-5">
              The Teacher's <span className="text-mint">Journey</span>
            </h2>
            <p className="text-neutral-500 text-base max-w-lg mx-auto leading-relaxed">
              From login to report — six simple steps to smarter, silent attendance.
            </p>
          </div>

          <div className="flex flex-col">
            {flowSteps.map((step, i) => (
              <FlowStep key={step.title} step={step} index={i} total={flowSteps.length} />
            ))}
          </div>
        </div>
      </section>

      {/* Student Journey */}
      <section id="student-journey" className="relative bg-night-soft border-t border-night-border py-28 md:py-36">
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-mint/[0.02] blur-[120px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-5 md:px-8 relative">
          <div ref={studentRef} className="text-center mb-20">
            <span className="text-xs font-semibold text-mint uppercase tracking-[0.2em] mb-4 block">Workflow</span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-5">
              The <span className="text-mint">Student</span> Experience
            </h2>
            <p className="text-neutral-500 text-base max-w-lg mx-auto leading-relaxed">
              Join, register, track — three effortless steps for the modern student.
            </p>
          </div>

          <div className="flex flex-col">
            {studentSteps.map((step, i) => (
              <FlowStep key={step.title} step={step} index={i} total={studentSteps.length} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default WorkflowSection
