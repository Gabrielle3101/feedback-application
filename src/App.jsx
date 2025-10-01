import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MultiStepForm from './screens/MultiStepForm';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/*" element={<MultiStepForm />} />
      </Routes>
    </Router>
  );
}

export default App;