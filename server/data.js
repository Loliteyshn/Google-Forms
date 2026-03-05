export const forms = [
    {
        id: "1",
        title: "Customer Satisfaction Form",
        description: "Tell us about your experience",
        questions: [
            { id: "1", text: "Your name?", type: "TEXT", options: null },
            { id: "2", text: "Rate our service", type: "MULTIPLE_CHOICE", options: ["Bad", "Good", "Excellent"] },
            { id: "3", text: "What fruits do you like?", type: "CHECKBOX", options: ["Apple", "Banana", "Orange"] },
            { id: "4", text: "Your birth date", type: "DATE", options: null }
        ]
    }
];
export const responses = [
    {
        id: "1",
        formId: "1",
        answers: [
            { questionId: "1", value: "Alice", values: null },
            { questionId: "2", value: "Excellent", values: null },
            { questionId: "3", value: null, values: ["Apple", "Orange"] },
            { questionId: "4", value: "1990-05-20", values: null }
        ]
    }
];