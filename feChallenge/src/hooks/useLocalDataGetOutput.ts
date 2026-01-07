/* eslint-disable @typescript-eslint/no-explicit-any */
import * as React from "react";
import localData from './outputs.json';
export const useLocalDataGetOutput = (recordId: string) => {
  const [data, setData] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

    const fetchData = async () => {
      try {
        // Simulate network latency (e.g., 500ms delay)
        await new Promise(resolve => setTimeout(resolve, 500));
        const record = (localData ?? [])
          .find((rec) => rec["record_info"]["record_id"] === `${recordId}.json`);
        if (!record) {
          throw new Error("Record not found");
        } else {
          setData(record);
          setLoading(false);
        }
      } catch (err: any) {
        setError(err);
        setLoading(false);
      }
    };
    fetchData();
  return { data, loading, error }
};