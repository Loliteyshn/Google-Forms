import { forms, responses } from "./data.js";

export const resolvers = {
    Query: {
        forms: () => forms,
        form: (_, { id }) => forms.find(form => form.id === id),
        responses: (_, { formId }) => responses.filter(res => res.formId === formId)
    },
    Mutation: {
        createForm: (_, { title, description, questions }) => {
            const questionsWithIds = questions.map((q, index) => ({
                id: String(index + 1),
                ...q
            }));

            const newForm = {
                id: String(forms.length + 1),
                title,
                description,
                questions: questionsWithIds
            };

            forms.push(newForm);
            return newForm;
        },
        submitResponse: (_, { formId, answers }) => {
            const newResponse = {
                id: String(responses.length + 1),
                formId, answers
            }
            responses.push(newResponse)
            return newResponse;
        }
    }
};