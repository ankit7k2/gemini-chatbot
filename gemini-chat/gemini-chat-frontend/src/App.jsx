import { useState } from "react";
import "./App.css";
import ChatInput from "./components/ChatInput.jsx";
import ChatResponse from "./components/ChatResponse.jsx";
import { fetchResponse } from "./services/api";

function App() {
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleQuestionSubmit = async (question) => {
    setLoading(true);
    setResponse(null);

    try {
      const apiResponse = await fetchResponse(question);
      setResponse(apiResponse);
    } catch (error) {
      alert("Error fetching response: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="bg-primary text-white text-center py-4">
        <h1>Welcome to Gemini ChatBot</h1>
      </header>

      <ChatInput onSubmit={handleQuestionSubmit} />

      {loading && (
        <div className="text-center mt-3">
          <h4>Loading response...</h4>
        </div>
      )}

      <ChatResponse response={response} />
    </div>
  );
}

export default App;