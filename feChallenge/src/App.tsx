import * as React from "react";
import { Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material'
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import './App.css'
import { useLocalDataListRecords } from './hooks/useLocalDataListRecords'
import { Record } from "./records/Record";

function App() {

  const recordIds: string[] = useLocalDataListRecords() ?? [];
  const [reviewed, setReviewed] = React.useState<{[key: string]: boolean}>({});
  const [selectedRecord, setSelectedRecord] = React.useState<string|undefined>();
  const [showRecord, setShowRecord] = React.useState<boolean>(false);

  const setRecordReviewed = (recordId: string, value: boolean) => {
    const reviewedObj = Object.assign({}, reviewed);
    const key = recordId ?? "";
    const newObj = Object.assign(reviewedObj, {[key]: value});
    setReviewed(newObj);
    
  };
  return (
    <>
      <h2>Records</h2>
      {/* <Box sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}> */}
        <nav aria-label="main mailbox folders">
          <List>
            {recordIds.map((id) => 
              <ListItem disablePadding>
                <ListItemButton onClick={() => {
                  setSelectedRecord(id);
                  setShowRecord(true);
                }}>
                  <ListItemText primary={id} />
                </ListItemButton>
                {reviewed[id] ?
                  <ListItemIcon>
                    <CheckCircleOutlinedIcon />
                  </ListItemIcon> : null
                }
              </ListItem>
            )}
          </List>
        </nav>
      {/* </Box> */}
      {showRecord && 
        <Record
          recordId={selectedRecord}
          isReviewed={!!reviewed[selectedRecord ?? ""]}
          onClose={() => {
            setSelectedRecord(undefined);
            setShowRecord(false);
          }}
          setRecordReviewed={setRecordReviewed}
        />
      }
    </>
  )
}

export default App
