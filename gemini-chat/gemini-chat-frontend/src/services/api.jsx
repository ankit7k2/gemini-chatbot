export const fetchResponse = async (question) => {
  try {
    const response = await fetch("http://localhost:8080/api/qna/ask", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ question }),
    });

    const text = await response.text();

    console.log("RAW BACKEND RESPONSE:", text);

    let data;

    try {
      data = JSON.parse(text);
    } catch (e) {
      // backend returned plain text (error case)
      console.warn("Response is not JSON:", text);
      return { error: text };
    }

    console.log("PARSED RESPONSE:", data);

    return data;

  } catch (error) {
    console.error("Error fetching response:", error);
    return { error: error.message };
  }
};