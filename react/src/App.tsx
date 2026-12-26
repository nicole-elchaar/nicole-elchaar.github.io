import { HashRouter, Routes, Route } from 'react-router-dom';
import Page10kSentimentsDetails from './pages/Page10kSentimentsDetails';
import AlrDetails from './pages/AlrDetails';
import AssignmentDetails from './pages/AssignmentDetails';
import BlockchainDetails from './pages/BlockchainDetails';
import BoredleDetails from './pages/BoredleDetails';
import BudgetDetails from './pages/BudgetDetails';
import ChatbotDetails from './pages/ChatbotDetails';
import ClassificationDetails from './pages/ClassificationDetails';
import EsgDetails from './pages/EsgDetails';
import Home from './pages/Home';
import IrisDetails from './pages/IrisDetails';
import J2jDetails from './pages/J2jDetails';
import KvStoreDetails from './pages/KvStoreDetails';
import PortfolioDetails from './pages/PortfolioDetails';
import RatemycourseDetails from './pages/RatemycourseDetails';
import Tutoring from './pages/Tutoring';
import YoutubeDetails from './pages/YoutubeDetails';

const App = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/10K-sentiments-details" element={<Page10kSentimentsDetails />} />
        <Route path="/alr-details" element={<AlrDetails />} />
        <Route path="/assignment-details" element={<AssignmentDetails />} />
        <Route path="/blockchain-details" element={<BlockchainDetails />} />
        <Route path="/boredle-details" element={<BoredleDetails />} />
        <Route path="/budget-details" element={<BudgetDetails />} />
        <Route path="/chatbot-details" element={<ChatbotDetails />} />
        <Route path="/classification-details" element={<ClassificationDetails />} />
        <Route path="/esg-details" element={<EsgDetails />} />
        <Route path="/" element={<Home />} />
        <Route path="/iris-details" element={<IrisDetails />} />
        <Route path="/j2j-details" element={<J2jDetails />} />
        <Route path="/kv-store-details" element={<KvStoreDetails />} />
        <Route path="/portfolio-details" element={<PortfolioDetails />} />
        <Route path="/ratemycourse-details" element={<RatemycourseDetails />} />
        <Route path="/tutoring" element={<Tutoring />} />
        <Route path="/youtube-details" element={<YoutubeDetails />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
