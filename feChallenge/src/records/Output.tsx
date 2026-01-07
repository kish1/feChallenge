/* eslint-disable @typescript-eslint/no-explicit-any */
import { Accordion, AccordionDetails, AccordionSummary, Box, CircularProgress, Typography } from "@mui/material";
import { useLocalDataGetOutput } from "../hooks/useLocalDataGetOutput";
import { ArrowDropDownCircleOutlined } from "@mui/icons-material";

interface Props {
  recordId: string|undefined;
}

export const Output = (props: Props) => {
  const { data, loading, error } = useLocalDataGetOutput(props.recordId ?? "");
  if (loading) {
    return (
      <Box sx={{ display: 'flex' }}>
        <CircularProgress />
      </Box>
    );
  }
  if (error) {
    return (
      <Box sx={{ display: 'flex' }}>
        "Error loading data"
      </Box>
    );
  }
  const diagnoses = data?.["clinical_data"]?.["diagnoses"];
  const primaryDiagnosis = diagnoses?.["primary"];
  const primaryDiagnosisVal = !primaryDiagnosis ? "--" : `${primaryDiagnosis?.["diagnosis"]} (${primaryDiagnosis?.["icd10"]})`;
  const comorbodities =  diagnoses?.["comorbidities"] ?? [];
  const metadata = data?.["clinical_data"]?.["metadata"];
  const patientAge = metadata?.["patient_age"];
  const patientWeight = metadata?.["patient_weight"];
  return (
    <>
      <Box component="fieldset" sx={{ border: '1px solid grey', padding: 2 }}>
        <legend>Diagnoses</legend>
        <div>{`Primary diagnosis: ${primaryDiagnosisVal}`}</div>
        <Accordion>
          <AccordionSummary
            expandIcon={<ArrowDropDownCircleOutlined />}
            aria-controls="panel2-content"
            id="panel2-header"
          >
            <Typography component="span">Comorbodities</Typography>
          </AccordionSummary>
          <AccordionDetails>
            {comorbodities?.length === 0 ? "--" : 
              JSON.stringify(comorbodities)
              // <ul>
              //   {comorbodities.map((rec: any) => {
              //     <li>{`${rec?.["diagnosis"]} (${rec?.["icd10"]})`}</li>
              //   })}
              // </ul>
            }
          </AccordionDetails>
        </Accordion>
      </Box>
      <Box component="fieldset" sx={{ border: '1px solid grey', padding: 2 }}>
        <legend>Metadata</legend>
        <div>{`Patient age: ${patientAge}`}</div>
        <div>{`Patient weight: ${patientWeight}`}</div>
      </Box>
    </>
  );
};
