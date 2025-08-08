import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AllQuizPage } from "./pages/AllQuizPage/AllQuisPage";
import { CreateQuizPage } from "./pages/CreateQuizPage/CreateQuizPage";
import { OneQuizPage } from "./pages/OneQuizPage/OneQuizPage";

export const App: React.FC = () => {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/quizzes" element={<AllQuizPage />} />
          <Route path="/create" element={<CreateQuizPage />} />
          <Route path="/quizzes/:id" element={<OneQuizPage />} />
        </Routes>
      </Router>
    </div>
  );
};
export default App;
