import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ArchiveProvider } from './archive'
import { Shell } from './ui'
import Home from './Home'
import Explore, { Favorites } from './Explore'
import Details, { NotFound } from './Details'
import { Supplement } from './ReferenceData'
import About from './About'
import { Auth, Dashboard, Profile, Settings } from './Scholar'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <ArchiveProvider>
        <Routes>
          <Route element={<Shell />}>
            <Route index element={<Home />} />
            <Route path="explore" element={<Explore />} />
            <Route path="entry/:category/:index" element={<Details />} />
            <Route path="entry/:category/:index/*" element={<Supplement />} />
            <Route path="favorites" element={<Favorites />} />
            <Route path="about" element={<About />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
            <Route path="login" element={<Auth key="login" />} />
            <Route path="register" element={<Auth key="register" register />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </ArchiveProvider>
    </BrowserRouter>
  )
}
