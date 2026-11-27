import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Welcome from './pages/Welcome'
import Home from './pages/Home'
import CategoryFAQs from './pages/CategoryFAQs'
import FAQDetail from './pages/FAQDetail'
import AskAnonymous from './pages/AskAnonymous'
import Confirmation from './pages/Confirmation'
import GetMoreHelp from './pages/GetMoreHelp'
import Reviewer from './pages/Reviewer'
import CampusMap from './pages/CampusMap'
import StudyHub from './pages/StudyHub'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Student routes */}
        <Route path="/" element={<Welcome />} />
        <Route path="/home" element={<Home />} />
        <Route path="/category/:categoryId" element={<CategoryFAQs />} />
        <Route path="/faq/:faqId" element={<FAQDetail />} />
        <Route path="/ask" element={<AskAnonymous />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/help" element={<GetMoreHelp />} />
        <Route path="/map" element={<CampusMap />} />
        <Route path="/study" element={<StudyHub />} />

        {/* Demo reviewer route */}
        <Route path="/reviewer" element={<Reviewer />} />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

