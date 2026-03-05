// src/graphql/forms.ts
import { gql } from '@apollo/client';

export const GET_FORMS = gql`
  query GetForms {
    forms {
      id
      title
      description
    }
  }
`;

export const GET_FORM_BY_ID = gql`
  query GetFormById($id: ID!) {
    form(id: $id) {
      id
      title
      description
      questions {
        id
        text
        type
        options
      }
    }
  }
`;

export const GET_RESPONSES_BY_ID = gql`
  query GetResponsesById($formId: ID!) {
    responses(formId: $formId) {
      id
      formId
      answers {
        questionId
        value
        values
      }
    }
  }
`;

export const CREATE_FORM = gql`
  mutation CreateForm(
  $title: String!
    $description: String
    $questions: [QuestionInput]
) {
  createForm(
    title: $title
      description: $description
      questions: $questions
  ) {
    id
    title
    description
      questions {
      id
      text
      type
      options
    }
  }
}
`;

export const SUBMIT_RESPONSE = gql`
  mutation SubmitResponse(
    $formId: ID!
    $answers: [AnswerInput]
  ) {
    submitResponse(
      formId: $formId
      answers: $answers
    ) {
      id
      formId
      answers {
        questionId
        value
        values
      }
    }
  }
`