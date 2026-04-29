import React from "react";

const ChatResponse = ({ response }) => {
  if (!response) return null;

  const { candidates, usageMetadata } = response;

  return (
    <div className="container my-4">
      <h3>Response</h3>

      {candidates?.map((item, index) => {
        const text =
          item?.content?.parts?.[0]?.text ||
          "No response text available";

        return (
          <div className="card mb-3" key={index}>
            <div className="card-body">
              <h5 className="card-title">
                Candidate {index + 1}
              </h5>

              <p className="card-text">{text}</p>
            </div>
          </div>
        );
      })}

      <h4>Usage Metadata</h4>

      <p>
        Total Tokens: {usageMetadata?.totalTokenCount || 0}
      </p>

      <p>
        Prompt Tokens: {usageMetadata?.promptTokenCount || 0}
      </p>

      <p>
        Response Tokens:{" "}
        {usageMetadata?.candidatesTokenCount || 0}
      </p>
    </div>
  );
};

export default ChatResponse;