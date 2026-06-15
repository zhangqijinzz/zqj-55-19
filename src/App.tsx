import { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from 'framer-motion';
import BottomNav from "@/components/BottomNav";
import { useMuseumStore } from "@/store/useMuseumStore";

const Home = lazy(() => import("@/pages/Home"));
const CollectionList = lazy(() => import("@/pages/CollectionList"));
const AddExhibit = lazy(() => import("@/pages/AddExhibit"));
const ExhibitDetail = lazy(() => import("@/pages/ExhibitDetail"));
const ExhibitionList = lazy(() => import("@/pages/ExhibitionList"));
const CreateExhibition = lazy(() => import("@/pages/CreateExhibition"));
const ExhibitionDetail = lazy(() => import("@/pages/ExhibitionDetail"));
const RouteMap = lazy(() => import("@/pages/RouteMap"));
const ChallengeHome = lazy(() => import("@/pages/ChallengeHome"));
const ChallengePlay = lazy(() => import("@/pages/ChallengePlay"));

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="w-8 h-8 border-2 border-amber-600 border-t-transparent rounded-full"
      />
    </div>
  );
}

const mainRoutes = [
  '/',
  '/collection',
  '/exhibitions',
  '/route',
  '/challenge',
];

function AppContent() {
  const location = useLocation();
  const init = useMuseumStore(state => state.init);
  
  useEffect(() => {
    init();
  }, [init]);
  
  const showNav = mainRoutes.includes(location.pathname);
  
  return (
    <div className="max-w-lg mx-auto min-h-screen relative">
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          <Suspense fallback={<PageLoader />}>
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/collection" element={<CollectionList />} />
              <Route path="/collection/add" element={<AddExhibit />} />
              <Route path="/collection/:id" element={<ExhibitDetail />} />
              <Route path="/exhibitions" element={<ExhibitionList />} />
              <Route path="/exhibitions/create" element={<CreateExhibition />} />
              <Route path="/exhibitions/:id" element={<ExhibitionDetail />} />
              <Route path="/route" element={<RouteMap />} />
              <Route path="/challenge" element={<ChallengeHome />} />
              <Route path="/challenge/play" element={<ChallengePlay />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </motion.div>
      </AnimatePresence>
      
      {showNav && <BottomNav />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
