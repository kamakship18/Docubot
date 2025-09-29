import { useParams } from 'react-router-dom';
import DocumentProcessor from '@/components/DocumentProcessor';

const DocumentDetailPage = () => {
  const { id } = useParams();

  if (!id) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Invalid Document ID</h1>
          <p className="text-muted-foreground mb-4">The document ID is missing or invalid.</p>
        </div>
      </div>
    );
  }

  return <DocumentProcessor documentId={id} />;
};

export default DocumentDetailPage;