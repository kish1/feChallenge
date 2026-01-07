/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Button, Drawer, ToggleButton, ToggleButtonGroup, ButtonGroup } from "@mui/material";
import * as React from "react";
import { SimplePdfViewer } from "./PdfViewer";
import { Output } from "./Output";

interface Props {
  recordId: string|undefined;
  isReviewed: boolean;
  onClose: () => void;
  setRecordReviewed: (rec: string, val: boolean) => void;
}

const Mode =  {
  PDF: "pdf",
  OUTPUT: "output"
}

export const Record = (props: Props) => {
  const [mode, setMode] = React.useState(Mode.OUTPUT);
  const handleMode = (
    _event: React.MouseEvent<HTMLElement>,
    newMode: string | null,
  ) => {
    if (newMode) {
      setMode(newMode);
    }
  };
  return (
    <Drawer
      anchor={"right"}
      open={true}
      onClose={props.onClose}
    >
      <Box
        sx={{ width: 750 }}
        role="presentation"
        // onClick={toggleDrawer(anchor, false)}
        // onKeyDown={toggleDrawer(anchor, false)}
      >
        <>
          {props.recordId}
          <ToggleButtonGroup
            value={mode}
            exclusive
            onChange={handleMode}
            aria-label="text alignment"
          >
            <ToggleButton value={Mode.OUTPUT} aria-label="output">
              {"Output"}
            </ToggleButton>
            <ToggleButton value={Mode.PDF} aria-label="pdf">
              {"PDF"}
            </ToggleButton>
          </ToggleButtonGroup>
          {mode === Mode.PDF ?
            <SimplePdfViewer recordId={props.recordId} /> : null
          }
          {mode === Mode.OUTPUT ?
            <Output recordId={props.recordId} /> : null
          }
        </>
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            width: '100%',
          }}
        >
          <ButtonGroup variant="text" aria-label="Basic button group">
            <Button onClick={() => {
              props.setRecordReviewed(props.recordId ?? "", !props.isReviewed);
              props.onClose();
            }}>{props.isReviewed ? "Unreview" : "Review"}</Button>
            <Button onClick={props.onClose}>Cancel</Button>
          </ButtonGroup>
        </Box>
      </Box>
    </Drawer>
  );
};