import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './views/HomeView';
import { AboutFounderView } from './views/AboutFounderView';
import { AboutInstitutionView } from './views/AboutInstitutionView';
import { SpeakingView } from './views/SpeakingView';
import { AcademyView } from './views/AcademyView';
import { HouseholdProfessionalsView } from './views/HouseholdProfessionalsView';
import { PrivateHouseholdsView } from './views/PrivateHouseholdsView';
import { EnterpriseView } from './views/EnterpriseView';
import { EventsGraduationView } from './views/EventsGraduationView';
import { KnowledgeStoreView } from './views/KnowledgeStoreView';
import { ContactView } from './views/ContactView';
import { PhysicalClassesView } from './views/PhysicalClassesView';
import { HouseholdAdvisoryView } from './views/HouseholdAdvisoryView';
import { CoachingMentorshipView } from './views/CoachingMentorshipView';
import { PrivateHouseholdTrainingView } from './views/PrivateHouseholdTrainingView';

import { CourseDetailView } from './views/CourseDetailView';
import { FAQView } from './views/FAQView';
import { LegalView } from './views/LegalView';
import { BlogView } from './views/BlogView';
import { ExecutiveDashboardView } from './views/ExecutiveDashboardView';
import { NotFoundPaymentView } from './views/NotFoundPaymentView';
import { EnrolmentCheckoutModal } from './components/EnrolmentCheckoutModal';
import { SpeakingEnquiryModal } from './components/SpeakingEnquiryModal';
import { StudentPortalModal } from './components/StudentPortalModal';
import { AuthModal } from './components/AuthModal';
import { OfflineIndicator } from './components/OfflineIndicator';
import { OfflineLearningHub } from './components/OfflineLearningHub';
import { EftPaymentModal } from './components/EftPaymentModal';
import { ScrollProgressBar, ViewTransition } from './components/MotionEffects';
import { authStorage, User } from './lib/api';

import { COURSES, Course } from './data/coursesData';

// Set to `false` once final payment is settled to restore the full website.
const SITE_PENDING_PAYMENT = true;

const VALID_VIEWS = [
  'home',
  'about-founder',
  'about',
  'about-institution',
  'speaking',
  'academy',
  'physical-classes',
  'course-details',
  'household-professionals',
  'private-households',
  'enterprise',
  'household-advisory',
  'private-household-training',
  'coaching-mentorship',
  'events',
  'events-graduation',
  'resources',
  'publications',
  'knowledge-store',
  'contact',
  'partnerships',
  'faq',
  'blog',
  'journal',
  'articles',
  'terms-conditions',
  'privacy-policy',
  'refund-policy',
  'disclaimer',
  'paia-manual',
  'executive-dashboard',
  'offline-learning',
];

export function App() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [selectedCourseDetail, setSelectedCourseDetail] = useState<Course | null>(null);
  const [enrolmentCourse, setEnrolmentCourse] = useState<Course | null>(null);
  const [enrolmentInitialMode, setEnrolmentInitialMode] = useState<'Online' | 'Physical'>('Online');
  const [speakingModalOpen, setSpeakingModalOpen] = useState<boolean>(false);
  const [speakingInitialTopic, setSpeakingInitialTopic] = useState<string | undefined>(undefined);
  const [studentPortalOpen, setStudentPortalOpen] = useState<boolean>(false);
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [offlineHubOpen, setOfflineHubOpen] = useState<boolean>(false);
  const [eftModalOpen, setEftModalOpen] = useState<boolean>(false);

  // Authenticated User State (defaults to institutional Super Admin for turnkey review)
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    return authStorage.getUser() || authStorage.getDefaultSuperAdmin();
  });

  // Student Enrolment State (persisted locally)
  const [enrolledCourses, setEnrolledCourses] = useState<{ course: Course; studentData: any }[]>(() => {
    try {
      const saved = localStorage.getItem('flawless_student_enrolments');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error(e);
    }
    // Default starter demo enrolment so student portal is immediately enjoyable
    return [
      {
        course: COURSES[0], // Executive Butler & Valet
        studentData: {
          fullName: 'Nomvula Dlamini',
          email: 'nomvula.d@example.co.za',
          studentId: 'FI-2026-8821',
          learningMode: 'Online Masterclass'
        }
      }
    ];
  });

  const handleEnrolSuccess = (course: Course, studentData: any) => {
    const updated = [
      ...enrolledCourses.filter(e => e.course.id !== course.id),
      { course, studentData }
    ];
    setEnrolledCourses(updated);
    try {
      localStorage.setItem('flawless_student_enrolments', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handleOpenSpeaking = (topic?: string) => {
    setSpeakingInitialTopic(topic);
    setSpeakingModalOpen(true);
  };

  const handleSelectCourse = (course: Course) => {
    setSelectedCourseDetail(course);
    handleNavigate('course-details');
  };

  const handleSelectCourseById = (courseId: string) => {
    const found = COURSES.find(c => c.id === courseId);
    if (found) {
      handleSelectCourse(found);
    } else {
      handleNavigate('academy');
    }
  };

  const handleQuickEnrol = (course: Course, mode: 'Online' | 'Physical' = 'Online') => {
    setSelectedCourseDetail(null);
    setEnrolmentInitialMode(mode);
    setEnrolmentCourse(course);
  };

  const handleNavigate = (view: string) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (SITE_PENDING_PAYMENT) {
    return <NotFoundPaymentView />;
  }

  return (
    <div className="min-h-screen bg-[#0a122a] text-neutral-100 flex flex-col font-sans-body selection:bg-[#d4af37] selection:text-black">
      {/* 3D Gold Ambient Top Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* Top Navigation Bar with September Physical Intake Alert */}
      <Navbar
        currentView={currentView}
        setCurrentView={handleNavigate}
        onOpenSpeakingEnquiry={() => handleOpenSpeaking()}
        onOpenStudentPortal={() => setStudentPortalOpen(true)}
        enrolledCount={enrolledCourses.length}
        currentUser={currentUser}
        onOpenExecutiveDashboard={() => handleNavigate('executive-dashboard')}
        onOpenAuthModal={() => setAuthModalOpen(true)}
        onOpenOfflineHub={() => setOfflineHubOpen(true)}
        onOpenEftOptions={() => setEftModalOpen(true)}
      />

      {/* Offline Status & Cached Guides Alert Banner */}
      <OfflineIndicator onOpenOfflineHub={() => setOfflineHubOpen(true)} />

      {/* Main View Router with Smooth View Transitions */}
      <main className="flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          {currentView === 'home' && (
            <ViewTransition key="home" viewKey="home">
              <HomeView
                setCurrentView={handleNavigate}
                onSelectCourse={handleSelectCourse}
                onQuickEnrol={handleQuickEnrol}
                onOpenSpeakingEnquiry={handleOpenSpeaking}
              />
            </ViewTransition>
          )}

          {currentView === 'about-founder' && (
            <ViewTransition key="about-founder" viewKey="about-founder">
              <AboutFounderView
                setCurrentView={handleNavigate}
                onOpenSpeakingEnquiry={() => handleOpenSpeaking()}
              />
            </ViewTransition>
          )}

          {(currentView === 'about' || currentView === 'about-institution') && (
            <ViewTransition key="about-institution" viewKey="about-institution">
              <AboutInstitutionView
                setCurrentView={handleNavigate}
                onOpenSpeakingEnquiry={() => handleOpenSpeaking()}
              />
            </ViewTransition>
          )}

          {currentView === 'speaking' && (
            <ViewTransition key="speaking" viewKey="speaking">
              <SpeakingView
                onOpenSpeakingEnquiry={handleOpenSpeaking}
              />
            </ViewTransition>
          )}

          {currentView === 'academy' && (
            <ViewTransition key="academy" viewKey="academy">
              <AcademyView
                onSelectCourse={handleSelectCourse}
                onQuickEnrol={(course) => handleQuickEnrol(course, 'Online')}
                onNavigateToPhysical={() => handleNavigate('physical-classes')}
              />
            </ViewTransition>
          )}

          {currentView === 'physical-classes' && (
            <ViewTransition key="physical-classes" viewKey="physical-classes">
              <PhysicalClassesView
                onSelectCourse={handleSelectCourse}
                onQuickEnrol={(course) => handleQuickEnrol(course, 'Physical')}
                onEnrolPhysical={(course) => handleQuickEnrol(course, 'Physical')}
                onNavigateToOnline={() => handleNavigate('academy')}
              />
            </ViewTransition>
          )}

          {currentView === 'course-details' && (
            <ViewTransition key="course-details" viewKey="course-details">
              <CourseDetailView
                course={selectedCourseDetail}
                onBack={() => handleNavigate('academy')}
                onEnrol={(course) => handleQuickEnrol(course)}
              />
            </ViewTransition>
          )}

          {currentView === 'household-professionals' && (
            <ViewTransition key="household-professionals" viewKey="household-professionals">
              <HouseholdProfessionalsView
                setCurrentView={handleNavigate}
                onExploreCourses={() => handleNavigate('academy')}
              />
            </ViewTransition>
          )}

          {currentView === 'private-households' && (
            <ViewTransition key="private-households" viewKey="private-households">
              <PrivateHouseholdsView
                onOpenSpeakingEnquiry={() => handleOpenSpeaking()}
              />
            </ViewTransition>
          )}

          {currentView === 'enterprise' && (
            <ViewTransition key="enterprise" viewKey="enterprise">
              <EnterpriseView
                onOpenSpeakingEnquiry={handleOpenSpeaking}
              />
            </ViewTransition>
          )}

          {currentView === 'household-advisory' && (
            <ViewTransition key="household-advisory" viewKey="household-advisory">
              <HouseholdAdvisoryView />
            </ViewTransition>
          )}

          {currentView === 'private-household-training' && (
            <ViewTransition key="private-household-training" viewKey="private-household-training">
              <PrivateHouseholdTrainingView />
            </ViewTransition>
          )}

          {currentView === 'coaching-mentorship' && (
            <ViewTransition key="coaching-mentorship" viewKey="coaching-mentorship">
              <CoachingMentorshipView />
            </ViewTransition>
          )}

          {(currentView === 'events' || currentView === 'events-graduation') && (
            <ViewTransition key="events" viewKey="events">
              <EventsGraduationView
                setCurrentView={handleNavigate}
                onExploreCourses={() => handleNavigate('academy')}
              />
            </ViewTransition>
          )}

          {(currentView === 'resources' || currentView === 'publications' || currentView === 'knowledge-store') && (
            <ViewTransition key="knowledge-store" viewKey="knowledge-store">
              <KnowledgeStoreView />
            </ViewTransition>
          )}

          {(currentView === 'contact' || currentView === 'partnerships') && (
            <ViewTransition key="contact" viewKey="contact">
              <ContactView
                onOpenSpeakingEnquiry={() => handleOpenSpeaking()}
              />
            </ViewTransition>
          )}

          {currentView === 'faq' && (
            <ViewTransition key="faq" viewKey="faq">
              <FAQView
                setCurrentView={handleNavigate}
                onOpenSpeakingEnquiry={() => handleOpenSpeaking()}
              />
            </ViewTransition>
          )}

          {(currentView === 'blog' || currentView === 'journal' || currentView === 'articles') && (
            <ViewTransition key="blog" viewKey="blog">
              <BlogView
                setCurrentView={handleNavigate}
                onSelectCourseById={handleSelectCourseById}
                onOpenSpeakingEnquiry={() => handleOpenSpeaking()}
              />
            </ViewTransition>
          )}

          {['terms-conditions', 'privacy-policy', 'refund-policy', 'disclaimer', 'paia-manual'].includes(currentView) && (
            <ViewTransition key={currentView} viewKey={currentView}>
              <LegalView
                currentPolicy={currentView as any}
                onSelectPolicy={(policy) => handleNavigate(policy)}
                setCurrentView={handleNavigate}
              />
            </ViewTransition>
          )}

          {currentView === 'executive-dashboard' && (
            <ViewTransition key="executive-dashboard" viewKey="executive-dashboard">
              <ExecutiveDashboardView
                currentUser={currentUser}
                onOpenAuthModal={() => setAuthModalOpen(true)}
                onNavigate={handleNavigate}
              />
            </ViewTransition>
          )}

          {currentView === 'offline-learning' && (
            <ViewTransition key="offline-learning" viewKey="offline-learning">
              <div className="max-w-7xl mx-auto px-4 py-8">
                <OfflineLearningHub />
              </div>
            </ViewTransition>
          )}

          {!VALID_VIEWS.includes(currentView) && (
            <ViewTransition key="not-found" viewKey="not-found">
              <NotFoundPaymentView />
            </ViewTransition>
          )}
        </AnimatePresence>
      </main>

      {/* Institutional Footer */}
      <Footer
        setCurrentView={handleNavigate}
        onOpenSpeakingEnquiry={() => handleOpenSpeaking()}
        onOpenEftOptions={() => setEftModalOpen(true)}
      />

      {/* MODALS */}
      {/* 0. EFT Banking & Remittance Options Modal */}
      <EftPaymentModal
        isOpen={eftModalOpen}
        onClose={() => setEftModalOpen(false)}
      />

      {/* 1. Enrolment / Checkout Modal */}
      {enrolmentCourse && (
        <EnrolmentCheckoutModal
          course={enrolmentCourse}
          initialMode={enrolmentInitialMode}
          onClose={() => setEnrolmentCourse(null)}
          onSuccessEnrol={handleEnrolSuccess}
          onViewInPortal={() => {
            setEnrolmentCourse(null);
            setStudentPortalOpen(true);
          }}
        />
      )}

      {/* 2. Speaking Enquiry Modal */}
      {speakingModalOpen && (
        <SpeakingEnquiryModal
          initialTopic={speakingInitialTopic}
          onClose={() => setSpeakingModalOpen(false)}
        />
      )}

      {/* 3. Student Learning & Graduation Portal Modal */}
      {studentPortalOpen && (
        <StudentPortalModal
          enrolledCourses={enrolledCourses}
          onClose={() => setStudentPortalOpen(false)}
          onExploreMore={() => {
            setStudentPortalOpen(false);
            handleNavigate('academy');
          }}
          onOpenOfflineHub={() => {
            setStudentPortalOpen(false);
            setOfflineHubOpen(true);
          }}
        />
      )}

      {/* 4. IAM / POPIA Authentication & Role Switcher Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onLoginSuccess={(user) => setCurrentUser(user)}
      />

      {/* 5. Progressive Web App (PWA) Offline Learning Hub Modal */}
      {offlineHubOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md p-3 sm:p-6 overflow-y-auto flex items-center justify-center animate-in fade-in duration-200">
          <div className="w-full max-w-5xl my-auto">
            <OfflineLearningHub onClose={() => setOfflineHubOpen(false)} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
