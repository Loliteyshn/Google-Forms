
import { createApi } from '@reduxjs/toolkit/query/react';
import type { BaseQueryFn } from '@reduxjs/toolkit/query';

export const graphqlBaseQuery =
  ({ baseUrl }: { baseUrl: string }): BaseQueryFn<{ document: string; variables?: any }, unknown, unknown> =>
  async ({ document, variables }) => {
    try {
      const result = await fetch(baseUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: document, variables }),
      });
      const json = await result.json();
      if (json.errors) {
        return { error: { status: 400, data: json.errors } };
      }
      return { data: json.data };
    } catch (error: any) {
      return { error: { status: 500, data: error.message } };
    }
  };

export const api = createApi({
  reducerPath: 'graphqlApi',
  baseQuery: graphqlBaseQuery({ baseUrl: 'http://localhost:4000/' }),
  endpoints: () => ({}), // codegen inject endpoints
});