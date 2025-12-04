'use client';

import { fetchTools } from "@/store/features/tool";
import { useAppDispatch, useAppSelector } from "./hooks";
import { increment, decrement } from "@/store/features/counter";

export default function Home() {
  const { value: count } = useAppSelector(state => state.counter);
  const dispatch = useAppDispatch();
  const { tools, status, pagination } = useAppSelector(state => state.tool);

  return (
    <div className="flex flex-col gap-4 min-h-screen items-center justify-center">
      <h1 className="text-2xl font-bold text-white">Count is {count}</h1>

      <div className="flex gap-2 [&>button]:bg-blue-500 [&>button]:text-white [&>button]:px-4 [&>button]:py-2 [&>button]:rounded-md">
        <button
          type="button"
          onClick={() => dispatch(increment())}
        >Increment</button>
        <button
          type="button"
          onClick={() => dispatch(decrement())}
        >Decrement</button>
      </div>

      <div className="flex flex-col gap-2 text-white">
        <h1>Tools</h1>
        {
          status === 'idle' ?
            <button
              type="button"
              className="bg-blue-500 text-white px-4 py-2 rounded-md"
              onClick={() => dispatch(fetchTools({ page: 1, limit: 10 }))}
            >Fetch Tools</button>
          : status === 'loading' ? 
            <p>Loading...</p>
          : status === 'failed' ? 
            <p>Failed to fetch tools</p>
          : status === 'succeeded' ?
            <>
              <ul>
                {
                  tools.map(tool => (
                    <li key={tool._id}>Tool Name: {tool.name}</li>
                  ))
                }
              </ul>
              <div className="flex gap-5 items-center">
                <button 
                  type="button" 
                  className="bg-blue-500 text-white px-4 py-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
                  onClick={() => {
                    if (pagination && pagination.page < pagination.totalPages) {
                      dispatch(fetchTools({ page: pagination.page + 1, limit: pagination.limit }));
                    }
                  }}
                  disabled={!pagination || pagination.page >= pagination.totalPages}
                >Next</button>
                <span className="text-gray-500">{pagination?.page} of {pagination?.totalPages}</span>
                <button 
                  type="button" 
                  className="bg-blue-500 text-white px-4 py-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
                  onClick={() => {
                    if (pagination && pagination.page > 1) {
                      dispatch(fetchTools({ page: pagination.page - 1, limit: pagination.limit }));
                    }
                  }}
                  disabled={!pagination || pagination.page <= 1}
                >Previous</button>
              </div>
            </>
          : null
        }
      </div>
    </div>
  );
}
