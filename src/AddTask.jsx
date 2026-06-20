import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from './taskSlice';

function AddTask() {
  const [text, setText] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      dispatch(addTask(text.trim()));
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What needs to be done?"
        style={{ flex: 1, padding: '8px' }}
      />
      <button type="submit">Add Task</button>
    </form>
  );
}

export default AddTask;