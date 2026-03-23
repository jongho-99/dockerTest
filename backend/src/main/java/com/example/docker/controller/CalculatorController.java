package com.example.docker.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/calculator")
@CrossOrigin(origins = "*")
public class CalculatorController {

    @PostMapping("/calculate")
    public Result calculate(@RequestBody Request request) {
        double num1 = request.getNum1();
        double num2 = request.getNum2();
        String operator = request.getOperator();
        double result;

        switch (operator) {
            case "+":
                result = num1 + num2;
                break;
            case "-":
                result = num1 - num2;
                break;
            case "*":
                result = num1 * num2;
                break;
            case "/":
                if (num2 == 0) {
                    return new Result(false, "0으로 나눌 수 없습니다.", 0);
                }
                result = num1 / num2;
                break;
            default:
                return new Result(false, "지원하지 않는 연산자입니다.", 0);
        }

        return new Result(true, "성공", result);
    }

    public static class Request {
        private double num1;
        private double num2;
        private String operator;

        public double getNum1() { return num1; }
        public void setNum1(double num1) { this.num1 = num1; }
        public double getNum2() { return num2; }
        public void setNum2(double num2) { this.num2 = num2; }
        public String getOperator() { return operator; }
        public void setOperator(String operator) { this.operator = operator; }
    }

    public static class Result {
        private boolean success;
        private String message;
        private double value;

        public Result(boolean success, String message, double value) {
            this.success = success;
            this.message = message;
            this.value = value;
        }

        public boolean isSuccess() { return success; }
        public void setSuccess(boolean success) { this.success = success; }
        public String getMessage() { return message; }
        public void setMessage(String message) { this.message = message; }
        public double getValue() { return value; }
        public void setValue(double value) { this.value = value; }
    }
}
