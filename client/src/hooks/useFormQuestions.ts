import { useState } from "react";

export type InputType = "text" | "radio" | "checkbox" | "date";

export type Question = {
    id: string;
    type: InputType;
    text: string;
    options: string[];
};

export const useFormQuestions = () => {
    const [questions, setQuestions] = useState<Question[]>([]);

    const addQuestion = () => {
        setQuestions((prev) => [
            ...prev,
            {
                id: String(prev.length + 1),
                text: "",
                type: "text",
                options: []
            }
        ]);
    };

    const updateQuestionOptions = (index: number, newOptions: string[]) => {
        setQuestions((prev) => {
            const copy = [...prev]
            copy[index].options = newOptions;
            return copy;
        });
    };

    return { questions, setQuestions, addQuestion, updateQuestionOptions }
}