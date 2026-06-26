import { useState } from 'react';

const NotesWidget = () => {
  const [note, setNote] = useState('');

  return (
    <div className="p-4 bg-yellow-100 rounded shadow">
      <h2 className="font-bold">Notes</h2>
      <textarea 
        value={note} 
        onChange={(e) => setNote(e.target.value)}
        className="w-full mt-2 p-2 border rounded"
        placeholder="Write your notes here..."
      />
    </div>
  );
};

export default NotesWidget;