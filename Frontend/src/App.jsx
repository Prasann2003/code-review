import { useState, useEffect } from "react";
import "prismjs/themes/prism-tomorrow.css";
import Editor from "react-simple-code-editor";
import prism from "prismjs";
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import "./App.css";

function App() {
  const [code, setCode] = useState(`function sum() {
  return 1 + 1
}`);
  const [review, setReview] = useState(``);

  useEffect(() => {
    prism.highlightAll();
  }, []);

  async function reviewCode() {
    try {
      const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/ai/get-review`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch review");
      }

      const data = await response.json();
      setReview(data);
    } catch (error) {
      console.error("Error fetching review:", error);
      setReview("Error fetching review 😞");
    }
  }

  return (
    <main>
      {/* Left: Code Editor */}
      <div className="left">
        <div className="code-container">
          <Editor
            value={code}
            onValueChange={setCode}
            highlight={(code) =>
              prism.highlight(code, prism.languages.javascript, "javascript")
            }
            padding={10}
            style={{
              fontFamily: '"Fira code", "Fira Mono", monospace',
              fontSize: 16,
              borderRadius: "0.7rem",
              height: "100%",
              width: "100%",
            }}
          />
          <button className="review-button" onClick={reviewCode}>
            Review
          </button>
        </div>
      </div>

      {/* Right: Code Review Output */}
      <div className="right">
        <Markdown rehypePlugins={[rehypeHighlight]}>{review}</Markdown>
      </div>
    </main>
  );
}

export default App;
