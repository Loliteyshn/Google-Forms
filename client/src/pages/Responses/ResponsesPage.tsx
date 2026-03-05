import { useParams } from "react-router-dom";
import { useLazyGetFormByIdQuery, useLazyGetResponsesByIdQuery } from "../../types/graphql";
import { useEffect, useState } from "react";
import styles from './ResponsesPage.module.css';

export const ResponsesPage = () => {
    const { id } = useParams<{ id: string }>();
    const [currentForm, setCurrentForm] = useState<any>(null);
    const [responsesData, setResponsesData] = useState<any[]>([]);
    const [getFormById] = useLazyGetFormByIdQuery();
    const [getResponses] = useLazyGetResponsesByIdQuery();

    useEffect(() => {
        if (!id) return;

        getFormById({ id }).then(res => {
            if (res.data?.form) setCurrentForm(res.data.form);
        });

        getResponses({ formId: id }).then(res => {
            if (res.data?.responses) setResponsesData(res.data.responses);
        });
    }, [id]);

    if (!currentForm) return <p>Loading form...</p>;
    if (!responsesData.length) return <p>No responses yet</p>;

    const questionMap = currentForm.questions.reduce((acc: any, q: any) => {
        acc[q.id] = q.text;
        return acc;
    }, {} as Record<string, string>);

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Form Responses: {currentForm.title}</h1>

            {responsesData.map((response, responseIndex) => (
                <div key={response.id} className={styles.responseCard}>
                    <h3 className={styles.responseHeader}>Response #{responseIndex + 1}</h3>

                    {response.answers.map((answer: any) => {
                        const questionText = questionMap[answer.questionId] || "Unknown question";
                        return (
                            <div key={answer.questionId} className={styles.answerItem}>
                                <strong className={styles.questionText}>{questionText}</strong>

                                {answer.value && <span>Answer: {answer.value}</span>}

                                {answer.values && answer.values.length > 0 && (
                                    <ul className={styles.answerList}>
                                        {answer.values.map((v: any, i: number) => (
                                            <li key={i}>{v}</li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        );
                    })}
                </div>
            ))}
        </div>
    );
};