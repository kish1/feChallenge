
interface Props {
  recordId: string|undefined;
}

export const SimplePdfViewer = (props: Props) => {
  const fileUrl = `/pdfs/${props.recordId}.pdf`;
  return (
    <div style={{ width: '100%', height: '500px' }}>
      <iframe src={fileUrl} title="pdf-viewer" width="100%" height="100%" />
    </div>
  );
};
