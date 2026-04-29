package com.ai.gemini_chat;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/qna")
public class AiController {

    private final QnAService qnAService;

    public AiController(QnAService qnAService) {
        this.qnAService = qnAService;
    }

    @PostMapping("/ask")
    public ResponseEntity<Map<String, Object>> askQuestion(@RequestBody Map<String, String> payload) {
        String question = payload.get("question");

        if (question == null || question.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Question is empty"));
        }

        Map<String, Object> response = qnAService.getAnswer(question);
        return ResponseEntity.ok(response);
    }
}